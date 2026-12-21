// Run with PI_INSTALL_ROOT=$(npm root -g)/@earendil-works/pi-coding-agent node smoke-test.mjs
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
import { setTimeout as wait } from "node:timers/promises";
const cwd = mkdtempSync(join(tmpdir(), "interval-"));
process.env.HOME = cwd;
const agentDir = (process.env.PI_CODING_AGENT_DIR = join(cwd, "agent"));
process.env.PI_OFFLINE = "1";
const root = process.env.PI_INSTALL_ROOT;
const { createAgentSession, DefaultResourceLoader, ModelRuntime, SessionManager, SettingsManager } =
	await import(join(root, "dist/index.js"));
const {
	InMemoryModelsStore,
	InMemoryCredentialStore,
	fauxProvider,
	fauxAssistantMessage: say,
	fauxToolCall,
} = await import(join(root, "node_modules/@earendil-works/pi-ai/dist/index.js"));
const ext = fileURLToPath(new URL(".", import.meta.url));
const settingsManager = SettingsManager.inMemory({
	compaction: { enabled: false },
	retry: { enabled: false },
	cacheWarming: "off",
});
const faux = fauxProvider({
	provider: "offline-faux",
	models: [{ id: "scripted", contextWindow: 32000, maxTokens: 512 }],
});
const modelRuntime = await ModelRuntime.create({
	credentials: new InMemoryCredentialStore(),
	modelsPath: null,
	modelsStore: new InMemoryModelsStore(),
	allowModelNetwork: false,
	refreshOnCreate: false,
});
modelRuntime.registerNativeProvider(faux.provider);
const sm = SessionManager.create(cwd, cwd),
	errors = [],
	statuses = [];
let onWork;
let calls = 0,
	compact = true,
	delay = 0;
const resourceLoader = new DefaultResourceLoader({
	cwd,
	agentDir,
	settingsManager,
	additionalExtensionPaths: [ext],
	noContextFiles: true,
	noSkills: true,
	additionalSkillPaths: [fileURLToPath(new URL("../../../skills/work-autonomously", import.meta.url))],
	noPromptTemplates: true,
	noThemes: true,
	systemPromptOverride: () => "Offline test.",
	extensionFactories: [
		(pi) => {
			pi.registerTool({
				name: "fixture",
				label: "fixture",
				description: "test",
				parameters: { type: "object", properties: {} },
				async execute(id, args, signal) {
					calls++;
					onWork?.();
					await wait(delay, undefined, { signal });
					return { content: [{ type: "text", text: "did work" }], details: {} };
				},
			});
			pi.on("turn_end", (e) => {
				if (compact && statuses.length && !e.toolResults.length) {
					compact = false;
					return {
						entries: [...e.entries, { type: "compaction", summary: "Work remains", firstKeptEntryId: null }],
					};
				}
			});
		},
	],
});
await resourceLoader.reload();
assert.deepEqual(resourceLoader.getExtensions().errors, []);
const { session } = await createAgentSession({
	cwd,
	agentDir,
	model: faux.getModel(),
	modelRuntime,
	resourceLoader,
	sessionManager: sm,
	settingsManager,
	tools: ["set_work_interval", "fixture"],
});
await session.bindExtensions({
	mode: "rpc",
	onError: (err) => errors.push(err),
	uiContext: { setStatus: (_, s) => statuses.push(s) },
});
const interval = (minutes) => say([fauxToolCall("set_work_interval", { minutes })]);
const work = () => say([fauxToolCall("fixture", {})]);
const prompts = [];
async function ask(text, ...steps) {
	faux.setResponses(
		steps.map((step) => (c) => {
			prompts.push(c);
			return step;
		}),
	);
	await session.prompt(text, { source: "rpc" });
	await session.waitForIdle();
	assert.equal(faux.getPendingResponseCount(), 0);
	assert.deepEqual(errors, []);
	assert.equal(session.getLastAssistantText(), steps.at(-1).content[0].text);
}
try {
	await ask("/skill:work-autonomously plan.md — work for two hours after kickoff", say("Confirm the scope."));
	assert.match(JSON.stringify(prompts.shift().messages), /Kick-off: the only planned conversation/);
	assert.equal(statuses.length, 0);
	await ask(
		"Agreed. Work autonomously for 2 hours",
		interval(120),
		say("interim"),
		work(),
		interval(120),
		interval(0),
		say("done"),
	);
	assert.equal(calls, 1);
	assert.match(JSON.stringify(prompts[2].messages), /Work remains/);
	assert.match(JSON.stringify(prompts[2].messages), /interim report/);
	const messages = sm
		.getBranch()
		.filter((e) => e.type === "message")
		.map((e) => e.message);
	const ends = messages
		.filter((m) => m.role === "toolResult" && m.toolName === "set_work_interval")
		.map((m) => m.details.deadline);
	assert.equal(ends[0], ends[1]);
	assert.equal(ends[2], 0);
	assert.ok(Math.abs(ends[0] - messages.findLast((m) => m.role === "user").timestamp - 7200000) < 1000);
	assert.equal(statuses.at(-1), undefined);
	await ask("Discuss autonomous work for an hour", say("ordinary answer"));
	delay = 900;
	await ask("Short assignment", interval(0.01), work(), say("expired"));
	assert.equal(statuses.at(-1), undefined);
	delay = 4000;
	faux.setResponses([interval(30), work()]);
	const started = new Promise((resolve) => {
		onWork = resolve;
	});
	const pending = session.prompt("Interruptible task", { source: "rpc" });
	await started;
	assert.equal(calls, 3);
	await session.abort();
	await pending;
	assert.equal(statuses.at(-1), undefined);
	await ask("Ordinary message after interrupt", say("ok"));
	delay = 150;
	const working = new Promise((resolve) => {
		onWork = resolve;
	});
	faux.setResponses([interval(30), work(), say("Stopped.")]);
	const active = session.prompt("Work for 30 minutes", { source: "rpc" });
	await working;
	await session.prompt("Stop and discuss instead.", { source: "rpc", streamingBehavior: "steer" });
	await active;
	assert.equal(session.getLastAssistantText(), "Stopped.");
	assert.equal(statuses.at(-1), undefined);
	assert.deepEqual(errors, []);
	console.log(
		"PASS immediate continuation, compaction, real tool work, fixed deadline, early completion, expiry, abort and ordinary prompts",
	);
} finally {
	session.dispose();
	rmSync(cwd, { recursive: true, force: true });
}
