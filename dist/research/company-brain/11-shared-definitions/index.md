# How do you give every number one meaning?

Source: https://lowob.com/research/company-brain/11-shared-definitions/
Publisher: lowob (https://lowob.com)
Published: 2026-12-02 · Updated: 2026-12-08

> Summary: A data definitions glossary template for AI: the three-people test, a ten-term starter glossary, and how to make every tool and agent use it.

*Updated 8 December 2026 · Next review: June 2027*

The 60-second version

A data definitions glossary gives every core term (customer, lead, deal, won, active) one written meaning that every tool and agent applies the same way. Ask three people how much new business you won last quarter: if you get three numbers, your definitions disagree, and every report, dashboard and agent that reads your systems inherits the disagreement. The fix is to give each term an owner, a rule a machine can apply, examples at the edges, and the system where it's enforced. Keep them in a short glossary as plain text that every tool and agent reads, and, once you have metrics that matter, in a semantic layer that calculates them the same way everywhere. Gartner names missing shared meaning as a leading cause of inaccurate agents and wasted spending. It's also one of the cheapest fixes in this series: a few hours of argument, written down once.

**Do this first:** **Run the three-people test** this week.

Short on time? Start with [how to build a company brain in 5 steps](https://lowob.com/research/build-your-company-brain/).

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| Gartner said a lack of semantics causes inaccurate AI agents and wasted spending, and advised a context layer as core infrastructure | May 2026 | [Gartner](https://www.gartner.com/en/newsroom/press-releases/2026-05-11-gartner-says-lack-of-semantics-causes-inaccurate-artificial-intelligence-agents-and-wasted-spending) |
| Only 25% of enterprises run a governed semantic layer; 57% traced a confident, wrong agent answer in six months to missing or inconsistent business context | 2026 | [VentureBeat](https://venturebeat.com/orchestration/wall-street-is-debating-the-ai-buildout-enterprises-just-answered-86-say-their-gpus-run-at-half-capacity-or-less) |
| 68% of respondents in a 2026 Validity survey had a revenue, pipeline or performance number challenged or walked back because the underlying data was wrong | 2026 | [Diginomica, on Validity](https://diginomica.com/how-poor-crm-data-continues-plague-marketings-ai-initiatives-board-may-not-see-it) |

Chart: **lowob** RESEARCH. [Link to this chart](#figure-1)

## Why do definitions decide whether agents work?

An agent doesn't know what your words mean. It knows what words usually mean, and what your systems contain. When the CRM has a stage called "Qualified" that sales uses for "had a first call" and marketing uses for "matched our ideal-client profile," an agent asked "how many qualified leads did we get?" will count something, confidently, and it'll be wrong for half the room.

People cope with ambiguity by asking. Agents fill the gap. That's why Gartner put missing semantics at the center of inaccurate agents in 2026, and why only a quarter of enterprises ran a governed semantic layer while 57% had traced a confident, wrong agent answer to missing or inconsistent business context.

It's not only an AI problem. In one 2026 survey, 68% of respondents had a revenue, pipeline or performance number challenged or walked back because the data underneath was wrong. Definitions that disagree are usually the reason.

## How do you know your definitions disagree?

Before writing anything, measure the problem. Ask three people, separately, the same three questions:

1. How much new business did we win last quarter?
2. How many active customers do we have?
3. How many qualified leads came in last month?

Write down each answer and, more important, how each person got it: which tool, which filter, which date range, what they included and left out. Disagreement is normal. Three different numbers for question 1 is the most common result we see.

The differences fall into a few patterns:

| Pattern | Example |
| --- | --- |
| **Different start points** | One counts signed date, one counts first invoice, one counts kickoff |
| **Different inclusions** | Renewals counted as new business by one person and excluded by another |
| **Different sources** | CRM versus billing versus a spreadsheet |
| **Different thresholds** | "Active" means logged in this month, paid this quarter, or has an open project |
| **Different stages** | "Qualified" set by marketing's form score or by sales after a call |

Each pattern is a decision someone needs to make once, in writing.

## Which terms should you define first?

Start with the terms that appear in reports, in agent prompts and in arguments. For most companies that's ten to fifteen.

| Group | Terms |
| --- | --- |
| **People and organizations** | Contact, account, customer, active customer, ideal client |
| **Pipeline** | Lead, qualified lead, opportunity or deal, pipeline, stage names |
| **Outcomes** | Won, lost, new business, renewal, expansion, churn |
| **Money** | Revenue (booked, invoiced, collected), contract value, recurring revenue |
| **Service** | Resolved, escalated, response time, incident |
| **Your own** | The terms only your company uses: a program name, a tier, a "hot" signal |

Don't try to define everything. A glossary of 300 terms nobody reads is worse than 15 that everyone uses.

## What does a good definition contain?

Chart: **lowob** RESEARCH. [Link to this chart](#figure-2)

Each definition needs six parts. A sentence isn't enough, because agents and tools need a rule they can apply, and people need the edge cases.

| Part | Example: "Active customer" |
| --- | --- |
| **Term** | Active customer |
| **Plain meaning** | An organization paying us now, or with work in progress |
| **Rule a machine can apply** | Has an invoice issued in the last 90 days OR an open project in the project tool |
| **Includes / excludes** | Includes paused retainers within notice period. Excludes free trials and past clients with no open work |
| **System of record** | Billing (invoices) and project tool (open projects); CRM field `customer_status` is calculated from these nightly |
| **Owner** | Head of operations |

Two more fields help once agents read the glossary:

* **Examples at the edge:** "A client whose retainer ended 60 days ago but still has an open project: active." Edge cases are where agents go wrong.
* **Changed on:** the date of the last change, with a line on what changed. When a number moves, you'll want to know whether the business moved or the definition did.

## Where should definitions live?

Definitions only work if every tool and agent reads the same ones. Three places, in order of effort:

### 1. A glossary as plain text (everyone, from day one)

A single Markdown or text file, in the same place as your other governance files ([Chapter 2](https://lowob.com/research/company-brain/02-the-four-layers/)). Every agent's instructions include it, or point to it. Every new person reads it in their first week. It exports with everything else, so it moves with you if you change tools ([Chapter 8](https://lowob.com/research/company-brain/08-ownership-and-exit/)).

### 2. In the tools' own fields and stages

Rename CRM stages, fields and picklists to match the glossary exactly. Remove stages nobody uses. Where a tool calculates something (a "customer" flag, a lead score), make it follow your rule or replace it with your own field. A documented mapping between a tool's fixed categories and your terms is a partial fix; an undocumented one is a future wrong answer.

### 3. A semantic layer (once metrics matter)

A semantic layer defines metrics once, in code, and serves them to every dashboard, spreadsheet and agent that asks. "New business last quarter" is calculated the same way whether the board deck, the CRM report or an agent asks for it. Our [explainer on semantic layers](https://lowob.com/research/what-is-a-semantic-layer/) covers the options. For most teams under 50 people the glossary plus aligned tool fields is enough; add a semantic layer when several people build reports from the same data and the numbers keep disagreeing.

## How to write them without a six-month project

Chart: **lowob** RESEARCH. [Link to this chart](#figure-3)

The process we use, which takes two to three hours of meetings spread over a week:

1. **Run the three-people test** and collect the answers and methods.
2. **Draft definitions** for the 10 to 15 terms, using the six-part format. One person drafts; it's faster than writing in a meeting.
3. **One meeting to decide.** The people who own the numbers (usually sales, marketing, finance and operations leads) settle each disagreement. Where they can't agree, the most senior person decides and the decision is recorded.
4. **Change the tools** to match: rename stages and fields, fix calculated flags.
5. **Re-run the three-people test** a month later. Three people, three questions, one answer each.
6. **Put the glossary into every agent's instructions.**

The hard part is step 3, and it's hard because the disagreement is real. Sales and marketing often want different definitions of "qualified" because they're measured on different things. Write down the decision and the reason ([Chapter 13](https://lowob.com/research/company-brain/13-capturing-reasoning/)), and change how people are measured if the old measures depended on the old definition.

## A worked example: "qualified lead"

An illustrative 25-person B2B software company, drawn from patterns in our 2026 audits; the figures are illustrative.

**The three answers to "how many qualified leads last month?":** 140 (marketing, from form scores), 38 (sales, from CRM stage), 61 (founder, from a weekly spreadsheet).

**What each meant:**

| Person | Meaning | Source |
| --- | --- | --- |
| Marketing | Filled a form and scored above 50 on the marketing tool's lead score | Marketing automation |
| Sales | Had a first call and confirmed a need and a budget | CRM stage |
| Founder | Any inbound from a company with more than 20 employees | Spreadsheet |

**The decision:** two terms instead of one. "Marketing-qualified lead" means a form fill from a company matching the written ideal-client profile, and "sales-qualified lead" means a first call that confirmed need, timing and a budget owner. Each has a rule, a system of record and an owner. The founder's spreadsheet was retired. The lead score was rebuilt to match the ideal-client profile instead of the tool's default.

**A month later:** the three-people test returned one number for each term. The weekly report stopped starting with ten minutes of argument, and the agent that drafted the Monday pipeline summary used the glossary and stopped double-counting.

## Common definitional traps

**Letting the tool define the term.** Default lead scores, lifecycle stages and "customer" flags are the vendor's opinion of your business. Override them or rename them.

**One term, two meanings, no warning.** If you need two meanings, use two terms ("marketing-qualified," "sales-qualified"), never one term with an unspoken context.

**Definitions without systems of record.** "Active customer" is useless if nobody knows which tool decides it. Every rule names its source ([Chapter 10](https://lowob.com/research/company-brain/10-the-record-layer/)).

**Changing definitions silently.** When a definition changes, last quarter's number changes too. Record the change, the date and the reason, and restate old numbers if they're used for comparison.

**Defining everything.** Start with the terms that drive money and arguments. Add more only when a disagreement appears.

## How agents use the glossary

| Use | How |
| --- | --- |
| **Answering questions** | The agent's instructions include the glossary, so it applies the rule in place of its own guess |
| **Drafting reports** | Summaries use your terms and your counts |
| **Classifying** | Triage and scoring agents tag items with your categories, with no invented ones |
| **Knowing when to ask** | If an item sits on an edge case the glossary doesn't cover, the agent flags it instead of guessing ([Chapter 15](https://lowob.com/research/company-brain/15-the-actions-layer/)) |
| **Being tested** | Scored tasks include definitional questions with agreed answers ([Chapter 21](https://lowob.com/research/company-brain/21-scored-tasks/)) |

The fourth row is the one that prevents confident wrong answers. Give every agent an explicit instruction: when a term isn't in the glossary or a case falls between definitions, stop and ask.

## A starter glossary you can adapt

Ten definitions most small B2B and services teams need, in short form. Change the rules to fit your business, and add the other parts (includes and excludes, edge examples, owner) as you adopt each one.

| Term | Plain meaning | Machine rule (example) | System of record |
| --- | --- | --- | --- |
| **Contact** | A person we've interacted with or plan to | A person record with a verified email or profile | CRM |
| **Account** | An organization we track | An organization record matched by domain | CRM |
| **Ideal client** | An account that fits who we serve best | Sector in list A, size band B, problem C stated or likely | CRM field set by rule |
| **Marketing-qualified lead** | An inbound from an ideal-client account | Form or inbound from an account where ideal client = yes | Marketing tool → CRM |
| **Sales-qualified lead** | A first call confirmed need, timing and budget owner | Stage set by the call owner after the call | CRM |
| **Opportunity** | A specific deal we're actively pursuing | Has amount, close date, owner and next step | CRM |
| **Won** | Signed agreement | Signed contract or paid first invoice, whichever is first | CRM, checked against billing |
| **New business** | Revenue from accounts with no paid invoice in the prior 12 months | Rule over billing history | Billing |
| **Active customer** | Paying now or with work in progress | Invoice in last 90 days or open project | Billing and project tool |
| **Churned** | A former active customer with no renewal | No invoice for 120 days after contract end | Billing |

## What changes for consultancies, software, communities and service firms?

| Business | Terms that cause the most arguments |
| --- | --- |
| **B2B software** | Active user, qualified lead, expansion, churn, annual recurring revenue |
| **Agency or consultancy** | Pipeline, won, utilization, repeat client |
| **Community-led product or exchange** | Active member, resolved, escalated, incident |
| **Service business** | Booked job, lead, repeat customer, completed |
| **Ecommerce** | Customer, repeat purchase, return, active subscriber |

## Keeping definitions alive

* **Owner reviews quarterly** ([Chapter 24](https://lowob.com/research/company-brain/24-running-it/)).
* **Any new report or agent** must use glossary terms, or the glossary gets a new term first.
* **Disagreements go to the glossary owner,** who settles them in the glossary itself.
* **Changes are dated and explained,** and old numbers restated where they're compared.

## What do shared definitions depend on, and what do they feed?

Definitions are the cheapest fix with the widest effect.

| Direction | Chapter | Why |
| --- | --- | --- |
| Needs | [Chapter 10: The record layer](https://lowob.com/research/company-brain/10-the-record-layer/) | The record the definitions apply to |
| Needs | [Chapter 7: Trace one handoff](https://lowob.com/research/company-brain/07-trace-one-handoff/) | Drift leaks from the trace |
| Feeds | [Chapter 12: Clean data](https://lowob.com/research/company-brain/12-clean-data/) | Required fields per definition |
| Feeds | [Chapter 15: The actions layer](https://lowob.com/research/company-brain/15-the-actions-layer/) | Stop-and-ask on edge cases |
| Feeds | [Chapter 16: Relationship intelligence](https://lowob.com/research/company-brain/16-relationship-intelligence/) | Fit and heat definitions |
| Feeds | [Chapter 21: Scored tasks](https://lowob.com/research/company-brain/21-scored-tasks/) | Definitional scored tasks |

## How will you know the definitions are holding?

Chart: **lowob** RESEARCH. [Link to this chart](#figure-4)

| By day | You should see | If you don't |
| --- | --- | --- |
| 30 | Three-people test run; 10 to 15 definitions decided and recorded | The deciding meeting hasn't happened: book it |
| 60 | Tools renamed to match; glossary in every agent's instructions | Reports still disagree: find the tool still using its own default |
| 90 | Three-people test returns one answer per question | Agents still guess: add stop-and-ask and scored tasks for edge cases |

## What gets in the way of agreeing definitions?

**"Definitions are obvious."** Run the three-people test. Three numbers says they aren't.

**"Sales and marketing will never agree."** Then use two terms, record the decision, and align how each is measured.

**"We'll write a glossary later."** Every agent you run before it exists will guess.

**"A semantic layer is overkill."** For most small teams, yes. Start with the glossary and aligned tool fields.

## How do you write the glossary this month?

Writing the glossary takes about ten working days, most of it waiting on the definitions meeting.

| Day | Do | Output |
| --- | --- | --- |
| 1 | Run the three-people test | Answers and methods |
| 2 | List 10 to 15 terms | Scope |
| 3 | Draft each in six parts | Draft glossary |
| 4 | Add edge examples | Edge cases |
| 5 | Hold the deciding meeting | Decisions |
| 6 | Record each decision and why | Decision records |
| 7 | Rename CRM stages and fields | Tools aligned |
| 8 | Fix calculated flags and scores | Rules applied |
| 9 | Add the glossary to every agent's instructions | Agents aligned |
| 10 | Book the re-test | Calendar |

## Which approach fits your team?

| Approach | What you do | Best when | Start here |
| --- | --- | --- | --- |
| **On your own** | Follow this chapter's steps and fill in the matching table in the free workbook | You have an owner with a few hours a week and a team of under 20 | [The 2027 Stack Audit workbook](https://lowob.com/downloads/lowob-2027-stack-audit.pdf) |
| **With the right tools** | Use the tool categories that do this job well, and score each tool before you commit ([Chapter 9](https://lowob.com/research/company-brain/09-tool-scorecard/)) | You know the job and want the tooling right | [Semantic layer](https://lowob.com/synapse/stack/#dir-sem), [CRM](https://lowob.com/synapse/stack/#dir-crm) in the **lowob** SYNAPSE directory, and our [2027 picks](https://lowob.com/research/lowob-top-picks-2027-data-and-memory/) |
| **With us** | We run it with you as part of **lowob** SYNAPSE: audit, pilot, build or run | You'd rather move faster, or nobody has the time | [Book a free one-hour consultation](https://lowob.com/contact/?offer=synapse&source=brain-ch11-ways) |

Not sure which tools you need at all? The [2027 stack builder](https://lowob.com/synapse/stack/) asks seven questions and gives you a starting stack by layer.

## More from **lowob** RESEARCH

* [Enterprise AI glossary](https://lowob.com/research/enterprise-ai-glossary/)
* [How to write an ICP](https://lowob.com/research/how-to-write-an-icp/)
* [What are pipeline stage definitions?](https://lowob.com/research/what-are-pipeline-stage-definitions/)
* [What is a value metric?](https://lowob.com/research/what-is-a-value-metric/)

## If you already know this:

The glossary is cheap; the meeting is the work. Run the three-people test first so the meeting argues about evidence. Use two terms rather than one term with two meanings. Put the glossary into every agent's instructions with a stop-and-ask rule for edge cases, and add a semantic layer only when several people build reports from the same data and still disagree.

## What we'd do

1. **Run the three-people test** this week.
2. **Draft 10 to 15 definitions** in the six-part format.
3. **Hold one deciding meeting** and record each decision and its reason.
4. **Rename tool stages and fields** to match.
5. **Add the glossary to every agent's instructions,** with the stop-and-ask rule.
6. **Re-test in a month.**

## Worksheet: the glossary

| Term | Plain meaning | Machine rule | Includes / excludes | Edge examples | System of record | Owner | Changed on |
| --- | --- | --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |  |  |

## Common questions

**What is a business glossary?**
A short list of your company's core terms, each with a plain meaning, a rule a machine can apply, what's included and excluded, the system that decides it, and an owner.

**How many terms should we define?**
Start with 10 to 15: the ones that appear in reports, agent instructions and arguments. Add more when a disagreement shows a gap.

**What's the difference between a glossary and a semantic layer?**
A glossary defines terms in plain text for people and agents. A semantic layer defines metrics in code so every tool calculates them the same way. Most small teams need the glossary first.

**How do we stop sales and marketing arguing about "qualified"?**
Use two terms with two rules, record the decision and reason, and make sure each team is measured on the term that matches its work.

**How do agents use definitions?**
Include the glossary in their instructions, tell them to apply your rules rather than their own assumptions, and to stop and ask when a case falls between definitions.

## Next move

Run the three-people test today. Then read [Chapter 12: clean data](https://lowob.com/research/company-brain/12-clean-data/). To write it with us, [book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse&source=brain-ch11)Starts with a free one-hour consultation.. Shared definitions are part of every build we do.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)Starts with a free one-hour consultation.[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

Previous: [Chapter 10: The record layer](https://lowob.com/research/company-brain/10-the-record-layer/) · Next: [Chapter 12: Clean data](https://lowob.com/research/company-brain/12-clean-data/)

## Sources

* [Gartner: Lack of semantics causes inaccurate AI agents (May 2026)](https://www.gartner.com/en/newsroom/press-releases/2026-05-11-gartner-says-lack-of-semantics-causes-inaccurate-artificial-intelligence-agents-and-wasted-spending)
* [VentureBeat: enterprise agent survey (2026)](https://venturebeat.com/orchestration/wall-street-is-debating-the-ai-buildout-enterprises-just-answered-86-say-their-gpus-run-at-half-capacity-or-less)
* [Diginomica: How poor CRM data continues to plague marketing's AI initiatives (Validity)](https://diginomica.com/how-poor-crm-data-continues-plague-marketings-ai-initiatives-board-may-not-see-it)

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). One meaning for every number: shared definitions. **lowob** RESEARCH. Published 2 December 2026, updated 2 December 2026. [https://lowob.com/research/company-brain/11-shared-definitions/](https://lowob.com/research/company-brain/11-shared-definitions/)

BibTeX

```
@online{lowob202611shareddefinitions,
  author  = {{lowob SYNAPSE}},
  title   = {Shared definitions every tool and agent can read},
  organization = {lowob},
  date    = {2026-12-02},
  urldate = {2026-12-02},
  url     = {https://lowob.com/research/company-brain/11-shared-definitions/}
}
```

Using a chart? Each chart has its own link (for example [https://lowob.com/research/company-brain/11-shared-definitions/#figure-1](https://lowob.com/research/company-brain/11-shared-definitions/#figure-1)). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

Changelog

* 2 Dec 2026: First published.

[All Research](https://lowob.com/research/#all)

## Content List

1. [Key facts](#key-facts)
2. [Why do definitions decide whether agents work?](#why-do-definitions-decide-whether-agents-work)
3. [How do you know your definitions disagree?](#how-do-you-know-your-definitions-disagree)
4. [Which terms should you define first?](#which-terms-should-you-define-first)
5. [What does a good definition contain?](#what-does-a-good-definition-contain)
6. [Where should definitions live?](#where-should-definitions-live)
7. [How to write them without a six-month project](#how-to-write-them-without-a-six-month-project)
8. [A worked example: "qualified lead"](#a-worked-example-qualified-lead)
9. [Common definitional traps](#common-definitional-traps)
10. [How agents use the glossary](#how-agents-use-the-glossary)
11. [A starter glossary you can adapt](#a-starter-glossary-you-can-adapt)
12. [What changes for consultancies, software, communities and service firms?](#what-changes-for-consultancies-software-communities-and-service-firms)
13. [Keeping definitions alive](#keeping-definitions-alive)
14. [What do shared definitions depend on, and what do they feed?](#what-do-shared-definitions-depend-on-and-what-do-they-feed)
15. [How will you know the definitions are holding?](#how-will-you-know-the-definitions-are-holding)
16. [What gets in the way of agreeing definitions?](#what-gets-in-the-way-of-agreeing-definitions)
17. [How do you write the glossary this month?](#how-do-you-write-the-glossary-this-month)
18. [Which approach fits your team?](#which-approach-fits-your-team)
19. [More from lowob RESEARCH](#more-from-lowob-research)
20. [If you already know this:](#if-you-already-know-this)
21. [What we'd do](#what-wed-do)
22. [Worksheet: the glossary](#worksheet-the-glossary)
23. [Common questions](#common-questions)
24. [Next move](#next-move)
25. [Sources](#sources)
26. [How to cite this](#cite-this-heading)
