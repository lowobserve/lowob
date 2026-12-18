# What should AI agents be allowed to do alone?

Source: https://lowob.com/research/company-brain/15-the-actions-layer/
Publisher: lowob (https://lowob.com)
Published: 2026-12-02 · Updated: 2026-12-08

> Summary: AI agent permissions for small companies: what agents may do alone, what needs approval, stop-and-ask rules, and a safe three-stage rollout.

*Updated 8 December 2026 · Next review: June 2027*

The 60-second version

AI agent permissions decide what an agent may do alone, what needs a person's approval and what only a person may do. The actions layer is where agents earn their keep and where they do the most damage, so write that table before any agent runs. Our default for small companies: agents search, brief and draft on their own; people approve corrections and data sharing; people alone send messages and set prices or scope. Every agent also gets a stop-and-ask rule for low confidence, conflicting sources or anything touching money or relationships. Roll agents out in shadow mode first, then drafts, and only then any autonomy, each step earned against your scored tasks.

**Do this first:** **Copy the permission table** and adjust it in one meeting.

Short on time? Start with [how to build a company brain in 5 steps](https://lowob.com/research/build-your-company-brain/).

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| 57% of enterprises traced at least one confident, wrong agent answer in six months to missing or inconsistent business context | 2026 | [VentureBeat](https://venturebeat.com/orchestration/wall-street-is-debating-the-ai-buildout-enterprises-just-answered-86-say-their-gpus-run-at-half-capacity-or-less) |
| Gartner predicts over 40% of agentic AI projects will be canceled by the end of 2027, citing costs, unclear value and weak risk controls | Jun 2025 | [Gartner](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027) |
| Microsoft reported nearly 40 million agents registered in Agent 365 within two months of launch | Jul 2026 | [UC Today](https://www.uctoday.com/unified-communications/microsoft-365-copilot-passes-30-million-paid-seats-as-cloud-and-ai-growth-power-record-quarter/) |
| EU AI Act high-risk obligations, including human oversight, apply to stand-alone systems from 2 December 2027 | May 2026 | [Gibson Dunn](https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/) |

Chart: **lowob** RESEARCH. [Link to this chart](#figure-1)

## What does the actions layer do?

| Action type | Examples | Value |
| --- | --- | --- |
| **Prepare** | Meeting briefs, account summaries, research on a target | Saves preparation time; better conversations |
| **Draft** | Follow-up emails, proposals, replies to community questions, reports | Saves writing time; keeps the house voice |
| **Flag** | Renewal with no recent contact; client mentioned a competitor; deal stalled | Catches what memory misses |
| **Prioritize** | Morning top three per person; queue order | Puts attention where it matters |
| **Route** | Send a question to the right person or queue | Removes waiting on one router |
| **Update** | Propose corrections to records; log outcomes | Keeps the record current |
| **Act** | Send, book, publish, change a price | Highest value and highest risk |

Most of the value is in the first five. Most of the risk is in the last one.

## What may agents do alone?

Write one table for your company. This is the default we start from for teams of 5 to 50 people:

| Action | Agent alone | Person approves | Person only |
| --- | --- | --- | --- |
| Search memory, prepare a brief | Yes |  |  |
| Draft a message, reply or deliverable | Yes |  |  |
| Flag a risk or opportunity | Yes |  |  |
| Prioritize a person's queue | Yes |  |  |
| Route an item to a person or queue | Yes (by written rules) |  |  |
| Propose a correction to a record |  | Yes |  |
| Write an outcome to the decision log |  | Yes |  |
| Share customer data across accounts |  | Yes |  |
| See a colleague's private contacts |  | Owner consents |  |
| Use customer data in a third-party model |  | Yes, per contract |  |
| Send any message to a customer or prospect |  |  | Yes |
| Publish anything |  |  | Yes |
| Set or change price or scope |  |  | Yes |
| Commit to dates or deliverables |  |  | Yes |
| Delete records |  |  | Yes |

Some teams move one or two rows over time (for example, letting an agent send routine booking confirmations). That move should be earned: a written decision, a run of scored tasks, a period of approvals with almost no edits, and a log ([Chapter 20](https://lowob.com/research/company-brain/20-human-gates/)).

## When must an agent stop and ask?

Chart: **lowob** RESEARCH. [Link to this chart](#figure-2)

Even inside its permissions, an agent should stop and hand the decision to a named person when:

| Trigger | Example |
| --- | --- |
| **Low confidence** | The question isn't covered by the record or the glossary |
| **Conflicting sources** | CRM and billing disagree about a customer's status |
| **Money** | Anything about price, discounts, refunds, credits or payment |
| **Relationships** | A contact owned by someone else; a complaint; a senior executive |
| **Edge of a definition** | A case that falls between two glossary terms ([Chapter 11](https://lowob.com/research/company-brain/11-shared-definitions/)) |
| **Unusual volume or pattern** | Ten similar complaints in an hour; a spike in one channel |
| **Anything irreversible** | Deletion, publishing, legal or regulatory statements |

The hand-off should say what the agent was asked, what it found, why it stopped, and who it's asking. A good stop-and-ask is fast for the person to resolve.

## Every agent's one-page spec

Before any agent runs, write one page:

| Field | Example: "Follow-up drafter" |
| --- | --- |
| **Job** | Draft a follow-up after every client meeting |
| **Owner** | Head of client services |
| **Reads** | Meeting notes, CRM record, decision log, glossary |
| **Writes** | Drafts in the owner's queue; proposed CRM updates |
| **Permissions** | Draft only; never sends; proposes, never writes, record changes |
| **Stop-and-ask** | Price, scope or dates mentioned; contact owned by someone else; meeting notes missing |
| **Runs** | Within an hour of each meeting |
| **Logs** | Every run, input, output and approval |
| **Scored tasks** | Five tasks from the set ([Chapter 21](https://lowob.com/research/company-brain/21-scored-tasks/)) |
| **Cost cap** | Monthly, with an 80% alert |
| **Off switch** | Owner can pause it in one click |

The spec is also what you show a customer or auditor who asks what your agents do.

## Rolling out an agent: three stages

Chart: **lowob** RESEARCH. [Link to this chart](#figure-3)

| Stage | What the agent does | What people do | Move on when |
| --- | --- | --- | --- |
| **1. Shadow** | Does the work in parallel; nothing reaches a customer | Do the work as normal; compare | Agent matches or beats people on scored tasks for two cycles |
| **2. Draft** | Prepares drafts and briefs for people | Review, edit, send | Most drafts need light or no edits for a month; edit rate logged |
| **3. Limited autonomy** | Takes one narrow action alone (for example, a booking confirmation) | Spot-check; review the log weekly | Only by written decision, row by row |

Most agents should live at stage 2 indefinitely. That's not a failure; drafts plus human sending captures most of the value with little of the risk.

## The agents most small companies start with

| Agent | Layer it serves | Typical first win |
| --- | --- | --- |
| Meeting brief | Prepare | Better first meetings |
| Follow-up drafter | Draft | Follow-ups sent same day ([Chapter 17](https://lowob.com/research/company-brain/17-meeting-notes-to-crm/)) |
| Signal sweep and ranker | Flag, prioritize | Morning top three ([Chapter 16](https://lowob.com/research/company-brain/16-relationship-intelligence/)) |
| Inbox triage | Route, draft | Questions answered without one router ([Chapter 18](https://lowob.com/research/company-brain/18-community-queue/)) |
| Renewal and risk watcher | Flag | No renewal surprises |
| Record hygiene | Update (propose) | Cleaner data ([Chapter 12](https://lowob.com/research/company-brain/12-clean-data/)) |

Start with one. The consultancy build ran six, but it started with the sweep and ranker alone for several weeks.

## Measuring the actions layer

Track four numbers per agent, reviewed weekly:

| Measure | What it tells you | Healthy direction |
| --- | --- | --- |
| **Volume** | How many briefs, drafts or flags it produced | Steady, matching the work |
| **Acted-on rate** | Share of outputs a person used | Rising, then stable |
| **Edit rate** | How much people changed each draft before sending | Falling, then stable; a rise means drift |
| **Stop-and-ask rate** | How often it handed off | Stable; a sudden rise means a data or definition gap |

The edit rate is the most useful single number. If people rewrite most of every draft, the agent isn't saving time, whatever it costs. If edits fall to almost nothing, check that people are still reading before they send ([Chapter 20](https://lowob.com/research/company-brain/20-human-gates/)).

## What goes wrong in the actions layer?

| Failure | Cause | Safeguard |
| --- | --- | --- |
| Confident wrong draft | Messy record or missing definitions | Fix record and glossary; stop-and-ask on gaps |
| Two people contact the same target | No ownership rule | One owner per contact ([Chapter 14](https://lowob.com/research/company-brain/14-connections/)) |
| Approvals become rubber stamps | Too many drafts, measured on speed | Fewer, better drafts; track edit rate ([Chapter 20](https://lowob.com/research/company-brain/20-human-gates/)) |
| An agent quietly stops working | No run log or alert | Alert on zero output ([Chapter 23](https://lowob.com/research/company-brain/23-failure-modes/)) |
| Costs spike | Runs on every event, no cap | Caps and a gateway ([Chapter 22](https://lowob.com/research/company-brain/22-model-gateway-and-mcp/)) |
| An agent sends something it shouldn't | Permission enforced by habit, with nothing in software | Remove send permission at the tool level |

The last row is the important one. "The agent knows not to send" isn't a control. If an agent has credentials that can send, assume it eventually will. Give agents accounts or keys that can't.

## How does this change by type of business?

| Business | First agent | Second agent |
| --- | --- | --- |
| **Consultancy or agency** | Signal sweep and ranker | Follow-up drafter |
| **B2B software** | Follow-up drafter | Renewal and risk watcher |
| **Community-led product** | Inbox triage | Approved-answer drafter |
| **Service business** | Missed-call text-back and booking reply | Review reply drafter |
| **Ecommerce** | Order-question drafter | Returns router |

## Writing good agent instructions

The one-page spec says what an agent does. Its instructions say how. Six parts:

| Part | Example |
| --- | --- |
| **Role** | "You draft follow-up emails after client meetings for the account owner to review." |
| **Inputs** | "Use the meeting notes, the CRM record and the glossary. Use nothing else." |
| **Rules** | "Never state a price, discount or date that wasn't agreed. Use the owner's voice from the examples." |
| **Stop-and-ask** | "If notes are missing, price is discussed, or the contact belongs to someone else, write a short note to the owner instead of a draft." |
| **Format** | "Subject line, three short paragraphs, next steps as a list." |
| **Examples** | Five or six real follow-ups the owner liked |

Keep instructions as plain files you own, versioned, and re-run scored tasks before changing them ([Chapter 21](https://lowob.com/research/company-brain/21-scored-tasks/)).

## Where do agent permissions fit in the company brain?

Every agent in Part IV runs inside this chapter's permission table.

| Direction | Chapter | Why |
| --- | --- | --- |
| Needs | [Chapter 6: Owners and permissions](https://lowob.com/research/company-brain/06-owners-and-permissions/) | Access map |
| Needs | [Chapter 11: Shared definitions](https://lowob.com/research/company-brain/11-shared-definitions/) | Glossary for stop-and-ask |
| Needs | [Chapter 14: Connections](https://lowob.com/research/company-brain/14-connections/) | Ownership for routing |
| Feeds | [Chapter 16: Relationship intelligence](https://lowob.com/research/company-brain/16-relationship-intelligence/) | First module |
| Feeds | [Chapter 17: Meeting notes to CRM](https://lowob.com/research/company-brain/17-meeting-notes-to-crm/) | First pilot |
| Feeds | [Chapter 18: The community queue](https://lowob.com/research/company-brain/18-community-queue/) | Queue triage |
| Feeds | [Chapter 20: Human gates](https://lowob.com/research/company-brain/20-human-gates/) | Approval points, and keeping them honest |
| Feeds | [Chapter 22: Gateway and open standards](https://lowob.com/research/company-brain/22-model-gateway-and-mcp/) | Credentials and caps |

## How do you know the permission table is working?

Chart: **lowob** RESEARCH. [Link to this chart](#figure-4)

| By day | You should see | If you don't |
| --- | --- | --- |
| 30 | Permission table agreed; first agent spec written; agent in shadow | Agent has send credentials: remove them |
| 60 | Agent drafting with human gates; edit rate tracked | Edit rate high: fix examples and definitions |
| 90 | Edit rate falling, stop-and-ask rate stable, logs reviewed weekly | Stop-and-ask spiking: find the data or definition gap |

## What gets in the way of writing agent permissions?

**"Agents are pointless if they can't send."** Most of the value is in preparing and drafting. Sending is seconds of a person's time; a wrong send costs far more.

**"We'll move faster with full autonomy."** Until the first confident mistake reaches a client. Earn autonomy row by row with scored tasks and logs.

**"Prompts already say 'don't send'."** Instructions aren't controls. Use credentials that can't send.

**"We don't need specs for small agents."** The spec is one page. It's also what you show a customer who asks what your agents do.

**"Stop-and-ask will slow everything down."** Only on the cases that need a person. A stable stop-and-ask rate is a sign the agent knows its limits.

## How do you put agent permissions in place this month?

This takes your first agent from the permission table to a shadow run.

| Day | Do | Output |
| --- | --- | --- |
| 1 | Agree the permission table in one meeting | Table signed off |
| 2 | Pick the first agent | Choice recorded |
| 3 | Write the one-page spec | Spec |
| 4 | Write instructions with six parts and examples | Instructions as files |
| 5 | Create agent credentials that can't send or delete | Safe access |
| 6 | Write five scored tasks | Tests |
| 7 | Run in shadow | First outputs |
| 8 | Compare with what people did | Gap list |
| 9 | Fix instructions and data | Improved outputs |
| 10 | Decide whether to move to drafts | Decision recorded |

## A closer look: the off switch

Every agent needs a way to stop it immediately, without an engineer:

| Requirement | Why |
| --- | --- |
| One click or one command | Speed matters in an incident |
| Owned by the agent's owner and the system owner | Two people can stop it |
| Stops scheduled runs and queued actions | Not just new ones |
| Logged | Who stopped it, when, why |
| Tested twice a year | Untested switches fail when you need them ([Chapter 23](https://lowob.com/research/company-brain/23-failure-modes/)) |

## Three ways to set agent permissions

| Approach | What you do | Best when | Start here |
| --- | --- | --- | --- |
| **On your own** | Follow this chapter's steps and fill in the matching table in the free workbook | You have an owner with a few hours a week and a team of under 20 | [The 2027 Stack Audit workbook](https://lowob.com/downloads/lowob-2027-stack-audit.pdf) |
| **With the right tools** | Use the tool categories that do this job well, and score each tool before you commit ([Chapter 9](https://lowob.com/research/company-brain/09-tool-scorecard/)) | You know the job and want the tooling right | [Enterprise agent platforms](https://lowob.com/synapse/stack/#dir-entag), [No-code agents](https://lowob.com/synapse/stack/#dir-nocode), [Frameworks and standards](https://lowob.com/synapse/stack/#dir-frame) in the **lowob** SYNAPSE directory, and our [2027 picks](https://lowob.com/research/lowob-top-picks-2027-ai-agents/) |
| **With us** | We run it with you as part of **lowob** SYNAPSE: audit, pilot, build or run | You'd rather move faster, or nobody has the time | [Book a free one-hour consultation](https://lowob.com/contact/?offer=synapse&source=brain-ch15-ways) |

Not sure which tools you need at all? The [2027 stack builder](https://lowob.com/synapse/stack/) asks seven questions and gives you a starting stack by layer.

## More from **lowob** RESEARCH

* [AI agent vs chatbot](https://lowob.com/research/ai-agent-vs-chatbot/)
* [AI agents in commercial operations](https://lowob.com/research/ai-agents-in-commercial-operations/)
* [AI agent monitoring checklist](https://lowob.com/research/ai-agent-monitoring-checklist/)
* [Human in the loop vs human on the loop](https://lowob.com/research/human-in-the-loop-vs-human-on-the-loop/)

## If you already know this:

Write the permission table and the one-page spec before any agent runs, and enforce permissions in software (credentials that can't send). Prompts alone can't enforce anything. Roll out through shadow, then draft; treat any autonomy as a written, row-by-row decision backed by scored tasks and a log. Track edit rates on drafts; a falling edit rate is the signal an agent is ready for more, and a rising one is the first sign of drift.

## What we'd do

1. **Copy the permission table** and adjust it in one meeting.
2. **Pick one agent** from the starter list.
3. **Write its one-page spec.**
4. **Run it in shadow** for two cycles against scored tasks.
5. **Move to drafts;** log edit rates.
6. **Review the log weekly** at the Friday triage ([Chapter 24](https://lowob.com/research/company-brain/24-running-it/)).

## Worksheet: agent spec

| Field | Entry |
| --- | --- |
| Job |  |
| Owner |  |
| Reads |  |
| Writes |  |
| Permissions |  |
| Stop-and-ask triggers |  |
| Runs when |  |
| Logs |  |
| Scored tasks |  |
| Cost cap |  |
| Off switch |  |
| Rollout stage and date |  |

## Common questions

**What should AI agents be allowed to do?**
For most small companies: search, brief, draft, flag, prioritize and route on their own; propose record changes and share data only with approval; never send messages, publish, or set price or scope without a person.

**What is a stop-and-ask rule?**
An instruction that makes an agent hand a decision to a named person when confidence is low, sources conflict, or the request touches money, relationships, definitions or anything irreversible.

**How do we roll out an AI agent safely?**
Shadow first (it works in parallel, nothing reaches customers), then drafts that people approve, then, only by written decision, narrow autonomy for specific actions.

**Can't we just tell the agent not to send emails?**
Instructions aren't controls. Give agents credentials that can't send, so the rule is enforced by the system.

**How many agents should we start with?**
One. Prove it against scored tasks, then add the next.

## Next move

Write your permission table this week. Then read [Chapter 16: relationship intelligence](https://lowob.com/research/company-brain/16-relationship-intelligence/). See **lowob** picks for agent platforms and frameworks in our [agents and AI providers picks](https://lowob.com/research/lowob-top-picks-2027-ai-agents/). To set it up with us, [book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse&source=brain-ch15)Starts with a free one-hour consultation..

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)Starts with a free one-hour consultation.[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

Previous: [Chapter 14: Connections](https://lowob.com/research/company-brain/14-connections/) · Next: [Chapter 16: Relationship intelligence](https://lowob.com/research/company-brain/16-relationship-intelligence/)

## Sources

* [VentureBeat: enterprise agent survey (2026)](https://venturebeat.com/orchestration/wall-street-is-debating-the-ai-buildout-enterprises-just-answered-86-say-their-gpus-run-at-half-capacity-or-less)
* [Gartner: Over 40% of agentic AI projects will be canceled by end of 2027 (Jun 2025)](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027)
* [UC Today: Microsoft 365 Copilot passes 30 million paid seats (Jul 2026)](https://www.uctoday.com/unified-communications/microsoft-365-copilot-passes-30-million-paid-seats-as-cloud-and-ai-growth-power-record-quarter/)
* [Gibson Dunn: EU AI Act Omnibus agreement (May 2026)](https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/)

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). What AI agents may do alone, and when they must ask. **lowob** RESEARCH. Published 2 December 2026, updated 2 December 2026. [https://lowob.com/research/company-brain/15-the-actions-layer/](https://lowob.com/research/company-brain/15-the-actions-layer/)

BibTeX

```
@online{lowob202615theactionslayer,
  author  = {{lowob SYNAPSE}},
  title   = {The actions layer: what agents may do alone, and where they stop and ask},
  organization = {lowob},
  date    = {2026-12-02},
  urldate = {2026-12-02},
  url     = {https://lowob.com/research/company-brain/15-the-actions-layer/}
}
```

Using a chart? Each chart has its own link (for example [https://lowob.com/research/company-brain/15-the-actions-layer/#figure-1](https://lowob.com/research/company-brain/15-the-actions-layer/#figure-1)). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

Changelog

* 2 Dec 2026: First published.

[All Research](https://lowob.com/research/#all)

## Content List

1. [Key facts](#key-facts)
2. [What does the actions layer do?](#what-does-the-actions-layer-do)
3. [What may agents do alone?](#what-may-agents-do-alone)
4. [When must an agent stop and ask?](#when-must-an-agent-stop-and-ask)
5. [Every agent's one-page spec](#every-agents-one-page-spec)
6. [Rolling out an agent: three stages](#rolling-out-an-agent-three-stages)
7. [The agents most small companies start with](#the-agents-most-small-companies-start-with)
8. [Measuring the actions layer](#measuring-the-actions-layer)
9. [What goes wrong in the actions layer?](#what-goes-wrong-in-the-actions-layer)
10. [How does this change by type of business?](#how-does-this-change-by-type-of-business)
11. [Writing good agent instructions](#writing-good-agent-instructions)
12. [Where do agent permissions fit in the company brain?](#where-do-agent-permissions-fit-in-the-company-brain)
13. [How do you know the permission table is working?](#how-do-you-know-the-permission-table-is-working)
14. [What gets in the way of writing agent permissions?](#what-gets-in-the-way-of-writing-agent-permissions)
15. [How do you put agent permissions in place this month?](#how-do-you-put-agent-permissions-in-place-this-month)
16. [A closer look: the off switch](#a-closer-look-the-off-switch)
17. [Three ways to set agent permissions](#three-ways-to-set-agent-permissions)
18. [More from lowob RESEARCH](#more-from-lowob-research)
19. [If you already know this:](#if-you-already-know-this)
20. [What we'd do](#what-wed-do)
21. [Worksheet: agent spec](#worksheet-agent-spec)
22. [Common questions](#common-questions)
23. [Next move](#next-move)
24. [Sources](#sources)
25. [How to cite this](#cite-this-heading)
