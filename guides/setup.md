# Setting up for syv-skills

The **setup-syv-skills** skill fetches this file and follows it, so setup improves without a plugin update. Two parts: check that the agent harness is ready for the collection, then record how the team works in the project's instructions file.

Raw base for every link here: `https://raw.githubusercontent.com/syv-ai/agentic-coding-playbook/main/`.

## 1. Check the harness

Check each item, fix what you can, and end with one short table: item, state, fix. Logins and admin settings are the user's to run; give the exact command.

| Check | How | Good when |
|---|---|---|
| **Collection current** | Compare the installed syv-skills version (Claude Code: `claude plugin list`; other harnesses: their plugin list) with `version` in `.claude-plugin/plugin.json` at the raw base. | Same version. Otherwise give the update command from [skills/README.md](../skills/README.md#install). |
| **Auto-update** | Whether the harness refreshes the plugin on its own. | On, or the user knows to update. Claude Code: `/plugin` → Marketplaces → syv-skills → Enable auto-update. |
| **Skills visible** | The collection's skills appear in your skill list. | All of `skills` in `.claude-plugin/plugin.json` are there. |
| **Instructions file read** | The harness loads AGENTS.md (see step 5 for the harnesses that need help). | AGENTS.md, or a file importing it, is in your context. |
| **Question tool** | You have a tool to ask the user structured questions. | Present, or the user accepts plain-text interviews. |
| **Subagents with a chosen model** | You can start a subagent and set its model. | Both, or note that unattended execution and design reviews will run inline. |
| **Unattended runs** | A permission mode that runs routine commands without prompts while blocking risky ones (Claude Code auto mode, Codex auto-review, Cursor Auto-review, Copilot `/allow-all`). | Available for explicitly requested unattended runs. |
| **Pages** | Whether the harness can publish a page (Claude Code with the artifacts tools) or only open a local HTML file. | Either; note which. |
| **Tracker access** | The CLI or MCP server for the project's tracker (`gh`, `az boards`, a Jira or Linear MCP) is installed and logged in. | A read command succeeds. |

## 2. Look before asking

Read the instructions files (AGENTS.md, CLAUDE.md, GEMINI.md), process docs (CONTRIBUTING.md, PR and issue templates), signs of the tracker in commits and branch names (`#123`, `AB#123`, `PROJ-123`), the agent config folders, and the check commands in package scripts, Makefiles and CI. Note whether a commit gate already runs them. Link to existing docs rather than copying them.

## 3. Interview

Interview through the open decisions in rounds: ask prerequisite-ready questions together, give your recommended answer first, skip what step 2 settled and treat arguments the user passed as answers given. Look up technical facts yourself rather than asking the user.

1. **Tracker**: GitHub Issues, Azure DevOps, Jira, Linear, markdown files, or none.
2. **What describes a piece of work**: PRD, spec, feature description, epic, user stories, or nothing formal; whether it's broken into items.
3. **Specs and plans**: kept or throwaway; if kept, where, and whether committed.
4. **Planning depth**: recommend planning only when a change spans several files or the approach is unclear.
5. **Verification**: the commands that prove a change works, whether UI changes get checked visually, and whether to add a commit gate.
6. **Agents** the team uses, which decides step 6.

## 4. Commit gate, if wanted

Use the project's native mechanism (the `pre-commit` framework, Husky with lint-staged, a plain git hook) and its existing tools, cheapest checks first: format, lint or type-check, the fast test subset. Leave slow tests to CI. Prove it: a commit that breaks a rule is blocked, a clean one passes; undo the test commits and report what you saw.

## 5. Record the answers

A short section in AGENTS.md (or CLAUDE.md if that's all there is, offering to move it), named after its content, holding only what an agent couldn't work out itself. Show it before writing it; update a similar section rather than adding a second.

```markdown
## Work tracking and planning
- Work items live in Azure DevOps (`az boards`). Features carry the description; no PRDs.
- Specs and plans are not committed.
- Plan only when a change spans several files or the approach is unclear.
- Verify with `npm test` and `npm run lint`; the pre-commit hook runs both.
```

## 6. Make sure each agent reads it

Copilot, Codex, Cursor and Pi read AGENTS.md directly.

- **Claude Code** reads AGENTS.md when there is no `CLAUDE.md`, `.claude/CLAUDE.md` or `CLAUDE.local.md`. If one exists, make sure it imports `@AGENTS.md`; prefer the import to a symlink, and if the file is already a symlink, edit its target. `CLAUDE.local.md` should start with `@AGENTS.md` too.
- **Gemini CLI** reads GEMINI.md: offer `"context": { "fileName": ["AGENTS.md", "GEMINI.md"] }` in `.gemini/settings.json`, or a GEMINI.md containing `@AGENTS.md`.

## 7. Orient

A few lines: what the harness check found, which installed skills now follow the section, and that exploring an idea or stress-testing a plan through its open decisions is a good place to start. For needs the collection does not cover (a security audit, say), consult [the recommended packages registry](registry.md).
