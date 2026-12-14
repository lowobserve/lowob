# When Does a Brand Need a PIM, EDI or Both?

Source: https://lowob.com/research/pim-vs-edi-retail-readiness/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-11-29
Updated: 2026-12-08
Function: Distribution

> Summary: PIM governs product data; EDI moves orders with trading partners. Which retail trigger calls for which, and three transactions that prove readiness.

<section id="answer">

**A brand needs EDI when a retail partner requires electronic orders, shipment notices and invoices, and a PIM when inconsistent product data keeps getting rejected across channels.** If both problems recur across accounts, stage both. Prove readiness with three transactions: a correct case pack, a split shipment and a return.

</section>

**IN SHORT:** Most expensive retail mistakes sit between the purchase order and the SKU record, like 20 cases arriving as 20 units. Buy for the work your retailers require, test on one location, and check the mapping fits your next partner too.

## Key facts

| | |
|---|---|
| EDI does | Moves orders, notices and invoices between partners |
| PIM does | Governs product attributes, pack sizes and descriptions |
| Common error | Cases ordered, units shipped |
| Readiness test | Case pack, split shipment, return |
| Example | GS1 US returns workflow (Macy's and Herman Kay) |

## What's the difference between a PIM and EDI?

A retailer sends over its onboarding guide. Before signing for a PIM or an EDI service, ask operations to pull an actual purchase order and the SKU record it refers to. The expensive mistakes tend to show up in the gap between those two documents.

Take a 40-SKU brand preparing for its first chain rollout. If the buyer orders 20 cases and the warehouse sees 20 individual units, everything can transmit successfully and still be wrong. A PIM can improve descriptions, pack sizes and other product attributes. EDI moves transaction documents between trading partners. Pick the investment based on the work the retailer is asking you to do.

| Commercial trigger | First investment | Acceptance test |
|---|---|---|
| One partner requires electronic orders | Partner-compatible EDI and an order mapping | A changed order reaches the right warehouse queue |
| Several channels reject inconsistent product data | Governed product data and possibly a PIM | One approved change reaches the correct channel records |
| Both problems recur across accounts | Staged PIM and EDI rollout | A new item flows from setup to accepted invoice |

Test the required messages on one shipping location. Write down where the item master lives and who handles an unknown SKU, rejected item or shipment notice. Then ask whether the mapping will work for your next intended partner. That matters more to the purchase than the size of the catalog alone.

GS1 US documents a returns notification workflow between Macy's and Herman Kay. It's an example of partner requirements extending past the purchase order. Ask the retailer how it handles returns and what it expects to receive from you.

Use three transactions to decide whether you're ready: a correct case pack, a split shipment and a return. Compare what the retailer acknowledges with what the warehouse and finance see. Put an owner and a resolution deadline on each rejection.

## Where retail onboarding goes wrong

- **Pack size mismatches** between the item master and the partner's catalog.
- **Unknown SKUs** with no owner to resolve the rejection.
- **Returns** the retailer sends electronically that your system can't receive.
- **One-partner mappings** that don't carry to the next retailer.

## What **lowob** would do

1. Pull one real purchase order and the SKU record it refers to, and compare them.
2. Name the retailer requirement driving the purchase: electronic orders, product data or both.
3. Test required messages on one shipping location.
4. Write where the item master lives and who handles unknown SKUs and rejections.
5. Run a case pack, split shipment and return, and reconcile retailer, warehouse and finance views.

## Common questions

### What is EDI in retail?

Electronic data interchange: the standard way retailers and suppliers exchange purchase orders, shipment notices and invoices.

### What is a PIM?

Product information management software that keeps product attributes consistent across channels.

### Do small brands need EDI?

When a retail partner requires it. Many chains do. Start with what the partner's guide asks for.

### Should I buy a PIM before my first retail deal?

Only if product data rejections are recurring across channels. Otherwise governed data in your current system may be enough.

## Next move

Ask your next retail partner for its onboarding guide and one sample purchase order. Map it to one of your SKUs before you choose software.

Related: [Marketplace listings for B2B](https://lowob.com/research/marketplace-listings-for-b2b/)

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)

[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [GS1 US case study, Macy's and Herman Kay](https://documents.gs1us.org/adobe/assets/deliver/urn%3Aaaid%3Aaem%3Ab8cc1c4c-e7ed-45c3-a8c8-97a07edc615f/macys-case-study.pdf)
- [Shopify B2B external integrations](https://help.shopify.com/en/manual/b2b/reports-and-automations/external-integrations)
- [GS1 EDI standards](https://www.gs1.org/standards/edi)

*Written by Chris Wells, **lowob**.*

## Changelog

- Nov 29, 2026: First published.

[Review my retail onboarding stack](https://lowob.com/the-read/)
