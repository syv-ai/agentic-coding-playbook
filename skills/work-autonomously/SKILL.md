---
name: work-autonomously
description: Carries a plan, spec or PRD through to verified, working code without check-ins, logging each decision in design-decisions.md.
disable-model-invocation: true
argument-hint: "[path or link to the plan, spec or PRD]"
---

# Work autonomously

You own this task end to end: planning, the design decisions that come up during implementation, and execution. The user is about to step away. Ask everything you need up front, then work without check-ins and leave a record of every decision you made on their behalf.

## 1. Kick-off: the only planned conversation

1. **Find the input.** Use the plan, spec or PRD the user passed. If there is none, ask for it. If what you get is a rough idea rather than a spec, suggest **brainstorming** or **writing-plans** first: autonomy on an undefined goal produces confident work on the wrong thing.
2. **Understand the ground.** Delegate exploration of the affected code to subagents (see §3) and get back a compact map: the modules involved, the existing patterns for this kind of change, the tests, and the verification commands. The **zoom-out** skill describes the shape of that map.
3. **Settle the done gate:** what must hold before this work counts as done. Propose it from what the project already has, and put it in the kick-off batch for the user to confirm or correct. The gate has two parts:
   - **The check command:** one command that exits non-zero when the work isn't ready. Look for the one the project already runs: a `preflight.sh`, `ci.sh` or `check.sh`, `make check`, a `check` script in the package manifest, or the steps in the CI workflow. If the user names a script, use exactly that. If there is none, propose one that chains the project's test, lint, typecheck and build commands, and with the user's agreement add it to the repo as the first commit, since it outlives this run.
   - **The review:** what review the change needs before it's done. The default is a fresh-context review of the whole diff against the plan (§5). Ask whether the project or the user wants more: a design pass with **improve-code-design**, a test pass with **review-tests**, a security review, the harness's own review command, or a human reviewer on the pull request. Check AGENTS.md, CLAUDE.md, CONTRIBUTING and the pull-request template for review rules first.

   Ask also how to enforce the gate: by these instructions alone, a goal command, a stop hook that runs the check command, or CI on a pull request. Only the last two are deterministic; [GATE.md](GATE.md) explains the options and sets up the stop hook. Write the agreed gate at the top of `design-decisions.md` (format in [DECISIONS.md](DECISIONS.md)), and if the user chose the stop hook, set it up before starting work.
4. **Ask once, in one batch, before turning on any autonomous mode.** Once Copilot CLI's autopilot is running, it answers the agent's questions with its own best guess, and Codex offers its question tool only in Plan mode by default. Use your harness's question tool, or plain text. Besides the done gate, ask only what the code, a reasonable assumption or established practice can't settle: product intent, scope edges, trade-offs only the user can weigh, and actions that need their permission (see §5).
5. **Make sure routine work won't stall on permission prompts.** Confirm with the user that the harness can run the routine commands this task needs without asking: auto mode in Claude Code (`--permission-mode auto`, which still blocks risky actions), `approvals_reviewer = "auto_review"` with the `on-request` approval policy in Codex, the Auto-review run mode in Cursor, `/allow-all` or autopilot in Copilot CLI. The stop-for list in §5 still applies whatever the harness allows.
6. **Set the goal** if the harness has a goal command (`/goal` in Claude Code and Codex; in Copilot CLI `/goal` starts autopilot with an objective). Make the whole done gate the goal, not just the tests, for example: `<check command> exits 0 on the final tree, and a fresh-context review of the full diff is recorded in design-decisions.md with no open Critical or Important findings`. A goal command is judged by a model, so it keeps the loop going but is not a deterministic gate; [GATE.md](GATE.md) covers the parts that are.
7. **Keep the machine awake**, or run in the cloud. See §6.

From here on, work without check-ins.

## 2. Decide, record, continue

When a design question comes up, decide it yourself and keep going. Resolve it in this order:

