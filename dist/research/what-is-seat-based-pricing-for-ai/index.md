# Seat-Based Pricing for AI: List Prices, Seat vs Usage Math, and the Path to Hybrid

Source: https://lowob.com/research/what-is-seat-based-pricing-for-ai/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-09-18
Function: Revenue
Research checked: 2026-11-28

> Summary: Seat-based pricing charges a fixed fee per user. Dated AI seat prices from Microsoft and Anthropic, seat vs usage math, and how to move to hybrid.

<section id="answer">

**Seat-based pricing charges a fixed monthly fee for each named user, however much they use the product.** It's predictable and still the default for AI assistants such as Microsoft 365 Copilot and Claude Team. But a seat measures access, not work, so it fits agents poorly, and many AI seat plans already include usage limits or metered extras.

</section>

**IN SHORT:** Seats are easy to budget and easy to waste. Buy them for one workflow, track weekly use per seat, and read the usage terms, because most AI "seat" plans are already hybrids. If you sell software, expect pressure to add a usage component as agents do more of the work.

## Key facts

| | |
| --- | --- |
| What it is | A fixed fee per named user per month |
| Microsoft 365 Copilot (enterprise) | $30.00 per user per month paid yearly; $31.50 paid monthly on an annual commitment |
| Microsoft 365 Copilot Business add-on | $21.00 per user per month paid yearly (shown at $18.00 under a first-year offer for sign-ups between July 1 and December 31, 2026); $25.20 paid monthly |
| Claude Team | Standard seat $20 per month annually or $25 monthly; premium seat $100 or $125, with 5x standard usage |
| Claude Enterprise | $20 per seat per month, billed annually, 20-seat minimum, plus usage at API rates |
| Monthly vs annual premium | 20% (Copilot Business) to 25% (Claude Team) more per seat for monthly billing |
| Exposure to agents | Up to $234 billion of enterprise application spend exposed through 2030, about 20% of that SaaS spend (Gartner, July 1, 2026) |
| Shift forecast | At least 40% of enterprise SaaS spend moving toward usage, agent or outcome pricing by 2030 (Gartner, cited by Deloitte) |

All prices are list prices in US dollars, checked November 28, 2026. Vendors change them; their own pages win.

## What is seat-based pricing?

You pay a set amount for each person who has access, usually per month, billed annually or monthly. One person, one seat. A heavy user and someone who logged in once cost the same.

That's the model most business software has used for two decades, and it's how most AI assistants launched. It's simple for finance: headcount times price equals budget. It's simple for the vendor: revenue grows as the customer hires.

The catch with AI is that the cost to serve isn't flat. A person who runs hundreds of long prompts a day costs the vendor far more in compute than a light user. So vendors protect themselves with usage limits inside the seat, and the "flat" price isn't quite flat.

## What do AI seats cost? Dated list prices

| Product and seat | Paid yearly | Paid monthly | What's not included |
| --- | --- | --- | --- |
| **Microsoft 365 Copilot** (enterprise add-on) | $30.00 per user per month | $31.50 (annual commitment) | Metered pricing for agents is mentioned, with no rates on the page |
| **Microsoft 365 Copilot Business** (add-on) | $21.00 list; $18.00 under the first-year offer (ends December 31, 2026) | $25.20 | Copilot Cowork, Copilot Autopilot and the Work IQ API for third-party agents are billed by usage in Copilot Credits |
| **Microsoft 365 Business Standard with Copilot** | $23.50 | $28.20 | Same metered features |
| **Microsoft 365 Business Premium with Copilot** | $32.00 | $38.40 | Same metered features |
| **Claude Team, standard seat** | $20 per seat per month | $25 | Usage limits apply; teams of 2 to 150 |
| **Claude Team, premium seat** | $100 | $125 | 5x standard usage; seats can be mixed |
| **Claude Enterprise** | $20 seat fee, annual only | Not offered | Usage billed separately at API rates; 20-seat minimum |
| **ChatGPT Business** | No price shown on OpenAI's pricing page when we checked | No price shown | Business plans can buy credits for more access; annual plans get credits yearly |

Two things stand out. First, monthly billing costs 20% to 25% more per seat on the Microsoft and Anthropic plans above. Second, both vendors' business plans already meter some usage on top of the seat. Microsoft says everyday chat and Copilot in its apps are included; the newer agent features are not. Claude Enterprise is explicitly a hybrid: a seat fee plus usage.

