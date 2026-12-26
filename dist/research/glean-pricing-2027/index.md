# Glean pricing in 2027: how it is charged and what to ask in a quote

Source: https://lowob.com/research/glean-pricing-2027/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Revenue

> Summary: Glean doesn't publish a seat or credit price, but its docs list model rates. How the bill is built, a worked estimate and what to ask for in a quote.

**Glean does not publish a seat or credit price. It charges a per-user monthly seat plus either an upfront model-usage commit (Core Suite) or pooled FlexCredits (Enterprise Flex). No dollar figure for a seat, a minimum or a credit pool appears on Glean's pricing page, which says only "Get a demo". Any per-user number you see elsewhere is a third party's estimate, not Glean's price, and lowob doesn't print one.**

**IN SHORT:** You pay for people (seats) and for AI work (credits or a model-usage commit). Glean's docs list per-token rates for the AI models, but not the price of a seat or a credit, so you'll only see those in your quote, and it helps to go in knowing what to ask.

## Key facts

| Fact | Detail |
| --- | --- |
| Pricing page | No plans, per-seat prices or minimums; route is "Get a demo" ([Glean](https://www.glean.com/pricing)) |
| Core Suite model | "Licensed on a per-user, per-month basis" ([Glean docs](https://docs.glean.com/glean-core-suite-pricing)) |
| Core Suite includes | Enterprise Graph, Connectors, Glean Protect, Search, Library, Agent Building, Search API ([Glean docs](https://docs.glean.com/glean-core-suite-pricing)) |
| Model usage | "Upfront commit for Model Hub Usage" at provider API rates, listed per million tokens; Canvas, Deep Research, Meeting Notes, Voice and Chat API need it ([Glean docs](https://docs.glean.com/glean-core-suite-pricing)) |
| Flexible Model Management | Fee is a percentage of LLM usage; the percentage is not stated ([Glean docs](https://docs.glean.com/glean-core-suite-pricing)) |
| Enterprise Flex | Per-user per-month seat license plus pooled FlexCredits; extra payment only above the allowance ([Glean docs](https://docs.glean.com/glean-enterprise-flex-pricing)) |
| Seat allowance | Basic and Standard Assistant queries up to 100 per user per week; unlimited search and agent creation ([Glean docs](https://docs.glean.com/glean-enterprise-flex-pricing)) |
| Discounts | Own LLM keys or self-hosting get discounted seats or credits ([Glean docs](https://docs.glean.com/glean-enterprise-flex-pricing)) |
| Not published | Dollar price per seat, seat minimum, base credit pool size, free trial ([Glean](https://www.glean.com/pricing)) |

Both docs pages were read from stored copies retrieved December 19, 2026.

## Does Glean publish its pricing?

No. The pricing page offers a demo and nothing else, with no plans, per-seat prices, minimums or free trial. Glean's documentation does explain how the bill is built, though, and it lists per-token model rates. Third-party sites quote ranges from buyer data, and **lowob** doesn't repeat those as Glean's prices.

## How does the seat fee work?

It's charged per user, per month. Core Suite is "licensed on a per-user, per-month basis", and Enterprise Flex has a seat license too, but Glean doesn't publish what the seat costs. Protect+ and Premium Support work differently, since they're licensed annually and site-wide. Legacy Glean Enterprise customers follow different terms.

## What are FlexCredits and what uses them?

FlexCredits are a pooled allowance that AI actions draw down. Per Glean's docs, Enterprise Flex agreements always include a base pool and you only pay extra above it, but the size of that pool isn't published. The actions that use credits include Premium model queries, voice, code writer, slides, meeting notes, agent runs, learned memories and Client API queries.

## What is Model Hub usage?

On Core Suite, it's what the AI models cost to run. You make an upfront commit for it, priced at the provider's API rates, and you need that commit for features such as Canvas, Deep Research, Meeting Notes, Voice and the Chat API. Flexible Model Management is a fee set as a percentage of your total LLM usage, and Glean's page doesn't say what the percentage is.

### What do the models cost?

These are the dollar figures Glean does publish. Its [Core Suite docs](https://docs.glean.com/glean-core-suite-pricing), checked December 14, 2026, list rates per million tokens, including $0.50 in and $2.50 out for its own Glean Waldo, $2 and $10 for Claude Sonnet 5.5, and $5 and $25 for Claude Opus 5.

That's enough to estimate the usage half of a Core Suite bill before you talk to sales. Say your team runs 2,000 Deep Research tasks a month at 200,000 input and 20,000 output tokens each. On Sonnet 5.5 that's $800 for input and $400 for output, or $1,200 a month on top of seats. On Waldo's rates the same tokens would be $200 and $100, or $300. The token counts are **lowob**'s assumption, so ask Glean for measured averages, and ask which models each feature lets you pick, since that choice moves the bill four times over. There's more in the [Glean review](https://lowob.com/synapse/tools/glean/).

## What is included in the seat?

On Core Suite you get the Enterprise Graph, connectors, Glean Protect, Search, Library, Agent Building and the Search API. On Enterprise Flex you get unlimited search and agent creation, along with Basic or Standard Assistant queries up to 100 per user per week.

## What does an agent run or a Premium query cost in credits?

The docs give these as median credit figures and put no dollar amount on them.

| Action | Typical credits (median) |
| --- | --- |
| Basic or Standard query | About 7 |
| Premium query | About 35 |
| Slide | About 45 |
| Agent run | About 7 (90th percentile about 114) |
| Voice | About 3 |

Source: [Glean docs](https://docs.glean.com/glean-enterprise-flex-pricing). The gap on agent runs matters, because the median run uses about 7 credits while a run at the 90th percentile uses about 114, so heavy agents can use far more than the median.

For a quick calculation, say a user runs 10 Premium queries and 20 agent runs in a month. At medians that's about 350 plus 140, or 490 credits, and you'd ask for the credit price at quote time to turn it into dollars. This is **lowob**'s illustration and not a Glean example.

## How does Glean compare with vendors that publish prices?

| Disclosure | Glean | Claude Enterprise |
| --- | --- | --- |
| Price per seat | Not published | $20 a month, billed annually ([Claude pricing](https://claude.com/pricing)) |
| Seat minimum | Not published | 20 ([Claude pricing](https://claude.com/pricing)) |
| Credit pool size | Not published | No included token allowance ([Anthropic help](https://support.claude.com/en/articles/9797531-what-is-the-enterprise-plan)) |
| Usage pass-through | Model Hub commit; FlexCredits | Standard API rates |

The two products aren't the same kind of thing, and the table only shows what each vendor tells you before you talk to sales. For the published numbers, see **lowob**'s [Claude Enterprise pricing](https://lowob.com/research/claude-enterprise-pricing-2027/) piece.

## What to ask for in a quote

1. The price per seat, and the minimum number of seats.
2. The size of the upfront Model Hub commit, and what happens to any you don't use.
3. The size of the base FlexCredits pool, and the price of credits above it.
4. The percentage fee for Flexible Model Management, if you use it.
5. Whether your own LLM keys or self-hosting earn a discount.
6. What the annual site-wide fees (Protect+, Premium Support) add.
7. How legacy terms apply if you are an existing customer.

## When to consider an alternative

If you can't get a number before a demo, or the credit math is hard to forecast, it's worth comparing other options, and **lowob**'s [Glean alternatives](https://lowob.com/synapse/compare/glean-alternatives/) page is a good place to start.

## What lowob would do

Request the quote with the list above and ask for the answers in writing. Then estimate your credits per user from the medians, compare the total with one vendor that publishes its prices, and check again in February 2027.

## Common questions

### How much does Glean cost per user?

Glean doesn't publish it, and its pricing page offers a demo and no figure. The only prices in its docs are per-token model rates, which come on top of the seat.

### Is there a free trial?

Not confirmed on the pricing page.

### Minimum seats?

Not published.

### Are LLM costs included?

On Core Suite, model usage needs an upfront commit that's billed at provider API rates. On Enterprise Flex, a base pool of FlexCredits is included and you only pay above it.

### Glean vs Rovo?

A straight price comparison isn't possible, since Glean doesn't publish its side. Rovo's is public. It comes with paid Atlassian cloud plans at no extra seat price, and extra credits cost $0.01 each. **lowob**'s [Glean alternatives](https://lowob.com/synapse/compare/glean-alternatives/) page covers when each one fits.

## Next move

Count last month's agent runs and Premium-style questions for ten typical users, turn them into credits with the medians above, and take that number into the Glean demo.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-glean-pricing-2027) Starts with a free one-hour consultation.

## Sources

- [Glean pricing](https://www.glean.com/pricing)
- [Glean Core Suite pricing docs](https://docs.glean.com/glean-core-suite-pricing)
- [Glean Enterprise Flex pricing docs](https://docs.glean.com/glean-enterprise-flex-pricing)
- [Claude pricing](https://claude.com/pricing)
- [Anthropic Enterprise plan help](https://support.claude.com/en/articles/9797531-what-is-the-enterprise-plan)

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Glean pricing in 2027: how it is charged and what to ask in a quote. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/glean-pricing-2027/](https://lowob.com/research/glean-pricing-2027/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added the per-token model rates Glean publishes, with a worked estimate of the usage side of a Core Suite bill, and corrected the line saying it publishes no costs.
- December 23, 2026: Added Atlassian Rovo's published credit price to the comparison question.
- December 20, 2026: First published.
