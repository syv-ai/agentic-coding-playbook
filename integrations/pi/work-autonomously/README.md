# Timed continuation in Pi

The [skill](../../../skills/work-autonomously/SKILL.md) owns kick-off, permissions and verification. This optional extension keeps the live session going when an interim answer would otherwise end it. It doesn't need Goal, a watchdog or a background service.

## Install once

Review the extension before installing it: it runs with Pi's permissions. From a stable checkout with Pi 1.10.0:

```sh
pi install "$PWD"                                      # if not already loading these skills
pi install "$PWD/integrations/pi/work-autonomously"     # if not already providing set_work_interval
```

Don't load a second copy of the skill or tool. Restart or `/reload`. Subagents are optional and separate.

## Delegate

For example: `/skill:work-autonomously docs/plan.md — work for 90 minutes after we agree the scope`. Answer the kick-off questions. The agent calls `set_work_interval` itself. Confirm that the reported deadline and footer match the agreement. If not, interrupt and clarify. Don't run a competing goal loop. An untimed request needs no interval.

The tool counts from the latest user message, not the moment of the tool call. Repeating the call during that interval doesn't extend it. Before Pi settles, `agent_before_settle` requests another turn while time remains. Compaction retains the deadline. The agent can end continuation with zero for verified completion or a genuine blocker. A new human prompt, abort, terminal error, branch navigation or session shutdown clears it. It doesn't survive a restart.

Activation and completion are model decisions, not permission or verification checks. The deadline stops automatic continuation, not a running tool or an ordinary chain of model calls. Allow time for handoff. Provider charges still apply. This is not a spending limit.

## Smoke test

With npm-installed Pi, run from the checkout root:

```sh
PI_INSTALL_ROOT="$(npm root -g)/@earendil-works/pi-coding-agent" node integrations/pi/work-autonomously/smoke-test.mjs
```

The test uses Pi's offline scripted provider and a disposable workspace. It exercises the skill invocation and extension lifecycle, not whether a live model will choose the right tool.
