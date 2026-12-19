import { randomUUID } from "node:crypto";
import { readFile, realpath, stat } from "node:fs/promises";
import { basename, isAbsolute, relative, resolve, sep } from "node:path";
import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";
import { Type } from "typebox";

const START = "pi-goal:start";
const CANCEL = "pi-goal:cancel";

async function goalObjective(cwd: string, decisionsPath: string) {
  const root = await realpath(cwd);
  const path = await realpath(resolve(root, decisionsPath));
  const local = relative(root, path);
  if (isAbsolute(local) || local === ".." || local.startsWith(`..${sep}`) || basename(path) !== "design-decisions.md") {
    throw new Error("Use a design-decisions.md inside the current working directory.");
  }
  const file = await stat(path);
  if (!file.isFile() || file.size > 64 * 1024) throw new Error("Expected a regular decisions file of at most 64 KiB.");
  const log = (await readFile(path, "utf8")).replaceAll("\r\n", "\n");
  const plan = log.match(/^Plan\/spec:[ \t]*(\S[^\n]*)$/m)?.[1]?.trim();
  const gate = log.split(/^## Done gate[ \t]*$/m)[1]?.split(/^#{1,2}[ \t]/m)[0]?.trim();
  if (!plan || !gate || !/^-[ \t]+\*\*Check command:\*\*[ \t]*\S/m.test(gate) ||
    !/^-[ \t]+\*\*Reviews:\*\*[ \t]*\S/m.test(gate) ||
    !/^-[ \t]+\*\*Enforcement:\*\*[^\n]*\bgoal command\b/im.test(gate)) {
    throw new Error("Record the plan, check command, reviews and agreed Goal enforcement in design-decisions.md first.");
  }
  const objective = [
    `Carry out the agreed scope in ${plan} using the work-autonomously skill.`,
    `Use ${JSON.stringify(path)} for decisions and final evidence.`,
    "Hold the whole done gate on the final code; report a blocked gate rather than claiming completion.",
    "Goal does not extend the kickoff authorizations or override the skill's stop conditions.",
    "", "## Done gate", gate,
  ].join("\n");
  if (objective.length > 4_000) throw new Error("The recorded done gate is too long for Goal. Keep the gate concise and reference the full checks in the plan.");
  return objective;
}

type GoalRequest = { runId: string } & (
  { objective: string; tokenBudget?: number } | { reason: string }
);

// The bus is fire-and-forget. Wait for Goal's correlated state event, not emit().
function requestGoal(events: ExtensionAPI["events"], request: GoalRequest, signal?: AbortSignal) {
  signal?.throwIfAborted();
  const { runId } = request;
  const start = "objective" in request;
  const action = start ? "activation" : "pause";
  return new Promise<void>((accept, reject) => {
    function finish(error?: Error) {
      clearTimeout(timer);
      unsubscribe();
      signal?.removeEventListener("abort", unconfirmed);
      if (error) reject(error);
      else accept();
    }
    function unconfirmed() {
      finish(new Error(`Goal did not acknowledge ${action}. Do not retry blindly; check Goal availability and status before proceeding.`));
      if (start) events.emit(CANCEL, { runId, reason: "work-autonomously could not confirm Goal activation" });
    }
    const unsubscribe = events.on(`pi-goal:event:${runId}`, (data) => {
      const event = data as {
        runId?: string; type?: string; status?: string; operation?: string; error?: { code?: string };
      } | null;
      if (event?.runId !== runId) return;
      if (event.type === "state" && event.status === (start ? "active" : "paused")) finish();
      if (event.type === "error" && event.operation === (start ? "start" : "cancel")) {
        const reason = event.error?.code === "RPC_DISABLED"
          ? "Goal managed-run RPC is disabled. See HARNESSES.md for setup."
          : `Goal rejected ${action} (${event.error?.code ?? "unknown error"}).`;
        finish(new Error(reason));
      }
    });
    const timer = setTimeout(unconfirmed, 3_000);
    // Pausing aborts the current turn, including this tool's signal, before
    // Goal publishes its terminal state. The bounded timer still guards it.
    if (start) signal?.addEventListener("abort", unconfirmed, { once: true });
    events.emit(start ? START : CANCEL, request);
  });
}

export default function workAutonomously(pi: ExtensionAPI) {
  // An explicit skill invocation opens one handoff in this session. It does not
  // attest that kickoff is complete; the skill owns that conversation.
  let invocation: object | undefined;
  let managedRunId: string | undefined;
  const reset = () => { invocation = undefined; managedRunId = undefined; };
  pi.on("input", (event) => {
    if (event.source !== "extension" && !event.streamingBehavior && /^\/skill:work-autonomously(?:\s|$)/.test(event.text.trim())) {
      invocation = {};
    }
  });
  pi.on("session_tree", reset);
  pi.on("session_shutdown", reset);

  pi.registerTool({
    name: "work_autonomously_start_goal",
    label: "Start work-autonomously Goal",
    description: "Only after an explicit work-autonomously skill invocation, completed kickoff, and the user's agreement to use Goal. Starts the same-session Goal from the plan and whole done gate recorded in design-decisions.md. Call alone.",
    exposure: "model-only",
    executionMode: "sequential",
    parameters: Type.Object({
      decisionsPath: Type.String({ description: "Path to the populated design-decisions.md inside the working directory" }),
      tokenBudget: Type.Optional(Type.Integer({ minimum: 1, maximum: Number.MAX_SAFE_INTEGER, description: "Only set if agreed at kickoff" })),
    }, { additionalProperties: false }),
    async execute(_id, { decisionsPath, tokenBudget }, signal, _onUpdate, ctx) {
      const armed = invocation;
      if (!armed) throw new Error("No unused explicit /skill:work-autonomously invocation on this branch.");
      const objective = await goalObjective(ctx.cwd, decisionsPath);
      signal?.throwIfAborted();
      if (invocation !== armed) throw new Error("The skill invocation changed before Goal could start.");
      invocation = undefined;
      const runId = randomUUID();
      await requestGoal(pi.events, { runId, objective, tokenBudget }, signal);
      managedRunId = runId;
      return { content: [{ type: "text" as const, text: "Goal acknowledged activation. Continue the agreed plan and verify the whole done gate." }], details: {} };
    },
  });

  pi.registerTool({
    name: "work_autonomously_pause_goal",
    label: "Pause work-autonomously Goal",
    description: "Pause this adapter's Goal when the skill's stop conditions are met. Record Gate blocked and write the handoff report first, then call this tool alone. Pausing ends the turn. Never mark blocked work complete.",
    exposure: "model-only",
    executionMode: "sequential",
    parameters: Type.Object({ reason: Type.String({ minLength: 1, maxLength: 1_000 }) }, { additionalProperties: false }),
    async execute(_id, { reason }, signal) {
      if (!managedRunId) throw new Error("No Goal started by this adapter in the current session branch.");
      await requestGoal(pi.events, { runId: managedRunId, reason }, signal);
      managedRunId = undefined;
      return { content: [{ type: "text" as const, text: `Goal paused without marking the gate complete: ${reason}` }], details: {} };
    },
  });
}
