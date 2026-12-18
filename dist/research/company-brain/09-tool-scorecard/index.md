# How do you evaluate an AI tool before you buy it?

Source: https://lowob.com/research/company-brain/09-tool-scorecard/
Publisher: lowob (https://lowob.com)
Published: 2026-12-02 · Updated: 2026-12-08

> Summary: How to evaluate AI tools: score each one on ten yes-or-no questions covering ownership, export, permissions, logs, tests, standards and cost.

*Updated 8 December 2026 · Next review: June 2027*

Read this first

How do you decide whether an AI tool is safe to let near what your company knows?

**In this chapter:** ten yes-or-no questions to score any tool that holds or acts on your company's memory.

**You'll leave with:** a score for every tool, and a clear keep, fix or drop.

New here? You don't need the earlier chapters. A company brain is what your company knows and how it decides, written down somewhere you own, so any AI tool can read it.

The 60-second version

To evaluate an AI tool, score it on ten yes-or-no questions about ownership, export, definitions, permissions, logs, tests, standards and cost. The scorecard asks whether you can live with it: who owns it, whether you can leave, whether it uses your definitions and respects your permissions, whether it logs what it did, whether it's been tested on your work, whether it uses open standards, whether its cost is capped, and whether anyone would notice if it broke. One point per yes. Score every tool that holds or acts on company memory. Anything under 6 goes on the review list; anything that fails both the export question and the "what breaks" test is a lock-in risk, whatever its feature list says. Use the same ten questions to choose new tools, so the audit and the buying decision run on one standard.

**Do this first:** **List every memory-holding or action-taking tool** from the inventory.

Short on time? Start with [how to build a company brain in 5 steps](https://lowob.com/research/build-your-company-brain/).

> **Run this pass with the free workbook.** [The 2027 Stack Audit workbook](https://lowob.com/downloads/lowob-2027-stack-audit.pdf) has a blank scorecard page.

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| Only 18% of organizations use AI evaluation tools; Gartner projects 60% by 2028 | Feb 2026 | [Sayari, citing Gartner](https://sayari.com/blog/gartner-ai-tprm-category/) |
| 57% of enterprises traced at least one confident, wrong agent answer in six months to missing or inconsistent business context | 2026 | [VentureBeat](https://venturebeat.com/orchestration/wall-street-is-debating-the-ai-buildout-enterprises-just-answered-86-say-their-gpus-run-at-half-capacity-or-less) |
| 46.9% of enterprises reported AI spend over budget in the second half of 2026 | 2026 | [Futurum](https://futurumgroup.com/press-release/46-9-of-enterprises-report-ai-spend-over-budget-in-2h-2026/) |
| Gartner predicts over 40% of agentic AI projects will be canceled by the end of 2027 | Jun 2025 | [Gartner](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027) |

Chart: **lowob** RESEARCH. [Link to this chart](#figure-1)

## The scorecard

Score every tool that holds or acts on company memory. One point per yes. A partial answer is a no.

| # | Question | Group |
| --- | --- | --- |
| 1 | Does a named person own it, with time to maintain it? | Ownership |
| 2 | Do we know who owns the vendor today? | Ownership |
| 3 | Can we export all of its data and history in an open format? | Ownership |
| 4 | Does it use our definitions, or impose its own? | Control |
| 5 | Does it respect our permission table, including stop-and-ask? | Control |
| 6 | Does it log what it did and who approved it? | Control |
| 7 | Has it been run against our scored task set? | Proof |
| 8 | Does it accept open standards so we could swap it? | Proof |
| 9 | Is it under a monthly cost cap with an alert? | Cost |
| 10 | Would anyone notice within a week if it stopped working? | Cost |

Chart: **lowob** RESEARCH. [Link to this chart](#figure-2)

**How to read the score:**

| Score | Meaning | Action |
| --- | --- | --- |
| 9 to 10 | Healthy | Keep; re-score yearly |
| 6 to 8 | Usable with gaps | Fix the gaps this quarter |
| Under 6 | On the review list | Fix, replace or retire within 90 days |
| Fails 3 and 10 together | Lock-in risk | Escalate now, whatever the total |

## Which tools should you score?

Every tool where the inventory ([Chapter 5](https://lowob.com/research/company-brain/05-tool-inventory/)) says it holds memory or takes actions: the CRM, the notetaker, the help desk or community inbox, the memory store, any assistant with access to company data, any agent or automation that sends, routes or writes. Don't score a PDF editor. Do score the AI feature inside your help desk, as its own row.

For a team of 10 to 50 people that's usually 8 to 15 rows.

## The ten questions, in depth

### 1. Does a named person own it, with time to maintain it?

Tools without owners drift. Settings change after updates, integrations break quietly, seats pile up, and nobody notices until something goes wrong in front of a customer. "The team" isn't an owner. "Whoever set it up" isn't an owner if they've left.

To check, make sure the inventory's owner field names a current employee, and ask that person how many hours a month they spend on it. Two hours a week is typical for a core system like the CRM; an hour a month may be enough for a simple tool.

| Score it yes if | Score it no if |
| --- | --- |
| A named, current person owns it and has protected time. | The owner left, is "everyone," or would be surprised to hear they own it. |

### 2. Do we know who owns the vendor today?

In 2026 many of the best-known independent AI tools were bought, mostly by platforms, payment processors and monitoring companies. A tool you chose for its independence may now belong to a company with different priorities: a roadmap that favors its own platform, a license change, new pricing, or a product folded into something else. Your exit costs can change even when the product doesn't.

Search the vendor's name with "acquired" for the last 18 months. Check the footer of its terms of service for the legal entity. [Chapter 8](https://lowob.com/research/company-brain/08-ownership-and-exit/) covers what to do with the answer.

| Score it yes if | Score it no if |
| --- | --- |
| You checked within the last six months and wrote the answer down. | You haven't checked. |

### 3. Can we export all of its data and history in an open format?

This is the question that decides whether you can leave. A tool that holds two years of call transcripts, decisions or customer conversations, and can only export last month's summary as a PDF, owns that memory. You don't.

Do a real export. Reading the help page proves nothing. Check that it includes history (not only current state), attachments, and the metadata that makes records useful (dates, authors, links between records). Open formats are CSV, JSON and Markdown; a proprietary backup file you can only restore into the same tool doesn't count.

| Score it yes if | Score it no if |
| --- | --- |
| A test export in the last six months produced complete, usable files. | Export is partial, manual, paywalled or untested. |

### 4. Does it use our definitions, or impose its own?

Every tool comes with built-in meanings: what counts as a lead, an opportunity, an active customer, a resolved ticket. If your CRM says "qualified" means one thing and your sales team means another, every report and every agent that reads it inherits the disagreement. It's the single most common reason agents give confident wrong answers.

Compare the tool's key fields and stages against your glossary ([Chapter 11](https://lowob.com/research/company-brain/11-shared-definitions/)). For AI features, check whether you can give the tool your glossary as context, and whether its outputs use your terms.

| Score it yes if | Score it no if |
| --- | --- |
| The tool's fields, stages and AI outputs match your written definitions. | You don't have written definitions yet, or the tool uses its own. |

### 5. Does it respect our permission table, including stop-and-ask?

An assistant that can read everything any user can read, or an agent that can send without approval, turns a small mistake into a customer incident. Your permission table ([Chapter 15](https://lowob.com/research/company-brain/15-the-actions-layer/)) says who and what may see and do each thing. The tool has to enforce it. Allowing it isn't enough.

For each row of your permission table that applies to the tool, try it. Can the agent send a message without approval? Can a user see a colleague's private contacts? Does the tool hand off to a person when it's unsure, or answer anyway?

| Score it yes if | Score it no if |
| --- | --- |
| Every applicable rule is enforced by the tool's settings, and there's a stop-and-ask path. | Any rule depends on people remembering. |

### 6. Does it log what it did and who approved it?

When something goes wrong, the first question is "what happened?" and the second is "who approved it?" Without a log you can't answer either, and you can't show a customer, an auditor or a regulator what your systems did. The EU AI Act's logging duties for high-risk systems arrive in December 2027; customers' security questionnaires are asking now.

Find the activity or audit log. Check that it records the action, the time, the person or agent, and any approval, and that you can export it.

| Score it yes if | Score it no if |
| --- | --- |
| Actions and approvals are logged with who and when, and the log exports. | Logs are missing, partial or only visible to the vendor. |

### 7. Has it been run against our scored task set?

A demo is run on the vendor's best examples. Your scored task set ([Chapter 21](https://lowob.com/research/company-brain/21-scored-tasks/)) is 20 to 30 real tasks from your own work, each with an answer a senior person agreed is good. Running the tool against it is the only way to know whether it's good at your work, and the only way to tell whether the next update made it better or worse. Fewer than one organization in five uses AI evaluation tools at all, so this question alone separates careful buyers from the rest.

To check, run the relevant tasks from your set through the tool and score the results against the agreed answers. Record the score.

| Score it yes if | Score it no if |
| --- | --- |
| It's been scored on your tasks in the last quarter, and after its last major update. | You're relying on the demo or on how it feels. |

### 8. Does it accept open standards so we could swap it?

Open standards make tools interchangeable. The [Model Context Protocol](https://lowob.com/research/what-is-the-model-context-protocol/) lets agents reach tools and data through one common interface; OpenTelemetry does the same for traces and logs; standard formats do it for data. A tool that speaks them can be replaced without rewiring everything around it.

Look for MCP support (as a server, a client or both), a documented API, webhooks, and standard export formats. For AI features, check whether you can choose or change the model.

| Score it yes if | Score it no if |
| --- | --- |
| It supports at least one relevant open standard and has a documented API. | It only connects to the vendor's own products. |

### 9. Is it under a monthly cost cap with an alert?

AI costs move with usage, and usage moves with success. Nearly half of enterprises went over their AI budget in the second half of 2026. A cap with an alert at 80% turns a surprise invoice into a decision.

To check, look for a monthly limit in the tool's billing settings, or in the model gateway in front of it ([Chapter 22](https://lowob.com/research/company-brain/22-model-gateway-and-mcp/)), and an alert that reaches the owner.

| Score it yes if | Score it no if |
| --- | --- |
| A cap and an 80% alert are set and tested. | You'd find out from the invoice. |

### 10. Would anyone notice within a week if it stopped working?

This is the question that finds both silent failures and dead weight. If an automation stopped syncing leads, would anyone notice before a customer did? If nobody would notice a tool disappearing for a week, maybe it doesn't need to exist.

Ask the owner how they'd know. Look for an alert on failure or on zero output ([Chapter 23](https://lowob.com/research/company-brain/23-failure-modes/)).

| Score it yes if | Score it no if |
| --- | --- |
| A failure would trigger an alert or be noticed in normal work within a week. | It could fail silently, or nobody uses its output. |

Note how 3 and 10 combine. A tool that fails 3 (you can't export) and 10 (it could fail silently) holds memory you can't get out and can't watch. That's the lock-in flag.

## Three worked examples

Chart: **lowob** RESEARCH. [Link to this chart](#figure-3)

Illustrative scores, drawn from patterns in our 2026 audits.

| # | Question | CRM (after cleanup) | Personal notetaker | Help-desk AI assistant |
| --- | --- | --- | --- | --- |
| 1 | Named owner with time | Yes | No: each person's own | Yes |
| 2 | Know who owns the vendor | Yes | No | Yes |
| 3 | Full export, open format | Yes | No: summaries only | Yes |
| 4 | Uses our definitions | Yes, after mapping stages | No | No: vendor's ticket categories |
| 5 | Respects permission table | Yes | No: shares by link | Yes: drafts only |
| 6 | Logs actions and approvals | Yes | No | Yes |
| 7 | Run on our scored tasks | No | No | No |
| 8 | Open standards | Yes: API, MCP | No | Yes: API |
| 9 | Cost cap with alert | Yes | No | No: usage credits uncapped |
| 10 | Failure noticed within a week | Yes | No | Yes |
|  | **Score** | **9** | **0** | **7** |
|  | **Action** | Write scored tasks | Retire; move to one company notetaker | Load glossary, set a cap, run scored tasks |

The notetaker result is common and important: personal AI tools that hold client conversations often score zero, and they hold some of the most sensitive data in the company.

## Can you use the scorecard to buy tools?

The same ten questions make a strong buying checklist. Turn them into questions for the vendor:

| # | Ask the vendor |
| --- | --- |
| 1 | (Internal) Who on our side will own this, and for how many hours a month? |
| 2 | Who owns your company? Any change of control in the last 18 months, or planned? |
| 3 | Show me a full export of a test account, including history, in CSV or JSON. |
| 4 | Can we load our glossary and use our stages and fields? Will the AI features use them? |
| 5 | Can an agent or AI feature take any action without human approval? Can we turn that off per action? |
| 6 | Show me the audit log. Can we export it? How long is it kept? |
| 7 | Can we run our own test tasks in a trial before we sign? |
| 8 | Do you support MCP, a documented API and webhooks? Can we choose the model? |
| 9 | Can we set a hard monthly cap and an alert? What happens at the cap? |
| 10 | How would we know if a sync or agent failed? What alerts exist? |

A vendor that answers 3, 5 and 7 well is worth a trial. A vendor that won't let you run your own tasks before signing is asking you to buy the demo.

## What objections come up with the scorecard?

**"We're too small for this."** The scorecard takes about 15 minutes per tool. For a team with 10 tools, that's an afternoon, and it usually finds at least one tool holding client data that nobody could export.

**"We don't have a scored task set yet, so question 7 always fails."** That's the point. It's the question that tells you to write one, and it's the cheapest insurance you'll buy in 2027.

**"Our main platform will score low on question 4 because it has fixed categories."** Then score it honestly and write down the mapping between its categories and your definitions. A documented mapping is a partial fix; an undocumented one is a future wrong answer.

**"Vendors will just say yes."** Ask them to show you: the export, the log, the cap, a trial on your tasks.

## Scoring by tool type: what usually fails

| Tool type | Questions it usually fails | Why |
| --- | --- | --- |
| **Personal AI tools** | Almost all | No owner, no export, no logs, no permissions |
| **Notetakers** | 3, 4, 10 | Weak exports; vendor's summary format; silent sync failures |
| **CRM** | 4, 7 | Vendor default stages; never tested on your tasks |
| **Workspace assistants** | 5, 7 | Inherit loose file sharing; untested |
| **Help desk AI** | 4, 9 | Vendor categories; uncapped credits |
| **Automation tools** | 1, 6, 10 | Flows without owners, logs or failure alerts |
| **Model providers** | 7, 9 | Untested on your work; no cap |

## Running a scoring session

For a team of 10 to 50 people, one 90-minute session covers most tools:

| Time | Activity |
| --- | --- |
| 0 to 10 min | Owner explains the ten questions and the "partial is no" rule |
| 10 to 70 min | Score each tool with its owner present; about five minutes per tool |
| 70 to 85 min | Sort: healthy, fix this quarter, review list, lock-in flags |
| 85 to 90 min | Assign an owner and date to every fix |

Bring evidence, not memory: the export file, the audit log screen, the billing cap setting. If nobody can show it, it's a no.

## Where does the scorecard fit in the company brain?

The scorecard is the standard for both the audit and every future purchase.

| Direction | Chapter | Why |
| --- | --- | --- |
| Needs | [Chapter 5: The tool inventory](https://lowob.com/research/company-brain/05-tool-inventory/) | Which tools to score |
| Needs | [Chapter 8: Ownership and exit](https://lowob.com/research/company-brain/08-ownership-and-exit/) | Ownership and export answers |
| Feeds | [Chapter 3: Keep, buy, configure or build](https://lowob.com/research/company-brain/03-keep-buy-configure-build/) | Boxes may change after scoring |
| Feeds | [Chapter 21: Scored tasks](https://lowob.com/research/company-brain/21-scored-tasks/) | Question 7 needs scored tasks |
| Feeds | [Chapter 22: Gateway and open standards](https://lowob.com/research/company-brain/22-model-gateway-and-mcp/) | Questions 8 and 9 |

## How do you know the scorecard is working?

Chart: **lowob** RESEARCH. [Link to this chart](#figure-4)

| By day | You should see | If you don't |
| --- | --- | --- |
| 30 | Every memory tool scored with evidence | Scores from memory: rerun with evidence |
| 60 | Cheap gaps fixed: owners, caps, vendor checks | Same gaps open: assign owners and dates |
| 90 | No lock-in flags without a plan; scored tasks written so question 7 can pass | Question 7 still failing everywhere: write the task set |

## How do you score every tool in two weeks?

Scoring takes most of two weeks once the inventory is done.

| Day | Do | Output |
| --- | --- | --- |
| 1 | List tools to score | Scope |
| 2 | Gather evidence for each: export, log, cap | Evidence folder |
| 3 | Book the 90-minute session with owners | Session |
| 4 | Score | Scores |
| 5 | Flag under-6 and lock-in tools | Review list |
| 6 | Fix cheap gaps: owners, caps, vendor checks | Quick wins |
| 7 | Plan fixes for the rest | Owners and dates |
| 8 | Write scored tasks so question 7 can pass | Tests started |
| 9 | Turn the scorecard into the vendor checklist | Buying standard |
| 10 | Book re-scoring | Calendar |

## Three ways to approach the scorecard

| Approach | What you do | Best when | Start here |
| --- | --- | --- | --- |
| **On your own** | Follow this chapter's steps and fill in the matching table in the free workbook | You have an owner with a few hours a week and a team of under 20 | [The 2027 Stack Audit workbook](https://lowob.com/downloads/lowob-2027-stack-audit.pdf) |
| **With the right tools** | Use the tool categories that do this job well, and score each one with the ten questions above before you commit | You know the job and want the tooling right | [Observability and evals](https://lowob.com/synapse/stack/#dir-eval), [Security and governance](https://lowob.com/synapse/stack/#dir-gov) in the **lowob** SYNAPSE directory, and our [2027 picks](https://lowob.com/research/lowob-top-picks-2027-ai-governance/) |
| **With us** | We run it with you as part of **lowob** SYNAPSE: audit, pilot, build or run | You'd rather move faster, or nobody has the time | [Book a free one-hour consultation](https://lowob.com/contact/?offer=synapse&source=brain-ch09-ways) |

Not sure which tools you need at all? The [2027 stack builder](https://lowob.com/synapse/stack/) asks seven questions and gives you a starting stack by layer.

## More from **lowob** RESEARCH

* [AI vendor security questionnaire](https://lowob.com/research/ai-vendor-security-questionnaire/)
* [SOC 2 for AI vendors](https://lowob.com/research/soc-2-for-ai-vendors/)
* [Agent governance in a mixed-vendor pilot](https://lowob.com/research/agent-governance-mixed-vendor-pilot/)

## If you already know this:

Questions 3, 5 and 7 do most of the work. Export decides whether you can leave, permissions decide whether a mistake reaches a customer, and scored tasks decide whether you know the tool is good. If you only have time for three, ask those, and ask them before you sign.

## What we'd do

1. **List every memory-holding or action-taking tool** from the inventory.
2. **Score each one honestly.** A partial answer is a no.
3. **Flag every tool under 6, and every tool failing 3 and 10 together.**
4. **Fix the cheap gaps first:** name owners, set caps, check vendor ownership. Those take minutes.
5. **Write your scored task set** ([Chapter 21](https://lowob.com/research/company-brain/21-scored-tasks/)) and re-score question 7 across the board.
6. **Use the vendor version** for every new tool from now on.

## Worksheet: the scorecard

| Tool | Q1 | Q2 | Q3 | Q4 | Q5 | Q6 | Q7 | Q8 | Q9 | Q10 | Score | Lock-in flag (fails 3 and 10)? | Action | By when |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |

## Common questions

**How do you evaluate an AI tool?**
Ask ten questions: who owns it, who owns the vendor, can you export everything, does it use your definitions, does it respect your permissions, does it log actions and approvals, has it been tested on your own tasks, does it accept open standards, is its cost capped, and would anyone notice if it broke.

**What should I ask an AI vendor before buying?**
At minimum: show me a full export, can any feature act without human approval, show me the audit log, can we run our own test tasks before signing, and can we set a hard monthly cap.

**What score is good enough?**
9 or 10 is healthy, 6 to 8 is usable with gaps to fix, under 6 needs fixing or replacing within 90 days. Any tool that can't export and could fail silently is a lock-in risk regardless of score.

**How is this different from a security questionnaire?**
A security questionnaire asks whether the vendor protects data. The scorecard asks whether you can own, control, test and leave the tool. You need both.

**Does this work for agents as well as tools?**
Yes. An agent that holds memory or takes actions gets a row like any tool, and questions 5, 6 and 7 matter most for it ([how to evaluate an AI agent](https://lowob.com/research/how-to-evaluate-an-ai-agent/)).

## Next move

Score your three most important tools today: usually the CRM, the notetaker and whichever assistant touches customer data. Then read [Chapter 10: the record layer](https://lowob.com/research/company-brain/10-the-record-layer/). The [directory](https://lowob.com/synapse/stack/#directory) lists tools that pass our version of this test as **lowob** picks. If you want it done with you, [book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse&source=brain-ch09)Starts with a free one-hour consultation..

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)Starts with a free one-hour consultation.[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

Previous: [Chapter 8: Ownership and exit](https://lowob.com/research/company-brain/08-ownership-and-exit/) · Next: [Chapter 10: The record layer](https://lowob.com/research/company-brain/10-the-record-layer/)

## Sources

* [Sayari: Gartner names AI evaluation a category (Feb 2026)](https://sayari.com/blog/gartner-ai-tprm-category/)
* [VentureBeat: enterprise agent survey (2026)](https://venturebeat.com/orchestration/wall-street-is-debating-the-ai-buildout-enterprises-just-answered-86-say-their-gpus-run-at-half-capacity-or-less)
* [Futurum: 46.9% of enterprises report AI spend over budget in 2H 2026](https://futurumgroup.com/press-release/46-9-of-enterprises-report-ai-spend-over-budget-in-2h-2026/)
* [Gartner: Over 40% of agentic AI projects will be canceled by end of 2027 (Jun 2025)](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027)

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Ten questions to ask of every AI tool. **lowob** RESEARCH. Published 2 December 2026, updated 2 December 2026. [https://lowob.com/research/company-brain/09-tool-scorecard/](https://lowob.com/research/company-brain/09-tool-scorecard/)

BibTeX

```
@online{lowob202609toolscorecard,
  author  = {{lowob SYNAPSE}},
  title   = {The ten-question scorecard for every AI tool},
  organization = {lowob},
  date    = {2026-12-02},
  urldate = {2026-12-02},
  url     = {https://lowob.com/research/company-brain/09-tool-scorecard/}
}
```

Using a chart? Each chart has its own link (for example [https://lowob.com/research/company-brain/09-tool-scorecard/#figure-1](https://lowob.com/research/company-brain/09-tool-scorecard/#figure-1)). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

Changelog

* 2 Dec 2026: First published.

[All Research](https://lowob.com/research/#all)

## Content List

1. [Key facts](#key-facts)
2. [The scorecard](#the-scorecard)
3. [Which tools should you score?](#which-tools-should-you-score)
4. [The ten questions, in depth](#the-ten-questions-in-depth)
5. [Three worked examples](#three-worked-examples)
6. [Can you use the scorecard to buy tools?](#can-you-use-the-scorecard-to-buy-tools)
7. [What objections come up with the scorecard?](#what-objections-come-up-with-the-scorecard)
8. [Scoring by tool type: what usually fails](#scoring-by-tool-type-what-usually-fails)
9. [Running a scoring session](#running-a-scoring-session)
10. [Where does the scorecard fit in the company brain?](#where-does-the-scorecard-fit-in-the-company-brain)
11. [How do you know the scorecard is working?](#how-do-you-know-the-scorecard-is-working)
12. [How do you score every tool in two weeks?](#how-do-you-score-every-tool-in-two-weeks)
13. [Three ways to approach the scorecard](#three-ways-to-approach-the-scorecard)
14. [More from lowob RESEARCH](#more-from-lowob-research)
15. [If you already know this:](#if-you-already-know-this)
16. [What we'd do](#what-wed-do)
17. [Worksheet: the scorecard](#worksheet-the-scorecard)
18. [Common questions](#common-questions)
19. [Next move](#next-move)
20. [Sources](#sources)
21. [How to cite this](#cite-this-heading)
