# AliExpress Toolkit

## What it is

A Tampermonkey userscript (one JavaScript file that runs inside the browser on `aliexpress.com`) for a better AliExpress shopping experience: only real products in search, sorted by how many were sold, clean links, text-first descriptions, and reviews that are easy to read.

## Who uses it

- The owner, on a Mac and a Windows 11 PC, in a browser with Tampermonkey.

## In scope

All of these exist today:

- Bundle deal pages redirect to the single product page.
- Unnecessary parameters are removed from AliExpress URLs.
- Max Combo, bundle and SuperDeals cards that aren't real products are removed; search results are sorted by sold count; an optional off-topic filter. It never reloads the page.
- The help button is hidden, and so are offer, promotion, coupon and notification pop-ups.
- The reviews page opens in a separate tab, with infinite scrolling and every image expanded.
- The main picture is the selected variant's, not the thumbnail, so that it matches the price.
- Text comes first in the product description, with the images below.
- Description and reviews sit side by side.
- A proper GitHub README for the script.

## Nice to have (asked for, not built)

- Full product names shown (AliExpress's CSS cuts them off).
- A filter with 4 states: All products, Hide bundles, Show only bundles, Hide Choice.
- No unwanted redirects on AliExpress.
- No zoom on product images, so an image can be copied and saved.
- On past orders, the "View orders" button is clicked automatically when it comes into view.
- Unimportant things resized to be smaller.

## Technical details

- JavaScript, run by Tampermonkey. No build step and no dependencies.

## Definition of done

- The script is pushed to GitHub, and the releases tab has the resulting script.

## Out of scope (for now)

Things an agent must not build without asking, even if they seem useful.

- Anything that reloads the search page to sort or filter it.
- Site languages other than English: sold counts are read in the English format only (`parseSold`).
- Buying, ordering or changing anything in the AliExpress account.
