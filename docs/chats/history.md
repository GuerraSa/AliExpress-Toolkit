# History

What was merged or built, one paragraph each, newest first: pull request, DECISIONS numbers, and how it was checked. `NEXT.md` stays short by moving its finished items here.

**v1.2.0, full product names in search results (2026-12-30, #10):** AliExpress limits a title, and the box around it, to two lines. The script lifts both limits, and leaves hidden cards hidden. `live-check.mjs` now checks that no title is cut off, prints which box does it, and can open one page only. The first fix covered only the title and failed the owner's live run (56 of 56 cut off); the released one passed it. v1.2.0 also has the two changes below.

**Off-topic filter plurals (2026-12-29, in v1.2.0):** a search for "watches", "lenses" or "batteries" no longer hides titles that use the singular. "-es" is dropped only after ch, sh, ss, ns, x or zz, and "-ies" is also tried as "-y". Covered by `test.js`. Not tried on the live site.

**Sold count read apart from the number before it (2026-12-29, in v1.2.0):** the script joined a search card's texts with nothing between them, so a "4.8" right before "1,000+ sold" was read as 4.81 sold and the card sorted last. The new helper `cardText` puts spaces around each element's text, and `parseSold` now also accepts a space between "10K" and "+ sold". `live-check.mjs` uses the same helper. The new cases in `test.js` use made-up cards only: the layout of real cards is unconfirmed, and the live check was not run.

**CI and release documents match this repo (2026-12-29, documents only, no script change):** `docs/CI.md` no longer explains how to set up a runner on your own machine, which this public repo must never have, and names `setup-github.sh`'s argument. The README's release steps now include the pull request and the owner's OK. The comment in `checks.yml` and the `ci-watch` agent no longer point to the removed section. Started by aihub. Checked by searching the files.

**v1.1.2, reviews tab keeps loading when reviews are short (2026-12-27, #4 and #5):** after 20 one-line reviews the status line could sit below the screen but still inside the 1500px loading zone. The observer fires only when the line enters or leaves that zone, so nothing more loaded. After each page the observer now looks again. An empty page in the middle of the list stops and offers a retry, and is skipped if it stays empty, instead of requesting every page after it. New `reviews-check.mjs` tests both in a hidden browser with made-up reviews, and fails on the old code (DECISIONS #15); it needs a browser, so `scripts/checks.sh` doesn't run it. Not tried on the live site.

**Project template added (2026-12-24, #1):** added to an existing project: AGENTS.md, the agents, the docs, TODO.md, `scripts/checks.sh` (it runs `node test.js`) and `checks.yml` (DECISIONS #1 to #9). The GitLab and own-runner files were left out. No change to the userscript.

**Before the template (2026-11-20):** all in one day, pushed straight to `main`. v1.0.0: search cleanup, bundle redirect, clean URLs, product page layout, reviews tab. Then the release workflow. v1.1.0: pop-ups hidden. v1.1.1: all search results load before the sort, lighter variant picture, description links kept, `live-check.mjs` added.
