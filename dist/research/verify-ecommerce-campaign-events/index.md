# Campaign Tracking Checklist: Events to Verify Before You Spend

Source: https://lowob.com/research/verify-ecommerce-campaign-events/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-11-29
Function: Growth
Research checked: 2026-11-29

> Summary: Place a test order from the ad destination and follow it through store, analytics and ad platform. Five events to verify, duplicate checks and value definitions.

<section id="answer">

**Before spending on a campaign, place a test order from the ad's destination on a phone and follow it through the store, analytics and ad platform.** Check product view, add to cart, checkout start, purchase and refund or cancel, then confirm the order is counted once with the right ID, value and currency.

</section>

**IN SHORT:** A bad purchase value is cheap to catch on a test order and expensive after a week of paid traffic. Test the launch path and an edge case, document what value you count, and give approval to someone who can reproduce the order across systems.

## Key facts

| | |
| --- | --- |
| Events | Product view, add to cart, checkout start, purchase, refund or cancel |
| Test from | The ad destination, on a phone, with a promoted variant |
| Edge cases | Returning from payment, refreshing the confirmation page |
| Example value question | $90 items plus $10 shipping: is purchase value $90 or $100? |
| Approver | The person who can trace one order ID across systems |


![Key facts: Events: Product view, add to cart, checkout start, purchase, refund or cancel; Test from: The ad destination, on a phone, with a promoted variant; Edge cases: Returning from payment, refreshing the confirmation page](https://lowob.com/assets/research/batch-3/verify-ecommerce-campaign-events.svg)

## Which tracking events should you test before launch?

We'd place a test order before asking a platform to optimize for one. Do it from the intended ad destination on a phone, with a product variant the campaign will actually promote. Then follow that order through the shop, analytics and any relevant platform reporting. It is faster to catch a bad purchase value on a test order than to find it while the store is reviewing a week of paid traffic.

| Step | What should be true |
|---|---|
| Product view | Product ID, market and currency correspond to the selected item |
| Add to cart | Variant, quantity and offer correspond to the cart |
| Checkout start | One intended action and a value consistent with the checkout stage |
| Purchase | Order ID, value and currency reconcile to the expected definition |
| Return or cancel | The order ledger reflects the change and the reporting process can account for it |

Try the exact launch route and one edge case, such as returning from payment or refreshing the confirmation page. The order should be counted once in the measurement you use for optimization. Run the test with consent states that are relevant to the configured implementation. If a signal cannot be captured under your rules, document what you expect and interpret reports accordingly instead of trying to force a match.

For an illustrative two-item $90 order with $10 shipping, ask whether your chosen purchase-value definition expects $90 or $100 before deciding there's a bug. Document the treatment of taxes, discounts and refunds. If the platform and the finance report use different definitions on purpose, label them clearly.

We'd give launch approval to the person who can reproduce the test and show the order ID across the approved systems. If that person cannot tell you why the numbers differ, hold material spend until the team can explain the path.

## Test duplicate purchases and amounts explicitly

Walk a two-item order through the destination, cart and checkout. Reload the confirmation screen and verify the instrumentation behavior under the implementation's chosen deduplication controls. Match ID, amount and currency to the merchant order record.

Document the value definition and test an approved refund or cancellation path. Record expected signals by consent state before a paid system starts learning from them.

## What we'd do

1. Place a test order from the exact ad destination on a phone, using a variant the campaign promotes.
2. Check each event carries the right product ID, variant, value and currency.
3. Refresh the confirmation page and return from payment to check the purchase counts once.
4. Write down whether purchase value includes shipping, tax and discounts, and test a refund.
5. Record expected signals for each consent state, and hold spend until one person can trace the order end to end.

## Common questions

**How do I test conversion tracking?**
Place a real test order from the ad landing page and check that the purchase appears once, with the right order ID and value, in your store, analytics and ad platform.

**Why is my purchase value different in Google Ads and Shopify?**
Usually because of different definitions for shipping, tax or discounts, or different attribution windows. Document which you use.

**What causes duplicate purchase conversions?**
Confirmation pages that fire the event on reload, or tags installed twice. Test by refreshing the page after a test order.

**Does consent mode affect tracking tests?**
Yes. Test under the consent states your setup handles and write down which signals you expect in each.

## Next move

Before your next campaign launches, place one test order and screenshot its order ID in every system. If you can't find it everywhere, hold the spend.

Related: [Programmatic media numbers you can trust](https://lowob.com/research/programmatic-media-numbers-you-can-trust/) · [Attribution vs incrementality](https://lowob.com/research/attribution-vs-incrementality/)

## Sources

- [Google Analytics ecommerce events](https://support.google.com/analytics/answer/12200568)

*Written by Chris Wells, **lowob**.*
