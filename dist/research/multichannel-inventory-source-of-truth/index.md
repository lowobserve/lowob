# Who Owns the Last Unit Across Shopify, the Warehouse and a Marketplace?

Source: https://lowob.com/research/multichannel-inventory-source-of-truth/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-11-29
Updated: 2026-12-08
Function: Distribution

> Summary: Prevent overselling by giving one system authority over sellable stock. Stock events, owners, pools vs shared counts, bundles and the tests to run.

<section id="answer">

**Give one system the authority to promise stock and make every channel follow it.** Sellable stock is physical units minus reservations minus a buffer, for example 10 minus 3 minus 2 leaves 5. Then decide whether to split it into channel pools or share it, and test what happens when two people buy the last unit.

</section>

**IN SHORT:** Overselling usually comes from stale updates, replayed cancellations or bundles calculated differently per channel. Name the owner of each stock event, time how fast changes reach each channel and set a threshold for pausing sales.

## Key facts

| | |
|---|---|
| Sellable formula | Physical minus reserved minus buffer |
| Example | 10 units, 3 reserved, 2 buffer: 5 to sell |
| Options | Channel pools or a shared count |
| Bundles | One calculation reaching every channel |
| Tests | Two checkouts for the last unit, a cancellation, a bundle |

## How do you stop overselling across channels?

There's one unit left and two people check out a few seconds apart. Who gets it? If the warehouse, storefront and marketplace have different answers, there's no point arguing over which dashboard looks more current. One system needs the authority to make a promise.

If ten units are physically sellable, three are reserved and two are held back as a buffer, there are five to offer. You can divide the five into channel pools or share them. Pools can leave a unit sitting on the wrong channel. A shared number works only as well as the reservation updates. Decide how much cancellation risk the team can actually absorb before choosing.

| Stock event | Candidate record owner | Failure to rehearse |
|---|---|---|
| Goods received or damaged | Warehouse system | Damaged unit is counted as sellable |
| Order accepted or canceled | Order management | Replayed cancellation releases two units |
| Sellable availability | Inventory service or ERP | Stale update overwrites a new reservation |
| Channel stock display | Storefront or marketplace | Connector stops and channel keeps selling |

Shopify's routing rules help pick a fulfillment location. Separately, decide where bundle availability gets calculated and who can pause sales when a feed goes stale. If selling one component takes three bundles off the shelf, the same calculation should reach every channel.

Shopify's Brownie case describes an online assortment drawing from stock in around ten stores, with delivery and collection. That footprint is worth thinking through. Each location that can fulfill an order has to know what's been promised to somebody else.

Run two checkouts for the last unit, a canceled order and a bundle with a missing component. Time how long the changes take to show up on each channel. Give the person watching the queue a clear threshold for pausing sales.

## Where multichannel inventory goes wrong

- **Damaged stock counted as sellable** because the warehouse update never reached the store.
- **Replayed cancellations** that release the same unit twice.
- **A stalled connector** while a marketplace keeps selling.
- **Bundles** that each channel calculates differently from component stock.

## What **lowob** would do

1. Name which system owns each stock event: receipt, damage, order, cancellation, availability.
2. Choose pools or a shared count based on how much cancellation risk you can absorb.
3. Calculate bundle availability in one place and send it to every channel.
4. Run two checkouts for the last unit, a canceled order and a bundle with a missing part.
5. Time how long each channel takes to update, and set a stale-feed threshold for pausing sales.

## Common questions

### Why do I keep overselling on Amazon and Shopify?

Usually because channels update stock at different speeds or one connector stalls. One source of sellable stock and a pause rule help.

### Should each channel get its own stock?

Pools prevent overselling but can strand units on the wrong channel. Shared counts need fast, reliable updates.

### How big should a safety buffer be?

Big enough to cover the time your slowest channel takes to update, given your sales rate.

### Who should be able to pause sales?

A named person watching sync queues, with a clear threshold for doing it.

## Next move

Time how long a stock change in your warehouse system takes to appear on every channel. That delay sets your buffer.

Related: [Building the commercial system at every size](https://lowob.com/research/building-the-commercial-system-at-every-size/)

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)

[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [Shopify case study directory, Brownie](https://www.shopify.com/case-studies)
- [Shopify order routing](https://help.shopify.com/en/manual/fulfillment/setup/order-routing)

*Written by Chris Wells, **lowob**.*

## Changelog

- Nov 29, 2026: First published.

[Map my inventory ownership](https://lowob.com/the-read/)
