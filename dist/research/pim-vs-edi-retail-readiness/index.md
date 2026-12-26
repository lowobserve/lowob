# When Does a Brand Need a PIM, EDI or Both?

Source: https://lowob.com/research/pim-vs-edi-retail-readiness/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-29
Updated: 2026-12-23
Function: Distribution

> Summary: PIM governs product data; EDI moves orders with trading partners. Which retail trigger calls for which, and three transactions that prove readiness.

**A brand needs EDI when a retail partner requires electronic orders, shipment notices and invoices, and a PIM when inconsistent product data keeps getting rejected across channels.** If both problems recur across accounts, stage both. Prove readiness with three transactions: a correct case pack, a split shipment and a return.

**IN SHORT:** Expensive retail mistakes often sit between the purchase order and the SKU record, like 20 cases arriving as 20 units. So buy for the work your retailers require, test on one location, and check that the mapping fits your next partner too.

## Key facts

|  |  |
| --- | --- |
| EDI does | Moves orders, notices and invoices between partners |
| PIM does | Governs product attributes, pack sizes and descriptions |
| Common error | Cases ordered, units shipped |
| Readiness test | Case pack, split shipment, return |
| Example | GS1 US returns workflow (Macy's and a major manufacturer) |

## What's the difference between a PIM and EDI?

A PIM governs product data such as attributes, pack sizes and descriptions, while EDI moves orders, shipment notices and invoices between trading partners. When a retailer sends over its onboarding guide, ask operations to pull an actual purchase order and the SKU record it refers to before you sign for either one, because the expensive mistakes tend to show up in the gap between those two documents.

Picture a 40-SKU brand preparing for its first chain rollout. If the buyer orders 20 cases and the warehouse sees 20 individual units, everything can transmit successfully and still be wrong. EDI would carry that order perfectly, and it takes a correct pack size in the product record to catch it. So pick the investment based on the work the retailer is asking you to do.

| Commercial trigger | First investment | Acceptance test |
| --- | --- | --- |
| One partner requires electronic orders | Partner-compatible EDI and an order mapping | A changed order reaches the right warehouse queue |
| Several channels reject inconsistent product data | Governed product data and possibly a PIM | One approved change reaches the correct channel records |
| Both problems recur across accounts | Staged PIM and EDI rollout | A new item flows from setup to accepted invoice |

Test the required messages on one shipping location, and write down where the item master lives and who handles an unknown SKU, rejected item or shipment notice. Then ask whether the mapping will work for your next intended partner, which matters more to the purchase than the size of the catalog alone.

Partner requirements can extend past the purchase order. A [GS1 US case study](https://documents.gs1us.org/adobe/assets/deliver/urn%3Aaaid%3Aaem%3Ab8cc1c4c-e7ed-45c3-a8c8-97a07edc615f/macys-case-study.pdf) covers returns between Macy's and a major non-apparel manufacturer it doesn't name. Macy's sends a return notice over EDI before the goods arrive, and the manufacturer confirms it electronically. Processing a pallet took 1 hour that way, against 4 hours with only a basic return authorization. The document carries a 2017 copyright and describes one large supplier, so use it to see what's possible and not as a forecast. Ask your retailer how it handles returns and what it expects to receive from you.

To decide whether you're ready, use three transactions: a correct case pack, a split shipment and a return. Compare what the retailer acknowledges with what the warehouse and finance see, and put an owner and a resolution deadline on each rejection.

If you can only pay for one this year, let the rejections decide. Take the last 20 orders or listings that went wrong and mark each one as a data problem (wrong pack size, missing attribute, unknown SKU) or a document problem (order not received, late shipment notice, invoice refused). If a retailer has made EDI a condition of the account, that settles it, since you can't trade without it. Otherwise, buy for whichever pile is bigger. If most are data problems and they all trace back to a handful of SKUs, fix those records first, because you may not need new software at all.

## Where retail onboarding goes wrong

- **Pack size mismatches** between the item master and the partner's catalog.
- **Unknown SKUs** with no owner to resolve the rejection.
- **Returns** the retailer sends electronically that your system can't receive.
- **One-partner mappings** that don't carry to the next retailer.

## What lowob would do

1. Pull one real purchase order and the SKU record it refers to, and compare them.
2. Name the retailer requirement driving the purchase: electronic orders, product data or both.
3. Test required messages on one shipping location.
4. Write where the item master lives and who handles unknown SKUs and rejections.
5. Run a case pack, split shipment and return, and reconcile retailer, warehouse and finance views.

## Common questions

### What is EDI in retail?

EDI is electronic data interchange, the standard way retailers and suppliers exchange purchase orders, shipment notices and invoices.

### What is a PIM?

A PIM is product information management software that keeps product attributes consistent across channels.

### Do small brands need EDI?

Only when a retail partner requires it, and many chains do. Start with what the partner's guide asks for.

### Should I buy a PIM before my first retail deal?

Only if product data rejections are recurring across channels. Otherwise governed data in your current system may be enough.

## Next move

Ask your next retail partner for its onboarding guide and one sample purchase order, and map it to one of your SKUs before you choose software.

Related: [Marketplace listings for B2B](https://lowob.com/research/marketplace-listings-for-b2b/)

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [GS1 US case study, Macy's and a major manufacturer](https://documents.gs1us.org/adobe/assets/deliver/urn%3Aaaid%3Aaem%3Ab8cc1c4c-e7ed-45c3-a8c8-97a07edc615f/macys-case-study.pdf), 2017 copyright
- [Shopify B2B external integrations](https://help.shopify.com/en/manual/b2b/reports-and-automations/external-integrations)
- [GS1 EDI standards](https://www.gs1.org/standards/edi)

*Written by **lowob** RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). When Does a Brand Need a PIM, EDI or Both?. **lowob**. Published November 29, 2026, updated December 23, 2026. [https://lowob.com/research/pim-vs-edi-retail-readiness/](https://lowob.com/research/pim-vs-edi-retail-readiness/)

BibTeX

```
@online{lowob2026pimvsediretailreadiness,
  author  = {{lowob RESEARCH}},
  title   = {When Does a Brand Need a PIM, EDI or Both?},
  organization = {lowob},
  date    = {2026-11-29},
  urldate = {2026-12-08},
  url     = {https://lowob.com/research/pim-vs-edi-retail-readiness/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected the GS1 US example: the case study covers Macy's and an unnamed manufacturer. Herman Kay isn't in it.
- Nov 29, 2026: First published.

[Review my retail onboarding stack](https://lowob.com/the-read/)
