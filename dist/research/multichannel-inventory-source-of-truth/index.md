# Who Owns the Last Unit Across Shopify, the Warehouse and a Marketplace?

Source: https://lowob.com/research/multichannel-inventory-source-of-truth/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-29
Updated: 2026-12-23
Function: Distribution

> Summary: Prevent overselling by giving one system authority over sellable stock. Stock events, owners, pools vs shared counts, bundles and the tests to run.

**Give one system the authority to promise stock and make every channel follow it.** Sellable stock is physical units minus reservations minus a buffer, for example 10 minus 3 minus 2 leaves 5. Then decide whether to split it into channel pools or share it, and test what happens when two people buy the last unit.

**IN SHORT:** Overselling usually comes from stale updates, replayed cancellations or bundles that each channel calculates differently. To get on top of it, name the owner of each stock event, time how fast changes reach each channel and set a threshold for pausing sales.

## Key facts

|  |  |
| --- | --- |
| Sellable formula | Physical minus reserved minus buffer |
| Example | 10 units, 3 reserved, 2 buffer: 5 to sell |
| Options | Channel pools or a shared count |
| Bundles | One calculation reaching every channel |
| Tests | Two checkouts for the last unit, a cancellation, a bundle |

## How do you stop overselling across channels?

Say there's one unit left and two people check out a few seconds apart. Who gets it? If the warehouse, storefront and marketplace have different answers, there's no point arguing over which dashboard looks more current, because one system needs the authority to make a promise.

If ten units are physically sellable, three are reserved and two are held back as a buffer, there are five to offer. You can divide those five into channel pools or share them. The catch with pools is that a unit can be left sitting on the wrong channel, while a shared number only works as well as the reservation updates do. Before you choose, decide how much cancellation risk your team can actually absorb.

| Stock event | Candidate record owner | Failure to rehearse |
| --- | --- | --- |
| Goods received or damaged | Warehouse system | Damaged unit is counted as sellable |
| Order accepted or canceled | Order management | Replayed cancellation releases two units |
| Sellable availability | Inventory service or ERP | Stale update overwrites a new reservation |
| Channel stock display | Storefront or marketplace | Connector stops and channel keeps selling |

Shopify's routing rules help you pick a fulfillment location. Separately from that, decide where bundle availability gets calculated and who can pause sales when a feed goes stale. If selling one part means three bundles can no longer be made, every channel should show that.

[Shopify's Brownie case](https://www.shopify.com/case-studies/brownie) describes a retailer with around 100 stores, about 10 of which sell their stock online and either ship it to the customer or hold it for collection. An order can be filled from a store, from the central warehouse or split between them. A setup like that is worth thinking through, since each location that can fulfill an order has to know what's been promised to somebody else.

Run two checkouts for the last unit, a canceled order and a bundle with a missing component, and time how long the changes take to show up on each channel. Give the person watching the queue a clear threshold for pausing sales.

## Where multichannel inventory goes wrong

- **Damaged stock counted as sellable** because the warehouse update never reached the store.
- **Replayed cancellations** that release the same unit twice.
- **A stalled connector** while a marketplace keeps selling.
- **Bundles** that each channel calculates differently from component stock.

## What lowob would do

1. Name which system owns each stock event: receipt, damage, order, cancellation, availability.
2. Choose pools or a shared count based on how much cancellation risk you can absorb.
3. Calculate bundle availability in one place and send it to every channel.
4. Run two checkouts for the last unit, a canceled order and a bundle with a missing part.
5. Time how long each channel takes to update, and set a stale-feed threshold for pausing sales.

## Common questions

### Why do I keep overselling on Amazon and Shopify?

It's usually because your channels update stock at different speeds or one connector stalls. Having one source of sellable stock and a pause rule helps.

### Should each channel get its own stock?

Separate pools stop two channels from selling the same unit, but they can strand units on the wrong channel, while shared counts need fast, reliable updates.

### How big should a safety buffer be?

Make it big enough to cover the time your slowest channel takes to update, given how fast you sell.

As an example, say a product sells six units an hour across all your channels and the slowest one takes 20 minutes to update. About two units can sell before that channel catches up, so a buffer of two covers an average hour. If a sale day doubles your pace, the same delay needs four. A buffer costs you something too, because those units aren't for sale, so on slow sellers it can make more sense to fix the update delay or accept the odd cancellation. Set it per product and not one number for the whole store.

### Who should be able to pause sales?

A named person watching sync queues, with a clear threshold for doing it.

## Next move

Time how long a stock change in your warehouse system takes to appear on every channel, since that delay sets your buffer.

Related: [Building the commercial system at every size](https://lowob.com/research/building-the-commercial-system-at-every-size/)

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [Shopify case study, Brownie](https://www.shopify.com/case-studies/brownie)
- [Shopify order routing](https://help.shopify.com/en/manual/fulfillment/setup/order-routing)

*Written by **lowob** RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Who Owns the Last Unit Across Shopify, the Warehouse and a Marketplace?. **lowob**. Published November 29, 2026, updated December 23, 2026. [https://lowob.com/research/multichannel-inventory-source-of-truth/](https://lowob.com/research/multichannel-inventory-source-of-truth/)

BibTeX

```
@online{lowob2026multichannelinventorysou,
  author  = {{lowob RESEARCH}},
  title   = {Who Owns the Last Unit Across Shopify, the Warehouse and a Marketplace?},
  organization = {lowob},
  date    = {2026-11-29},
  urldate = {2026-11-29},
  url     = {https://lowob.com/research/multichannel-inventory-source-of-truth/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected the detail on Brownie's stores and added a worked example for sizing a buffer.
- Nov 29, 2026: First published.

[Map my inventory ownership](https://lowob.com/the-read/)
