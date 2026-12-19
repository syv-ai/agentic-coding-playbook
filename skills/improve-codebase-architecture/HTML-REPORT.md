# HTML report

Fetch [the page guide](https://raw.githubusercontent.com/syv-ai/agentic-coding-playbook/main/guides/pages.md) and start from [the shared template](https://raw.githubusercontent.com/syv-ai/agentic-coding-playbook/main/guides/page-template.html), filling only its JSON.

- **Title and question:** the repo's name and the top recommendation in one line ("Deepen Order intake first: pricing leaks across three seams").
- **One `map` view per Strong candidate**, headed with the candidate's name: the modules involved as nodes, with `change` marking what the deepening removes (the pass-through wrappers), adds (the deep module) and changes. The view then loops between before and after on its own. Each node's details carry its files and, for the key one, the interface before and after as `code`.
- **A `cards` view of every candidate**, Strong ones first: kind = the friction (shallow module, leaking seam, hypothetical seam), note = the strength, text = the problem in one line; the details carry files, the solution, the wins and any ADR it contradicts.
- Kinds are the architectural roles in the codebase's own nouns, coloured consistently across views.

## Tone

Plain English, concise — but the architectural nouns and verbs come straight from [LANGUAGE.md](LANGUAGE.md). Concision is not an excuse to drift.

**Phrasings that fit the style:**

- "Order intake module is shallow — interface nearly matches the implementation."
- "Pricing leaks across the seam."
- "Deepen: one interface, one place to test."
- "Two adapters justify the seam: HTTP in prod, in-memory in tests."

**Wins bullets** name the gain in glossary terms: *"locality: bugs concentrate in one module"*, *"leverage: one interface, N call sites"*, *"interface shrinks; implementation absorbs the wrappers"*. Don't write *"easier to maintain"* or *"cleaner code"* — those terms aren't in the glossary and don't earn their place.

If a term isn't in [LANGUAGE.md](LANGUAGE.md), reach for one that is before inventing a new one.
