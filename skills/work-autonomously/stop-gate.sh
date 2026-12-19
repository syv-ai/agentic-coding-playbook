#!/usr/bin/env bash
# Stop hook for work-autonomously: keeps the agent working until the done gate holds.
#
#   stop-gate.sh <path to design-decisions.md, from the repo root> <check command>
#
# Lets the turn end only when the working tree is committed, the last
# "## Review of <commit>" record in the decisions file covers every code change
# up to HEAD, and the check command exits 0. Otherwise it exits 2 and its stderr
# tells the agent what is missing. A "## Gate blocked" heading in the decisions
# file lets the agent stop anyway, for the cases the skill's stop-for list names.
set -u

decisions=${1:?usage: stop-gate.sh <decisions file> <check command>}
check=${2:?usage: stop-gate.sh <decisions file> <check command>}
input=$(cat)

block() { printf 'Done gate: %s\n' "$*" >&2; exit 2; }

command -v jq >/dev/null 2>&1 || block "jq is not installed. Install it, or remove this Stop hook and say so in the report."

# Waiting on background work is a pause, not the end of the run.
running=$(printf '%s' "$input" | jq '[.background_tasks[]? | select(.status == "running")] | length' 2>/dev/null)
[ "${running:-0}" -gt 0 ] && exit 0

cd "$(git rev-parse --show-toplevel 2>/dev/null)" || block "not inside a git repository."
[ -f "$decisions" ] || block "$decisions does not exist. Write the done gate at its top (see DECISIONS.md)."

grep -q '^## Gate blocked' "$decisions" && exit 0

[ -z "$(git status --porcelain -- . ":(exclude)$decisions")" ] ||
  block "the working tree has uncommitted changes. Commit the work, review it, and record the review in $decisions."

reviewed=$(sed -n 's/^## Review of \([0-9a-f]\{7,40\}\).*/\1/p' "$decisions" | tail -n 1)
[ -n "$reviewed" ] ||
  block "no review is recorded. Run the final review on HEAD in a fresh context and add a '## Review of <commit>' record to $decisions."
git cat-file -e "${reviewed}^{commit}" 2>/dev/null ||
  block "the last review record names $reviewed, which is not a commit in this repository."
git diff --quiet "$reviewed" HEAD -- . ":(exclude)$decisions" ||
  block "the code changed after the reviewed commit $reviewed. Have the changes since then ($reviewed..HEAD) reviewed and record that as a new '## Review of <commit>' entry."

log=$(mktemp)
if ! bash -c "$check" >"$log" 2>&1; then
  tail_out=$(tail -n 30 "$log"); rm -f "$log"
  block "the check command failed: $check
Fix the cause, commit, and have the fix reviewed. Last lines of its output:
$tail_out"
fi
rm -f "$log"
exit 0
