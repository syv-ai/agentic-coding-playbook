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

## Before you write

Every handoff loses something: the next agent gets your summary, not the reasoning behind it. When the next phase needs that reasoning verbatim, continuing in the same session is usually better. Hand off when the work moves to another harness, machine or person, when this context has degraded (several failed attempts, a lot of noise), or to split off a side task.

If the next session runs in the same harness and needs everything said so far, the harness may be able to fork the conversation itself, which keeps the full history: `/fork` in Claude Code (or `/subtask` for a side task, in recent versions), `codex fork` in Codex, `/fork` or `/clone` in Pi. Tell the user that is the better route and write no document.

Otherwise, ask the user the questions whose answers would make the next session clearer: decisions still open, priorities between remaining tasks, what is out of scope, constraints that never made it into the conversation. Use your harness's question tool, or plain text. Ask only what the conversation and repo cannot answer, and skip this step when nothing is unclear.

If the user passed arguments, treat them as what the next session will focus on and tailor the document to it.

## The document

- Start with the date and time you wrote it, and tell the next agent that every claim was true then but may have moved on: check any state (branches, PRs, issues) before acting on it.
- Reference what is already captured elsewhere (specs, plans, ADRs, work items, commits, diffs) by path or URL instead of repeating it. What exists only in this conversation, such as a spec or plan that was never saved, goes in in full.
- Include a "suggested skills" section naming the skills from this collection that fit where the work stands (for example **executing-plans** to carry out an existing plan, or **systematic-debugging** for an open bug).
- Redact secrets and personal data.

Save it in a shared `handoffs` folder in the OS temp directory (`$TMPDIR`, else `/tmp`; `%TEMP%` on Windows), with a name that says what it is (`handoffs/checkout-redesign.md`). Don't write it into the repo or commit a copy.

If this session was harder than it should have been, suggest that the user run the **retro** skill before clearing it, so the environment improves for the next session. Suggest it; don't run it.

## Deliver it

When the document is ready, end your message with one line the user can copy and paste as the next session's first prompt, using the file's full absolute path, resolved (for example with `realpath`), never a relative path or `$TMPDIR/…`:

```
Read @/tmp/handoffs/checkout-redesign.md
```

Don't summarise the handoff in the conversation: nothing you write here carries over to the next session, so it is work done twice. Before the line, add a few lines only if there is something the user needs to know before clearing this session (a decision still theirs to make, something left running, uncommitted work). Otherwise the line is the whole message.

If the next session won't run on this machine (a cloud session, a teammate's laptop), a temp file can't reach it: give the document itself in a code block for the user to paste into that task, in place of the line.
