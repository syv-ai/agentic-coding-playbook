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

1. **Write a page.** Read [template.html](template.html), replace the `<!-- CONTENT -->` marker with your content fragment, and replace the `<title>` with a two-to-four-word name for this page (no "Name — explainer"). Use one file per question (`layout.html`, `onboarding-flow.html`).
2. **Deliver it.** Fetch and follow [the collection's page guide](https://raw.githubusercontent.com/syv-ai/agentic-coding-playbook/main/guides/pages.md) before the first page. In Claude Code, load the `artifact-design` skill and publish it, keeping the template's `<title>`, `<style>` and `<script>`; elsewhere, write it to the OS temp directory, open it, and give its full resolved path.
3. **Ask for the decision** with the question tool, mirroring the page's options with the same letters and labels. Clicking in the page only highlights; the tool answer is what counts.
4. **Iterate or move on.** If the feedback changes the screen, revise the same file and republish it: the link stays the same and the earlier version is kept in its history. A local file is simply rewritten; tell the user to reload. Start a new file only for a new question. Move on once the question is settled.

In Claude Code, the user can also comment on a published page and send the comments to the session. Treat a comment as input, then confirm any decision it implies with the question tool.

## Content fragments

Inject only what goes inside `#content`; the template provides the frame, theme and CSS.

```html
<h2>Which layout works better?</h2>
<p class="subtitle">Consider readability and visual hierarchy</p>

<div class="options">
  <div class="option" data-choice="a" onclick="toggleSelect(this)">
    <div class="letter">A</div>
    <div class="content"><h3>Single column</h3><p>Clean, focused reading</p></div>
  </div>
  <div class="option" data-choice="b" onclick="toggleSelect(this)">
    <div class="letter">B</div>
    <div class="content"><h3>Two column</h3><p>Sidebar nav + main content</p></div>
  </div>
</div>
```

Then ask "Which layout?" with options **A — Single column** and **B — Two column**.

## Classes in the template

- **Options (A/B/C):** `.options > .option[data-choice] > .letter + .content`. Add `data-multiselect` to `.options` to allow several.
- **Cards (visual designs):** `.cards > .card[data-choice] > .card-image + .card-body`
- **Mockup container:** `.mockup > .mockup-header + .mockup-body`
- **Split view:** `.split > .mockup + .mockup`
- **Pros/cons:** `.pros-cons > .pros + .cons`
- **Wireframe blocks:** `.mock-nav`, `.mock-sidebar`, `.mock-content`, `.mock-button`, `.mock-input`, `.placeholder`
- **Typography:** `h2`, `h3`, `.subtitle`, `.section`, `.label`

## Diagrams

Choose by whether position carries meaning.

- **Position means something** (a map of the idea with its angles grouped, a decision tree where settled and open branches should read at a glance, options placed on two axes): draw it by hand as inline SVG, coloured with the template's tokens so it works in both themes. You decide where everything sits, which an automatic layout can't do for you.
- **A standard graph** (flowchart, state machine, entity relationships, sequence): use Mermaid and let it do the layout.

In Claude Code, load the `artifact-diagramming` skill before drawing any diagram and follow it where it differs from this section.

A published artifact renders `<pre class="mermaid">` natively, so don't load the library there. A local file loads it from a CDN when the user is online:

```html
<script type="module">
  import mermaid from "https://cdn.jsdelivr.net/npm/mermaid@11.4.1/dist/mermaid.esm.min.mjs";
  mermaid.initialize({ startOnLoad: true, theme: "neutral" });
</script>
<pre class="mermaid">graph TD; A--&gt;B; A--&gt;C;</pre>
```

Offline, inline SVG still works; simple structures can also be plain HTML and CSS (`.mockup`, `.placeholder`).

## Tips

- Put the question on the page ("Which feels more professional?"), not just "Pick one".
- Temp-directory files and throwaway artifacts are disposable. If you wrote them into the project instead, mention that the user can delete them and should keep them out of version control.
