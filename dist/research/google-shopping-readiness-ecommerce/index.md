# Google Shopping Readiness Audit for an Independent Ecommerce Brand

Source: https://lowob.com/research/google-shopping-readiness-ecommerce/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-11-29
Function: Growth
Research checked: 2026-11-29

> Summary: Before paying for Shopping clicks, check five products from feed to checkout: offer, inventory, image, delivery and measurement. A table of checks and first fixes.

<section id="answer">

**A Google Shopping readiness audit checks that what the feed advertises matches what a shopper can buy.** Pick five products, including an edge case or two, open each on a phone in the target market, and compare offer, stock, image, delivery promise and test-order tracking. Advertise only products that clear all five.

</section>

**IN SHORT:** Most Shopping waste starts with a mismatch between feed and page: wrong price, wrong variant, stale lead time. Audit a small sample like a shopper, give each dependency an owner, and keep made-to-order items out of the first campaign.

## Key facts

| | |
| --- | --- |
| Sample | Five products, including stock and shipping edge cases |
| Checks | Offer, inventory, image, delivery, measurement |
| How | Click through on a phone in the target market's currency |
| Owners | Merchandising, fulfillment and the buyer each sign off |
| Acceptance test | A price or stock change reaches the ads after the next update |


![Key facts: Sample: Five products, including stock and shipping edge cases; Checks: Offer, inventory, image, delivery, measurement; How: Click through on a phone in the target market's currency](https://lowob.com/assets/research/batch-3/google-shopping-readiness-ecommerce.svg)

## How do you check a store is ready for Google Shopping?

We'd start the audit by clicking one product the way a new shopper would. A home goods retailer submits the walnut-finish shelf at $120. The click opens the white finish at $95. The walnut version remains available to order, but its lead time moved to six weeks last Friday. What did we actually ask the shopper to buy? If the team needs the backend open to answer, it has work to do before it pays for the click.

Pull five products from the collection you plan to promote. Include the cheapest item, the main advertised variant, something nearly out of stock, a made-to-order piece and an item with a shipping exception. Open each destination on a phone, in the target market's currency. Record what the feed says and what the customer can see before checking out. Google's product specification is the reference for what you must submit by market and product type. Use it to distinguish required information from fields that help describe a particular item.

| Check | What to compare | First fix |
|---|---|---|
| Offer | Feed price and currency against the selected variant on the page | Send the exact offer and correct the upstream data where the price changed |
| Inventory | Feed availability, page status and fulfillment reality | Isolate the affected products and correct the source driving the mismatch |
| Image | Image and product label against the selected finish | Use a photo that shows the item the customer will receive |
| Delivery | Advertised timing, product lead time and checkout options | Separate ready-to-ship from made-to-order and rerun a test checkout |
| Measurement | Test visit, checkout start and completed test order | Confirm order ID, currency and value reconcile before using results to allocate budget |

Now do the same exercise at the collection level. Is there one source of truth for price and inventory? Who notices when it changes? A perfectly cleaned spreadsheet will drift if the person updating the store can't see why a new variant stopped serving. Put an owner next to each dependency. The merchandising owner signs off on the product record. The fulfillment owner signs off on the promise. The buyer owns whether it enters the campaign.

We'd open Shopping with the products that clear all five checks and can make money on the first order at a realistic acquisition cost. Revisit the exceptions separately. A made-to-order shelf may be a good commercial product even if it needs its own landing page, message and lead-time policy before it belongs in the same campaign as a gift someone needs this weekend.

## Audit a product from the feed to cash collection

Choose a top seller and a product with multiple variants. Compare published price, variant, stock, shipping and destination, then go through checkout without finishing an actual payment. Record differences by offer ID and direct each to the owner who can fix it.

A successful import is not the acceptance test. Repeat after the next update and check whether a price or stock change propagates to the surfaces the ads use.

## What we'd do

1. Pick five products: cheapest, main advertised variant, near out of stock, made to order and a shipping exception.
2. Open each ad destination on a phone, in local currency, and record what the feed says against what the page shows.
3. Fix mismatches at the source (the store or product data), not in a spreadsheet copy.
4. Run a test checkout and confirm order ID, currency and value reach your measurement.
5. Change one price or stock level and confirm it reaches the ads after the next update.

## Common questions

**What are the most common Google Shopping feed problems?**
Price or currency mismatches, wrong variant on the landing page, stale availability, images that show a different finish, and delivery times that don't match reality.

**Do I need perfect data before running Shopping ads?**
No. Start with the products that pass every check and make money on a first order, and fix the rest separately.

**Who should own the product feed?**
One merchandising owner for the product record, with fulfillment owning delivery promises and the buyer deciding what enters campaigns.

**Should made-to-order items be in Shopping campaigns?**
Usually in a separate campaign with its own page and lead-time message, not alongside gifts someone needs this week.

## Next move

Click your own top Shopping ad on a phone today. If what loads isn't exactly what the ad showed, start the audit there.

Related: [The build order for retail, DTC and luxury](https://lowob.com/research/the-build-order-for-retail-dtc-and-luxury/) · [Attribution vs incrementality](https://lowob.com/research/attribution-vs-incrementality/)

## Sources

- [Google Merchant Center product data specification](https://support.google.com/merchants/answer/7052112)

*Written by Chris Wells, **lowob**.*
