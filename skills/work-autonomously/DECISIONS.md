# design-decisions.md format

One entry per decision, newest last, written when the decision is made. Keep each entry short; the user should be able to review the whole log in a few minutes.

```markdown
# Design decisions — <task name>

Plan/spec: <path or link>

## Done gate

- **Check command:** `<the command>` (<where it came from: the user, preflight.sh, the CI workflow, proposed and added in D1>)
- **Reviews:** fresh-context review of the full diff against the plan<, plus any the user or project asked for>
- **Enforcement:** instructions only | goal command | stop hook | CI on the pull request (see GATE.md)

## D1. <The decision, stated as a claim> [provisional]

- **Context:** what forced a choice, in one or two sentences.
- **Decision:** what you did, with the files or modules affected.
- **Alternatives:** what else was viable and why it lost.
- **Basis:** existing convention (cite the file), improve-code-design / improve-codebase-architecture reasoning, best practice, or assumption.
- **Cost if wrong:** cheap / moderate / expensive, what the user would get if this was the wrong call, and what undoing it would involve.
```

- Number entries (D1, D2, …) so the final report and later entries can refer to them.
- Add `[provisional]` to the heading when you were unsure or the choice rests on an assumption about intent; drop it if later work confirms it.
- When a later decision overrides an earlier one, add a new entry and mark the old heading `[superseded by Dn]`. Don't rewrite history.
- Small corrections to the plan (a misnamed function, a wrong path) are decisions too; a one-line entry is enough: `D7. <what you decided> — <why> — <cost if wrong>`.
- In the final report, list every entry in that one-line form, provisional ones first.
- Preparatory refactors get an entry too: the complexity you found, why it blocked the task, and what you changed.

## The review record

Append it after the last decision once the final reviews have run, and add a new one after any re-review. Identify the reviewed tree by the commit (`git rev-parse HEAD`, with a clean working tree), so the user can see the review matches what they are about to merge.

```markdown
## Review of <commit>

- **Check command:** exit 0, <date and time>
- **Reviews run:** plan review (fresh context, <model>)<; improve-code-design; review-tests; …>

| # | Review | Finding | Severity | Outcome |
|---|---|---|---|---|
| R1 | plan | <the finding in one line> | Important | Fixed in <commit>, test `<name>` fails without the fix |
| R2 | design | <the finding> | Minor | Deferred |
| R3 | plan | <the finding> | Important | Rejected: <why it is not a problem> |
```

- Every finding gets an outcome: fixed (with the test that fails without the fix), deferred (Minor only), or rejected with a reason.
- A review that found nothing still gets a record, with "No findings" in place of the table.
- Fixing findings changes the code, so the fixes need a record of their own: a short `## Review of <fix commit>` entry naming the findings the fixes close and who checked the fix diff. The stop hook in [GATE.md](GATE.md) reads the last `## Review of` heading and blocks if code changed after that commit. Changes to `design-decisions.md` itself don't count.
- If a gate can't be met (a stop-for case), add `## Gate blocked` with the reason instead of a review record, and put that reason at the top of the report.
