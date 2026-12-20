# Per-seat vs token-based AI pricing: which costs less at your size

Source: https://lowob.com/research/per-seat-vs-token-ai-pricing/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-20
Function: Revenue

> Summary: Seat or token pricing for AI? A dated break-even formula, vendor prices and a decision rule for teams of 25, 250 and 1,000 people.

<section id="answer">

**Per-seat AI pricing costs less when most of your team uses the tool every week; token pricing costs less when a few people do most of the work. At $20 a seat, the break-even is about 5 million Claude Sonnet 5.5 tokens per user per month, on a 3-to-1 input-to-output mix. If your typical user stays below that, tokens win. If most users exceed it, seats win.**

</section>

**IN SHORT:** A seat is a flat monthly fee per person. A token is the small unit an AI model is billed in, and token pricing charges for what you use. Divide the seat price by the blended price per million tokens and you get the break-even: the monthly usage where the two cost the same. Most teams end up with a mix.

## Key facts

| Fact | Detail |
|---|---|
| Claude Team Standard seat | $20 a month billed annually, $25 monthly ([Claude](https://claude.com/pricing)) |
| Claude Team Premium seat | $100 a month billed annually, $125 monthly ([Claude](https://claude.com/pricing)) |
| Claude Enterprise | $20 per seat per month annual, 20-seat minimum, plus usage at API rates ([Claude](https://claude.com/pricing)) |
| Claude API, per million tokens in and out | Fable 5.2 $8 and $40; Opus 5.5 $4 and $20; Sonnet 5.5 $2 and $10; Haiku 5.5 $0.10 and $0.50, for prompts up to 100K tokens ([Claude](https://claude.com/pricing)) |
| OpenAI API, per million tokens in and out | gpt-6.3-astra $8 and $40; gpt-6.2-sol $2 and $10; gpt-6.1-terra $1 and $5; gpt-6-luna $0.10 and $0.50; higher above 272,000 input tokens ([OpenAI](https://developers.openai.com/api/docs/pricing)) |
| GitHub Copilot | Pro $10 a month with $15 of credits; Pro+ $39 with $70; Max $100 with $200; 1 AI credit = $0.01 ([GitHub](https://github.com/features/copilot/plans)) |
| Intercom Fin | $0.99 per outcome on all plans; seats Essential $19, Advanced $85, Expert $132, annual ([Intercom](https://www.intercom.com/pricing)) |
| Zendesk | $1.50 committed or $2.00 pay-as-you-go per automated resolution; seats Support Team $19 or $25, Suite Team $55 or $69, Suite Professional $115 or $149 ([Zendesk](https://www.zendesk.com/pricing/)) |
| Microsoft 365 Copilot Business | $18 a user a month promo, then $21; promo end date differs between Microsoft pages **lowob** read ([Microsoft](https://www.microsoft.com/en-us/microsoft-365/copilot/business)) |
| Microsoft advanced features | Billed based on usage through Copilot Credits ([Microsoft](https://www.microsoft.com/en-us/microsoft-365/copilot/business)) |
| Vendor mix | About 35% bundled AI into seat prices; about 65% layered a meter; none fully usage or outcome-based, as of October 2025 ([Bain](https://www.bain.com/insights/per-seat-software-pricing-isnt-dead-but-new-models-are-gaining-steam/)) |

Microsoft's enterprise seat price isn't published on a Microsoft page **lowob** read for this piece, so **lowob** doesn't print one.

## What is the difference between per-seat and token-based AI pricing?

Per-seat pricing charges a flat fee for each named person, whatever they do. Token pricing charges for the volume of text the model reads and writes. Seats give you a predictable bill. Tokens give you a bill that tracks use, and that can move a lot from one month to the next.

For definitions, see [seat-based pricing](https://lowob.com/research/what-is-seat-based-pricing-for-ai/) and [usage-based pricing](https://lowob.com/research/what-is-usage-based-pricing-for-ai/). **lowob** won't repeat them here.

## What do the main AI vendors charge per seat and per token in December 2026?

Seats run from $10 to $149 a month, and token prices differ by a factor of 80 between the cheapest and the dearest model. The table is the Key facts table in short form, with the units that matter.

| Vendor | Seat price | Usage price |
|---|---|---|
| Claude Team | $20 or $100 (annual) | API rates |
| Claude Enterprise | $20, 20-seat minimum | Plus usage at API rates |
| GitHub Copilot | $10, $39 or $100 | Credits at $0.01 each, $15 to $200 included |
| Intercom Fin | $19, $85 or $132 (annual) | $0.99 per outcome |
| Zendesk | $19 to $149 | $1.50 to $2.00 per resolution |
| Microsoft 365 Copilot Business | $18 promo, then $21 | Advanced features through Copilot Credits |

## How do you work out the break-even point?

Break-even tokens per user per month = seat price ÷ blended dollars per million tokens. The blend is **lowob**'s assumption: three input tokens for every output token, so blended price = (3 × input price + output price) ÷ 4. Change the ratio and the answer changes.

| Model | Blended price per million tokens | Tokens a $20 seat buys | Tokens a $100 seat buys |
|---|---|---|---|
| Haiku 5.5 | $0.20 | 100 million | 500 million |
| Sonnet 5.5 | $4.00 | 5 million | 25 million |
| Opus 5.5 | $8.00 | 2.5 million | 12.5 million |
| Fable 5.2 | $16.00 | 1.25 million | 6.25 million |

The break-even moves by a factor of 80 between the cheapest and dearest model, so the model you pick matters as much as the seat price.

## Which costs less for 25, 250 and 1,000 people?

It depends on the usage profile more than the headcount. Here is a grid at the Sonnet 5.5 blended price of $4 per million tokens, compared with $20 seats. The profiles are **lowob**'s illustration: light is 0.5 million tokens per user per month, typical is 3 million and heavy is 15 million. Concentrated means 10% of users are heavy and the rest light.

| Profile | Per user per month | 25 people | 250 people | 1,000 people |
|---|---|---|---|---|
| Seats at $20 | $20 | $500 | $5,000 | $20,000 |
| Tokens, light | $2 | $50 | $500 | $2,000 |
| Tokens, typical | $12 | $300 | $3,000 | $12,000 |
| Tokens, heavy | $60 | $1,500 | $15,000 | $60,000 |
| Tokens, concentrated (10% heavy) | $7.80 | $195 | $1,950 | $7,800 |

Cost scales in a straight line with headcount, so the size of the team changes the dollars but not which option wins. Usage profile decides that. The grid assumes everyone is on one model and ignores seats' extras. Real teams mix models.

## What do seats include that tokens do not?

Mostly the product around the model: an interface, admin controls and billing you don't have to build. Token pricing gives you the model and leaves the rest to you or another vendor. That's **lowob**'s reading, not a published feature list, so price the build before you pick tokens.

## What happens to cost when seats sit idle?

You pay for every seat, used or not. At $20 a seat, each 10% of a 1,000-person team sitting idle costs $24,000 a year (100 seats × $20 × 12). Token pricing has no idle cost, which is its main advantage. An outside comparison from Coworker uses a 1,000-seat example, but it's a secondary source written to sell a product, so **lowob** uses only its own arithmetic here.

## When does a hybrid (seat plus usage) win?

When access is broad and heavy use is narrow. Claude Enterprise works this way: a $20 seat with usage at API rates on top. Microsoft does something similar, with Copilot Credits for advanced features. A seat covers the many who use it a little. Usage covers the few who use it a lot. That's **lowob**'s view of why vendors keep landing here, and Bain's finding that about 65% of sampled vendors layered a meter on seats points the same way, though the sample is from October 2025. See [hybrid pricing](https://lowob.com/research/what-is-hybrid-pricing-for-ai/).

## A decision rule you can use before renewal

**lowob**'s rule of thumb, not a published standard:

- **Choose seats** if more than about 60% of your users would exceed the break-even every week and you need a predictable bill.
- **Choose tokens or API** if usage is concentrated in fewer than 20% of people.
- **Choose a hybrid** in between.

Check the numbers against your own logs before you rely on them. For help, try the [AI pricing calculator](https://lowob.com/research/ai-pricing-calculator/) and the [Ground Control prices](https://lowob.com/research/ground-control/prices/).

## What we'd do

1. Pull 90 days of usage per user from your current tool, if you have it.
2. Convert it to tokens or credits, and find how many users are above and below your break-even.
3. Price the seat option, the token option and the hybrid for your headcount using the grid.
4. Add an idle-seat line to the seat option: 10% idle, then 30% idle.
5. Put a spending cap in the contract. See [our cap clause guide](https://lowob.com/research/ai-usage-cap-contract-clause/).

Want a seat-vs-usage cost check on your own renewals? Book a **lowob** READ at [lowob.com/contact/?offer=read](https://lowob.com/contact/?offer=read).

## Common questions

### Is per-seat or token pricing cheaper?

Seats are cheaper if most users use the tool a lot. Tokens are cheaper if a few people do most of the work. Break-even is seat price divided by blended token price.

### How many tokens is a $20 seat worth?

About 5 million Sonnet 5.5 tokens, 2.5 million Opus 5.5, 1.25 million Fable 5.2 or 100 million Haiku 5.5, on a 3-to-1 input-to-output mix.

### Why do Claude Enterprise and Copilot charge a seat and usage?

Claude Enterprise lists a $20 seat plus usage at API rates, and Microsoft says advanced Copilot features are billed on usage. **lowob**'s reading is that the seat covers access and the meter covers heavy compute.

### Can I switch from seats to usage mid-contract?

Not answered in **lowob**'s sources. It depends on your contract, so ask your vendor and check the terms with counsel.

### How do I stop token bills spiking?

Set a spend limit. Anthropic's rate-limit docs describe monthly spend limits by tier, and you can set your own below the tier cap. See [the cap clause guide](https://lowob.com/research/ai-usage-cap-contract-clause/) and [budget predictability](https://lowob.com/research/seat-vs-consumption-pricing-budget-predictability/).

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

*Checked December 20, 2026. By the **lowob** RESEARCH.*

## Changelog

- December 20, 2026: First published.

## Related research

- [Seat-Based Pricing: How It Works and Where AI Breaks It](https://lowob.com/research/what-is-seat-based-pricing-for-ai/)
- [Usage-Based Pricing for AI: How It Works, Real Examples and Overage Rules (2027 Guide)](https://lowob.com/research/what-is-usage-based-pricing-for-ai/)
- [Seat vs Usage Pricing (and Outcomes): How to Choose for an AI Product](https://lowob.com/research/seats-usage-or-outcomes/)
- [Flat seat vs consumption pricing for AI tools: which is easier to budget?](https://lowob.com/research/seat-vs-consumption-pricing-budget-predictability/)
- [How to Write a Usage Cap Into an AI Contract: Six Clauses, With the Terms Vendors Already Publish](https://lowob.com/research/ai-usage-cap-contract-clause/)
- [AI Pricing Calculator](https://lowob.com/research/ai-pricing-calculator/)
- [What Is Hybrid Pricing for AI Products?](https://lowob.com/research/what-is-hybrid-pricing-for-ai/)
- [AI prices](https://lowob.com/research/ground-control/prices/)
