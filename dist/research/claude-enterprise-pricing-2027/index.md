# What 20 Claude Enterprise seats really cost in 2027

Source: https://lowob.com/research/claude-enterprise-pricing-2027/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Revenue

> Summary: Claude Enterprise is $20 a seat a month, billed annually, with a 20-seat minimum and usage billed at API rates. See what it adds up to.

**Claude Enterprise costs $20 per seat per month billed annually, with a 20-seat minimum, and all usage is billed on top at standard API rates. That makes the seat floor $4,800 a year for 20 seats before anyone sends a message. The seat fee buys access and admin controls, not tokens, so your real bill is the floor plus whatever your team uses.**

**IN SHORT:** You pay a small fixed fee per person, then pay for what they use at the same per-token rates developers pay. There is no token allowance in the seat. Budget for both parts.

## Key facts

| Fact                                         | Detail                                                                                                                                                                                                                                                           |
|----------------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Enterprise seat                              | $20 per seat per month plus tax, billed annually ([Claude pricing](https://claude.com/pricing))                                                                                                                                                                 |
| Minimum seats                                | 20 on the pricing page; the help article says 20 for self-serve and 50 for sales-assisted ([Anthropic help](https://support.claude.com/en/articles/9797531-what-is-the-enterprise-plan))                                                                         |
| Usage                                        | Billed separately at standard API rates; no included token allowance; covers Claude, Claude Code and Cowork ([Anthropic help](https://support.claude.com/en/articles/9797531-what-is-the-enterprise-plan))                                                       |
| Spend controls                               | Admin limits at organization and user levels ([Anthropic help](https://support.claude.com/en/articles/9797531-what-is-the-enterprise-plan))                                                                                                                      |
| Enterprise extras                            | Audit logs, SCIM, custom data retention, Compliance API, Analytics API, customer-managed keys, US-only inference ([Anthropic help](https://support.claude.com/en/articles/9797531-what-is-the-enterprise-plan))                                                  |
| HIPAA                                        | HIPAA-ready configuration with a BAA for eligible organizations ([Anthropic help](https://support.claude.com/en/articles/9797531-what-is-the-enterprise-plan))                                                                                                   |
| Sales-assisted extras                        | AWS Marketplace availability and committed-spend incentives ([Claude pricing](https://claude.com/pricing))                                                                                                                                                       |
| Team plan                                    | 2 to 150 seats; Standard $20 annual or $25 monthly; Premium $100 or $125; pooled API credits up to $500 a month ([Claude pricing](https://claude.com/pricing))                                                                                              |
| API rates per million tokens, input / output | Opus 5.5 $4 / $20; Sonnet 5.5 $2 / $10; Haiku 5.5 $0.10 / $0.50 up to 100K-token prompts, $0.50 / $2.50 above; Fable 5.2 $8 / $40 ([Claude pricing](https://claude.com/pricing), [API docs](https://platform.claude.com/docs/en/about-claude/pricing)) |

The pricing page copy was read from a stored version on December 20, 2026, and the help article's 20-versus-50 split is page-reported. Check both before you sign.

## How much does Claude Enterprise cost?

$20 a seat a month, billed annually, plus tax. The pricing page says 20 seats minimum. The help article separates 20 for self-serve from 50 for sales-assisted, and **lowob** could not confirm which wording is current.

## What does the seat fee cover and not cover?

It covers access to Claude, Claude Code and Cowork, plus the admin and security features. It doesn't cover tokens: the help article says there is no included token allowance. Several third-party posts disagree on this point, and the primary page is clear.

## How is usage billed?

At standard API rates, per million tokens. Current rates by model are in the Key facts table. A rough formula: monthly tokens in and out, times the rate for the model you use.

Worked example, on a Sonnet 5.5 workload: a team sends 100 million input tokens and 20 million output tokens in a month. Input is 100 times $2, which is $200. Output is 20 times $10, which is $200. Usage is $400. **lowob** invented that workload for illustration, since actual usage varies widely. The same workload on Opus 5.5 is 100 times $4 plus 20 times $20, or $800. On Haiku 5.5 under 100K-token prompts it is $10 plus $10, or $20.

## What does 20, 50 and 100 seats cost per year before usage?

| Seats | Per month | Per year |
|-------|-----------|----------|
| 20    | $400     | $4,800  |
| 50    | $1,000   | $12,000 |
| 100   | $2,000   | $24,000 |

These are list prices before tax and before any usage.

## How does Enterprise differ from Team?

|                                     | Team                                                      | Enterprise                     |
|-------------------------------------|-----------------------------------------------------------|--------------------------------|
| Seats                               | 2 to 150                                                  | 20 minimum                     |
| Seat price                          | Standard $20 annual, $25 monthly; Premium $100 / $125 | $20 annual                    |
| Usage                               | Pooled API credits up to $500 a month                    | Billed separately at API rates |
| SCIM, audit logs, role-based access | Not included                                              | Audit logs and SCIM included   |

Team lacks SCIM, audit logs and role-based access per the pricing page. **lowob**'s rule: Team under 150 seats without SCIM or audit needs, Enterprise when you need SCIM, audit logs, customer-managed keys or more than 150 seats.

## What controls cap spend?

Admins can set limits at the organization and user levels. That's the control to switch on before you roll out to 50 people.

## Self-serve vs sales-assisted: what changes?

Sales-assisted adds AWS Marketplace availability and committed-spend incentives. Per the help article it also carries a 50-seat minimum, though **lowob** couldn't confirm that figure is current. Negotiated prices from third parties aren't used here.

## Can you buy through AWS Marketplace?

Yes, on the sales-assisted route, per the pricing page. Anthropic's pricing page lists AWS Marketplace availability as a sales-assisted feature.

## When is Enterprise worth it?

When you need audit logs, SCIM, customer-managed keys, custom retention or a BAA for HIPAA-ready use. Otherwise Team is simpler. Older Chat, Chat + Claude Code, Standard and Premium seats stay until renewal or migration, per the help article.

## What we'd do

1.  Multiply seats by $240 for the floor.
2.  Estimate tokens per user per month, then price them at the model's rate.
3.  Turn on user-level spend limits before launch.
4.  Ask the sales team about the 20 versus 50 minimum in writing.
5.  Re-check in February 2027. Third parties report that Anthropic changed Enterprise billing in 2026, and **lowob** has not confirmed it.

## Common questions

### Is there a free trial?

Not confirmed. **lowob** didn't find one on the pages **lowob** read.

### Minimum seats?

20 on the pricing page. The help article says 20 self-serve and 50 sales-assisted.

### Is usage included?

No. Usage is billed separately at standard API rates with no included token allowance.

### Does Enterprise include Claude Code?

The seat includes access to Claude Code and Cowork, with usage billed at API rates.

### Enterprise vs Team?

Team is 2 to 150 seats and lacks SCIM and audit logs. Enterprise adds them.
