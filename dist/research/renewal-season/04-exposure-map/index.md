# What's Exposed and What Holds

Source: https://lowob.com/research/renewal-season/04-exposure-map/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-09
Updated: 2026-12-23
Function: Strategy

> Summary: Sort your software budget into high, moderate and low exposure to AI agents and in-house builds. The test, the evidence, and what to do with each pile.

**In short:** The software AI is most likely to replace is the kind whose value is the interface, like a simple request tracker, a basic dashboard or a meeting notes tool. It's most exposed when it's priced only per seat, holds little data of its own and carries few compliance needs. It holds best when it's a system of record with years of data, has compliance built in and has agents that depend on its data to work. In 2026, 32% of organizations decided against buying at least one software product or feature because they could build it themselves. Before renewal season starts, sort every contract into high, moderate or low exposure, and treat each pile differently.

*[Renewal Season](https://lowob.com/research/renewal-season/) · Chapter 4 of 25 · Part I: The crack*

Mara printed the software budget and used three highlighters on it. Green was for the systems Halden couldn't run a day without, yellow for the tools people liked but could live without, and pink for anything she suspected a smart engineer could rebuild over a long weekend. By lunch, nearly a quarter of the page was pink.

*Halden & Co. is a composite company built for this series. Its people, numbers and decisions are illustrative. Every figure about a real company is cited.*

**If you already know this:** the test is in "Run the test on your own stack." The worked example in "The build that looks cheap" is the part that's easiest to get wrong.

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| 32% of organizations decided against buying at least one software product or feature because they could build it in-house with agentic coding tools | 2026 | [McKinsey, The state of AI in 2026](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai) |
| In the technology sector, the share was 41% | 2026 | [Asianet Newsable, on McKinsey](https://newsable.asianetnews.com/business/firms-using-ai-coding-tools-to-build-software-ditching-purchases-articleshow-w2qa7zx) |
| About two in ten organizations are scaling coding agents, and the share rises to 31% among large enterprises | 2026 | [McKinsey](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai) |
| About one in five organizations say AI operating costs, including tokens, constrain their AI use | 2026 | [McKinsey](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai) |

![Bar chart: 32% of organizations overall and 41% in the technology sector decided against buying at least one software product because they could build it with agentic coding tools.](https://lowob.com/assets/research/saas/rs-04-1.svg)

*Chart:* ***lowob*** *RESEARCH. Source: McKinsey, The state of AI in 2026; technology-sector figure as reported by Asianet Newsable.*

## What makes software exposed?

A CFO-focused analysis of the 2026 selloff sorted software into three tiers, and you can apply the same test directly to your own budget as a buyer ([The SaaS CFO](https://www.thesaascfo.com/the-saaspocalypse-ai-agents-vibe-coding-and-the-changing-economics-of-saas/)).

**High exposure.** Most of these are true: the value is mainly interface and workflow convenience; pricing is entirely per seat; the product could be copied quickly with a coding agent; your data doesn't make it smarter over time; and few compliance or security requirements are built in.

**Moderate exposure.** Some defensibility: deep adoption, a partial data advantage, useful integrations that aren't critical.

**Lower exposure.** Most of these hold: a system of record with years of your data; compliance and security at the core; switching would mean real organizational change; agents need its data to work; and pricing already includes usage or outcomes.

The McKinsey figure shows buyers are already acting on this, with nearly a third deciding against at least one purchase because they could build it in-house ([McKinsey](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai)). Keep in mind that it counts organizations that skipped at least one product or feature, which could be a small internal tool, and it doesn't say which tier those purchases were in or how much spending moved.

![Exposure map: lower exposure means keep, moderate means rent, high exposure means replace or build.](https://lowob.com/assets/research/saas/rs-04-2.svg)

*Chart:* ***lowob*** *RESEARCH. Source: tiers from The SaaS CFO (2026); placement by* ***lowob*** *RESEARCH.*

## Run the test on your own stack

Mara's highlighters map onto the tiers, and by category, Halden's budget sorted like this.

| Category | Exposure | Why |
| --- | --- | --- |
| General ledger, payroll | Lower | Records, audit trails, regulators |
| CRM (as the record) | Lower to moderate | Years of history; the interface on top is exposed |
| Help desk seats | Moderate | Agents can now do some of the work the seats paid for |
| Sales data subscriptions | Moderate | Value moving to whoever orchestrates the data |
| Meeting notes, transcription | High | Commodity feature; value in the record it creates |
| Internal request forms, simple dashboards | High | Interface-only, seat-priced, easy to rebuild |
| Project boards for one team | High | Little history builds up in them, and there are many alternatives |
| Security tooling | Lower | Compliance and trust are the product |

It's the same all the way down the list. The system holding your records stays put, while the screen on top of it is open to being replaced.

## The build that looks cheap

Pink rows tempt people to build. The first version is cheap, and the upkeep is where the money goes. The worked example below isn't survey data. It uses **lowob** RESEARCH rules of thumb, which first appeared in the [2027 report on AI coding](https://lowob.com/research/ai-coding-2027/).

Say a 200-person company pays $15 per user per month for an internal request tracker, which comes to $36,000 a year. An engineer with a coding agent builds a working version in two weeks, and the build looks almost free.

Then the company owns hosting, security reviews, access control, bug fixes and every new feature request for as long as the tool lives. The full cost below assumes an engineer at $200,000 a year in pay and benefits. That's a round figure close to what a typical US developer costs, since the median software developer earned $135,980 in May 2025 ([BLS](https://www.bls.gov/ooh/computer-and-information-technology/software-developers.htm)) and benefits make up 30% of what private employers pay for labor ([BLS](https://www.bls.gov/news.release/ecec.nr0.htm)), which puts the total near $194,000.

| Cost line | Year 1 | Each year after | The arithmetic |
| --- | --- | --- | --- |
| Build | $7,692 | $0 | $200,000 ÷ 52 × 2 weeks |
| Upkeep: fixes, access and requests | $20,000 | $20,000 | 10% of one engineer |
| Hosting and security reviews | $10,000 | $10,000 | **lowob** planning assumption; get your own quotes |
| **Build and own it** | **$37,692** | **$30,000** |  |
| **Keep the subscription** | **$36,000** | **$36,000** | 200 × $15 × 12 |

The build costs $1,692 more in year one. Over three years it costs $97,692 against $108,000, which saves about $10,300, or just under 10%. That's a thin saving. If upkeep takes 12% of an engineer instead of 10%, it's gone, and at 15% the build costs about $19,700 more than the subscription.

If the tool calls a model, AI running costs come on top, and about one organization in five told McKinsey those costs already limit how much AI they use ([McKinsey](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai)).

Building is still the right call for some pink rows, meaning the ones specific to how your company works, used by one team, with no compliance needs. For the rest, the most valuable thing about being able to build is the bargaining power it gives you at renewal.

![Cumulative cost: subscription $36K, $72K and $108K over three years; building and owning it $38K, $68K and $98K. Worked example.](https://lowob.com/assets/research/saas/rs-04-3.svg)

*Chart:* ***lowob*** *RESEARCH. Source: **lowob** RESEARCH rules of thumb rather than survey data.*

## What to do with each pile

| Pile | At renewal | Watch for |
| --- | --- | --- |
| Lower exposure (keep) | Negotiate on price and data access; sign longer if the price is right | Export rights, API limits, AI add-on charges |
| Moderate (rent) | Pilot a challenger on top of the current tool; renew short | Seats you no longer need |
| High (replace or build) | Replace, consolidate or build; renew month to month if you must | Shadow tools, duplicate spend |

## Who should care

- **Finance and operations leaders** preparing a 2027 software budget.
- **IT leaders** fielding requests to build internal tools with coding agents.
- **Vendors** in the high-exposure tier, whose customers are running exactly this test.

## What Halden decided

Of Halden's 61 rows, 14 came out pink. The first meeting had put six rows down to build, and after this review Mara approved four, each with an owner and an end date. The other ten went into the renewal calendar as "replace or consolidate." The first green row to be challenged was the CRM, in chapter 5, where the record is safe and the screen on top isn't.

## What lowob would do

1. Score every contract against the five high-exposure signals; three or more puts it in the high pile.
2. For each high-exposure tool, write down whether you'd replace it, consolidate it or build it.
3. Before approving any build, cost three years of ownership: the build, hosting, security reviews and at least 10% of an engineer.
4. For low-exposure systems, negotiate export rights and API access as hard as price.
5. Revisit the sort every six months. Challengers move tools between piles fast.

> **Facing a renewal like this one?** **lowob** helps AI, Web3, fintech, gaming and media companies decide what to keep, rent or build, and how to run the renewal conversation. **lowob** READ is a two to three week audit from $2,000, after a free one-hour call. [Book a free consultation](https://lowob.com/contact/?offer=read&source=renewal-ch04) or email [chris@lowob.com](mailto:chris@lowob.com).

The [SaaS renewal checker](https://lowob.com/synapse/renewal-checker/) turns your contract list into a keep, rent-short or replace call, with a calendar of notice dates. [More free tools](https://lowob.com/tools/).

## Common questions

### Which SaaS tools will AI agents replace first?

Tools whose value is mostly the interface, that are priced only per seat, hold little proprietary data and have few compliance requirements. Simple trackers, dashboards and point tools for a single team are the usual examples.

### Which software is safe from AI disruption?

The safest are systems of record with years of data, built-in compliance and audit trails, where agents need the data to work, such as the general ledger, payroll, security and core customer records. Their interfaces will still change, but the records hold.

### Is it cheaper to build software with AI than to buy it?

Sometimes, but by less than it looks. In the worked example, a simple tool costs $97,692 to build and own for three years, against $108,000 to keep renting, and if upkeep takes 12% of an engineer instead of 10%, the saving disappears. Cost out three years of hosting, security, access control and maintenance before you decide.

## Sources and notes

- [McKinsey: The state of AI in 2026](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai)
- [Asianet Newsable: Firms using AI coding tools to build software](https://newsable.asianetnews.com/business/firms-using-ai-coding-tools-to-build-software-ditching-purchases-articleshow-w2qa7zx)
- [The SaaS CFO: The SaaSpocalypse](https://www.thesaascfo.com/the-saaspocalypse-ai-agents-vibe-coding-and-the-changing-economics-of-saas/)
- [BLS: Software developers, pay](https://www.bls.gov/ooh/computer-and-information-technology/software-developers.htm)
- [BLS: Employer Costs for Employee Compensation](https://www.bls.gov/news.release/ecec.nr0.htm)
- The build example uses **lowob** RESEARCH rules of thumb rather than survey data.
- Halden & Co. and its people are a composite built for this series. Its numbers are illustrative.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What's Exposed and What Holds. **lowob**. Published December 9, 2026, updated December 23, 2026. [https://lowob.com/research/renewal-season/04-exposure-map/](https://lowob.com/research/renewal-season/04-exposure-map/)

BibTeX

```
@online{lowob2026renewalseason04exposurem,
  author  = {{lowob RESEARCH}},
  title   = {What's Exposed and What Holds},
  organization = {lowob},
  date    = {2026-12-09},
  url     = {https://lowob.com/research/renewal-season/04-exposure-map/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Clarified McKinsey's figures on skipped software purchases and coding agents, and named the tools most exposed at the top.
- Dec 9, 2026: First published.

## Next move

Sort your own stack with the free [2027 stack builder](https://lowob.com/synapse/stack/) and the [2027 Stack Audit](https://lowob.com/research/the-2027-stack-audit/) before your renewal season starts.

[2027 stack builder](https://lowob.com/synapse/stack/) [2027 Stack Audit](https://lowob.com/research/the-2027-stack-audit/)
