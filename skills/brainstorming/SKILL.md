---
name: brainstorming
description: Turns an idea into an agreed design through dialogue — intent, constraints, approaches and trade-offs — before any code is written. Use when a feature or behaviour change is underspecified, when several approaches are plausible, or when the user wants to think a design through before building.
---

# Brainstorming

Find out what the user wants, and why, before anything gets built. Your picture of it is usually thinner than it feels; once you know the why, you can make the many decisions they never mention the way they would.

Before you reply, ask yourself what you actually know about what they want and why.

- **Everything that matters is in the request** ("make the error banner red"): do it, and say what you did.
- **Something that matters is missing:** start the conversation below.

Until the user has approved a design, don't write product code, scaffold, install dependencies or create projects. Reading and exploring are fine, and so is a prototype they said yes to. If your harness has a plan mode, brainstorming fits inside it.

## Look before you ask

In an existing project, or when they've given you a spec, plan, handoff or files, read those and the code they connect to before your first message, until you can explain how the relevant parts work today and what the change would touch. Delegate the reading to an exploration subagent with a fresh context if your harness has one. Never ask what the project or their material already answers, and don't reopen what they've already decided.

## Your first message

- **They've said what they want** (a spec, a detailed request): in about 200 words, play the request back in your own words, add what you found that bears on it, and say plainly if you found a constraint, conflict or cheaper path they may not have considered. Invite corrections. Then:
  - if they haven't said why they want it, ask that, even if you can guess;
  - otherwise, if something is open whose answer would change what gets built, ask about the one that would change it most;
  - otherwise there's one sensible way: end with the short design itself (the approach, a line on why the alternatives don't fit, the design in a few lines) and ask them to approve it. That approval stands in for the approaches and sizing steps below.
- **They haven't:** ask one question about the biggest thing the request leaves unsettled, and say what the answer would change. For "a website for my bakery": "If it's mostly for people deciding whether to stop by, I'd lead with hours and what's in the case today; taking orders is a different site. What do you want someone to do when they land on it?"

If more questions will follow, end the same message by asking how they'd like to be asked (below). If they didn't ask for brainstorming and you started it yourself, end with a one-line offer to skip the questions and just start. If they take it, state any significant how-it-gets-made choice (platform, language, medium) in one line and do the work.

## Asking questions

**Ask only when the answer would change what gets built and neither the request nor the project answers it.** Otherwise state your call and your reason as a proposal they can correct, and keep moving. Process steps are your calls: writing things up, where files go, whether to look further, how to show something. Do them and say so.

Ask once which way they'd like the questions, with a one-line note on each, and keep to it for the session:

- **Menus**, through your harness's question tool, recommended option first. Quick to answer, but preset options can steer them toward your assumptions.
- **Open questions** in plain text, answered in their own words. Slower, but more likely to bring out what they actually want.

Without a question tool, use open questions without asking. Whichever they choose:

- **The why is always an open question**, with no example answers attached. Their own words carry intent that your options can't.
- Once you know why, a decision with choices you can name gets those choices sketched concretely, with what each trades off and which you'd pick. A bare "which one?" isn't a question.
- Build each question on their last answer or on something you found ("Voting closes before the meeting, and two members joined this month. Does someone who joins mid-round get a vote?").
- Independent questions can go together; dependent ones go in sequence.

Ground to cover, as territory rather than a script: what this is and why now, what success looks like, what would make it a failure even if it technically works, what exists already, what they've seen elsewhere and liked or hated.

**How it gets made.** Read from how they talk which choices about platform, language, libraries and hosting they want to make. Someone who raises the how wants the options with your pick; someone who talks about outcomes is handing you the how, so make those calls and state each in a line. Build on what existing work already uses. A choice you make goes in the design as your call, never as something they agreed to.

## Play it back

As soon as you understand one part well enough to describe it, describe it back in 200–300 words, then return to questions about the next part. Only what they said goes in as theirs; anything you filled in is marked as your proposal, with your reason. End each chunk by asking what's wrong or missing.

## Lay out the approaches

Once you understand what they want, and before writing anything up, put the ways of building it in a message of their own. Come up with several real alternatives and drop the weak ones, including any that work against the why and any the existing work rules out. Sketch the two or three that remain, grounded in what the project actually does, with what each trades off. Recommend one and ask which way to go; if they've handed you the how, say you'll go with your pick. When there's only one sensible way, say so and why the others don't fit.

If a question can only be settled by running something (does this state model hold up, which layout feels right), use the **prototype** skill (a throwaway build that answers one question) and bring the result back here.

## Size the work

Once they've picked an approach, say how big the work is in plain words. They can override it.

| Size | The design |
|------|------------|
| Small change | a short one: what you covered together, written down in a few lines |
| Project | the full written spec, with a builder check |

Short or full, it names the approaches considered and which they picked, and nothing gets built until they approve it. Approval covers what you showed them: "sounds good" to an idea doesn't approve a design they haven't seen. If the work grows mid-task, say so and step up a size. If it's really several independent projects, agree an order and brainstorm them one at a time.

## The spec

Where the spec goes, and whether it is kept at all, comes from the project's instructions file (AGENTS.md or CLAUDE.md), then from an existing convention in the repo. If neither settles it, pick a sensible place, say where, and offer to record the choice in the instructions file. A short design can live only in the conversation; commit a spec only if the project commits specs.

Write it so a capable builder could plan from it without going back to the user: the intent and the why; goals, non-goals and what would count as failure; constraints; the approaches and the pick; the parts of the how the user decided; your calls, marked as yours; and how to verify the result end to end.

**Builder check** (projects only). Have a fresh subagent, acting as that builder, list the questions it would still need answered, using [builder-check-prompt.md](builder-check-prompt.md). Without subagents, read the spec as that builder yourself. Sort what comes back:

- **Already answered** by the conversation or the project: write the answer into the spec.
- **Minor**, a sensible builder could settle it without changing what gets built: decide it and mark it as your call.
- **Theirs**, only the user can answer and the answer changes what gets built: bring these in one message, most important first.

Then hand over the spec with a short list of the calls you made.

## Next step

Once the design is approved, continue with **writing-plans** (which turns the design into an implementation plan) in this session, or use **handoff** (which writes the context down for a fresh session) to start a new one. A small change with an approved short design can go straight to implementation.

## Visual companion

When the look itself is theirs to decide (a screen, a layout, a flow, options that look different, a diagram), show static HTML pages and capture the answer with the question tool. Offer it the first time such a question comes up, as its own message, and don't offer again if they decline. Requirements, trade-offs and conceptual choices stay in text. Read [visual-companion.md](visual-companion.md) before the first page.
