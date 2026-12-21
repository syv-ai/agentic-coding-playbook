# Plan review page

A plan shown as a page a person can review at a glance. It presents the plan; the plan document stays the source of truth.

It pays off when going the wrong way is expensive: multi-file changes where order matters, architecture or data-model work, UI work the user should react to, or plans with open decisions that would change the approach. If the user needs to click something to decide, a throwaway interactive prototype that answers the specific question works better.

1. **Fetch** [the page guide](https://raw.githubusercontent.com/syv-ai/agentic-coding-playbook/main/guides/pages.md) and start from [the shared template](https://raw.githubusercontent.com/syv-ai/agentic-coding-playbook/main/guides/page-template.html), filling only its JSON. The page opens on the plan's objective as its title and question.
2. **Map the plan onto views**, in this order:
   - **Files:** a `map` view of the files to create, modify or delete (`change`: added, changed, removed), grouped in columns by area, with edges for what calls what. Each node's details say what the file is responsible for; a load-bearing change gets its key lines as `code`.
   - **Tasks:** a `map` view of the tasks in order, with a `tour` that steps through them, each caption saying what the task produces.
   - **Open decisions:** a `cards` view, one card per either/or choice that would change the plan, its recommended option as the note and the trade-off in the details. Settled decisions and risks can be cards too, with their own kinds.
   - **Done when:** the end-to-end check, as the last card.
3. **Deliver it.** Use the harness’s native artifact publishing tools when available and authorised. Otherwise, write it to the OS temp directory as `plan-review-<slug>.html`, open it, and give its full resolved path. Never write it into the repo.
4. **Capture decisions** with your harness's question tool, recommended option first, or in plain text. The answers are the record; selecting in the page is cosmetic. A comment the user sends from a published page is input too; confirm the decision it implies.
5. **Fold the answers back** into the plan document so execution works from the settled version.
