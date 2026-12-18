# What's Exposed and What Holds

Source: https://lowob.com/research/renewal-season/04-exposure-map/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-09
Function: Strategy

> Summary: Sort your software budget into high, moderate and low exposure to AI agents and in-house builds. The test, the evidence, and what to do with each pile.

<section id="answer">

**In short:** Software is most exposed when its value is the interface, it's priced only per seat, it holds little data of its own and carries few compliance needs. It holds best when it's a system of record with years of data, compliance built in and agents that depend on its data to work. In 2026, 32% of organizations skipped at least one software purchase to build instead. Sort every contract into high, moderate or low exposure before renewal season starts, and treat each pile differently.

</section>

*[Renewal Season](https://lowob.com/research/renewal-season/) · Chapter 4 of 25 · Part I: The crack*

Mara printed the software budget and used three highlighters. Green for the systems Halden couldn't run a day without. Yellow for the tools people liked but could live without. Pink for anything she suspected a smart engineer could rebuild over a long weekend. By lunch, a third of the page was pink.

*Halden & Co. is a composite company built for this series. Its people, numbers and decisions are illustrative. Every figure about a real company is cited.*

**If you already know this:** the test is in "Run the test on your own stack." The worked example in "The build that looks cheap" is the part most teams get wrong.

## Key facts

| Fact | As of | Source |
|---|---|---|
| 32% of organizations decided against buying at least one software product or feature because they could build it in-house with agentic coding tools | 2026 | [McKinsey, The state of AI in 2026](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai) |
| In the technology sector, the share was 41% | 2026 | [Asianet Newsable, on McKinsey](https://newsable.asianetnews.com/business/firms-using-ai-coding-tools-to-build-software-ditching-purchases-articleshow-w2qa7zx) |
| About two in ten organizations are scaling coding agents, and 31% of large enterprises | 2026 | [McKinsey](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai) |
| About one in five organizations say AI operating costs, including tokens, constrain their AI use | 2026 | [McKinsey](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai) |

![Bar chart: 32% of organizations overall and 41% in the technology sector decided against buying at least one software product because they could build it with agentic coding tools.](https://lowob.com/assets/research/saas/rs-04-1.svg)

*Chart: **lowob** RESEARCH. Source: McKinsey, The state of AI in 2026; technology-sector figure as reported by Asianet Newsable.* [Link to this chart](#figure-1)

## What makes software exposed?

A CFO-focused analysis of the 2026 selloff sorted software into three tiers, and the test translates directly to a buyer's budget ([The SaaS CFO](https://www.thesaascfo.com/the-saaspocalypse-ai-agents-vibe-coding-and-the-changing-economics-of-saas/)).

**High exposure.** Most of these are true: the value is mainly interface and workflow convenience; pricing is entirely per seat; the product could be copied quickly with a coding agent; your data doesn't make it smarter over time; and few compliance or security requirements are built in.

**Moderate exposure.** Some defensibility: deep adoption, a partial data advantage, useful integrations that aren't critical.

**Lower exposure.** Most of these hold: a system of record with years of your data; compliance and security at the core; switching would mean real organizational change; agents need its data to work; and pricing already includes usage or outcomes.

The McKinsey figure shows buyers already acting on the first tier. Nearly a third have skipped at least one purchase because building was viable ([McKinsey](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai)). That figure counts organizations that skipped *at least one* product, which could be a small internal tool. It doesn't measure how much spending moved.

![Exposure map: lower exposure means keep, moderate means rent, high exposure means replace or build.](https://lowob.com/assets/research/saas/rs-04-2.svg)

*Chart: **lowob** RESEARCH. Source: tiers from The SaaS CFO (2026); placement by **lowob** RESEARCH.* [Link to this chart](#figure-2)

## Run the test on your own stack

Mara's highlighters map onto the tiers. Halden's budget sorted like this, by category.

| Category | Exposure | Why |
|---|---|---|
| General ledger, payroll | Lower | Records, audit trails, regulators |
| CRM (as the record) | Lower to moderate | Years of history; the interface on top is exposed |
| Help desk seats | Moderate to high | Agents now do much of the work the seats paid for |
| Sales data subscriptions | Moderate | Value moving to whoever orchestrates the data |
| Meeting notes, transcription | High | Commodity feature; value in the record it creates |
| Internal request forms, simple dashboards | High | Interface-only, seat-priced, easy to rebuild |
| Project boards for one team | High | Little data gravity, many alternatives |
| Security tooling | Lower | Compliance and trust are the product |

The pattern is consistent: the record holds, the screen on top of it doesn't.

## The build that looks cheap

Pink rows tempt people to build. A worked example follows, using **lowob** RESEARCH rules of thumb, which first appeared in the [2027 report on AI coding](https://lowob.com/research/ai-coding-2027/).

A 200-person company pays $15 per user per month for an internal request tracker: $36,000 a year. An engineer with a coding agent builds a working version in two weeks. The build looks almost free.

Then the company owns hosting, security reviews, access control, bug fixes and every new feature request for as long as the tool lives. If that takes 10% of one engineer's time, the build costs about the same as the subscription within a year or two. And McKinsey found about one organization in five already constrained by AI running costs ([McKinsey](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai)).

Building is still the right call for some pink rows: the ones specific to how your company works, used by one team, with no compliance needs. For the rest, the build is most valuable as bargaining power at the renewal table.

![Cumulative cost: subscription $36K, $72K and $108K over three years; building and owning it $38K, $68K and $98K. Worked example.](https://lowob.com/assets/research/saas/rs-04-3.svg)

*Chart: **lowob** RESEARCH. Source: lowob RESEARCH rules of thumb rather than survey data.* [Link to this chart](#figure-3)

## What to do with each pile

| Pile | At renewal | Watch for |
|---|---|---|
| Lower exposure (keep) | Negotiate on price and data access; sign longer if the price is right | Export rights, API limits, AI add-on charges |
| Moderate (rent) | Pilot a challenger as an overlay; renew short | Seats you no longer need |
| High (rent or build) | Replace, consolidate or build; renew month to month if you must | Shadow tools, duplicate spend |

## Who should care

- **Finance and operations leaders** preparing a 2027 software budget.
- **IT leaders** fielding requests to build internal tools with coding agents.
- **Vendors** in the high-exposure tier, whose customers are running exactly this test.

## What Halden decided

Of Halden's 61 rows, 14 came out pink. Mara approved builds for four of them, each with an owner and an end date. The other ten went into the renewal calendar as "replace or consolidate." The first green row to be challenged was the CRM, in chapter 5, where the record is safe and the screen on top isn't.

## What **lowob** would do

1. Score every contract against the five high-exposure signals; three or more puts it in the high pile.
2. For each high-exposure tool, write down whether you'd replace it, consolidate it or build it.
3. Before approving any build, cost three years of ownership, including 10% of an engineer.
4. For low-exposure systems, negotiate export rights and API access as hard as price.
5. Revisit the sort every six months; challengers move tools between piles fast.

> **Facing a renewal like this one?** Talk to Chris directly. **lowob** helps AI, Web3, fintech, gaming and media companies decide what to keep, rent or build, and how to run the renewal conversation. [Book a free consultation](https://lowob.com/contact/?offer=read&source=renewal-ch04) or email [chris@lowob.com](mailto:chris@lowob.com).

The [SaaS renewal checker](https://lowob.com/synapse/renewal-checker/) turns your contract list into a keep, rent-short or replace call, with a calendar of notice dates. [More free tools](https://lowob.com/tools/).

## Common questions

### Which SaaS tools will AI agents replace first?

Tools whose value is mostly the interface, that are priced only per seat, hold little proprietary data and have few compliance requirements. Simple trackers, dashboards and point tools for a single team are the usual examples.

### Which software is safe from AI disruption?

Systems of record with years of data, built-in compliance and audit trails, where agents need the data to work: the general ledger, payroll, security and core customer records. Their interfaces still change; the records hold.

### Is it cheaper to build software with AI than to buy it?

Often for the first version, rarely over three years. Hosting, security, access control and maintenance usually bring the cost close to the subscription within one to two years.

## Sources and notes

- [McKinsey: The state of AI in 2026](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai)
- [Asianet Newsable: Firms using AI coding tools to build software](https://newsable.asianetnews.com/business/firms-using-ai-coding-tools-to-build-software-ditching-purchases-articleshow-w2qa7zx)
- [The SaaS CFO: The SaaSpocalypse](https://www.thesaascfo.com/the-saaspocalypse-ai-agents-vibe-coding-and-the-changing-economics-of-saas/)
- The build example uses **lowob** RESEARCH rules of thumb rather than survey data.
- Halden & Co. and its people are a composite built for this series. Its numbers are illustrative.

## Changelog

- Dec 9, 2026: First published.

## Next move

Sort your own stack with the free [2027 stack builder](https://lowob.com/synapse/stack/) and the [2027 Stack Audit](https://lowob.com/research/the-2027-stack-audit/), or book **lowob** SYNAPSE to run the sort together. Building a tool that belongs in the rent pile? [Suggest it for review](https://lowob.com/contact/?offer=review&source=renewal-ch04).

[2027 stack builder](https://lowob.com/synapse/stack/)

[2027 Stack Audit](https://lowob.com/research/the-2027-stack-audit/)
