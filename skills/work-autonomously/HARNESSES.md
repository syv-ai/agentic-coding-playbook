# Setting up an unattended run

Harness settings change often; check the harness's docs when one of these doesn't behave as described.

## Questions before autonomy

Ask the kick-off batch before switching modes. Once Copilot CLI's autopilot is running, it answers the agent's questions with its own best guess, and Codex offers its question tool only in Plan mode by default.

## Routine commands without prompts

Confirm with the user that the harness can run the task's routine commands without asking. The stop-for list in SKILL.md applies whatever the harness allows.

- **Claude Code:** auto mode (`--permission-mode auto`), which still blocks risky actions.
- **Codex:** `approvals_reviewer = "auto_review"` with the `on-request` approval policy.
- **Cursor:** the Auto-review run mode.
- **Copilot CLI:** `/allow-all`, or autopilot.

## Goal

`/goal` in Claude Code and Codex; in Copilot CLI, `/goal` starts autopilot with an objective. Use the plan's end-to-end verification as the goal.

## Subagent model

Set it per subagent rather than relying on a default: the `model` parameter on each Agent call in Claude Code (built-in agents such as Explore otherwise inherit the session's model), `agents.default_subagent_model` or a custom agent's `model` in Codex, a custom agent's `model` frontmatter or `/subagents` in Copilot CLI. Claude Code can also cap spawning with `CLAUDE_CODE_MAX_CONCURRENT_SUBAGENTS` and `CLAUDE_CODE_MAX_SUBAGENT_SPAWN_DEPTH`.

## Cloud or awake

Offer the cloud first when the harness has it: `claude --cloud "<task>"`, `codex cloud exec`, `/delegate` in Copilot CLI, Cloud Agents in Cursor.

Otherwise keep the machine awake. On macOS (`uname` prints `Darwin`):

```bash
caffeinate -ims -t 43200 >/dev/null 2>&1 &   # no idle/disk/system sleep, 12 h cap
echo $!                                       # note the PID to stop it at the end
```

The cap stops it even if the session dies. `-s` only applies on AC power, and closing the lid still sleeps the Mac, so tell the user to keep it plugged in and open. On Linux, `systemd-inhibit` does the same. Codex has an experimental `features.prevent_idle_sleep` setting.

In Claude Code, start `caffeinate` from the main session: a background command a foreground subagent starts stops when that subagent ends. Interactive local sessions put no time limit on background commands; `-p`, SDK and cloud sessions do (30 minutes by default).

## Machine health

A full disk or exhausted memory stalls every agent at once. Before starting, look at how much disk and memory this machine has free and how much the run is likely to take (worktrees, builds, containers), and set a limit for each from that. Run a background check, written with the commands this machine has, that exits, and so wakes you, only when a limit is crossed. When it fires, start no new agents and clean up what agents left behind; if that doesn't free enough, stop and leave the question for the user.
