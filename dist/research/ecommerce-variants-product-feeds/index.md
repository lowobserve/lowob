# Product Feed Variants: A Guide for Ecommerce Teams

Source: https://lowob.com/research/ecommerce-variants-product-feeds/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-11-29
Function: Growth
Research checked: 2026-11-29

> Summary: Give every purchasable variant a stable ID, the right grouping and its own image and offer. A worked jacket example and the clean-browser check to run.

<section id="answer">

**In a product feed, every purchasable variant needs its own stable ID, its own price, stock, image and landing state, and a shared group ID where the specification calls for it.** Test by opening each variant's exact destination in a clean browser and confirming the page matches the feed.

</section>

**IN SHORT:** Variants are where feeds and pages drift apart: wrong default size, a cheaper material shown, a sold-out size still advertised. Clear ID rules, one catalog owner and a regular clean-browser check keep product-level reporting honest.

## Key facts

| | |
| --- | --- |
| Unit | One stable ID per purchasable variant |
| Group with | A shared group ID when the specification calls for it |
| Each variant needs | Its own price, availability, image and landing state |
| Never | Invent identifiers to fill an empty field |
| Test | Clean browser, exact destination, add to cart |


![Key facts: Unit: One stable ID per purchasable variant; Group with: A shared group ID when the specification calls for it; Each variant needs: Its own price, availability, image and landing state](https://lowob.com/assets/research/batch-3/ecommerce-variants-product-feeds.svg)

## How should product variants be set up in a feed?

A product feed gets complicated the moment a shopper has to choose. Two versions of a jacket might look almost identical in a thumbnail. They can have different materials, costs, images, stock levels and delivery promises. If the feed treats them as one product and the page defaults to the cheaper version, you create a discrepancy the customer has to discover.

Give each purchasable variant a stable ID. Group related variants when the product specification calls for it and use the applicable attributes to distinguish the differences. Keep separate designs separate. The rules for identifiers and variant attributes depend on the product and market, so check the specification before mapping your catalog. Use actual product identifiers where required and available. Avoid creating identifiers to fill an empty field.

| Item ID | Variant group | Material and size | Offer | Destination check |
|---|---|---|---|---|
| FIELD-NV-M | FIELD-JACKET | Navy canvas, M | $95, in stock | Page opens to navy, size M, with the right photo |
| FIELD-NV-L | FIELD-JACKET | Navy canvas, L | $95, sold out | Page shows size L unavailable rather than silently switching |
| FIELD-WX-M | FIELD-JACKET | Waxed olive canvas, M | $120, in stock | Page opens to the higher-priced variant and shows its delivery details |

The materials here are deliberately specific. A waxed jacket and a plain canvas jacket can look similar while feeling and wearing differently. Use a description that matches the product and the approved merchandising claim. If a particular finish looks different enough to influence the choice, supply a corresponding image. An accurate title and wrong image can still send the buyer toward the wrong offer.

A useful check is to paste the exact destination into a clean browser session. You want to see the intended selection without relying on what a returning shopper already chose. Check the price, stock and image, then add the item to the cart. The result should match what was advertised. Put one near-stockout variant in the sample so you exercise the update path on purpose. If a sold variant remains advertised after inventory changes, record the delay and determine whether the catalog, feed sync or destination owns it.

For a small team, volume makes this harder long before it becomes a technology project. Fix the naming and ID rules, choose one catalog owner and write down how a variant is added or retired. The media plan can then use product-level numbers without someone translating them back into the things customers actually buy.

## Variant errors create false marketing conclusions

A shopper searching for a medium jacket must land on the same size and offer described in the feed. Test one two-color, three-size family with distinct offer IDs and common grouping where applicable. Compare the selected image, price, size and availability on each final URL.

Exclude variants you cannot sell or represent consistently. A grouped family is useful when each eligible offer can be validated on its own.

## What we'd do

1. Write naming and ID rules for variants and pick one catalog owner.
2. Give each purchasable size, color or material its own ID and attributes.
3. Supply a matching image when a finish or material changes the buying decision.
4. Open each variant's destination in a clean browser and add it to the cart.
5. Include a near-stockout variant in every check to test how fast updates flow through.

## Common questions

**Should each size and color be a separate item in my feed?**
Each purchasable variant needs its own item ID, grouped with its siblings where the product specification calls for it.

**What happens if the landing page defaults to the wrong variant?**
The shopper sees a different price, image or stock than the ad promised, which costs trust and skews your reporting.

**Can I make up GTINs or identifiers?**
No. Use real product identifiers where required and available. Invented identifiers can get items disapproved.

**How do I check variant data is right?**
Open the exact destination for each variant in a clean browser session and confirm price, stock and image match the feed.

## Next move

Pick one product family with two colors and three sizes. Open all six destinations in a private window and note every mismatch.

Related: [The build order for retail, DTC and luxury](https://lowob.com/research/the-build-order-for-retail-dtc-and-luxury/) · [Attribution vs incrementality](https://lowob.com/research/attribution-vs-incrementality/)

## Sources

- [Google Merchant Center product data specification](https://support.google.com/merchants/answer/7052112)
- [Google Merchant Center item group ID](https://support.google.com/merchants/answer/6324507)

*Written by Chris Wells, **lowob**.*
