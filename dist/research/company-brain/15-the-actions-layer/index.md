# What should AI agents be allowed to do alone?

Source: https://lowob.com/research/company-brain/15-the-actions-layer/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-02
Updated: 2026-12-23

> Summary: AI agent permissions for small companies: what agents may do alone, what needs approval, stop-and-ask rules, and a safe three-stage rollout.

Write the permission table before any agent runs: let agents search and draft on their own, and leave sending and pricing to people.

*Updated December 23, 2026 · Next review: June 2027*

The 60-second version

AI agent permissions decide what an agent may do alone, what needs a person's approval and what only a person may do. The actions layer is where agents earn their keep, and it's also where they can do the most damage, so write that table before any agent runs. For a small company, a good place to start is letting agents search, brief and draft on their own, having people approve corrections and data sharing, and leaving it to people alone to send messages and set prices or scope. Every agent also gets a stop-and-ask rule for low confidence, conflicting sources or anything that touches money or relationships. Then roll agents out in shadow mode first, move on to drafts, and only after that give them any autonomy, with each step earned against your scored tasks.

**Do this first:** **Copy the permission table** and adjust it in one meeting.

Short on time? Start with [how to build a company brain in 5 steps](https://lowob.com/research/build-your-company-brain/).

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| 57% of enterprises traced at least one confident, wrong agent answer in six months to missing or inconsistent business context (self-selected survey) | Jun 2026 | [VentureBeat](https://venturebeat.com/orchestration/wall-street-is-debating-the-ai-buildout-enterprises-just-answered-86-say-their-gpus-run-at-half-capacity-or-less) |
| Gartner predicts over 40% of agentic AI projects will be canceled by the end of 2027, citing costs, unclear value and weak risk controls | Jun 2025 | [Gartner](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027) |
| Microsoft had nearly 40 million agents registered in Agent 365 across tens of thousands of companies, two months after launch | Jul 2026 | [UC Today](https://www.uctoday.com/unified-communications/microsoft-365-copilot-passes-30-million-paid-seats-as-cloud-and-ai-growth-power-record-quarter/) |
| EU AI Act high-risk obligations, including human oversight, apply to stand-alone (Annex III) systems from December 2, 2027, under an amendment in force since July 27, 2026 | Jul 2026 | [White & Case](https://www.whitecase.com/insight-alert/eu-ai-omnibus-enters-force-amending-ai-act) |

![The agent permission table: what agents do alone, what a person approves, and what only a person does.](https://lowob.com/assets/research/company-brain/15-the-actions-layer-1.svg)

Chart: **lowob** RESEARCH.

## What does the actions layer do?

| Action type | Examples | Value |
| --- | --- | --- |
| **Prepare** | Meeting briefs, account summaries, research on a target | Saves preparation time; better conversations |
| **Draft** | Follow-up emails, proposals, replies to community questions, reports | Saves writing time; keeps the house voice |
| **Flag** | Renewal with no recent contact; client mentioned a competitor; deal stalled | Catches what memory misses |
| **Prioritize** | Morning top three per person; queue order | Puts attention where it matters |
| **Route** | Send a question to the right person or queue | Removes waiting on one router |
| **Update** | Propose corrections to records; log outcomes | Keeps the record current |
| **Act** | Send, book, publish, change a price | Saves the last step, and carries the most risk |

The first five are where most of the value is, and the last one is where most of the risk is.

## What may agents do alone?

Write one table for your company. If you're a team of 5 to 50 people, this is the default to start from:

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

Some teams move a row or two over time, for example by letting an agent send routine booking confirmations. An agent should earn that move through a written decision, a run of scored tasks, a period of approvals with almost no edits, and a log ([Chapter 20](https://lowob.com/research/company-brain/20-human-gates/)).

## When must an agent stop and ask?

![Seven stop-and-ask triggers with examples.](https://lowob.com/assets/research/company-brain/15-the-actions-layer-3.svg)

Chart: **lowob** RESEARCH.

Even when something's within its permissions, an agent should stop and hand the decision to a named person when it runs into any of these:

| Trigger | Example |
| --- | --- |
| **Low confidence** | The question isn't covered by the record or the glossary |
| **Conflicting sources** | CRM and billing disagree about a customer's status |
| **Money** | Anything about price, discounts, refunds, credits or payment |
| **Relationships** | A contact owned by someone else; a complaint; a senior executive |
| **Edge of a definition** | A case that falls between two glossary terms ([Chapter 11](https://lowob.com/research/company-brain/11-shared-definitions/)) |
| **Unusual volume or pattern** | Ten similar complaints in an hour; a spike in one channel |
| **Anything irreversible** | Deletion, publishing, legal or regulatory statements |

When it hands off, it should say what it was asked, what it found, why it stopped and who it's asking. A good stop-and-ask is one the person can resolve quickly.

The same list helps you judge whether an action could ever move to the agent alone. A booking confirmation has a fair chance, because the customer has already picked the time, there's no price in it and a wrong one can be corrected. A renewal reminder doesn't, since it touches money and the relationship every time, so it stays with a person however good the drafts get. If an action would set off one of these triggers most times it runs, leave it where it is and put the effort into better drafts.

## Every agent's one-page spec

Write one page for each agent before it runs:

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

It's also the page you show a customer or auditor who asks what your agents do.

## Rolling out an agent: three stages

![Three rollout stages: shadow, draft, limited autonomy.](https://lowob.com/assets/research/company-brain/15-the-actions-layer-2.svg)

Chart: **lowob** RESEARCH.

| Stage | What the agent does | What people do | Move on when |
| --- | --- | --- | --- |
| **1. Shadow** | Does the work in parallel; nothing reaches a customer | Do the work as normal; compare | Agent matches or beats people on scored tasks for two cycles |
| **2. Draft** | Prepares drafts and briefs for people | Review, edit, send | Most drafts need light or no edits for a month; edit rate logged |
| **3. Limited autonomy** | Takes one narrow action alone (for example, a booking confirmation) | Spot-check; review the log weekly | Only by written decision, row by row |

Most agents should stay at stage 2 indefinitely. That isn't a failure, because an agent that drafts and a person who sends get you much of the value with far less of the risk.

## The agents most small companies start with

| Agent | What it does | Typical first win |
| --- | --- | --- |
| Meeting brief | Prepare | Better first meetings |
| Follow-up drafter | Draft | Follow-ups sent same day ([Chapter 17](https://lowob.com/research/company-brain/17-meeting-notes-to-crm/)) |
| Signal sweep and ranker | Flag, prioritize | Morning top three ([Chapter 16](https://lowob.com/research/company-brain/16-relationship-intelligence/)) |
| Inbox triage | Route, draft | Questions answered without one router ([Chapter 18](https://lowob.com/research/company-brain/18-community-queue/)) |
| Renewal and risk watcher | Flag | No renewal surprises |
| Record hygiene | Update (propose) | Cleaner data ([Chapter 12](https://lowob.com/research/company-brain/12-clean-data/)) |

Start with one. If you launch several together and something goes wrong, it's hard to tell which agent caused it, so add the next only when the first is holding up against its scored tasks.

## Measuring the actions layer

For each agent, track four numbers and review them every week:

| Measure | What it tells you | Healthy direction |
| --- | --- | --- |
| **Volume** | How many briefs, drafts or flags it produced | Steady, matching the work |
| **Acted-on rate** | Share of outputs a person used | Rising, then stable |
| **Edit rate** | How much people changed each draft before sending | Falling, then stable; a rise means drift |
| **Stop-and-ask rate** | How often it handed off | Stable; a sudden rise means a data or definition gap |

If you only watch one number, make it the edit rate. When people are rewriting most of every draft, the agent isn't saving time, whatever it costs. And if edits drop to almost nothing, check that people are still reading before they send ([Chapter 20](https://lowob.com/research/company-brain/20-human-gates/)).

## What goes wrong in the actions layer?

| Failure | Cause | Safeguard |
| --- | --- | --- |
| Confident wrong draft | Messy record or missing definitions | Fix record and glossary; stop-and-ask on gaps |
| Two people contact the same target | No ownership rule | One owner per contact ([Chapter 14](https://lowob.com/research/company-brain/14-connections/)) |
| Approvals become rubber stamps | Too many drafts, measured on speed | Fewer, better drafts; track edit rate ([Chapter 20](https://lowob.com/research/company-brain/20-human-gates/)) |
| An agent quietly stops working | No run log or alert | Alert on zero output ([Chapter 23](https://lowob.com/research/company-brain/23-failure-modes/)) |
| Costs spike | Runs on every event, no cap | Caps and a gateway ([Chapter 22](https://lowob.com/research/company-brain/22-model-gateway-and-mcp/)) |
| An agent sends something it shouldn't | Permission enforced by habit, with nothing in software | Remove send permission at the tool level |

The last row is the one to take seriously. "The agent knows not to send" isn't a control. If an agent has credentials that can send, assume it eventually will, so give your agents accounts or keys that can't.

## How does this change by type of business?

| Business | First agent | Second agent |
| --- | --- | --- |
| **Consultancy or agency** | Signal sweep and ranker | Follow-up drafter |
| **B2B software** | Follow-up drafter | Renewal and risk watcher |
| **Community-led product** | Inbox triage | Approved-answer drafter |
| **Service business** | Booking reply drafter (an automatic missed-call text-back sends a message, so it needs its own written decision) | Review reply drafter |
| **Ecommerce** | Order-question drafter | Returns router |

## Writing good agent instructions

The one-page spec says what an agent does, and its instructions say how to do it. The instructions have six parts:

| Part | Example |
| --- | --- |
| **Role** | "You draft follow-up emails after client meetings for the account owner to review." |
| **Inputs** | "Use the meeting notes, the CRM record and the glossary. Use nothing else." |
| **Rules** | "Never state a price, discount or date that wasn't agreed. Use the owner's voice from the examples." |
| **Stop-and-ask** | "If notes are missing, price is discussed, or the contact belongs to someone else, write a short note to the owner instead of a draft." |
| **Format** | "Subject line, three short paragraphs, next steps as a list." |
| **Examples** | Five or six real follow-ups the owner liked |

Keep the instructions as plain files that you own and version, and when you change them, run your scored tasks on the new version before it goes live ([Chapter 21](https://lowob.com/research/company-brain/21-scored-tasks/)).

## Where do agent permissions fit in the company brain?

The agents in Part IV all run inside the permission table from this chapter.

| Direction | Chapter | Why |
| --- | --- | --- |
| Needs | [Chapter 6: Owners and permissions](https://lowob.com/research/company-brain/06-owners-and-permissions/) | Access map |
| Needs | [Chapter 11: Shared definitions](https://lowob.com/research/company-brain/11-shared-definitions/) | Glossary for stop-and-ask |
| Needs | [Chapter 14: Connections](https://lowob.com/research/company-brain/14-connections/) | Ownership for routing |
| Feeds | [Chapter 16: Relationship intelligence](https://lowob.com/research/company-brain/16-relationship-intelligence/) | A good first module for relationship-led work |
| Feeds | [Chapter 17: Meeting notes to CRM](https://lowob.com/research/company-brain/17-meeting-notes-to-crm/) | The default first pilot |
| Feeds | [Chapter 18: The community queue](https://lowob.com/research/company-brain/18-community-queue/) | Queue triage |
| Feeds | [Chapter 20: Human gates](https://lowob.com/research/company-brain/20-human-gates/) | Approval points, and keeping them honest |
| Feeds | [Chapter 22: Gateway and open standards](https://lowob.com/research/company-brain/22-model-gateway-and-mcp/) | Credentials and caps |

## How do you know the permission table is working?

![What good looks like for agent permissions at 30, 60 and 90 days: Day 30: Permission table agreed; first agent spec written; agent in shadow; Day 60: Agent drafting with human gates; edit rate tracked; Day 90: Edit rate falling, stop-and-ask rate stable, logs reviewed weekly.](https://lowob.com/assets/research/company-brain/15-the-actions-layer-4.svg)

Chart: **lowob** RESEARCH.

| By day | You should see | If you don't |
| --- | --- | --- |
| 30 | Permission table agreed; first agent spec written; agent in shadow | Agent has send credentials: remove them |
| 60 | Agent drafting with human gates; edit rate tracked | Edit rate high: fix examples and definitions |
| 90 | Edit rate falling, stop-and-ask rate stable, logs reviewed weekly | Stop-and-ask spiking: find the data or definition gap |

## What gets in the way of writing agent permissions?

**"Agents are pointless if they can't send."** Most of the value is in the preparing and drafting. Sending takes a person a few seconds, and a wrong send costs far more than that.

**"We'll move faster with full autonomy."** You might, until the first confident mistake reaches a client. Let agents earn autonomy row by row, with scored tasks and logs.

**"Prompts already say 'don't send'."** A line in a prompt is an instruction and it won't stop anything by itself, so use credentials that can't send.

**"We don't need specs for small agents."** The spec is only one page, and it's what you'll show a customer who asks what your agents do.

**"Stop-and-ask will slow everything down."** It only slows the cases that need a person, and a stable stop-and-ask rate is a sign the agent knows its limits.

## How do you put agent permissions in place this month?

This plan takes your first agent from the permission table to a shadow run.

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
| 10 | Run a second shadow cycle, then decide whether to move to drafts | Decision recorded |

## A closer look: the off switch

You need to be able to stop any agent immediately, without calling in an engineer:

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
| **With the right tools** | Use the tool categories that do this job well, and score each tool before you commit ([Chapter 9](https://lowob.com/research/company-brain/09-tool-scorecard/)) | You know the job and want the tooling right | [Enterprise agent platforms](https://lowob.com/synapse/stack/#dir-entag), [No-code agents](https://lowob.com/synapse/stack/#dir-nocode), [Frameworks and standards](https://lowob.com/synapse/stack/#dir-frame) in the **lowob** SYNAPSE directory, and the [2027 picks](https://lowob.com/research/lowob-top-picks-2027-ai-agents/) |
| **Done with you** | Run with you as part of **lowob** SYNAPSE: audit, pilot, build or run | You'd rather move faster, or nobody has the time | [Book a free one-hour consultation](https://lowob.com/contact/?offer=synapse&source=brain-ch15-ways) |

Unsure which tools this calls for? The [2027 stack builder](https://lowob.com/synapse/builder/) has ten questions, and your answers get you a starting stack by layer.

## More from lowob RESEARCH

- [AI agent vs chatbot](https://lowob.com/research/ai-agent-vs-chatbot/)
- [AI agents in commercial operations](https://lowob.com/research/ai-agents-in-commercial-operations/)
- [AI agent monitoring checklist](https://lowob.com/research/ai-agent-monitoring-checklist/)
- [Human in the loop vs human on the loop](https://lowob.com/research/human-in-the-loop-vs-human-on-the-loop/)

## If you already know this:

Write the permission table and the one-page spec before any agent runs, and enforce permissions in software with credentials that can't send, since prompts alone can't enforce anything. Roll out through shadow and then drafts, and treat any autonomy as a written, row-by-row decision backed by scored tasks and a log. Keep an eye on the edit rate for drafts, because a falling one is the signal that an agent is ready for more, and a rising one is the first sign of drift.

## What lowob would do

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

**What should AI agents be allowed to do?** For most small companies, agents can search, brief, draft, flag, prioritize and route on their own. They can propose record changes for a person to approve, and they should need approval before sharing customer data. Sending messages, publishing, and setting price or scope should stay with a person.

**What is a stop-and-ask rule?** A stop-and-ask rule is an instruction that makes an agent hand a decision to a named person when confidence is low, sources conflict, or the request touches money, relationships, definitions or anything irreversible.

**How do we roll out an AI agent safely?** Start in shadow, where it works in parallel and nothing reaches customers. Then move to drafts that people approve, and after that allow narrow autonomy for specific actions, only by written decision.

**Can't we just tell the agent not to send emails?** Instructions aren't controls. Give agents credentials that can't send, so it's the system that enforces the rule.

**How many agents should we start with?** Start with one, prove it against scored tasks, and then add the next.

## Next move

Write your permission table this week. Then read [Chapter 16: relationship intelligence](https://lowob.com/research/company-brain/16-relationship-intelligence/). See **lowob** picks for agent platforms and frameworks in the [agents and AI providers picks](https://lowob.com/research/lowob-top-picks-2027-ai-agents/). To set it up with help, [book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse&source=brain-ch15) and start with a free one-hour consultation.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

Previous: [Chapter 14: Connections](https://lowob.com/research/company-brain/14-connections/) · Next: [Chapter 16: Relationship intelligence](https://lowob.com/research/company-brain/16-relationship-intelligence/)

## Sources

- [VentureBeat: enterprise agent survey (2026)](https://venturebeat.com/orchestration/wall-street-is-debating-the-ai-buildout-enterprises-just-answered-86-say-their-gpus-run-at-half-capacity-or-less)
- [Gartner: Over 40% of agentic AI projects will be canceled by end of 2027 (Jun 2025)](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027)
- [UC Today: Microsoft 365 Copilot passes 30 million paid seats (Jul 2026)](https://www.uctoday.com/unified-communications/microsoft-365-copilot-passes-30-million-paid-seats-as-cloud-and-ai-growth-power-record-quarter/)
- [White & Case: EU AI Omnibus enters into force, amending the AI Act (Jul 2026)](https://www.whitecase.com/insight-alert/eu-ai-omnibus-enters-force-amending-ai-act)

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). What AI agents may do alone, and when they must ask. **lowob**. Published December 2, 2026, updated December 23, 2026. [https://lowob.com/research/company-brain/15-the-actions-layer/](https://lowob.com/research/company-brain/15-the-actions-layer/)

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

## Changelog

- December 23, 2026: Corrected the summary line and the value table to match the permission table, added a second shadow cycle to the ten-day plan, and added a way to judge which actions an agent could take over.
- December 23, 2026: Updated the EU AI Act dates to the amendment now in force, added detail on who was behind two key figures, and corrected the suggested first agent for service businesses, which had sent messages on its own.
- Dec 2, 2026: First published.
