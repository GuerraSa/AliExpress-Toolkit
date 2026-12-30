# AliExpress Toolkit

A [Tampermonkey](https://www.tampermonkey.net/) userscript that makes shopping on AliExpress less noisy: only real products in search, sorted by how many were sold, clean links, text-first product descriptions, and reviews you can actually read.

## Install

1. Install the Tampermonkey extension for your browser (Chrome, Edge, Firefox, Safari).
2. Click **[Install AliExpress Toolkit](https://github.com/GuerraSa/AliExpress-Toolkit/releases/latest/download/aliexpress-toolkit.user.js)**. Tampermonkey opens an install page; click **Install**.
3. Open or refresh any `aliexpress.com` page.

Tampermonkey checks this link for updates automatically, so new releases install themselves.

## Features

### Search results
- **Full product names.** Long titles wrap onto extra lines so you can read the whole name without opening the product page.
- **Real products only.** Cards that aren't a normal product are hidden: "Max Combo", SuperDeals, free-gift offers and similar promo cards.
- **Bundle deals become normal products.** "Bundle deals" cards link straight to the product page instead of the bundle page.
- **Sorted by sold count.** The most-sold items come first. Only the order on screen changes; the page never reloads.
- **Off-topic filter (optional, off by default).** Hides results whose title doesn't contain every word you searched for. Turn it on or off from the Tampermonkey menu: click the Tampermonkey icon, then **Off-topic filter: ON/OFF**.

### Product pages
- **Bundle deal pages redirect** to the single product page, keeping the variant you picked.
- **Correct main picture.** The big image shows the variant that is selected (the one the price is for), not the generic cover photo.
- **Text-first description.** The full description opens automatically, with its text on top and the pictures below.
- **Description and reviews side by side.** Specifications and description on the left; reviews on the right, in their own scrolling column.
- **Reviews in a new tab.** The **Open all reviews in a new tab ↗** button opens a simple page with every review, more loading as you scroll, and every photo shown full size. Click a photo to open the original.
- **Help/feedback button hidden.**

### Everywhere
- **No pop-ups.** Offer, promotion and coupon pop-ups are hidden, and so is the "Subscribe to notifications" prompt.
- **Clean URLs.** Tracking parameters are removed from the address bar once the page has loaded, so copied links are short. Product links keep only `sku_id` (the selected variant). Search links keep your filters and page number.

## Notes and limits

- AliExpress changes its pages often. If a feature stops working, please [open an issue](https://github.com/GuerraSa/AliExpress-Toolkit/issues) and say which page it was on.
- Written for the English `aliexpress.com` site. Sold counts in other languages aren't recognized, so those results won't be sorted.
- The reviews tab loads reviews straight from AliExpress's own review service, translated into your site language and shipping country.

## Development

The whole script is one file: [`aliexpress-toolkit.user.js`](aliexpress-toolkit.user.js). Its small helper functions have a self-test:

```sh
node test.js
```

To check that the reviews tab keeps loading as you scroll, run it in a hidden browser with made-up reviews. This needs Node 22+ and Chrome, Brave or Edge, and doesn't visit AliExpress:

```sh
node reviews-check.mjs
```

To check the script still works on real AliExpress pages (search, product page, reviews tab, bundle redirect, pop-ups), run it in a hidden browser. This needs Node 22+ and Chrome, Brave or Edge:

```sh
node live-check.mjs
node live-check.mjs search   # only the search page: a check's first word
```

It visits about five pages per run. Running it many times in a row makes AliExpress ask for a robot check; the check then reports those pages as skipped. Wait an hour and try again.

To release a new version:

1. Bump `@version` in the script header, in a pull request, and merge it once its checks pass.
2. Get the owner's OK: a pushed tag publishes the release, and Tampermonkey installs it on its own.
3. Tag the merged commit on `main` with the matching version:

   ```sh
   git switch main && git pull && git tag vX.Y.Z && git push origin vX.Y.Z
   ```

GitHub Actions checks the tag matches `@version`, runs the self-test, and publishes the release with the script attached.

## How this repo works

- [`AGENTS.md`](AGENTS.md): the rules for the AI agents that work on this repo.
- [`docs/`](docs): what the script is for (`PRODUCT.md`), the plan (`ROADMAP.md`), past choices and why (`DECISIONS.md`), and where things stand (`chats/NEXT.md`).
- [`TODO.md`](TODO.md): small open tasks.
- `scripts/checks.sh`: runs every check. GitHub runs the same script on each push that changes code.
