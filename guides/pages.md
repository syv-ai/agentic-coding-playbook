# Pages the skills make

Skills in this collection fetch this file before making an HTML page for a person: an architecture review, a design or test report, a plan to review, a brainstorming map, a prototype. It sets the look and behaviour. For publication, use the harness’s native artifact tools when available and authorised, following their constraints on scripts and assets. Otherwise deliver a self-contained HTML file from the OS temp directory, open it and give its full resolved path.

A page is for seeing, not reading. If a sentence describes something a picture could show, draw it instead.

## Picture first

- **Open on the picture.** One line stating the question or finding, then the diagram, map or comparison filling most of the first screen. No intro paragraph.
- **Prose only where nothing can be drawn**: a reason, a trade-off, a caveat. One or two sentences, beside the thing it explains.
- **Details on demand.** Selecting a node, card or row opens the view's details panel with its facts (files, lines, evidence). One panel per view; new information goes there, not into another panel.
- **Views that snap.** A page with more than one screen of content is a series of full-screen views; scrolling snaps from one to the next, and a small progress rail (dots at the edge, a thin bar on a phone) shows where you are without taking space.
- **Comparisons as visuals**: before and after side by side, bars rather than numbers in sentences, steps rather than paragraphs.

## Calm and spacious

- **Room around everything, without bloat.** Chips and buttons about 6px by 14px; cards and panels 16 to 22px; sections well apart. Labels never spill out of their box: shorten with an ellipsis and keep the full text in a tooltip and the details panel.
- **Colour differences, not borders.** Separate areas with a change of ground colour that is clearly visible in both themes (a card on a panel, a panel on the page); no coloured edge stripes on cards. Mark a kind with a small coloured dot, which may pulse slowly. No shadows except on a floating panel or on hover.
- **Colour only means something.** A neutral ground and ink, plus one colour per kind of thing the page shows (a module, a risk, an added or removed item), the same in light and dark. No colour just to make an area livelier.
- **Quiet type.** One family for text, one monospace for code and identifiers; few sizes, set from a short scale.

## Alive, slowly

- **Everything clickable feels physical**: it changes colour on hover and shrinks slightly when pressed, then springs back.
- **Interactive where it helps understanding**: focus a node to highlight what it reaches and dim the rest; filter by kind; scrub between before and after; flip between options.
- **Slow ambient loops** that show how things behave: data moving along an edge, a state machine stepping through its happy path, a change fading in. Loops last 6 to 12 seconds, ease in and out, and never flash. Control transitions take 150 to 200ms.
- **All motion stops under `prefers-reduced-motion`**, and the page still makes sense frozen.

## Works on a phone

Designed for a laptop, decent at 390px: columns stack, the diagram scales to the width or scrolls inside its own frame, the details panel becomes a sheet below, tap targets are at least 44px, and nothing makes the page scroll sideways.

## Build

- Start from [page-template.html](page-template.html): fill its JSON and leave its script and styles alone. It already does the views, snapping, progress rail, details panel, focus and dim, before/after loop, tour, label fitting and press feedback.
- One self-contained file: inline CSS and JS, no framework. A library only when it does real work (a graph layout, Mermaid), pinned to an exact version.
- Work out layout when writing the page where you can, so the browser doesn't need a layout engine.
- Light and dark from the same tokens; follow the viewer's theme.
- Never write it into the repository.

## Before you deliver

Look at it once at laptop and phone width if your harness can show you a page. Check: the first screen shows the answer without scrolling, every label has room, nothing moves faster than a slow breath, and no paragraph survives that a picture could replace.
