# How do you evaluate an AI tool before you buy it?

Source: https://lowob.com/research/company-brain/09-tool-scorecard/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-02
Updated: 2026-12-23

> Summary: How to evaluate AI tools: score each one on ten yes-or-no questions covering ownership, export, permissions, logs, tests, standards and cost.

A yes-or-no scorecard for whether a tool is safe to trust with what your company knows.

*Updated December 23, 2026 · Next review: June 2027*

Read this first

Before you let an AI tool near what your company knows, how do you decide it's safe?

**In this chapter:** ten yes-or-no questions to score any tool that holds or acts on your company's memory.

**You'll leave with:** a score for every tool, and a clear keep, fix or drop.

New here? You don't need the earlier chapters. A company brain is what your company knows and how it decides, written down somewhere you own, so any AI tool can read it.

The 60-second version

To evaluate an AI tool, score it on ten yes-or-no questions about ownership, export, definitions, permissions, logs, tests, standards and cost. The scorecard asks whether you can live with the tool, which means who owns it, whether you can leave, whether it uses your definitions and respects your permissions, whether it logs what it did, whether it's been tested on your work, whether it uses open standards, whether its cost is capped, and whether anyone would notice if it broke. It gets one point for each yes, and you score every tool that holds or acts on company memory. Anything under 6 goes on the review list, and anything that fails both the export question (3) and the "would anyone notice" question (10) is a lock-in risk, whatever its feature list says. Use the same ten questions when you're choosing new tools, so the audit and the buying decision run on one standard.

**Do this first:** **List every memory-holding or action-taking tool** from the inventory.

