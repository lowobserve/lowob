# Salesforce vs Microsoft vs HubSpot AI credits, priced (2027)

Source: https://lowob.com/research/salesforce-vs-microsoft-vs-hubspot-credits/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-14
Updated: 2026-12-14
Function: Strategy

> Summary: One support chat and one sales-research task priced in Salesforce Flex Credits, Microsoft Copilot Credits and HubSpot Credits, with rollover and overage rules.

A Salesforce Flex Credit costs $0.005, a Microsoft Copilot Credit $0.008 in a pack ($0.01 pay as you go) and a HubSpot Credit $0.010, on each vendor's own rate sheet as of December 14, 2026. Per task, the order changes: the same support conversation costs about $0.11 to $0.14 on Microsoft, $0.40 on Salesforce and $0.50 on HubSpot. None of the three rolls unused credits over. Two ordinary jobs are priced below on all three, a support conversation and a piece of sales research, then a full month.

**IN SHORT:** Price per credit is the wrong number to compare. Burn rate (credits per step) and who gets metered matter more. Microsoft doesn't meter Microsoft 365 Copilot users on their own identity. Salesforce's $150 add-on makes employee use unmetered. HubSpot meters everything but bills its Customer Agent per resolved conversation. All three let unused credit expire.

## Key facts

| Fact | Salesforce (Flex Credits) | Microsoft (Copilot Credits) | HubSpot (HubSpot Credits) | Source and date |
|---|---|---|---|---|
| List price | $500 per 100,000 credits ($0.005 each) | $200 per pack of 25,000 a month, billed annually (about $0.008); pay as you go $0.01 | $0.010 a credit pay as you go; $10 per 1,000-credit pack | Salesforce Agentforce pricing; Microsoft Copilot Studio licensing guidance; HubSpot catalog, all accessed Dec 14, 2026 |
| Burn rate | 20 credits per Agentforce action; 30 per voice action | 2 per generative answer; 5 per agent action; 10 for tenant graph grounding | 50 per resolved Customer Agent conversation; 100 per Prospecting Agent lead; 10 per Data Agent prompt | Same pages; Microsoft Learn (updated Nov 24, 2026) |
| Included | 2.75M Flex Credits a year with Max Edition (from $550 per user a month) | No credits charged for Microsoft 365 Copilot-licensed users on their own identity (fair use applies) | 500 (Starter), 3,000 (Professional), 5,000 (Enterprise) a month on most hubs | Salesforce; Microsoft Learn; HubSpot catalog, Dec 14, 2026 |
| Rollover | None into later subscription terms | None: unused pack credits don't roll to the next month | None: credits reset monthly | Salesforce; Microsoft licensing guidance; HubSpot catalog and KB, Dec 14, 2026 |
| Past the allowance | Billed at the contracted rate, monthly in arrears, "no overage penalty" | Pay as you go at $0.01 if set up; otherwise agents blocked at 125% of prepaid capacity | Pay as you go at $0.010 in 10-credit increments; with no packs, features pause until reset | Salesforce; Microsoft Learn; HubSpot KB, Dec 14, 2026 |
| Commit option | Pre-Purchase (upfront) or Pre-Commit (no upfront, true-up at term end; Salesforce says Pre-Commit is "widely available later this year") | Pre-Purchase Plan: commit units at 5% to 20% off, one year, unused units expire | Capacity packs; can only be canceled or reduced at the end of the contract term | Salesforce; Microsoft licensing guidance; HubSpot KB, Dec 14, 2026 |