## Seat vs usage: the math

Here's the same team priced three ways. **All numbers below are illustrative**, not any vendor's prices, so you can see how the models behave.

A 100-person team uses an AI tool. Usage is uneven, as it usually is:

| User group | People | Tasks per person per month |
| --- | --- | --- |
| Power users | 20 | 1,000 |
| Regular users | 50 | 200 |
| Light users | 30 | 20 |

**Model A, seats only:** $40 per user per month.
**Model B, usage only:** $0.10 per task, no seat fee.
**Model C, hybrid:** $20 per seat including 150 tasks, then $0.08 per extra task.

| Model | Power users (20) | Regular users (50) | Light users (30) | Monthly total |
| --- | --- | --- | --- | --- |
| A: seats | 20 × $40 = $800 | 50 × $40 = $2,000 | 30 × $40 = $1,200 | **$4,000** |
| B: usage | 20 × $100 = $2,000 | 50 × $20 = $1,000 | 30 × $2 = $60 | **$3,060** |
| C: hybrid | 20 × ($20 + 850 × $0.08) = $1,760 | 50 × ($20 + 50 × $0.08) = $1,200 | 30 × $20 = $600 | **$3,560** |

What it shows:

- **Seats overcharge light users and undercharge heavy ones.** Under Model A, the 30 light users cost $1,200 for 600 tasks, or $2 per task. The 20 power users cost $0.04 per task.
- **The break-even is simple.** A $40 seat equals $0.10 usage at 400 tasks a month. Anyone below that line is cheaper on usage; anyone above it is cheaper on a seat.
- **Hybrid sits in the middle on purpose.** It gives the buyer a predictable floor and the vendor revenue that grows with heavy use.
- **Usage is cheapest here, but least predictable.** If power users double their tasks next quarter, Model B's bill rises by $2,000 a month. Model A's doesn't move.

To run this on your own team, you need one number you probably don't have yet: tasks (or messages, or credits) per person per month. Get it from the vendor's admin reports before you choose.

## When is seat-based pricing the right choice?

When value tracks people. Seats work well for assistants that people use every day in their own work: writing, research, summarizing, coding help. The person is the unit of value, so the person is a fair unit of price.

Seats work badly for agents. An agent that resolves support tickets or processes invoices works for the whole company and might have no named user at all. Gartner's July 2026 release says agentic AI breaks the link between user growth and revenue growth for many enterprise software vendors, and puts up to $234 billion of enterprise application spend at risk through 2030. Deloitte's 2026 predictions make the related point that agents could let one user do the work of many, cutting the seats a customer needs.

| Situation | Seats | Usage | Hybrid |
| --- | --- | --- | --- |
| Daily assistant for knowledge workers | Best fit | Hard to budget | Fine if the allowance is generous |
| Agent doing work for many people | Poor fit | Best fit | Good: platform fee plus usage |
| Uneven usage across the team | Wasteful for light users | Fairer | Good |
| Finance needs a fixed annual number | Best fit | Risky | Good, with a cap |
| Pilot with unproven demand | Risky if annual | Good | Fine |

## How do you migrate from seats to hybrid pricing?

If you sell software priced per seat, this is the order we'd move in. Deloitte expects hybrid models mixing licenses with usage, value or outcome pricing to become standard, and cites a Maxio survey finding 83% of AI-native SaaS companies offer usage-based pricing, so buyers will increasingly expect it.

1. **Instrument usage per seat.** You can't price usage you don't measure. Log tasks, messages or compute per account and per user for at least one quarter.
2. **Pick a value metric customers understand.** Tasks completed, documents processed or conversations handled beat tokens. If customers can't predict it, they can't budget it.
3. **Put an allowance in the seat.** Size it so most regular users never hit it. In the illustration above, 150 tasks covers the regular users with room to spare.
4. **Price usage above the allowance.** Set the overage rate from your cost to serve plus margin, and publish it.
5. **Separate agents from seats.** Charge agent work with a platform fee plus usage, or per outcome, rather than inventing "agent seats."
6. **Protect existing customers.** Keep current seat prices for a fixed period, and give caps and alerts on day one so nobody gets a surprise bill.
7. **Review quarterly.** Check where customers sit against the allowance and adjust before renewal season.

If you're a buyer, the mirror of this is simple: ask every vendor for usage per seat from your pilot, the allowance, the overage rate and whether you can cap it.

