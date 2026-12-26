# Seat-Based Pricing: How It Works and Where AI Breaks It

Source: https://lowob.com/research/what-is-seat-based-pricing-for-ai/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-09-18
Updated: 2026-12-14
Function: Revenue

> Summary: Seat-based pricing charges a fixed fee per named user. See dated AI seat prices, what each seat includes, and the usage level where a flat $20 seat loses money.

**Seat-based pricing charges a fixed fee for each named user per period, the same whether that person uses the product all day or never logs in. It's also called per-seat or per-user pricing. The model holds up when every user costs the vendor about the same to serve. AI usage doesn't behave that way: in the illustrative example on this page, a $20 seat priced against API list rates breaks even at 333 tasks a month, and 11 of the 26 products in this site's AI Pricing Index now pair the seat with a meter.**

**IN SHORT:** A seat is the simplest price in software: headcount times price equals the bill. For AI products the seat survives, but it rarely stands alone. Most published AI seats carry a usage limit, a credit pool or a meter on top, because a heavy user can cost more to serve than the seat brings in. If you sell on seats, know your break-even usage per seat. If you buy them, read what the seat includes before you read the price.

The [AI Pricing Index](https://lowob.com/research/ai-pricing-index/) compares the pricing models of 26 AI products going into 2027.

## Key facts

| Fact                                | Detail                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|-------------------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Definition                          | A fixed fee per named user per period, whatever the person uses. Also called per-seat or per-user pricing                                                                                                                                                                                                                                                                                                                                                     |
| Common list price                   | Claude Team Standard, ChatGPT Business Standard, Claude Enterprise and Notion Business each list at $20 per seat per month ([Anthropic](https://claude.com/pricing), [OpenAI](https://openai.com/index/premium-seats-chatgpt-business/), [Notion](https://www.notion.com/pricing); checked December 12 and 13, 2026)                                                                                                                                         |
| Premium seats                       | Claude Team Premium and ChatGPT Business Premium list at $100 a month on annual billing, five times the standard seat for five times the usage ([Anthropic](https://claude.com/pricing), [OpenAI](https://openai.com/index/premium-seats-chatgpt-business/); checked December 12, 2026)                                                                                                                                                                      |
| Monthly billing                     | $25 instead of $20 at Claude Team and ChatGPT Business, which is 25% more per seat; $25.20 instead of $21 at Microsoft 365 Copilot Business, which is 20% more                                                                                                                                                                                                                                                                                            |
| Seat limits                         | Claude Team 2 to 150 seats; Claude Enterprise 20-seat minimum; Microsoft 365 Copilot Business up to 300 users ([Anthropic](https://support.claude.com/en/articles/9266767-what-is-the-team-plan), [Microsoft](https://www.microsoft.com/en-us/copilot/pricing/business))                                                                                                                                                                                      |
| Confirmed move to seat plus credits | GitHub Copilot, announced April 27, 2026 and effective June 1, 2026. Seat prices stayed the same; on Business ($19, 1,900 credits) and Enterprise ($39, 3,900 credits) the included credits equal the seat price at the $0.01 overage rate ([GitHub Docs](https://docs.github.com/en/copilot/get-started/plans), checked December 13, 2026; [GitHub](https://blog.github.com/news-insights/company-news/github-copilot-is-moving-to-usage-based-billing/)) |
| Worked break-even (illustrative)    | A $20 seat against usage at $0.06 a task breaks even at 333 tasks a month. API list price is used as a stated proxy for cost                                                                                                                                                                                                                                                                                                                                |
| Seat plus a meter                   | 11 of 26 products in the [**lowob** AI Pricing Index](https://lowob.com/research/ai-pricing-index/), counted December 13, 2026. Seat only: 3                                                                                                                                                                                                                                                                                                                  |
| Exposure to agents                  | Gartner puts up to $234 billion of enterprise application spending as exposed to "agentic arbitrage" between now and 2030 ([Gartner, July 1, 2026](https://www.gartner.com/en/newsroom/press-releases/2026-07-01-gartner-says-us-dollars-234-billion-in-enterprise-application-software-spend-is-at-risk-from-agentic-artificial-intelligence))                                                                                                              |

All prices are US list prices in dollars, before tax. Each carries the date it was read. Vendors change them, and their own pages win.

## What changed since November 28

- **ChatGPT Business prices are now on the page.** The November version said no price was shown. OpenAI lists a Standard seat at $20 a month on annual billing or $25 monthly, and a Premium seat at $100 or $125.
- **Microsoft's monthly price is stated for one plan only.** Copilot Business is $25.20 a user on monthly billing, shown under the Monthly tab on [Microsoft's business pricing page](https://www.microsoft.com/en-us/copilot/pricing/business). The enterprise add-on is given at its yearly price.
- **GitHub is now the worked case** of a vendor moving from seats to seats plus credits, and the break-even example takes the seller's side, with the arithmetic shown.

## What is seat-based pricing?

Seat-based pricing is a fixed fee for each named user per period. One person, one seat. Someone who works in the product eight hours a day and someone who logged in once in March cost the same.

No regulator or standards body defines the term, and vendors use several names for one idea. Microsoft and OpenAI say "per user". Anthropic and Notion say "per seat". So does [Fin (formerly Intercom, now part of Salesforce)](https://www.salesforce.com/news/press-releases/2026/09/10/salesforce-completes-acquisition-of-fin/), whose pricing page still carries the Intercom name; plan names on this page (Intercom Essential, Intercom Copilot and so on) are given as that page prints them. Zendesk says "per agent", meaning a human support agent, and GitHub says "per granted seat". They all mean a license assigned to a person.

The appeal is the arithmetic. A buyer's budget is seats times price times months. Fifty Claude Team Standard seats at $20 a month on annual billing come to 50 × $20 × 12 = $12,000 a year, and the number only moves when headcount does. Deloitte's [2026 predictions](https://www.deloitte.com/us/en/insights/industry/technology/technology-media-and-telecom-predictions/2026/saas-ai-agents.html) describe seat pricing as relatively straightforward and predictable, and usage pricing as less so. The vendor gets the same benefit in reverse, since revenue grows as the customer adds people.

Seat prices and flat prices differ, and AI products show the gap. Published AI seats carry limits. A Claude Team Standard seat has per-session and weekly usage limits. A ChatGPT Business Standard seat has five-hour limits and 15 Pro-model messages a month. A GitHub Copilot seat comes with a credit pool. Of the seats on this page, only the Intercom Copilot add-on describes itself as "unlimited usage", and Salesforce sells its Agentforce add-ons as unmetered.

## How do software companies set a per-seat price?

No vendor on this page publishes its method. Two things can be sourced: what companies say drives AI pricing, and what the price lists show.

On the first, Kyle Poyar's [2026 monetization poll](https://growthunhinged.com/p/the-state-of-b2b-monetization-in-2026) of 230 B2B software and AI companies found 54% rank internal costs and margins as the top factor in AI pricing decisions, and 36% put market or competitor pricing first. One disclosure: his newsletter is sponsored by Metronome, a billing vendor now owned by Stripe.

On the second, the price lists converge. Anthropic, OpenAI and Notion all list a business seat at $20, and Anthropic and OpenAI both list a $100 premium seat on annual billing. That pattern is consistent with vendors anchoring on each other. It's an observation from the lists, and none of the three says so.

Beyond the headline number, a seat price is tuned with four levers that show up on the pages:

| Lever                     | Published example                                                                                                                                                      |
|---------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Billing term              | Claude Team and ChatGPT Business: $20 on annual billing, $25 monthly. Google prints "save 16%" for a one-year commitment; Notion prints "save up to 20% with yearly" |
| Seat tiers by usage       | Anthropic and OpenAI premium seats cost five times the standard seat and carry five times the usage, so revenue per unit of usage stays level across both seats        |
| Minimums and ceilings     | Claude Team runs from 2 to 150 seats; Claude Enterprise starts at 20 seats; Copilot Business and Google Workspace Business stop at 300 users                           |
| What sits inside the seat | An allowance (GitHub's 1,900 credits), a rate limit (Claude Team's weekly limit), or nothing at all (Claude Enterprise, where all usage is billed on top)              |

The fourth lever is the one that matters for AI, and most of this page is about it. Choosing the price level and the unit is a longer subject, covered in [AI Pricing: How AI Products Are Priced and How to Price One](https://lowob.com/research/how-to-price-an-ai-product/) and [what a value metric is](https://lowob.com/research/what-is-a-value-metric/).

## What do AI seats cost today?

Standard workplace-assistant seats list between $14 and $30 a month, with a premium tier at $100 from Anthropic, OpenAI and xAI. Support and CRM seats run higher, from $29 to $175. The table gives each list price with what the seat includes and the date the vendor's page was read.

| Category   | Product and seat                                                                                                    | List price per month             | Term                                                    | Limits and what's metered                                                                                                                                                                    | Read               |
|------------|---------------------------------------------------------------------------------------------------------------------|----------------------------------|---------------------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|--------------------|
| Assistant  | [Google Workspace](https://workspace.google.com/pricing) Business Standard                                          | $14 per user                    | Billed monthly; page says a 1-year commitment saves 16% | Gemini bundled; maximum 300 users. Google lists an introductory $7 from November 10, 2026 to February 10, 2027                                                                              | As of Oct 27, 2026 |
| Assistant  | [Claude Team](https://claude.com/pricing) Standard                                                                  | $20 per seat                    | Annual; $25 monthly                                    | 2 to 150 seats; per-session and weekly limits per member; extra usage at API rates if the admin turns it on                                                                                  | Dec 12             |
| Assistant  | [ChatGPT Business](https://openai.com/index/premium-seats-chatgpt-business/) Standard                               | $20 per user                    | Annual; $25 monthly                                    | Five-hour limits; 15 Pro-model messages a month; workspace can buy credits                                                                                                                   | Dec 12             |
| Assistant  | [Claude Enterprise](https://support.claude.com/en/articles/11526368)                                                | $20 per seat                    | Annual only                                             | 20-seat minimum; no allowance, all usage billed at API rates                                                                                                                                 | Dec 12             |
| Assistant  | [Notion Business](https://www.notion.com/pricing)                                                                   | $20 per seat                    | Page price; up to 20% off yearly                        | 1,500 Standard and 500 Select credits per seat a month; extra credits $10 per 1,000 on monthly billing, listed on [Notion's help page](https://www.notion.com/help/what-are-notion-credits) | Dec 13             |
| Assistant  | [Microsoft 365 Copilot Business](https://www.microsoft.com/en-us/copilot/pricing/business) add-on                   | $21 per user                    | Paid yearly; $25.20 monthly                            | Up to 300 users; needs an eligible Microsoft 365 Business plan. See the note on the first-year offer below                                                                                   | Dec 13             |
| Assistant  | [Microsoft 365 Copilot](https://www.microsoft.com/en-us/microsoft-365-copilot/pricing/enterprise) enterprise add-on | $30 per user                    | Paid yearly                                             | Needs a qualifying Microsoft 365 plan; Copilot Cowork listed as metered, no rates on the page                                                                                                | As of Sep 23, 2026 |
| Assistant  | [Grok Teams](https://docs.grok.com/x-subscription/pricing) Premium / Super / Ultra                                  | $30 / $100 / $200 per seat    | Monthly                                                 | One weekly usage pool per seat, size not published; third-party models billed at API list price                                                                                              | Dec 12             |
| Assistant  | Claude Team Premium                                                                                                 | $100 per seat                   | Annual; $125 monthly                                   | Five times a Standard seat; can be mixed with Standard seats                                                                                                                                 | Dec 12             |
| Assistant  | ChatGPT Business Premium                                                                                            | $100 per user                   | Annual; $125 monthly                                   | Five times a Standard seat; 50 Pro-model messages a week                                                                                                                                     | Dec 12             |
| Coding     | [GitHub Copilot](https://docs.github.com/en/copilot/get-started/plans) Business                                     | $19 per granted seat            | Monthly                                                 | 1,900 AI Credits per user a month, pooled; then $0.01 a credit                                                                                                                              | Dec 13             |
| Coding     | GitHub Copilot Enterprise                                                                                           | $39 per granted seat            | Monthly                                                 | 3,900 AI Credits per user a month, pooled; then $0.01 a credit                                                                                                                              | Dec 13             |
| Support    | [Intercom](https://www.intercom.com/pricing) Essential / Advanced / Expert                                          | $29 / $85 / $132 per seat     | Billed annually                                         | Essential shown at $19 for new customers; the Fin AI Agent is charged per outcome on top                                                                                                    | Dec 13             |
| Support    | Intercom Copilot add-on                                                                                             | $29 per teammate                | Per month                                               | Page says "unlimited usage"; free for 10 Copilot conversations per agent a month                                                                                                             | Dec 13             |
| Support    | [Zendesk](https://www.zendesk.com/pricing/) Copilot                                                                 | $50 per agent                   | Per month                                               | Inclusions not itemized in the pages read                                                                                                                                                    | Dec 12             |
| Support    | Zendesk Suite Professional                                                                                          | $115 per agent                  | Billed annually                                         | 10 automated resolutions per agent a month, then charged per resolution                                                                                                                      | Dec 12             |
| CRM agents | [Salesforce Agentforce](https://www.salesforce.com/agentforce/pricing/) add-ons                                     | $150 per user; Industries $175 | Per month                                               | Sold as unmetered                                                                                                                                                                            | Dec 12             |

![Four AI assistant seats from three vendors list at exactly $20. Dot plot of 22 list prices per seat per month in four categories, from $14 for Google Workspace Business Standard to $200 for Grok Teams Ultra.](https://lowob.com/assets/research/batch-b/what-is-seat-based-pricing-for-ai-1.svg) *Chart:* ***lowob*** *RESEARCH. Source: vendor pricing pages and docs, read Dec 12 and 13, 2026 (two older rows marked)* [Link to this chart](#figure-1)

Four notes on reading the table.

Two rows are dated earlier than the rest. The Microsoft 365 Copilot enterprise price is from a copy dated September 23, 2026, and the Google Workspace price is from a copy labeled October 27, 2026. Check both on the live pages before quoting them. Google's page also describes its introductory price inconsistently: a banner refers to the first three months, and a footnote refers to new customers, the first 20 users and 12 months.

Microsoft's page showed Copilot Business at $18.00 a user for the first year on an annual commitment, for sign-ups between July 1 and December 31, 2026. The offer is first-year only. For anything bought after December 31, 2026, and for year two of anything bought during the window, budget at the $21.00 list price unless Microsoft's page shows a new offer.

OpenAI's own pages disagree on the smallest ChatGPT Business workspace. The pricing page says 1 to 200 seats and the [Codex pricing doc](https://learn.chatgpt.com/docs/pricing) says "2+ users".

ChatGPT Enterprise and Google Workspace Enterprise don't publish a seat price. Both are sold through sales.

For the plans side by side with their limits, see [AI assistant pricing compared](https://lowob.com/research/ai-assistant-pricing-compared-2026/) and the [four-vendor plan comparison](https://lowob.com/research/claude-vs-chatgpt-vs-grok-vs-muse-plans/).

## Why does AI strain per-seat pricing?

A seat price assumes each user costs the vendor about the same to serve. With AI features, cost follows usage, and usage varies a great deal from one person to the next and from one model to the next.

Start with the model. Vendors don't publish their cost to serve, so the only primary number available is API list price: what a product built on someone else's model pays before discounts. Take one task as a single model call with 20,000 input tokens and 2,000 output tokens. At Anthropic's [list prices](https://claude.com/pricing), checked December 12, 2026, it costs 0.02 × $2 + 0.002 × $10 = $0.06 on Sonnet 5.5, $0.003 on Haiku 5.5, $0.12 on Opus 5.5 and $0.24 on Fable 5.2. The full table is in [AI Pricing: How AI Products Are Priced and How to Price One](https://lowob.com/research/how-to-price-an-ai-product/). The same task costs 80 times more on the top model than on the cheapest one ($0.24 ÷ $0.003). An agent that makes ten calls of that size to finish one job multiplies each figure by ten, so $0.06 becomes $0.60. A seat price can't see either difference.

GitHub said as much when it changed Copilot's billing. Its [April 27, 2026 post](https://blog.github.com/news-insights/company-news/github-copilot-is-moving-to-usage-based-billing/) says agentic usage brings much higher compute and inference costs, and that its earlier premium-request model was no longer sustainable.

Then there's the spread between people. No primary dataset on how usage divides between heavy and light seats turned up in the research for this page, so treat any distribution you see, including the one below, as illustrative. Two sourced statements exist. Poyar offers his own estimate that the top 10% of power users drive more than 70% of token consumption. ICONIQ's [2026 State of AI report](https://www.iconiq.com/growth/insights/state-of-ai-2026) carries one anecdote: at a company with unlimited tokens, top engineers "run up to $8,000 a day".

The second strain comes from agents, which do work without a named user. Gartner's July 2026 release says agentic AI breaks the link between user growth and revenue growth for many enterprise software vendors. It puts up to $234 billion of enterprise application spending as exposed to what it calls agentic arbitrage between now and 2030, roughly 20% of enterprise application SaaS spending by that year. That is exposed spend. Gartner doesn't call it a forecast of lost revenue, and George Brocklehurst, a managing vice president there, put it this way: "This is less an apocalypse and more of a metamorphosis." Deloitte makes the related point that agents could give one user the power of many and reduce the seats a customer needs.

Seats haven't disappeared under that pressure. Bain's [August 2026 analysis](https://www.bain.com/insights/ai-pricing-a-reality-check-on-effort-usage-and-outcomes/) of public pricing at about 200 B2B SaaS companies found about one in five AI-native software companies still relies mostly on per-seat licensing, often with usage entitlements attached.

## At what usage does a flat seat lose money?

In the worked example below, a $20 seat loses money past 333 tasks a month, and the number moves with the model and the size of the task.

This example is illustrative. The cost side uses API list price as a stated proxy for cost to serve. A lab running its own models has a lower real cost that it doesn't publish.

- Seat price: $20 a month, the annual list price of a Claude Team or ChatGPT Business Standard seat.
- Cost per task: $0.06 at Sonnet 5.5 list, as above, with no caching or batch discount.
- Margin per seat = $20 − $0.06 × tasks.
- Break-even = $20 ÷ $0.06 = 333 tasks a month, about 15 per working day at 22 working days.

| Tasks per seat per month | Usage at API list | Margin per seat | Margin as a share of the $20 seat |
|--------------------------|-------------------|-----------------|------------------------------------|
| 0                        | $0               | $20.00         | 100%                               |
| 100                      | $6               | $14.00         | 70%                                |
| 200                      | $12              | $8.00          | 40%                                |
| 333                      | $20              | $0.00          | 0% (break-even)                    |
| 500                      | $30              | −$10.00        | −50%                               |
| 1,000                    | $60              | −$40.00        | −200%                              |
| 2,000                    | $120             | −$100.00       | −500%                              |

![In this example a $20 seat breaks even at 333 tasks a month. Illustrative line chart of vendor margin per seat, falling from $20 at zero tasks to minus $100 at 2,000 tasks, with usage priced at Sonnet 5.5 API list price.](https://lowob.com/assets/research/batch-b/what-is-seat-based-pricing-for-ai-2.svg) *Chart:* ***lowob*** *RESEARCH. Source:* ***lowob*** *worked example; API list price from claude.com/pricing, checked Dec 12, 2026* [Link to this chart](#figure-2)

Change the model and the line moves a long way. With the same task and the same $20 seat, break-even is 6,667 tasks at Haiku 5.5 list ($20 ÷ $0.003), 167 at Opus 5.5 ($20 ÷ $0.12) and 83 at Fable 5.2 ($20 ÷ $0.24), which is under four tasks a working day. A ten-call agentic task at Sonnet list costs $0.60, and $20 ÷ $0.60 is 33 tasks a month. A $100 premium seat at Sonnet list breaks even at 1,667 tasks ($100 ÷ $0.06).

Now put a team on it. This team example is illustrative and comes from no real account. It combines two examples: the user mix this page has used since November (100 seats: 20 power users at 1,000 tasks a month, 50 regular users at 200 and 30 light users at 20) and the $20 seat and $0.06 task from the break-even example above. Total tasks are 20 × 1,000 + 50 × 200 + 30 × 20 = 20,000 + 10,000 + 600 = 30,600, and the 20 power users account for 65.4% of them (20,000 ÷ 30,600).

| Group (illustrative) | Seats | Tasks each | Group tasks | Group revenue (seats × $20) | Group cost (group tasks × $0.06) | Group margin (revenue − cost) |
|----------------------|-------|------------|-------------|------------------------------|-----------------------------------|-------------------------------|
| Power users          | 20    | 1,000      | 20,000      | $400                        | $1,200                           | −$800                        |
| Regular users        | 50    | 200        | 10,000      | $1,000                      | $600                             | $400                         |
| Light users          | 30    | 20         | 600         | $600                        | $36                              | $564                         |
| Total                | 100   |            | 30,600      | $2,000                      | $1,836                           | $164                         |

The account clears $2,000 − $1,836 = $164, a margin of $164 ÷ $2,000 = 8.2%. The 80 regular and light seats earn $400 + $564 = $964, which covers the power users' −$800. If the power users double to 2,000 tasks each, their group cost becomes 40,000 × $0.06 = $2,400, total cost becomes $2,400 + $600 + $36 = $3,036, and the account sits at $2,000 − $3,036 = −$1,036. Nothing about the seat count changed.

Vendors' published terms show how they answer that exposure:

- **GitHub sets the allowance equal to the seat price on its organization plans.** The $19 Copilot Business seat includes 1,900 credits and the $39 Enterprise seat 3,900, worth $19 and $39 at the $0.01 overage price. Past the pool, usage is billed.
- **Anthropic and OpenAI scale the seat with the usage.** The premium seat is five times the price for five times the usage.
- **Anthropic moved its most expensive model outside the standard seat.** Since July 20, 2026, Fable is billed at API rates for Pro and Team Standard, and capped at 50% of the weekly limit on Premium seats ([Anthropic](https://support.claude.com/en/articles/15424964)).
- **Salesforce prices the unmetered seat high.** A $150 add-on equals 30,000 Flex Credits at $0.005 each, or 1,500 standard actions a month at 20 credits apiece, about 70 every working day. Above that level the unmetered seat earns Salesforce less than credits would.

## What are the limits of seat-based pricing for buyers?

For a buyer, the limit of a seat is that it charges for access whether or not anyone uses it, and in AI products the seat price often leaves out part of the bill. Four things are worth checking before a seat count goes into a contract.

1.  **The meter behind the seat.** In the **lowob** AI Pricing Index, 11 of 26 products pair a seat with a meter and only 3 publish a seat with no meter at all. The 11 include usage billed at API rates and per-outcome charges as well as credits.
2.  **Pooling.** GitHub pools credits across the organization, so light users subsidize heavy ones inside your own account. Claude Team limits are per member and Grok Teams pools are per seat, so one person's unused allowance helps nobody else.
3.  **The term.** Monthly billing costs 25% more per seat at Anthropic and OpenAI ($25 against $20) and 20% more at Microsoft 365 Copilot Business ($25.20 against $21). Annual billing fixes the seat count before you know who will use the tool. The break-even is about 10 months: a $20 annual seat costs $240 whatever happens, and $240 ÷ $25 is 9.6 months of monthly billing. If a seat might sit empty for three months or more of the year, buy it monthly.
4.  **Minimums and ceilings.** A 20-seat minimum or a 150-seat ceiling decides which plan you can buy at all.

![11 of 26 tracked AI products pair a seat with a meter. Bar chart of this site's AI Pricing Index, Q1 2027: seat plus a meter 11, no per-seat price 8, no public price 4, seat only 3. A count of tracked products.](https://lowob.com/assets/research/batch-b/what-is-seat-based-pricing-for-ai-3.svg) *Chart:* ***lowob*** *RESEARCH. Source:* ***lowob*** *AI Pricing Index data file, Q1 2027, counted Dec 13, 2026* [Link to this chart](#figure-3)

The index counts 26 products this site chose to track and doesn't measure the whole market. The three seat-only rows are two meeting-notes tools and Google Workspace Business Standard, which bundles Gemini into the seat. Four more products publish no price.

No primary statistic on unused AI seats (shelfware) turned up in the research, so none is quoted. Your own admin report is the better source.

The budgeting side of this choice, including caps, commits and how monthly spend swings under each model, is covered in [Flat seat vs consumption pricing for AI tools: which is easier to budget?](https://lowob.com/research/seat-vs-consumption-pricing-budget-predictability/)

## When is a seat still the right unit?

**lowob**'s view is that a seat is the right unit when two things hold: the value arrives through a named person doing their own work, and the cost of serving that person has a ceiling the vendor can live with.

That describes a daily assistant for writing, research or coding help with a rate limit inside the seat. It also describes a narrow add-on where usage per person is naturally bounded. The Intercom Copilot add-on at $29 with "unlimited usage" fits there, since a human support agent can only handle so many conversations in a shift. Salesforce's $150 unmetered add-on shows the other way to do it, with the price set high enough to absorb heavy use.

| Situation                                   | Seat                       | Seat plus a meter                           | Usage or outcome only |
|---------------------------------------------|----------------------------|---------------------------------------------|-----------------------|
| Daily assistant for knowledge workers       | Fits                       | Fits if the allowance covers a regular user | Hard to budget        |
| A few power users running long agentic jobs | Loses money for the seller | Fits                                        | Fits                  |
| Agent doing work with no named user         | Poor fit                   | Platform fee plus usage fits                | Fits                  |
| Buyer needs one fixed annual number         | Fits                       | Fits with a cap                             | Risky                 |
| Pilot with unproven demand                  | Risky on an annual term    | Fits                                        | Fits                  |

A seat is the wrong unit for an agent that resolves tickets or processes invoices for the whole company. There's no person to count, and the vendor's cost grows with volume while seat revenue stands still. It's also wrong for a seller who can't measure usage per seat, because that seller has no idea where its own break-even sits. The full choice between models is in [seats, usage or outcomes](https://lowob.com/research/seats-usage-or-outcomes/).

## How do companies move from seats to hybrid pricing?

The confirmed pattern is to keep the seat price and make the usage inside it explicit. GitHub is the clearest example on record.

On April 27, 2026, GitHub announced that Copilot's premium request units would be replaced by GitHub AI Credits, consumed by token usage at published API rates per model. The change took effect June 1, 2026. "Starting June 1, your Copilot usage will consume GitHub AI Credits," the post said. Seat prices didn't move: Pro stayed $10, Pro+ $39, Business $19 and Enterprise $39. On Business and Enterprise, the included monthly credits equal the seat price at the $0.01 rate charged beyond the pool: 1,900 credits for $19 and 3,900 for $39. The individual plans list different allowances on GitHub's plans page, checked December 13, 2026: 1,500 credits a month on the $10 Pro plan and 7,000 on the $39 Pro+ plan, each counting base and "flex" credits. Individual users who set a budget for extra use pay the same $0.01 a credit, and unused included credits are forfeited each month ([GitHub Docs](https://docs.github.com/en/copilot/concepts/billing-and-usage/individuals/billing)). Existing Business and Enterprise customers received promotional credits of $30 and $70 in June, July and August.

Other vendors have made moves in the same direction, each documented on the vendor's own pages:

| Vendor                                                             | What changed                                                                                                                | Date                           |
|--------------------------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------|--------------------------------|
| [Anthropic](https://support.claude.com/en/articles/15424964)       | Fable moved to pay-as-you-go credits for Pro and Team Standard; it stays included, with a cap, on Max and Team Premium      | July 20, 2026                  |
| [Anthropic](https://support.claude.com/en/articles/11526368)       | Claude Enterprise became a single $20 seat fee plus all usage at API rates; older Enterprise seat types convert at renewal | Date not found on the page     |
| [OpenAI](https://openai.com/index/premium-seats-chatgpt-business/) | Premium seats added to ChatGPT Business beside Standard seats, with a shared credit pool the workspace can buy              | August 10, 2026                |
| [xAI](https://docs.grok.com/x-subscription/pricing)                | The Grok "Business" plan was replaced by per-seat Teams with a weekly pool and prepaid top-ups                              | October 12, 2026               |
| Microsoft                                                          | Seat licenses sit beside Copilot Credits for metered agent features                                                         | No dated announcement was read |

Salesforce is sometimes put on this list, and it belongs on a different one. Its [May 15, 2025 release](https://www.salesforce.com/news/press-releases/2025/05/15/agentforce-flexible-pricing-news/) introduced Flex Credits at $500 per 100,000 alongside the existing $2 per conversation price, and added user licenses and add-ons in the same announcement. That was a move from per-conversation pricing to credits plus seats.

If you sell on seats and expect to follow, this is the order **lowob** would work in.

1.  Measure usage per seat for at least a quarter. Log tasks or tokens per user and per account.
2.  Work out your own break-even with the formula above, using your real cost per task in place of list price.
3.  Pick the allowance. Setting it equal to the seat price at your overage rate, as GitHub did on its Business and Enterprise seats, is the simplest rule to explain.
4.  Publish the overage rate, and give customers caps and alerts from the first day.
5.  Hold existing customers' seat price steady through the change, and consider a credit bridge like GitHub's three months of promotional credits.
6.  Price agent work separately, by usage or outcome, and leave seats for people.

Metering and invoicing a seat plus credits takes a billing system that can count usage, which is its own buying decision. See [Usage-Based Billing Platforms Compared for AI Products](https://lowob.com/research/usage-based-billing-platforms/). For how the combined model is put together, see [what hybrid pricing for AI looks like](https://lowob.com/research/what-is-hybrid-pricing-for-ai/).

## What **lowob** would do

1.  Selling on seats: pull tasks per seat for your top 20 accounts and mark each one against your break-even line. If more than a handful of seats sit past it, add an allowance before the next renewal cycle.
2.  Don't sell an unmetered AI seat unless usage per person is bounded by the job, or the price is high enough to cover your heaviest decile.
3.  Buying seats: for every quote, write down what's inside the seat, what's billed outside it, and whether the allowance is pooled.
4.  Start a pilot on monthly billing even where it costs more (25% more at Anthropic and OpenAI, 20% more at Microsoft). Move proven seats to annual once weekly use is clear.
5.  Put promotional end dates in the renewal calendar. Microsoft's $18 Copilot Business price applied only to the first year of sign-ups made between July 1 and December 31, 2026; the list price on its page, read December 13, 2026, is $21.

To see which pricing model holds its margin on your heaviest customers, run the [AI pricing calculator](https://lowob.com/research/ai-pricing-calculator/). [More free tools](https://lowob.com/tools/).

## Common questions

### What is seat-based pricing?

A pricing model where the customer pays a fixed fee for each named user per period, usually a month, whether that person uses the product heavily or never opens it.

### Is per-seat pricing the same as per-user pricing?

Yes. Vendors use "per user", "per seat", "per agent" and "per granted seat" for the same idea, a license assigned to one person.

### How much does an AI seat cost?

As of December 12 and 13, 2026, Claude Team Standard, ChatGPT Business Standard and Notion Business each list at $20 per seat per month. GitHub Copilot Business is $19, and Microsoft 365 Copilot Business is $21 paid yearly or $25.20 paid monthly. Premium assistant seats from Anthropic and OpenAI are $100 on annual billing.

### Why is seat-based pricing a problem for AI tools?

The vendor's cost follows usage, and a seat charges the same for every user. In the illustrative example on this page, a $20 seat priced against API list rates loses money past 333 tasks a month.

### What are the limitations of seat-based pricing?

For buyers, it charges for access whether or not the seat is used, and many AI seats carry limits or a meter the headline price leaves out. For sellers, a few heavy users can cost more to serve than their seats bring in.

### Are AI seat plans really flat-rate?

Rarely. In the **lowob** AI Pricing Index, 11 of 26 tracked products pair a seat with a meter and 3 publish a seat with no meter. Most of the seats in the table above have a usage limit, a credit pool or usage billed on top.

### Is seat-based pricing going away?

It is being combined with meters more than it is being dropped. GitHub kept its seat prices and attached credits to them. Bain found about one in five AI-native software companies still relies mostly on per-seat licensing.

### Is monthly or annual billing cheaper per seat?

Annual. Claude Team and ChatGPT Business seats cost $20 on annual billing and $25 monthly, so monthly is 25% more. Microsoft 365 Copilot Business is $21 against $25.20, or 20% more. Annual billing locks the seat count for the year, so monthly wins if a seat will be used for fewer than about 10 months.

### What is a seat minimum?

The smallest number of seats a plan can be bought with. Claude Enterprise has a 20-seat minimum, and Claude Team runs from 2 to 150 seats.