Short on time? Start with [how to build a company brain in 5 steps](https://lowob.com/research/build-your-company-brain/).

> **Run this pass with the free workbook.** [The 2027 Stack Audit workbook](https://lowob.com/downloads/lowob-2027-stack-audit.pdf) has a blank scorecard page.

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| Only 18% of software engineering teams used AI evaluation and observability platforms in 2025; Gartner projects 60% by 2028 | Feb 2026 | [Comet, quoting Gartner](https://www.comet.com/site/blog/gartner-market-guide-february2026/); [Sayari, citing Gartner](https://sayari.com/blog/gartner-ai-tprm-category/) |
| 57% of enterprises traced at least one confident, wrong agent answer in six months to missing or inconsistent business context (self-selected survey) | Jun 2026 | [VentureBeat](https://venturebeat.com/orchestration/wall-street-is-debating-the-ai-buildout-enterprises-just-answered-86-say-their-gpus-run-at-half-capacity-or-less) |
| 46.9% of 1,636 technology decision makers said their organization's AI spend was over budget | Sep 2026 | [Futurum](https://futurumgroup.com/press-release/46-9-of-enterprises-report-ai-spend-over-budget-in-2h-2026/) |
| Gartner predicts over 40% of agentic AI projects will be canceled by the end of 2027 | Jun 2025 | [Gartner](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027) |

![The ten scorecard questions in four groups: ownership, control, proof and cost.](https://lowob.com/assets/research/company-brain/09-tool-scorecard-1.svg)

Chart: **lowob** RESEARCH.

## The scorecard

Score every tool that holds or acts on company memory, with one point per yes. A partial answer counts as a no.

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

![Score bands: 9 to 10 healthy, 6 to 8 fix gaps this quarter, under 6 fix, replace or retire within 90 days.](https://lowob.com/assets/research/company-brain/09-tool-scorecard-3.svg)

Chart: **lowob** RESEARCH.

**How to read the score:**

| Score | Meaning | Action |
| --- | --- | --- |
| 9 to 10 | Healthy | Keep; re-score yearly |
| 6 to 8 | Usable with gaps | Fix the gaps this quarter |
| Under 6 | On the review list | Fix, replace or retire within 90 days |
| Fails 3 and 10 together | Lock-in risk | Escalate now, whatever the total |

## Which tools should you score?

Score every tool where the inventory ([Chapter 5](https://lowob.com/research/company-brain/05-tool-inventory/)) says it holds memory or takes actions. That means your CRM, notetaker, help desk or community inbox and memory store, plus any assistant with access to company data and any agent or automation that sends, routes or writes. You don't need to score a PDF editor, but do score the AI feature inside your help desk as its own row.

If you're a team of 10 to 50 people, that's usually 8 to 15 rows.

## The ten questions, in depth

### 1. Does a named person own it, with time to maintain it?

Tools without owners drift. Settings change after updates, integrations break quietly, seats pile up, and nobody notices until something goes wrong in front of a customer. "The team" isn't an owner. "Whoever set it up" isn't an owner if they've left.

To check, make sure the owner field in your inventory names a current employee, then ask that person how many hours a month they spend on the tool. Two hours a week is a reasonable guide for a core system like the CRM, and an hour a month may be enough for a simple one.

| Score it yes if | Score it no if |
| --- | --- |
| A named, current person owns it and has protected time. | The owner left, is "everyone," or would be surprised to hear they own it. |

### 2. Do we know who owns the vendor today?

In 2025 and 2026 a run of well-known independent AI tools were bought by databases, monitoring platforms, payment processors and other software companies, including Langfuse, Helicone, Galileo and Metronome ([Chapter 8](https://lowob.com/research/company-brain/08-ownership-and-exit/) has the deals and their sources). So a tool you picked for its independence may now belong to a company with different priorities, which can mean a roadmap that favors its own platform, a license change, new pricing, or a product folded into something else. What it costs you to leave can change even when the product doesn't.

Search the vendor's name with "acquired" for the last 18 months, and check the footer of its terms of service for the legal entity. [Chapter 8](https://lowob.com/research/company-brain/08-ownership-and-exit/) covers what to do with the answer.

| Score it yes if | Score it no if |
| --- | --- |
| You checked within the last six months and wrote the answer down. | You haven't checked. |

### 3. Can we export all of its data and history in an open format?

This question decides whether you can leave. If a tool holds two years of call transcripts, decisions or customer conversations and can only export last month's summary as a PDF, then the tool owns that memory and you don't.

Do a real export, because reading the help page proves nothing. Check that it includes history as well as the current state, attachments, and the metadata that makes records useful (dates, authors, links between records). CSV, JSON and Markdown are open formats, but a proprietary backup file you can only restore into the same tool doesn't count.

| Score it yes if | Score it no if |
| --- | --- |
| A test export in the last six months produced complete, usable files. | Export is partial, manual, paywalled or untested. |

### 4. Does it use our definitions, or impose its own?

Every tool comes with built-in ideas about what counts as a lead, an opportunity, an active customer or a resolved ticket. If "qualified" means one thing in your CRM and another to your sales team, every report and every agent that reads it picks up the disagreement. In a self-selected June 2026 survey, 57% of enterprises had traced at least one confident, wrong agent answer in six months to missing or inconsistent business context ([VentureBeat](https://venturebeat.com/orchestration/wall-street-is-debating-the-ai-buildout-enterprises-just-answered-86-say-their-gpus-run-at-half-capacity-or-less)).

Compare the tool's key fields and stages against your glossary ([Chapter 11](https://lowob.com/research/company-brain/11-shared-definitions/)). For AI features, check whether you can give the tool your glossary as context, and whether what it puts out uses your terms.

| Score it yes if | Score it no if |
| --- | --- |
| The tool's fields, stages and AI outputs match your written definitions. | You don't have written definitions yet, or the tool uses its own. |

### 5. Does it respect our permission table, including stop-and-ask?

If an assistant can read everything any user can read, or an agent can send without approval, a small mistake can turn into a customer incident. Your permission table ([Chapter 15](https://lowob.com/research/company-brain/15-the-actions-layer/)) says who and what may see and do each thing, and the tool has to enforce it. It isn't enough for the tool to just allow it.

Take each row of your permission table that applies to the tool and try it. Can the agent send a message without approval? Can a user see a colleague's private contacts? When it's unsure, does the tool hand off to a person, or does it answer anyway?

| Score it yes if | Score it no if |
| --- | --- |
| Every applicable rule is enforced by the tool's settings, and there's a stop-and-ask path. | Any rule depends on people remembering. |

### 6. Does it log what it did and who approved it?

When something goes wrong, the first question is "what happened?" and the second is "who approved it?" Without a log you can't answer either one, and you can't show a customer, an auditor or a regulator what your systems did. The EU AI Act's logging duties for stand-alone high-risk systems arrive on December 2, 2027 ([White & Case](https://www.whitecase.com/insight-alert/eu-ai-omnibus-enters-force-amending-ai-act)), and a customer's security questionnaire can ask you sooner.

Find the activity or audit log and check that it records the action, the time, the person or agent and any approval, and that you can export it.

| Score it yes if | Score it no if |
| --- | --- |
| Actions and approvals are logged with who and when, and the log exports. | Logs are missing, partial or only visible to the vendor. |

### 7. Has it been run against our scored task set?

A demo runs on the vendor's best examples. Your scored task set ([Chapter 21](https://lowob.com/research/company-brain/21-scored-tasks/)) is 20 to 30 real tasks from your own work, each with an answer a senior person agreed is good, and running the tool against it is the only way to know whether it's good at your work. It's also how you tell whether the next update made it better or worse. Even among software engineering teams, only 18% used AI evaluation and observability platforms in 2025, by Gartner's count.

To check, run the relevant tasks from your set through the tool, score the results against the agreed answers and record the score.

| Score it yes if | Score it no if |
| --- | --- |
| It's been scored on your tasks in the last quarter, and after its last major update. | You're relying on the demo or on how it feels. |

### 8. Does it accept open standards so we could swap it?

Open standards make tools easier to swap. The [Model Context Protocol](https://lowob.com/research/what-is-the-model-context-protocol/) gives agents one common way to reach tools and data, OpenTelemetry does the same for traces and logs, and standard formats do it for data. So if a tool speaks them, you can replace it with a lot less rewiring around it.

Look for MCP support (as a server, a client or both), a documented API, webhooks, and standard export formats. For AI features, check whether you can choose or change the model.

| Score it yes if | Score it no if |
| --- | --- |
| It supports at least one relevant open standard and has a documented API. | It only connects to the vendor's own products. |

### 9. Is it under a monthly cost cap with an alert?

AI costs move with usage, and usage goes up when something's working, so spend can pass the budget before anyone looks. A cap with an alert at 80% means you get to make a decision instead of getting a surprise invoice.

To check, look for a monthly limit in the tool's billing settings, or in the model gateway in front of it ([Chapter 22](https://lowob.com/research/company-brain/22-model-gateway-and-mcp/)), and an alert that reaches the owner.

| Score it yes if | Score it no if |
| --- | --- |
| A cap and an 80% alert are set and tested. | You'd find out from the invoice. |

### 10. Would anyone notice within a week if it stopped working?

This question catches silent failures, and it also catches dead weight. If an automation stopped syncing leads, would anyone notice before a customer did? And if a tool could disappear for a week without anyone noticing, maybe it doesn't need to exist.

Ask the owner how they'd know, and look for an alert on failure or on zero output ([Chapter 23](https://lowob.com/research/company-brain/23-failure-modes/)).

| Score it yes if | Score it no if |
| --- | --- |
| A failure would trigger an alert or be noticed in normal work within a week. | It could fail silently, or nobody uses its output. |

Look at what happens when 3 and 10 combine. If you can't export from a tool and it could also fail silently, it's holding memory you can't get out and can't watch, and that's the lock-in flag. The exit test in [Chapter 8](https://lowob.com/research/company-brain/08-ownership-and-exit/) flags a different pair, which is no full export on a tool that would break something important if it went away. A tool caught by either one needs escalating.

## Three worked examples

![Table of three common tools scored on ten yes or no questions, as an illustration. The CRM gets 9 of 10, the help-desk AI assistant 7 and the personal notetaker 0.](https://lowob.com/assets/research/company-brain/09-tool-scorecard-2.svg)

Chart: **lowob** RESEARCH.

These scores are illustrative. They show how the ten questions work on three common kinds of tool, and they don't come from a client.

| # | Question | CRM (after cleanup) | Personal notetaker | Help-desk AI assistant |
| --- | --- | --- | --- | --- |
| 1 | Named owner with time | Yes | No: each person's own | Yes |
| 2 | Know who owns the vendor | Yes | No | Yes |
| 3 | Full export, open format | Yes | No: summaries only | Yes |
| 4 | Uses your definitions | Yes, after changing its stages to match | No | No: vendor's ticket categories |
| 5 | Respects permission table | Yes | No: shares by link | Yes: drafts only |
| 6 | Logs actions and approvals | Yes | No | Yes |
| 7 | Run on your scored tasks | No | No | No |
| 8 | Open standards | Yes: API, MCP | No | Yes: API |
| 9 | Cost cap with alert | Yes | No | No: usage credits uncapped |
| 10 | Failure noticed within a week | Yes | No | Yes |
|  | **Score** | **9** | **0** | **7** |
|  | **Action** | Write scored tasks | Retire; move to one company notetaker | Load glossary, set a cap, run scored tasks |

Look closely at the notetaker. It fails 3 and 10 together, so it gets the lock-in flag as well as the lowest score. Personal AI tools can easily score this low, because nobody at the company set them up, and they can be holding client conversations, which are some of the most sensitive data you have.

## Can you use the scorecard to buy tools?

The same ten questions work well as a buying checklist, once you turn them into questions for the vendor:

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

If a vendor answers 3, 5 and 7 well, it's worth a trial. One that won't let you run your own tasks before signing is asking you to buy on the demo.

## What objections come up with the scorecard?

**"We're too small for this."** Allow about 15 minutes per tool, which is time to gather the evidence and then about five minutes to score it. For a team with 10 tools that's an afternoon, and it's worth it if it turns up even one tool holding client data that nobody could export.

**"We don't have a scored task set yet, so question 7 always fails."** That's the point. The question is telling you to write one, and it mostly costs you the time to pick 20 to 30 real tasks and agree what a good answer looks like.

**"Our main platform will score low on question 4 because it has fixed categories."** That's fine, so score it honestly and write down how its categories map to your definitions. A written mapping is a partial fix, and without one you're likely to get a wrong answer later.

**"Vendors will just say yes."** Then ask them to show you the export, the log and the cap, and to run a trial on your tasks.

## Scoring by tool type: what usually fails

| Tool type | Questions it's likely to fail | Why |
| --- | --- | --- |
| **Personal AI tools** | Almost all | No owner, no export, no logs, no permissions |
| **Notetakers** | 3, 4, 10 | Weak exports; vendor's summary format; silent sync failures |
| **CRM** | 4, 7 | Vendor default stages; never tested on your tasks |
| **Workspace assistants** | 5, 7 | Inherit loose file sharing; untested |
| **Help desk AI** | 4, 7, 9 | Vendor categories; untested on your work; uncapped credits |
| **Automation tools** | 1, 6, 10 | Flows without owners, logs or failure alerts |
| **Model providers** | 7, 9 | Untested on your work; no cap |

## Running a scoring session

For a team of 10 to 50 people, one 90-minute session covers about 12 tools at five minutes each, so allow a little longer if you have 15:

| Time | Activity |
| --- | --- |
| 0 to 10 min | Owner explains the ten questions and the "partial is no" rule |
| 10 to 70 min | Score each tool with its owner present; about five minutes per tool |
| 70 to 85 min | Sort: healthy, fix this quarter, review list, lock-in flags |
| 85 to 90 min | Assign an owner and date to every fix |

Bring evidence to score from, like the export file, the audit log screen and the billing cap setting, rather than memory. If nobody can show it, it's a no.

## Where does the scorecard fit in the company brain?

You use the scorecard for the audit and then for every purchase after it.

| Direction | Chapter | Why |
| --- | --- | --- |
| Needs | [Chapter 5: The tool inventory](https://lowob.com/research/company-brain/05-tool-inventory/) | Which tools to score |
| Needs | [Chapter 8: Ownership and exit](https://lowob.com/research/company-brain/08-ownership-and-exit/) | Ownership and export answers |
| Feeds | [Chapter 3: Keep, buy, configure or build](https://lowob.com/research/company-brain/03-keep-buy-configure-build/) | Boxes may change after scoring |
| Feeds | [Chapter 21: Scored tasks](https://lowob.com/research/company-brain/21-scored-tasks/) | Question 7 needs scored tasks |
| Feeds | [Chapter 22: Gateway and open standards](https://lowob.com/research/company-brain/22-model-gateway-and-mcp/) | Questions 8 and 9 |

## How do you know the scorecard is working?

![What good looks like for the scorecard at 30, 60 and 90 days: Day 30: Every memory tool scored with evidence; Day 60: Cheap gaps fixed: owners, caps, vendor checks; Day 90: No lock-in flags without a plan.](https://lowob.com/assets/research/company-brain/09-tool-scorecard-4.svg)

Chart: **lowob** RESEARCH.

| By day | You should see | If you don't |
| --- | --- | --- |
| 30 | Every memory tool scored with evidence | Scores from memory: rerun with evidence |
| 60 | Cheap gaps fixed: owners, caps, vendor checks | Same gaps open: assign owners and dates |
| 90 | No lock-in flags without a plan; scored tasks written so question 7 can pass | Question 7 still failing everywhere: write the task set |

## How do you score every tool in two weeks?

The scoring itself fits in one 90-minute session once the inventory's done. The two weeks also cover gathering evidence, fixing the cheap gaps and starting your scored tasks.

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
| **With the right tools** | Use the tool categories that do this job well, and score each one with the ten questions above before you commit | You know the job and want the tooling right | [Observability and evals](https://lowob.com/synapse/stack/#dir-eval), [Security and governance](https://lowob.com/synapse/stack/#dir-gov) in the **lowob** SYNAPSE directory, and the [2027 picks](https://lowob.com/research/lowob-top-picks-2027-ai-governance/) |
| **Done with you** | Run with you as part of **lowob** SYNAPSE: audit, pilot, build or run | You'd rather move faster, or nobody has the time | [Book a free one-hour consultation](https://lowob.com/contact/?offer=synapse&source=brain-ch09-ways) |

If you'd first like to work out which tools you need, the [2027 stack builder](https://lowob.com/synapse/builder/) gives you a starting stack by layer after ten questions.

## More from lowob RESEARCH

- [AI vendor security questionnaire](https://lowob.com/research/ai-vendor-security-questionnaire/)
- [SOC 2 for AI vendors](https://lowob.com/research/soc-2-for-ai-vendors/)
- [Agent governance in a mixed-vendor pilot](https://lowob.com/research/agent-governance-mixed-vendor-pilot/)

## If you already know this:

Questions 3, 5 and 7 do most of the work, since export decides whether you can leave, permissions decide whether a mistake reaches a customer, and scored tasks tell you whether the tool is any good. If you only have time for three, ask those, and ask them before you sign.

## What lowob would do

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

**How do you evaluate an AI tool?** Ask ten questions about it. Who owns it, and who owns the vendor? Can you export everything? Does it use your definitions and respect your permissions, and does it log actions and approvals? Has it been tested on your own tasks, does it accept open standards, is its cost capped, and would anyone notice if it broke?

**What should I ask an AI vendor before buying?** At a minimum, ask them to show you a full export and the audit log, ask whether any feature can act without human approval, and check that you can run your own test tasks before signing and set a hard monthly cap.

**What score is good enough?** A 9 or 10 is healthy, 6 to 8 is usable with some gaps to fix, and anything under 6 needs fixing or replacing within 90 days. A tool that can't export and could fail silently is a lock-in risk whatever it scores.

**How is this different from a security questionnaire?** A security questionnaire asks whether the vendor protects your data, while the scorecard asks whether you can own, control, test and leave the tool. You need both.

**Does this work for agents as well as tools?**
Yes. An agent that holds memory or takes actions gets a row like any tool, and questions 5, 6 and 7 matter most for it ([how to evaluate an AI agent](https://lowob.com/research/how-to-evaluate-an-ai-agent/)).

## Next move

Score your three most important tools today: usually the CRM, the notetaker and whichever assistant touches customer data. Then read [Chapter 10: the record layer](https://lowob.com/research/company-brain/10-the-record-layer/). The [directory](https://lowob.com/synapse/stack/#directory) marks **lowob's** picks. Score them yourself before you buy. If you want it done with you, [book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse&source=brain-ch09) and start with a free one-hour consultation.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

Previous: [Chapter 8: Ownership and exit](https://lowob.com/research/company-brain/08-ownership-and-exit/) · Next: [Chapter 10: The record layer](https://lowob.com/research/company-brain/10-the-record-layer/)

## Sources

- [Sayari: Gartner names AI evaluation a category (Feb 2026)](https://sayari.com/blog/gartner-ai-tprm-category/)
- [VentureBeat: enterprise agent survey (2026)](https://venturebeat.com/orchestration/wall-street-is-debating-the-ai-buildout-enterprises-just-answered-86-say-their-gpus-run-at-half-capacity-or-less)
- [Futurum: 46.9% of enterprises report AI spend over budget in 2H 2026](https://futurumgroup.com/press-release/46-9-of-enterprises-report-ai-spend-over-budget-in-2h-2026/)
- [Gartner: Over 40% of agentic AI projects will be canceled by end of 2027 (Jun 2025)](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027)

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). How to evaluate an AI tool before you buy it. **lowob**. Published December 2, 2026, updated December 23, 2026. [https://lowob.com/research/company-brain/09-tool-scorecard/](https://lowob.com/research/company-brain/09-tool-scorecard/)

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

## Changelog

- December 23, 2026: Explained how the lock-in flag here relates to the exit test in Chapter 8, and corrected the CRM and help-desk rows.
- December 23, 2026: Added who was surveyed for the AI budget and wrong-answer figures, credited Gartner's evaluation-platform forecast to a direct quote, and named the vendor deals with their dates.
- Dec 2, 2026: First published.
