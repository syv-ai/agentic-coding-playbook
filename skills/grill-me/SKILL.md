---
name: grill-me
description: Interviews the user relentlessly about an idea, plan or design until reaching shared understanding, resolving each branch of the decision tree. Use when the user wants to stress-test a plan, get grilled on an idea or design, or mentions "grill me". It is the interview inside brainstorming; when the idea also needs alternatives or a written design, use brainstorming.
---

Interview me relentlessly about every aspect of this idea, plan or design until we reach a shared understanding. Treat it as a decision tree: every decision branches into the decisions that hang off it. For each question, give your recommended answer.

If what I bring is an idea rather than a plan, the root of the tree is why I want it and what would make it a success, so ask that first, as an open question. If my answers show I've only looked at one way of doing it, say so and offer the **brainstorming** skill (which widens an idea with alternatives and writes the agreed design down).

## Ask how I want to answer

Before the first round, ask me once which way I'd like the questions, with a one-line note on each:

- **Menus**: through your harness's question tool, recommended answer first. Quick to answer, but preset options can steer me toward your assumptions.
- **Open questions**: plain text, answered in my own words. Slower, but more likely to bring out what I actually think.

Keep to my choice for the session. If your harness has no question tool, use open questions without asking. Either way, word each question so "yes" accepts your recommendation.

## Work the tree in rounds

The **frontier** is every decision whose prerequisites are already settled. Ask the whole frontier in one round; a question that depends on one still open belongs to a later round. After each round of answers, recompute the frontier and ask the next.

**Finding facts is your job, never mine.** When a frontier question needs a fact from the code or the environment, look it up, or send a subagent with a fresh context window if your harness has them, instead of asking me. Don't block on it: only the questions downstream of a running lookup wait; ask the rest of the frontier now. The decisions are mine: put each to me and wait.

**You're done when the frontier is empty**: every branch visited, nothing silently assumed. Then list the decisions we reached and ask me to confirm them. Don't start implementing until I do.

## Sharpen the language as you go

- **Challenge against the glossary.** If the project keeps a domain glossary and I use a term in a way that conflicts with it, say so straight away: "Your glossary defines 'cancellation' as X, but you seem to mean Y. Which is it?"
- **Challenge fuzzy terms.** When I use a vague or overloaded word, propose a precise canonical term. "You're saying 'account' — do you mean the Customer or the User? Those are different things."
- **Stress-test with scenarios.** When domain relationships come up, invent concrete edge cases that force me to be precise about the boundaries between concepts.
- **Cross-reference with code.** When I state how something works, check whether the code agrees. If it doesn't, say so immediately.

## Keep the glossary current

If the project keeps a domain glossary (a GLOSSARY.md or CONTEXT.md, or a glossary section in its docs or instructions file), update it right when each term is settled rather than in a batch at the end. When a definition mentions another glossary term, bold it and let the sentence say how the two relate ("A request for payment for an **Order**, sent to its **Customer**"). Keep it a glossary and nothing else: no implementation details, specs or scratch notes. If the project has no glossary, don't create one unless I ask.

## Offer ADRs sparingly

If the project keeps architecture decision records, offer to write one only when a decision is hard to reverse, would surprise a future reader without the context, and came out of a real trade-off between genuine alternatives. If any of the three is missing, skip it. Follow the project's existing ADR format and location.
