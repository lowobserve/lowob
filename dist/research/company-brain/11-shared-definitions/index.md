# How do you give every number one meaning?

Source: https://lowob.com/research/company-brain/11-shared-definitions/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-02
Updated: 2026-12-23

> Summary: A data definitions glossary template for AI: the three-people test, a ten-term starter glossary, and how to make every tool and agent use it.

If three people give three figures for last quarter's sales, your definitions disagree. How to write one meaning that people and AI tools both use.

*Updated December 23, 2026 · Next review: June 2027*

The 60-second version

To define your data for AI, give every core term (customer, lead, deal, won, active) one written meaning that every tool and agent applies the same way, and keep it in a short data definitions glossary. Try asking three people how much new business you won last quarter. If you get three numbers, your definitions disagree, and every report, dashboard and agent that reads your systems picks up the disagreement. The fix is to give each term an owner, a rule a machine can apply, examples at the edges and the system where it's enforced. Keep the glossary in plain text that every tool and agent reads, and once you have metrics that matter, put those in a semantic layer that calculates them the same way everywhere. Gartner says a lack of shared meaning causes inaccurate agents and wasted spending, and it's one of the cheaper fixes in this series, since it comes down to a few hours of argument written down once.

**Do this first:** **Run the three-people test** this week.

Short on time? Start with [how to build a company brain in 5 steps](https://lowob.com/research/build-your-company-brain/).

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| Gartner said a lack of semantics causes inaccurate AI agents and wasted spending, and advised a context layer as core infrastructure | May 2026 | [Gartner](https://www.gartner.com/en/newsroom/press-releases/2026-05-11-gartner-says-lack-of-semantics-causes-inaccurate-artificial-intelligence-agents-and-wasted-spending) |
| Only 25% of enterprises run a governed semantic layer; 57% traced a confident, wrong agent answer in six months to missing or inconsistent business context (self-selected survey) | Jun 2026 | [VentureBeat](https://venturebeat.com/orchestration/wall-street-is-debating-the-ai-buildout-enterprises-just-answered-86-say-their-gpus-run-at-half-capacity-or-less) |
| 68% of 500 marketers surveyed by Validity had a revenue, pipeline or performance number challenged or walked back because the underlying data was wrong | Sep 2026 | [Diginomica, on Validity](https://diginomica.com/how-poor-crm-data-continues-plague-marketings-ai-initiatives-board-may-not-see-it) |

![Table of one question, how many qualified leads last month, asked of three people at an illustrative software company. Marketing says 140, sales says 38 and the founder says 61, because each uses a different definition.](https://lowob.com/assets/research/company-brain/11-shared-definitions-1.svg)

Chart: **lowob** RESEARCH.

## Why do definitions decide whether agents work?

An agent doesn't know what your words mean, only what words usually mean and what your systems contain. Say your CRM has a stage called "Qualified" that sales uses for "had a first call" and marketing uses for "matched our ideal-client profile." Then an agent asked "how many qualified leads did we get?" will count something, confidently, and it'll be wrong for half the room.

People deal with ambiguity by asking, but an agent will often just fill the gap. Gartner put missing semantics behind inaccurate agents in May 2026. In a self-selected survey the month after, 57% of enterprises had traced a confident, wrong agent answer to missing or inconsistent business context, and only a quarter ran a governed semantic layer.

The problem is wider than AI. In a 2026 Validity survey of 500 marketers, 68% had a revenue, pipeline or performance number challenged or walked back because the data underneath was wrong. The survey doesn't say how much of that came from definitions that disagree, but the three-people test below will show you whether it's part of your problem.

## How do you know your definitions disagree?

Before you write anything, measure the problem by asking three people, separately, the same three questions:

1. How much new business did we win last quarter?
2. How many active customers do we have?
3. How many qualified leads came in last month?

Write down each answer and, more important, how each person got it, including which tool, filter and date range they used and what they included or left out. Don't be surprised if question 1 gets three different numbers, since there are several fair ways to count new business.

The differences usually fall into a few patterns:

| Pattern | Example |
| --- | --- |
| **Different start points** | One counts signed date, one counts first invoice, one counts kickoff |
| **Different inclusions** | Renewals counted as new business by one person and excluded by another |
| **Different sources** | CRM versus billing versus a spreadsheet |
| **Different thresholds** | "Active" means logged in this month, paid this quarter, or has an open project |
| **Different stages** | "Qualified" set by marketing's form score or by sales after a call |

Someone needs to make each of those decisions once, in writing.

## Which terms should you define first?

Start with the terms that show up in reports, in agent prompts and in arguments. Ten to fifteen is a good number to aim for.

| Group | Terms |
| --- | --- |
| **People and organizations** | Contact, account, customer, active customer, ideal client |
| **Pipeline** | Lead, qualified lead, opportunity or deal, pipeline, stage names |
| **Outcomes** | Won, lost, new business, renewal, expansion, churn |
| **Money** | Revenue (booked, invoiced, collected), contract value, recurring revenue |
| **Service** | Resolved, escalated, response time, incident |
| **Your own** | The terms only your company uses: a program name, a tier, a "hot" signal |

You don't need to define everything, and 15 terms everyone uses will do more for you than a glossary of 300 that nobody reads.

## What does a good definition contain?

![The six parts of a good definition, with the example of active customer.](https://lowob.com/assets/research/company-brain/11-shared-definitions-2.svg)

Chart: **lowob** RESEARCH.

Each definition needs six parts. A sentence isn't enough on its own, since agents and tools need a rule they can apply and people need the edge cases.

| Part | Example: "Active customer" |
| --- | --- |
| **Term** | Active customer |
| **Plain meaning** | An organization paying us now, or with work in progress |
| **Rule a machine can apply** | Has an invoice issued in the last 90 days OR an open project in the project tool |
| **Includes / excludes** | Includes paused retainers within notice period. Excludes free trials, and past clients with no open work and no invoice in the last 90 days |
| **System of record** | Billing (invoices) and project tool (open projects); CRM field `customer_status` is calculated from these nightly |
| **Owner** | Head of operations |

Once agents are reading the glossary, two more fields help:

- **Examples at the edge:** "A client last invoiced 120 days ago with a project still open: active." Edge cases are where agents tend to go wrong.
- **Changed on:** the date of the last change, with a line on what changed, so when a number moves you can tell whether the business moved or the definition did.

## Where should definitions live?

Definitions only work if every tool and agent reads the same ones. There are three places to put them, listed here in order of effort:

### 1. A glossary as plain text (everyone, from day one)

This is a single Markdown or text file that sits in the same place as your other governance files ([Chapter 2](https://lowob.com/research/company-brain/02-the-four-layers/)). Every agent's instructions include it or point to it, and every new person reads it in their first week. It exports with everything else too, so it moves with you if you change tools ([Chapter 8](https://lowob.com/research/company-brain/08-ownership-and-exit/)).

### 2. In the tools' own fields and stages

Rename your CRM stages, fields and picklists to match the glossary exactly, and remove the stages nobody uses. Where a tool calculates something, like a "customer" flag or a lead score, make it follow your rule or replace it with your own field. If a tool has fixed categories, writing down how they map to your terms is a partial fix, and without that you're likely to get a wrong answer later.

### 3. A semantic layer (once metrics matter)

With a semantic layer you define each metric once, in code, and it gets served to every dashboard, spreadsheet and agent that asks. "New business last quarter" is calculated the same way whether it's the board deck, the CRM report or an agent asking. The [explainer on semantic layers](https://lowob.com/research/what-is-a-semantic-layer/) covers the options. For most teams under 50 people the glossary plus aligned tool fields is enough, and a semantic layer is worth adding when several people build reports from the same data and the numbers keep disagreeing.

## How to write them without a six-month project

![Six steps to shared definitions in a week: test, draft, decide, align tools, feed agents, re-test.](https://lowob.com/assets/research/company-brain/11-shared-definitions-3.svg)

Chart: **lowob** RESEARCH.

It takes two to three hours of meetings in the first week, and the definitions are decided by the end of it. Changing the tools and agents to match takes a second week:

1. **Run the three-people test** and collect the answers and methods.
2. **Draft definitions** for the 10 to 15 terms, using the six-part format. Have one person do the drafting, which is faster than writing in a meeting.
3. **One meeting to decide.** The people who own the numbers (usually the sales, marketing, finance and operations leads) settle each disagreement. Where they can't agree, the most senior person decides and the decision gets recorded.
4. **Change the tools** to match: rename stages and fields, fix calculated flags.
5. **Put the glossary into every agent's instructions.**
6. **Re-run the three-people test** a month later, where three people get three questions and you're looking for one answer to each.

Step 3 is the hard one, because the disagreement is real. Sales and marketing often want different definitions of "qualified" since they're measured on different things. Write down what you decided and why ([Chapter 13](https://lowob.com/research/company-brain/13-capturing-reasoning/)), and if the old measures depended on the old definition, change how people are measured.

## A worked example: "qualified lead"

This is an illustrative 25-person B2B software company, and the figures are illustrative too. None of it comes from a client.

**The three answers to "how many qualified leads last month?":** 140 (marketing, from form scores), 38 (sales, from CRM stage), 61 (founder, from a weekly spreadsheet).

**What each meant:**

| Person | Meaning | Source |
| --- | --- | --- |
| Marketing | Filled a form and scored above 50 on the marketing tool's lead score | Marketing automation |
| Sales | Had a first call and confirmed a need and a budget | CRM stage |
| Founder | Any inbound from a company with more than 20 employees | Spreadsheet |

**The decision:** use two terms instead of one. "Marketing-qualified lead" means a form fill from a company matching the written ideal-client profile, and "sales-qualified lead" means a first call that confirmed need, timing and a budget owner. Each one has a rule, a system of record and an owner. They retired the founder's spreadsheet and rebuilt the lead score to match the ideal-client profile instead of the tool's default.

**A month later:** the three-people test came back with one number for each term. The weekly report stopped opening with ten minutes of argument, and the agent that drafted the Monday pipeline summary used the glossary and stopped double-counting.

## Common definitional traps

**Letting the tool define the term.** Default lead scores, lifecycle stages and "customer" flags are the vendor's opinion of your business. Override them or rename them.

**One term, two meanings, no warning.** If you need two meanings, use two terms ("marketing-qualified," "sales-qualified") so nobody has to guess the context.

**Definitions without systems of record.** "Active customer" doesn't help anyone if nobody knows which tool decides it. Every rule should name its source ([Chapter 10](https://lowob.com/research/company-brain/10-the-record-layer/)).

**Changing definitions silently.** When a definition changes, last quarter's number changes too. Record the change, the date and the reason, and if you compare old numbers with new ones, restate the old ones.

**Defining everything.** Start with the terms that drive money and arguments, and only add more when a disagreement shows up.

## How agents use the glossary

| Use | How |
| --- | --- |
| **Answering questions** | The agent's instructions include the glossary, so it applies the rule in place of its own guess |
| **Drafting reports** | Summaries use your terms and your counts |
| **Classifying** | Triage and scoring agents tag items with your categories, with no invented ones |
| **Knowing when to ask** | If an item sits on an edge case the glossary doesn't cover, the agent flags it instead of guessing ([Chapter 15](https://lowob.com/research/company-brain/15-the-actions-layer/)) |
| **Being tested** | Scored tasks include definitional questions with agreed answers ([Chapter 21](https://lowob.com/research/company-brain/21-scored-tasks/)) |

The fourth row is the one that guards against confident wrong answers. Tell every agent plainly that when a term isn't in the glossary, or a case falls between definitions, it should stop and ask.

## A starter glossary you can adapt

Here are ten definitions, in short form, that most small B2B and services teams need. Change the rules to fit your business, and add the other parts (includes and excludes, edge examples, owner) as you adopt each one.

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

Before you adopt a set like this, check the rules against each other, because two sensible definitions can still leave a gap. With the examples above, a client with no open project stops being active 90 days after the last invoice, but isn't churned until 120 days after the contract ends. If that last invoice went out when the contract ended, there's a month where they're neither. That's fine if you want a window for winning people back, as long as the glossary gives it a name.

**Won** and **new business** can land in different quarters too. Say a deal is signed on September 25 and first invoiced on October 20. It's won in the third quarter, but the revenue shows up as new business in the fourth. So when someone asks how much new business you won last quarter, decide which of the two you're counting before anyone pulls a number.

## What changes for consultancies, software, communities and service firms?

| Business | Terms that cause the most arguments |
| --- | --- |
| **B2B software** | Active user, qualified lead, expansion, churn, annual recurring revenue |
| **Agency or consultancy** | Pipeline, won, utilization, repeat client |
| **Community-led product or exchange** | Active member, resolved, escalated, incident |
| **Service business** | Booked job, lead, repeat customer, completed |
| **Ecommerce** | Customer, repeat purchase, return, active subscriber |

## Keeping definitions alive

- **Owner reviews quarterly** ([Chapter 24](https://lowob.com/research/company-brain/24-running-it/)).
- **Any new report or agent** must use glossary terms, or the glossary gets a new term first.
- **Disagreements go to the glossary owner,** who settles them in the glossary itself.
- **Changes are dated and explained,** and old numbers restated where they're compared.

## What do shared definitions depend on, and what do they feed?

Shared definitions cost little to write, and six other chapters either build on them or feed them.

| Direction | Chapter | Why |
| --- | --- | --- |
| Needs | [Chapter 10: The record layer](https://lowob.com/research/company-brain/10-the-record-layer/) | The record the definitions apply to |
| Needs | [Chapter 7: Trace one handoff](https://lowob.com/research/company-brain/07-trace-one-handoff/) | Drift leaks from the trace |
| Feeds | [Chapter 12: Clean data](https://lowob.com/research/company-brain/12-clean-data/) | Required fields per definition |
| Feeds | [Chapter 15: The actions layer](https://lowob.com/research/company-brain/15-the-actions-layer/) | Stop-and-ask on edge cases |
| Feeds | [Chapter 16: Relationship intelligence](https://lowob.com/research/company-brain/16-relationship-intelligence/) | Fit and heat definitions |
| Feeds | [Chapter 21: Scored tasks](https://lowob.com/research/company-brain/21-scored-tasks/) | Definitional scored tasks |

## How will you know the definitions are holding?

![What good looks like for shared definitions at 30, 60 and 90 days: Day 30: Three-people test run; Day 60: Tools renamed to match; Day 90: Three-people test returns one answer per question.](https://lowob.com/assets/research/company-brain/11-shared-definitions-4.svg)

Chart: **lowob** RESEARCH.

| By day | You should see | If you don't |
| --- | --- | --- |
| 30 | Three-people test run; 10 to 15 definitions decided and recorded | The deciding meeting hasn't happened: book it |
| 60 | Tools renamed to match; glossary in every agent's instructions | Reports still disagree: find the tool still using its own default |
| 90 | Three-people test returns one answer per question | Agents still guess: add stop-and-ask and scored tasks for edge cases |

## What gets in the way of agreeing definitions?

**"Definitions are obvious."** Run the three-people test. If you get three numbers back, they aren't.

**"Sales and marketing will never agree."** They don't have to share one term. Use two, record the decision, and line up how each team is measured.

**"We'll write a glossary later."** Any agent you run before it exists is going to guess.

**"A semantic layer is overkill."** For most small teams that's true. Start with the glossary and aligned tool fields.

## How do you write the glossary this month?

Plan on about ten working days. The definitions are decided by day 5, and the second week goes on changing the tools and agents to match.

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
| **With the right tools** | Use the tool categories that do this job well, and score each tool before you commit ([Chapter 9](https://lowob.com/research/company-brain/09-tool-scorecard/)) | You know the job and want the tooling right | [Semantic layer](https://lowob.com/synapse/stack/#dir-sem), [CRM](https://lowob.com/synapse/stack/#dir-crm) in the **lowob** SYNAPSE directory, and the [2027 picks](https://lowob.com/research/lowob-top-picks-2027-data-and-memory/) |
| **Done with you** | Run with you as part of **lowob** SYNAPSE: audit, pilot, build or run | You'd rather move faster, or nobody has the time | [Book a free one-hour consultation](https://lowob.com/contact/?offer=synapse&source=brain-ch11-ways) |

If it's not clear yet which tools you need, the [2027 stack builder](https://lowob.com/synapse/builder/) asks ten questions and gives you a starting stack by layer.

## More from lowob RESEARCH

- [Enterprise AI glossary](https://lowob.com/research/enterprise-ai-glossary/)
- [How to write an ICP](https://lowob.com/research/how-to-write-an-icp/)
- [What are pipeline stage definitions?](https://lowob.com/research/what-are-pipeline-stage-definitions/)
- [What is a value metric?](https://lowob.com/research/what-is-a-value-metric/)

## If you already know this:

The glossary is cheap and the meeting is where the work is. Run the three-people test first and the meeting will be arguing about evidence. Where one term has two meanings, make it two terms. Then put the glossary into every agent's instructions with a stop-and-ask rule for edge cases, and only add a semantic layer when several people build reports from the same data and still disagree.

## What lowob would do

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

**What is a business glossary?** A business glossary is a short list of your company's core terms, each with a plain meaning, a rule a machine can apply, what's included and excluded, the system that decides it, and an owner.

**How many terms should we define?** Start with 10 to 15, picking the ones that show up in reports, agent instructions and arguments, and add more when a disagreement shows there's a gap.

**What's the difference between a glossary and a semantic layer?** A glossary defines your terms in plain text for people and agents, and a semantic layer defines metrics in code so every tool calculates them the same way. Most small teams need the glossary first.

**How do we stop sales and marketing arguing about "qualified"?** Use two terms with two rules, record what you decided and why, and make sure each team is measured on the term that matches its work.

**How do agents use definitions?** Put the glossary in their instructions and tell them to apply your rules instead of their own assumptions, and to stop and ask when a case falls between definitions.

## Next move

Run the three-people test today. Then read [Chapter 12: clean data](https://lowob.com/research/company-brain/12-clean-data/). For help writing it, [book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse&source=brain-ch11) and start with a free one-hour consultation. Shared definitions are part of every SYNAPSE build.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

Previous: [Chapter 10: The record layer](https://lowob.com/research/company-brain/10-the-record-layer/) · Next: [Chapter 12: Clean data](https://lowob.com/research/company-brain/12-clean-data/)

## Sources

- [Gartner: Lack of semantics causes inaccurate AI agents (May 2026)](https://www.gartner.com/en/newsroom/press-releases/2026-05-11-gartner-says-lack-of-semantics-causes-inaccurate-artificial-intelligence-agents-and-wasted-spending)
- [VentureBeat: enterprise agent survey (2026)](https://venturebeat.com/orchestration/wall-street-is-debating-the-ai-buildout-enterprises-just-answered-86-say-their-gpus-run-at-half-capacity-or-less)
- [Diginomica: How poor CRM data continues to plague marketing's AI initiatives (Validity)](https://diginomica.com/how-poor-crm-data-continues-plague-marketings-ai-initiatives-board-may-not-see-it)

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). One meaning for every number: shared definitions. **lowob**. Published December 2, 2026, updated December 23, 2026. [https://lowob.com/research/company-brain/11-shared-definitions/](https://lowob.com/research/company-brain/11-shared-definitions/)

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

## Changelog

- December 23, 2026: Added a check for gaps between definitions, and corrected the active customer example so its exclusions match its rule.
- December 23, 2026: Added who was surveyed and when for the wrong-answer and challenged-numbers figures, and matched the Gartner finding to its own wording.
- Dec 2, 2026: First published.
