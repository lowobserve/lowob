# How to Write a Usage Cap Into an AI Contract: Six Clauses, With the Terms Vendors Already Publish

Source: https://lowob.com/research/ai-usage-cap-contract-clause/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-09
Updated: 2026-12-23

> Summary: A usage cap in an AI contract needs six parts: unit price, allowance, overage rate, hard cap, notice on unit changes and rollover. Sample wording inside.

**A usable AI usage cap has six parts: the unit and its price, the included allowance, the overage rate, a hard monthly cap that pauses usage, notice before any change to units or burn rates, and the rollover rule.** Most vendors already offer some of this in their own settings, such as HubSpot's spend limit and Notion's credit limits, so the clause asks them to put it in writing.

**IN SHORT:** Right now vendors publish their caps as product settings, which can change, while a contract clause fixes them for the term. The strongest position is to ask only for what the vendor already offers somewhere, and each of the six parts below has a published precedent, though the figures in the sample wording are yours to negotiate. This page is research on published vendor terms, not legal advice; have counsel review any clause before you sign.

**What this means for 2027:** Put the cap in the order form for every AI renewal as well as in the admin console, because a vendor can change a setting on its side, while a signed term generally takes both of you to change.

*The sample wording is illustrative. Have a qualified lawyer review any contract language before you use it.*

## Key facts

| Published term | Vendor | Checked |
| --- | --- | --- |
| Account spend limit set 50% above monthly credits by default; adjustable | HubSpot | Dec 9, 2026 |
| Alerts at 75%, 85% and 90% of the limit | HubSpot | Dec 9, 2026 |
| Owner-set credit limits per member; alerts at 80% and 100% | Notion | Dec 8 to 9, 2026 |
| Budget limits as "hard caps"; confirmation before a paid action starts | Replit | Dec 10, 2026 |
| Overage billing capped at a limit the owner sets | Regie.ai | Dec 10, 2026 |
| Admins set spend limits on Enterprise usage at API rates | Anthropic (Claude Enterprise) | Dec 9, 2026 |
| Option to pause AI features at the limit or pay overages | Zendesk | Nov 16, 2026 |

## What clauses does a usage cap need?

| Clause | What it fixes | Published precedent |
| --- | --- | --- |
| 1. Unit and price | The billable unit, credits per action and the price per credit | HubSpot publishes a full rate sheet: 50 credits per resolved conversation, $0.010 per credit |
| 2. Allowance | Units included each month, and whether they're pooled or per person | Notion: 1,500 standard and 500 select credits per seat, not pooled |
| 3. Overage rate | The price beyond the allowance, ideally equal to the committed rate | HubSpot charges the same $0.010 for packs and pay as you go; Lovable top-ups cost $0.30 against $0.25 in the plan |
| 4. Hard cap | A monthly ceiling at which usage pauses, plus alerts before it | HubSpot spend limits and feature limits; Replit hard caps; Regie.ai capped overage |
| 5. Notice of change | Written notice before units, burn rates or the rate sheet change | HubSpot updates its catalog by posting a revised copy; Zendesk gave 30 days before moving accounts to resolution tiers |
| 6. Rollover | What happens to unused units at period end | Devin: purchased credits never expire; Replit Pro: two months |

## What could the wording look like?

An illustrative clause, to be adapted by counsel:

> "Usage Fees. Customer will pay [price] per [unit] as defined in Schedule A. Each month includes [allowance] units. Usage above the allowance is charged at the same per-unit price. Usage Cap. Total usage fees will not exceed [amount] in any calendar month. At 75% and 90% of the cap, Provider will notify Customer's billing contact. On reaching the cap, Provider will pause metered features until Customer approves a higher cap in writing. Provider will not move Customer to a higher tier or package without written approval. Changes. Provider will give [90] days' written notice of any change to the unit definition, the units consumed per action, or the price, and the current terms apply until renewal. Rollover. Unused units carry over for [one] period."

Each bracket is something to negotiate. The sentence that rules out automatic upgrades matters on HubSpot, where packs bought before September 16, 2026 default to auto-upgrade for the rest of the term.

## What do vendors already document?

