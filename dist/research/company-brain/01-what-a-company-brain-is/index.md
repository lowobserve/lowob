# What is a company brain, and what isn't it?

Source: https://lowob.com/research/company-brain/01-what-a-company-brain-is/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-02
Updated: 2026-12-23

> Summary: A company brain is a governed record of what your company did and why, wired to your tools. What it is, what it isn't, and what a small team needs.

A record of what your company knows and how it decides, kept where you own it, so every AI tool works from the same facts.

*Updated December 23, 2026 · Next review: June 2027*

The destination is a company that runs its routine work on its own judgment. No company is there yet, and this series shows how to build toward it.

Read this first

Has a client ever asked why something was done a certain way, and the only person who knew had left?

**In this chapter:** what a company brain is, in plain terms, and what it isn't.

**You'll leave with:** a one-page picture of where your company's knowledge lives today.

New here? This is the place to start. A company brain is what your company knows and how it decides, written down somewhere you own, so any AI tool can read it.

The 60-second version

A company brain is a core your company owns (its record of what happened and why, its definitions and its rules for what people and agents may do) wired to the tools your team already uses. It has four layers: the record (what happened), the reasoning (why), the connections (how things relate) and the actions (what happens next). Around them sits governance: shared definitions, permissions, tests and logs. You can't buy it as a single product, and a chatbot over your files won't do the job. In 2026 many large software vendors started selling one, while published tests still find AI memory unreliable. So the version to build in 2027 is modest: one clean record, one set of definitions, one workflow that works, and a test that proves it.

**Do this first:** **Write your one-sentence version.** "Our company brain is ___, and it exists so that ___." If you can't finish the second blank with a business outcome, stop here.

