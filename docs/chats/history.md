# History

What was merged or built, one paragraph each, newest first: pull request, DECISIONS numbers, and how it was checked. `NEXT.md` stays short by moving its finished items here.

**Reviews tab keeps loading when reviews are short (2026-12-27, #4):** after 20 one-line reviews the status line could sit below the screen but still inside the 1500px loading zone. The observer fires only when the line enters or leaves that zone, so nothing more loaded. After each page the observer now looks again. An empty page in the middle of the list stops and offers a retry, and is skipped if it stays empty, instead of requesting every page after it. New `reviews-check.mjs` tests both in a hidden browser with made-up reviews, and fails on the old code (DECISIONS #15); it needs a browser, so `scripts/checks.sh` doesn't run it. The fix reaches users with the next release.

**Project template added (2026-12-24, #1):** added to an existing project: AGENTS.md, the agents, the docs, TODO.md, `scripts/checks.sh` (it runs `node test.js`) and `checks.yml` (DECISIONS #1 to #9). The GitLab and own-runner files were left out. No change to the userscript.

**Before the template (2026-11-20):** all in one day, pushed straight to `main`. v1.0.0: search cleanup, bundle redirect, clean URLs, product page layout, reviews tab. Then the release workflow. v1.1.0: pop-ups hidden. v1.1.1: all search results load before the sort, lighter variant picture, description links kept, `live-check.mjs` added.
