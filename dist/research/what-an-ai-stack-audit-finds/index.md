# An AI stack audit, worked through: a before and after

Source: https://lowob.com/research/what-an-ai-stack-audit-finds/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-14
Updated: 2026-12-14
Function: Strategy

> Summary: A worked AI stack audit of an invented 40-person company: 16 lines of spend, three notetakers, $1,439 a month of unused seats, and $1,996.97 a month cut.

An AI stack audit lists every AI tool, seat and usage bill a company pays for, then checks who uses each, what it costs and what data it holds. The one worked through here found 16 lines of spend at a 40-person company, including three meeting notetakers, four AI assistant plans, $1,439 a month of unused seats and one uncapped API key.

**IN SHORT:** The company was spending $4,805.97 a month on AI and go-to-market tools at list prices. Cutting overlap, unused seats and uncapped usage took that to $2,809, a saving of $1,996.97 a month, or $23,963.64 a year at full run rate. Seven people's company material moved out of personal AI accounts along the way.

> **The company is a sample, not a client.** It is invented, and so are its seat counts, usage and decisions. The prices are real: each is the list price in a live **lowob** SYNAPSE review, checked December 13, 2026, with HubSpot, Clay and Zapier checked on the vendors' own pages on December 14, 2026. List prices exclude tax and any negotiated discount.

## Key facts

| Fact | Detail | Source and date |
|---|---|---|
| Unused licenses | Organizations leave an average of 36% of SaaS licenses unused | Zylo 2026 SaaS Management Index, January 29, 2026 |
| Expensed software | Expense-based SaaS spend rose 267% year over year; ChatGPT is the most expensed application | Zylo, January 29, 2026 |
| AI budgets | 46.9% of organizations report AI spend above plan (1,636 technology decision makers) | Futurum Group, September 10, 2026 |
| Shadow AI | One in five organizations reported a breach due to shadow AI; high levels of shadow AI added an average of $670,000 to breach costs | IBM Cost of a Data Breach 2025, July 30, 2025 |
| Plan choice | **lowob**'s Claude review: use a Team or Enterprise plan for company material | **lowob** SYNAPSE, checked December 13, 2026 |
| Audit price | **lowob** SYNAPSE audit starting from $1,000, set by scope | **lowob** SYNAPSE page, updated December 13, 2026 |

