# Visual companion

Show the user mockups, diagrams and option comparisons as **static HTML files** — no server, no build, no dependencies. The page is for seeing; the answer comes back through your harness's question tool, or in plain text if it has none.

## When to use it

Decide per question: **would the user understand this better by seeing it than by reading it?**

- **Browser, for how it looks:** UI mockups and wireframes, layouts, side-by-side visual comparisons, look and feel.
- **Browser, for how it hangs together:** a map of the idea and its angles, the decision tree with settled and open branches, several approaches compared on several dimensions, architecture and data-flow diagrams, state machines.
- **Text:** a single either-or choice, a short trade-off list, anything with fewer than about five parts.

A question *about* a UI topic isn't automatically visual. "What kind of wizard do you want?" is conceptual. "Which of these wizard layouts feels right?" is visual.

A page that maps the thinking may have no decision in it. Skip step 3 of the loop for those and ask what's wrong or missing instead.

## The loop

1. **Write a page.** Fetch [the page guide](https://raw.githubusercontent.com/syv-ai/agentic-coding-playbook/main/guides/pages.md) before the first page, and start every page from [the shared template](https://raw.githubusercontent.com/syv-ai/agentic-coding-playbook/main/guides/page-template.html), filling only its JSON:
   - **A map of the idea or a decision tree:** a `map` view, with kinds such as settled, open and assumed, and a `tour` that walks the branches.
   - **Approaches compared:** a `cards` view, one card per approach, its trade-offs in the details.
   - **A screen or options to choose from:** an `html` view, with `.options > .option > .letter + div` for A/B/C and `.split`, `.mock` and `.placeholder` for wireframes.

   Put the question in the view's heading ("Which layout feels right?"). One file per question (`layout.html`, `onboarding-flow.html`).
2. **Deliver it.** Use the harness’s native artifact publishing tools when available and authorised; otherwise, write it to the OS temp directory, open it, and give its full resolved path.
3. **Ask for the decision** with the question tool, mirroring the page's options with the same letters and labels. Clicking in the page only highlights; the tool answer is what counts.
4. **Iterate or move on.** If the feedback changes the screen, revise the same file and republish it: the link stays the same and the earlier version is kept in its history. A local file is simply rewritten; tell the user to reload. Start a new file only for a new question. Move on once the question is settled.

In Claude Code, the user can also comment on a published page and send the comments to the session. Treat a comment as input, then confirm any decision it implies with the question tool.

Temp-directory files are disposable. If you wrote a page into the project instead, mention that the user can delete it and should keep it out of version control.
