# Report

Write only when there are **two or more strong candidates**. One candidate, or none, goes in the conversation. Do not build the report to justify the review — a page with sections to fill is the main pressure toward padding, and this rule is what removes it.

## Form

Fetch [the page guide](https://raw.githubusercontent.com/syv-ai/agentic-coding-playbook/main/guides/pages.md) and start from [the shared template](https://raw.githubusercontent.com/syv-ai/agentic-coding-playbook/main/guides/page-template.html), filling only its JSON. Title: "<repo or area> design review"; question: the comment-trust mode and the one finding to tackle first.

- **A `cards` view of the findings**, Strong first. Kind = the family, note = the strength (Strong pulses), text = what it costs in one sentence.
- **A `map` view for each Strong finding whose shape a picture shows** (see Diagrams), headed with its title, looping between before and after.
- Kinds are the six families, coloured consistently; strength is the note, not a colour.

### Coverage

The first view's question line, and the first cards: four things, as figures rather than prose:

- The `inventory.py check` percentage, and the files not examined.
- Structure: the `cochange.py` window, or **unassessed** if it was not run. Never zero.
- The six families with a count each, so the shape reads at a glance.
- **The gate tally, in one line:** drafted, kept, downgraded, dropped — plus any drop you overturned on appeal and why.

The gate tally is what makes the findings credible. A reader who can see that eleven candidates became three trusts the three; a report showing only its findings looks like everything the review could think of.

A tally that reads as complete when it is not is worse than a missing candidate.

### Candidate card

The card's details panel carries:

- **Title** in the codebase's own nouns. "Payment method conditional grows per feature", not "OCP violation in payments.py".
- **Files**, with line ranges, as facts.
- **Problem:** what it costs, not what it looks like.
- **Principle:** one line, operational form, module scale.
- **Remedy:** named.
- **Cost:** what the remedy costs and how you would know it was the wrong call. Every card gets one; a card without one was not gated.
- The key lines before and after, as `code`.

### Diagrams

Pick the picture that shows the family, as a `map` view with `change` for before and after:

- **Edit site** (Rigidity): every feature edits one function before; each is a new entry after.
- **Reasons to change** (Bloat): kinds of requirement pointing at one module; the count of distinct kinds is the finding.
- **Distance** (Make-it-work): a value travelling from where it was produced to where it surfaced, patched at the far end.
- **Overlay** (Structure): files that change together, from `cochange.py`, joined by edges.
- **Box count** (Over-build): the implementations and callers that exist, against the seam that was built for more.

### Next

The question line names which to tackle first. If several findings share a root cause, say it there rather than in every card. No agent instructions on the page; they come out of the grilling conversation.

## Tone

Nouns from LANGUAGE.md, including the banned list.