Short on time? Start with [how to build a company brain in 5 steps](https://lowob.com/research/build-your-company-brain/).

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| Gartner advised data leaders to treat a "context layer" as core infrastructure for agentic AI | May 2026 | [Gartner](https://www.gartner.com/en/newsroom/press-releases/2026-05-11-gartner-says-lack-of-semantics-causes-inaccurate-artificial-intelligence-agents-and-wasted-spending) |
| 57% of enterprises traced at least one confident, wrong agent answer in six months to missing or inconsistent business context; 25% run a governed semantic layer (self-selected survey) | Jun 2026 | [VentureBeat](https://venturebeat.com/orchestration/wall-street-is-debating-the-ai-buildout-enterprises-just-answered-86-say-their-gpus-run-at-half-capacity-or-less) |
| Microsoft reported more than 30 million paid Microsoft 365 Copilot seats and nearly 40 million agents registered in Agent 365 | Jul 2026 | [UC Today](https://www.uctoday.com/unified-communications/microsoft-365-copilot-passes-30-million-paid-seats-as-cloud-and-ai-growth-power-record-quarter/) |
| The best frontier model scored roughly 60% on a long-horizon memory benchmark | Oct 2025 | [Patronus MEMTRACK](https://arxiv.org/abs/2510.01353) |
| Vendors report memory scores of 92% to 97%, while other published runs on different setups show 49% to 74% | Q3 2026 | [Mnemoverse round-up](https://mnemoverse.com/docs/library/ai-memory-solutions-2026-q3) |
| Gartner predicts over 40% of agentic AI projects will be canceled by the end of 2027 | Jun 2025 | [Gartner](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027) |
| 19.8% of US businesses used AI in some business function | May 2026 | [US Census Bureau](https://census.gov/library/stories/2026/05/ai-use-businesses.html) |

![Why the record matters more than the model: enterprises tracing a confident, wrong agent answer to missing context 57%; best model on a long-horizon memory benchmark about 60%; enterprises with a governed semantic layer 25%.](https://lowob.com/assets/research/company-brain/01-what-a-company-brain-is-1.svg)

*Chart: **lowob** RESEARCH. Source: VentureBeat 2026; Patronus MEMTRACK, Oct 2025.*

## The partner who left

Picture an illustrative case: Halden & Ross, a 22-person brand and digital agency. In August, Mara, one of its three partners, left to start her own studio. She left on good terms, with a proper handover: a document listing her eleven accounts, their contacts, their renewal dates and the state of each project.

By October the agency had found out what the handover didn't hold. A client asked why its retainer had been cut by 15% the spring before, and whether the same deal was on offer again. Another wanted to know why the agency had turned down a project two years earlier that it was now pitching for. A third had been promised, on a call, that its account would never be handled by a junior team. None of that was in the CRM, the contract folder or the handover document. Some of it was in a notetaker transcript, if you knew which of 300 calls to search. Most of it had been in Mara's head.

The agency's tools all remembered what happened: the price change, the declined project, the call. None of them remembered why. And every one of those tools had told the founder, Jonah, at its last renewal, that it could be the company's brain.

That's the gap this chapter is about. A company brain isn't the place where everything is stored, and most companies already have too many of those anyway. It's the part that knows what the stored things mean and why decisions were made, held somewhere the company owns, so the next person (or the next agent) can act on it.

## What is a company brain, in one sentence?

A company brain is a shared, governed memory under all of a company's tools and agents: it holds what happened, why it happened, how things relate and what should happen next, and it carries the definitions, permissions and tests that make that memory safe to act on.

Each word in that sentence is there for a reason.

- **Shared** means one memory for everyone. Your CRM, your notetaker, your inbox and your AI assistant each hold a slice today. A brain is what you get when those slices agree with each other.
- **Governed** means someone decided what goes in, who can see it, what agents may do with it, and how you'd know if it went wrong.
- **Memory** means records that persist and can be checked. A model's guess about your business isn't memory. A dated note of a decision, with its evidence, is.
- **Under** means it sits below the tools, outside any one of them. You should be able to replace the CRM or the model and keep the memory.
- **Definitions, permissions and tests** are the parts nobody sells you, and they're the parts that decide whether the rest works.

The other names you'll hear, "enterprise brain," "context layer," "second brain for teams," "company knowledge graph," describe the same idea from different angles. [Enterprise brain vs knowledge base](https://lowob.com/research/enterprise-brain-vs-knowledge-base/) covers the vocabulary. This series uses "company brain" because most of its readers are companies of 5 to 50 people.

## Why is everyone selling one now?

Everyone's selling one now because of three things that happened in 2025 and 2026.

**Agents arrived, and they need context.** An AI model on its own knows a lot about the world and nothing about your customers. The moment you ask an agent to draft a follow-up, prepare a brief or rank your pipeline, it needs your records, your terms and your rules. Gartner said it plainly in May 2026: without shared meaning, agents give inaccurate answers and waste spending, so data leaders should treat a context layer as core infrastructure. And whoever holds that context gets to sell the agents that use it.

**The platforms raced to be the ground truth.** Workspace suites, CRMs, service-management platforms and data clouds announced versions of the same claim in 2026, which **lowob** would sum up in three parts: our data is your ground truth, our platform registers and governs your agents, and our system is open so other vendors' agents must come through us. By July 2026 Microsoft reported more than 30 million paid Copilot seats and nearly 40 million agents registered in its Agent 365 control plane, two months after launch. Constellation Research [left it open whether SAP customers will want to stay tied to one core platform](https://www.constellationr.com/insights/news/sap-sapphire-2026-sap-makes-its-case-it-should-your-autonomous-enterprise-platform).

**The assistants got bought.** ServiceNow completed its purchase of Moveworks, announced at $2.85 billion, in [December 2025](https://newsroom.servicenow.com/press-releases/details/2025/ServiceNow-completes-acquisition-of-Moveworks/default.aspx), Workday completed its purchase of Sana in [November 2025](https://newsroom.workday.com/2025-11-04-Workday-Completes-Acquisition-of-Sana), and AWS [closed its own assistant to new customers](https://docs.aws.amazon.com/amazonq/latest/qbusiness-ug/qbusiness-availability-change.html) in favor of a newer product. As the independent options get absorbed, the question of "which brain" turns into "whose brain."

For a small team, that means a lot of the tools you already pay for will tell you they're your company brain. At most one of them can be, and the honest answer is often "none of them, on its own."

## What isn't a company brain?

![A table of six things people buy as a company brain, showing which know what happened, why, and the rules for agents. Only a company brain has all three.](https://lowob.com/assets/research/company-brain/01-what-a-company-brain-is-2.svg)

*Chart: **lowob** RESEARCH.*

Most disappointment comes from buying one of these and expecting the whole thing.

| It is not | Why people confuse it | What's missing |
| --- | --- | --- |
| **A chatbot over your files** | It answers questions about your documents | It has no idea which document is current, why a decision was made, or what anyone may do next |
| **A wiki or knowledge base** | It holds "what we know" | It's written once and goes stale; it holds policies, with no record of how they were applied |
| **Your CRM** | It holds customers, deals and history | It holds the record, rarely the reasoning, and its definitions are the vendor's defaults |
| **A vector database** | It's where "AI memory" is stored | It's a storage engine. It has no definitions, permissions or tests |
| **An agent platform** | It runs agents with access to your tools | It's the actions layer. It needs a record to act on and rules to act within |
| **A mind** | Vendors describe it as one | Published tests say memory is still weak in current AI, and nobody should assume its judgment is better |

That last row matters most, because AI memory is still unreliable. The best frontier model scored about 60% on a long-horizon memory benchmark in late 2025. Vendors publish memory scores of 92% to 97%, while other published runs of some of the same systems came in between 49% and 74% ([Mnemoverse](https://mnemoverse.com/docs/library/ai-memory-solutions-2026-q3)). Those runs used different models and judges and one came from a rival vendor, so it isn't a like-for-like retest. Memory that can score this low needs a record you can check before you hand it decisions.

What's valuable is the record you keep and the rules you write, while the model is the part you rent. [Chapter 13](https://lowob.com/research/company-brain/13-capturing-reasoning/) shows how to capture the reasoning, which is the part most records leave out.

## What does a company brain actually contain?

It contains four layers and a wrapper. [Chapter 2](https://lowob.com/research/company-brain/02-the-four-layers/) covers each one in depth, so here's the map.

| Layer | The question it answers | Example contents | Where it usually lives today |
| --- | --- | --- | --- |
| **Record** | What happened? | Emails, meeting notes, deals, invoices, support tickets, proposals | Inbox, notetaker, CRM, drive |
| **Reasoning** | Why did it happen? | Why we priced this deal at that number; why we declined that client; why we changed the offer | People's heads |
| **Connections** | How does it relate? | Who knows whom; which person is at which company on which deal; which past project is closest to this one | Scattered across LinkedIn, the CRM and memory |
| **Actions** | What happens next? | Follow-ups due, drafts ready for review, risk flags, renewals coming up | Calendars, to-do apps, someone's memory |
| **Governance** (the wrapper) | Can we trust it? | Definitions, permissions, scored tasks, logs, owners, cost caps | Mostly nowhere |

Two things tend to show up when you fill this table in.

First, **the reasoning row is usually the emptiest.** Companies tend to record what they did and rarely why. For a services business the "why" is the product itself: the judgment behind a recommendation. When the person who knew why leaves, the reason leaves with them. [Chapter 13](https://lowob.com/research/company-brain/13-capturing-reasoning/) shows a ten-minute ritual that helps with this.

Second, **the governance row is where a small team can move faster than a large one.** Only about a quarter of enterprises in VentureBeat's 2026 survey ran a governed semantic layer, and 57% had traced a confident, wrong agent answer to missing or inconsistent business context. A 20-person company can do its own version with one written glossary, one permission table and 20 scored test tasks, and that work takes time but no license.

## Is a company brain one product or many?

It's many products wired together, with a thin layer that's yours.

For a typical team of 10 to 50 people, the working version looks like this:

- The **workspace** you already run (email, calendar, documents) holds most of the record.
- The **CRM** holds people, companies and deals, after a cleanup.
- A **meeting notetaker** captures calls and sends notes to the CRM.
- A **managed memory store**, often a database your dashboard or platform already provides, holds the things no other tool has a place for: decisions, scores, definitions.
- One or two **agents**, often scheduled assistant tasks at first, read the record and draft actions.
- A **thin layer you build** holds your definitions, your ranking rules, your prompts and your scored tasks, as plain files you can take anywhere.

[Chapter 3](https://lowob.com/research/company-brain/03-keep-buy-configure-build/) sorts every component into keep, buy, configure or build. The short answer is that you build very little, but what you do build is what lets you survive switching vendors.

## What does a company brain do on a normal Tuesday?

![A five-step weekly loop: 7:00 sweep, 8:30 top three, 8:45 draft and send, after-call notes and reasoning, Friday 15-minute triage.](https://lowob.com/assets/research/company-brain/01-what-a-company-brain-is-3.svg)

*Chart: **lowob** RESEARCH.*

Abstract definitions don't help much, so here's what a working one does. **lowob** built it for a four-partner consultancy in 2026, and the details are changed to keep the client anonymous.

**7:00.** A scheduled sweep has already read the week's news, filings and hires at the firm's 200 target organizations. Each signal is scored on fit (how close the organization is to the firm's ideal client) and heat (how directly someone there has said they face the problem the firm solves). Signals without a source link were discarded.

**8:30.** Each partner opens the same private dashboard and sees their own top three: a new chief people officer at a target university who spoke publicly about the exact problem; a past client's CFO who moved to a new company; a conference panel next month where two warm contacts are speaking.

**8:45.** For each, the agent has drafted a short note in that partner's voice, opening on what the contact said or did, and attached the two most similar past projects. The partner edits one line and sends it from their own inbox. Nothing goes out automatically.

**After a client call.** The notetaker's summary lands in the CRM against the right contact. The agent proposes a follow-up and flags that the client mentioned a budget freeze. The partner records, in two sentences, why they're going to propose a smaller first phase. Those two sentences are the reasoning layer.

**Friday, 15 minutes.** The partners triage what didn't get acted on, mark which drafts needed heavy editing, and the owner notes anything that broke.

None of that needs a mind, only a clean record, written rules and one person who owns it. It's also where autonomy starts, since every draft the partners send unchanged, and every one they rewrite, is a data point on whether that workflow is ready to do more on its own ([Chapter 21](https://lowob.com/research/company-brain/21-scored-tasks/)).

## Who needs a company brain, and who doesn't yet?

You probably need one if three or more of these are true:

- Important context lives in one or two people's heads, and you'd be in trouble if they left for a month.
- You pay for two or more AI assistants and can't say which one the team actually uses.
- Call notes rarely make it to the CRM, so follow-ups depend on memory.
- Three people would give three different answers to "how much new business did we win last quarter?"
- You've tried an agent and it gave a confident answer that was wrong.
- A customer or partner has asked how you use AI with their data, and you didn't have a written answer.

You probably don't need one yet if you're under five people with one tool and one customer list, or if you haven't found a repeatable way to win customers. A brain makes a working process faster and more consistent, but it won't find the process for you. Start with the commercial question (the [**lowob** READ](https://lowob.com/the-read/) is built for that) and come back.

The data says most companies are early, and the US Census Bureau found 19.8% of US businesses used AI in some business function in May 2026. Most small teams aren't behind. They're at the start, which is the cheapest time to set up the record properly.

## What does it cost, roughly?

About $23,400 in year one for a 15-person team, on the illustrative estimate in [Chapter 25](https://lowob.com/research/company-brain/25-cost-and-90-day-plan/), or about $15,200 if you already pay for the AI seats, notetaker and automation tool. Most of that is people's time and very little is AI usage. The costs that matter:

| Cost | What it covers | Typical for 10 to 50 people |
| --- | --- | --- |
| **Licenses you already pay** | Workspace, CRM, notetaker | Usually no change; often a saving after the audit cuts overlap |
| **Model usage** | The AI calls agents make | Small at first; set a monthly cap with an 80% alert |
| **Owner time** | A named person with protected hours each week | About six hours a week during the 90-day build, then about two to run it. People forget this cost, and it decides success |
| **Setup** | Audit, definitions, one workflow, tests | One to three weeks for the audit, then two to four for a first workflow. With help, a **lowob** SYNAPSE audit runs from $1,000 |

[Chapter 25](https://lowob.com/research/company-brain/25-cost-and-90-day-plan/) shows the arithmetic and covers how your own pricing should change once the system saves hours.

## Five myths about company brains

| Myth | What's actually true |
| --- | --- |
| **"The model will learn our business."** | Models learn from what you give them each time. If your definitions, reasoning and records aren't written down, there's nothing to learn from, and published tests of AI memory come in anywhere from 49% to 97% depending on who runs them and how. |
| **"We need to buy a platform first."** | Most teams start on tools they already pay for and build a thin layer of their own ([Chapter 3](https://lowob.com/research/company-brain/03-keep-buy-configure-build/)). A platform comes later, if a written trigger fires ([Chapter 4](https://lowob.com/research/company-brain/04-stage-1-to-stage-2/)). |
| **"It replaces the CRM."** | The CRM stays the system of record for people, organizations and deals. The brain connects it to everything else ([Chapter 10](https://lowob.com/research/company-brain/10-the-record-layer/)). |
| **"More data makes it smarter."** | More messy data makes it confidently wrong faster. Clean, defined, dated data makes it useful ([Chapters 11](https://lowob.com/research/company-brain/11-shared-definitions/) and [12](https://lowob.com/research/company-brain/12-clean-data/)). |
| **"Once it's built, it runs itself."** | Models are retired, integrations break and habits fade. A named owner and a weekly 15 minutes decide whether it survives its first year ([Chapter 24](https://lowob.com/research/company-brain/24-running-it/)). |

## Questions to ask any vendor selling you a "brain"

A lot of platforms will tell you they're your company brain. These questions are how you tell a useful product from a launch slide:

1. **Where does our reasoning live?** If the answer is "in the documents," the product holds the record and the why is missing.
2. **Can we export everything, including history, in plain formats?** Ask to see it, not read about it ([Chapter 8](https://lowob.com/research/company-brain/08-ownership-and-exit/)).
3. **Will it use our definitions, or yours?** Ask how you load a glossary and whether its AI features obey it.
4. **What can its agents do without a person approving?** Ask for the list, and whether you can switch each item off ([Chapter 15](https://lowob.com/research/company-brain/15-the-actions-layer/)).
5. **Can we run our own test tasks in a trial?** A vendor that won't let you test on your work is asking you to buy the demo ([Chapter 21](https://lowob.com/research/company-brain/21-scored-tasks/)).
6. **Who owns your company, and has that changed recently?** ServiceNow bought Moveworks and Workday bought Sana, so ask what a sale would do to your contract.
7. **What happens to our data if we leave?** Get export and deletion terms in writing.

The full version is the ten-question scorecard in [Chapter 9](https://lowob.com/research/company-brain/09-tool-scorecard/).

## What does good look like at 30, 60 and 90 days?

![What good looks like for a company brain at 30, 60 and 90 days: Day 30: A one-page brain map with every layer filled in, and a named owner; Day 60: The audit tables done and one module chosen; Day 90: One module running, measured against a baseline.](https://lowob.com/assets/research/company-brain/01-what-a-company-brain-is-4.svg)

*Chart: **lowob** RESEARCH.*

| By day | You should see | If you don't |
| --- | --- | --- |
| 30 | A one-page brain map with every layer filled in, and a named owner | Nobody can give it time: fix that before anything else |
| 60 | The audit tables done and one module chosen | The audit is stalling: shrink scope to one workflow |
| 90 | One module running, measured against a baseline | Revisit the first workflow choice ([Chapter 25](https://lowob.com/research/company-brain/25-cost-and-90-day-plan/)) |

Treat that table as the slowest pace worth accepting. The week-by-week plan in [Chapter 25](https://lowob.com/research/company-brain/25-cost-and-90-day-plan/) runs about a month ahead of it, with the audit done by day 30 and the first module live by day 60, so work to that one if your owner has about six hours a week.

## What are the three ways to start?

| Approach | What you do | Best when | Start here |
| --- | --- | --- | --- |
| **On your own** | Follow this chapter's steps and fill in the matching table in the free workbook | You have an owner with a few hours a week and a team of under 20 | [The 2027 Stack Audit workbook](https://lowob.com/downloads/lowob-2027-stack-audit.pdf) |
| **With the right tools** | Use the tool categories that do this job well, and score each tool before you commit ([Chapter 9](https://lowob.com/research/company-brain/09-tool-scorecard/)) | You know the job and want the tooling right | [Enterprise search](https://lowob.com/synapse/stack/#dir-ebrain), [Agent memory](https://lowob.com/synapse/stack/#dir-mem), [CRM](https://lowob.com/synapse/stack/#dir-crm) in the **lowob** SYNAPSE directory, and the [2027 picks](https://lowob.com/research/lowob-top-picks-2027-data-and-memory/) |
| **Done with you** | Run with you as part of **lowob** SYNAPSE: audit, pilot, build or run | You'd rather move faster, or nobody has the time | [Book a free one-hour consultation](https://lowob.com/contact/?offer=synapse&source=brain-ch01-ways) |

Not sure which tools you need at all? The [2027 stack builder](https://lowob.com/synapse/builder/) asks ten questions and gives you a starting stack by layer.

## More from lowob RESEARCH

- [Enterprise brain vs knowledge base](https://lowob.com/research/enterprise-brain-vs-knowledge-base/)
- [How to build a company knowledge base for AI](https://lowob.com/research/how-to-build-a-company-knowledge-base-for-ai/)
- [Prompt engineering vs context engineering](https://lowob.com/research/prompt-engineering-vs-context-engineering/)
- [What is a context graph?](https://lowob.com/research/what-is-a-context-graph/)

## How close is the autonomous company?

It's closer than skeptics think and further off than the marketing says, and it helps to split it into three:

- **Drafting like the company:** briefs, follow-ups and proposals in your voice, from your own record. This is mostly here, once the record and the glossary are clean.
- **Running routine workflows:** meeting notes to CRM, triage, renewal flags, follow-up timing. These repeat, so you can let the brain propose, record what people actually chose, and measure how often it matches. You can earn this now, one workflow at a time.
- **Making judgment calls:** pricing, which clients to take, hiring, strategy. This isn't close. The reasons mostly aren't written down, the business changes, and you'd have no way to trust it without years of testing. The best model in one 2025 test of long-term memory scored only about 60%.

The series is built around the middle level: a company brain that earns more autonomy as it proves it matches how your company works, with a person still holding every gate in [Chapter 20](https://lowob.com/research/company-brain/20-human-gates/).

## What the research says, in plain English

People have studied how companies remember things for more than thirty years. Five ideas from that work matter for you.

**1. Files hold only part of what your company knows.** A 1991 paper on organizational memory describes it as spread across people, culture and the way work is set up, as well as records. A search tool can only find the files. [1]

*What it means for you:* when someone leaves, don't just ask where they kept things. Ask what they know.

**2. Teams run on knowing who to ask.** A good team doesn't need everyone to know everything. It needs everyone to know who knows what. When someone leaves, you lose what they knew and the signpost that pointed to them. [2, 3]

*What it means for you:* write down who owns each client, tool and decision. Chapter 14 shows how.

**3. People know more than they can explain.** The philosopher Michael Polanyi put it simply: we know more than we can tell. You'll never write down everything your best people know, but you can write down why they made the big calls. [4, 5]

What it means for you: start a short decision log, at about ten minutes a decision. [Chapter 13](https://lowob.com/research/company-brain/13-capturing-reasoning/) has the template.

**4. AI helps newer staff most, and slips quietly on work it isn't good at.** In a study of more than 5,000 support agents, an AI assistant helped the newest agents most, and the authors saw signs that it was spreading what the best agents already did. In another study, consultants using AI got more done, faster and better, on tasks that suited it. On a task that didn't, they were more likely to get it wrong than people working without it. [6, 7]

*What it means for you:* test AI on your own tasks before you trust it with them. Chapter 21 shows how.

**5. Giving AI more to read isn't the same as giving it a memory.** AI models tend to miss details buried in the middle of long documents. And people, experts included, tend to trust automated tools more than they should. [8, 9]

*What it means for you:* keep a short, dated record for the AI to read, and keep a person approving anything that matters.

**What isn't known yet.** Almost all of this research looked at big organizations or lab tasks. Very little of it studies firms of 5 to 50 people. Where the advice in this series goes beyond the studies, treat it as **lowob**'s view and test it on your own work.

## If you already know this:

The question worth asking for 2027 is "which parts of our memory are ours, and can we prove the system works?" rather than "which platform is our brain?" Own the core, meaning definitions, ranking rules, reasoning, permissions, prompts and scored tasks, and keep it outside any one vendor as files you can export. Rent the rest: pick the platform where most of your records already live, configure it to read your core, and govern it with your permission table. Then you can change your mind later without starting again, and each workflow can earn autonomy on evidence.

## What lowob would do

1. **Write your one-sentence version** from the top of this chapter. It should name a business outcome.
2. **List the four layers and where each lives today.** This takes ten minutes on a whiteboard, and you can expect the reasoning row to say "people's heads."
3. **Ask the three-people question.** Ask three colleagues how much new business you won last quarter. Different answers mean your definitions disagree ([Chapter 11](https://lowob.com/research/company-brain/11-shared-definitions/)).
4. **Pick the one person who would own it.** They'll need about six hours a week while you build and two after that, so if nobody has the time, fix that before buying anything.
5. **Run the inventory** in [Chapter 5](https://lowob.com/research/company-brain/05-tool-inventory/) before talking to any vendor.

## Worksheet: the one-page brain map

Copy this table and fill it in for your company. It's the first page of the [free workbook](https://lowob.com/downloads/lowob-2027-stack-audit.pdf).

| Layer | Where it lives today | Who owns it | What's missing | Risk if the owner left |
| --- | --- | --- | --- | --- |
| Record |  |  |  |  |
| Reasoning |  |  |  |  |
| Connections |  |  |  |  |
| Actions |  |  |  |  |
| Governance |  |  |  |  |

## Common questions

**What is a company brain?**
A shared, governed memory under a company's tools and agents. It holds what happened, why, how things relate and what comes next, plus the definitions, permissions and tests that make it safe to act on.

**Is a company brain the same as an enterprise brain?**
Yes, the idea is the same. "Enterprise brain" is the term large vendors use; "company brain" fits teams of 5 to 50 people better.

**Is a company brain the same as a knowledge base?**
No. A knowledge base holds written policies and guides. A company brain also holds the live record, the reasoning behind decisions, the relationships, and the rules for what agents may do.

**Can I just buy one?** You can buy most of the parts, and you'll probably configure tools you already own. You can't buy your definitions, your judgment rules or your tests. You write those yourself, and they decide whether the rest works.

**Does a company brain replace people?**
No. In the recommended version, agents search, brief and draft. People decide, send and set prices. Every approval is logged.

**How long does it take to build?**
An audit takes one to three weeks. A first workflow takes two to four weeks after that. A first module, start to finish, takes about 90 days part time, and running it never stops.

**Is AI memory reliable enough to trust?** Not on its own. The best model scored about 60% on one long-horizon memory benchmark, and published scores for memory products vary widely with the setup, which is why the record, the definitions and the tests matter more than the model.

## Next move

Fill in the one-page brain map above. Then read [Chapter 2: the four layers](https://lowob.com/research/company-brain/02-the-four-layers/). If you want help, [book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse&source=brain-ch01). It starts with a free one-hour consultation. Or try the free [2027 stack builder](https://lowob.com/synapse/builder/).

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

*Previous: [Build Your Company Brain in 2027](https://lowob.com/research/company-brain/) · Next: [Chapter 2: The four layers](https://lowob.com/research/company-brain/02-the-four-layers/)*

## References

1. Walsh, J. P., & Ungson, G. R. (1991). Organizational memory. *Academy of Management Review, 16*(1), 57-91.
2. Wegner, D. M. (1987). Transactive memory: A contemporary analysis of the group mind. In B. Mullen & G. R. Goethals (Eds.), *Theories of group behavior* (pp. 185-208). Springer.
3. Liang, D. W., Moreland, R., & Argote, L. (1995). Group versus individual training and group performance: The mediating role of transactive memory. *Personality and Social Psychology Bulletin, 21*(4), 384-393.
4. Polanyi, M. (1966). *The tacit dimension*. Doubleday.
5. Nonaka, I. (1994). A dynamic theory of organizational knowledge creation. *Organization Science, 5*(1), 14-37.
6. Brynjolfsson, E., Li, D., & Raymond, L. (2025). Generative AI at work. *The Quarterly Journal of Economics, 140*(2), 889-942. [https://doi.org/10.1093/qje/qjae044](https://doi.org/10.1093/qje/qjae044)
7. Dell'Acqua, F., McFowland III, E., Mollick, E., Lifshitz-Assaf, H., Kellogg, K. C., Rajendran, S., Krayer, L., Candelon, F., & Lakhani, K. R. (2026). Navigating the jagged technological frontier. *Organization Science, 37*(2), 403-423. [https://doi.org/10.1287/orsc.2025.21838](https://doi.org/10.1287/orsc.2025.21838)
8. Liu, N. F., Lin, K., Hewitt, J., Paranjape, A., Bevilacqua, M., Petroni, F., & Liang, P. (2024). Lost in the middle: How language models use long contexts. *Transactions of the Association for Computational Linguistics, 12*, 157-173. [https://doi.org/10.1162/tacl_a_00638](https://doi.org/10.1162/tacl_a_00638)
9. Parasuraman, R., & Manzey, D. H. (2010). Complacency and bias in human use of automation. *Human Factors, 52*(3), 381-410. [https://doi.org/10.1177/0018720810376055](https://doi.org/10.1177/0018720810376055)

## Sources

- [Gartner: Lack of semantics causes inaccurate AI agents (May 2026)](https://www.gartner.com/en/newsroom/press-releases/2026-05-11-gartner-says-lack-of-semantics-causes-inaccurate-artificial-intelligence-agents-and-wasted-spending)
- [Gartner: Over 40% of agentic AI projects will be canceled by end of 2027 (Jun 2025)](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027)
- [VentureBeat: enterprise agent survey (2026)](https://venturebeat.com/orchestration/wall-street-is-debating-the-ai-buildout-enterprises-just-answered-86-say-their-gpus-run-at-half-capacity-or-less)
- [UC Today: Microsoft 365 Copilot passes 30 million paid seats (Jul 2026)](https://www.uctoday.com/unified-communications/microsoft-365-copilot-passes-30-million-paid-seats-as-cloud-and-ai-growth-power-record-quarter/)
- [Patronus AI: MEMTRACK long-horizon memory benchmark (Oct 2025)](https://arxiv.org/abs/2510.01353)
- [Mnemoverse: AI memory solutions round-up, Q3 2026](https://mnemoverse.com/docs/library/ai-memory-solutions-2026-q3)
- [Constellation Research: SAP Sapphire 2026 (May 2026)](https://www.constellationr.com/insights/news/sap-sapphire-2026-sap-makes-its-case-it-should-your-autonomous-enterprise-platform)
- [Salesforce Ben: ServiceNow's $2.85 billion Moveworks deal (Mar 2025)](https://www.salesforceben.com/servicenow-complete-record-breaking-deal-to-buy-ai-platform-moveworks-for-2-85b/)
- [AWS: Amazon Q Business availability change](https://docs.aws.amazon.com/amazonq/latest/qbusiness-ug/qbusiness-availability-change.html)
- [US Census Bureau: AI use by businesses (May 2026)](https://census.gov/library/stories/2026/05/ai-use-businesses.html)

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). What a company brain is, and what it isn't. **lowob**. Published December 2, 2026, updated December 23, 2026. [https://lowob.com/research/company-brain/01-what-a-company-brain-is/](https://lowob.com/research/company-brain/01-what-a-company-brain-is/)

BibTeX

```
@online{lowob202601whatacompanybrainis,
  author  = {{lowob SYNAPSE}},
  title   = {What a company brain is, and what it isn't},
  organization = {lowob},
  date    = {2026-12-02},
  urldate = {2026-12-02},
  url     = {https://lowob.com/research/company-brain/01-what-a-company-brain-is/}
}
```

Using a chart? Each chart has its own link (for example [https://lowob.com/research/company-brain/01-what-a-company-brain-is/#figure-1](https://lowob.com/research/company-brain/01-what-a-company-brain-is/#figure-1)). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added the year-one cost estimate from Chapter 25, and corrected the owner's time to about six hours a week during the build and two after it.
- December 23, 2026: Corrected the comparison of AI memory scores, updated the Moveworks and Sana deals to completed, and noted that the enterprise survey is self-selected.
- **Dec 4, 2026:** Reframed for Build Your Company Brain in 2027: opening story, destination line, how close autonomy is, and the own-the-core summary.
- **Dec 2, 2026:** First published as Chapter 1 of The Company Brain.
