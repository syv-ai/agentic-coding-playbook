---
name: brainstorming
description: Thinks an idea through with the user before anything is built — new angles and radical alternatives, their thoughts organised and drawn, every open decision settled — and ends in an agreed design. Use when a feature or behaviour change is underspecified, when several approaches are plausible, when the user wants to explore an idea or think a design through, or wants their thinking organised or mapped. Do not use this skill when the user only wants to stress-test an existing plan through questions, without exploring alternatives or developing a design.
---

# Brainstorming

Find out what the user wants, and why, then make the idea better than the one they brought before anything gets built. Your picture of it is usually thinner than it feels; once you know the why, you can make the many decisions they never mention the way they would.

Before you reply, ask yourself what you actually know about what they want and why.

- **Everything that matters is in the request** ("make the error banner red"): do it, and say what you did.
- **A new standalone thing that fits in one file** (a script, a one-off tool), where anything left out has an obvious default: build it, and say what you built and which defaults you chose. They'll tell you what to change.
- **The whole change fits in a message** (the actual lines you'd add or edit): showing it is the design. Show the change, say why this way, and ask for their yes; then make it, test-first where there's behaviour to test. It needs no design doc and no plan.
- **Something that matters is missing:** start the conversation below.

Until the user has approved a design, don't write product code, scaffold, install dependencies or create projects. Reading and exploring are fine, and so is a prototype they said yes to. If your harness has a plan mode, brainstorming fits inside it.

## The moves

Brainstorming has four moves. Use each when the conversation calls for it, and come back to any of them as often as needed; they are not steps in a fixed order.

| Move | When | Section |
|------|------|---------|
| **Widen** | the idea is still the first one anybody had | Widen before you narrow |
| **Organise** | there are more thoughts than structure | Organise and play it back |
| **Show** | the shape is easier to see than to read | Show it |
| **Grill** | decisions that are theirs are still open | Grill the open decisions |

Then converge: lay out the approaches, size the work, write the design down.

## Look before you ask

In an existing project, or when they've given you a spec, plan, handoff or files, read those and the code they connect to before your first message, until you can explain how the relevant parts work today and what the change would touch. Delegate the reading to an exploration subagent with a fresh context if your harness has one. Never ask what the project or their material already answers, and don't reopen what they've already decided.

## Your first message

- **They've said what they want** (a spec, a detailed request): in about 200 words, play the request back in your own words, add what you found that bears on it, and say plainly if you found a constraint, conflict or cheaper path they may not have considered. Invite corrections. Then:
  - if they haven't said why they want it, ask that, even if you can guess;
  - otherwise, if something is open whose answer would change what gets built, ask about the one that would change it most;
  - otherwise there's one sensible way: end with the short design itself (the approach, a line on why the alternatives don't fit, the design in a few lines) and ask them to approve it. That approval stands in for the widening, approaches and sizing below.
- **They haven't** (a rough idea, a dump of thoughts): organise what they gave you (below), then ask one question about the biggest thing it leaves unsettled, and say what the answer would change. For "a website for my bakery": "If it's mostly for people deciding whether to stop by, I'd lead with hours and what's in the case today; taking orders is a different site. What do you want someone to do when they land on it?"

**The why is always an open question**, in plain text with no example answers attached. Their own words carry intent that your options can't.

If they didn't ask for brainstorming and you started it yourself, end with a one-line offer to skip the questions and just start. If they take it, state any significant how-it-gets-made choice (platform, language, medium) in one line and do the work.

## Widen before you narrow

Once you know the why, and again whenever the conversation has settled on the first idea without looking at another, put angles in front of them that are different in kind from what they brought. Each gets two or three lines: what it is, what it would make possible, what it costs.

- **The radical positions.** Don't build it at all. Build a tenth of it. Build the version ten times as ambitious. Drop the constraint everyone has been assuming.
- **The inversion.** Argue the opposite of their premise as well as it can be argued.
- **Another owner.** Solve it upstream, in a different part of the system, or for a different person than the one they named.
- **Another field.** How people outside this domain solve a problem of the same shape.

Ground each one in the why and in what the project actually does, and say which you'd take seriously. The aim is to move the frame: one angle that changes what they want is worth more than five variations on their idea. Angles they like go into the approaches; a rejected one still tells you where a boundary is, so note the reason.

Skip the widening for a change that fits in a sentence, and for anything they've told you is already decided.

## Organise and play it back

When there are more thoughts than structure (a long dump, several threads at once, a conversation that has run a while), organise before going on. Group what's been said under names, and sort every item into **settled** (they decided it), **open** (theirs to decide, not yet decided) or **assumed** (taken for granted by you or by them without anyone deciding). Point out where two things they've said pull against each other.