![Matrix: spend controls documented by six AI vendors. HubSpot and Notion document a spend limit, alerts, a pause at the limit and a published unit price. Lovable documents a spend limit, pause and unit price, no alerts. Replit documents a limit, alerts and pause, no unit price. Regie.ai a capped overage and pause. Devin a session spending limit only.](https://lowob.com/research/ai-usage-cap-contract-clause/chart-cap-controls.svg)

A missing dot means the vendor's own pages don't document that control, which isn't the same as the vendor refusing it. Devin's docs describe default session spending limits and auto-reload thresholds, and Lovable's monthly spend limit applies to auto top-ups. Notion's [help page on credits for Custom Agents](https://www.notion.com/help/buy-and-track-notion-credits-for-custom-agents) puts them at $10 per 1,000 and says agents on shared credits pause when those run out.

## Worked example: a cap for a support agent

Say your team expects 400 resolved conversations a month on HubSpot's Customer Agent (20,000 credits, $200 at $0.010) and wants headroom for a busy month. A cap at $300 allows 30,000 credits, which is 600 resolutions. HubSpot's default account limit would sit at up to 50% above your total monthly credits, but the clause makes the $300 ceiling the contract term, adds a feature limit for the agent and requires written approval before any upgrade. For the rest of the negotiation, see [how to negotiate an AI software contract](https://lowob.com/research/how-to-negotiate-an-ai-software-contract/) and [what AI credit overages are](https://lowob.com/research/what-are-ai-credit-overages/).

With the sample clause above, the 75% alert would arrive at $225, or 450 resolutions, which is already past the 400 you planned for, and the 90% alert at $270, or 540. That gives you a useful early sign that the month is running over. At 600 the agent pauses, and customers who write in after that go to your team or wait. So for anything customers rely on, agree in advance who can approve a higher cap and how quickly, because a hard pause makes more sense for an internal agent than for a support one.

## What lowob would do

- **Quote the vendor's own settings back.** If a vendor offers a spend limit in its console, it can put the same limit in the order form.
- **Cap per agent as well as per account.** One agent stuck in a loop can use up the whole month's budget.
- **Fix the burn rate.** Credits per action matter as much as the price per credit. Every tracked meter is in the [AI Pricing Index](https://lowob.com/research/ai-pricing-index/).

Want help choosing? [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&topic=ai-usage-cap&source=ai-usage-cap-contract-clause)

## Common questions

### What is a usage cap in an AI contract?

A contract term that limits what usage-based AI features can cost in a period, usually by pausing metered features at a set amount until the customer approves more. It works best when the contract also fixes the unit price, sets an overage rate and requires notice before any change.

### Do AI vendors offer spend limits?

Many do in their settings. Once you buy extra credits, HubSpot sets an account spend limit of up to 50% above your total monthly credits by default. Notion lets owners set credit limits per member, and Replit offers budget limits as hard caps.

### Should an AI contract include notice of price changes?

Yes. Ask for written notice before any change to the unit definition, the credits each action consumes or the price, with current terms held until renewal, since vendors publish rate sheets that they can revise.

### Is this legal advice?

No. This page summarizes published vendor terms and offers illustrative wording. Have a qualified lawyer review any clause before using it.

## Sources

- [HubSpot Knowledge Base: Manage HubSpot Credits (checked Dec 9, 2026)](https://knowledge.hubspot.com/account-management/understand-hubspot-credits-and-billing)
- [HubSpot: Product and Services Catalog (checked Dec 9, 2026)](https://legal.hubspot.com/hubspot-product-and-services-catalog)
- [Notion Help Center: Manage your AI credits (checked Dec 9, 2026)](https://notion.com/help/manage-your-ai-credits)
- [Notion Help Center: Purchase Notion credits (checked Dec 8, 2026)](https://www.notion.com/help/purchase-notion-credits)
- [Replit Docs: AI billing (checked Dec 10, 2026)](https://docs.replit.com/billing/ai-billing)
- [Regie.ai: pricing (checked Dec 10, 2026)](https://www.regie.ai/pricing)
- [Lovable Docs: Credit top-ups (checked Dec 10, 2026)](https://docs.lovable.dev/introduction/credit-top-ups)
- [Lovable Docs: Subscription plans (checked Dec 10, 2026)](https://docs.lovable.dev/introduction/subscription-plans)
- [Devin Docs: Self-serve plans (checked Dec 10, 2026)](https://docs.devin.ai/admin/billing/self-serve)
- [Claude: pricing (checked Dec 9, 2026)](https://claude.com/pricing)
- [Zendesk Help Center: Upgrading from automated resolutions to resolution allowances (checked Nov 16, 2026)](https://support.zendesk.com/hc/en-us/articles/10479528943130)

Using a chart or the data? Credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added what the alerts and the pause would mean in the worked example.
- December 23, 2026: Corrected the base for HubSpot's default spend limit to total monthly credits, and added a source for Notion's credit price.
- Dec 9, 2026: Published.
