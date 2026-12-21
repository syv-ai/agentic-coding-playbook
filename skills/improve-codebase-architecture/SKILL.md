---
name: improve-codebase-architecture
description: Find deepening opportunities in a codebase — refactors that turn shallow modules into deep ones — and present them, as a visual HTML report if the user wants one. Use when the user wants to improve architecture, find refactoring opportunities, consolidate tightly-coupled modules, or make a codebase more testable and AI-navigable. Not for naming design anti-patterns in a given set of files (improve-code-design).
---

# Improve Codebase Architecture

Surface architectural friction and propose **deepening opportunities**: refactors that turn shallow modules into deep ones, for testability and AI-navigability.

## Glossary

Read [LANGUAGE.md](LANGUAGE.md) first and use its terms exactly: **module**, **interface**, **implementation**, **depth** (deep, shallow), **seam**, **adapter**, **leverage**, **locality**. Don't drift into "component", "service", "API" or "boundary". Its **deletion test** carries most of the weight: imagine deleting the module, and see whether complexity vanishes (a pass-through) or reappears across its callers (it was earning its keep).

If the project keeps a domain glossary (e.g. GLOSSARY.md or CONTEXT.md) or architecture decision records (ADRs), let them inform the work: domain language names good seams, and ADRs record decisions not to re-litigate. Neither is required.

## 1. Explore

Read the glossary and any ADRs in the area first.

**Scope before you scan.** Deepening pays off where code keeps changing, so weight the areas that change most. If the user named an area or direction, take it. Otherwise walk back a good stretch of history (for example `git log --since=6.months --name-only --format=`, counted per file or directory) to find the hot spots, and start there. If changes are scattered with no clear hot spot, widen the scan, and stop once you have the few candidates worth a card: a long list of weak ones buries the strong.

Then walk the code — delegate to an exploration subagent with a fresh context window if your harness has one; otherwise keep the exploration narrow. Explore organically and note where you feel friction:

- Where does understanding one concept mean bouncing between many small modules?
- Where are modules shallow — interface nearly as complex as the implementation?
- Where were pure functions extracted for testability while the real bugs hide in how they're called (no locality)?
- Where do tightly coupled modules leak across their seams?
- What is untested, or hard to test through its current interface?

Apply the deletion test to anything you suspect is shallow.

## 2. Report

Ask whether the user wants the candidates as a page with before/after diagrams, or as a list here; running autonomously, give the list and say the page is available. For the page, fetch and follow [the collection's page guide](https://raw.githubusercontent.com/syv-ai/agentic-coding-playbook/main/guides/pages.md); then use the harness’s native artifact publishing tools when available and authorised; otherwise, write one self-contained HTML file to the OS temp directory, open it, and give its full resolved path (`architecture-review-<timestamp>.html`), never into the repo. [HTML-REPORT.md](HTML-REPORT.md) maps the report onto the shared template.

Each candidate, on a card or in the list, gets:

- **Files** involved
- **Problem** — why the current architecture causes friction
- **Solution** — plain-English description of the change
- **Benefits** — in terms of locality and leverage, and how tests improve
- **Before / after diagram** (on the page) — side by side, illustrating the shallowness and the deepening
- **Recommendation strength** — `Strong`, `Worth exploring` or `Speculative`

End with a **top recommendation**: which candidate to tackle first and why. [HTML-REPORT.md](HTML-REPORT.md) says how the page lays this out.

Use the project's domain vocabulary for the domain and LANGUAGE.md vocabulary for the architecture: "the Order intake module", not "the FooBarHandler" or "the Order service".

If a candidate contradicts an ADR, include it only when the friction justifies reopening the decision, and mark it on the card ("contradicts ADR-0007 — worth reopening because…").

Don't propose interfaces yet. Once the candidates are delivered, ask which candidate the user wants to explore.

## 3. Grill

When the user picks a candidate, walk the design tree with them: constraints, dependencies, the shape of the deepened module, what sits behind the seam, which tests survive. Work through prerequisite-ready decisions in rounds, looking up technical facts yourself and giving recommendations for the choices that belong to the user. This step is done when the user accepts a design for the candidate, rejects the candidate, or asks for it to be implemented.

Record decisions as they settle:

- **A new name for a deepened module?** If the project keeps a glossary, add the term there; otherwise note it in your write-up.
- **A fuzzy term sharpened?** Update the glossary, if there is one.
- **Candidate rejected for a load-bearing reason?** If the project records ADRs, offer one so future reviews don't re-suggest it. Skip ephemeral reasons ("not now") and self-evident ones.
- **Want alternative interfaces?** See [INTERFACE-DESIGN.md](INTERFACE-DESIGN.md).
- **How to deepen given the dependencies?** See [DEEPENING.md](DEEPENING.md).
