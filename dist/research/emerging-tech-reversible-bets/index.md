# In Emerging Tech, the Only Strategy Question Is Which Bets You Can Take Back.

Source: https://lowob.com/research/emerging-tech-reversible-bets/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-08-02
Updated: 2026-12-23
Function: Strategy

> Summary: In emerging categories, sort decisions by whether they can be undone: move fast on reversible bets, slow down on the few that lock you in.

If you're building in an emerging category, you're told two contradictory things: move fast, because the window is closing, and be careful, because the rules are still being written. Both are true. The way to hold them together is to sort your decisions by which ones can be taken back and which can't. Make the reversible ones quickly, cheaply and in parallel, and make the irreversible ones slowly, one at a time, after the reversible ones have produced evidence.

![Steps: Sort before you debate. Mark every decision reversible or irreversible before arguing about it.; Move fast on the reversible.; Slow down on the irreversible.; Let tests settle arguments. Most arguments about one-way doors are settled by two-way tests nobody has run.](https://lowob.com/assets/research/visuals/emerging-tech-reversible-bets-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the steps in this piece.*

## Two kinds of decision

A reversible decision is one where being wrong costs a bounded amount and the company can get back to roughly where it started. Think of a channel test, a pricing experiment, a partnership with a short term, a market segment you try for a quarter or a feature built behind a flag.

An irreversible decision is one where being wrong changes what the company is. That covers choosing a regulatory posture before the rules are clear, launching a token or claiming a category publicly. It also covers taking a large client at a share of revenue that leaves you dependent on them, relying on a platform as your only channel, filing a name as a trademark, or raising capital on a thesis you'll be held to.

The distinction is old and well tested. Jeff Bezos's 2016 letter to Amazon shareholders described many decisions as "reversible, two-way doors" that can use a lightweight process, and argued that most decisions "should probably be made with somewhere around 70% of the information you wish you had."

Where emerging-tech companies often go wrong is mixing the two up. They treat irreversible decisions as if they could be taken back, because everyone around them is moving fast, and they take the reversible ones too slowly, because the uncertainty makes everything feel weighty.

## The rule

Reversible decisions should be made quickly, cheaply and in parallel, and irreversible ones slowly and one at a time. The order matters too. Before you commit to a model provider for the long term, for example, run the core workflow on a second model, so you know the cost, the quality and how long a switch would take.

**lowob** applies the same discipline to distribution, where you observe cheaply in several places and commit completely to one. It carries over to company strategy because the underlying problem is the same: uncertainty is high, information is expensive, and the cost of a wrong commitment is asymmetric. The piece on [GTM strategy versus tactics](https://lowob.com/research/gtm-strategy-vs-tactics/) makes the distribution version of the argument.

Record the irreversible ones as you make them. A [decision record](https://lowob.com/research/what-is-a-decision-record/) with the reason, the owner, the evidence relied on and the expected outcome is what lets a company learn from a one-way door it has already gone through.

## Applying it in AI

In AI, you can take back which buyer to serve first, which channels to test, which integrations to build and what to charge. You can't easily take back which model providers you depend on, which data the product accumulates and under what terms, which claims about accuracy and safety you make in public, and which regulated use cases you enter.

There's public evidence for putting three of those four on the slow list. The fourth, the data your product accumulates and the terms it came with, is **lowob**'s own judgment, because terms your customers have already agreed to are hard to rewrite afterward.

**Model dependency hardens over time.** Andreessen Horowitz's 2025 survey of 100 CIOs found agentic workflows were making it harder to switch between models, because the surrounding prompts, tools and checks are tuned to each. You might be able to swap models at the prototype stage, but that gets much harder once customers depend on the workflow. Menlo Ventures' 2026 data shows the supply side isn't stable enough to bet on a single provider, with Google's share of enterprise model API spend falling from 21% to 9% in a year while Anthropic's rose from 40% to 55%. (Menlo is an Anthropic investor, so weigh that with it in mind.) The guide to [build versus buy for AI agents](https://lowob.com/research/build-vs-buy-ai-agents/) covers how to keep that door open.

**Public claims do not come back.** In March 2024 the SEC settled charges against two investment advisers for saying they used AI in ways they did not, with $400,000 in combined penalties. In September 2024 the FTC's Operation AI Comply targeted companies over AI claims the agency called deceptive. An enforcement record stays public long after the copy is corrected.

**The rules move under you.** The EU AI Act's stand-alone high-risk obligations under Annex III were deferred to December 2, 2027 by the amendments in Regulation (EU) 2026/1744. If you rebuilt your product around the original timeline, you made a reasonable choice that turned out to be early. If you entered a high-risk use case without a compliance plan, you made one that'll be expensive to reverse. The guide to [the EU AI Act for commercial teams](https://lowob.com/research/the-eu-ai-act-for-commercial-teams/) covers the current dates.

Say a company spends its first year testing buyers and channels cheaply, while being deliberately slow about its data terms and public claims. It'll look less decisive than one that announced a category on day one, but it has a better chance of still being around when the category's rules are written.

## Applying it in Web3

In Web3 the line between reversible and not is unusually sharp, because so much is literally irreversible. You can't un-distribute a token once it's out, and a treasury decision made on-chain is public forever. And once your product is live in a jurisdiction, your regulatory posture is a fact the regulator has already observed.

The EU shows what that last point means in practice. MiCA's transitional period ended on July 1, 2026, and ESMA's June 2026 statement on it told unauthorized crypto-asset service providers to stop onboarding new EU clients, stop marketing, restrict services to an orderly exit and tell clients repeatedly about wind-down timelines. A firm that thought it could settle its EU posture later found the decision had been made for it. The piece on [token or no token](https://lowob.com/research/token-or-no-token/) applies the same logic to the launch decision.

Give speed to the reversible decisions, like which audience to serve first, which distribution partners to try and which incentives to test at small scale. The irreversible ones deserve the slowest, most expensive process you can afford, including advice the founders would rather not pay for.

| Decision | Reversible? | Fast path | Slow path: evidence needed first |
| --- | --- | --- | --- |
| First buyer segment | Yes | Test two segments for a quarter each | Not needed |
| Channel mix | Yes | Small budgets in several channels, one owner | Not needed |
| Price point | Mostly | Price experiment with a review date | Not needed |
| Primary model provider | Becomes less so | Run the core workflow on a second model | Cost, quality and switching time on both |
| Public accuracy or safety claim | No | None | A dated eval a buyer or regulator could check |
| Regulated use case or jurisdiction | No | None | Legal opinion, compliance plan, license route |
| Token launch | No | None | User demand without the token, legal review, distribution plan |

## Timing windows are real, and they are narrower than they look

Emerging categories have moments when decisions get made, such as budget cycles, regulatory clarity, a platform opening or closing a category, a competitor's failure or the weeks after a major model release. Figure out which windows matter to your buyers and line up reversible experiments to run inside them.

A window is a reason to be ready, and it doesn't justify rushing into an irreversible commitment. If you've already run your cheap tests, you go into the window with evidence. If you haven't, you're going in on a hunch.

## A one-page strategy discipline

List the ten decisions in front of your company this quarter and mark each one reversible or irreversible. For the reversible ones, write down the test, the budget and the date. For the irreversible ones, write down what evidence would have to exist before you decide, and which reversible decisions would produce it.

| Column | For a reversible decision | For an irreversible decision |
| --- | --- | --- |
| Owner | One named person | One named person, plus who must agree |
| Test or evidence | The test and what result would change the plan | The evidence that must exist before deciding |
| Budget | The most it can cost if wrong | The cost of being wrong, written down |
| Date | When the test reports | The earliest date the evidence can exist |
| Feeds | Which irreversible decision this informs | Which reversible tests produce the evidence |

A lot of companies find they've been arguing about the irreversible decisions while neglecting the reversible ones that would settle the argument.

## What lowob would do

- **Sort before you debate.** Mark every decision reversible or irreversible before arguing about it.
- **Move fast on the reversible.** Audience, channels, small incentive tests and prices deserve speed and parallel tests.
- **Slow down on the irreversible.** Model dependency, public claims, regulated entry and tokens deserve the slowest process the company can afford.
- **Let tests settle arguments.** Most arguments about one-way doors are settled by two-way tests nobody has run.

## Common questions

### What is the difference between a reversible and an irreversible business decision?

A reversible decision costs a bounded amount if wrong and lets the company return to roughly where it started, such as a channel test or a price experiment. An irreversible one changes what the company is, such as a public claim, a token launch or a regulated market entry.

### How should startups make decisions under uncertainty?

Make the reversible ones quickly, cheaply and in parallel, and the irreversible ones slowly and one at a time, after the reversible tests have produced evidence. For each irreversible decision, write down what evidence has to exist first.

### Which AI startup decisions are hard to reverse?

Dependence on one model provider, the data the product accumulates and its terms, public accuracy and safety claims, and entry into regulated use cases. Switching models gets harder as agentic workflows are built around them.

### Why is timing so important in emerging technology markets?

Categories have windows, such as budget cycles, regulatory clarity or a major model release. A window is a reason to have your tests ready, but it isn't a reason to make an irreversible commitment in a hurry.

## Sources and notes

- [Amazon, 2016 Letter to Shareholders](https://www.aboutamazon.com/md/news/company-news/2016-letter-to-shareholders), published 2017. Company letter; describes Amazon's practice, with no study behind it.
- [US Securities and Exchange Commission, SEC Charges Two Investment Advisers with Making False and Misleading Statements About Their Use of Artificial Intelligence](https://www.sec.gov/newsroom/press-releases/2024-36), March 18, 2024. Settled orders; the firms neither admitted nor denied the findings.
- [US Federal Trade Commission, FTC Announces Crackdown on Deceptive AI Claims and Schemes](https://www.ftc.gov/news-events/news/press-releases/2024/09/ftc-announces-crackdown-deceptive-ai-claims-schemes), September 25, 2024. Regulator press release; several cases were allegations at the time.
- [ESMA, Public statement on the end of the MiCA transitional period](https://www.esma.europa.eu/sites/default/files/2026-06/ESMA75-113276571-1710_Public_Statement_MiCA_transitional_period_ends.pdf), June 23, 2026. Regulator statement; national authorities apply it.
- [Andreessen Horowitz, How 100 Enterprise CIOs Are Building and Buying Gen AI in 2025](https://a16z.com/ai-enterprise-2025/), June 10, 2025. Investor research; data as of May 2025.
- [Menlo Ventures, 2026: The State of Enterprise AI](https://menlovc.com/wp-content/uploads/2026/11/menlo_ventures_enterprise_ai_report-2026-110326.pdf), November 3, 2026. Investor research; market shares are Menlo's spend estimates.
- [Gibson Dunn, EU AI Act Omnibus Agreement: Postponed High-Risk Deadlines and Other Key Changes](https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/), 2026. Law firm analysis of the agreement later adopted as Regulation (EU) 2026/1744.
- The decision tables are **lowob**'s framework.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). In Emerging Tech, the Only Strategy Question Is Which Bets You Can Take Back. **lowob**. Published August 2, 2026, updated December 23, 2026. [https://lowob.com/research/emerging-tech-reversible-bets/](https://lowob.com/research/emerging-tech-reversible-bets/)

BibTeX

```
@online{lowob2026emergingtechreversiblebe,
  author  = {{lowob RESEARCH}},
  title   = {In Emerging Tech, the Only Strategy Question Is Which Bets You Can Take Back.},
  organization = {lowob},
  date    = {2026-08-02},
  urldate = {2026-08-02},
  url     = {https://lowob.com/research/emerging-tech-reversible-bets/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Noted that Menlo Ventures is an Anthropic investor, and that the FTC's AI cases were the agency's claims.
- December 23, 2026: Made clear which of the four slow AI decisions have public evidence behind them and which is lowob's judgment.
- Aug 2, 2026: First published.

## Next move

List the ten decisions in front of your company this quarter and mark each one reversible or irreversible. For every irreversible one, write down the evidence that would have to exist first, and start the cheapest reversible test that would produce it this week.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
