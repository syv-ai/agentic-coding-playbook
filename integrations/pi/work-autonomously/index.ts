import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";
import { Type } from "typebox";

// One live assignment. Compaction replaces model context, not this session's extension.
export default function (pi: ExtensionAPI) {
	let deadline = 0;
	let unsubscribe: (() => void) | undefined;
	let clearStatus: (() => void) | undefined;
	function clear() {
		deadline = 0;
		unsubscribe?.();
		unsubscribe = undefined;
		clearStatus?.();
		clearStatus = undefined;
	}
	pi.registerTool({
		name: "set_work_interval",
		label: "Autonomous work",
		description:
			"Keep this live session working for the interval explicitly delegated by the user. Supply total minutes from the user request, not remaining time. Zero ends the interval.",
		promptGuidelines: [
			"When the user explicitly delegates timed autonomous work, call set_work_interval before starting and confirm the returned deadline. Never infer delegation from examples, planning or a check-in. End early with zero only for verified completion, a user stop or a genuine blocker, not an interim report.",
		],
		parameters: Type.Object({ minutes: Type.Number({ minimum: 0 }) }),
		executionMode: "sequential",
		async execute(_id, { minutes }, signal, _update, ctx) {
			signal?.throwIfAborted();
			if (!minutes) {
				clear();
				return { content: [{ type: "text", text: "Automatic continuation ended." }], details: { deadline } };
			}
			if (!deadline) {
				const request = ctx.sessionManager
					.getBranch()
					.findLast((e) => e.type === "message" && e.message.role === "user");
				if (!request) throw new Error("No user request in this session.");
				const end = Date.parse(request.timestamp) + Math.round(minutes * 60000);
				if (!Number.isFinite(new Date(end).getTime()) || end <= Date.now())
					throw new Error("Invalid or elapsed work interval.");
				deadline = end;
				clearStatus = () => ctx.ui.setStatus("autonomous", undefined);
				ctx.ui.setStatus("autonomous", `Autonomous until ${new Date(deadline).toLocaleString()}`);
				unsubscribe = pi.on("agent_before_settle", (event) => {
					const left = deadline - Date.now();
					if (left <= 0 || event.outcome !== "completed") {
						clear();
						return;
					}
					if (event.continue || event.context.pendingMessages.length) return;
					return {
						continue: true,
						entries: [
							...event.entries,
							{
								type: "custom_message" as const,
								customType: "work-interval",
								display: false,
								content: `Autonomous assignment from user entry ${request.id}: ${Math.ceil(left / 60000)} min left until ${new Date(deadline).toISOString()}. Continue unfinished work within the original scope. An interim report is not completion. If verified complete or genuinely blocked, call set_work_interval with zero and hand off. Do not invent work.`,
							},
						],
					};
				});
			}
			return {
				content: [
					{
						type: "text",
						text: `Automatic continuation until ${new Date(deadline).toLocaleString()} (${new Date(deadline).toISOString()}). Plan verification and handoff before then.`,
					},
				],
				details: { deadline },
			};
		},
	});
	pi.on("agent_settled", clear);
	pi.on("session_shutdown", clear);
	pi.on("session_tree", clear);
	pi.on("input", (e) => {
		if (e.source !== "extension") clear();
	});
}
