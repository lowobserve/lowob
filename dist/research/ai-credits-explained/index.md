# AI Credits Explained: What One Costs, How They Burn, and How to Budget

Source: https://lowob.com/research/ai-credits-explained/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-11-16
Function: Revenue
Research checked: 2026-11-28

> Summary: What an AI credit is, what one costs at Salesforce, Microsoft and HubSpot, how credits burn per action, how outcome pricing compares, and how to negotiate. With worked examples.

<section id="answer">

**An AI credit is a vendor's own unit of currency for AI features: you buy credits, and the vendor deducts a set number every time an agent or feature does something.** What one credit costs ranges from half a cent to a cent, but the number that matters is the cost per task, which is the credit price times how many credits the task burns.

</section>

**IN SHORT:** Every credit model has three numbers: the price per credit, the burn rate per action, and the effective price per action. Vendors publish the first, sometimes the second, and rarely the third. Work it out yourself, convert it to cost per finished task, and negotiate rollover and overage terms before you prepay.

## Key facts

| | |
| --- | --- |
| What a credit is | A vendor-defined unit deducted per AI action |
| Cheapest list price per credit we track | Salesforce Flex Credits, $0.005 |
| Typical cost of one agent action | About $0.04 (Microsoft) to $0.10 (Salesforce) |
| Common outcome price for support AI | $0.99 per outcome (Fin); reported $1.50 to $2.00 per automated resolution (Zendesk) |
| Rollover | Often none: Salesforce Flex Credits don't roll over; HubSpot Credits reset monthly |
| The number to compare | Cost per finished task, not price per credit |
| Last checked | November 28, 2026 |

## How do AI credits work?

You get credits in one of three ways: included with a subscription, bought in packs or commitments, or charged per credit as you go. Each AI action has a published or negotiated burn rate. When an agent answers, acts or processes a document, the vendor deducts that many credits.

Vendors like credits because one currency covers many features, and they can change burn rates without rewriting a price list. Buyers find them hard to budget because the unit has no meaning outside that vendor.

> **The three numbers to ask for:** price per credit, credits burned per action, and effective price per action. If a vendor can't give you the third, work it out from the first two before you sign.

## What does one AI credit cost? Vendor by vendor

| Vendor and unit | Price per unit | How it burns | Effective price | Notes |
| --- | --- | --- | --- | --- |
| **Salesforce Flex Credits** | $500 per 100,000 credits ($0.005 each) | Agent action: 20 credits. Voice action: 30 credits | $0.10 per agent action; $0.15 per voice action | Unused credits don't roll over. Per-user unmetered add-on also offered at $125 per user per month |
| **Microsoft Copilot Credits** (Copilot Studio) | Pack of 25,000 credits a month for $200 (about $0.008 each); pay as you go also offered | Classic answer: 1. Generative answer: 2. Agent action: 5. Tenant graph grounding: 10. Agent flow actions: 13 per 100. Content processing: 8 per page | About $0.016 per generative answer; $0.04 per agent action | Many uses are not charged for users with a Microsoft 365 Copilot license |
| **HubSpot Credits** | $0.010 per credit pay as you go; $9.00 per 1,000 on annual billing | 50 per conversation resolved; 10 per smart properties run; 100 per recommended outreach for one lead; 25 to 200 per dataset action | About $0.45 to $0.50 per resolved conversation; $0.90 to $1.00 per recommended outreach | Included monthly on the Customer Platform: 500 (Starter), 5,000 (Professional), 10,000 (Enterprise); credits reset monthly |
| **Fin (formerly Intercom)** | $0.99 per outcome | One outcome per conversation, however many actions | $0.99 per resolved conversation or configured handoff | Outcome pricing, not credits |
| **Zendesk AI agents** | Per automated resolution; rates reported by third parties | One automated resolution per qualifying conversation | Reported $1.50 committed, $2.00 pay as you go | Overages reportedly billed automatically with no cap since January 2026 |
| **Anthropic Claude Enterprise** | Seat price plus usage at API rates | Tokens, not credits | Depends on model and prompt size | No credit layer |

Rates checked November 28, 2026 (Salesforce from our November 16 check). Vendors change burn rates; their own pages win.

## The same job, priced five ways

Here's one support conversation that an AI agent resolves on its own, using two generative answers and one action. This is an illustration: your mix of actions will differ.

| Vendor | How we counted it | Cost per resolved conversation |
| --- | --- | --- |
| Microsoft Copilot Studio | 2 generative answers (4 credits) + 1 agent action (5 credits) = 9 credits at $0.008 | About $0.07 |
| Salesforce Flex Credits | 1 agent action at 20 credits, assuming answers are counted as actions; 3 actions would be 60 credits | $0.10 to $0.30 |
| HubSpot | 50 credits per conversation resolved | $0.45 to $0.50 |
| Fin | 1 outcome | $0.99 |
| Zendesk (reported) | 1 automated resolution | $1.50 to $2.00 |

Two lessons. First, a cheap credit can still mean an expensive task, and the reverse. Second, the AI fee is rarely the whole bill: most of these also need seats on the underlying platform.

## How to budget for credits

Turn credits into tasks:

```
monthly credits = tasks per month × actions per task × credits per action
monthly cost    = monthly credits × price per credit
```

