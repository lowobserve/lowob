# What Is an AI Center of Excellence? AI CoE Guide for 2027

Source: https://lowob.com/research/what-is-an-ai-center-of-excellence/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-14
Updated: 2026-12-23
Function: Strategy

> Summary: An AI center of excellence (AI CoE) sets AI standards, runs intake and pilots, and builds skills. Who's in one, how it's organized, and how small it can be.

**An AI center of excellence (AI CoE) is a small internal team that sets a company's AI standards, runs intake and pilots, and helps other teams build skills. It matters more as AI spreads: McKinsey's [August 25, 2026 survey](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai) of 1,719 respondents found 44% say AI is scaling across their enterprise, up from 38% a year earlier. Microsoft's guidance says to build the CoE from teams you already have, start it centralized, and move to an advisory group once AI governance is embedded in platform operations.**

**IN SHORT:** A CoE owns the rules, the queue of requests and the record of what AI is doing in the company. It should do some work itself, mostly pilots and reusable assets, and hand delivery to teams as they get capable. It needs a named leader and an executive sponsor more than it needs headcount, and in a mid-size firm two or three people with a written mandate can cover it. That's **lowob**'s view, since no survey read for this page measures CoE headcount or publishes how many companies have one.

## Key facts

| Fact | Detail |
| --- | --- |
| Microsoft's list of CoE responsibilities | 8 areas, 7 core plus 1 optional: AI strategy, AI skills, pilot projects, AI standards, intake and prioritization, reusable assets, measuring outcomes, and (optional) managing AI services ([Microsoft Learn](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/scenarios/ai/center-of-excellence), page dated April 10, 2026, read December 2026) |
| Microsoft's placement advice | Build on existing teams; fold AI into a Cloud Center of Excellence if one exists; create a standalone team only if existing teams can't support AI or critical risks exist |
| Microsoft's evolution advice | Start centralized, then move to an advisory approach once AI governance is embedded in platform operations |
| How AI work is organized | Risk and compliance, and data governance, are often fully centralized, for example in a CoE; tech talent and adoption are most often hybrid ([McKinsey](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai-how-organizations-are-rewiring-to-capture-value), March 12, 2025) |
| AI scaling, 2026 | 44% say AI is scaling across the enterprise (38% a year earlier); 54% at $1B+ organizations, about one-third at smaller ones ([McKinsey](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai), August 25, 2026) |
| Agent governance | Of the close to three-quarters planning agentic AI within two years, 21% report a mature agent governance model ([Deloitte](https://www.deloitte.com/us/en/about/press-room/state-of-ai-report-2026.html), January 21, 2026) |
| EU AI Act Article 4 | Amended by [Regulation (EU) 2026/1744](https://eur-lex.europa.eu/eli/reg/2026/1744/oj?locale=en), in force July 27, 2026. Providers and deployers must still take measures to support staff AI literacy, but don't have to guarantee any specific level |
| US federal agencies | OMB M-25-21 (April 3, 2025) requires a Chief AI Officer and, at CFO Act agencies, an AI Governance Board; it doesn't mention a center of excellence |

## What is an AI center of excellence (AI CoE)?

An AI center of excellence is an internal team that concentrates AI expertise, writes the rules for how the company uses AI, and helps everyone else adopt it. The name follows earlier centers of excellence for other technology, such as the Cloud Center of Excellence that Microsoft's guidance mentions. "AI CoE" is the short form, and "artificial intelligence center of excellence" means the same thing.

Its job is to stop AI adoption from going two bad ways at once. One is fragmentation, where every team buys its own tool and nobody knows what's running. The other is a free-for-all with no standards, where customer data ends up in a chatbot nobody approved. A CoE sits between the two by owning the standards, the intake of new requests, and the inventory of AI in use.

It gets confused with two of its neighbors. A governance committee approves and oversees but doesn't build (more on that below), and a central AI build team builds but doesn't usually set company-wide policy. A CoE does some of both, then steps back as teams learn to work inside the rules.

| An AI CoE is | An AI CoE isn't |
| --- | --- |
| The owner of AI standards, intake and the AI inventory | The only team allowed to use AI |
| A source of approved patterns and reusable assets | A queue every request has to wait in |
| Accountable to an executive sponsor | A side project of the IT helpdesk |

The table above is **lowob**'s framing. If your company has no AI in use and no plans for any, you don't need this page yet. Start with an owner and an [acceptable use policy](https://lowob.com/research/what-is-an-ai-acceptable-use-policy/) first.

## What does an AI CoE do?

An AI CoE sets strategy, builds skills, leads pilots, sets standards, runs intake, builds reusable assets and measures outcomes, going by the detailed list in Microsoft's Cloud Adoption Framework. Its [AI CoE page](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/scenarios/ai/center-of-excellence) (dated April 10, 2026, read December 2026) names eight responsibilities, seven core and one optional. Microsoft sells AI platforms, so read it as vendor guidance, though none of the eight responsibilities names a Microsoft product.

The third column below is **lowob**'s illustrative scaling for a firm of 20 to 500 people, and it isn't from Microsoft.

| Responsibility (Microsoft) | In a large enterprise | In a firm of 20 to 500 people (illustrative) |
| --- | --- | --- |
| Define AI strategy | Align AI with business goals and a responsible AI policy | One page on where AI is used first and why |
| Develop AI skills | Learning pathways and hands-on labs | Role-based briefings and an [AI literacy](https://lowob.com/research/what-is-ai-literacy/) record |
| Lead pilot projects | A prioritized set of proofs of concept | One pilot at a time on the commercial line |
| Define and enforce AI standards | Governance, security, bias and transparency reviews | [Acceptable use policy](https://lowob.com/research/what-is-an-ai-acceptable-use-policy/), a data rule, approval rules |
| Create intake and prioritization workflows | Structured intake and an AI backlog | A shared list of requests with a monthly decision |
| Develop reusable assets | Checklists, templates, code libraries | Approved prompts, a vendor question set, an impact assessment template |
| Measure and report outcomes | Adoption, compliance and cycle-time measures | A quarterly note to leadership on uses, outcomes and incidents |
| Manage AI services (optional) | Model monitoring and lifecycle management | Usually left to vendors |

Going by the 2026 data, measurement is the row to take most seriously. McKinsey's [2026 survey](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai) defines high performers as the 6% of respondents who attribute at least 5% of EBIT (earnings before interest and taxes) to AI, and they're twice as likely as others to report defined impact measurement and senior-leader commitment. Across all respondents, 37% say AI contributed positively to EBIT, about level with 2025.

The other difference is workflow redesign. Nearly three-quarters of McKinsey's high performers redesigned workflows, up from 55% the year before, against about one-quarter of everyone else. A CoE that only approves tools tends to stay at the surface, and Deloitte's [2026 survey](https://www.deloitte.com/us/en/about/press-room/state-of-ai-report-2026.html) puts numbers on that split: 37% of companies use AI only at a surface level, and 30% are redesigning key processes.

## Who should be in an AI center of excellence?

Microsoft names four groups for an AI center of excellence. An **AI CoE leader** acts as the single point of contact, and a **steering committee** of business and IT leaders sets direction. Business leaders identify use cases and data and judge whether a model is doing its job. Technical experts cover the build and risk side: Microsoft lists senior data scientists, machine learning engineers, AI governance experts, AI security specialists and AI operations.

Above all of them sits an executive sponsor. Microsoft says executive sponsorship brings budget, authority and credibility, and it recommends monthly progress reviews with sponsors and direct access to C-level decision makers. Without that backing, the page says, "the AI CoE can't enforce standards or drive organizational change."

The sponsor is what makes a "no" stick and what gets a pilot funded. For the rest of the team, Microsoft says to build on what you have. If a Cloud Center of Excellence already exists, fold AI into it, and create a standalone team only if existing teams can't support AI or critical risks exist. In **lowob**'s view, for most mid-size firms that means the CoE is a part-time role for people who already run IT, security, data or operations, plus one business owner. The one person who shouldn't lead it is whoever is most excited about a single tool, because the leader's job is the queue and the rules, and a tool champion tends to approve their own tool first.

## How should an AI CoE be organized: centralized, hybrid or advisory?

Start an AI CoE centralized, move to hybrid as teams build their own skills, and end as an advisory group. That's **lowob**'s reading of two sources: Microsoft describes the start and the end, and McKinsey's survey shows the hybrid middle.

Microsoft's page recommends starting centralized and moving to an advisory approach as maturity grows, once AI governance is embedded in platform operations. Its steps are to recognize the inflection points, embed AI delivery in platform teams, and then move to advisory. The page doesn't use the word "federated".

McKinsey's [March 12, 2025 survey](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai-how-organizations-are-rewiring-to-capture-value) shows how companies split the work in practice. Fielded online July 16 to 31, 2024, with 1,491 participants in 101 nations, it found risk and compliance, and data governance, are often fully centralized, for example in a CoE, while tech talent and adoption are most often hybrid or partially centralized. Organizations under $500 million in revenue are more likely to fully centralize tech talent and adoption, although McKinsey gives no percentage for that last finding.

![Microsoft's model ends with an advisory group that sets guardrails. Diagram of three AI CoE stages: centralized, where the CoE approves and delivers; hybrid, standards central and delivery in teams; advisory, guardrails and exceptions.](https://lowob.com/assets/research/batch-c/what-is-an-ai-center-of-excellence-3.svg)

*Chart:* ***lowob*** *RESEARCH. Source:* ***lowob*** *reading of Microsoft Learn, Establish an AI Center of Excellence (page dated April 10, 2026) and McKinsey, March 12, 2025*

| Stage | Typical model | Sign it's time to move on |
| --- | --- | --- |
| Starting | Centralized: the CoE approves and often delivers | Requests queue for weeks |
| Scaling | Hybrid: standards stay central, delivery sits in teams | Teams have their own capable owners |
| Mature | Advisory: the CoE sets guardrails and reviews exceptions | Governance runs inside normal approval routes |

This stage table is **lowob**'s reading of Microsoft and McKinsey, and neither source publishes it in this form. In the McKinsey split, risk and data governance tend to stay central even when delivery moves out, so an advisory CoE still holds the rules, but teams stop waiting for it.

## When should an AI CoE step back from approving everything?

An AI CoE should step back when it becomes the reason work is slow. The warning signs Microsoft lists are approval delays and knowledge bottlenecks, and product teams and the CoE debating priorities instead of delivering value. Its advice is direct: "Replace the CoE gatekeeper model that blocks work with an advisory group that sets guardrails."

Before that can happen, governance has to live somewhere other than the CoE's inbox, which Microsoft describes as AI governance embedded in platform operations. In a mid-size firm that usually means the approval rules sit inside the normal purchasing and security review, the AI inventory is updated by whoever adds a use, and the CoE reviews exceptions and the quarterly record.

It's worth planning for the step back from day one. Deloitte found the share of workers with sanctioned AI tools rose from under 40% to around 60% in a year. A CoE that personally approves every use won't keep up with that rate of change, and the teams it slows down will route around it.

![Only 21% of agentic AI planners report a mature governance model. Bar chart of Deloitte 2026: about 75% plan agentic AI within two years, 21% of those have mature agent governance, 25% moved 40%+ of pilots, 37% surface use.](https://lowob.com/assets/research/batch-c/what-is-an-ai-center-of-excellence-2.svg)

*Chart:* ***lowob*** *RESEARCH. Source: Deloitte, State of AI in the Enterprise 2026 press release, January 21, 2026 (3,235 business and IT leaders, 24 countries, surveyed August to September 2025)*

There's more at stake with agents. An AI agent is software that takes actions toward a goal, beyond answering questions (see [what is an AI agent](https://lowob.com/research/what-is-an-ai-agent/)). Deloitte's survey of 3,235 business and IT leaders found close to three-quarters plan to deploy agentic AI within two years, and 21% of those report a mature model for agent governance.

**Worked example (arithmetic on Deloitte's figures, approximate).** Deloitte's 21% is a share of the planners only. To put it on the same base as the other bars, multiply: about 75% plan agentic AI × 21% with mature governance = 0.75 × 0.21 = 0.1575, or roughly 16 in every 100 respondents. The other 59 or so in every 100 (75 minus 16) plan agents without a mature governance model. The figure is approximate because Deloitte says "close to three-quarters" rather than giving an exact share.

Deloitte also found 25% have moved 40% or more of their AI pilots into production, and 54% of all respondents expect to reach that level in three to six months, according to the [full report](https://www.deloitte.com/content/dam/assets-shared/docs/about/2025/state-of-ai-2026-global.pdf).

## How small can an AI CoE be?

In a firm of 20 to 500 people, two or three people part-time can run one, provided someone owns it and it has a written mandate. That's **lowob**'s view. No survey read for this page measures CoE headcount, and McKinsey and Deloitte don't publish the share of companies with a CoE at all.

Two published sources point toward keeping it small. Microsoft says to build on existing teams rather than hire a new one, and McKinsey's 2025 survey found firms under $500 million in revenue are more likely to centralize talent and adoption fully. Put together, the mid-size version is a few existing people with a clear mandate, holding the work in one place.

Size matters for how fast AI spreads, too. McKinsey's 2026 survey found 54% of respondents at $1 billion-plus organizations say AI is scaling across the enterprise, against about one-third at smaller organizations. On agents the gap is wider: 40% of large organizations are scaling AI agents, up from 27% a year earlier, while smaller organizations stayed flat at 22%.

![54% at $1B+ firms say AI is scaling, vs about a third at smaller ones. Bar chart of McKinsey 2026: all respondents 38% in 2025 and 44% in 2026, smaller organizations about 33%, $1B+ revenue organizations 54%.](https://lowob.com/assets/research/batch-c/what-is-an-ai-center-of-excellence-1.svg)

*Chart:* ***lowob*** *RESEARCH. Source: McKinsey, The state of AI in 2026: On the road to ROI, August 25, 2026 (1,719 participants, 97 nations, surveyed May 4 to June 8, 2026)*

**Worked example (illustrative).** A 200-person firm sets up a three-person CoE inside existing jobs. The hours are **lowob**'s assumptions.

- The leader, an operations head, gives it 8 hours a week. That covers intake, the monthly decision meeting and the quarterly note.
- The IT and security lead gives 4 hours a week to standards, vendor reviews and the AI inventory.
- One business owner from sales or service gives 4 hours a week to running the current pilot.

That's 8 + 4 + 4 = 16 hours a week. On a 40-hour week, 16 ÷ 40 = 0.4 of one full-time person, spread across three people. If each pilot runs six weeks and only one runs at a time, a 13-week quarter fits two pilots (13 ÷ 6 = 2.2, rounded down), with the spare week used to write up results. If 15 requests arrive in that quarter, the monthly decision meeting turns 15 requests into two pilots, a handful of approved uses under existing standards, and a list of declines with reasons. None of these figures is a benchmark. They show the scale **lowob** would plan for.

The smallest possible version is naming one owner before any tool is bought. [Gateway 0](https://lowob.com/research/gateway-zero-three-decisions-before-any-ai-tool/), the first step in **lowob**'s Build Order, asks for that before anything else happens. That's a CoE of one, and it's where most mid-size firms should start before growing to two or three people part-time.

## What's the difference between an AI CoE and an AI governance committee?

An AI governance committee approves and oversees, while a CoE also does work: pilots, reusable assets, skills and support for teams. Microsoft's model contains both, since the steering committee of business and IT leaders sits inside the CoE structure and the CoE leader does the day-to-day work.

Ownership of governance is still often at the top. McKinsey's March 2025 survey found 28% of respondents whose organizations use AI say the CEO oversees AI governance, less common at firms with $500 million or more in revenue, and 17% say the board does. McKinsey's 2026 article says nothing about operating models, CoEs or governance ownership, so there's no newer figure to compare.

In practice they answer different questions. The committee decides whether a category of use is acceptable and who's accountable, and the CoE turns those decisions into a policy people can follow, a template they can reuse, and a pilot that proves a use works. For the policy side, see [what is AI governance](https://lowob.com/research/what-is-ai-governance/). For a risk framework the CoE can adopt rather than write from scratch, see the [NIST AI Risk Management Framework](https://lowob.com/research/what-is-the-nist-ai-risk-management-framework/) and how it compares with [ISO 42001](https://lowob.com/research/nist-ai-rmf-vs-iso-42001/).

A small firm doesn't need both bodies. One leader with a sponsor who reviews the record monthly covers the committee's job.

## What rules does an AI CoE need to track?

It depends on where the company operates and who it serves. This page covers two documents: the EU AI Act's AI literacy article, and, for US federal agencies only, OMB memo M-25-21. This section reports what the documents and their summaries say. It isn't legal advice.

**EU AI Act Article 4 (AI literacy).** The original Article 4 required providers and deployers of AI systems to take measures to ensure their staff's AI literacy, and applied from February 2, 2025, according to a [third-party summary by trussed.ai](https://trussed.ai/resources/digital-omnibus-eu-ai-act-ai-literacy-obligation) of Commission material. The EU has since amended the Act. [Regulation (EU) 2026/1744](https://eur-lex.europa.eu/eli/reg/2026/1744/oj?locale=en), the Digital Omnibus on AI, is dated July 8, 2026, amends Regulation (EU) 2024/1689, and entered into force July 27, 2026. The [amended Article 4](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ:L_202601744) (read December 23, 2026) keeps the duty on providers and deployers in a softer form. They have to take measures to support the development of AI literacy among staff and others who use AI systems on their behalf, but they don't have to guarantee any specific level for any individual. The Commission and Member States must support those efforts, and the Commission must publish practical examples of compliance on a single information platform. For more, see [what is AI literacy](https://lowob.com/research/what-is-ai-literacy/).

Nothing in the material read for this page ties Article 4 to a CoE or to a training record. In **lowob**'s view, the skills row in Microsoft's list is a sensible home for any AI training record a company chooses to keep. The same regulation's recitals put the high-risk obligations for Annex III systems at December 2, 2027, and those tied to the Act's first annex at August 2, 2028. [Steptoe](https://www.steptoe.com/en/news-publications/steptechtoe-blog/eu-ai-act-amendments-enter-into-force.html) (July 30, 2026) also reports a new prohibition on certain AI that generates intimate images or child sexual abuse material from December 2, 2026. Those dates are listed here for context.

**OMB M-25-21 (US federal agencies only).** The [memo](https://www.whitehouse.gov/wp-content/uploads/2025/02/M-25-21-Accelerating-Federal-Use-of-AI-through-Innovation-Governance-and-Public-Trust.pdf), dated April 3, 2025, applies to Executive Branch departments and agencies. Its deadlines, all of which had passed by April 2026:

| Requirement in M-25-21 | Who | Deadline in the memo |
| --- | --- | --- |
| Designate a Chief AI Officer (Appendix §3(a)(i)) | Each agency | Within 60 days |
| Convene an AI Governance Board, chaired at Deputy Secretary level with the Chief AI Officer as vice-chair (§3(a)(ii)) | Each CFO Act agency | Within 90 days |
| Publish an AI Strategy (§2(a)) | CFO Act agencies | Within 180 days |
| Document minimum practices for high-impact AI (Section 4) | Agencies | Within 365 days |

The memo doesn't mention a "center of excellence". The roles it does name are the Chief AI Officer and the AI Governance Board. OMB has reissued AI guidance before, so confirm M-25-21 is still the current memo.

## What are the common mistakes?

The common mistakes are in how the CoE gets set up, starting with who backs it.

- **No executive owner.** Microsoft is plain that without executive backing the CoE "can't enforce standards or drive organizational change". Without a sponsor, you end up publishing standards nobody follows.
- **Building instead of enabling.** If the CoE delivers every use, it turns into the bottleneck it was meant to prevent, and that's when you see Microsoft's warning signs (approval delays, knowledge bottlenecks, debating priorities).
- **Measuring activity.** The number of pilots doesn't tell you much. McKinsey's high performers are twice as likely to report defined impact measurement, so record which uses changed an outcome.
- **Approving tools without changing work.** Deloitte's 37% surface-level figure is what that looks like in survey data. The high performers in McKinsey's data redesigned workflows at roughly three times the rate of everyone else (nearly three-quarters against about one-quarter).
- **Starting everywhere.** **lowob**'s view is to start on the commercial line, sales and service, where outcomes are measurable and the record is easy to keep.
- **A standalone team by default.** Microsoft says to build on existing teams and create a standalone one only if they can't support AI or critical risks exist.

## The lowob view

A CoE's lasting job is to own the record, meaning the AI inventory, the autonomy level and approver for each use, the decision log, and the outcomes written back each quarter. You can rent the wiring and move the builds out to teams, but the record is what lets the CoE step back to an advisory role without losing track of what's running.

If you're shopping for AI center of excellence services, outside firms can help write the mandate, the standards and the first pilot. The record and the sponsor have to sit inside the company, because a CoE run entirely by a consultant stops when the contract does.

## What lowob would do

1. Write a half-page mandate first: the leader, the executive sponsor, the standards the CoE holds and how requests reach it.
2. Name the sponsor and book monthly reviews, as Microsoft recommends.
3. Build from existing people. Use the 0.4 full-time-equivalent example above as a starting size for a mid-size firm.
4. Start centralized, and write down the signal for stepping back: requests waiting more than a few weeks.
5. Keep the AI inventory, decision log and quarterly outcomes in one place from day one.
6. Pick one pilot on the commercial line and measure one outcome before and after.

## Common questions

### What is an AI center of excellence?

An AI center of excellence is an internal team that sets AI standards, runs intake and pilots, and builds skills, so AI adoption is neither fragmented nor ungoverned. Microsoft's Cloud Adoption Framework lists eight responsibilities for one.

### What does AI CoE stand for?

AI CoE stands for AI center of excellence, an internal team that owns AI standards, intake, pilots and skills.

### What does an AI CoE do?

An AI CoE covers strategy, skills, pilots, standards, intake and prioritization, reusable assets, and measuring outcomes. That's Microsoft's list, and it adds managing AI services as an optional eighth.

### Who should be in an AI center of excellence?

You need a named leader, an executive sponsor, a steering committee of business and IT leaders, business leads who know the use cases, and technical, security and governance expertise. Draw them from existing teams where possible.

### What is Microsoft's AI center of excellence guidance?

Microsoft's AI center of excellence guidance is a page in its Cloud Adoption Framework, dated April 10, 2026. It recommends building on existing teams, starting centralized and moving to an advisory group that sets guardrails. Microsoft sells AI platforms, so read it as vendor guidance.

### Does a small company need an AI CoE?

A small company needs the functions of one: an owner, an inventory, standards, intake and a record of decisions. In **lowob**'s view two or three people part-time can cover them in a firm of 20 to 500.

### Should an AI CoE be centralized or federated?

Microsoft recommends starting centralized and moving to advisory. McKinsey's 2025 survey found risk and data governance are often fully centralized, while talent and adoption are most often hybrid. Microsoft's page doesn't use the word "federated".

### What's the difference between an AI CoE and an AI governance committee?

A governance committee approves and oversees AI use, and a CoE does hands-on work as well, with pilots, reusable assets, skills and support for teams.

### How many companies have an AI center of excellence?

No source read for this page publishes that figure. McKinsey's 2026 survey and Deloitte's 2026 survey don't report a share of companies with a CoE.

### Does the EU AI Act require an AI center of excellence?

The documents read for this page don't say so. Article 4 concerns staff AI literacy, and since the July 2026 amendment it asks providers and deployers to support that literacy without guaranteeing any specific level.

## Next move

Write a half-page mandate for your AI CoE this week: its owner, its sponsor, the standards it holds and how requests reach it. Circulate it with the current AI inventory attached, even if the inventory is a short list.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=batchc-bc-11)

[Book a free one-hour consultation](https://lowob.com/contact/?offer=read&source=batchc-bc-11) to go through your AI mandate, intake and record.

The dates these rules hang on, from the EU AI Act to Colorado, are tracked, with calendar files to download, on the [groundcontrol by **lowob** BETA regulatory dates](https://lowob.com/research/ground-control/regulation/) page.

## Sources

- [Microsoft Learn: Establish an AI Center of Excellence, Cloud Adoption Framework (page dated April 10, 2026; read December 2026)](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/scenarios/ai/center-of-excellence). Vendor guidance; Microsoft sells AI platforms.
- [McKinsey: The state of AI: How organizations are rewiring to capture value (March 12, 2025)](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai-how-organizations-are-rewiring-to-capture-value). Online survey, July 16 to 31, 2024, 1,491 participants in 101 nations, weighted by GDP; self-reported.
- [McKinsey: The state of AI in 2026: On the road to ROI (August 25, 2026)](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai). Online survey, May 4 to June 8, 2026, 1,719 participants in 97 nations, 36% at $1B+ revenue organizations; self-reported.
- [Deloitte: State of AI in the Enterprise 2026 press release (January 21, 2026)](https://www.deloitte.com/us/en/about/press-room/state-of-ai-report-2026.html). 3,235 business and IT leaders, 24 countries, August to September 2025.
- [Deloitte: State of AI in the Enterprise 2026, full report](https://www.deloitte.com/content/dam/assets-shared/docs/about/2025/state-of-ai-2026-global.pdf). Read December 23, 2026, for the 54% figure.
- [EUR-Lex: Regulation (EU) 2026/1744 (July 8, 2026)](https://eur-lex.europa.eu/eli/reg/2026/1744/oj?locale=en). Used for the dates and the amended Article 4, read December 23, 2026.
- [Steptoe: EU AI Act amendments enter into force (July 30, 2026)](https://www.steptoe.com/en/news-publications/steptechtoe-blog/eu-ai-act-amendments-enter-into-force.html). Law firm summary of the amended Article 4 and new dates.
- [trussed.ai: Digital Omnibus and the EU AI Act AI literacy obligation](https://trussed.ai/resources/digital-omnibus-eu-ai-act-ai-literacy-obligation). Third-party summary of the original Article 4.
- [OMB: Memorandum M-25-21, Accelerating Federal Use of AI through Innovation, Governance, and Public Trust (April 3, 2025)](https://www.whitehouse.gov/wp-content/uploads/2025/02/M-25-21-Accelerating-Federal-Use-of-AI-through-Innovation-Governance-and-Public-Trust.pdf). Applies to US Executive Branch departments and agencies.

*Last checked December 13, 2026, with the amended Article 4 and Deloitte's full report read December 23, 2026. Written by* ***lowob** RESEARCH**.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is an AI Center of Excellence? AI CoE Guide for 2027. **lowob**. Published November 14, 2026, updated December 23, 2026. [https://lowob.com/research/what-is-an-ai-center-of-excellence/](https://lowob.com/research/what-is-an-ai-center-of-excellence/)

BibTeX

```
@online{lowob2026whatisanaicenterofexcellence,
  author  = {{lowob RESEARCH}},
  title   = {What Is an AI Center of Excellence? AI CoE Guide for 2027},
  year    = {2026},
  publisher = {lowob RESEARCH},
  url     = {https://lowob.com/research/what-is-an-ai-center-of-excellence/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected the update date, because this page already cited sources newer than the old one.
- December 23, 2026: Described the amended EU AI Act Article 4 from the regulation itself, and corrected Deloitte's 54% figure to a share of all respondents.
- December 13, 2026: Rebuilt around the search "ai center of excellence". Added McKinsey's August 25, 2026 survey and Deloitte's 2026 survey with two charts, plus a stage diagram. Updated EU AI Act Article 4 for Regulation (EU) 2026/1744 (in force July 27, 2026), as reported by Steptoe. Replaced the Jones Day summary with OMB memo M-25-21 and added its deadlines as the memo states them. Removed a Microsoft quote ("at the onset accelerates AI adoption") that no longer appears on Microsoft's page and paraphrased the advice. Added McKinsey's 101-nation and July 16 to 31, 2024 fieldwork details and its CEO and board oversight figures. Labeled the team-size view and the stage table as **lowob**'s. Added sections on who sits in a CoE, when it should step back, how small it can be, and the difference from a governance committee, a worked staffing example, and ten common questions.
- November 14, 2026: First published.
