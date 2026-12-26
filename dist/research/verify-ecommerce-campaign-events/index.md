# Campaign Tracking Checklist: Events to Verify Before You Spend

Source: https://lowob.com/research/verify-ecommerce-campaign-events/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-29
Updated: 2026-12-23
Function: Growth

> Summary: Place a test order from the ad and follow it through store, analytics and ad platform. Five events to verify, duplicate checks and value definitions.

**Before spending on a campaign, place a test order from the ad's destination on a phone and follow it through the store, analytics and ad platform.** You're checking product view, add to cart, checkout start, purchase and refund or cancel, and then confirming the order is counted once with the right ID, value and currency.

**IN SHORT:** A bad purchase value is cheap to catch on a test order and expensive after a week of paid traffic. Test the launch path and an edge case, write down what value you count, and have approval come from someone who can reproduce the order across systems.

## Key facts

|  |  |
| --- | --- |
| Events | Product view, add to cart, checkout start, purchase, refund or cancel |
| Test from | The ad destination, on a phone, with a promoted variant |
| Edge cases | Returning from payment, refreshing the confirmation page |
| Example value question | $90 items plus $10 shipping: is purchase value $90 or $100? |
| Approver | The person who can trace one order ID across systems |

## Which tracking events should you test before launch?

Place a test order before you ask a platform to optimize for one. Do it from the intended ad destination on a phone, with a product variant the campaign will promote, and then follow that order through the shop, analytics and any relevant platform reporting. It's much quicker to catch a bad purchase value this way than to find it while the store is reviewing a week of paid traffic.

| Step | What should be true |
| --- | --- |
| Product view | Product ID, market and currency correspond to the selected item |
| Add to cart | Variant, quantity and offer correspond to the cart |
| Checkout start | One intended action and a value consistent with the checkout stage |
| Purchase | Order ID, value and currency reconcile to the expected definition |
| Return or cancel | The order ledger reflects the change and the reporting process can account for it |

Try the exact launch route and one edge case, such as returning from payment or refreshing the confirmation page, and check that the order is counted once in the measurement you optimize on. Run the test with whatever consent states are relevant to your setup. If your rules don't let you capture a signal, write down what you expect and read the reports with that in mind, and don't try to force a match.

Say there's a two-item $90 order with $10 shipping. Before deciding there's a bug, ask whether your chosen definition of purchase value expects $90 or $100, and write down how taxes, discounts and refunds are treated. If the platform and the finance report use different definitions on purpose, label them clearly.

Once that's written down, the size of the gap on that $90 test order gives you a good idea of where to look. If a system shows $180 or $200, the order was probably counted twice, so check for a second tag or an event that fires again on reload. If it shows $100 where you expected $90, shipping is being included, and a gap that matches your tax rate or the promo code points to tax or the discount. No order at all usually means the consent state you tested in, or a tag that never fired. It's worth working this out on a single order, because after a hundred orders several of these can be mixed into one total.

Launch approval should sit with the person who can reproduce the test and show the order ID across the approved systems. If that person can't tell you why the numbers differ, hold material spend until the team can explain the path.

## Test duplicate purchases and amounts explicitly

Walk a two-item order through the destination, cart and checkout. Then reload the confirmation screen, check that whatever you use to remove duplicates does its job, and match the ID, amount and currency to the merchant order record.

After that, put the test order through an approved refund or cancellation, and check that the order record changes and your reports can account for it.

## What lowob would do

1. Place a test order from the exact ad destination on a phone, using a variant the campaign promotes.
2. Check each event carries the right product ID, variant, value and currency.
3. Refresh the confirmation page and return from payment to check the purchase counts once.
4. Write down whether purchase value includes shipping, tax and discounts, and test a refund.
5. Record expected signals for each consent state, and hold spend until one person can trace the order end to end.

## Common questions

### How do I test conversion tracking?

Place a real test order from the ad landing page and check that the purchase appears once, with the right order ID and value, in your store, analytics and ad platform. If your consent settings mean one of those shouldn't record it, note that beforehand.

### Why is my purchase value different in Google Ads and Shopify?

It's usually because shipping, tax or discounts are defined differently, and totals can also differ because attribution windows differ. Write down which you use.

### What causes duplicate purchase conversions?

The usual culprits are confirmation pages that fire the event on reload, or tags installed twice. You can test it by refreshing the page after a test order.

### Does consent mode affect tracking tests?

Yes. Test under the consent states your setup handles and write down which signals you expect in each.

## Next move

Before your next campaign launches, place one test order and screenshot its order ID in every system that should record it. If it's missing from one you expected and nobody can say why, hold the spend.

Related: [Programmatic media numbers you can trust](https://lowob.com/research/programmatic-media-numbers-you-can-trust/) · [Attribution vs incrementality](https://lowob.com/research/attribution-vs-incrementality/)

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [Google Analytics ecommerce events](https://support.google.com/analytics/answer/12200568)

*Written by **lowob** RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Campaign Tracking Checklist: Events to Verify Before You Spend. **lowob**. Published November 29, 2026, updated December 23, 2026. [https://lowob.com/research/verify-ecommerce-campaign-events/](https://lowob.com/research/verify-ecommerce-campaign-events/)

BibTeX

```
@online{lowob2026verifyecommercecampaigne,
  author  = {{lowob RESEARCH}},
  title   = {Campaign Tracking Checklist: Events to Verify Before You Spend},
  organization = {lowob},
  date    = {2026-11-29},
  urldate = {2026-11-29},
  url     = {https://lowob.com/research/verify-ecommerce-campaign-events/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added how to read the size of a gap between systems on a test order.
- Nov 29, 2026: First published.

[Review my growth plan](https://lowob.com/the-read/)
