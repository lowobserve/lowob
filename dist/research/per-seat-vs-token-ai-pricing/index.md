# Per-seat vs token-based AI pricing: which costs less at your size

Source: https://lowob.com/research/per-seat-vs-token-ai-pricing/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-23
Function: Revenue

> Summary: Seat or token pricing for AI? A dated break-even formula, vendor prices and a decision rule for teams of 25, 250 and 1,000 people.

**Per-seat AI pricing costs less when most of your team uses the tool every week; token pricing costs less when a few people do most of the work. At $20 a seat, the break-even is about 5 million Claude Sonnet 5.6 tokens per user per month, on a 3-to-1 input-to-output mix. If your typical user stays below that, tokens win. If most users exceed it, seats win.**

**IN SHORT:** A seat is a flat monthly fee per person, while a token is the small unit an AI model is billed in, and token pricing charges you for what you use. Divide the seat price by the blended price per million tokens and you get the break-even, which is the monthly usage where the two cost the same. Many vendors now charge for both, so check how much usage the seat includes before you compare.

## Key facts

| Fact | Detail |
| --- | --- |
| Claude Team Standard seat | $20 a month billed annually, $25 monthly ([Claude](https://claude.com/pricing)) |
| Claude Team Premium seat | $100 a month billed annually, $125 monthly ([Claude](https://claude.com/pricing)) |
| Claude Enterprise | $20 per seat per month annual, 20-seat minimum, plus usage at API rates ([Claude](https://claude.com/pricing)) |
| Claude API, per million tokens in and out | Fable 5.2 $8 and $40; Opus 5.6 $4 and $20; Sonnet 5.6 $2 and $10; Haiku 5.5 $0.10 and $0.50 for prompts up to 100K tokens, then $0.50 and $2.50. Opus 5.5 and Sonnet 5.5 cost the same as the 5.6 versions ([Claude](https://claude.com/pricing)) |
| OpenAI API, per million tokens in and out | gpt-6.3-astra $8 and $40; gpt-6.2-sol $2 and $10; gpt-6.1-terra $1 and $5; gpt-6-luna $0.10 and $0.50; higher above 272,000 input tokens ([OpenAI](https://developers.openai.com/api/docs/pricing)) |
| GitHub Copilot | Pro $10 a month with $15 of credits; Pro+ $39 with $70; Max $100 with $200; 1 AI credit = $0.01 ([GitHub](https://github.com/features/copilot/plans)) |
| Intercom Fin | $0.99 per outcome on all plans; seats Essential $19 for new customers ($29 list), Advanced $85, Expert $132, annual ([Intercom](https://www.intercom.com/pricing)) |
| Zendesk | $1.50 committed or $2.00 pay-as-you-go per automated resolution; seats Support Team $19 or $25, Suite Team $55 or $69, Suite Professional $115 or $149 ([Zendesk](https://www.zendesk.com/pricing/)) |
| Microsoft 365 Copilot Business | $18 a user a month promo, then $21; first year only, for purchases through December 31, 2026 ([Microsoft](https://www.microsoft.com/en-us/microsoft-365/copilot/business)) |
| Microsoft advanced features | Billed based on usage through Copilot Credits ([Microsoft](https://www.microsoft.com/en-us/microsoft-365/copilot/business)) |
| Vendor mix | About 35% bundled AI into seat prices; about 65% layered a meter; none fully usage or outcome-based, as of October 2025 ([Bain](https://www.bain.com/insights/per-seat-software-pricing-isnt-dead-but-new-models-are-gaining-steam/)) |

Microsoft 365 Copilot for enterprises is $30 a user a month, paid yearly, on top of a Microsoft 365 license. See [Microsoft Copilot pricing](https://lowob.com/research/microsoft-copilot-pricing-2026/).

## What is the difference between per-seat and token-based AI pricing?

With per-seat pricing you pay a flat fee for each named person, whatever they do, while token pricing charges for the volume of text the model reads and writes. Seats give you a predictable bill. With tokens the bill tracks use, and it can move a lot from one month to the next.

If you want the definitions, see [seat-based pricing](https://lowob.com/research/what-is-seat-based-pricing-for-ai/) and [usage-based pricing](https://lowob.com/research/what-is-usage-based-pricing-for-ai/). **lowob** won't repeat them here.

## What do the main AI vendors charge per seat and per token in December 2026?

Seats run from $10 to $149 a month, and token prices differ by a factor of 80 between the cheapest and the dearest model in the Key facts table. Below is a short form of that table, with the units that matter.

| Vendor | Seat price | Usage price |
| --- | --- | --- |
| Claude Team | $20 or $100 (annual), 2 to 150 seats | Included up to a limit, then API rates if you turn on usage credits |
| Claude Enterprise | $20, 20-seat minimum | Plus usage at API rates |
| GitHub Copilot | $10, $39 or $100 | Credits at $0.01 each, $15 to $200 included |
| Intercom Fin | $19 for new customers ($29 list), $85 or $132 (annual) | $0.99 per outcome |
| Zendesk | $19 to $149 | $1.50 to $2.00 per resolution |
| Microsoft 365 Copilot Business | $18 promo, then $21 | Advanced features through Copilot Credits |

## How do you work out the break-even point?

Break-even tokens per user per month = seat price ÷ blended dollars per million tokens. This assumes the seat covers that usage, though seats have limits, and an Enterprise seat includes no tokens. The blend is **lowob**'s assumption of three input tokens for every output token, so blended price = (3 × input price + output price) ÷ 4. If you change the ratio, the answer changes.

| Model | Blended price per million tokens | Tokens a $20 seat buys | Tokens a $100 seat buys |
| --- | --- | --- | --- |
| Haiku 5.5 | $0.20 | 100 million | 500 million |
| Sonnet 5.6 | $4.00 | 5 million | 25 million |
| Opus 5.6 | $8.00 | 2.5 million | 12.5 million |
| Fable 5.2 | $16.00 | 1.25 million | 6.25 million |

Between the cheapest and dearest model in that table the break-even moves by a factor of 80, so the model you pick matters as much as the seat price. The Fable row is arithmetic only on Claude Team, because a $20 Standard seat doesn't include Fable and [bills it at API rates](https://lowob.com/research/chatgpt-business-vs-claude-team/) from the first message.

## Which costs less for 25, 250 and 1,000 people?

It depends more on how your people use it than on how many there are. The grid below is at the Sonnet 5.6 blended price of $4 per million tokens, compared with $20 seats. The profiles are **lowob**'s illustration, where light is 0.5 million tokens per user per month, typical is 3 million and heavy is 15 million, and concentrated means 10% of users are heavy and the rest light.

| Profile | Per user per month | 25 people | 250 people | 1,000 people |
| --- | --- | --- | --- | --- |
| Seats at $20 | $20 | $500 | $5,000 | $20,000 |
| Tokens, light | $2 | $50 | $500 | $2,000 |
| Tokens, typical | $12 | $300 | $3,000 | $12,000 |
| Tokens, heavy | $60 | $1,500 | $15,000 | $60,000 |
| Tokens, concentrated (10% heavy) | $7.80 | $195 | $1,950 | $7,800 |

In this grid the cost scales in a straight line with headcount, so your usage profile decides which option wins and team size only changes the dollars. It assumes everyone is on one model, and real teams mix models. It also ignores the extras that come with seats.

Headcount does matter for which seats you can buy. Claude Team stops at 150 seats, so it fits the 25-person column, but at 250 or 1,000 people you'd be on [Claude Enterprise](https://lowob.com/research/claude-enterprise-pricing-2027/), where the $20 covers no usage and every token is billed on top. At the typical profile that's $32 a person, or $8,000 a month for 250 people and $32,000 for 1,000, against $3,000 and $12,000 for tokens alone. So the break-even only helps with a seat that has usage in it, and on Enterprise you're paying the $20 for the product and the controls around it.

## What do seats include that tokens do not?

Mostly what you get is the product around the model, meaning an interface, admin controls and billing you don't have to build. Token pricing gives you the model and leaves the rest to you or another vendor. That's **lowob**'s reading and not a published feature list, so price out the build before you pick tokens.

## What happens to cost when seats sit idle?

You pay for every seat whether anyone uses it or not. At $20 a seat, each 10% of a 1,000-person team sitting idle costs $24,000 a year (100 seats × $20 × 12). Token pricing has no idle cost, which is its main advantage.

## When does a hybrid (seat plus usage) win?

A hybrid wins when you want everyone to have access and the admin controls, but only some of them use it heavily. It isn't always the cheapest. Claude Enterprise is a $20 seat with usage at API rates on top, so at the concentrated profile in the grid it comes to $27.80 a person, against $7.80 for tokens alone. Microsoft does something similar with Copilot Credits for advanced features. If the seat includes some usage, the light users stay inside it and the meter only runs for the heavy ones, which is the better version of the deal. Bain found that about 65% of the vendors it sampled had layered a meter on seats, though that sample is from October 2025. See [hybrid pricing](https://lowob.com/research/what-is-hybrid-pricing-for-ai/).

## A decision rule you can use before renewal

This is **lowob**'s rule of thumb and not a published standard:

- **Choose seats** if more than about 60% of your users would exceed the monthly break-even in a normal month and you need a predictable bill.
- **Choose tokens or API** if usage is concentrated in fewer than 20% of people.
- **Choose a hybrid** in between, as long as the seat includes some usage or you need the controls that come with it.

The arithmetic alone would put the line for seats lower than 60%. With the grid's light and heavy profiles, a $20 seat and tokens cost the same when about 31% of people are heavy users ($2 plus 31% of the $58 gap is about $20). The rule asks for more than that because a $20 seat has usage limits, and a heavy user who runs past them needs a $100 seat or paid credits.

Check the numbers against your own logs before you rely on them. If you want help, try the [AI pricing calculator](https://lowob.com/research/ai-pricing-calculator/) and the [groundcontrol prices](https://lowob.com/research/ground-control/prices/).

## What lowob would do

1. Pull 90 days of usage per user from your current tool, if you have it.
2. Convert it to tokens or credits, and find how many users are above and below your break-even.
3. Price the seat option, the token option and the hybrid for your headcount using the grid.
4. Add an idle-seat line to the seat option: 10% idle, then 30% idle.
5. Put a spending cap in the contract. See [the cap clause guide](https://lowob.com/research/ai-usage-cap-contract-clause/).

Want a seat-vs-usage cost check on your own renewals? Book a **lowob** READ at [lowob.com/contact/?offer=read](https://lowob.com/contact/?offer=read).

## Common questions

### Is per-seat or token pricing cheaper?

Seats are cheaper if most users use the tool a lot, and tokens are cheaper if a few people do most of the work. To find your break-even, divide the seat price by the blended token price.

### How many tokens is a $20 seat worth?

About 5 million Sonnet 5.6 tokens, 2.5 million Opus 5.6, 1.25 million Fable 5.2 or 100 million Haiku 5.5, on a 3-to-1 input-to-output mix.

### Why do Claude Enterprise and Copilot charge a seat and usage?

Claude Enterprise lists a $20 seat plus usage at API rates, and Microsoft says advanced Copilot features are billed on usage. **lowob**'s reading is that you're paying the seat for access and the meter for heavy compute.

### Can I switch from seats to usage mid-contract?

**lowob**'s sources don't answer this one. It depends on your contract, so ask your vendor and check the terms with counsel.

### How do I stop token bills spiking?

Set a spend limit. Anthropic's rate-limit docs describe monthly spend limits by tier, and you can set your own below the tier cap. See [the cap clause guide](https://lowob.com/research/ai-usage-cap-contract-clause/) and [budget predictability](https://lowob.com/research/seat-vs-consumption-pricing-budget-predictability/).

## Next move

Pull last month's usage for the one AI tool that costs you the most, work out its break-even with the table above, and bring that number to a call.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=p5-per-seat-vs-token-ai-pricing) Starts with a free one-hour consultation. [Or book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-per-seat-vs-token-ai-pricing)

## Sources

- [Claude pricing](https://claude.com/pricing)
- [Claude API rate limits and spend limits](https://platform.claude.com/docs/en/api/rate-limits)
- [OpenAI API pricing](https://developers.openai.com/api/docs/pricing)
- [GitHub Copilot plans](https://github.com/features/copilot/plans)
- [Intercom pricing](https://www.intercom.com/pricing)
- [Zendesk pricing](https://www.zendesk.com/pricing/)
- [Microsoft 365 Copilot Business](https://www.microsoft.com/en-us/microsoft-365/copilot/business)
- [Bain: per-seat software pricing isn't dead](https://www.bain.com/insights/per-seat-software-pricing-isnt-dead-but-new-models-are-gaining-steam/)
- Related on **lowob**: [Seats, usage or outcomes](https://lowob.com/research/seats-usage-or-outcomes/)

Checked December 20, 2026. Claude and Intercom prices were checked again on December 23, 2026. By **lowob** RESEARCH.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Per-seat vs token-based AI pricing: which costs less at your size. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/per-seat-vs-token-ai-pricing/](https://lowob.com/research/per-seat-vs-token-ai-pricing/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added what changes above 150 people, where Claude Team stops and an Enterprise seat includes no usage, and corrected when a hybrid makes sense.
- December 23, 2026: Moved the Claude figures to the current Opus 5.6 and Sonnet 5.6, which cost the same as 5.5, added Haiku's long-prompt price and corrected Intercom's Essential seat price.
- Dec 21, 2026: Corrected the name of groundcontrol.
- December 20, 2026: First published.
