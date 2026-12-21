# Syv.ai Skills Collection

The official Syv.ai agentic-coding skills — the practical companion to the
[Agentic Coding Playbook](../README.md). A curated, best-of-breed set of skills
for steering an agent through real work: planning, execution, quality, and
verification. The skills are plain `SKILL.md` folders that work in any agent
that supports [Agent Skills](https://agentskills.io): Claude Code, GitHub
Copilot, Codex, Cursor, Gemini CLI, Pi and others. Where a skill can use a
feature of a particular agent, it says so as an optional note.

## Install

Install it as a plugin in your agent, or copy the skills into a project. Both
give you the same skills from the same `skills/` folder.

### As a plugin

| Agent | Install | Update |
|---|---|---|
| Claude Code | `/plugin marketplace add syv-ai/agentic-coding-playbook`<br>`/plugin install syv-skills@syv-skills` | `/plugin update syv-skills`, or turn on auto-update (below) |
| Codex | `codex plugin marketplace add syv-ai/agentic-coding-playbook`<br>`codex plugin add syv-skills@syv-skills` (or install from `/plugins`) | `codex plugin marketplace upgrade syv-skills` |
| GitHub Copilot CLI | `copilot plugin marketplace add syv-ai/agentic-coding-playbook`<br>`copilot plugin install syv-skills@syv-skills` | `copilot plugin update syv-skills` |
| VS Code (Copilot agent plugins) | Add `"chat.plugins.marketplaces": ["syv-ai/agentic-coding-playbook"]` to your settings, then install **syv-skills** from the Agent Plugins section of the Extensions view | **Extensions: Check for Extension Updates**, or daily with `extensions.autoUpdate` |
| Cursor | A team admin imports the repo under Dashboard → Plugins & MCPs → Add Marketplace → Import from Repo; developers install it from Customize | Imported marketplaces refresh on their own |
| Gemini CLI (0.26+, paid API key or Code Assist Standard/Enterprise) | `gemini extensions install https://github.com/syv-ai/agentic-coding-playbook --auto-update` | Automatic with `--auto-update`, otherwise `gemini extensions update syv-skills` |
| Pi | `pi install git:github.com/syv-ai/agentic-coding-playbook` | `pi update git:github.com/syv-ai/agentic-coding-playbook` |

New skills show up in the next session. Claude Code doesn't auto-update
third-party marketplaces by default. To turn it on, run `/plugin`, open
**Marketplaces**, select `syv-skills` and choose **Enable auto-update**.

Google moved free and Google One users from Gemini CLI to Antigravity CLI in
June 2026. Antigravity reads skills from `.agents/skills/`, so use `npx skills`
(below) there.

### As project files, with `npx skills` or `gh skill`

These copy the skills into your project, so re-run the same command to update:

```bash
npx skills add syv-ai/agentic-coding-playbook
# or
gh skill install syv-ai/agentic-coding-playbook --all
```

- **`npx skills`** puts skills in `.agents/skills/` for Copilot, Codex, Cursor
  and most other agents, and in `.claude/skills/` for Claude Code. It needs
  Node.js 18+. On Windows, add `--copy`: Windows blocks symlinks without
  Developer Mode or admin rights.
- **`gh skill`** takes `--agent <name>` (for example `--agent github-copilot`)
  if you have several agents set up.

Either way, skills are then available as `/skill-name`, and agents pick them
up on their own when a task matches a skill's description.

### Notes for any install

- `improve-code-design` delegates to two subagents and `review-tests` to one.
  Their prompts ship inside the skills, so any agent that can start a subagent
  can use them; nothing needs copying. The Claude Code and Cursor plugins also
  register them as named agents.
- Skills marked *(user-only command)* below run only when you call them.
  Claude Code, Codex, Copilot CLI, Cursor, VS Code and Pi respect this. Gemini
  CLI doesn't yet, so there the agent may also start them on its own.
- Skills that interview you ask through the agent's question tool:
  `AskUserQuestion` in Claude Code, `ask_user` in Copilot CLI and Gemini CLI,
  `askQuestions` in VS Code, `request_user_input` in Codex Plan mode, and plain
  text elsewhere. Most take three or four questions per call, so longer
  interviews come in batches. `grill-me` and `brainstorming` first ask whether
  you want menus (quicker, but preset options can steer you toward the agent's
  assumptions) or open questions answered in your own words.
- Skills that can show you a page (reports, plan reviews, mockups) ask first,
  unless you already asked for one. Native artifact tools publish the page when
  available and authorised; otherwise it is a local HTML file. Either way you get the link or full path.

### Then, in your project

```
/setup-syv-skills
```

It fetches the current setup guide from this repo ([guides/setup.md](../guides/setup.md)),
checks that your agent is ready for the collection (version, skills visible,
instructions file read, subagents, unattended runs, pages), then asks how your
team works and records the answers as a short section in AGENTS.md. If the
repo has no commit gate, it offers to add one. The other skills follow that
section, and updating the collection never touches it.

## The catalog

**Alignment & planning**
- [`brainstorming`](brainstorming/) — think an idea through before building: new angles and radical alternatives, your thoughts organised and mapped in the browser, every open decision settled through a decision-tree interview, then an agreed design or spec.
- [`grill-me`](grill-me/) — the agent interviews you relentlessly until the idea or plan is unambiguous. Works on its own against an idea or a plan you already have.
- [`track-work`](track-work/) — record what's being built (PRD, spec, feature description) and break it into work items with explicit dependencies, in whatever tracker the project uses. *(User-only command.)*
- [`writing-plans`](writing-plans/) — turn a spec into a detailed implementation plan, with an optional review page (diagrams, file map, open questions) for high-stakes plans.
- [`prototype`](prototype/) — build a throwaway prototype to settle a design decision before committing: an HTML demo for logic and state, or several UI variations side by side.

**Execution**
- [`executing-plans`](executing-plans/) — execute a written plan task by task, verifying each step, with a fresh-context review against the plan at the end.
- [`work-autonomously`](work-autonomously/) — hand over a plan or spec and walk away: one batch of questions up front, then the agent plans, decides and executes on its own, logging every decision in `design-decisions.md`, and, if you allow it, landing the work: reviewed PRs merged one at a time, releases watched, a report waiting in the morning. A done gate agreed at kick-off (your check command plus the reviews you require) has to hold before it finishes, optionally enforced by a stop hook or CI. *(User-only command.)*
- [`zoom-out`](zoom-out/) — get a higher-level map of an unfamiliar area of the codebase.

**Quality & verification**
- [`tdd`](tdd/) — red-green-refactor with behaviour-first, tracer-bullet tests.
- [`systematic-debugging`](systematic-debugging/) — find the root cause before fixing, starting from a fast reproducible feedback loop; covers flaky tests and CI-only failures too.
- [`receiving-code-review`](receiving-code-review/) — process review feedback with rigour, not performative agreement.

**Architecture, lifecycle & meta**
- [`improve-codebase-architecture`](improve-codebase-architecture/) — find shallow modules, propose deeper ones.
- [`improve-code-design`](improve-code-design/) — name the anti-pattern a piece of code is an instance of, the principle it violates, and the pattern that fixes it. Its sibling above asks "is this module deep?"; this one asks "does this violate a named principle, and is there a named remedy?" Enumeration is delegated to a `design-inventory` subagent and the suppression gate to `design-auditor`; both prompts ship inside the skill.
- [`review-tests`](review-tests/) — read the test suite as evidence about the design: tests that pin a poor design, near-duplicate tests that reveal duplicated code, tests that freeze an over-specialised shape, and tests that keep dead code alive. Bundled scripts find the candidates, a `test-auditor` subagent gates them, and the result is a Markdown findings file: test fixes as executable tasks and design leads to resolve before implementation.
- [`retro`](retro/) — after a session that was harder than it should have been, propose changes to the agent's environment (checks, pointers, review rules, tool access) so the next run goes better. *(User-only command.)*
- [`handoff`](handoff/) — write a handoff doc for a fresh session, as specific as the remaining work calls for, and get back a `Read @<path>` line to paste.
- [`write-a-skill`](write-a-skill/) — create or revise agent skills: structure, a description that triggers, progressive disclosure and bundled resources.

**Setup**
- [`setup-syv-skills`](setup-syv-skills/) — check your agent is ready for the collection, then record how the team works in the instructions file. Follows [guides/setup.md](../guides/setup.md). *(User-only command.)*
- [`recommended-skills`](recommended-skills/) — find a skill package Syv.ai recommends for a job this collection doesn't cover, such as a security audit. Follows [guides/registry.md](../guides/registry.md).

## Design principles

- **Multi-agent.** AGENTS.md and plain `SKILL.md` folders first. Harness
  features (goals, hooks, subagent types, workflows) are optional notes next to
  a portable default. Pages for people are offered, not
  assumed: published where the harness can, local HTML files otherwise.
- **The project decides.** Skills don't assume GitHub, PRDs, a `docs/` folder or
  committed plans. They follow the project's instructions file, infer from the
  repo, and ask when still unsure.
- **Scale to the task.** A change that fits in one sentence skips the ceremony.
- **Independently usable.** Install any skill on its own. Follow-up activities
  are described directly so an available specialised skill can naturally match
  the task, but no other skill is required. Bundled references, scripts and
  subagent prompts remain part of the owning skill.
- **English bodies.** Skill instructions are in English for model performance;
  workshop slide-facing copy is localized separately.
- **Progressive disclosure.** Keep `SKILL.md` tight; push depth into referenced
  files that load only when needed.

See [ATTRIBUTION.md](ATTRIBUTION.md) for provenance and licensing.
