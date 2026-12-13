# What Are AI Credit Overages? What Happens When Credits Run Out

Source: https://lowob.com/research/what-are-ai-credit-overages/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-11-29
Function: Revenue
Research checked: 2026-11-28

> Summary: An AI credit overage is what you pay when usage passes what you bought. How Salesforce, Microsoft, HubSpot, Zendesk and others handle it, and what to ask for.

<section id="answer">

**An AI credit overage is usage beyond the credits, resolutions or requests you paid for, and the charge that follows.** When credits run out, vendors either pause the feature, keep it running and bill you, move you to a bigger tier, or top up a prepaid balance. The overage rate and the default setting, not the list price, are what to negotiate.

</section>

**IN SHORT:** Every AI credit plan has a cliff edge, and vendors handle it differently. Some stop your agent mid-conversation, some bill you more per unit than you paid for the bundle, and some quietly upgrade you for the rest of the term. Find out which one you're on before your busiest month, not after.

## Key facts

| | |
| --- | --- |
| What an overage is | Usage beyond your purchased or included allowance |
| Most common billing timing | Monthly, in arrears (HubSpot, Salesforce, Zendesk) |
| Microsoft Copilot Studio enforcement point | 125% of prepaid Copilot Credit capacity, then agents are blocked |
| HubSpot default account spend limit | 50% above your total monthly credits |
| HubSpot alert thresholds | 75%, 85% and 90% of credits used, plus on exceeding the limit |
| Example of a premium overage rate | Clay: extra data credits at a 30% premium (Launch and Growth) |
| Example of same-rate overage | Salesforce: usage past entitlement billed at your contracted rate |
| Zendesk automated overage billing (non-standard contracts) | From January 1, 2026 |
| Last checked | November 28, 2026 |

## How do AI credit overages work?

