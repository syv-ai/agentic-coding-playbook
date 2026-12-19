// Usage: node smoke-test.mjs /path/to/installed/pi-goal (or its dist/index.js)
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdtemp, mkdir, rm, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { createInterface } from "node:readline";
import { fileURLToPath } from "node:url";

assert(process.argv[2], "Pass the path to @narumitw/pi-goal@0.58.3");
const adapter = fileURLToPath(new URL(".", import.meta.url));
const skill = fileURLToPath(new URL("../../../skills/work-autonomously", import.meta.url));
const goal = resolve(process.argv[2]);
const temp = await mkdtemp(join(tmpdir(), "pi-work-autonomously-"));
const agent = join(temp, "agent");
await mkdir(agent);
const log = (enforcement) => `# Design decisions\n\nPlan/spec: plan.md\n\n## Done gate\n\n- **Check command:** \`make check\`\n- **Reviews:** fresh review of final commit\n- **Enforcement:** ${enforcement}\n\n## D1. Unrelated decision\n`;
const kickoff = "May I use Goal for the gate?";
const handoff = "work_autonomously_start_goal";
const call = (name, args) => ({ tool_calls: [{ index: 0, id: `call_${name}`, type: "function", function: { name, arguments: JSON.stringify(args) } }] });
let reply;
let providerError;
const server = createServer(async (req, res) => {
  try {
    let body = "";
    for await (const chunk of req) body += chunk;
    const delta = reply(JSON.parse(body).messages);
    res.writeHead(200, { "Content-Type": "text/event-stream" });
    const chunk = { id: "chatcmpl-fixture", object: "chat.completion.chunk", model: "smoke", created: 0 };
    res.write(`data: ${JSON.stringify({ ...chunk, choices: [{ index: 0, delta: { role: "assistant", ...delta }, finish_reason: null }] })}\n\n`);
    res.write(`data: ${JSON.stringify({ ...chunk, choices: [{ index: 0, delta: {}, finish_reason: delta.tool_calls ? "tool_calls" : "stop" }] })}\n\n`);
    res.end("data: [DONE]\n\n");
  } catch (error) {
    providerError = error;
    res.writeHead(400).end(JSON.stringify({ error: { message: String(error) } }));
  }
});
await new Promise((ok) => server.listen(0, "127.0.0.1", ok));

async function session({ loadGoal = true, enabled = true } = {}, run) {
  providerError = undefined;
  await writeFile(join(agent, "pi-goal.json"), JSON.stringify({
    rpc: { enabled }, completionSummary: { enabled: false },
  }));
  const child = spawn("pi", ["--agent-dir", agent, "--offline", "--no-mcp", "--no-approve", "--no-session",
    "--mode", "rpc", "--provider", "fixture", "--model", "smoke", "--skill", skill,
    "-e", adapter, ...(loadGoal ? ["-e", goal] : [])], { cwd: temp });
  let stderr = "";
  child.stderr.setEncoding("utf8").on("data", (text) => { stderr += text; });
  const closed = new Promise((ok) => child.once("close", ok));
  const lines = createInterface({ input: child.stdout })[Symbol.asyncIterator]();
  const timer = setTimeout(() => child.kill("SIGKILL"), 15_000);
  async function prompt(message) {
    child.stdin.write(`${JSON.stringify({ type: "prompt", message })}\n`);
    const records = [];
    for (;;) {
      const line = await lines.next();
      if (providerError) throw providerError;
      assert(!line.done, stderr || `Pi stopped before agent_settled: ${records.slice(-12).map((e) => e.type).join(", ")}; ${output(records).slice(-1000)}`);
      const event = JSON.parse(line.value);
      if (event.type === "response") assert(event.success, JSON.stringify(event));
      if (event.type === "agent_settled") return records;
      records.push(event);
    }
  }
  try {
    await run(prompt);
    assert.equal(stderr, "");
  } finally {
    clearTimeout(timer);
    child.kill("SIGKILL");
    await closed;
  }
}

const output = (events) => JSON.stringify(events.filter((e) => e.type === "tool_execution_end"));
try {
  await writeFile(join(agent, "models.json"), JSON.stringify({ providers: { fixture: {
    baseUrl: `http://127.0.0.1:${server.address().port}/v1`, api: "openai-completions", apiKey: "fixture",
    models: [{ id: "smoke" }],
  } } }));
  const invoke = "/skill:work-autonomously plan.md";
  const handoffCall = call(handoff, { decisionsPath: "design-decisions.md" });
  await writeFile(join(temp, "design-decisions.md"), log("goal command"));

  await session({}, async (prompt) => {
    reply = (messages) => {
      assert.match(JSON.stringify(messages), /Kick-off: the only planned conversation/);
      return { content: kickoff };
    };
    assert.match(JSON.stringify(await prompt(invoke)), /May I use Goal/);
    let turn = 0;
    reply = (messages) => {
      if (turn++ === 0) return handoffCall;
      if (turn === 3) return { content: "Finished." };
      assert.equal(turn, 2, "Unexpected additional Goal turns");
      const transcript = messages.flatMap(({ content }) => typeof content === "string" ? [content] : (content ?? []).map((part) => part.text ?? "")).join("\n");
      assert.match(JSON.stringify(messages.filter((m) => m.role === "tool")), /Goal acknowledged activation/);
      assert.match(transcript, /make check/);
      assert.match(transcript, /fresh review of final commit/);
      assert.match(transcript, /agreed scope in plan\.md/);
      assert.doesNotMatch(transcript, /Unrelated decision/);
      const goalId = transcript.match(/<goal_id>\s*([^<\s]+)/)?.[1];
      assert(goalId, "Expected the Goal contract without a second command");
      return call("goal_complete", { goal_id: goalId, summary: "Fixture: checks and review passed." });
    };
    const events = await prompt("Yes, use Goal.");
    assert.match(output(events), /Goal complete: Fixture/);
    assert(turn === 2 || turn === 3);
    reply = (messages) => messages.at(-1)?.role === "tool" ? { content: "Not started." } : handoffCall;
    assert.match(output(await prompt("Try the handoff again.")), /No unused explicit/);
  });

  await session({}, async (prompt) => {
    let turn = 0;
    reply = () => {
      turn++;
      if (turn === 1) return handoffCall;
      if (turn === 2) return call("work_autonomously_pause_goal", { reason: "Fixture: gate blocked." });
      assert.fail("A paused Goal must not start another model turn");
    };
    const events = await prompt(invoke);
    assert.match(output(events), /Goal paused without marking the gate complete/);
    assert.doesNotMatch(output(events), /Goal complete:/);
    assert.equal(turn, 2);
  });

  reply = (messages) => messages.at(-1)?.role === "tool" ? { content: "Not started." } : handoffCall;
  await session({ enabled: false }, async (prompt) => {
    assert.match(output(await prompt(invoke)), /managed-run RPC is disabled/i);
  });
  await session({ loadGoal: false }, async (prompt) => {
    assert.match(output(await prompt(invoke)), /did not acknowledge activation/);
  });
  await writeFile(join(temp, "design-decisions.md"), log("instructions only"));
  await session({}, async (prompt) => {
    assert.match(output(await prompt("Start a goal.")), /No unused explicit/);
    assert.match(output(await prompt(invoke)), /agreed Goal enforcement/);
  });
  console.log("PASS: single invocation, kickoff then Goal, exact gate, no duplicate, blocked gate pauses, Goal disabled/missing, and instructions-only gate");
} finally {
  server.close();
  await rm(temp, { recursive: true, force: true });
}
