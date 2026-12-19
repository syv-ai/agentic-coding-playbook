# Plan review page

A plan rendered as one self-contained page a person can review at a glance: diagrams, a file map, annotated code and the open decisions. It presents the plan; it doesn't replace it.

It pays off when going the wrong way is expensive: multi-file changes where order matters, architecture or data-model work, UI work the user should react to visually, or plans with open decisions that would change the approach. Skip it for routine work. If the user needs to click something to decide, a **prototype** (a throwaway runnable build) answers better.

1. **Map the plan onto blocks.** Pick the block that makes each part clearest, using [BLOCKS.md](BLOCKS.md). Most of the plan stays prose; show only load-bearing code, with annotations.
2. **Collect open decisions** into one open-questions block at the bottom, each with a recommended option. Settled decisions stay as prose or a `decision` callout.
3. **Render it** from [review-page.html](review-page.html), keeping its colour tokens and pinned script versions, with a 2–4 word title. Never write it into the repo; the plan document stays the source of truth.
4. **Deliver it.** Fetch and follow [the collection's page guide](https://raw.githubusercontent.com/syv-ai/agentic-coding-playbook/main/guides/pages.md). In Claude Code, load the `artifact-design` skill and publish it, dropping the template's skeleton tags and Mermaid import (the publisher renders Mermaid itself). Elsewhere, write it to the OS temp directory as `plan-review-<slug>.html`, open it, and give its full resolved path. In Cursor, a Canvas can render it beside the chat; in the Codex desktop app, the built-in browser lets the user annotate it.
5. **Capture decisions** with your harness's question tool, recommended option first, or in plain text. The answers are the record; highlighting in the page is cosmetic. A comment the user sends from a published page is input too; confirm the decision it implies.
6. **Fold the answers back** into the plan document so execution works from the settled version.
