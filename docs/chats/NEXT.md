# Start here

Last updated: 2026-12-24. **Where we are:** v1.1.1 is the latest version; every must-have in `docs/PRODUCT.md` is built. The project template was added on branch `adopt-template`; it is not merged yet.

**Next:**

1. The owner reviews and merges the `adopt-template` branch, then runs `scripts/setup-github.sh`.
2. The first item in `TODO.md`: plurals in the off-topic filter.
3. Phase 1 in `docs/ROADMAP.md`.

How we got here, newest first: `docs/chats/history.md`, and each chat's report in `docs/chats/`.

## Waiting on the owner

- Which "unimportant things" should be smaller (Phase 1).
- Which redirects are unwanted: from which page to which (Phase 2).
- Trying the past-orders button while signed in (Phase 2).

## Due

Nothing.

## Known problems

- AliExpress changes its pages often, and `scripts/checks.sh` can't see that. `node live-check.mjs` can; it visits the live site, so run it once and not in a loop.
