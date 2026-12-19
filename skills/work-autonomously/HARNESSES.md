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

`/goal` in Claude Code and Codex; in Copilot CLI, `/goal` starts autopilot with an objective. Use the whole agreed done gate as the goal, including the final checks and reviews. For Pi, use the handoff below rather than asking the user to type a second command.

## Subagent model

Set it per subagent rather than relying on a default: the `model` parameter on each Agent call in Claude Code (built-in agents such as Explore otherwise inherit the session's model), `agents.default_subagent_model` or a custom agent's `model` in Codex, a custom agent's `model` frontmatter or `/subagents` in Copilot CLI. Claude Code can also cap spawning with `CLAUDE_CODE_MAX_CONCURRENT_SUBAGENTS` and `CLAUDE_CODE_MAX_SUBAGENT_SPAWN_DEPTH`.

## Pi

The skill and subagents work without Goal. For same-session Goal continuation, install the optional [Pi adapter](../../integrations/pi/work-autonomously/README.md) once. Run `/skill:work-autonomously <plan>` from the project; there's no second command for each run.

- **Delegation:** when it clearly pays, `@gotgenes/pi-subagents` provides `subagent` and `get_subagent_result`. Set `model` to the exact `provider/modelId` for the policy chosen at kickoff (don't let built-in Explore pick it implicitly). Pass `inherit_context: false`; use `run_in_background: true` for independent tasks. Await notifications or wait for the results instead of polling. The core shares the working directory: serialize overlapping edits and collect every required review.
- **After kickoff:** only if the user chose Goal, write `design-decisions.md` with the `Plan/spec:` line, `## Done gate`, `Check command`, `Reviews` and `goal command` in `Enforcement`. Then call `work_autonomously_start_goal` directly and alone with the decisions path. Pass `tokenBudget` only if agreed at kickoff. The adapter sends the recorded gate to Goal; don't run `/goal` via a shell or ask the user to repeat the objective.
- **If Goal isn't available:** mention that in the kickoff batch and agree on another enforcement method. If the handoff errors, don't claim Goal started or silently downgrade; use a fallback only if the user already agreed to it. An unacknowledged start has unknown status: check it before continuing under a fallback.
- **Permissions:** Goal does not grant permissions or enforce the stop-for list. Keep the project's normal controls and stop for unauthorised actions. If the gate is blocked, record `## Gate blocked` and write the handoff report before calling `work_autonomously_pause_goal` directly and alone. Pass the blocker and the report path as the reason: pausing an adapter-started Goal ends the turn. Never call `goal_complete` on a blocked gate.

## Cloud or awake

Offer the cloud first when the harness has it: `claude --cloud "<task>"`, `codex cloud exec`, `/delegate` in Copilot CLI, Cloud Agents in Cursor.

Otherwise keep the machine awake with the operating system's own tool, in the background, with a time cap so it stops even if the session dies. Note its process id, and stop it by that id at the end.

| OS | Command (12-hour cap) |
|---|---|
| macOS | `caffeinate -ims -t 43200` |
| Linux with systemd | `systemd-inhibit --what=idle:sleep --why="agent run" sleep 43200` |
| Windows | A hidden PowerShell process that runs the script below |

```powershell
# keep-awake.ps1: holds off system sleep while it runs (ES_CONTINUOUS | ES_SYSTEM_REQUIRED)
$k = Add-Type -PassThru -Name Power -MemberDefinition '[DllImport("kernel32.dll")] public static extern uint SetThreadExecutionState(uint f);'
$k::SetThreadExecutionState([uint32]2147483649) | Out-Null   # ES_CONTINUOUS | ES_SYSTEM_REQUIRED; a 0x80000001 literal is read as a negative Int32 and fails
Start-Sleep -Seconds 43200
```

Write it to `$env:TEMP\keep-awake.ps1`, start it from PowerShell with `Start-Process powershell -WindowStyle Hidden -PassThru -ArgumentList '-NoProfile','-ExecutionPolicy','Bypass','-File',"$env:TEMP\keep-awake.ps1"` (the default execution policy blocks `-File` otherwise; from Git Bash, wrap it in `powershell -Command`), and note the returned `Id`.

On Linux over SSH, polkit may refuse the inhibitor because the session isn't active; check its exit status. None of them stops a laptop sleeping when its lid closes, and macOS's `-s` holds only on mains power, so tell the user to keep it plugged in and open. If none applies, say so and suggest the cloud. Codex also has an experimental `features.prevent_idle_sleep` setting.

In Claude Code, start it from the main session: a background command a foreground subagent starts stops when that subagent ends. Interactive local sessions put no time limit on background commands; `-p`, SDK and cloud sessions do (30 minutes by default).

## Machine health

A full disk or exhausted memory stalls every agent at once. Before starting, look at how much disk and memory this machine has free and how much the run is likely to take (worktrees, builds, containers), and set a limit for each from that. Run a background check, written with the commands this machine has, that exits, and so wakes you, only when a limit is crossed. When it fires, start no new agents and clean up what agents left behind; if that doesn't free enough, stop and leave the question for the user.