## What we'd do

1. Name the workflow each AI seat serves, and who does that workflow.
2. Start a pilot on monthly billing; move proven seats to annual once weekly use is clear.
3. Read the usage limits and metered features before you sign. Write down what's billed outside the seat.
4. Track weekly active users per seat and cut seats unused for 30 days.
5. Put promotional end dates in your renewal calendar. Microsoft's Copilot Business offer is first-year only and closes to new sign-ups on December 31, 2026, so plan year two at $21.

## Common questions

**What is seat-based pricing?**
A pricing model where you pay a fixed fee per named user, usually per month, whether that person uses the product a lot or not at all. It's also called per-seat or per-user pricing.

**How much does an AI seat cost?**
As of November 28, 2026, Microsoft lists Microsoft 365 Copilot at $30 per user per month paid yearly for enterprise, and the Copilot Business add-on at $21 list ($18 under an offer that ends December 31, 2026) paid yearly. Anthropic lists Claude Team standard seats at $20 per month annually or $25 monthly.

**Is seat-based or usage-based pricing better for AI?**
Seats suit tools people use every day, because the cost is predictable. Usage suits agents and automations whose value grows with volume rather than headcount. Many contracts now combine both.

**Why are vendors moving away from per-seat pricing?**
Because AI agents do work for many people, so the number of users no longer tracks the value delivered. Gartner says agentic AI breaks the link between user growth and revenue growth for many enterprise software vendors.

**How many AI seats should we buy?**
Enough for the first defined workflow and the people who do it, not the whole company. Expand on measured weekly use and results, and check promotional prices before renewal.

**Is monthly or annual billing better for AI seats?**
Annual is cheaper per seat, by 20% to 25% on the plans we checked, but it locks in the seat count before use is proven. Start a pilot monthly, then move proven seats to annual.

**Are AI seat plans really fixed price?**
Often not. Many include usage limits, and Microsoft meters some advanced Copilot features in Copilot Credits on top of the license. Anthropic's Enterprise plan is a seat fee plus usage billed at API rates.

**How does a vendor move from seats to hybrid pricing?**
Measure usage per seat first, pick a value metric customers understand, include an allowance in the seat price, price usage above it, protect existing customers for a period, and move agent work to usage or outcome pricing.

## Next move

Pull last month's usage per seat from your AI tool's admin report this week and plot it against the break-even line. Then read [what hybrid pricing for AI looks like](https://lowob.com/research/what-is-hybrid-pricing-for-ai/) and [seats, usage or outcomes](https://lowob.com/research/seats-usage-or-outcomes/) to choose the model.

## Changelog

- 2026-11-28: Edited and fact-checked before launch: rechecked every Microsoft, Anthropic, OpenAI, Gartner and Deloitte figure against the source; corrected the list of Copilot features billed in Copilot Credits (removed "custom agents", which the page doesn't list); added the December 31, 2026 end of Microsoft's first-year offer; clarified what ChatGPT Business shows; added a break-even chart and visual direction.
- 2026-11-28: Added dated list prices for Microsoft 365 Copilot (enterprise and business plans) and Claude Team and Enterprise; a seat vs usage vs hybrid worked example with a break-even; a fit table; a seven-step migration path to hybrid; Gartner's 20% exposure figure; expanded FAQ.
- 2026-11-17: Updated.

## Sources

- [Microsoft: Microsoft 365 Copilot plans and pricing (business)](https://www.microsoft.com/en-us/microsoft-365-copilot/pricing)
- [Microsoft: Microsoft 365 Copilot for enterprise](https://www.microsoft.com/en-us/microsoft-365-copilot/enterprise)
- [Anthropic: Claude pricing](https://claude.com/pricing)
- [OpenAI: ChatGPT pricing](https://chatgpt.com/pricing)
- [Gartner: $234 billion in enterprise application software spend is at risk from agentic AI (July 1, 2026)](https://www.gartner.com/en/newsroom/press-releases/2026-07-01-gartner-says-us-dollars-234-billion-in-enterprise-application-software-spend-is-at-risk-from-agentic-artificial-intelligence)
- [Deloitte Insights: TMT Predictions 2026, SaaS and AI agents](https://www.deloitte.com/us/en/insights/industry/technology/technology-media-and-telecom-predictions/2026/saas-ai-agents.html)

*Last checked November 28, 2026. Written by Chris Wells, **lowob**.*
