# Enforcing the done gate

An agent that works alone decides for itself when it is done, and at the end of a long run "done" tends to mean "the tests I remember running passed". The done gate is the agreed definition: the check command exits 0, and the reviews the gate names have run on the final code. How firmly it holds depends on what enforces it.

## Who decides that the work is done

| Layer | Who decides | Deterministic | Catches |
|---|---|---|---|
| The skill's instructions | The agent | No | Most runs, until context runs low late in a long run |
| A goal command (`/goal`) | A small model reading the conversation; it runs no commands and reads no files | No | An agent that stops early; not one that only says the checks passed |
| A stop hook running the check command | The project's own check command | Yes | Failing checks, uncommitted work, code changed after the last review |
| CI and required reviews on the pull request | The CI system and the reviewers | Yes | Everything above, outside the agent's reach |

The review itself is always a judgement, by a reviewer agent or a person. What can be deterministic is that it happened, and on which code. Reviews are recorded against a commit (see [DECISIONS.md](DECISIONS.md)), so a script can check that no code changed after the reviewed commit.

Pick at kick-off:

- **Instructions only:** the default for short runs and when the harness has no stop hook.
- **Goal command:** for runs where stopping early is the main risk. Set the goal to the whole done gate.
- **Stop hook:** for long, unattended runs on a project with a check command. It costs one run of the check command each time the agent tries to finish.
- **CI on the pull request:** whenever the project has CI. The run ends by opening a pull request, and the gate is only met once CI passes and the reviewers approve.

For timed work, use [timed continuation](HARNESSES.md#timed-continuation) instead of a goal command. Don't enable a stop hook that would force work past the deadline. The deadline ends the run, not the checks required to call the work done. CI and required reviews still apply.

## The stop hook in Claude Code

`stop-gate.sh`, in this skill's folder, is a Stop hook. It lets the agent end its turn only when:

1. no background task (subagent, shell, monitor) is still running, since that is a pause rather than a finish;
2. the working tree is committed, apart from the decisions file;
3. the last `## Review of <commit>` record in the decisions file covers every code change up to HEAD;
4. the check command exits 0.

When a condition fails, it exits 2 and tells the agent what is missing, and Claude Code sends the agent back to work. Claude Code stops after 8 blocks in a row without a tool call, so a stuck agent can't loop forever. When the agent hits a case on the skill's stop-for list, it adds a `## Gate blocked` heading to the decisions file with the reason, which lets it stop, and puts that reason at the top of its report.

To set it up, add the hook to `.claude/settings.local.json` (personal and not committed), merging with any hooks already there, and use absolute paths:

```json
{
  "hooks": {
    "Stop": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "bash /abs/path/to/work-autonomously/stop-gate.sh docs/plans/design-decisions.md './preflight.sh'",
            "timeout": 1200
          }
        ]
      }
    ]
  }
}
```

- The first argument is the decisions file's path from the repository root; the second is the check command, quoted as one argument.
- Set `timeout` (in seconds) above the check command's normal run time; the default is 600.
- It needs `jq`, `git` and `bash`. If `jq` is missing, it blocks and says so.
- Claude Code picks up the edit without a restart; if `/hooks` doesn't list the hook after a few seconds, restart the session.
- The hook lives in a settings file, so it outlasts the session: remove it at the end of the run (§6 of SKILL.md), or it will gate the user's next session too.

## Other harnesses

If your harness has a hook that runs when the agent ends its turn and can send it back to work, run `stop-gate.sh` from it the same way. Check the harness's hook documentation for the input format and for how to block; the background-task check reads Claude Code's `background_tasks` field and passes through where that field is missing. Without such a hook, rely on the goal command and CI.