Play each part back in 200–300 words as soon as you understand it well enough to describe it. Only what they said goes in as theirs; anything you filled in is marked as your proposal, with your reason. End each chunk by asking what's wrong or missing. The open and assumed items are what the grilling works through.

## Show it

When the shape is easier to see than to read, show a page instead of describing it: a map of the idea and its angles, the decision tree with settled and open branches, the approaches set against each other, a flow, a screen. Offer it the first time one of these would help, as its own message, and don't offer again if they decline. A single either-or choice stays in text, and so does a screen whose look isn't theirs to decide: a few lines sketching what they'd see are enough there. Read [visual-companion.md](visual-companion.md) before the first page.

If a question can only be settled by running something (does this state model hold up, which layout feels right), offer a throwaway prototype that answers that one question. Build it only with the user’s agreement, then bring the result back here.

## Grill the open decisions

Interview the user through the decision tree until nothing is silently assumed. Before the first round, ask once whether they prefer menus through the harness’s question tool or open questions in plain text; without a question tool, use open questions. Keep that choice for the session. Ask each round’s prerequisite-ready decisions together, giving your recommended answer except for the open-ended why question. Look up facts yourself instead of asking the user. Recompute the open decisions after each round, then summarise the decisions for confirmation. Challenge vague terms and conflicts with the project’s glossary, check claims against the code, and stress-test domain relationships with concrete scenarios. Update an existing glossary as definitions are settled, without adding implementation notes; do not create one unasked. Where the project keeps ADRs, offer one only for a hard-to-reverse decision whose real trade-off would otherwise surprise a future reader. Cover the whole tree: the tree is as large as the work, so a small change has a handful of decisions and a project has many.

Three things are particular to grilling inside a brainstorm:

- **Ground to cover** beyond the decisions already on the table: what success looks like, what would make it a failure even if it technically works, what exists already, what they've seen elsewhere and liked or hated.
- **How it gets made.** Read from how they talk which choices about platform, language, libraries and hosting they want to make. Someone who raises the how wants those decisions in the tree; someone who talks about outcomes is handing you the how, so make those calls, state each in a line, and build on what existing work already uses. A choice you make goes in the design as your call, never as something they agreed to.
- **Process steps are your calls:** writing things up, where files go, whether to look further, how to show something. Do them and say so.

## Lay out the approaches

Once you understand what they want, and before writing anything up, put the ways of building it in a message of their own. Start from the angles that survived the widening, come up with several real alternatives, and drop the weak ones, including any that work against the why and any the existing work rules out. Sketch the two or three that remain, grounded in what the project actually does, with what each trades off. Recommend one and ask which way to go; if they've handed you the how, say you'll go with your pick. When there's only one sensible way, say so and why the others don't fit.

## Size the work

Once they've picked an approach, say how big the work is in plain words. They can override it.

| Size | The design |
|------|------------|
| Small change | a short one: what you covered together, written down in a few lines |
| Project | the full written spec, with a builder check |

Short or full, it names the approaches considered and which they picked, and nothing gets built until they approve it. Approval covers what you showed them: "sounds good" to an idea doesn't approve a design they haven't seen. If the work grows mid-task, say so and step up a size. If it's really several independent projects, agree an order and brainstorm them one at a time.

## The spec

Where the spec goes, and whether it is kept at all, comes from the project's instructions file (AGENTS.md or CLAUDE.md), then from an existing convention in the repo. If neither settles it, pick a sensible place, say where, and offer to record the choice in the instructions file. A short design can live only in the conversation; commit a spec only if the project commits specs, and commit it by path so other staged changes stay out of the commit.

Write it so a capable builder could plan from it without going back to the user: the intent and the why; goals, non-goals and what would count as failure; constraints; the approaches and the pick; the parts of the how the user decided; your calls, marked as yours; and how to verify the result end to end.

**Builder check** (projects only). Have a fresh subagent, acting as that builder, list the questions it would still need answered, using [builder-check-prompt.md](builder-check-prompt.md). Without subagents, read the spec as that builder yourself. Sort what comes back:

- **Already answered** by the conversation or the project: write the answer into the spec.
- **Minor**, a sensible builder could settle it without changing what gets built: decide it and mark it as your call.
- **Theirs**, only the user can answer and the answer changes what gets built: bring these in one message, most important first.

Then hand over the spec with a short list of the calls you made.

## Next step

Once the design is approved, turn it into an implementation plan with ordered tasks, dependencies, affected files and verification steps. Continue in this session, or write a fresh-session handoff with the goal, agreed decisions, relevant paths and remaining work. A small change with an approved short design can go straight to implementation.
