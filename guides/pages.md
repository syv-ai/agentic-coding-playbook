# Pages the skills make

Skills in this collection fetch this file before making an HTML page for a person: an architecture review, a design or test report, a plan to review, a brainstorming map, a prototype. It sets the look and behaviour; in Claude Code, the `artifact-design` skill still sets the publishing mechanics (what the page may load, what the publisher adds). Where the two disagree on look, this file wins.

A page is for seeing, not reading. If a sentence describes something a picture could show, draw it instead.

## Picture first

- **Open on the picture.** One line stating the question or finding, then the diagram, map or comparison filling most of the first screen. No intro paragraph.
- **Prose only where nothing can be drawn**: a reason, a trade-off, a caveat. One or two sentences, beside the thing it explains.
- **Details on demand.** Selecting a node, card or row opens one details panel with its facts (files, lines, evidence). Every page has at most one such panel; new information goes there, not into another panel.
- **Comparisons as visuals**: before and after side by side, bars rather than numbers in sentences, steps rather than paragraphs.

## Calm and spacious

- **Room around everything.** Labels, chips and buttons get generous padding (at least 8px by 14px); cards and panels at least 24px; sections well apart. When unsure, add space rather than a border.
- **Flat surfaces.** No shadows except on a floating panel; separate areas with a change of ground colour, not lines.
- **Colour only means something.** A neutral ground and ink, plus one colour per kind of thing the page shows (a module, a risk, an added or removed item), the same in light and dark. No colour just to make an area livelier.
- **Quiet type.** One family for text, one monospace for code and identifiers; few sizes, set from a short scale.

## Alive, slowly

- **Interactive where it helps understanding**: focus a node to highlight what it reaches and dim the rest; filter by kind; scrub between before and after; flip between options.
- **Slow ambient loops** that show how things behave: data moving along an edge, a state machine stepping through its happy path, a change fading in. Loops last 6 to 12 seconds, ease in and out, and never flash. Control transitions take 150 to 200ms.
- **All motion stops under `prefers-reduced-motion`**, and the page still makes sense frozen.

## Works on a phone

Designed for a laptop, decent at 390px: columns stack, the diagram scales to the width or scrolls inside its own frame, the details panel becomes a sheet below, tap targets are at least 44px, and nothing makes the page scroll sideways.

## Build

- One self-contained file: inline CSS and JS, no framework. A library only when it does real work (a graph layout, Mermaid), pinned to an exact version.
- Work out layout when writing the page where you can, so the browser doesn't need a layout engine.
- Light and dark from the same tokens; follow the viewer's theme.
- Never write it into the repository.

## Before you deliver

Look at it once at laptop and phone width if your harness can show you a page. Check: the first screen shows the answer without scrolling, every label has room, nothing moves faster than a slow breath, and no paragraph survives that a picture could replace.
