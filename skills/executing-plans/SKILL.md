---
name: executing-plans
description: Executes a written implementation plan task by task, verifying each step and reviewing the result against the plan before calling it done. Use when there is an existing plan to implement, in this session or one started fresh from a handoff.
---

# Executing plans

## 1. Load and review the plan

1. Read the plan, and the spec it references if there is one. The spec is the authority: where the plan contradicts it, the spec wins. Note the plan's global constraints; they apply to every task.
2. Review it critically. Scan for conflicts between what tasks produce and what later tasks consume (the Interfaces lines, if the plan has them), and for anything unclear, contradictory or missing. Raise them all as one batched question before Task 1, with your harness's question tool or in plain text.
3. Track progress somewhere that survives compaction: the plan's checkboxes, or a progress file the project's conventions allow, plus your harness's todo tool if it has one. If you are resuming, or your context was compacted, trust that record and `git log` over your memory of what you did.
4. Branch before your first edit. If `git branch --show-current` prints the default branch (`main` or `master`), create a branch for this plan and commit there; this needs no permission, so do it and keep going. Commit on the default branch only when the user has said so explicitly: "execute the plan" and "go ahead" ask for the work, not for where it lands. Beyond that, follow the project's branching conventions, and name the branch in your final message.

## 2. Execute the tasks

For each task:

1. Mark it in progress and re-read the task's text, even if you remember it: your memory is a summary, the task has the exact names and values.
2. Follow the steps. Where a step says to use a skill (for example **tdd**, the test-first loop), use it.
3. Run the verification the task specifies and read the output. Redirect long test output to a file and read its tail, so it doesn't fill your context.
4. Mark it complete only when all of this is true, with evidence from this session: every test the task names exists, ran, and you read its output; the final run passed; each expected result in the task was compared against the real output; any deviation is recorded. Tick the progress record in the same step as the work (the same command as the commit, say), not in a batch later.

**Small plan errors** (a misnamed function, a wrong path, a step that contradicts the spec in a minor way): choose the smallest change that satisfies the spec, record it in the progress record as `deviation: <what> — <why> — <cost if wrong>`, and continue.

Use **systematic-debugging**, the root-cause process, when a verification failure isn't obvious.

**Stop and ask** instead of guessing when you hit a real blocker (a missing dependency, an instruction you don't understand, a plan gap that prevents progress, a choice only the user can make) or when verification keeps failing. Return to section 1 if the user updates the plan or the approach needs rethinking.

**After two failed attempts at the same fix**, stop. Tell the user what you learned and suggest continuing in a fresh session; the **handoff** skill writes the starting point down.

## 3. Verify the whole change

- Run the plan's end-to-end verification and the project's full test suite (and lint/build if the project has them).
- **UI changes:** look at the real running result. Take a screenshot, with browser automation if your harness has it, compare it with the design or the plan's description, and fix the differences.
- Report the commands you ran and what they returned, or the screenshot.

## 4. Review against the plan

Before reporting the work as done, get a review of the diff in a fresh context. Commit the work first, or make sure the diff covers uncommitted changes and new files too: `git diff <base>...HEAD` sees only commits, and no `git diff` shows untracked files (list them with `git ls-files --others --exclude-standard`).

- **With subagents:** give a reviewer subagent with a fresh context the diff, the plan, the spec and your recorded deviations, on the most capable model available (name it explicitly where the harness lets you, since an omitted model usually inherits the session's). Ask it to:
  - check that every requirement is implemented, the planned tests exist, and nothing outside the task's scope changed;
  - check each line of the plan's review focus deliberately (pass them verbatim);
  - judge behaviour the spec is silent on by what a reasonable user would expect;
  - list under "Declined to judge" every behaviour it set aside as out of scope, one line each with the reason;
  - label each finding Critical (wrong or broken for users), Important (a requirement or likely input not handled) or Minor (everything else);
  - do the review itself rather than spawning further subagents;
  - report **only gaps that affect correctness or the requirements**.
- **Without subagents:** do a deliberate self-review with the same checklist, reading the diff as if someone else wrote it, and say in your report that the review was a self-review.

**Grade the findings yourself.** The reviewer's severity is advice; re-grade each finding by what a user gets if it ships. Decide each "Declined to judge" line the same way: it becomes a finding, or a recorded deviation saying why it stands. Fix the Critical and Important findings in one pass, each with a test that fails first, then run the full suite. List Minor findings as Deferred instead of fixing them. A reviewer asked to find gaps will usually report some even when the work is sound, so don't chase style suggestions and speculative edge cases.

## 5. Finish

Before the final review, run the closing checks the plan lists after its last task (end-to-end verification, cleanup). They belong to no task, so nothing else will run them; plan-authoring notes aren't steps.

Summarise what was built, the verification evidence, every deviation and decision you recorded (with its cost if wrong), and the deferred findings (copy them into the pull request description if you open one; git history can't recover them). Then offer the integration options — merge, open a pull request, or leave the branch as it is — and do what the user chooses.

## Harness notes

- **Keep going until verification passes:** a goal command (`/goal <condition>` in Claude Code and Codex; in Copilot CLI `/goal` starts autopilot with an objective) or, in Claude Code, a Stop hook as a deterministic gate.
- **No check-ins:** the user can start **work-autonomously** to run a plan end to end; it is a command only they can start.
- **Workflows:** in Claude Code, a large plan with independent tasks can run as a workflow, but only when the user opts in, by typing `ultracode` in a prompt or asking for a workflow.
