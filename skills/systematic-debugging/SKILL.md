---
name: systematic-debugging
description: Root-cause debugging for bugs, test failures, flaky tests, build failures, performance regressions and unexpected behaviour, built around a fast reproducible feedback loop and runtime evidence. Use before proposing a fix whose cause isn't already clear, when something passes locally but fails in CI, when a quick fix seems obvious, or when earlier fixes didn't hold.
---

# Systematic Debugging

Find the cause before changing code. The core of this skill is the feedback loop: one command you can run yourself that says "bug present" or "bug gone". With it, hypotheses and bisection are mechanical. Draw conclusions only from output you have observed, never from how you expect the code to behave.

## Scale to the bug

A debugging or implementation request authorises clear, low-risk, in-scope bug
fixes without another approval checkpoint; a diagnosis-only request does not
authorise edits. Resolve technical uncertainty through investigation. Ask only
when unresolved intent, a material scope or behaviour change, meaningful risk, or
consequential permission requires a user decision.

If the cause is already clear (the error names the line, the fix fits in one sentence) and a test covers the area, skip the steps: write or extend a test that fails, fix, watch it pass. Use the full process when the cause is unclear, the bug is intermittent, or a first fix didn't work.

## Keep a debug log

For anything beyond a quick fix, keep a short notes file (or use the work item): the loop command and the exact symptom, each hypothesis with its status (open, ruled out, confirmed) and the evidence, and each fix tried. Re-read it after compaction or when resuming. At cleanup, delete it or fold the useful part into the commit or PR.

## Redact secrets first

You will show commands, output and captured artifacts. Write `<REDACTED>` in place of every secret. Build loops against environment variables so credentials stay out of what you show. From HAR files, logs and request dumps, quote only the lines that carry the signal; they usually also carry auth headers. When instrumenting near credentials, log whether a value is set, never the value.

## 1. Build a feedback loop

Spend real effort here: a failing test at the seam that reaches the bug, a script against a running server, a CLI run diffed against known-good output, a headless browser script, a replayed payload, a bisection script. Then make it faster, sharper and more deterministic. Options, flaky bugs and bisection: [feedback-loops.md](feedback-loops.md).

The step is done when you can name one command, have run it at least once, and can show the invocation and its redacted output. The command is:

- **Red-capable:** it drives the actual bug path and asserts the user's exact symptom, so it goes red on this bug and green once fixed. "Runs without erroring" doesn't count.
- **Deterministic:** same verdict every run, or a pinned, high failure rate for a flaky bug.
- **Fast:** seconds, not minutes.
- **Agent-runnable:** you can run it without a person.

If you catch yourself reading code to build a theory before this command exists, stop and go back to building it.

**When only the user can trigger the bug** (a UI flow, a device, production): give them exact repro steps, add tagged instrumentation that writes JSON lines to a file you can read, and have them run the steps while you read the file. Keep the instrumentation in until the user confirms the fix.

**If no loop is possible at all,** say so and list what you tried. Ask for access to an environment that reproduces it, a redacted captured artifact (logs, HAR file, core dump, recording), or permission to add temporary instrumentation where it happens.

## 2. Reproduce and minimise

Run the loop and watch it go red. Then:

- **Confirm it's the user's bug,** not a different failure nearby. Record the exact symptom in the debug log.
- **Check what changed:** recent commits, dependencies, configuration, environment. If it worked before, bisect ([feedback-loops.md](feedback-loops.md)).
- **Minimise.** Cut inputs, callers, config, data and steps one at a time, rerunning the loop after each cut, until removing any remaining element makes it go green. A minimal repro leaves fewer suspects and becomes the regression test.
- **Trace bad values backward** to where they originate: [root-cause-tracing.md](root-cause-tracing.md). For a flaky test: [flaky-tests.md](flaky-tests.md).

If this needs a broad read of the codebase, delegate it to an exploration subagent with a fresh context if your harness has one.

## 3. Compare with what works

Find similar code in the project that works, and list every difference from the broken path, including the configuration and environment each assumes.

## 4. Hypothesise

