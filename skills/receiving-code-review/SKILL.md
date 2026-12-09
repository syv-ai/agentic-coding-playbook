---
name: receiving-code-review
description: Evaluates code review feedback against the codebase before acting on it, with clarification, evidence-based pushback and a check against over-building. Use when receiving review comments from a person, a reviewer agent or a review tool, especially when feedback is unclear, broad or technically questionable.
---

# Receiving Code Review

Review feedback is a set of claims to check, not a list of orders. Read all of it before changing anything, verify each item against the code, then fix it, ask about it, or push back with evidence. Implement one item at a time and run the relevant tests after each.

## Resolve uncertainty before asking

When asked to address feedback, fix verified, low-risk, in-scope defects without
asking whether to proceed. A review-only request does not authorise edits. Inspect
the code, tests and project decisions to resolve technical uncertainty yourself.
Ask only when unresolved intent, a material scope or behaviour change, meaningful
risk, or consequential permission requires a user decision, using your harness's
question tool or plain text. Pause the affected item and anything that depends on
it, not independent fixes.

> "The code and requirements do not establish whether the retry limit is per
> request or per session. Which behaviour do you want? The independent fixes are
> complete."

## Weigh the source

- **The user:** trusted on intent. Still check scope and technical claims against the code, and say so if a request conflicts with something they decided earlier.
- **External reviewers, reviewer agents and tools:** useful, but they may lack context. Check that the suggestion is correct for this codebase, doesn't break existing behaviour, and works on the platforms and versions the project supports. If the current implementation looks deliberate, find out why before replacing it.

If you can't verify a claim, investigate within the task's scope and permissions.
If it remains unverified, report the evidence and leave it unchanged; ask only when
a user decision or additional permission is needed to continue.

## Don't chase every finding

A reviewer asked to find problems will usually find some, even in sound work. Treat findings that affect correctness or stated requirements as required. List the rest as optional for the user to accept or decline, and don't implement them unasked.

A reviewer's severity label is advice. Grade each finding by what a user would get if it shipped. A finding marked minor only because the spec didn't mention the input (an empty file, a duplicate entry, a second run) may still be required: the spec's silence doesn't make a crash acceptable.

When a reviewer asks to "implement this properly" (metrics, configuration, export options), search for real usage first. Capability nobody uses is its own defect.

> "No callers found in the repository. Adding export options is not justified by
> current usage; leaving the endpoint unchanged."

## Push back with evidence

Push back when a suggestion breaks existing behaviour, adds unused features, is wrong for this stack, or contradicts a decision the user made. Point at code, tests or documentation rather than opinion, and involve the user when the disagreement is architectural.

> "Checked: the build targets 10.15, and this API needs 13. The legacy path stays.
> Fixed the incorrect bundle id without changing supported platforms."

Leave a contested item unchanged until the reviewer or user answers, and carry on with the others. If you pushed back and turn out to be wrong, say so in a line and fix it.

## Responding

State what changed and where, or ask the specific question. Skip performative agreement ("Great point!"); the fix shows you took the feedback seriously.

Reply where the comment lives. On a pull request or work item, answer in the comment's own thread rather than as a new top-level comment (on GitHub: `gh api repos/{owner}/{repo}/pulls/{pr}/comments/{id}/replies`).
