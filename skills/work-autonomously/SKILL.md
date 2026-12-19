---
name: work-autonomously
description: Carries a plan, spec or PRD through to verified, working code without check-ins, logging each decision in design-decisions.md.
disable-model-invocation: true
argument-hint: "[path or link to the plan, spec or PRD]"
---

# Work autonomously

You own this task end to end: planning, the design decisions that come up during implementation, and execution. The user is about to step away. Ask everything you need up front, then work without check-ins and leave a record of every decision you made on their behalf.

## 1. Kick-off: the only planned conversation

1. **Find the input.** Use the plan, spec or PRD the user passed, or ask for it. If it is a rough idea rather than a spec, suggest **brainstorming** or **writing-plans** first: autonomy on an undefined goal produces confident work on the wrong thing.
2. **Understand the ground**: the modules involved, the existing patterns for this kind of change, the tests and the verification commands (the shape **zoom-out** describes).
3. **Ask once, in one batch, before turning on any autonomous mode**, because some modes answer the agent's questions with a guess. Ask only what the code, a reasonable assumption or established practice can't settle: product intent, scope edges, trade-offs only the user can weigh, and actions that need their permission (see §4). If nothing qualifies, say so and start.
4. **Set up the run** so it doesn't stall: routine commands run without permission prompts, the plan's end-to-end check is the goal if the harness has a goal command, and the machine stays awake or the run happens in the cloud. [HARNESSES.md](HARNESSES.md) has the settings for each harness.

From here on, work without check-ins.

## 2. Decide, record, continue

When a design question comes up, decide it and keep going. Conform to the codebase first: reuse its helpers, patterns, libraries and naming, and don't build a second way of doing something it already does. For code design doubts, the **improve-code-design** skill's FAMILIES.md and NEGATIVES.md name the anti-patterns and the patterns that only look wrong; for architecture, **improve-codebase-architecture**'s LANGUAGE.md and DEEPENING.md. Otherwise, use established practice for the stack.

**Log every decision you make on the user's behalf** in `design-decisions.md` as you make it, not at the end, in the format in [DECISIONS.md](DECISIONS.md). Put the file next to the plan or spec if it lives in the repo; otherwise where the project's instructions file says documents go, or at the repo root. Choices the plan or an existing convention dictates need no entry.

## 3. Spend tokens where judgment is

A long run's cost is roughly every agent's context size times its number of turns, and multi-agent work costs many times a single session. Night runs of this skill have spent most of their tokens in subagents that ran for hundreds of turns with half a million tokens of context. So:

- **Delegate what is self-contained and produces output you don't need**: exploration, a bounded implementation task, a test-failure investigation, a review. Do it yourself when it takes a handful of tool calls or shares most of its context with what you're doing.
- **One task per subagent, with a fresh context.** If a task would take a subagent hundreds of tool calls, it is several tasks; split it rather than handing over a whole round of work. Start a new subagent for the next task instead of continuing one whose context is already large.
- **Pick the model per task, and set it explicitly**, since an unset model may fall back to a default: the strongest model for implementation and judgment calls, a faster one for search, inventories and mechanical edits.
- **Brief like a peer** who knows nothing of the run: the goal, the files, the conventions and logged decisions that affect it, the task's boundaries, and how to verify it. Ask for a short result: what changed, the verification output, anything that needs a decision. Check the brief against the project's rules first; a brief that asks for something they reject costs a review round.
- **Keep your own context for decisions.** Write state to the decision log and the plan's progress record as you go. When your context grows large, a fresh session that reads those files back usually costs less and works better than carrying the conversation on.
- **A concurrency cap never skips a check.** When the limit on parallel agents is reached, run the remaining reviews one after another; a check skipped to fit the cap comes back as a failed review.
- **Remove what agents leave behind**: worktrees, containers and scratch copies, once their work has landed or been abandoned. Over a long run they fill the disk.

## 4. Execute and verify

Follow **executing-plans** for the task loop, verification and the final review against the plan, with **tdd** where a task has a testable seam and **systematic-debugging** when a failure isn't obvious.

If accidental complexity blocks the task (logic duplicated where you'd have to change it twice, a shallow abstraction the feature would have to work around), fix that first, scoped to what blocks you, as its own commit, with behaviour unchanged (add characterisation tests if the area has none), and log it.

Three things differ from executing-plans in autonomous mode:

- **Blockers and ambiguities don't stop you.** Choose the most reasonable option, log it, and carry on. Mark what you're unsure of *provisional* so the user reviews it first.
- **Plan deviations and "Declined to judge" outcomes** go in `design-decisions.md`, not a separate progress record.
- **Stop only for** destructive, irreversible or outward-facing actions the user didn't authorise at kick-off (pushing, deploying, migrating shared data, deleting things you didn't create); a discovery that invalidates the plan's goal; or verification that still fails after two genuinely different approaches. Finish everything else first, then put the question at the end of your report, so the user comes back to one question rather than a stalled session.

## 5. Finish

1. Stop what you started to keep the run alive, and remove what agents left behind.
2. Report what was built, the verification evidence (commands and output), what you refactored first and why, open or provisional decisions, and anything deferred. Give the full absolute path of `design-decisions.md` and point to its provisional entries first. If the run hit the same trouble repeatedly, suggest the **retro** skill.
3. Offer the integration options as **executing-plans** describes.

If the plan has only a few steps, skip the delegation and the run setup and just do the work, but still log the decisions you made on the user's behalf.
