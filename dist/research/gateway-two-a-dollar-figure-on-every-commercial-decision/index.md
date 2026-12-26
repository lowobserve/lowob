# Gateway 2: Put a Dollar Figure on Every Commercial Decision

Source: https://lowob.com/research/gateway-two-a-dollar-figure-on-every-commercial-decision/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-08-10
Updated: 2026-12-23
Function: Revenue

> Summary: Attach a value at stake to each recorded commercial decision, write the outcome back, and report the AI build in money that a finance director will accept.

Gateway 2 asks one thing of the commercial record, which is that every recorded decision carries the money it puts at stake and gets the realized value written back when the outcome arrives. Without that, a build can only report activity such as drafts produced, hours saved and seats active, and that's a hard case to take back to finance a second time. A lot of companies can't show a return yet. In PwC's 2026 Global CEO Survey, 56% of 4,454 CEOs reported no significant financial benefit from AI to date. The fix starts with two fields on the record, a quarterly reconciliation and an honest line for the human time the system uses up.

The Build Order, end to end. This piece maps the whole route.

[Part 9](https://lowob.com/research/the-commercial-decisions-worth-recording/) set out the ten commercial decisions worth recording and the six fields each record needs, which are decision, reason, owner, status, expected outcome with a check date, and the outcome written back. Its closing checklist ended on a value at stake recorded, so the build can report in money, and this piece expands on that one line.

That line is the second gateway in The Build Order. The first, [nothing sends without a person](https://lowob.com/research/nothing-sends-without-a-person/), protects the firm from what the system does. The second protects the build from the question every sponsor eventually faces at renewal, which is what this thing returned.

## The build reports activity, and finance hears nothing

Plenty of companies struggle with that question. IBM's Institute for Business Value surveyed 2,000 CEOs between February and April 2025 and found that only 25% of AI initiatives had delivered their expected return, and only 16% had been scaled across the enterprise. In McKinsey's 2025 State of AI survey of 1,993 participants, 39% attributed any EBIT impact to AI at the enterprise level, and most of those said the share was under 5%. PwC's January 2026 survey found 12% of CEOs reporting both cost and revenue benefits, and 56% reporting no significant financial benefit. Finance teams are no more convinced, with 91% of the 183 finance leaders in Gartner's 2025 survey initially reporting low or moderate impact from AI.

You can read those numbers two ways. Either the tools don't work, or most firms never set up the arithmetic that would show whether they do. If your own success measures are adoption (seats active, prompts sent) or time saved, with no link to a decision that moved money, you can't tell which one applies to you.

Gartner forecast in June 2025 that over 40% of agentic AI projects will be canceled by the end of 2027, citing rising costs and unclear business value. When value is unclear, check the measurement before you blame the technology. If your build can't state its value, it's exposed to anyone who can state its cost.

## Value at stake: one number, set at the moment of decision

Value at stake is the money a decision commits or risks, estimated when the decision is made. It's the size of the bet, which is different from a forecast of the return. Once you record it, you can rank decisions by how much they matter, and you have something to measure the written-back outcome against.

What makes it workable is having one definition per decision class, which you agree with finance once and then apply mechanically.

| Decision class | Value at stake, defined as | Estimated from | Outcome lands within |
| --- | --- | --- | --- |
| Discount or price exception | Margin conceded against the standard tier | Quote and price book | One sales cycle |
| Pursue or pass on a pitch | Expected contract value times historical win rate for the segment | CRM history | One sales cycle |
| Qualify or drop an inbound lead | Average first-year value for the source, times stage conversion | CRM history | Weeks |
| Campaign spend and reallocation | Budget committed | Media plan | A quarter |
| Account prioritization | Pipeline value of the accounts moved up or down | CRM | A quarter |
| Closed-lost reason | Value of the lost deal | CRM | Already known |

There are three things to watch. Where the estimate is soft, use a range and record the midpoint, because false precision gets people arguing about the number instead of the decision. Keep the definition stable for at least two quarters too, since changing it resets every comparison. And whoever writes the definition shouldn't be the person graded on the outcome, or estimates drift upwards. That's why finance or revenue operations usually owns the definitions, and the deal owner only fills in the numbers.

## Writing the outcome back without fooling yourself

The outcome field is what turns a record into evidence ([What is outcome write-back?](https://lowob.com/research/what-is-outcome-write-back/)). For Gateway 2 it needs two additions, which are the realized value in money and something to compare it with.

| Field | Example (discount exception) | Set by | When |
| --- | --- | --- | --- |
| Value at stake | $6,000 margin conceded on a $60,000 deal | Deal owner, using finance's definition | At approval |
| Expected outcome | Win within 30 days | Deal owner | At approval |
| Check date | 30 days after approval | System | At approval |
| Outcome | Won, at the discounted price | Deal owner | At check date |
| Comparison | Win rate of standard-tier quotes in the same segment that quarter | Revenue operations | Quarterly |
| Realized value | Deal value won, less margin conceded, adjusted for the comparison | Finance | Quarterly |

The comparison is the easiest field to skip, and it's the one that matters most. A discounted deal that closes looks like a success, but if standard-price deals in the same segment closed at the same rate, the discount bought nothing and cost $6,000. The distributor in [Part 10](https://lowob.com/research/the-same-build-in-four-industries/), which is an illustration, found exactly this once outcomes were recorded, with discounts in some product lines winning no more often than standard quotes.

The comparison doesn't have to be an experiment, and for a commercial decision a matched group from the same quarter, segment and deal size is enough. Where volume is too low for a group, record a probability next to the expected outcome and track calibration over quarters, as argued in [Calibration is the honest learning signal](https://lowob.com/research/calibration-is-the-honest-learning-signal/).

> One of the most valuable records you can hold is a decision that cost money and changed nothing, because nobody would have found it without the record.

## Netting the cost: review time is the larger bill

A gross figure flatters the build, so take off what the system costs to run to get the net one. For a system that helps with judgment calls, the largest cost is likely to be people's time.

[Reviewer minutes per useful decision](https://lowob.com/research/reviewer-minutes-per-useful-decision/) argued that token costs get the attention while review, adjudication and outcome checks are the bigger expense, and that the honest unit is human minutes divided by the decisions the decision-maker judged were helped. [The humans carrying context are the price signal](https://lowob.com/research/the-humans-carrying-context-are-the-price-signal/) made a related point, which is that the firm pays in labor for context held in one person's head until it gets written down.

Gateway 2 puts both into the same sum:

- **Realized value** from the decisions the system prepared or informed, adjusted for the comparison.
- **Less tool cost:** seats, usage charges and connectors, which [*Seats, usage or outcomes*](https://lowob.com/research/seats-usage-or-outcomes/) explains how to forecast.
- **Less review time:** minutes spent approving drafts, checking records and writing back outcomes, at a loaded hourly rate.
- **Less build-owner time:** the protected hours agreed at [Gateway 0](https://lowob.com/research/gateway-zero-three-decisions-before-any-ai-tool/).

Say a quarter has forty discount exceptions on record, with $240,000 of margin conceded in total. After write-back, it turns out exceptions in one service line win no more often than standard pricing, and tightening that line would have kept around $70,000 of margin. Review and write-back take roughly fifteen minutes per record, or ten hours across the quarter, which is $1,000 at an assumed $100 an hour. These numbers are invented to illustrate how it works. Don't report the $70,000 as realized yet, though, because so far it's only what the old rule cost you. Tighten the rule, and if win rates in that line hold up the next quarter, the margin you kept is the realized value, less the review, tool and build-owner costs.

Expect the review line to go up before it comes down, since early on there aren't many precedents and reviewers are still learning the tool. Set a baseline before launch, along with a date by which review minutes per useful decision must fall below it.

## Reporting the build in money

Once you have two quarters of records with values and outcomes, the build can report on one page. The suggested format is five lines, all of them in money or worked out from it.

| Report this | Drop this |
| --- | --- |
| Value at stake recorded this quarter, by decision class | Seats activated |
| Share of records with outcomes written back on time | Prompts or queries run |
| Realized value against expected, with the comparison stated | "Hours saved" estimated by users |
| Net value after tool cost and review time | Number of agents deployed |
| The one decision rule changed because of the record | Satisfaction scores for the assistant |

The fifth line is the most persuasive one. A finance director can argue with an estimate of realized value, but it's harder to dismiss a rule the head of sales changed because the record showed the old one was costing margin.

Where the money goes matters here too. The MIT NANDA report The GenAI Divide, as reported by The Register in August 2025, found about half of generative AI budgets going to sales and marketing, and its authors pointed buyers towards uses with measurable results such as lead qualification and customer retention. Those decision classes have a value at stake and an outcome inside a quarter, so they're exactly what Gateway 2 is built to count.

## Where the dollar figure misleads

The method has limits, and your sponsor should hear them before finance finds them.

**Long cycles.** Where outcomes take a year, report value at stake and leading indicators each quarter and realized value annually, and don't pretend a quarter's figure is final.

**Attribution creep.** The record shows that the system's preparation informed a decision, but it can't show that the system caused the result. The agent only prepared it, so give the credit to the people who made the decision.

**Uncomfortable numbers.** The first thing you find may be that a practice the team believed in doesn't pay, which means the record is working. It's also when the build turns into a pricing or sales-management conversation, and your sponsor needs to be ready to have it.

**Incentive damage.** Don't tie anyone's pay to realized value from the record in the first year, or people will start choosing which decisions to record and the record will stop being honest.

**Small volumes.** Below about ten decisions a month in a class, comparison groups are too thin, so record the values anyway and compare them with expectations until volume allows more.

Illustrative example: the first money report

- **Decision:** Replace the quarterly AI adoption report with a five-line money report built from discount and pursue-or-pass records.
- **Reason and owner:** The sponsor could not answer the renewal question from adoption figures. Owned by the head of revenue operations, with value definitions agreed by the finance director.
- **What changed:** After two quarters the report showed net value positive in one decision class and negative in another; review effort moved to the class that paid, and one discount rule was tightened.

Illustrative: a made-up mid-size services firm and not a client case. All figures in this piece's examples are illustrative.

## What lowob would do

- **Set the value when the decision is made.** One definition per class, agreed with finance, applied mechanically.
- **Write back against a comparison.** If a win would've happened anyway, it isn't value.
- **Net off the people.** Review and write-back time belong in the sum, and they're likely to be the biggest part of the cost.
- **Report five lines in money.** Retire adoption metrics from the sponsor's report.
- **Expect the first number to be uncomfortable.** It means the record is doing its job.

### Gateway 2: before the build reports in money

- A value-at-stake definition for each recorded decision class, signed off by finance
- Value at stake filled in at the moment of decision
- Outcomes written back by the check date on at least four in five records
- A comparison group or calibration method named for each class
- Review and write-back time logged and costed
- One quarterly report in money, with adoption metrics removed

## Common questions

### How do you measure the ROI of AI in sales?

Record the commercial decisions the system informs, attach a value at stake to each when it is made, write back the realized value at a check date against a comparison group, and subtract tool cost and human review time.

### What is value at stake in a decision record?

The money a decision commits or risks, estimated at the time, such as the margin conceded on a discount, the expected value of a pitch or the budget committed to a campaign. It's the size of the bet, and the return is a separate question.

### Why do most companies see no financial return from AI?

Surveys such as PwC's 2026 Global CEO Survey show most firms report no significant financial benefit yet. They don't settle why. One likely cause, in **lowob**'s view, is that success gets measured as adoption or time saved, with no link to decisions that moved money.

### Should AI ROI include employee review time?

Yes. For systems that prepare or draft decisions, the time people spend reviewing, approving and recording outcomes is often the largest cost, and it should be netted off before value is reported.

## Sources and notes

- [PwC, 2026 Global CEO Survey press release](https://pwc.com/gx/en/news-room/press-releases/2026/pwc-2026-global-ceo-survey.html), January 19, 2026. 4,454 CEOs in 95 countries; self-reported outcomes.
- [IBM Institute for Business Value, 2025 CEO Study](https://newsroom.ibm.com/2025-05-06-ibm-study-ceos-double-down-on-ai-while-navigating-enterprise-hurdles), May 6, 2025. 2,000 CEOs; IBM sells AI products and services.
- [McKinsey, The state of AI in 2025](https://www.mckinsey.com/featured-insights/artificial-intelligence/the-state-of-ai-2025). 1,993 participants surveyed June to July 2025; self-reported EBIT attribution.
- MIT NANDA, The GenAI Divide, as reported by [The Register](https://www.theregister.com/2025/08/18/generative_ai_zero_return_95_percent), August 18, 2025. Based on 52 interviews, 153 survey responses and 300+ public initiatives; a small sample for a headline figure.
- Gartner forecast, June 2025, as reported by [Reuters via The Star](https://www.thestar.com.my/tech/tech-news/2025/06/25/over-40-of-agentic-ai-projects-will-be-scrapped-by-2027-gartner-says). Analyst forecast, with no measured outcomes.
- [Gartner, finance AI adoption survey](https://www.gartner.com/en/newsroom/press-releases/2025-11-18-gartner-survey-shows-finance-ai-adoption-remains-steady-in-2025), November 18, 2025. 183 finance leaders; self-reported impact.
- Value-at-stake definitions, the field table and the worked quarter are **lowob**'s illustration; figures are invented to show the structure.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Gateway 2: Put a Dollar Figure on Every Commercial Decision. **lowob**. Published August 10, 2026, updated December 23, 2026. [https://lowob.com/research/gateway-two-a-dollar-figure-on-every-commercial-decision/](https://lowob.com/research/gateway-two-a-dollar-figure-on-every-commercial-decision/)

BibTeX

```
@online{lowob2026gatewaytwoadollarfigureo,
  author  = {{lowob RESEARCH}},
  title   = {Gateway 2: Put a Dollar Figure on Every Commercial Decision},
  organization = {lowob},
  date    = {2026-08-10},
  urldate = {2026-08-10},
  url     = {https://lowob.com/research/gateway-two-a-dollar-figure-on-every-commercial-decision/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Finished the worked quarter, with the cost of review time and when a saving can be counted as realized.
- December 23, 2026: Made clear that the worked examples are invented, and that the surveys show weak returns without showing the cause.
- Aug 10, 2026: First published.

## Next move

Take the decision class you recorded at Part 9 and agree one value-at-stake definition for it with your finance lead this week. Then fill it in on every new record from Monday, and set the first reconciliation date a quarter out.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
