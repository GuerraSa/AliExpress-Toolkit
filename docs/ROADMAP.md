# Roadmap

Phases in order. Build only what the current phase needs. Tick an item when it's merged, with a sub-bullet saying when and where (pull request, DECISIONS numbers).

## Before the template (done)
- [x] Search cleanup and sort, bundle redirect, clean URLs, product page layout, reviews tab (v1.0.0)
  - 2026-11-20
- [x] A pushed version tag publishes the release
  - 2026-11-20
- [x] Offer, promotion, coupon and notification pop-ups hidden (v1.1.0)
  - 2026-11-20
- [x] Every search result loads before the sort; lighter variant picture; description links kept (v1.1.1)
  - 2026-11-20
- [x] `live-check.mjs` runs the script on real AliExpress pages
  - 2026-11-20

## Phase 0 — Set up (2026-12-24)
- [x] `scripts/checks.sh` runs the project's checks (`node test.js`)
- [x] The branch `adopt-template` is merged into `main`
- [x] The ruleset is on (`scripts/setup-github.sh`, DECISIONS #2): `main` takes pull requests only
- [x] CI passes on a pull request (`docs/CI.md`)
  - 2026-12-27: pull request #4 went through both reviews, passed CI on GitHub and GitLab, and was merged

**Done when:** a pull request goes through both reviews and CI and is merged.

## Phase 1 — Nice-to-haves that need no sign-in
- [x] Full product names in search results (v1.2.0)
  - 2026-12-30, #10
- [ ] The filter with 4 states: All products, Hide bundles, Show only bundles, Hide Choice
- [ ] Product images without zoom, so they can be copied and saved
- [ ] Unimportant parts of the page made smaller (the owner says which)

**Done when:** each one works on a real page, has a check in `live-check.mjs`, and is in a release.

## Phase 2 — Nice-to-haves that need the owner's examples
- [ ] Past orders: "View orders" clicked automatically when it comes into view (the page needs a sign-in)
- [ ] Unwanted redirects stopped (the owner says from which page to which)

**Done when:** the owner has tried both while signed in and they are in a release.
