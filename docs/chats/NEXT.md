# Start here

Last updated: 2026-12-27. **Where we are:** v1.1.1 is the latest version; every must-have in `docs/PRODUCT.md` is built. The project template was added on 2026-12-24.

**Next:**

1. The first item in `TODO.md`: plurals in the off-topic filter.
2. Phase 1 in `docs/ROADMAP.md`.

How we got here, newest first: `docs/chats/history.md`, and each chat's report in `docs/chats/`.

## Waiting on the owner

- An OK to release the reviews tab fix (it keeps loading when reviews are short): it is in `main` only.
- Which "unimportant things" should be smaller (Phase 1).
- Which redirects are unwanted: from which page to which (Phase 2).
- Trying the past-orders button while signed in (Phase 2).

## Due

Nothing.

## Known problems

- AliExpress changes its pages often, and `scripts/checks.sh` can't see that. `node live-check.mjs` can; it visits the live site, so run it once and not in a loop.