An overage starts the moment your usage passes your allowance. The allowance might be credits (Salesforce, Microsoft, HubSpot), resolutions (Zendesk), outcomes (Fin) or a prepaid dollar balance (OpenAI's API). What happens next is set by the vendor's default and by any setting your admin changed.

There are four basic behaviors:

1. **Hard stop.** The feature pauses until the allowance resets or you buy more. You pay nothing extra, but customers or staff lose the agent.
2. **Keep running, bill the extra.** The agent stays on, and you get an invoice for the usage past your allowance. The rate may be your normal rate or a premium.
3. **Auto-upgrade.** Your plan moves up to the next capacity level and often stays there for the rest of the term.
4. **Auto-recharge.** A prepaid balance tops itself up when it drops below a threshold.

If you already know this: the trap is rarely the overage rate on its own. It's the combination of a default you didn't choose, an allowance that resets monthly with no rollover, and billing in arrears, so you find out a month late.

## What happens when AI credits run out? Vendor by vendor

| Vendor | Allowance unit | What happens at the limit | Overage rate | Billed |
| --- | --- | --- | --- | --- |
| **HubSpot** | HubSpot Credits | Without extra capacity packs, credit features pause until the reset date. With packs, either auto-upgrade to the next pack or pay as you go, depending on your setting | Per credit beyond the monthly limit (HubSpot's linked rate is $0.010 per credit) | Monthly in arrears, in increments of 10 credits, rounding down, on a separate invoice |
| **Salesforce Agentforce** | Flex Credits ($500 per 100,000) | Usage continues; Salesforce says there's no overage penalty | Your contracted rate | Monthly in arrears |
| **Microsoft Copilot Studio** | Copilot Credits ($200 per 25,000-credit pack per month) | Some grace usage, then at 125% of prepaid capacity the environment's agents are blocked, including mid-conversation, unless overage goes to a pay-as-you-go meter | Pay-as-you-go meter rate | Pay as you go billed monthly |
| **Zendesk AI agents** | Resolution allowance | Default is to allow overage and bill pay-as-you-go resolutions; or set "don't allow" and the AI agent pauses, routing requests to human agents | Not published in the help article; Zendesk says buying allowance ahead costs less per resolution than overage | Monthly, regardless of subscription terms |
| **Fin (Intercom)** | Outcomes, $0.99 each | Intercom says spending limits and alerts are available; behavior at the limit isn't described on the pricing page | $0.99 per outcome | Per outcome |
| **GitHub Copilot** | GitHub AI Credits (since June 1, 2026) | Keep going only if you set an additional spending budget; GitHub may cap extra credits on individual plans | Not stated in the changelog. Pro and Pro+ users still on legacy annual plans: $0.04 per extra premium request, or fall back to included models | End of month |
| **OpenAI API (prepaid)** | Dollar balance | Requests return a billing error; a short delay can leave a negative balance taken from your next purchase | Your normal API rates | Prepaid; auto recharge optional |
| **Clay** | Data credits and Actions | Buy more data credits, or move to a higher Action tier | 30% premium on extra data credits (Launch, Growth) | With purchase |
| **Zapier** | Tasks | With pay-per-task on, you switch to it at your limit; with it off, Zaps pause | Higher per-task rate than base tasks (rate not on the pricing page) | With your bill |
| **Lindy** | Credits | Credit-using actions pause until the next cycle | Top-ups at $10 per 1,000 credits | Top-ups prepaid |

Sources are each vendor's own pricing or help pages, checked November 28, 2026. Where a cell says "not stated," the vendor's page didn't say.

## Why the overage rate matters more than the list price

The list price is what you pay for usage you planned. The overage rate is what you pay for usage you didn't, and AI usage is hard to plan. A new workflow, a seasonal spike or a retry loop can double your burn in a week.

Three things make overage expensive:

- **Premium rates.** Clay's 30% premium is published. Zapier says its pay-per-task rate is higher than base, without giving the number on the pricing page. Zendesk says buying allowance in advance is cheaper per resolution than paying overage.
- **No rollover.** HubSpot Credits reset monthly and unused credits expire. Salesforce Flex Credits don't roll into later subscription terms. So you can underuse in March, overuse in April, and pay for both.
- **Ratchets.** HubSpot's auto-upgrade moves you to the next capacity pack and keeps you there for the rest of the commitment term; you can only downgrade at the end of the term.

> **The question to ask every vendor:** "If we use 150% of our allowance next month, what exactly happens, what does it cost per unit, and when do we find out?"

## Worked example: one busy month, three outcomes

These numbers are illustrative. Say you've committed to 100,000 credits a month at $0.005 each ($500), and a product launch pushes you to 150,000.

| Overage behavior | What you'd pay that month | What else happens |
| --- | --- | --- |
| Same-rate overage (the Salesforce model) | $500 + 50,000 × $0.005 = $750 | Nothing; the agent keeps running |
| 30% premium overage (the Clay model applied to these numbers) | $500 + 50,000 × $0.0065 = $825 | Nothing; the agent keeps running |
| Hard stop at 100% | $500 | The agent stops for the rest of the month; customers go to humans or get nothing |
| Auto-upgrade to a 150,000 tier for 11 remaining months | $750 a month, about $8,250 for the rest of the term | You keep paying for 150,000 even when usage falls back |

The auto-upgrade row is the one that hurts. A one-off spike becomes a year of higher spend. That's why the default setting belongs in your order form.

## What should you negotiate?

Treat overage terms as a separate line in the deal. Our [AI software contract guide](https://lowob.com/research/how-to-negotiate-an-ai-software-contract/) covers the rest of the contract; these are the clauses that matter for overage.

| Clause | What to ask for | Why |
| --- | --- | --- |
| Overage rate | Same as your committed rate, or a fixed premium written down | Avoids an undisclosed higher rate |
| Monthly cap | A dollar cap on overage per month, after which the feature pauses or you get a call | Turns open-ended risk into a known number |
| Default behavior | Your choice of pause, bill or upgrade, in writing | Defaults can change; HubSpot changed its default for packs bought on or after September 16, 2026 |
| Conversion | Overage in the first quarter can be converted into committed volume at the committed rate | Rewards you for growing, rather than penalizing you |
| No ratchet | Any auto-upgrade can be reversed at the next month, not the end of the term | Stops one spike setting the price for a year |
| Rollover | Unused credits carry forward at least one quarter | Lets quiet months offset busy ones |
| Burn-rate notice | 90 days' notice before credits per action change | A burn-rate change is a price change |
| Alerts | Alerts at set percentages to named people, plus a usage API | So you find out this week, not on next month's invoice |

## How to set up overage alerts

Most vendors give you some alerting, but you have to switch it on and point it at the right people.

- **HubSpot** emails billing contacts (or Super Admins and Billing Admins if none are set) at 75%, 85% and 90% of credits used and when the limit is exceeded. It also lets you set feature-level monthly limits, and only Super Admins or Billing Admins can turn on overages.
- **Microsoft** emails the tenant's designated administrator and shows a notice in the Power Platform admin center when enforcement starts. You can allocate capacity per environment so one busy environment doesn't block another.
- **Salesforce** offers Digital Wallet with threshold alerts and usage trends; its pricing page describes alerts, not a hard cap.
- **Zendesk** lets admins set email notifications for resolution usage and choose whether overage is allowed.
- **GitHub** sends admins emails as users approach their budgets, and user-level budgets cap total AI Credit usage.
- **OpenAI** lets you set a monthly limit on automatic recharges, and warns you not to treat the prepaid balance as an instant spending cutoff.

Checklist for week one:

- [ ] Find the overage setting in each AI tool's admin panel and write down what it's set to.
- [ ] Add a finance contact, not just an admin, to every alert.
- [ ] Set a feature-level limit on anything that runs on a schedule.
- [ ] Put a recurring check on the calendar a week before each reset date.

## Who should choose a hard stop, and who shouldn't

A hard stop suits internal tools: a sales research agent or a coding assistant can pause for a few days without hurting customers. It doesn't suit customer-facing agents. An agent blocked mid-conversation, which Microsoft says can happen, is worse than paying overage. For customer-facing work, choose "keep running" with a monthly cap and alerts, and negotiate the rate.

## What we'd do

1. List every AI tool with an allowance and record its unit, allowance, reset date and current overage setting.
2. Ask each vendor in writing for the overage rate per unit and the behavior at 100%, 125% and 150% of allowance.
3. Model your busiest month from the last year at that rate, using the [AI credit cost calculator](https://lowob.com/research/ai-credit-cost-calculator/) or a spreadsheet.
4. Set alerts at 75% and 90% to an admin and a finance owner.
5. At renewal, ask for same-rate overage, a monthly cap, no ratchet and quarterly rollover.

## Common questions

**What is an AI credit overage?**
It's usage beyond the credits, resolutions or requests you bought or were given, and the charge for it. Some vendors bill it at your normal rate, some at a premium, and some stop the feature instead of billing.

**What happens when AI credits run out?**
One of four things: the feature pauses, it keeps running and you're billed for the extra, your plan moves up a tier, or a prepaid balance tops itself up. Which one depends on the vendor and on a setting your admin may never have looked at.

**Are overages charged at a higher rate?**
Sometimes. Clay sells extra data credits at a 30% premium on its Launch and Growth plans, and Zapier says pay-per-task billing costs more per task than your base tasks. Salesforce says it bills usage past your Flex Credit entitlement at your contracted rate.

**Can I stop AI overages completely?**
Usually, if you set it up. Zendesk lets admins choose not to allow overage, which pauses the AI agent and sends requests to human agents. HubSpot pauses credit features when you hit its account spend limit.

**When are overages billed?**
Mostly monthly, in arrears. HubSpot, Salesforce and Zendesk all bill overage monthly after the usage happens, and Zendesk says it does so regardless of your subscription terms.

**What should I negotiate on AI credit overages?**
The overage rate, a monthly cap, the default setting when you run out, alert thresholds, and whether overage can be converted into committed volume at the committed rate. The overage rate often matters more than the headline credit price.

**Do unused AI credits roll over to cover later overages?**
Usually not. HubSpot Credits reset monthly and Salesforce Flex Credits don't roll into later terms, so a quiet month doesn't offset a busy one unless you negotiate it.

**What happens to a Copilot Studio agent when credits run out?**
Microsoft allows some overage, then blocks the environment's agents at 125% of prepaid capacity, even mid-conversation. Environments that bill overage to a pay-as-you-go meter aren't blocked; the extra usage is billed to that plan instead.

## Next move

Open the admin panel of your highest-spend AI tool today and find its overage setting. Then read [AI credits explained](https://lowob.com/research/ai-credits-explained/) to price your top task, and, if you sell AI yourself, see how [usage-based billing platforms](https://lowob.com/research/usage-based-billing-platforms/) handle overage for your own customers.

## Changelog

- 2026-11-28: Edited and fact-checked before launch: verified HubSpot, Salesforce, Microsoft, Zendesk, Intercom, GitHub, Clay and Lindy terms against their own pages; clarified which GitHub plans keep $0.04 premium requests; added an eighth FAQ on Copilot Studio blocking; shortened the description; added visual direction.

## Sources

- [HubSpot Knowledge Base: understand HubSpot Credits and billing](https://knowledge.hubspot.com/account-management/understand-hubspot-credits-and-billing)
- [Salesforce: Agentforce pricing](https://www.salesforce.com/agentforce/pricing/)
- [Microsoft Learn: Copilot Studio billing rates and management](https://learn.microsoft.com/microsoft-copilot-studio/requirements-messages-management)
- [Microsoft: Copilot Studio pricing](https://www.microsoft.com/en-us/microsoft-365/copilot/pricing/copilot-studio)
- [Zendesk Help: managing resolution allowances](https://support.zendesk.com/hc/en-us/articles/10479587390106-Managing-resolution-allowances)
- [Zendesk: automated overage billing for non-standard contracts, Nov 11, 2025](https://support.zendesk.com/hc/en-us/articles/9908811576858-Announcing-automated-resolution-allowance-visibility-and-automated-overage-billing-for-customers-on-non-standard-contracts)
- [Intercom: pricing (Fin AI Agent)](https://www.intercom.com/pricing)
- [GitHub changelog: updates to Copilot billing and plans, June 1, 2026](https://github.blog/changelog/2026-06-01-updates-to-github-copilot-billing-and-plans/)
- [GitHub Docs: Copilot requests (legacy premium requests)](https://docs.github.com/en/copilot/concepts/billing/copilot-requests)
- [OpenAI Help: how prepaid billing works](https://help.openai.com/en/articles/8264644-how-does-prepaid-billing-work)
- [Clay: pricing](https://www.clay.com/pricing)
- [Zapier: pricing](https://zapier.com/pricing)
- [Lindy: pricing](https://www.lindy.ai/pricing)

*Last checked November 28, 2026. Written by Chris Wells, **lowob**.*
