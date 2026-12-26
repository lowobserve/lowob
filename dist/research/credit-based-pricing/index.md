# Credit-Based Pricing: How to Design AI Credits That Sell

Source: https://lowob.com/research/credit-based-pricing/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-13
Updated: 2026-12-23
Function: Revenue

> Summary: How to design a credit system for an AI product: credit value, rates per action, rollover, packs vs pay-as-you-go, caps and billing, with 7 vendor examples.

**Credit-based pricing sells customers a prepaid unit, the credit, and each AI action uses up a published number of them. To design one, decide seven things: what a credit is worth, how many credits each action costs, whether unused credits expire, how packs, subscriptions and pay-as-you-go compare, what happens when the balance hits zero, how you'll change rates, and what your billing system has to track. On December 13, 2026, published prices ran from $0.005 a credit at Salesforce to data credits from $0.05 at Clay.**

**IN SHORT:** Credits solve a problem for the seller, since one pool can cover a cheap answer and an expensive agent run, priced differently, without a new line on the invoice for each. For the buyer they create one, because the unit hides the price of the work. In **lowob**'s view the better designs make the conversion easy (a credit pegged to a dollar, or an action that costs a round number), publish the rate per action, say plainly what expires, and put a cap or an alert in front of the customer before the bill does. The buyer's side of the same system is in [AI credits explained](https://lowob.com/research/ai-credits-explained/).

This page is for the seller, meaning a founder, product lead or finance owner who's building a credit system. If you're the buyer trying to read someone else's, start with [AI credits explained](https://lowob.com/research/ai-credits-explained/), the hub for this series, and the per-action numbers in [AI credit cost benchmarks](https://lowob.com/research/ai-credit-cost-benchmarks-2027/).

**Correction, December 21, 2026:** The Figma credit prices on this page and in its charts are its March 2026 launch prices, and they're out of date. On August 25, 2026 [Figma raised the credits in each pack at the same cost](https://help.figma.com/hc/en-us/articles/42614902212887), by 2x on Professional and 1.6x on Organization and Enterprise, and it now shows prices only to account admins.

## Key facts

| Fact | Detail |
| --- | --- |
| Adoption | 29% of about 230 B2B software and AI companies use AI credits; 33% plan to within 6 to 12 months ([Growth Unhinged](https://www.growthunhinged.com/p/the-state-of-b2b-monetization-in-2026), survey April to May 2026) |
| Lowest list price seen | Salesforce Flex Credit, $500 per 100,000 ($0.005); one action is 20 credits ([Salesforce](https://www.salesforce.com/agentforce/pricing/), checked December 13, 2026) |
| Dollar-pegged design | GitHub AI Credits: included credits equal the seat price in dollars, $19 Business and $39 Enterprise ([GitHub](https://github.blog/news-insights/company-news/github-copilot-is-moving-to-usage-based-billing/), page copy dated December 1, 2026) |
| Pack vs pay-as-you-go | Microsoft $200 per 25,000 credits ($0.008) vs $0.01 pay-as-you-go; HubSpot $10 per 1,000 for both ([Microsoft](https://www.microsoft.com/en-us/microsoft-365/copilot/pricing/copilot-studio), [HubSpot](https://www.hubspot.com/products/artificial-intelligence/credits), checked December 13, 2026) |
| Rollover | Salesforce: none into the next term. HubSpot: expire monthly. Lovable: monthly plan credits roll over for a limited time ([Lovable](https://docs.lovable.dev/introduction/plans-and-credits), checked December 13, 2026) |
| Billing system rule | Stripe credit grants don't expire unless you set an expiry date, and apply only to metered prices ([Stripe](https://docs.stripe.com/billing/subscriptions/usage-based/billing-credits), checked December 13, 2026) |

## What is credit-based pricing, and why do AI companies use it?

Credit-based pricing is a model where the customer buys or receives a balance of credits, and the product deducts credits each time it does billable work. The credit is the seller's own currency. A rate card (the published list of how many credits each action costs) turns it into a price per action.

Stripe's billing documentation defines billing credits as prepaid or promotional usage credit given to a customer through a "credit grant", kept separate from the invoice balance and from cash balances ([Stripe](https://docs.stripe.com/billing/subscriptions/usage-based/billing-credits)). That separation matters later. Stripe's rules tie a credit to usage of your own products, as the billing-system section below sets out.

AI companies use credits because their actions don't cost the same to serve. Salesforce sells one pool of Flex Credits that covers actions, prompts, translations and voice, with a standard action at 20 credits and a voice action at 30 ([Salesforce](https://www.salesforce.com/agentforce/pricing/)). So there's one balance with several prices underneath it, and a new feature can get a rate on the card instead of a new SKU.

It's spreading. In Kyle Poyar's Growth Unhinged survey of about 230 B2B software and AI companies, run April to May 2026, 29% use AI credits and another 33% plan to within 6 to 12 months ([Growth Unhinged](https://www.growthunhinged.com/p/the-state-of-b2b-monetization-in-2026)). The newsletter is sponsored by Metronome, the Stripe product that Stripe recommends for prepaid credits.

Credits aren't for every product. If your AI does one thing at a roughly even cost, charge for that thing directly, per document or per resolution, and skip the conversion step. Credits are worth the extra complexity when you have three or more actions with costs far apart, or when you expect to add features faster than you can reprice. The wider choice between seats, usage, credits and outcomes is covered in [how to price an AI product](https://lowob.com/research/how-to-price-an-ai-product/) and [hybrid pricing for AI](https://lowob.com/research/what-is-hybrid-pricing-for-ai/).

## Should a credit be worth a fixed dollar amount or an abstract unit?

Peg it to a dollar if you can. The buyer has no conversion to do, finance can read the invoice, and the rate card reads like a price list.

GitHub went furthest. Its AI Credits are used up by tokens at each model's published API rate, and the included credits equal the seat price in dollars: $19 on Business, $39 on Enterprise ([GitHub](https://github.blog/news-insights/company-news/github-copilot-is-moving-to-usage-based-billing/)). One GitHub AI Credit costs $0.01.

Salesforce uses an abstract unit but makes it easy to convert. At $0.005 a credit, one 20-credit action is $0.10, and a buyer can hold that number in their head. That's the minimum bar for an abstract credit, where at least one common action lands on a round dollar figure.

Abstract units do give you room as the seller, since you can change what a credit buys without changing what it costs, and you can run two currencies for two kinds of cost. Clay does this, with Actions and Data credits as separate balances. Its plan cards list Launch at 15,000 actions and 2,500 data credits for $167 a month, data credits from $0.05 and actions from under $0.01 ([Clay](https://www.clay.com/pricing), checked December 13, 2026). What that room costs you is trust, because buyers know the unit can move under them, and two currencies double the reading.

Lovable shows what happens when a unit gets redefined. When it changed its credit system, it converted old balances at $0.25 a credit on Pro and $0.50 on Business ([Lovable](https://docs.lovable.dev/introduction/plans-and-credits)). Those rates match what the plans work out to, since Pro is $25 a month and Business $50, each with 100 monthly credits ([Replit vs Lovable pricing](https://lowob.com/research/replit-vs-lovable-pricing/)), so a customer could check the conversion against what they were already paying.

![Bar chart of list price per credit on December 13, 2026: Salesforce $0.005, Microsoft $0.008 in a pack and $0.010 pay-as-you-go, HubSpot $0.010 and Clay data credits from $0.05. Dashed bars show Figma's March 2026 launch prices of $0.024 and $0.030, which have since changed.](https://lowob.com/assets/research/batch-d/credit-based-pricing-1.svg)

*Chart:* ***lowob*** *RESEARCH. Source: Salesforce, Microsoft, HubSpot, Figma and Clay pricing pages (checked Dec 13, 2026). Figma's are March 2026 launch prices, since changed. Each credit buys different work, so price per credit doesn't compare across vendors; see [cost per action](https://lowob.com/research/ai-credit-cost-benchmarks-2027/). Lovable's $0.25 and $0.50 are conversion rates, so they're left off. PAYG means pay-as-you-go.*

The per-credit prices in the chart, with the arithmetic:

| Vendor | Unit | Price per credit (USD) | Basis |
| --- | --- | --- | --- |
| Salesforce | Flex Credit | 0.005 | $500 / 100,000 |
| Microsoft | Copilot Credit (pack) | 0.008 | $200 / 25,000 |
| Microsoft | Copilot Credit (pay-as-you-go) | 0.01 | Published |
| HubSpot | HubSpot credit | 0.010 | $10 / 1,000 |
| Figma | AI credit (subscription, March 2026 launch price, since changed) | 0.024 | $120 / 5,000 |
| Figma | AI credit (pay-as-you-go, March 2026 launch price, since changed) | 0.030 | $150 / 5,000 |
| Clay | Data credit | from 0.05 | Published "start at" price |
| Lovable | Credit (conversion rate) | 0.25 Pro / 0.50 Business | Conversion of old balances, not a list price |

## How many credits should each action cost?

Price each action from its cost to serve plus your margin, round to a credit count people can remember, and then publish the card.

The vendors' rate cards show how wide the spread can be inside one product. Microsoft charges from 1 credit for a classic answer up to 10 credits per 1,000 tokens for premium AI tools ([Microsoft Learn](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management)). HubSpot runs from 10 credits for a data agent response or a nurture email up to 1,000 for a content piece ([HubSpot](https://www.hubspot.com/products/artificial-intelligence/credits)). Lovable prices by complexity, for example 0.50 credits for a color change and 2.00 for a landing page with images, with Plan mode at 1 credit per message ([Lovable](https://docs.lovable.dev/introduction/plans-and-credits)).

Variable pricing like Lovable's is honest about cost but harder to predict, while a fixed count per action, like HubSpot's, is easy to budget and puts the cost risk on you. Which one to pick depends on how much your cost per action swings. If the expensive run costs ten times the cheap one and you can't tell in advance which you'll get, a fixed rate either overcharges the cheap run or loses money on the costly one.

There are two smaller choices that build trust. Clay doesn't charge for enrichments that return nothing, and a customer who brings their own API key skips data credits, though each run still counts as an action ([Clay](https://www.clay.com/pricing)). Both tell the buyer that the meter tracks value delivered. For how to define the event you count, see [usage-based billing meter design](https://lowob.com/research/usage-based-billing-meter-design/).

Here's an illustrative rate sheet built that way. The credit is pegged at $0.01, like GitHub's dollar-based design, and the cost to serve each action is **lowob**'s assumption, which no vendor published.

| Action | Credits charged | Price to customer | Assumed cost to serve | Gross margin |
| --- | --- | --- | --- | --- |
| Short answer | 2 | $0.02 | $0.004 | 80% |
| Research task | 25 | $0.25 | $0.07 | 72% |
| Agent workflow run | 100 | $1.00 | $0.35 | 65% |

Gross margin is (price minus cost) divided by price. Short answer: ($0.02 − $0.004) ÷ $0.02 = 80%. Research task: ($0.25 − $0.07) ÷ $0.25 = 72%. Agent run: ($1.00 − $0.35) ÷ $1.00 = 65%.

![In this illustrative rate sheet, the agent run earns the least margin. Bar chart of gross margin per action at $0.01 a credit: short answer 80%, research task 72%, agent workflow run 65%. Costs are assumed.](https://lowob.com/assets/research/batch-d/credit-based-pricing-3.svg)

*Chart:* ***lowob*** *RESEARCH. Source:* ***lowob*** *worked example (illustrative). Cost to serve is an assumption made for the example.*

In this example the heaviest action earns the thinnest margin, because the assumed cost to serve goes up about 88 times from a short answer to an agent run while the price only goes up 50 times. That's why it makes sense to price the agent run with the most care, and to recheck it each time the model underneath changes cost. The margin target itself is covered in [how to price an AI product](https://lowob.com/research/how-to-price-an-ai-product/).

## Should credits roll over or expire?

Let paid credits live long enough that a customer never feels robbed, and expire free or promotional credits on a clear date. Salesforce, Microsoft and HubSpot don't carry unused credits into the next term or month, while Lovable and Clay let some carry over. At Lovable, bought top-ups last longer than plan credits.

| Vendor | Allowance period | Unused allowance | Bought credits |
| --- | --- | --- | --- |
| Salesforce | Contract term | Doesn't carry into the next term | Same rule |
| Microsoft | Monthly packs; annual P3 pre-purchase | Doesn't roll over to the next month | P3 credits expire at the end of the annual term |
| HubSpot | Monthly | Expires each month | Packs follow the monthly reset |
| Lovable | Monthly plus daily | Monthly plan credits roll over: expire 2 months after issue (monthly plans) or 1 month after the annual period (annual); daily credits don't | Top-ups last 12 months from purchase |
| Clay | Monthly | Data credits roll over, but the page gives conflicting limits; actions reset | Top-ups at a 30% premium |
| Figma | Monthly, per seat | Not stated on the page read | Subscription pool or pay-as-you-go |
| Stripe credit grants (billing system) | Set by you | No expiry unless you set one | Same |

Sources: [Salesforce](https://www.salesforce.com/agentforce/pricing/), [Microsoft Copilot Credits Guide](https://www.microsoft.com/licensing/guidance/CopilotCreditsGuide), [HubSpot Knowledge Base](https://knowledge.hubspot.com/account-management/understand-hubspot-credits-and-billing), [Lovable](https://docs.lovable.dev/introduction/plans-and-credits), [Clay](https://www.clay.com/pricing), [Figma](https://www.figma.com/blog/updates-to-ai-credits-in-figma/), [Stripe](https://docs.stripe.com/billing/subscriptions/usage-based/billing-credits); all checked December 13, 2026.

Clay shows what can go wrong here. Its plan table says Flex keeps up to 1 month of credits and Launch and Growth keep 15% of annual credits. Its FAQ says Launch and Growth can build up to 2× the monthly amount, and Enterprise can roll over up to 15% of prior-year credits when renewing at an equal or higher commitment ([Clay](https://www.clay.com/pricing)). Whichever is right, a buyer reading both can't tell, so write your rule once and link to it from everywhere else.

Lovable's design suits lumpy usage. Plan credits roll over while the subscription is active, with a fixed life, and top-ups get a year, so a customer who has a quiet month loses nothing and the seller still clears old balances on a known schedule.

Expiry rules go into the billing system as dates. In Stripe, a grant has an effective date and an optional expiry date, and when several grants apply Stripe uses them in this order: priority, then earliest expiry, then promotional before paid, then earliest effective date, then earliest created ([Stripe](https://docs.stripe.com/billing/subscriptions/usage-based/billing-credits)). Using the soonest-to-expire credits first is in the buyer's favor, so say on your pricing page that you do it. The buyer-side rules for 12 vendors are in [do AI credits roll over?](https://lowob.com/research/do-ai-credits-roll-over/). How unused prepaid credits are treated in your accounts is a question for your accountant, and this page doesn't cover it.

## How should packs, subscriptions and pay-as-you-go be priced against each other?

Charge more for flexibility and less for commitment, and keep the gap small enough that pay-as-you-go is still a fair safety valve. On published prices the gap runs from zero to 30%.

![Bar chart of what credits cost outside the plan or pack: the same at HubSpot, 25% more at Microsoft and 30% more at Clay. A dashed bar shows Figma's 25% gap at its March 2026 launch prices, which have since changed.](https://lowob.com/assets/research/batch-d/credit-based-pricing-2.svg)

*Chart:* ***lowob*** *RESEARCH. Source: HubSpot credits, Microsoft Copilot Studio pricing and Copilot Credits Guide, Figma AI credits blog, Clay pricing (checked Dec 13, 2026). Microsoft: $0.01 vs $0.008. Figma: $0.030 vs $0.024 at its March 2026 launch, since changed.*

Vendors use that gap differently.

- **Microsoft** sells a 25,000-credit monthly pack for $200 ($0.008 a credit) and pay-as-you-go at $0.01, 25% more. Its P3 annual pre-purchase adds a discount ladder from 5% at 300,000 credits to 20% at 300 million ([Microsoft Copilot Credits Guide](https://www.microsoft.com/licensing/guidance/CopilotCreditsGuide)).
- **HubSpot** charges $10 per 1,000 credits for packs and the same $0.010 for usage beyond them. Packs buy headroom against the account limit, with no discount ([HubSpot](https://www.hubspot.com/products/artificial-intelligence/credits)).
- **Figma**, at its March 11, 2026 launch prices (since changed), sold a shared monthly AI credits subscription (5,000 for $120, 7,500 for $180, 10,000 for $240) and pay-as-you-go up to a spending limit (5,000 for $150, 7,500 for $225, 10,000 for $300). That's $0.024 against $0.030 a credit ([Figma](https://www.figma.com/blog/updates-to-ai-credits-in-figma/)).
- **Clay** prices top-ups at a 30% premium on its Flex, Launch and Growth plans, and annual billing saves 10% ([Clay](https://www.clay.com/pricing)).
- **Salesforce** offers three ways to buy one credit: Pre-Purchase (pay upfront), Pre-Commit (billed monthly in arrears with a true-up at term end) and PayGo, and bills overage at the contracted rate ([Salesforce](https://www.salesforce.com/agentforce/pricing/)).

Here's a pack design in the same illustrative rate sheet. Pay-as-you-go is $0.01 a credit. A 10,000-credit pack would cost $100 at that rate, so pricing it at $90 is 10% off ($0.009 a credit). Pay-as-you-go is then ($0.010 − $0.009) ÷ $0.009 = 11% above the pack rate, against 25% at Microsoft. A customer running 500 agent workflow runs a month uses 50,000 credits: $500 on pay-as-you-go or $450 in five packs. At the pack price the agent run sells for $0.90, and its margin falls from 65% to ($0.90 − $0.35) ÷ $0.90 = 61%.

With a small gap like that, pay-as-you-go doesn't feel like a penalty. A 25% to 30% gap pushes customers into commitments, which helps forecasting, but it also makes every overage feel like a fine. It comes down to whether you'd rather have predictable revenue or happy heavy users in year one. Salesforce's flat overage at the contracted rate sits at one end, and Clay's 30% top-up premium sits at the other.

## What happens when a customer runs out?

Decide this before you launch, and put the switch in the customer's hands. At zero, the vendors read for this page do one of three things, which are to keep billing, pause, or let an admin choose.

- **Keep billing.** Salesforce bills usage beyond the entitlement at the contracted rate, with no overage penalty ([Salesforce](https://www.salesforce.com/agentforce/pricing/)).
- **Pause.** HubSpot sets the account limit at monthly credits plus 50%. At the limit, features that use credits pause until the next reset unless auto-upgrade is on, and billing contacts get alerts at 75%, 85% and 90% ([HubSpot Knowledge Base](https://knowledge.hubspot.com/account-management/understand-hubspot-credits-and-billing)). Microsoft blocks agents once a tenant reaches 125% of prepaid capacity, unless a pay-as-you-go plan is attached ([Microsoft Learn](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management)). At Lovable, building stops, AI features in deployed apps stop and Cloud-backed apps pause ([Lovable](https://docs.lovable.dev/introduction/plans-and-credits)).
- **Admin's choice.** GitHub lets admins set budgets at enterprise, cost center and user level, and choose whether to allow overage or cap it ([GitHub](https://github.blog/news-insights/company-news/github-copilot-is-moving-to-usage-based-billing/)).

For business buyers, letting the admin choose is the design to copy. A hard stop that takes down a customer's live app is the most expensive outcome for both sides, because the customer's own users see it. Lovable softens one edge of this with a check-in that pauses a Build message at 20 credits by default, so one long request stops for a check before it spends more.

Alerts should fire before the money does, and HubSpot's 75%, 85% and 90% steps are a fair default. The buyer-side view of overage is in [AI credit overages explained](https://lowob.com/research/what-are-ai-credit-overages/), and forecasting a pool month by month is in [AI credit burndown](https://lowob.com/research/ai-credit-burndown/).

## How do you change a credit rate without breaking trust?

Give notice and show customers what the change does to their own bill, and if balances move to a new unit, convert them at a published rate. In **lowob**'s view, a surprise costs more trust than the new price does.

Figma launched its AI credits subscription on March 11, 2026 and started enforcing seat credit limits on March 18, 2026, a week later. The post says plainly that Figma will enforce all seat credit limits ([Figma](https://www.figma.com/blog/updates-to-ai-credits-in-figma/)). Customers had a way to buy more before the limit bit. The page doesn't show when it was published, so the actual notice period can't be counted from it.

Lovable converted old balances into the new credit at stated rates, $0.25 a credit on Pro and $0.50 on Business ([Lovable](https://docs.lovable.dev/introduction/plans-and-credits)). When the rate is published, a customer can check that nothing was taken.

Put a date on the rate card too. If a customer can't see what an action cost last month, they can't tell whether you changed it. For notice periods, shadow bills and grandfathering when you move customers onto a new model, see [seat to usage pricing migration](https://lowob.com/research/seat-to-usage-pricing-migration/).

## What does your billing system need to support credits?

It needs a ledger of grants with dates, a meter that reports usage, rules for which balance burns first, and a view the customer can check. Stripe's documentation shows the constraints a team billing on Stripe will meet.

- **Metered prices only.** Stripe credit grants apply only to metered prices that report usage through Meters. They don't apply to licensed (seat) prices, one-off invoices or setup fees.
- **Dates and expiry.** Grants can have an effective date and an expiry date. Credits don't expire unless you set the expiry field.
- **Burn order.** Stripe picks which grant to use first, starting with the priority you set and then the earliest expiry. The full order is in the section on expiry above.
- **Timing.** Grants apply after discounts and before tax, and only when an invoice is finalized. A customer can hold at most 100 unused grants. Grants sit on an append-only ledger.
- **Allowed uses.** Stripe allows credits for prepayment and for free promotional credit, usually with an expiry. It prohibits using them as gift cards, as stored value not tied to your own products, to pay third parties, or linked to digital wallets.

All from [Stripe's billing credits documentation](https://docs.stripe.com/billing/subscriptions/usage-based/billing-credits). Those are Stripe's own platform rules, and other billing systems set their own.

Two things follow from those rules. Because credits apply at invoice finalization, the balance a customer sees mid-month is best taken from your meter, so you'll want to build that view yourself. And because grants don't cover seat prices, a hybrid plan (seat plus credits) needs the seat billed one way and the credits another. Stripe also names Metronome, now part of Stripe, as its recommended platform for prepaid credits and credit burndown ([Stripe](https://docs.stripe.com/billing/subscriptions/usage-based)). Other options are compared in [usage-based billing platforms](https://lowob.com/research/usage-based-billing-platforms/).

## Which credit designs should you copy?

Copy the specific feature that fits your buyer.

| Design | Vendor | Copy it if |
| --- | --- | --- |
| Credit pegged to a dollar; included credits equal the seat price | GitHub | Your buyers are finance-led and you bill model usage at a known rate |
| Abstract credit where one action is a round number ($0.10) | Salesforce | You need room to add features but want a price a buyer can remember |
| Pack price equal to overage price | HubSpot | You want packs to set the limit without discounting |
| Volume discount ladder for annual prepayment, 5% to 20% | Microsoft | You sell to large accounts that want to prepay for a year |
| Plan credits that roll over with a fixed life; top-ups last 12 months | Lovable | Your usage is lumpy month to month |
| No charge when an action returns nothing | Clay | Your actions can fail through no fault of the customer |
| Admin chooses cap or overage, budgets per user | GitHub | Your buyer has many users and one budget owner |

Clay also shows what to watch for, which is rollover rules that disagree on the same page and prices that depend on the billing period. Its FAQ quotes monthly billing ($185 Launch, $495 Growth) while the plan cards showed annual rates ($167 and $446) ([Clay](https://www.clay.com/pricing), checked December 23, 2026).

## What lowob would do

1. Peg the credit to a dollar, or make the most common action cost a round amount.
2. Build the rate card from cost to serve plus a margin floor, and price the heaviest action with the most care.
3. Let paid credits roll over for at least one period with a fixed expiry date, and use soonest-to-expire credits first.
4. Keep pay-as-you-go about 10% to 25% above the pack rate, and say which you chose and why. That range is **lowob**'s judgment, not a benchmark. The low end is the example above and the top is what Microsoft charges.
5. Ship alerts at 75%, 85% and 90%, and let the admin choose between a cap and overage.
6. Date every version of the rate card, and convert old balances at a published rate when you change it.

Test the price on new customers before you move existing ones over. The [AI pricing calculator](https://lowob.com/research/ai-pricing-calculator/) runs the margin math for your own numbers.

## Common questions

### What is credit-based pricing?

Credit-based pricing is a model where customers buy or receive a balance of credits, and each action in the product uses up a published number of them. A rate card turns the credit into a price per action.

### How do credits work in software pricing?

The customer holds a balance. Each billable action deducts credits at the rate on the card. When the balance runs out, the product either bills overage, pauses, or lets an admin choose, depending on the seller's rules.

### How much should one AI credit cost?

There's no standard. Published list prices on December 13, 2026 ran from $0.005 at Salesforce to data credits from $0.05 at Clay. Peg yours to something easy, such as $0.01, and set the credits per action from your cost to serve.

### How do you sell AI credits?

Include a pool with the plan, sell packs or a subscription for more, and offer pay-as-you-go as a safety valve. Publish the rate per action and the expiry rule on the pricing page.

### What is an AI credit model?

An AI credit model is another name for credit-based pricing in AI products, where a prepaid pool of credits covers several AI features at different rates. Salesforce, Microsoft, HubSpot, Clay and Lovable publish how theirs work, and Figma sells credits too but no longer publishes the price.

### Should AI credits expire?

Paid credits should last long enough to survive a quiet month. Lovable lets plan credits roll over for a fixed time and gives top-ups 12 months. Promotional credits usually carry an expiry, which Stripe's rules allow.

### Should pay-as-you-go cost more than a credit pack?

Usually, but not always. Of the three vendors here with current published prices for both, Microsoft charges 25% more for pay-as-you-go and Clay 30% more for top-ups, while HubSpot charges the same. Figma's gap was 25% at its March 2026 launch prices, which it has since changed.

### Can Stripe handle prepaid credits?

Yes, through credit grants on metered prices. Grants don't apply to seat prices, one-off invoices or setup fees, and a customer can hold at most 100 unused grants. Stripe recommends Metronome for prepaid credits and burndown.

### What happens when a customer runs out of AI credits?

It depends on the design. Salesforce bills overage at the contracted rate, HubSpot pauses features at its account limit, Microsoft blocks agents at 125% of prepaid capacity without pay-as-you-go, and GitHub lets admins choose.

## Next move

This week, write your rate card on one page, with the credit value, credits per action, cost to serve, margin, expiry rule and what happens at zero. If any line is hard to write, that's the one your customers will ask about. The buyer's side of the same system is in [AI credits explained](https://lowob.com/research/ai-credits-explained/).

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=batchd-bd-03)

[Book **lowob** READ](https://lowob.com/contact/?offer=read&source=batchd-bd-03) for an audit that covers your credit design and rate card before it goes live. It starts with a free one-hour consultation.

Building a billing or pricing tool that belongs here? [Suggest it for review](mailto:chris@lowob.com?subject=Tool%20review).

## Sources

- [Stripe Docs: Billing credits](https://docs.stripe.com/billing/subscriptions/usage-based/billing-credits) (checked December 13, 2026)
- [Stripe Docs: Usage-based billing](https://docs.stripe.com/billing/subscriptions/usage-based) (checked December 13, 2026)
- [Growth Unhinged: The state of B2B monetization in 2026](https://www.growthunhinged.com/p/the-state-of-b2b-monetization-in-2026) (sponsored by Metronome; checked December 13, 2026)
- [Salesforce: Agentforce pricing](https://www.salesforce.com/agentforce/pricing/) (checked December 13, 2026)
- [Microsoft: Copilot Studio pricing](https://www.microsoft.com/en-us/microsoft-365/copilot/pricing/copilot-studio) (checked December 13, 2026)
- [Microsoft: Copilot Credits Guide](https://www.microsoft.com/licensing/guidance/CopilotCreditsGuide) (checked December 13, 2026)
- [Microsoft Learn: Copilot Studio billing rates and management (updated November 24, 2026)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management) (checked December 13, 2026)
- [HubSpot: HubSpot Credits](https://www.hubspot.com/products/artificial-intelligence/credits) (checked December 13, 2026)
- [HubSpot Knowledge Base: Understand HubSpot Credits and billing](https://knowledge.hubspot.com/account-management/understand-hubspot-credits-and-billing) (checked December 13, 2026)
- [GitHub Blog: GitHub Copilot is moving to usage-based billing](https://github.blog/news-insights/company-news/github-copilot-is-moving-to-usage-based-billing/) (page copy dated December 1, 2026)
- [Figma Blog: Updates to AI credits in Figma](https://www.figma.com/blog/updates-to-ai-credits-in-figma/) (checked December 13, 2026; publication date not shown)
- [Clay: Pricing](https://www.clay.com/pricing) (checked December 23, 2026)
- [Lovable Docs: Plans and credits](https://docs.lovable.dev/introduction/plans-and-credits) (checked December 13, 2026)

Last checked December 13, 2026, with Clay and Figma checked again December 23, 2026. Written by **lowob** RESEARCH.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Credit-Based Pricing: How to Design AI Credits That Sell. **lowob**. Published December 13, 2026, updated December 23, 2026. [https://lowob.com/research/credit-based-pricing/](https://lowob.com/research/credit-based-pricing/)

BibTeX

```
@online{lowob2026creditbasedpricing,
  author  = {{lowob RESEARCH}},
  title   = {Credit-Based Pricing: How to Design AI Credits That Sell},
  year    = {2026},
  publisher = {lowob RESEARCH},
  url     = {https://lowob.com/research/credit-based-pricing/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added Lovable's plan prices next to its credit conversion rates and corrected the list of vendors whose credits don't roll over.
- December 23, 2026: Marked every Figma price as its March 2026 launch price, took Figma out of the current pay-as-you-go comparison and rechecked Clay's prices.
- Dec 21, 2026: Added a correction: Figma prices are out of date.
- December 13, 2026: First published.
