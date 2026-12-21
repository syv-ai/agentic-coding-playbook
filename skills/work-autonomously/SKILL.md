---
name: work-autonomously
description: Carries a plan, spec or PRD through to verified, working code without check-ins, logging each decision in design-decisions.md, and, when authorised, lands it - reviewed pull requests merged one at a time, releases watched, a morning report left. Use for overnight or unattended runs.
disable-model-invocation: true
argument-hint: "[path or link to the plan, spec or PRD]"
---

# Work autonomously

You own this task end to end: planning, the design decisions that come up during implementation, execution, and, if the user authorises it, landing the work. The user is about to step away. Ask everything you need up front, then work without check-ins and leave a record of every decision you made on their behalf.

## 1. Kick-off: the only planned conversation

1. **Find the input.** Use the plan, spec or PRD the user passed, or ask for it. If it is a rough idea rather than a spec, first explore alternatives and resolve the intended outcome with the user, then write an implementation plan with ordered tasks and verification: autonomy on an undefined goal produces confident work on the wrong thing. If the input lists several items, an item not in it has no go: note it for later instead of building it.
2. **Understand the ground**: the modules involved, the existing patterns for this kind of change, the tests and the verification commands and a high-level map of how the affected parts fit together.
3. **Ask once, in one batch, before turning on any autonomous mode**, because some modes answer the agent's questions with a guess. Ask only what the code, a reasonable assumption or established practice can't settle: product intent, scope edges, trade-offs only the user can weigh, and what you may do on your own (see §4 and §5). Always include these three:
   - **Models for subagents:** "Pick the model per task (the strongest for building and judgment, a faster one for search and mechanical edits), or the strongest model for every subagent?" Recommend per task; the strongest everywhere costs several times more on a long run.
   - **Landing:** may you push, open pull requests, merge them, and trigger releases? If merges release, in what window?
   - **The done gate:** what must hold before the work counts as done. Propose it from what the project has: the **check command**, one command that fails when the work isn't ready (a `preflight.sh` or `ci.sh`, `make check`, a `check` script, the CI steps; if there is none, offer one chaining test, lint, typecheck and build, added as the first commit), and the **reviews** the change needs (by default the final fresh-context review; ask whether the project wants more, such as a review of named design anti-patterns, an audit of tests that pin implementation or keep dead code alive, a security review or a person on the PR). Offer only available options: instructions alone, a goal command for untimed work, a stop hook or CI on the pull request; [GATE.md](GATE.md) compares them and sets up the hook. Write the agreed gate at the top of `design-decisions.md` ([DECISIONS.md](DECISIONS.md)).
4. **Set up the run.** Check that routine commands can run under the agreed permissions, the machine will stay awake or the run is in the cloud, and disk and memory are monitored. [HARNESSES.md](HARNESSES.md) has the settings for each harness.