1. **Conform to the codebase.** Do it the way the code already does it. Reuse the existing helpers, patterns, libraries and naming, and don't build a second way of doing something the code already does.
2. **Code design doubts:** use the reference files of the **improve-code-design** skill (in its folder, next to this skill's): FAMILIES.md for the named anti-patterns and their remedies, and NEGATIVES.md for the patterns that look wrong but aren't.
3. **Architecture doubts:** use the **improve-codebase-architecture** skill's LANGUAGE.md and DEEPENING.md: prefer deep modules, put seams where behaviour actually varies, and don't add layers that only pass calls through.
4. **Otherwise,** use established best practice for the stack.

**Log every decision you make independently** in `design-decisions.md` as you make it, not at the end. Use the format in [DECISIONS.md](DECISIONS.md). Put the file next to the plan or spec if it lives in the repo; otherwise put it where the project's instructions file (AGENTS.md or CLAUDE.md) says documents go, or at the repo root. Choices dictated by the plan or by an existing convention don't need an entry.

## 3. Your context is the budget

Your context has to last the whole task, so spend it on decisions and let subagents do the reading and the bulk of the work.

- **Delegate** exploration, self-contained implementation tasks, test-failure investigations and reviews. Keep for yourself the plan, the decisions, the integration between tasks and the final judgement.
- **Model:** run subagents on the strongest model available, and never a weaker one than the model you are running on. Set it explicitly where the harness allows, because an unset model may fall back to a default: the `model` parameter on each Agent call in Claude Code (`model: "opus"`), `agents.default_subagent_model` or a custom agent's `model` in Codex, a custom agent's `model` frontmatter or `/subagents` in Copilot CLI.
- **Waiting:** in Claude Code, subagents may run in the background. Wait for their completion notifications instead of polling their output.
- **Brief fully.** Start each subagent with a fresh context window and give it the goal, the relevant files, the conventions to follow, the decisions already logged that affect its work, and how to verify it. Ask for a short result: what changed, the verification output, and anything that needs a decision. Don't ask for file dumps. Before sending a brief, check what it asks for against the project's own rules: a brief that asks for something the rules reject costs a review round to undo.
- **Parallelise** independent tasks, and run tasks that touch the same files one after another.
- **A concurrency cap never skips a check.** When a limit on parallel agents is reached, run the remaining reviews or checks one after another; a check skipped to fit the cap comes back as a failed review.
- **Clean up what agents leave behind.** Each worktree, container or scratch copy an agent made is removed once its work has landed or been abandoned. Left behind, they fill the disk over a long run.

## 4. Fix the foundation first

If accidental complexity is in the way (duplicated logic you would have to change in several places, a tangled module, a shallow abstraction the feature would have to work around), fix it first:

- Keep the fix scoped to what blocks this task. The rest of the codebase's cleanup is not part of this job.
- Behaviour must stay the same: tests pass before and after. If the area has no tests, add characterisation tests first.
- Keep the refactor as a separate step (and commit, if you're committing) before the feature work, and log it in `design-decisions.md`.

## 5. Execute and verify

Follow the **executing-plans** skill for the task loop, verification, and the final review against the plan. Use **tdd** (test first) where a task has a testable seam and **systematic-debugging** (find the root cause) when a failure isn't obvious. The done gate adds these rules:

- **Run the check command after every task**, not only at the end, and don't start the next task while it fails. Send long output to a file and read its tail.
- **Review each task on long plans.** When the plan has more than about five tasks, give each finished task to a fresh-context reviewer before starting the next one. It checks only that the task matches its plan text and that the planned tests exist. Problems caught per task stay small, and the final review doesn't drown in them.
- **The final review covers the whole diff of the final tree**, as executing-plans §4 describes, plus every extra review the gate names, each from a fresh-context reviewer. Give reviewers the diff, the plan, the spec and `design-decisions.md`, and not your own summary of the work: a reviewer handed your account of it tends to confirm it. Ask it to read the changed code and tests itself, and to run the check command if it doubts a claim.
- **Record the review** in `design-decisions.md` (format in [DECISIONS.md](DECISIONS.md)): which reviews ran, the commit they reviewed, and what happened to each finding. Commit the work before the final review, so the record names exactly the code that was reviewed; local commits on the working branch need no permission. After fixing findings, run the check command again. If the fixes went beyond the findings' own scope, have the fix diff reviewed too.

Three more differences apply in autonomous mode:

- **Blockers and ambiguities don't stop you.** Choose the most reasonable option, log it, and carry on. Mark anything you're unsure of as *provisional* in the log so the user reviews it first.
- **Record plan deviations and "Declined to judge" outcomes** in `design-decisions.md` (format in [DECISIONS.md](DECISIONS.md)), not in a separate progress record.
- **Stop only for:** destructive, irreversible or outward-facing actions the user didn't authorise at kick-off (pushing, deploying, migrating shared data, deleting things you didn't create); a discovery that invalidates the plan's goal; or verification that still fails after two genuinely different approaches. In those cases, finish everything else you can first, then put the question at the end of your report, so the user comes back to one question rather than a stalled session.

## 6. Keep the machine awake (macOS), or run in the cloud

If the harness can run the task in the cloud, offer that instead of keeping a laptop awake: `claude --cloud "<task>"` in Claude Code, `codex cloud exec` in Codex, `/delegate` in Copilot CLI, Cloud Agents in Cursor. Otherwise, on macOS (`uname` prints `Darwin`), run `caffeinate` before starting long work so idle sleep doesn't pause the session:

```bash
caffeinate -ims -t 43200 >/dev/null 2>&1 &   # no idle/disk/system sleep, 12 h cap
echo $!                                       # note the PID to stop it at the end
```

The time cap stops it even if the session dies. `-s` only applies on AC power, and closing the lid still sleeps the Mac, so tell the user to keep it plugged in and open. On Linux, `systemd-inhibit` does the same job. On other systems, skip this step.

- In Claude Code, start `caffeinate` from the main session, not from a subagent: a background command a foreground subagent starts stops when that subagent ends. An interactive local session puts no time limit on background commands; `-p`, SDK and cloud sessions do (30 minutes by default), so there it won't last the run.
- Codex has an experimental `features.prevent_idle_sleep` setting that keeps the machine awake while a turn is running.

On a long local run, also watch the machine's health, since a full disk or exhausted memory stalls every agent at once. What counts as low varies a lot between machines and runs, so before starting, look at how much disk and memory this machine has free and how much the run is likely to take (worktrees, builds, containers), and set a limit for each from that. Then run a background check, written with the commands this machine has, that exits, and so wakes you, only when a limit is crossed, rather than one that reports on a schedule. When it fires, start no new agents and clean up what agents left behind; if that doesn't free enough, pause and ask the user.

## 7. Finish

1. **Hold the done gate.** The work is done only when the check command exits 0 on the final tree, every review the gate names is recorded against that tree, and no Critical or Important finding is open. If a gate can't be met (§5's stop-for list), say so at the top of the report instead of calling the work done.
2. Stop `caffeinate` (`kill <pid>`), the health check and any gate hook you added, and remove what agents left behind.
3. Report: what was built, the gate evidence (the check command, its exit code and the tail of its output, run on the final tree in this session), the review record (each review that ran and each finding's outcome), what you refactored first and why, open or provisional decisions, and anything deferred. Give the full absolute path of `design-decisions.md` and point to its provisional entries first. If the run hit the same trouble repeatedly, suggest the user run the **retro** skill on this session.
4. Offer the integration options (merge, open a pull request, or leave the branch) as **executing-plans** describes. If the gate includes CI or a human reviewer, a pull request is where that part runs.

## Scale to the task

If the plan has only a few steps, skip the delegation, the per-task reviews and the caffeinate step and just do the work, but still log any decision you made on the user's behalf, and still hold the done gate: the check command passes and the final review is recorded.
