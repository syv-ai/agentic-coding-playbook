# Recommended skill packages

Skill packages from outside this collection that Syv.ai recommends for jobs it doesn't cover. The **recommended-skills** skill fetches this file. Each entry was read before it was listed; the review date says when.

Installing a package puts someone else's instructions and code in the agent's hands, so the agent shows the entry and asks before installing, and installs at the pinned commit when one is given.

## Security audit: cloudflare/security-audit-skill

- **Use for:** a defensive security review of your own code: a diff before merge, a set of files, or a full audit.
- **Start with:** the diff review. A full audit runs 50–150 agents for 1–9 hours; check with the user before starting one.
- **Install:** clone https://github.com/cloudflare/security-audit-skill and copy it into the harness's skills folder (`cp -rL`); the repository's README has the path for each harness. Update by pulling and copying again. Needs Node 18+ and git.
- **Network:** none by default. `--advisories` queries api.osv.dev and `--fetch-sources` downloads package archives; both are opt-in and the skill asks first.
- **Notes:** its reviewer subagents are limited to reading files. On Codex it needs `--sandbox danger-full-access`, so run it there only in a container or VM.
- **Licence:** MIT. **Reviewed:** 2026-12-19, at the commit current that day.

## Adding an entry

Read the whole package first: install scripts, network calls, permissions it asks for, and any text that instructs the agent. An entry says what it's for, how to start, how to install and update, what it sends over the network, anything to watch for, its licence, and the review date.
