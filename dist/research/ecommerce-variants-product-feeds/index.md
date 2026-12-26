# Product Feed Variants: A Guide for Ecommerce Teams

Source: https://lowob.com/research/ecommerce-variants-product-feeds/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-29
Updated: 2026-12-23
Function: Growth

> Summary: Give every purchasable variant a stable ID, the right grouping and its own image and offer. A worked jacket example and the clean-browser check to run.

**In a product feed, every purchasable variant needs its own stable ID, its own price, stock, image and landing state, and a shared group ID where the specification calls for it.** Test by opening each variant's exact destination in a clean browser and confirming the page matches the feed.

**IN SHORT:** Variants are where your feeds and pages drift apart, with the wrong size as the default, a cheaper material showing or a sold-out size still being advertised. Clear ID rules, one catalog owner and a regular clean-browser check keep product-level reporting honest.

## Key facts

|  |  |
| --- | --- |
| Unit | One stable ID per purchasable variant |
| Group with | A shared group ID when the specification calls for it |
| Each variant needs | Its own price, availability, image and landing state |
| Never | Invent identifiers to fill an empty field |
| Test | Clean browser, exact destination, add to cart |

## How should product variants be set up in a feed?

Set up each purchasable variant with its own stable ID, price, stock status, image and landing page state, and group related variants when the product specification calls for it. That matters because a feed gets complicated the moment a shopper has to choose. Two versions of a jacket might look almost identical in a thumbnail and still have different materials, costs, images, stock levels and delivery promises. If your feed treats them as one product and the page defaults to the cheaper one, you've created a discrepancy the customer has to discover.

Use the attributes that apply to show the differences between variants, and keep separate designs separate. The rules depend on the product and market, so check the specification before you map your catalog. In [Google's current version](https://support.google.com/merchants/answer/7052112), a group ID is required for variants in Brazil, France, Germany, Japan, the UK and the US, and for all variants in free listings. Use actual product identifiers where they're required and available, and don't make any up to fill an empty field.

| Item ID | Variant group | Material and size | Offer | Destination check |
| --- | --- | --- | --- | --- |
| FIELD-NV-M | FIELD-JACKET | Navy canvas, M | $95, in stock | Page opens to navy, size M, with the right photo |
| FIELD-NV-L | FIELD-JACKET | Navy canvas, L | $95, sold out | Page shows size L unavailable rather than silently switching |
| FIELD-WX-M | FIELD-JACKET | Waxed olive canvas, M | $120, in stock | Page opens to the higher-priced variant and shows its delivery details |

The materials here are specific on purpose. A waxed jacket and a plain canvas jacket can look similar while feeling and wearing differently, so use a description that matches the product and the approved merchandising claim. If a finish looks different enough to influence the choice, give it its own matching image. An accurate title with the wrong image can still send the buyer toward the wrong offer.

A useful check is to paste the exact destination into a clean browser session, so you can see whether the intended selection shows up without relying on what a returning shopper already chose. Check the price, stock and image, then add the item to the cart, and the result should match what was advertised. Put one near-stockout variant in the sample so you're testing the update path on purpose. If a sold variant is still advertised after inventory changes, record the delay and work out whether the catalog, feed sync or destination owns it.

If you're a small team, volume makes this harder long before it becomes a technology project. Sort out the naming and ID rules, choose one catalog owner and write down how a variant gets added or retired. Then your media plan can use product-level numbers without someone translating them back into the things customers actually buy.

## Variant errors create false marketing conclusions

If a shopper is searching for a medium jacket, they need to land on the same size and offer the feed described. Test one two-color, three-size family with distinct offer IDs and common grouping where it applies, and compare the selected image, price, size and availability on each final URL.

Leave out variants you've stopped selling or can't represent consistently. A size that's only sold out for now can stay in the feed marked that way, like the large jacket in the table. A grouped family is useful when each eligible offer can be validated on its own.

Here's how a mismatch skews a decision, using the jacket table above with made-up sales. Say the ad shows the waxed jacket at $120, but the page opens on the navy canvas one at $95, and ten shoppers buy what's in front of them. You bring in $950 where the ad promised $1,200, which is about 21% less, and a report by advertised item blames the waxed jacket for it.

You might cut an ad that was doing its job when the thing to fix was the landing page. So before you pause a variant for weak revenue, compare the item that was advertised with the item that was bought, and if they don't match, fix the page first.

## What lowob would do

1. Write naming and ID rules for variants and pick one catalog owner.
2. Give each purchasable size, color or material its own ID and attributes.
3. Supply a matching image when a finish or material changes the buying decision.
4. Open each variant's destination in a clean browser and add it to the cart.
5. Include a near-stockout variant in every check to test how fast updates flow through.

## Common questions

### Should each size and color be a separate item in my feed?

Each purchasable variant needs its own item ID, grouped with its siblings where the product specification calls for it.

### What happens if the landing page defaults to the wrong variant?

The shopper sees a different price, image or stock level than the ad promised, which costs you trust and skews your reporting.

### Can I make up GTINs or identifiers?

No. Use real product identifiers where they're required and available. Google says a product with an incorrect GTIN will be disapproved, and that you should leave the field out when you're not sure.

### How do I check variant data is right?

Open the exact destination for each variant in a clean browser session and confirm price, stock and image match the feed.

## Next move

Pick one product family with two colors and three sizes, open all six destinations in a private window, and note every mismatch.

Related: [The build order for retail, DTC and luxury](https://lowob.com/research/the-build-order-for-retail-dtc-and-luxury/) · [Attribution vs incrementality](https://lowob.com/research/attribution-vs-incrementality/)

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [Google Merchant Center product data specification](https://support.google.com/merchants/answer/7052112)
- [Google Merchant Center item group ID](https://support.google.com/merchants/answer/6324507)

*Written by **lowob** RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Product Feed Variants: A Guide for Ecommerce Teams. **lowob**. Published November 29, 2026, updated December 23, 2026. [https://lowob.com/research/ecommerce-variants-product-feeds/](https://lowob.com/research/ecommerce-variants-product-feeds/)

BibTeX

```
@online{lowob2026ecommercevariantsproduct,
  author  = {{lowob RESEARCH}},
  title   = {Product Feed Variants: A Guide for Ecommerce Teams},
  organization = {lowob},
  date    = {2026-11-29},
  urldate = {2026-11-29},
  url     = {https://lowob.com/research/ecommerce-variants-product-feeds/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added a worked example of how a wrong default variant skews ad reporting, and cleared up what to do with sold-out sizes.
- December 23, 2026: Added where Google requires a variant group ID and what happens with an incorrect GTIN.
- Nov 29, 2026: First published.

[Review my growth plan](https://lowob.com/the-read/)
