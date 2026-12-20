# Glean pricing in 2027: how it is charged and what to ask in a quote

Source: https://lowob.com/research/glean-pricing-2027/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Revenue

> Summary: Glean doesn't publish prices, but its docs show how it charges: a per-user seat, pooled credits and model usage. Here is what to ask for.

<section id="answer">

**Glean does not publish prices. It charges a per-user monthly seat plus either an upfront model-usage commit (Core Suite) or pooled FlexCredits (Enterprise Flex). No dollar figure for a seat, a minimum or a credit pool appears on Glean's pricing page, which says only "Get a demo". Any per-user number you see elsewhere is a third party's estimate, not Glean's price, and **lowob** doesn't print one.**

</section>

**IN SHORT:** You pay for people (seats) and for AI work (credits or a model-usage commit). Glean documents how the two parts work but not what they cost. Your quote is where the numbers appear, so go in knowing what to ask.

## Key facts

| Fact | Detail |
|---|---|
| Pricing page | No plans, per-seat prices or minimums; route is "Get a demo" ([Glean](https://www.glean.com/pricing)) |
| Core Suite model | "Licensed on a per-user, per-month basis" ([Glean docs](https://docs.glean.com/glean-core-suite-pricing)) |
| Core Suite includes | Enterprise Graph, Connectors, Glean Protect, Search, Library, Agent Building, Search API ([Glean docs](https://docs.glean.com/glean-core-suite-pricing)) |
| Model usage | "Upfront commit for Model Hub Usage" at provider API rates; Canvas, Deep Research, Meeting Notes, Voice and Chat API need it ([Glean docs](https://docs.glean.com/glean-core-suite-pricing)) |
| Flexible Model Management | Fee is a percentage of LLM usage; the percentage is not stated ([Glean docs](https://docs.glean.com/glean-core-suite-pricing)) |
| Enterprise Flex | Per-user per-month seat license plus pooled FlexCredits; extra payment only above the allowance ([Glean docs](https://docs.glean.com/glean-enterprise-flex-pricing)) |
| Seat allowance | Basic and Standard Assistant queries up to 100 per user per week; unlimited search and agent creation ([Glean docs](https://docs.glean.com/glean-enterprise-flex-pricing)) |
| Discounts | Own LLM keys or self-hosting get discounted seats or credits ([Glean docs](https://docs.glean.com/glean-enterprise-flex-pricing)) |
| Not published | Dollar price per seat, seat minimum, base credit pool size, free trial ([Glean](https://www.glean.com/pricing)) |

Both docs pages were read from stored copies retrieved December 19, 2026.

## Does Glean publish its pricing?

No. The pricing page offers a demo and nothing else: no plans, per-seat prices, minimums or free trial. Glean's documentation does explain the model. Third-party sites quote ranges from buyer data, and **lowob** doesn't repeat those as Glean's prices.

## How does the seat fee work?

Per user, per month. Core Suite is "licensed on a per-user, per-month basis". Enterprise Flex also has a seat license. What the seat costs isn't published. Protect+ and Premium Support are licensed annually, site-wide, rather than per seat. Legacy Glean Enterprise customers follow different terms.

## What are FlexCredits and what uses them?

FlexCredits are a pooled allowance that AI actions draw down. Enterprise Flex agreements always include a base pool, per Glean's docs, and you pay extra only above it. The size of the pool isn't published. Actions that use credits include Premium model queries, voice, code writer, slides, meeting notes, agent runs, learned memories and Client API queries.

## What is Model Hub usage?

On Core Suite, it is what the AI models cost to run. You make an upfront commit for it, priced at the provider's API rates. Features such as Canvas, Deep Research, Meeting Notes, Voice and the Chat API need that commit. Flexible Model Management is a fee set as a percentage of total LLM usage, and Glean's page doesn't state the percentage.

## What is included in the seat?

On Core Suite: the Enterprise Graph, connectors, Glean Protect, Search, Library, Agent Building and the Search API. On Enterprise Flex: unlimited search and agent creation, and Basic or Standard Assistant queries up to 100 per user per week.

## What does an agent run or a Premium query cost in credits?

The docs give median credit figures, not dollars.


| Action | Typical credits (median) |
|---|---|
| Basic or Standard query | About 7 |
| Premium query | About 35 |
| Slide | About 45 |
| Agent run | About 7 (90th percentile about 114) |
| Voice | About 3 |

Source: [Glean docs](https://docs.glean.com/glean-enterprise-flex-pricing). The agent run gap matters. The median run uses about 7 credits, but a run at the 90th percentile uses about 114, so heavy agents can use far more than the median.

A quick calculation: a user who runs 10 Premium queries and 20 agent runs in a month would use about 350 plus 140, or 490 credits at medians. Ask for the credit price at quote time to turn that into dollars. That is **lowob**'s illustration, not a Glean example.

## How does Glean compare with vendors that publish prices?

| Disclosure | Glean | Claude Enterprise |
|---|---|---|
| Price per seat | Not published | $20 a month, billed annually ([Claude pricing](https://claude.com/pricing)) |
| Seat minimum | Not published | 20 ([Claude pricing](https://claude.com/pricing)) |
| Credit pool size | Not published | No included token allowance ([Anthropic help](https://support.claude.com/en/articles/9797531-what-is-the-enterprise-plan)) |
| Usage pass-through | Model Hub commit; FlexCredits | Standard API rates |

The two products aren't the same kind of thing. The table shows only what each vendor tells you before you talk to sales. See **lowob**'s [Claude Enterprise pricing](https://lowob.com/research/claude-enterprise-pricing-2027/) piece for the published numbers.

## What to ask for in a quote

1. The price per seat, and the minimum number of seats.
2. The size of the base FlexCredits pool, and the price of credits above it.
3. The percentage fee for Flexible Model Management, if you use it.
4. Whether your own LLM keys or self-hosting earn a discount.
5. What the annual site-wide fees (Protect+, Premium Support) add.
6. How legacy terms apply if you are an existing customer.

## When to consider an alternative

If you can't get a number before a demo, or the credit math is hard to forecast, compare options. **lowob**'s [Glean alternatives](https://lowob.com/synapse/compare/glean-alternatives/) page is the place to start.

## What we'd do

Request the quote with the list above, and ask for the answers in writing. Estimate your credits per user from the medians. Compare the total with one vendor that publishes prices. Re-check in February 2027.

## Common questions

### How much does Glean cost per user?

Not published. Glean's pricing page offers a demo and no figure.

### Is there a free trial?

Not confirmed on the pricing page.

### Minimum seats?

Not published.

### Are LLM costs included?

On Core Suite, model usage needs an upfront commit billed at provider API rates. On Enterprise Flex, a base pool of FlexCredits is included and you pay only above it.

### Glean vs Rovo?

**lowob** hasn't compared them on price, since neither a Glean figure nor a read of Rovo's pricing is available to **lowob**.

## Sources

- [Glean pricing](https://www.glean.com/pricing)
- [Glean Core Suite pricing docs](https://docs.glean.com/glean-core-suite-pricing)
- [Glean Enterprise Flex pricing docs](https://docs.glean.com/glean-enterprise-flex-pricing)
- [Claude pricing](https://claude.com/pricing)
- [Anthropic Enterprise plan help](https://support.claude.com/en/articles/9797531-what-is-the-enterprise-plan)

*Checked December 20, 2026. By the **lowob** SYNAPSE desk.*

## Changelog

- December 20, 2026: First published.

## Related research

- [Glean Review (2027)](https://lowob.com/synapse/tools/glean/)
- [Glean Alternatives (2027): 6 Enterprise Search Tools Compared on Price and Fit](https://lowob.com/synapse/compare/glean-alternatives/)
- [Enterprise Search for AI Agents: Glean and Alternatives Compared](https://lowob.com/research/enterprise-search-for-ai-agents/)
- [The Best Enterprise Search and Company Brain Products for 2027](https://lowob.com/synapse/stack/enterprise-search-and-brain-products/)
- [Claude Enterprise Review (2027)](https://lowob.com/synapse/tools/claude-enterprise/)
- [The 5 Enterprise Context Platforms, Ranked for Regulated Firms](https://lowob.com/research/the-5-enterprise-context-platforms-ranked-for-regulated-firms/)
- [AI Pricing in 2027: The Seat Survives, the Meter Takes Over](https://lowob.com/research/ai-pricing-2027/)
