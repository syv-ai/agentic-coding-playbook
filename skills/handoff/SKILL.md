---
name: handoff
description: Compacts the current conversation into a handoff document so another agent can pick up the work. Use when you want to hand off to a fresh session, or when continuing in a clean context would work better than carrying this one forward.
---

Write a handoff document summarising the current conversation so a fresh agent can continue the work.

The handoff is a very important task, possibly the most important one. One of the main ways our work gets derailed is a handoff whose instructions, information and context are inaccurate, too opinionated, or give too little insight into the context of the work.

## Inform, don't railroad

The next agent will see the code and the problem with fresh eyes, and it can only use them if the handoff leaves it room to.

- **Match the specificity to the work.** A mechanical remainder (apply the agreed rename to the last three files) can be spelled out step by step. Open-ended work (a design still forming, a bug not yet understood, a programme with many tasks ahead) gets the goal, the context and the constraints, not a script of steps or success criteria you made up while writing the handoff.
- **Separate what is settled from what you think.** Decisions the user made, facts you verified and criteria the user or the spec set go in as such. Your hunches, your preferred approach and anything you didn't check are marked as yours, so the next agent can weigh them instead of obeying them.
- **Cover the whole of ongoing work, not only the next step.** If work is ongoing (for example, you are orchestrating a multi-step plan), fitting the handoff solely to the next immediate steps can be detrimental: the next agent finishes those steps and has lost the thread. Give the overall goal, where the work stands in it, what remains, and how you have been running it.
- **Check it before you send it.** Reread the document against the conversation and the repo: paths, names, states ("tests pass", "merged") and decisions should be true now, not as you remember them.

Every handoff loses something: the next agent gets your summary, not the reasoning behind it. When the next phase needs that reasoning verbatim, continuing in the same session is usually better. Hand off when the work moves to another harness, machine or person, when this context has degraded (several failed attempts, a lot of noise), or to fork off a side task.

Some harnesses can fork the conversation itself, which keeps the full history instead of a summary: in Claude Code, `/fork` (or `/subtask` for a side task, in recent versions); in Codex, `codex fork`; in Pi, `/fork` or `/clone`. Use those when the next session runs in the same harness and needs everything said so far.

Save the document in a shared `handoffs` folder in the OS temp directory (`$TMPDIR`, else `/tmp`; `%TEMP%` on Windows), with a name that says what it is (`handoffs/checkout-redesign.md`). Don't write it into the repo or commit a copy. If the next session won't run on this machine (a cloud session, a teammate's laptop), paste the document's content into that task instead.

Before writing, ask the user the questions whose answers would make the next session clearer: decisions still open, priorities between remaining tasks, what is out of scope, constraints or context that never made it into the conversation. Ask with your harness's question tool; if it has none, ask in plain text. Ask only what the conversation and repo cannot answer, skip this step when nothing is unclear, and fold the answers into the document.

Include a "suggested skills" section naming the skills from this collection the next agent should invoke for where the work stands (for example **executing-plans** to carry out an existing plan, or **systematic-debugging** for an open bug).

Do not duplicate content already captured in other artifacts (specs, plans, ADRs, work items, commits, diffs). Reference them by path or URL instead.

If this session was harder than it should have been, suggest that the user run the **retro** skill (`/retro` in Claude Code) before handing off, so the environment improves for the next session. Suggest it; don't run it.

Redact any sensitive information, such as API keys, passwords, or personally identifiable information.

If the user passed arguments, treat them as a description of what the next session will focus on and tailor the doc accordingly.

## Deliver it

When the document is ready, end your message with one line the user can copy and paste as the next session's first prompt, using the file's full absolute path, resolved (for example with `realpath`), never a relative path or `$TMPDIR/…`:

```
Read @/tmp/handoffs/checkout-redesign.md
```

Don't summarise the handoff in the conversation: nothing you write here carries over to the next session, so it is work done twice. Before the line, add a few lines only if there is something the user needs to know before clearing this session (a decision still theirs to make, something left running, uncommitted work). Otherwise the line is the whole message.