The broader explainer, [AI credits explained](https://lowob.com/research/ai-credits-explained/), already prices one resolved support conversation seven ways across more vendors. This piece narrows to the three platforms most small and mid-size companies already pay for, adds a sales task, and runs a full month with the rollover and overage rules applied.

## What does each vendor's credit actually buy?

Each vendor meters a different thing, which is why a straight price-per-credit comparison misleads.

- **Salesforce meters actions.** Salesforce's pricing page says "Agentforce actions are 20 Flex Credits, while Agentforce Voice actions are 30 Flex Credits." At $500 per 100,000, one action is $0.10. Salesforce's own examples run from one action ($0.10, an IT onboarding request) to five ($0.50, field service scheduling).
- **Microsoft meters events inside the agent.** Microsoft Learn lists 1 credit for a classic (scripted) answer, 2 for a generative answer, 5 for an agent action, 10 for tenant graph grounding (searching the company's Microsoft 365 data) and 13 per 100 agent flow actions. Users licensed for Microsoft 365 Copilot are not charged when the agent runs under their own identity.
- **HubSpot meters finished units of work.** The catalog lists 50 credits to "resolve one conversation" for the Customer Agent, 100 to "recommend outreach for one lead" for the Prospecting Agent and 10 for a Data Agent prompt on one record.

In plain terms: Salesforce charges per step, Microsoft charges per step but exempts its licensed users, and HubSpot charges per outcome for some agents and per step for others.

## How much does one support conversation cost on each?

The job: a customer on the website asks where an order is, then asks to change the delivery address. The agent answers twice and takes two actions (look up the order, update the address). Those four steps are an assumption made here, not a vendor figure; real flows vary, so count steps in a pilot.

| Vendor | Credits used | Arithmetic | Cost at list |
|---|---|---|---|
| Salesforce Flex Credits | 80 | 4 actions × 20 credits × $0.005 | $0.40 |
| Salesforce per conversation | n/a | Flat $2 per conversation | $2.00 |
| Microsoft Copilot Studio (pack rate) | 14 | (2 answers × 2) + (2 actions × 5) = 14 × $0.008 | $0.11 |
| Microsoft Copilot Studio (pay as you go) | 14 | 14 × $0.01 | $0.14 |
| HubSpot Customer Agent | 50 | 50 credits × $0.010, charged per resolved conversation | $0.50 |

*Calculations by **lowob** RESEARCH from list prices accessed December 14, 2026. The website visitor is not a Microsoft 365 Copilot user, so Microsoft meters the conversation.*

Two details change the ranking in practice. HubSpot's catalog prices the Customer Agent per resolved conversation, so by the catalog's wording a conversation the agent hands to a person is not the billed unit. Salesforce Flex Credits and Microsoft Copilot Credits are spent on every step, resolved or not. And Salesforce's pricing page states that "Flex Credits and Conversations will not be supported in the same org," so a company chooses one meter for the whole org.

## How much does one sales-research task cost on each?

The job: a rep asks an agent to research one target account (company news, the record in the CRM, the likely buyer) and draft a first outreach email. Assumed steps: one search of internal data, three generated answers and two actions, or six Agentforce actions on Salesforce.

| Vendor | Who runs it | Credits used | Arithmetic | Cost at list |
|---|---|---|---|---|
| Salesforce | Rep on the $5 Agentforce User License (requires Flex Credits) | 120 | 6 actions × 20 × $0.005 | $0.60 |
| Salesforce | Rep on the $150 Agentforce Sales add-on | Unmetered | Included in the add-on | $0 extra |
| Microsoft | Rep licensed for Microsoft 365 Copilot, agent runs under their identity | Not charged | "No charge" column on Microsoft Learn, fair use applies | $0 extra |
| Microsoft | Unlicensed user or autonomous agent | 26 | 10 (grounding) + (3 × 2) + (2 × 5) = 26 × $0.008 to $0.01 | $0.21 to $0.26 |
| HubSpot | Rep on a paid seat | 120 | Prospecting Agent lead (100) + 2 Data Agent prompts (2 × 10) = 120 × $0.010 | $1.20 |

*Calculations by **lowob** RESEARCH from list prices accessed December 14, 2026.*

For employee work, the seat underneath decides the bill more than the credit does. On Microsoft, the enterprise Microsoft 365 Copilot license is $30.00 per user a month paid yearly, and Copilot Business is $21.00 ($18.00 on a first-year promotion that Microsoft's pricing page says runs July 1 to December 31, 2026). Bundled with a Microsoft 365 plan, Microsoft's pricing page lists Business Standard with Copilot at $23.50 and Business Premium with Copilot at $32.00 per user a month, paid yearly. On Salesforce, the $150 add-on pays for itself against $5 plus credits at about 1,450 actions a month ($145 ÷ $0.10), the break-even worked out in the [Agentforce pricing guide](https://lowob.com/research/salesforce-agentforce-pricing/).

![Grouped bar chart in US dollars at list price, on an axis from $0 to $2.00. Support conversation: Salesforce Flex Credits $0.40; Salesforce per conversation $2.00; Microsoft Copilot Credits pack rate $0.11; Microsoft pay as you go $0.14; HubSpot Credits $0.50. Sales-research task: Salesforce Flex Credits $0.60; Salesforce per conversation, support only; Microsoft Copilot Credits pack rate $0.21; Microsoft pay as you go $0.26; HubSpot Credits $1.20. Footnote on the research group: $0 extra for Microsoft 365 Copilot-licensed users and Salesforce $150 add-on users.](https://lowob.com/assets/research/salesforce-vs-microsoft-vs-hubspot-credits-1.svg)
*Chart: **lowob** RESEARCH. Source: Salesforce Agentforce pricing, Microsoft Learn Copilot Studio billing rates, Microsoft Copilot Studio licensing guidance, HubSpot Product and Services Catalog, accessed December 14, 2026. Step counts are **lowob** assumptions.*

## What does a full month cost, with rollover and overage applied?

One task is a curiosity. A month shows where the rules bite. The worked example: a company runs **2,000 website support conversations** a month, of which the agent resolves **1,400** (70%, an assumption), and **10 reps** run **400 research tasks** a month between them.

**Salesforce, on Flex Credits:**

| Line | Arithmetic | Monthly |
|---|---|---|
| Support (every conversation uses credits) | 2,000 × 80 = 160,000 credits | $800 |
| Research (reps on the $5 license) | 400 × 120 = 48,000 credits | $240 |
| Agentforce User Licenses | 10 × $5 | $50 |
| **Total** | 208,000 credits | **$1,090** |

The same company putting its reps on the $150 Sales add-on pays $1,500 plus $800 of support credits, $2,300 a month, so at 40 research tasks per rep the $5 route wins easily. Switching support to per-conversation pricing would cost 2,000 × $2 = $4,000, and it can't share the org with Flex Credits.

**Microsoft, on Copilot Credits:**

| Line | Arithmetic | Monthly |
|---|---|---|
| Support | 2,000 × 14 = 28,000 credits | |
| One capacity pack | 25,000 credits | $200 |
| Overage on pay as you go | 3,000 × $0.01 | $30 |
| Research, reps licensed for Microsoft 365 Copilot | Not charged | $0 |
| **Total credits** | | **$230** |

If the reps are not licensed, research adds 400 × 26 = 10,400 credits, and the cheapest mix is one pack plus pay as you go: $200 + (13,400 × $0.01) = $334. A second pack would cost $400 and leave 11,600 credits to expire. A second pack only pays once overage passes 20,000 credits a month ($200 ÷ $0.01). Licensing the 10 reps for Microsoft 365 Copilot at $30 costs $300 a month, more than the $104 of credits it saves; the license is bought for everything else Copilot does, not for this one agent.

**HubSpot, on HubSpot Credits:**

| Line | Arithmetic | Monthly |
|---|---|---|
| Support (resolved conversations only) | 1,400 × 50 = 70,000 credits | |
| Research | 400 × 120 = 48,000 credits | |
| Included on a Professional hub | −3,000 credits | |
| Billed | 115,000 × $0.010 | **$1,150** |

On HubSpot, capacity packs and pay as you go cost the same ($10 per 1,000 against $0.010 a credit), so a pack buys a budget line, not a discount. Included credits aren't additive across hubs: the catalog says the account gets the highest single allotment.

**Side by side (credits and metering licenses only, before CRM seats):**

| | Salesforce | Microsoft | HubSpot |
|---|---|---|---|
| Month, as modeled | $1,090 | $230 ($334 if reps unlicensed) | $1,150 |
| Unused credit | Expires at term end | Unused pack credit expires monthly | Expires monthly |
| Busy month | Contracted rate, billed in arrears | $0.01 a credit if pay as you go is on | $0.010 a credit; a 50%-above default limit then pauses |

The Microsoft figure looks cheapest because its burn rates are smaller units and its licensed users are exempt. It also assumes agents that need few grounding calls; each tenant graph search is 10 credits, five times an action. Every company should rerun this with its own step counts, in the [AI credit cost calculator](https://lowob.com/research/ai-credit-cost-calculator/).

## How do rollover and overage rules differ?

None of the three carries unused credit forward, so buying too much is a straight loss everywhere. The differences are in what happens on the high side.

- **Salesforce.** "There is no overage penalty," and usage above entitlement is billed at "your contracted rate billed monthly in arrears." Salesforce offers Digital Wallet alerts to track use in near real time. Its Pre-Commit option has "no upfront payment," is billed monthly in arrears, and includes a "true-up at term end if usage is below commitment." [What a true-up is](https://lowob.com/research/what-is-a-true-up-in-an-ai-contract/) covers that clause.
- **Microsoft.** Packs are 25,000 credits for $200 a month billed annually, and "unused credits do not roll over to the next month." Pay as you go is $0.01 a credit, billed in arrears, and it starts only after pack credits are used. Without it, Microsoft Learn says enforcement starts at 125% of prepaid capacity and "a blocked agent stops responding, including in a conversation that's already in progress." Microsoft's Pre-Purchase Plan sells commit units at $1 each, each worth 100 credits, at discounts from 5% (3,000 units for $2,850) to 20% (3,000,000 units for $2,400,000), on a one-year term, and unused units expire.
- **HubSpot.** Credits reset monthly and "do not roll over into the following month." For packs bought on or after September 16, 2026, pay as you go is the default; older packs default to auto-upgrade. Once packs are bought, the account limit is set automatically to 50% above monthly credits, with emails at 75%, 85% and 90%. Packs can only be canceled or reduced at the end of the contract term.

So the cost of guessing wrong differs. On Salesforce, a low guess costs nothing extra and a high Pre-Commit guess ends in a true-up. On Microsoft, a low guess costs 25% more per credit ($0.01 against $0.008) and a missing pay-as-you-go setup can stop a live agent. On HubSpot, a low guess costs nothing extra per credit, but a pack bought too large can't be cut until renewal. More vendors' rules are in [do AI credits roll over?](https://lowob.com/research/do-ai-credits-roll-over/) and [what are AI credit overages?](https://lowob.com/research/what-are-ai-credit-overages/).

## Which one should a company choose?

Usually the one it already runs its customers or its work on. Credits are rarely the reason to switch CRMs. Within that, three rules of thumb from the arithmetic above:

1. **On Microsoft 365 with Copilot licenses,** build employee-facing agents in Copilot Studio first, because licensed users aren't metered. Turn on pay as you go before any customer-facing agent goes live.
2. **On Salesforce,** pick Flex Credits over per-conversation pricing for support if conversations take fewer than 20 actions, and put only heavy daily users on the $150 add-on.
3. **On HubSpot,** budget the Customer Agent per resolution and the Prospecting Agent per lead, and set a feature-level limit for each agent so one workflow can't spend the month.

## Common questions

### Do Salesforce, Microsoft or HubSpot AI credits roll over?

No. Salesforce says unused Flex Credits do not roll over into later subscription terms. Microsoft says unused capacity pack credits do not roll over to the next month, and unused prepaid commit units expire at the end of the annual term. HubSpot says unused credits expire at the end of each monthly usage period.

### What happens when you run out of credits on each platform?

Salesforce bills extra Flex Credits at the contracted rate, monthly in arrears, with no penalty. Microsoft bills pay-as-you-go at $0.01 a credit if it is set up, and otherwise blocks agents once a tenant reaches 125% of prepaid capacity. HubSpot bills $0.010 a credit on pay as you go, or pauses credit features until the monthly reset if no capacity was bought.

### Do licensed users pay credits for agents?

It depends on the vendor. Microsoft charges no Copilot Credits when a user licensed for Microsoft 365 Copilot uses an agent under their own identity, subject to fair use. Salesforce's $150 Agentforce add-ons include unmetered employee usage. HubSpot meters every credit-using action, and only paid seats can spend credits.

## Sources

- [Salesforce: Agentforce pricing](https://www.salesforce.com/agentforce/pricing/), accessed December 14, 2026
- [Microsoft Learn: Copilot Studio billing rates and management](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management) (last updated November 24, 2026), accessed December 14, 2026
- [Microsoft Licensing: Copilot Studio licensing guidance](https://www.microsoft.com/licensing/guidance/microsoft-copilot-studio), accessed December 14, 2026
- [Microsoft: Copilot Studio pricing](https://www.microsoft.com/en-us/microsoft-365-copilot/pricing/copilot-studio), accessed December 14, 2026
- [Microsoft: Microsoft 365 Copilot pricing](https://www.microsoft.com/en-us/microsoft-365-copilot/pricing), accessed December 14, 2026
- [Microsoft: Microsoft 365 Copilot Business](https://www.microsoft.com/en-us/microsoft-365/copilot/business), first-year promotion terms (July 1 to December 31, 2026), accessed December 14, 2026
- [Microsoft: Microsoft 365 Copilot for enterprise](https://www.microsoft.com/en-us/microsoft-365/copilot/enterprise), accessed December 14, 2026
- [Microsoft: Microsoft Agent 365](https://www.microsoft.com/en-us/microsoft-agent-365), accessed December 14, 2026
- [HubSpot: Product and Services Catalog, HubSpot Credits](https://legal.hubspot.com/hubspot-product-and-services-catalog), accessed December 14, 2026
- [HubSpot Knowledge Base: Understand HubSpot Credits and billing](https://knowledge.hubspot.com/account-management/understand-hubspot-credits-and-billing) (updated November 24, 2026), accessed December 14, 2026

## Next move

Pull last month's agent logs, count the steps in a typical support conversation and a typical research task, and multiply by each vendor's burn rate above. Microsoft also sells Agent 365 for agent governance at $15 per user a month paid yearly; budget it separately if agents spread across teams.

Credits are one meter among several in a company's AI stack. A **lowob** SYNAPSE audit lists every tool, seat and usage bill, with how each is metered and capped, and says what to keep, connect, consolidate or retire. **lowob** SYNAPSE audit: starting from $1,000.

**[Book lowob SYNAPSE →](https://lowob.com/synapse/)** Starts with a free one-hour consultation.

To price other volumes first, use the [AI credit cost calculator](https://lowob.com/research/ai-credit-cost-calculator/).
