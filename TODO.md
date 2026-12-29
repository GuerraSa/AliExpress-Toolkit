# TODO

Small open items: bugs and requests that aren't in a phase of `docs/ROADMAP.md` yet, most important first. `aihub workflow --auto` does the first unchecked one, so each is a task an agent can finish alone: a short line, with where in the code and "Done when:" indented below it. What waits on the owner goes in `docs/chats/NEXT.md` instead.

- [x] Make the off-topic filter accept every plural it says it ignores
  Where: aliexpress-toolkit.user.js:71. Only a final "s" is dropped, so a search for "watches" looks for "watche" and hides "Smart Watch"; "batteries" hides "AA Battery". Reproduced in Node. Only with the filter switched on.
  Done when: `isOffTopic('Smart Watch for Men', 'watches')` and `isOffTopic('AA Battery 1.5V', 'batteries')` are false in `test.js`, and the existing cases still pass.
- [x] Read the sold count apart from the number before it
  Where: aliexpress-toolkit.user.js:55 (`parseSold`), called at line 159 with the card's whole text joined without spaces. If a rating or price sits right before the count, "4.8" + "1,000+ sold" is read as 4.81 sold and the card sorts last. Reproduced with that text in Node; not checked whether real cards have that order, and `live-check.mjs` can't tell because it uses the same function.
  Done when: a card whose texts are "4.8" and "1,000+ sold" counts as 1000, with a test, and the existing cases still pass.
- [ ] Take the personal runner out of the workflow and the agent rules
  Where: .github/workflows/checks.yml:19 (`runs-on` still obeys the `RUNNER` variable, and only a comment says never to set it), "Before merging a pull request" in AGENTS.md and .github/pull_request_template.md:7 (both still name the owner's machine as a place for checks). This repo is public, so it must never have one (`docs/CI.md`).
  Done when: `checks.yml` runs on `ubuntu-latest` whatever the variables say, the other two name only GitHub and GitLab, and `docs/DECISIONS.md` has an entry that says #6 isn't used here.
- [ ] Make the off-topic filter match a singular "-y" search to a plural title
  Where: aliexpress-toolkit.user.js, `isOffTopic`. A search for "battery" hides "AA Batteries 4pcs", because "batteries" doesn't contain "battery". Found by reading the code. Only with the filter switched on.
  Done when: `isOffTopic('AA Batteries 4pcs', 'aa battery')` is false in `test.js`, and the existing cases still pass.