Write 3–5 ranked hypotheses before testing any. Each makes a prediction: "if X is the cause, changing Y makes the bug disappear." A hypothesis without a prediction can't be tested; sharpen it or drop it. Show the list to the user if they're around; they often know which to test first or which are already ruled out. If they're away, proceed with your ranking.

For a hard bug, you can run parallel investigators, one per hypothesis, each trying to disprove the others. This is expensive and optional, and each one that edits code needs its own worktree.

## 5. Gather runtime evidence

Each probe tests one prediction and changes one variable. Pick the cheapest probe that tells the hypotheses apart:

- **Logs** at the boundaries that distinguish them, written to a file you read back.
- **A debugger or logpoint** for state at one moment or a deep call chain. A long debugger session can go to a subagent.
- **Browser devtools** for the console, network and DOM; **traces** for timing and cross-service flows.
- **For performance,** measure a baseline first and bisect; logs rarely help.

Tag every line you add (for example `[DEBUG-a4f2]`) so cleanup is one search. Tools, CLIs and production sources: [evidence-sources.md](evidence-sources.md). Update the debug log after each probe.

## 6. Fix with a regression test

Turn the minimised repro into a test at a seam that reproduces the real triggering pattern; use the **tdd** skill's red-green loop. A test too shallow to trigger the bug gives false confidence, and if no such seam exists, record that as a finding. Watch the test fail first. If you forced the red by changing code or a fixture, diff against a pristine copy to prove the change landed. Then apply one fix at the root cause, with no bundled refactoring.

Don't weaken, skip or delete tests to hide a failure, or special-case test inputs
in production code. If a test looks wrong, check its expectation against the
requirements and public behaviour. Correct a demonstrably stale or incorrect test
within scope while preserving meaningful coverage; do not infer the expected
result from the implementation alone. Ask only when the intended behaviour
remains unresolved or changing it needs a user decision.

**If the fix doesn't hold,** revert it, note it in the debug log, and return to
step 4 with the new evidence (to step 2 if the repro itself was wrong). **After
two failed fixes, stop patching and reassess.** Repeated failures usually mean the
approach or the architecture is wrong, not the latest hypothesis. Recheck the
evidence and assumptions before trying again; continue only with a materially
different, evidence-backed hypothesis. If no such path remains, report the
blocker rather than making more speculative changes. Ask the user only when
progress needs their decision, access or permission. If the context is saturated
with failed attempts, use the **handoff** skill to prepare a fresh session.

## 7. Verify and clean up

Show the evidence rather than claiming the fix:

- Rerun the original loop against the unminimised scenario and show it green.
- Run the wider suite, not only the new test.
- Compare old and new behaviour on a few nearby inputs. Passing tests don't prove a fix is correct.
- If the user did the repro, they confirm the fix.

Then remove the instrumentation (search for the tag; for a repro the user ran, only after they confirm the fix), delete throwaway harnesses, record the confirmed cause where the project records such things (commit, PR, work item), and delete the debug log. Ask what would have prevented the bug; if the answer is structural (no good seam, hidden coupling), suggest the **improve-codebase-architecture** skill, which looks for shallow modules to deepen.

## When there's no root cause

If the evidence runs out, write down what you investigated and ruled out, add handling or monitoring at the symptom so the next occurrence leaves better evidence, and tell the user plainly that the cause is still unknown.

## Signs you've drifted into guessing

Several changes in one run, a fix you can't explain, a second fix stacked on one that didn't work, or "fixed" without rerunning the loop. Go back to the loop.

## Harness notes

- **Cursor:** Debug Mode runs the user-reproduction pattern above.
- **Claude Code:** `/goal` or a Stop hook can act as a verification gate, for example "the repro command exits 0 and the full suite passes, with no test file modified".
- **Browser bugs:** Chrome DevTools MCP gives the agent console, network, DOM and performance traces; Playwright scripts and traces work without MCP.
- **Without MCP,** use CLIs: `npx playwright trace` to read a trace, `gdb -batch` or `lldb --batch` for stack and state, `rr` to record and replay, `git bisect run` for regressions.
