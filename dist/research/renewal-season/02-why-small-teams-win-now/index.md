# Why Small Teams Can Now Take On Giants

Source: https://lowob.com/research/renewal-season/02-why-small-teams-win-now/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-09
Updated: 2026-12-23
Function: Strategy

> Summary: Three changes let small software teams take on incumbents like ServiceNow and Salesforce: cheaper code, agents that need clean data and open connectors.

**In short:** Three changes let small software teams take on entrenched vendors in 2026. Coding agents cut the cost of building and configuring software, which used to be the incumbents' moat. Agents work best on clean, purpose-built data models, and that favors new products. Open connectors such as MCP made plugging in and switching cheaper. A small team can now cover some of the ground that used to take incumbents many years, though breadth and compliance paperwork still take time.

*[Renewal Season](https://lowob.com/research/renewal-season/) · Chapter 2 of 25 · Part I: The crack*

The incumbent arrived with five people and a 40-slide deck, and the challenger arrived with its CTO and a laptop. Tom, Halden's head of IT, gave both of them the same task: a new hire needs access to three tools by Monday, with a manager's approval. The incumbent showed a roadmap. The challenger built the workflow while the room watched, and it ran.

*Halden & Co. is a composite company built for this series. Its people, numbers and decisions are illustrative. Every figure about a real company is cited.*

**If you already know this:** skip to "What the demo can't show you." Speed in a demo is real, and so are the gaps it hides.

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| Serval, founded in 2024, raised $150 million at a $3 billion valuation, its third round in 12 months, selling against ServiceNow by name | Oct 2026 | [Fortune](https://fortune.com/2026/10/29/serval-servicenow-fight-series-c-3-billion-valuation-sequoia/) |
| Serval had been valued at $232 million in August 2025 and $1 billion in December 2025 | Aug and Dec 2025 | [Reuters via Yahoo Finance](https://finance.yahoo.com/news/ai-startup-serval-valued-1-110259800.html) |
| Linear, an issue tracker competing with Jira, was an 80-person company when it was valued at $1.25 billion | Jun 2025 | [Reuters via Dunya News](https://web.dunyanews.tv/en/Technology/888629-atlassian-competitor-linear-raises-funding-at-125billiondollar-valu) |
| Granola launched an MCP server in February 2026, opening its meeting notes to other AI tools | 2026 | [tl;dv review of Granola](https://tldv.io/ko/blog/granola-review/) |

![Bar chart: Serval's valuation went from about $232 million in August 2025 to $1 billion in December 2025 and $3 billion in October 2026.](https://lowob.com/assets/research/saas/rs-02-1.svg)

*Chart:* ***lowob*** *RESEARCH. Source: Reuters (via Yahoo Finance) for 2025; Fortune for 2026.*

## What was the incumbents' moat?

For most of the SaaS era, the hardest part of enterprise software was making it fit. Specialists spend months configuring a ServiceNow, Salesforce or NetSuite deployment, and that configuration becomes the company's process. Leaving means rebuilding the process.

Investors who backed one of the challengers said so directly. In a memo written in June 2024, Redpoint named ServiceNow's customizability as one of its largest moats, noting that people do all of the configuration and setup for its workflows. Their bet was that code generation would finally let a startup challenge an incumbent that entrenched ([Redpoint](https://www.redpoint.com/content-hub/written/ai-agents-for-it-service-management-our-investment-in-serval---/)).

That's the first change, and it's the biggest one.

![Three changes: configuration got cheap, agents need clean data, and connectors opened up.](https://lowob.com/assets/research/saas/rs-02-2.svg)

*Chart:* ***lowob*** *RESEARCH. Source: Redpoint (2024); wetheflywheel (2026); tl;dv and Clay (2026).*

## Change one: configuration got cheap

When an agent can write the workflow from a plain description, the months of configuration that protected the incumbent can shrink a lot. That works in both directions. The challenger can match the incumbent's features faster, and the customer can move its process onto the challenger faster.

Serval is the cleanest example. It describes itself as an AI-native IT service management platform. It was founded in 2024, and within two years it was raising money explicitly to replace ServiceNow, with ads that name it and a sales pitch built around switching ([Fortune](https://fortune.com/2026/10/29/serval-servicenow-fight-series-c-3-billion-valuation-sequoia/)).

## Change two: agents need clean data

An agent is only as good as the records it reads. Platforms that have been in place for years often carry custom fields nobody uses, duplicate records and old workarounds. New products get to start with a data model designed for agents to read and write.

This is why "AI-native" means something in CRM. One buyer's guide describes the category as several different bets under one label, from modern data models with AI features to products that generate the record itself from a team's email and calls ([wetheflywheel](https://wetheflywheel.com/en/guides/best-ai-native-crm/)). Chapter 5 covers that fight in detail.

## Change three: connectors made switching cheaper

The Model Context Protocol (MCP) gives AI tools a standard way to read from and act in other software. When a meeting-notes app, a CRM and a support tool all speak it, a customer can swap one of them with less rewiring of the rest.

Small vendors adopted it fast because it costs them little and widens their reach. Granola opened its notes through an MCP server in February 2026 ([tl;dv](https://tldv.io/ko/blog/granola-review/)), and Clay became a connector inside Claude in January 2026 ([Clay](https://clay.com/blog/clay-series-c-announcement-the-gtm-engineering-era-begins-now)). The incumbents followed, which helps buyers too.

## Why small teams move faster

Put the three changes together and a small team gets bargaining power it's never had.

- **Fewer people, more product.** Linear competed with Atlassian's Jira as an 80-person company ([Reuters via Dunya News](https://web.dunyanews.tv/en/Technology/888629-atlassian-competitor-linear-raises-funding-at-125billiondollar-valu)).
- **One product, one data model.** A young company usually has no acquisitions to stitch together, so the agent layer sits on the core instead of on top of it.
- **Engineers placed with customers.** Serval said it planned to hire over 500 people, including more than 100 engineers to work alongside customers ([The Next Web](https://thenextweb.com/news/serval-series-c-150m-3bn-valuation-sequoia)). That puts the vendor's own builders where the incumbent's consulting partner used to be.

## What the demo can't show you

Tom's demo was impressive, but it was still a demo, and there are four things a demo never shows.

![Four things a demo cannot show: breadth, paperwork, the vendor's future and the incumbent's case.](https://lowob.com/assets/research/saas/rs-02-3.svg)

*Chart:* ***lowob*** *RESEARCH. Source: **lowob** analysis; ServiceNow's argument as quoted by Fortune (Oct 2026).*

1. **Breadth.** The incumbent covers hundreds of edge cases the challenger hasn't met yet. Ask for the list of what isn't supported.
2. **Paperwork.** Certifications, audit reports and regulated-industry references take years to build.
3. **The vendor's own future.** A fast-growing startup can be acquired, change its pricing or run short of money. Ask about data export on day one.
4. **The incumbent's answer.** ServiceNow's response to Serval is that its edge is trusted data, workflows and governance, which a startup can't easily copy. It has also launched Flow, a standalone AI service desk priced at $2 per conversation ([Fortune](https://fortune.com/2026/10/29/serval-servicenow-fight-series-c-3-billion-valuation-sequoia/)). For a large regulated company, the governance point is often true. If ServiceNow is your incumbent, ask to see Flow do the same live task as the challenger, because that's the fairer comparison.

## Who should care

- **IT, operations and revenue leaders** with a heavily configured platform and a long list of changes waiting on an admin.
- **Companies with 50 to 1,000 people**, where a challenger's speed matters most and the incumbent's breadth matters least.
- **Large enterprises** looking for a department to pilot in. Chapter 3 shows how most challengers get in the door.

## What Halden decided

Tom didn't switch that week. He asked the challenger to run alongside the existing service desk for one team for 45 days, with the incumbent's records as the source of truth. Running as an overlay first and replacing later is what chapter 3 is about, and the IT service desk renewal itself comes up in chapter 14.

## What lowob would do

1. Give every vendor in a renewal the same live task, set by you, and watch them do it.
2. Ask the challenger for a written list of what it doesn't support yet.
3. Ask both vendors how their product connects to other AI tools, and whether they support MCP.
4. Check what data you can export, in what format, and how often, before you sign anything.
5. Price the incumbent's configuration backlog in admin hours. That number belongs in the comparison.

> **Facing a renewal like this one?** Talk to Chris directly. **lowob** helps AI, Web3, fintech, gaming and media companies decide what to keep, rent or build, and how to run the renewal conversation. [Book a free consultation](https://lowob.com/contact/?offer=read&source=renewal-ch02) or email [chris@lowob.com](mailto:chris@lowob.com).

Before your next renewal, list the contracts in the free [SaaS renewal checker](https://lowob.com/synapse/renewal-checker/). It sorts them by exposure and gives you the notice dates. [More free tools](https://lowob.com/tools/).

## Common questions

### What does AI-native software mean?

AI-native software is designed from the start for AI agents to read its data and act in it. Pricing varies a lot, and one guide to AI-native CRMs lists some that charge per seat, some per credit and some per assistant ([wetheflywheel](https://wetheflywheel.com/en/guides/best-ai-native-crm/)). Older platforms with AI features added on top are usually called AI-enabled.

### Is it risky to buy from a young AI startup?

It does carry real risks, including acquisition, pricing changes and missing features. You can reduce them with a pilot, written export terms and a short first contract.

### What is MCP?

The Model Context Protocol is an open standard that lets AI tools connect to other software in a consistent way, so one assistant can read from and act in many tools.

## Sources and notes

- [Fortune: Serval's fight with ServiceNow](https://fortune.com/2026/10/29/serval-servicenow-fight-series-c-3-billion-valuation-sequoia/)
- [Reuters via Yahoo Finance: Serval valued at $1 billion](https://finance.yahoo.com/news/ai-startup-serval-valued-1-110259800.html)
- [The Next Web: Serval raises $150m](https://thenextweb.com/news/serval-series-c-150m-3bn-valuation-sequoia)
- [Redpoint: Our investment in Serval](https://www.redpoint.com/content-hub/written/ai-agents-for-it-service-management-our-investment-in-serval---/)
- [Reuters via Dunya News: Linear raises at $1.25 billion](https://web.dunyanews.tv/en/Technology/888629-atlassian-competitor-linear-raises-funding-at-125billiondollar-valu)
- [wetheflywheel: Best AI-native CRMs](https://wetheflywheel.com/en/guides/best-ai-native-crm/)
- [tl;dv: Granola review](https://tldv.io/ko/blog/granola-review/)
- [Clay: announcements](https://clay.com/blog/clay-series-c-announcement-the-gtm-engineering-era-begins-now)
- Halden & Co. and its people are a composite built for this series. Its numbers are illustrative.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Why Small Teams Can Now Take On Giants. **lowob**. Published December 9, 2026, updated December 23, 2026. [https://lowob.com/research/renewal-season/02-why-small-teams-win-now/](https://lowob.com/research/renewal-season/02-why-small-teams-win-now/)

BibTeX

```
@online{lowob2026renewalseason02whysmallt,
  author  = {{lowob RESEARCH}},
  title   = {Why Small Teams Can Now Take On Giants},
  organization = {lowob},
  date    = {2026-12-09},
  url     = {https://lowob.com/research/renewal-season/02-why-small-teams-win-now/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added ServiceNow's Flow and its $2 per conversation price, and corrected the claim that AI-native software is usually priced by usage.
- Dec 9, 2026: First published.

## Next move

See which of your tools have credible challengers with the free [2027 stack builder](https://lowob.com/synapse/stack/), or book **lowob** SYNAPSE for a stack audit. Building a challenger yourself? [Suggest it for review](mailto:chris@lowob.com?subject=Tool%20review).

[2027 stack builder](https://lowob.com/synapse/stack/) [Suggest it for review](mailto:chris@lowob.com?subject=Tool%20review)