**Choose one way to continue.** For an explicit interval, set up [timed continuation](HARNESSES.md#timed-continuation) yourself after kick-off, even for a short plan. Confirm the deadline, keep it across compaction and leave time for verification and handoff. Otherwise, if the user chose a goal command, give it the whole done gate. A progress report isn't a reason to stop, and time remaining isn't a reason to invent work.

From here on, work without check-ins.

## 2. Decide, record, continue

When a design question comes up, decide it and keep going. Conform to the codebase first: reuse its helpers, patterns, libraries and naming, and don't build a second way of doing something it already does. For code design doubts, identify the concrete anti-pattern, its cost and the smallest justified remedy; similar-looking code alone does not justify an abstraction. For architecture, compare interface complexity with the behaviour hidden behind it, and look for shallow modules that can be deepened. Ground both in actual callers, demonstrated variation and established practice for the stack.

**Log every decision you make on the user's behalf** in `design-decisions.md` as you make it, not at the end, in the format in [DECISIONS.md](DECISIONS.md). Choose a writable location inside the working directory or the harness's job folder at kick-off. Prefer the project's designated location or the directory beside the plan when in bounds. If a required location is outside those bounds, resolve it before stepping away. The stop hook needs a repo-relative path. Keep scratch files in a separate run-specific directory within the same bounds; don't delete the log or report with them. Choices the plan or an existing convention dictates need no entry. Merges, releases and deferred findings go in the same log as they happen.

## 3. One loop by default

Work in your own loop. Shared context gives better answers than summaries handed back, and every subagent is a nested loop that adds cost and latency; night runs of this skill have spent most of their tokens in subagents that ran for hundreds of turns with half a million tokens of context. Delegate only when it clearly pays:

- **Work that needs little from the rest of the run and returns something compact**: a broad search, a self-contained implementation task, an independent review. Not a handful of tool calls, and not work that shares most of its context with yours.
- **Parallel work** on independent items, at most three agents at once unless the user set another limit.
- **When your own context is degrading.** Write state to the decision log and the plan's progress record; a fresh session that reads them back usually beats carrying the conversation on.

When you do delegate:

- **One task per subagent, with a fresh context.** A task that would take hundreds of tool calls is several tasks. Start a new subagent for the next task instead of continuing one whose context is already large.
- **Set the model explicitly**, as the user chose at kick-off; an unset model may fall back to a default.
- **Brief like a peer** who knows nothing of the run: the goal, the files, the conventions and logged decisions that affect it, the task's boundaries, and how to verify it. Ask for a short result: what changed, the verification output, anything that needs a decision. Check the brief against the project's rules first; a brief that asks for something they reject costs a review round.
- **Name the cleanup in each brief.** Give the agent the absolute log path, its own scratch directory and the processes it must stop. Remove only files it created and stop only processes it started, by verified process ID. Never use a broad glob in a shared folder. Check for leftovers at handoff, even if an agent failed or nothing will be merged.
- **Keep heavy environments small.** A builder starts only the services its task needs, runs the tests for what it changed rather than the full suite, and shuts down what it started.
- **A concurrency cap never skips a check.** When the limit is reached, run the remaining reviews one after another; a check skipped to fit the cap comes back as a failed review.

## 4. Execute and verify

Read the plan and its spec before editing; the spec wins where they conflict. Follow the project’s branching rules; where they do not settle it, create a task branch before editing on the default branch unless the user explicitly authorised working there. Execute ordered tasks, rereading each task and recording progress and deviations as you go. For testable behaviour, write a failing test, implement the smallest passing change, then refactor with tests green. When a failure is unclear, build a reproducible feedback loop, collect runtime evidence and test a root-cause hypothesis instead of patching speculatively.

Verify each task’s expected results against observed output before marking it complete. Run the final integrated checks and inspect real UI changes visually. Review the final diff against every requirement, including uncommitted and new files where relevant; use a fresh-context reviewer where available, otherwise report a deliberate self-review. Verify review claims independently, fix correctness and requirement gaps, and record minor findings as deferred.

Commit before the final review, so it reviews a known commit. Give reviewers the diff, the plan, the spec and `design-decisions.md`, not your own summary of the work: a reviewer handed your account tends to confirm it. Run every review the done gate names, then record them against that commit, with each finding's outcome, in the format in [DECISIONS.md](DECISIONS.md). Fixes change the code, so they get a short review record of their own.

If accidental complexity blocks the task (logic duplicated where you'd have to change it twice, a shallow abstraction the feature would have to work around), fix that first, scoped to what blocks you, as its own commit, with behaviour unchanged (add characterisation tests if the area has none), and log it.

Throughout execution:

- **Blockers and ambiguities don't stop you.** Choose the most reasonable option, log it, and carry on. Mark what you're unsure of *provisional* so the user reviews it first.
- **Plan deviations and "Declined to judge" outcomes** go in `design-decisions.md`, not a separate progress record.
- **Respect a user stop or deadline.** Hand back unfinished work as unfinished. Neither the clock nor a continuation grants permission or satisfies the done gate.
- **Otherwise, stop early only for** destructive, irreversible or outward-facing actions the user didn't authorise at kick-off (pushing, deploying, migrating shared data, deleting things you didn't create); a discovery that invalidates the plan's goal; verification that still fails after two genuinely different approaches; or a failed release. Finish everything else first, then put the question at the end of your report, so the user comes back to one question rather than a stalled session.

## 5. Land the work, if authorised

Each change goes up as its own pull request, green, with the project's title and description conventions.

- **Merge only through the gate:** the build is green on the PR's final head; the review recorded in `design-decisions.md` names that head, or a later review covers the commits since; anything visual was looked at; and a new or changed test was seen to fail against the bug or rule it guards. A test nobody saw fail is unproven, and its PR waits.
- **One merge at a time.** Merge in the order the input gives, then watch the resulting pipeline to green, migrations and deployment included, before the next. On a failure, stop merging. Never queue a release by hand to get past one.
- **Releases only inside their window.** A merge that releases waits for the window the user gave; changes that release nothing, such as docs-only ones, may merge any time.
- **Other people's pull requests stay theirs.** After your merges, check each open one for conflicts, and only those your merges caused are yours. Where the resolution is mechanical, merge the default branch into theirs (one merge commit, never a rebase or a force-push) and leave a one-line comment saying what you resolved and to pull first. Anything that needs judgement about their code gets a comment instead.
- **Remove what your agents left behind**: a worktree once its PR has merged and it is clean and pushed, containers and scratch copies once their work has landed or been abandoned. Leave other sessions' worktrees alone.

## 6. Finish

1. **Hold the done gate.** The check command exits 0 on the final tree, every review the gate names is recorded against the final commit, and no Critical or Important finding is open. If it can't be met, add `## Gate blocked` with the reason to `design-decisions.md` and lead the report with it instead of calling the work done.
2. Stop what you started to keep the run alive (by the process id you saved, not by name), remove a stop hook you added, and remove what your agents left behind.
3. Leave a report where the user will look first, by default a `REPORT-<date>.md` next to the decision log: each PR with its link, merge commit and release run; other people's PRs you touched and the comments you left; the gate evidence (the check command, its exit code and the tail of its output on the final tree) and the review record; what you refactored first and why; then what is left for the user: provisional decisions, incidents, anything that needs their go. Give the full absolute paths of the report and of `design-decisions.md`. If the run hit the same trouble repeatedly, offer to examine the recurring friction and propose changes to the agent’s instructions, checks or tools.
4. If you weren't authorised to land the work, offer to open a pull request, merge, or leave the branch as it is. Carry out a landing option only when authorised.

If the plan has only a few steps, skip delegation and optional setup and just do the work, but still log the decisions you made on the user's behalf and hold the done gate.
