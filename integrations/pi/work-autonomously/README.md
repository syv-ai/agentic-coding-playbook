# Work autonomously in Pi

The adapter hands the agreed done gate to Goal after the skill's normal kickoff. It does not choose the gate, run the checks, or grant permissions. It works with Pi 1.10.0 and `@narumitw/pi-goal@0.58.3`; the Goal managed-run protocol is unversioned, so verify the handoff before updating that package.

## One-time setup

Review the extensions before loading them. They run with the same permissions as Pi. From this checkout:

```sh
pi install "$PWD"
pi install npm:@gotgenes/pi-subagents@27.0.0  # optional, for delegation
pi install npm:@narumitw/pi-goal@0.58.3     # required for the adapter
pi install "$PWD/integrations/pi/work-autonomously"
```

The first command loads the playbook's skills. Omit it if you already load them from this checkout. Don't load two copies of the skill. If the skills come from a stable checkout, use that checkout for both local installs.

Enable **Managed run RPC** in Goal's settings once: `/goal` → **Settings…**. Alternatively, merge `{ "rpc": { "enabled": true } }` into `pi-goal.json` in your Pi agent directory and `/reload`. The event bus is shared with every loaded extension; only enable managed RPC in a trusted extension setup. Consider configuring Goal's automatic response limit before unattended use. A Goal token budget is not a hard spending cap and does not cap delegation costs.

## Per run

From the project in Pi, run `/skill:work-autonomously docs/plan.md`. Answer the skill's kickoff questions once. If you choose Goal as part of the done gate, the agent starts it from the `Plan/spec:` and `## Done gate` it recorded in the project's `design-decisions.md`. There is no separate per-run `/goal` command. Use Goal's status and pause controls as needed. If you choose instructions only, a stop hook, or CI without Goal, the handoff is not used.

The skill still owns scope, landing authorization, cleanup, and verification. On a stop condition it can pause its managed Goal without claiming completion. Goal is a continuation mechanism, not a permission barrier or proof that the checks ran. Don't use it as the only enforcement for a consequential unattended run.

## Smoke test

Run `node integrations/pi/work-autonomously/smoke-test.mjs /path/to/installed/pi-goal` from the checkout. The script runs Pi and the installed Goal package against a local scripted model in an isolated agent directory. No model credentials or paid requests are needed.