**Worked example (Salesforce rates):** 2,000 conversations a month, four agent actions each, 20 credits per action = 160,000 credits, about $800 a month. If usage comes in 30% below what you prepaid on an annual commitment, the unused credits are worth about $2,880 a year and don't roll over.

**Worked example (Microsoft rates):** an internal helpdesk agent with 900 sessions a day, each with 4 classic answers and 2 generative answers, uses (4×1 + 2×2) × 900 = 7,200 credits a day, about 216,000 a month, roughly $1,700 to $2,200 depending on how you buy.

**Worked example (HubSpot rates):** 1,500 resolved conversations a month at 50 credits = 75,000 credits. A Professional account on the Customer Platform includes 5,000, so 70,000 are billed: about $630 to $700 a month.

## What drives the bill up

- **Retries and long conversations.** Every extra answer or action burns more credits.
- **Grounding and reasoning.** Microsoft charges 10 credits for tenant graph grounding per message, and reasoning models add a premium meter.
- **Automations that run on their own.** Scheduled workflows burn credits whether anyone is watching or not.
- **Generous outcome definitions.** If silence counts as a resolution, abandoned chats get billed.
- **Burn-rate changes.** Vendors can change how many credits an action costs. Ask for notice in the contract.

## How to negotiate credits

| Term | What to ask for |
| --- | --- |
| Rollover | Unused credits carry over at least one quarter |
| Commit level | Commit below forecast; pay as you go for the rest |
| Overage rate | Same rate as committed, or a cap on monthly overage |
| Burn-rate changes | 90 days' notice and a right to exit if effective price rises |
| True-up | Annual, not monthly, so you can average out spikes |
| Usage controls | Feature-level limits and alerts (HubSpot and Fin both offer caps) |
| Outcome definition | Written into the order form, with a way to dispute counts |

## What we'd do

1. Ask every vendor for price per credit, burn rate per action, and effective price per action.
2. Price your top three tasks in each vendor's units, then compare cost per finished task.
3. Run a month on pay as you go before you commit.
4. Commit to about 70% of what that month shows, and negotiate rollover.
5. Set usage caps and alerts on day one.

## Common questions

**What is an AI credit?**
A unit of a vendor's own currency for AI features. You buy credits in bulk or pay as you go, and the vendor deducts a set number each time an AI feature or agent does something.

**How much is one AI credit?**
It depends on the vendor, so a credit price alone tells you little. Salesforce Flex Credits cost $0.005 each, Microsoft Copilot Credits about $0.008 in a 25,000-credit pack, and HubSpot Credits $0.01 pay as you go or $0.009 on annual billing.

**How much does an AI credit cost per action?**
Multiply the credit price by the burn rate. A Salesforce agent action burns 20 credits, about $0.10. A Microsoft Copilot Studio agent action burns 5 credits, about $0.04. A HubSpot resolved conversation burns 50 credits, about $0.50.

**Can AI credits be negotiated as well as seat price?**
Yes, and the terms around credits often matter more than the price: rollover of unused credits, the overage rate, true-up timing and notice before burn rates change.

**What are AI credit overages?**
Charges for usage beyond what you bought or were given. HubSpot bills usage above your monthly limit per credit on pay as you go; Zendesk reportedly auto-bills automated resolutions above your allowance with no cap.

**Do unused credits roll over?**
Often not. Salesforce Flex Credits don't roll over, and HubSpot Credits reset every month. Ask before you prepay.

**Is per-resolution pricing better than credits?**
It's easier to budget against a business outcome, but you pay for what the vendor counts as a resolution. Read the definition: Fin counts a conversation where no further help is requested after the last AI answer.

**How do I compare AI credit prices across vendors?**
Convert everything to cost per finished task, using your own mix of actions. Credit prices aren't comparable on their own because each vendor defines a credit differently.

## Next move

Pick your highest-volume AI task and price it in two vendors' units this week, using the formula above. If it's an AI feature you sell rather than buy, read [how outcome-based pricing for AI works](https://lowob.com/research/what-is-outcome-based-pricing-for-ai/).



## Changelog

- 2026-11-28: Added HubSpot, Fin and Zendesk; Microsoft burn rates; a cost-per-task comparison; two new worked examples; negotiation table; FAQ from search queries.
- 2026-11-16: Prices checked.

## Sources

- [Salesforce: Agentforce Flex Credits (from our Nov 16 check)](https://www.salesforce.com/agentforce/pricing/)
- [Microsoft Learn: Copilot Studio billing rates](https://learn.microsoft.com/microsoft-copilot-studio/requirements-messages-management)
- [Microsoft licensing guidance: Copilot Studio](https://www.microsoft.com/licensing/guidance/microsoft-copilot-studio)
- [HubSpot Credits](https://www.hubspot.com/products/artificial-intelligence/credits)
- [HubSpot pricing: credit rates](https://www.hubspot.com/pricing/suite)
- [HubSpot Knowledge Base: understand HubSpot Credits and billing](https://knowledge.hubspot.com/account-management/understand-hubspot-credits-and-billing)
- [Intercom Help: Fin AI Agent outcomes](https://intercom.com/help/en/articles/8205718-fin-ai-agent-resolutions)
- [eesel: Zendesk AI pricing (reported per-resolution rates)](https://eesel.ai/blog/zendesk-ai-pricing/)

*Last checked November 28, 2026. Written by Chris Wells, **lowob**.*
