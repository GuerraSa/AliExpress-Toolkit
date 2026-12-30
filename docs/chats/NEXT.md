# Start here

Last updated: 2026-12-30. **Where we are:** v1.2.0 is the latest version, released 2026-12-30; every must-have in `docs/PRODUCT.md` is built. The project template was added on 2026-12-24.

**Next:**

1. The first open item in `TODO.md`.
2. Phase 1 in `docs/ROADMAP.md`.

How we got here, newest first: `docs/chats/history.md`, and each chat's report in `docs/chats/`.

## Waiting on the owner

- Trying v1.1.2's reviews tab on a real product with short reviews: it was only tested with made-up ones.
- Comparing a few sold counts on the search page with their order: the live check passes on real cards, but it reads the counts with the same code as the script.
- Which "unimportant things" should be smaller (Phase 1).
- Which redirects are unwanted: from which page to which (Phase 2).
- Trying the past-orders button while signed in (Phase 2).

## Due

Nothing.

## Known problems

- AliExpress changes its pages often, and `scripts/checks.sh` can't see that. `node live-check.mjs` can; it visits the live site, so run it once and not in a loop.
