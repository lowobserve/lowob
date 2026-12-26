# Lago Review (2027)

Source: https://lowob.com/synapse/tools/lago/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-08
Updated: 2026-12-24

> Summary: Lago is free to self-host in 2027; its Launch cloud plan takes 0.7% of billings after the first $100,000. Worked cost at $2 million billed, and watch-outs.

Lago is free to self-host under AGPLv3, and its Launch cloud plan charges 0.7% of processed billings after the first $100,000 plus $20 per million events after the first 5 million, checked December 14, 2026.

**Verdict:** Buy Lago if you want usage billing you can host yourself, with code you can read. It's **lowob**'s open-source pick for usage billing, but skip it if nobody on your team can own uptime for software your revenue depends on.

**lowob take:** Lago is the one usage-billing tool here with a self-hosted edition, which matters in a category where Metronome, Orb and m3ter all changed owners. On Launch, which is by request, you get the free allowances once and not every month. Before you assume the free edition covers commitments and real-time wallet balances, check Lago's docs for which features need a premium license.

## Key facts

| Category | Usage billing you control |
| --- | --- |
| **lowob** verdict | Open-source pick for usage billing you control |
| Best for | Teams that want control over usage billing logic. |
| Pricing | Self-hosted: free (AGPLv3). Launch: 0.7% of billings after the first $100,000, by request. Scale: from 0.6%, $12,000 a year minimum. Checked Dec 14, 2026. |
| What sets the bill | Processed billings and accepted events |
| Watch out for | Self-hosting billing means owning reliability for revenue-critical code. Launch allowances are one-time. |
| Notes | Open source; cloud Launch plan by request |
| Website | [www.getlago.com](https://www.getlago.com) |
| Last reviewed | Dec 14, 2026 |

## Lago pricing in 2027

Prices come from [Lago's pricing page](https://getlago.com/pricing), checked December 14, 2026. Prices exclude tax unless noted.

| Plan | Price | Billing | What it includes |
| --- | --- | --- | --- |
| Self-hosted | $0 | None | AGPLv3 edition in your VPC or on premises; you operate it |
| Launch | 0.7% of processed billings | Usage; no minimum; by request | First $100,000 of billings and first 5 million events free, one time; then $20 per million events; email support |
| Scale | from 0.6% of processed billings | Annual, $12,000 minimum | Custom roles, Okta SSO, audit logs, named solutions engineer; event rates set in the agreement |
| Enterprise | Custom | Contract | Cloud, VPC or on premises; custom workflows, SLAs |

**Free option:** The self-hosted AGPLv3 edition is free forever. Launch also gives you the first $100,000 of billings and first 5 million events free, but only once.

**What sets the bill:** Accepted production events and processed billings, meaning the invoice value Lago handles.

**Worked cost:** A company billing $2 million a year through Launch with 60 million events: 0.7% × ($2,000,000 − $100,000) = $13,300, plus (60 − 5) × $20 = $1,100. About $14,400 in year one and $15,200 in year two, once the one-time allowances are used. At that size Scale, from 0.6% with a $12,000 minimum, is worth quoting.

**Minimum:** Scale: $12,000 a year. Launch: none.

**Who it fits:** Usage-based SaaS and AI companies that want open-source metering and billing. If your subscriptions are very simple, you may not need it.

Before choosing self-hosted, list the features you need against Lago's premium license, and get the Scale event rate in writing. [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=synapse-pricing)

## Watch-outs in Lago's terms

- The Launch allowances ($100,000 of billings, 5 million events) come once, so they don't reset each month or year.
- You can't just sign up for Launch yet, since it's "Request access". Lago's page says a free sandbox and online signup are coming soon.
- Lago's docs mark minimum commitments and the real-time wallet balance as premium-license features, so you don't get them in the free edition.
- Custom roles, Okta SSO and audit logs start on Scale.
- If you self-host, your team owns uptime, upgrades and security for the system that produces your invoices. Self-hosted Lago also sends basic product analytics by default, which you can turn off, according to [its README](https://github.com/getlago/lago/blob/main/README.md).

## What Lago is

Lago is an open-source billing platform for usage-based and hybrid pricing. It does metering, invoicing and plan management, and you can host it yourself.

In **lowob**'s stack map it sits under [billing, pricing and payments](https://lowob.com/synapse/stack/billing-pricing-and-payments/), part of the governance layer. The category covers usage metering and subscriptions, and three of its independents changed owners in 2026.

## Where it sits in lowob's picks

It's the open-source pick for usage billing you control in [**lowob** top picks for 2027: run and govern](https://lowob.com/research/lowob-top-picks-2027-ai-governance/). It's the one usage-billing tool **lowob** has reviewed that you can run yourself, and it publishes its cloud rate too.

## Alternatives to Lago

- [**Stripe**](https://lowob.com/synapse/tools/stripe/): top pick for payments, subscriptions and usage metering, for companies selling online, including AI products billed on usage.
- [**Metronome**](https://lowob.com/synapse/tools/metronome/): Best for complex usage-based billing. Now owned by Stripe.
- [**Orb**](https://lowob.com/synapse/tools/orb/): Best for flexible usage pricing and billing. Now owned by Adyen.
- [**m3ter**](https://lowob.com/synapse/tools/m3ter/): Best for usage-based pricing for B2B. Now owned by Salesforce.

Also in this category, without a **lowob** review yet: Chargebee, Recurly. Each is listed in [billing, pricing and payments](https://lowob.com/synapse/stack/billing-pricing-and-payments/).

Side by side: [Stripe Billing vs Metronome vs Orb vs m3ter vs Lago for AI companies](https://lowob.com/synapse/compare/stripe-billing-vs-metronome-vs-orb-vs-m3ter-vs-lago/).

## Where lowob RESEARCH covers Lago

- [Usage-Based Billing Platforms Compared: Metronome, Orb, Stripe Billing and More](https://lowob.com/research/usage-based-billing-platforms/)
- [AI Pricing and Billing Tools Going Into 2027: Who Owns What After the Metronome, Orb and m3ter Deals](https://lowob.com/research/ai-pricing-and-billing-tools/)
- [The Top 100 Fintech and Payments Companies for 2027](https://lowob.com/research/top-100-fintech-companies-2027/)
- [The Top 100 AI Tools for Go-to-Market Teams in 2027](https://lowob.com/research/top-100-ai-gtm-tools-2027/)
- [AI Pricing in 2027: The Seat Survives, the Meter Takes Over](https://lowob.com/research/ai-pricing-2027/)

## Common questions

**What does Lago cost?** Self-hosting is free under AGPLv3. On Lago Cloud, Launch is 0.7% of processed billings after the first $100,000, plus $20 per million events after the first 5 million; Scale starts at 0.6% with a $12,000 annual minimum. Checked December 14, 2026.

**Is Lago open source?** Yes, under AGPLv3. Some features, including minimum commitments and the real-time wallet balance, need a premium license according to Lago's docs.

**What is the risk of self-hosting Lago?** The risk is that your team owns reliability, upgrades and security for billing, which is code your revenue depends on.

**Lago or Stripe?** Stripe is the top pick for payments, subscriptions and usage metering for companies selling online. Lago is the open-source pick for teams that want to control the billing logic and where it runs. Lago's cloud plan isn't the cheaper one, though. At $200,000 a month in billings and 50 million events, **lowob**'s [billing platform comparison](https://lowob.com/research/usage-based-billing-platforms/) puts Stripe Billing at $16,800 a year, assuming no event fee, and Lago Launch at $28,800.

This tool also has a card in the [groundcontrol directory](https://lowob.com/research/ground-control/directory/#pick-lago-synapse), alongside every vendor, event and funding listing **lowob** tracks. Know a tool **lowob** should review? [Suggest it for review](mailto:chris@lowob.com?subject=Tool%20review%3A%20Lago).

Reviews are editorial. Prices are checked on the vendor's own page and dated. [How **lowob** reviews tools](https://lowob.com/how-we-review/).

Want Lago wired into the rest of the stack? A **lowob** SYNAPSE audit starts from $1,000, set by scope on a free one-hour consultation. [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-lago)

## Sources

- [Lago: pricing](https://getlago.com/pricing), checked December 14, 2026
- [Lago Docs: commitments](https://getlago.com/docs/guide/plans/commitment), checked December 14, 2026
- [Lago Docs: wallets and prepaid credits](https://getlago.com/docs/guide/wallet-and-prepaid-credits/overview), checked December 14, 2026
- [Lago official site](https://www.getlago.com)
- [**lowob** top picks for 2027: run and govern](https://lowob.com/research/lowob-top-picks-2027-ai-governance/)

**lowob** SYNAPSE · free tool

### Build your 2027 stack.

Ten questions, a starting stack and a 30-day plan, with the tools **lowob** picks for each job. Free, and nothing you type leaves your browser unless you send it to **lowob**.

[Build my stack →](https://lowob.com/synapse/builder/?source=stack-box)
