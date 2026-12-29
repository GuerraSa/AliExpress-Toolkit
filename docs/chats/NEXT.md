# Start here

Last updated: 2026-12-28. **Where we are:** v1.1.2 is the latest version, released 2026-12-27; every must-have in `docs/PRODUCT.md` is built. The project template was added on 2026-12-24.

**Next:**

1. The first open item in `TODO.md`.
2. Phase 1 in `docs/ROADMAP.md`.

Before Phase 1: Phase 0 has one open item, "CI passes on a pull request" (`docs/ROADMAP.md`). What is missing is under "Waiting on the owner".

How we got here, newest first: `docs/chats/history.md`, and each chat's report in `docs/chats/`.

## Waiting on the owner

- Trying v1.1.2's reviews tab on a real product with short reviews: it was only tested with made-up ones.
- Running `node live-check.mjs` once and comparing a few sold counts on the search page with their order: the sold-count fix (not released yet) was only tested with made-up cards.
- Which "unimportant things" should be smaller (Phase 1).
- Which redirects are unwanted: from which page to which (Phase 2).
- Trying the past-orders button while signed in (Phase 2).
- Closing Phase 0: confirm on GitHub that pull request #4 (merged 2026-12-27) has all three: what `/ponytail:ponytail-review` found, what `/code-review high` found, and a passing CI run on its last commit (or the local run DECISIONS #9 allows). The repo's files record none of them. If one is missing, the next pull request that changes code and has all three closes it.

## Due

Nothing.

## Known problems

- AliExpress changes its pages often, and `scripts/checks.sh` can't see that. `node live-check.mjs` can; it visits the live site, so run it once and not in a loop.
