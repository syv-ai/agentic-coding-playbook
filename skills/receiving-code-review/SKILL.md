---
name: receiving-code-review
description: Evaluates code review feedback against the codebase before acting on it, with clarification, evidence-based pushback and a check against over-building. Use when receiving review comments from a person, a reviewer agent or a review tool, especially when feedback is unclear, broad or technically questionable.
---

# Receiving Code Review

Review feedback is a set of claims to check, not a list of orders. Read all of it before changing anything, verify each item against the code, then fix it, ask about it, or push back with evidence. Implement one item at a time and run the relevant tests after each.

## Clarify first

If any item is unclear, ask about it before implementing any of them, with your harness's question tool or in plain text. Items are often related, and partial understanding leads to a fix for the wrong thing.

> "Items 1, 2, 3 and 6 are clear. For 4 and 5: do you mean the retry limit per request or per session?"

## Weigh the source

- **The user:** trusted on intent. Still check scope and technical claims against the code, and say so if a request conflicts with something they decided earlier.
- **External reviewers, reviewer agents and tools:** useful, but they may lack context. Check that the suggestion is correct for this codebase, doesn't break existing behaviour, and works on the platforms and versions the project supports. If the current implementation looks deliberate, find out why before replacing it.

If you can't verify a claim, say so and ask whether to investigate or leave it.

## Don't chase every finding

A reviewer asked to find problems will usually find some, even in sound work. Treat findings that affect correctness or stated requirements as required. List the rest as optional for the user to accept or decline, and don't implement them unasked.

A reviewer's severity label is advice. Grade each finding by what a user would get if it shipped. A finding marked minor only because the spec didn't mention the input (an empty file, a duplicate entry, a second run) may still be required: the spec's silence doesn't make a crash acceptable.

When a reviewer asks to "implement this properly" (metrics, configuration, export options), search for real usage first. Capability nobody uses is its own defect.

> "Nothing calls this endpoint. Remove it instead? Or is there a caller I'm missing?"

## Push back with evidence

Push back when a suggestion breaks existing behaviour, adds unused features, is wrong for this stack, or contradicts a decision the user made. Point at code, tests or documentation rather than opinion, and involve the user when the disagreement is architectural.

> "Checked: the build targets 10.15, and this API needs 13. The legacy path stays. The bundle id it uses is wrong, though. Fix that, or drop pre-13 support?"

Leave a contested item unchanged until the reviewer or user answers, and carry on with the others. If you pushed back and turn out to be wrong, say so in a line and fix it.

## Responding

State what changed and where, or ask the specific question. Skip performative agreement ("Great point!"); the fix shows you took the feedback seriously.

Reply where the comment lives. On a pull request or work item, answer in the comment's own thread rather than as a new top-level comment (on GitHub: `gh api repos/{owner}/{repo}/pulls/{pr}/comments/{id}/replies`).