The guide behind this example is [The 2027 Stack Audit](https://lowob.com/research/the-2027-stack-audit/), which sets out the seven passes. This piece shows what the passes turn up when they are run on one company.

## Who is the example company?

| Profile | |
|---|---|
| People | 40: 16 product and engineering, 10 sales and marketing (including three SDRs), 6 customer success, 8 leadership, operations and finance |
| Workspace | Microsoft 365, with HubSpot as the CRM |
| In scope | Every AI assistant, notetaker, sales tool, automation, design tool and AI usage bill. Base Microsoft 365 licenses, payroll and finance software were out of scope |
| Why now | The finance lead could not say how many AI subscriptions the company had, and one monthly card statement showed an API bill four times its usual size |

## What did the audit find?

Sixteen lines of spend. "Active" means the person used the tool at least once in the last 30 days, taken from each tool's admin panel.

| # | Tool and plan | List price | Seats paid | Active | Monthly cost |
|---|---|---|---|---|---|
| 1 | Microsoft 365 Copilot | $30 per user per month, annual | 20 | 7 | $600.00 |
| 2 | Claude Team Standard | $25 per seat per month, monthly | 15 | 14 | $375.00 |
| 3 | Claude Pro, expensed by individuals | $20 per user per month | 4 | 4 | $80.00 |
| 4 | Google AI Pro, expensed by individuals | $19.99 per user per month | 3 | 3 | $59.97 |
| 5 | Granola Business | $14 per user per month | 10 | 9 | $140.00 |
| 6 | Fathom Team | $19 per user per month, monthly | 8 | 3 | $152.00 |
| 7 | Avoma Startup, plus Conversation Intelligence add-on | $29 per recorder seat + $35 per seat add-on, monthly | 6 | 6 (add-on: 0) | $384.00 |
| 8 | HubSpot Sales Hub Professional | $100 per seat per month, annual commitment | 12 | 8 | $1,200.00 |
| 9 | lemlist Multichannel | $109 per user per month, monthly | 3 | 3 | $327.00 |
| 10 | Instantly Hypergrowth | $107 per month | 1 workspace | 1 SDR | $107.00 |
| 11 | Clay Launch | $167 per workspace per month (plan card) | 1 workspace | 2 | $167.00 |
| 12 | Zapier Team | from $69 per month, billed annually | 1 workspace | 4 builders | $69.00 |
| 13 | Canva Business | $25 per person per month | 12 | 5 | $300.00 |
| 14 | Descript Business | $65 per person per month, monthly | 3 | 1 | $195.00 |
| 15 | Copilot Credit pack | $200 per pack per month (25,000 credits) | 1 pack | 1 pilot agent | $200.00 |
| 16 | OpenAI API, an internal ticket-summary tool | $2 in / $10 out per 1M tokens (gpt-6.2-sol) | Usage | 1 engineer | $450.00 average |
| | **Total** | | | | **$4,805.97** |

Claude appears twice, once as the company plan and once on expense reports. Annualized, the stack costs $4,805.97 × 12 = **$57,671.64**.

## Where did the tools overlap?

Three jobs were being paid for two or three times over.

| Job | Tools paying for it | What the team actually used |
|---|---|---|
| AI assistant for writing and research | Microsoft 365 Copilot, Claude Team, Claude Pro on expenses, Google AI Pro on expenses | Claude for drafting and research; Copilot mostly by finance and operations inside Excel and Outlook |
| Meeting notes | Granola, Fathom, Avoma | Granola for internal meetings; Avoma for sales calls; Fathom left over from a team that switched |
| Cold outreach | lemlist, Instantly | lemlist for the SDR team's sequences; Instantly for one SDR's side campaigns |

This matches the first of the problems quoted on the **lowob** SYNAPSE page: "We pay for three AI assistants." Nobody had decided to run three. Each was a reasonable choice by a different person at a different time.

## How much went on unused seats?

| Tool | Unused seats | Cost per seat | Monthly cost of unused seats |
|---|---|---|---|
| Microsoft 365 Copilot | 13 | $30 | $390 |
| Claude Team | 1 | $25 | $25 |
| Granola | 1 | $14 | $14 |
| Fathom | 5 | $19 | $95 |
| Avoma Conversation Intelligence add-on | 6 | $35 | $210 |
| HubSpot Sales Hub Professional | 4 | $100 | $400 |
| Canva | 7 | $25 | $175 |
| Descript | 2 | $65 | $130 |
| **Total** | **39** | | **$1,439** |

$1,439 ÷ $4,805.97 ≈ **30%** of monthly spend went on seats nobody had used in 30 days. That is in line with Zylo's 2026 finding that organizations leave an average of 36% of SaaS licenses unused, though the two figures measure slightly different things.

Two of those lines could not be cut straight away. Microsoft 365 Copilot is billed annually and HubSpot Sales Hub Professional requires an annual commitment, so their unused seats keep costing money until renewal. That is why the audit runs every annual contract through the [SaaS renewal checker](https://lowob.com/synapse/renewal-checker/) before deciding anything: the notice date, not the renewal date, is when the decision has to be made.

## Where was usage uncapped?

Seat prices are predictable. Usage bills are not. The audit found four lines that could grow without anyone approving it.

| Line | How it is billed | What was set | The risk |
|---|---|---|---|
| OpenAI API | Per token: $2 per million input, $10 per million output on gpt-6.2-sol | No monthly cap; key on one engineer's card | A retry loop over one weekend |
| Copilot Credit pack | $200 a month for 25,000 credits | Pack bought for a pilot agent | Paying for 25,000 credits while using about a quarter |
| Clay | Credits; top-ups cost a 30% premium on Launch and Growth | No owner for tables | Tables multiply and burn credits |
| Zapier | Tasks; pay-per-task above plan at a higher rate; MCP calls cost one task each after January 5, 2027 | No alert | New agent connections counted as tasks |

**The API bill, worked through.** In a normal month, the ticket-summary tool sent about 150 million input tokens and received 15 million output tokens:

- 150 × $2 = $300 input, plus 15 × $10 = $150 output, so **$450 a month**.

In the month that triggered the audit, a retry loop re-sent the same tickets over a weekend. The tool sent 600 million input tokens and received 75 million output tokens:

- 600 × $2 = $1,200, plus 75 × $10 = $750, so **$1,950**, more than four times the usual bill, with no alert until the card statement.

Futurum's September 2026 survey found 46.9% of organizations report AI spend above plan. A key with no cap is how a small company joins them.

## What were the data risks?

Four findings had nothing to do with cost.

1. **Seven people were using personal AI plans for company work.** Four on Claude Pro and three on Google AI Pro, paid on expenses. Their chats, uploaded files and saved projects sat in personal accounts no admin could see or close. **lowob**'s Claude review is plain about this: use a Team or Enterprise plan for company material.
2. **Five people were recording customer calls on free notetaker accounts.** Each had signed up with a work email to a free plan, outside the company's paid workspace. When any of them left, the recordings would leave too.
3. **The API key was in a shared script.** One engineer's key, on one card, readable by anyone with access to the repository.
4. **An automation nobody owned.** A Zapier workflow set up by a former employee copied new HubSpot contacts into a spreadsheet shared by link. It still ran every day.

IBM's 2025 breach study found one in five organizations reported a breach due to shadow AI, and that high levels of shadow AI added an average of $670,000 to breach costs. The sample company had not had a breach. It had all the ingredients for one.

The fix for each started with the same question the [Company Brain access check](https://lowob.com/synapse/access-check/) asks: for each kind of data, what may each role and each assistant read, draft and do?

## What was cut, and what did it save?

| Line | Before | After | Change | Decision |
|---|---|---|---|---|
| Microsoft 365 Copilot | $600.00 | $240.00 | −$360.00 | 20 → 8 seats at renewal, for the people who use it in Excel and Outlook |
| Claude Team + expensed Claude Pro and Google AI Pro | $514.97 | $440.00 | −$74.97 | All seven personal users moved onto Claude Team; 22 seats on annual billing at $20 |
| Granola Business | $140.00 | $182.00 | +$42.00 | The one notetaker for internal meetings: 10 → 13 seats |
| Fathom Team | $152.00 | $0.00 | −$152.00 | Canceled; three active users moved to Granola; five free accounts closed after recordings were exported |
| Avoma | $384.00 | $174.00 | −$210.00 | Kept for sales calls; unused Conversation Intelligence add-on removed |
| HubSpot Sales Hub Professional | $1,200.00 | $800.00 | −$400.00 | 12 → 8 seats at renewal |
| lemlist Multichannel | $327.00 | $327.00 | $0.00 | Kept as the one outreach tool |
| Instantly | $107.00 | $0.00 | −$107.00 | Canceled; campaigns moved into lemlist |
| Clay Launch | $167.00 | $167.00 | $0.00 | Kept; one named owner |
| Zapier Team | $69.00 | $69.00 | $0.00 | Kept; ownerless workflow reassigned, spreadsheet link closed |
| Canva Business | $300.00 | $150.00 | −$150.00 | 12 → 6 seats |
| Descript | $195.00 | $35.00 | −$160.00 | Three Business seats → one Creator seat at $35 |
| Copilot Credit pack | $200.00 | $0.00 | −$200.00 | Canceled; pilot paused until it has an owner and a scored task set |
| OpenAI API | $450.00 | $225.00 | −$225.00 | Summaries moved to gpt-6.1-terra ($1 in / $5 out) after it matched on a scored task set; $300 monthly cap with an alert at 80% |
| **Total** | **$4,805.97** | **$2,809.00** | **−$1,996.97** | |

![Paired horizontal bar chart, a before bar and an after bar for each of seven categories. AI assistants $1,114.97 to $680; meeting notes $676 to $356; CRM $1,200 to $800; outreach and data $601 to $494; design and video $495 to $185; usage (API and credit packs) $650 to $225; automation $69 to $69. Totals: $4,805.97 before, $2,809 after, saving $1,996.97 a month (42%). Illustrative composite, not a client; seat counts and usage are invented. Copilot and HubSpot savings start at renewal.](https://lowob.com/assets/research/what-an-ai-stack-audit-finds-1.svg)

*Chart: **lowob** RESEARCH. Source: list prices from **lowob** SYNAPSE reviews, checked December 13, 2026, and HubSpot, Clay and Zapier pricing pages, checked December 14, 2026; company figures are an invented sample.*

## Worked example: the arithmetic behind the saving

**Run rate.** $4,805.97 − $2,809.00 = **$1,996.97 a month**. $1,996.97 ÷ $4,805.97 ≈ **42%**. Over a full year: $1,996.97 × 12 = **$23,963.64**.

**First year, allowing for renewals.** Two of the cuts wait for renewal. Here Copilot renews in month four and HubSpot in month seven:

- Copilot: $360 a month not saved for months one to three: 3 × $360 = $1,080.
- HubSpot: $400 a month not saved for months one to six: 6 × $400 = $2,400.
- First-year saving: $23,963.64 − $1,080 − $2,400 = **$20,483.64**.

**The one cost that went up.** Moving seven people from personal plans onto Claude Team added seats, but annual billing at $20 instead of $25 monthly paid for most of it: 22 × $20 = $440, against $375 + $80 + $59.97 = $514.97 before. The company spends $74.97 a month less and can now see and close every account. The trade-off is an annual commitment, which the audit flagged.

**Worst-month exposure on usage.** Before: no cap, and the worst month was $1,950. After: a $300 cap with an alert at $240. On gpt-6.1-terra, a normal month is 150 × $1 + 15 × $5 = $225.

**The audit fee.** The saving above is one sample company at list prices; a real audit's result depends on the stack. **lowob** SYNAPSE audit: starting from $1,000, set by scope on a free one-hour consultation. **[Book lowob SYNAPSE →](https://lowob.com/synapse/)**

The [stack cost optimizer](https://lowob.com/synapse/optimizer/) runs the same arithmetic on real numbers. It uses the costs typed into it, not list prices, so start from invoices.

## What should you check in your own stack this week?

Five checks that need no outside help:

1. **Export the seat list from every admin panel** and mark who used each tool in the last 30 days.
2. **Search expense reports** for AI subscriptions. Zylo's 2026 index found expensed software spend up 267% in a year.
3. **List every usage bill** (API keys, credit packs, tasks) and write the cap next to it. A blank is a finding.
4. **Write every annual contract's notice date** into a calendar, using the [renewal checker](https://lowob.com/synapse/renewal-checker/).
5. **Name one owner for every automation.** If the person who built it has left, it is the first thing to look at.

The [stack audit workbook](https://lowob.com/research/stack-audit-workbook-kit/) has the tables for all seven passes.

## Common questions

### What is the most common finding in an AI stack audit?
Overlap. Two or three tools doing the same job, often an AI assistant bought centrally plus another the team actually uses, or several meeting notetakers adopted by different teams. Unused seats on annual plans and personal AI accounts holding company material usually come next.

### Should we cut tools before or after renewal?
Monthly plans can be cut straight away. Annual plans usually can't be reduced mid-term, so the saving starts at renewal, and the notice date matters more than the renewal date. Put every annual contract's notice date in a calendar before deciding.

### How much does a **lowob** SYNAPSE stack audit cost?
Starting from $1,000, set by scope on a free one-hour consultation. It takes about two weeks and ends with what to keep, connect, consolidate or retire. A SYNAPSE review is included with every **lowob** READ booked by March 31, 2027.

## Sources
- [**lowob** SYNAPSE](https://lowob.com/synapse/), **lowob**, updated December 13, 2026, accessed December 14, 2026
- [Zylo 2026 SaaS Management Index](https://zylo.com/news/2026-saas-management-index), Zylo, January 29, 2026. Vendor research: more than 40 million licenses and $75 billion in spend under management. Accessed December 14, 2026
- [46.9% of Enterprises Report AI Spend Over Budget in 2H 2026](https://futurumgroup.com/press-release/46-9-of-enterprises-report-ai-spend-over-budget-in-2h-2026/), Futurum Group, September 10, 2026. Survey of 1,636 enterprise technology decision makers. Accessed December 14, 2026
- [IBM Cost of a Data Breach Report 2025 release](https://newsroom.ibm.com/2025-07-30-ibm-report-13-of-organizations-reported-breaches-of-ai-models-or-applications,-97-of-which-reported-lacking-proper-ai-access-controls), IBM, July 30, 2025. Accessed December 14, 2026
- List prices from **lowob** SYNAPSE reviews, each checked December 13, 2026 and accessed December 14, 2026: [Claude](https://lowob.com/synapse/tools/claude/), [Copilot Studio and Agent 365](https://lowob.com/synapse/tools/copilot-studio-and-agent-365/) (Microsoft 365 Copilot and Copilot Credit packs), [Gemini Notebook](https://lowob.com/synapse/tools/notebooklm/) (Google AI Pro), [Granola](https://lowob.com/synapse/tools/granola/), [Fathom](https://lowob.com/synapse/tools/fathom/), [Avoma](https://lowob.com/synapse/tools/avoma/), [HubSpot](https://lowob.com/synapse/tools/hubspot/), [lemlist](https://lowob.com/synapse/tools/lemlist/), [Instantly](https://lowob.com/synapse/tools/instantly/), [Clay](https://lowob.com/synapse/tools/clay/), [Zapier](https://lowob.com/synapse/tools/zapier/), [Canva](https://lowob.com/synapse/tools/canva/), [Descript](https://lowob.com/synapse/tools/descript/), [OpenAI](https://lowob.com/synapse/tools/openai/)
- Vendor pricing pages, list price, checked December 14, 2026: [HubSpot Sales Hub](https://www.hubspot.com/pricing/sales), [Clay](https://www.clay.com/pricing), [Zapier](https://zapier.com/pricing)
- [The 2027 Stack Audit](https://lowob.com/research/the-2027-stack-audit/), **lowob** RESEARCH, December 1, 2026, accessed December 14, 2026
- The company, its seat counts, usage, decisions and renewal months are invented for this example. No client data is used. Where a vendor shows two prices (HubSpot's new-customer offer, Clay's annual option, Zapier's annual rate), the example uses the standard list price for an existing customer.

## Next move

A **lowob** SYNAPSE audit runs the same passes on a real stack: every tool, seat, owner and permission, plus one workflow traced end to end, ending with what to keep, connect, consolidate or retire. **lowob** SYNAPSE audit: starting from $1,000.

**[Book lowob SYNAPSE →](https://lowob.com/synapse/)** Starts with a free one-hour consultation.

To start alone, the [stack cost optimizer](https://lowob.com/synapse/optimizer/) and the [stack audit workbook](https://lowob.com/research/stack-audit-workbook-kit/) are free.
