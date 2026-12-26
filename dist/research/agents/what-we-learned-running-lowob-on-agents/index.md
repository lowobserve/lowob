# What we learned running lowob on agents

Source: https://lowob.com/research/agents/what-we-learned-running-lowob-on-agents/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: A real case study: parallel research briefs, a two-reads price rule, scheduled rechecks, change packs with undo copies and a person approving every upload.

**lowob's research runs on agents with one rule: nothing goes live until a person approves it, and no price is published until two independent reads agree or a third read settles the difference. In its own files, 178 tools were read twice, a recheck of 321 records found 90 changes, and one change pack held 340 files with undo copies. By a rough estimate, agents now do work that would take about 45 hours a week by hand, and a person spends about 6 hours reviewing it.**

**IN SHORT:** Agents draft, read and check, and people approve every upload. Unless a line says otherwise, the numbers come from **lowob**'s own work files, read on December 20, 2026. The time saving is an estimate that nobody has timed.

## Key facts

| Fact | Detail |
| --- | --- |
| Researched briefs | 50. When an agent couldn't read a source, the fact was marked "unconfirmed" instead of guessed |
| Page-read limit | About 800 web page reads an hour, shared by all agents. On a failure, wait 5 minutes and retry. Give up only after three failures that aren't the limit |
| Price rule | A price is published only when two independent reads agree, or when a third read settles a disagreement, and only the vendor's own page counts |
| Tools read twice | 178, each by two separate reads. 79 went to a third read, either because the two reads disagreed or because one couldn't reach the price |
| Third-read decisions | 79 in total: 13 took read A, 30 took read B, 3 were new numbers, 33 stayed unresolved |
| Rechecks | 321 records in 5 tiers. Results: 206 unchanged, 90 changed, 16 passed, 9 not reached |
| Change pack | 340 files: 309 replace a live file and each has an undo copy, 31 are new. Tools went from 978 to 992 |
| Changes in the pack | 1,194 listed, 886 of them fact changes |
| Claude | $20 a month, or $17 on annual billing ($200); Claude Code $20 a month ($17 annual); the Claude Agent SDK is $0, with usage at API token rates ([groundcontrol](https://lowob.com/research/ground-control/tools/)) |
| Time saved | An estimate, not a measurement. The working is in the table below |

## Want this? Copy this skill

This is how **lowob** uses agents on its own work: to research briefs, check prices twice, recheck data on a schedule and build change packs, with a person approving at the end. The skill below (a saved set of instructions an AI tool can reuse) is the one used for prices. It compares two independent reads of a vendor's price and asks for a third read only when they disagree.

![From a price to a published price. Steps: A tool to price; Read A and Read B, independently; Compare plan, number, unit, billing; Third read only if they differ; Person approves before upload; Price goes live.](https://lowob.com/assets/agents/what-we-learned-running-lowob-on-agents-1.svg)

The agent flow.

Text version of this visual

1. Input: A tool to price
2. Agent: Read A and Read B, independently
3. Person reviews: Compare plan, number, unit, billing
4. Agent step: Third read only if they differ
5. Person approves: Person approves before upload
6. Publish: Price goes live

````
---
name: two-reads-price-check
description: Compares two independent readings of a vendor's price and decides whether the price can be published. Publishes only when both reads agree on the plan, the number, the unit and the billing; otherwise sends it to a third read and says exactly what differed. Use when checking tool prices, plan limits or any fact that two people or agents read separately from the vendor's own page.
---

# Two reads, one price

## Input
For one tool: Read A and Read B. Each has: plan name, price, currency, unit (month, user a month, usage), billing (monthly or yearly), free tier, a short phrase of evidence (under 15 words), and the page URL. A read can also be "not published" or "not reached".

## Steps
1. If either read is "not reached", result is **not confirmed** (do not publish a price).
2. If both say "not published", result is **agreed: not published**.
3. Compare plan name, price, currency, unit and billing, one at a time. Treat "$10 billed yearly" and "$20 billed monthly" as different facts, not a disagreement, if both reads show both. Treat a different plan, number, unit or billing as a **difference**.
4. If there is no difference, result is **agreed**. Publish the monthly-billing price and say the yearly price in the text.
5. If there is a difference, result is **send to a third read**. Write the one question the third reader must answer, for example "Which plan is the lowest paid plan, and is $12 monthly or yearly billing?"
6. The third read decides; it is a tiebreak, not a vote. Keep both original reads in the record.

## Output
```
Tool: ...
Result: agreed | agreed: not published | not confirmed | send to a third read
Differences: field by field, A vs B
Third-read question: ...
Publish text: one plain line, or "do not publish"
```

## Rules
- Only the vendor's own page counts. Never use a review site.
- Never guess, round or average two numbers.
- A person reads the "publish text" before it goes live.
````

## Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `two-reads-price-check`, ZIP the folder, and upload it under Plugins (Add, then "Upload plugin"), or at Customize > Skills > + > Create skill > "Upload a skill" if your sidebar still shows Customize. Custom skills need code execution turned on ([Claude Help Center](https://support.claude.com/en/articles/12512180)).
- **Claude Code:** save it to `.claude/skills/two-reads-price-check/SKILL.md` in a project, or `~/.claude/skills/two-reads-price-check/SKILL.md` for every project. Then type `/two-reads-price-check` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI Academy](https://openai.com/academy/skills)). Which ChatGPT plans include skills is not confirmed as of December 20, 2026.

Then send this first message:

```
Tool: Grammarly.
Read A: plan Pro, $12, USD, per month, billing not stated, evidence "Pro $12 USD / month", https://www.grammarly.com/plans
Read B: plan Pro, $30, USD, per user a month, billed monthly (and $12 billed annually), evidence "/ member / month, billed annually", https://grammarly.com
Tool: LlamaParse.
Read A: plan Pay-as-you-go, $0 base, per month, 10,000 free credits a month then $1.25 per 1,000, evidence "Then $1.25 per 1,000 purchased or auto-reloaded credits"
Read B: plan Pay-as-you-go, $1.25, per 1,000 credits, evidence "$1.25 per 1,000 purchased or auto-reloaded credits"
```

## What you should see

Tested by **lowob** on December 20, 2026, using the skill text above and these two real price disagreements from its own work, trimmed. The skill compares only. The third read was a separate look at the vendor's page.

```
Tool: Grammarly
Result: send to a third read
Differences:
- price: A $12 vs B $30
- unit: A month vs B user a month
- billing: A not stated vs B monthly (B also shows $12 billed yearly)
Third-read question: On Grammarly's own plans page, what does Pro cost per member per month, and is $12 monthly or yearly billing?
Publish text: do not publish
```

```
Tool: LlamaParse
Result: send to a third read
Differences:
- price: A $0 vs B $1.25
- unit: A month vs B per 1,000 credits
Third-read question: Is $0 the plan price or the free allowance, and what is the first paid price and its unit?
Publish text: do not publish
```

In **lowob**'s real work the third reads settled both. Grammarly Pro has two true prices. It costs $30 per member a month billed monthly, or $144 a year, which works out to $12 a month ([Grammarly support](https://support.grammarly.com/hc/en-us/articles/115000090011)). Read A saw the $12 and missed that it needs a year paid up front. Read B had it right. LlamaParse's $0 was the free allowance, so the first paid price is $1.25 per 1,000 credits. Vendors change prices, so check the vendor's page before you rely on either number.

What this shows is that a price with no billing period isn't finished. If you publish $12 and leave off "billed yearly", a reader who pays monthly gets a bill two and a half times as big.

![One incomplete price caught before it went live. Before: one read gave Grammarly Pro at $12 a month with no billing period. After: two reads disagreed ($12 vs $30), so it was held until checked: $30 billed monthly, or $12 a month billed yearly.](https://lowob.com/assets/agents/what-we-learned-running-lowob-on-agents-3.svg)

The real test run.

Text version of this visual

- Before (one read): Grammarly Pro $12 a month, with no billing period.
- After (two reads, then a third): the reads disagreed ($12 vs $30), so it was held until checked: $30 billed monthly, or $12 a month billed yearly.

![This agent's five parts. The five parts of an agent and which ones are used here.](https://lowob.com/assets/agents/what-we-learned-running-lowob-on-agents-2.svg)

Which parts of the frame this piece uses.

Text version of this visual

1. Model, used. Mixed models by job
2. Instructions, used. Two reads must agree
3. Skills, used. two-reads-price-check (new)
4. Tools, used. Read pages; write files
5. Memory, used. Work files

## Make it yours

- Add "free tier" and "sold how" to the compared fields.
- Add a rule for usage-based prices: compare the unit first.
- Keep both original reads in the record, always.
- Decide who your third reader is (a second agent or a person) and what it may use.

## When it goes wrong

| What you see | What to do |
| --- | --- |
| Both reads copy the same wrong page. | Require different pages or a different reader, and a short quote of evidence. |
| A vendor changes the price after your reads. | Run a scheduled recheck (see below). |
| The skill treats "not reached" as "no price". | It shouldn't: it marks that case "not confirmed", not "not published". |
| You are tempted to average two numbers. | Never. The skill forbids it. |

## How do we use agents, in one paragraph?

Agents draft, read pages, compare and write files, but they never upload, publish or purge the site's cache. A **lowob** specialist reads every change pack and then uploads it. For the standard this case study tries to meet, which is real numbers and what went wrong, see [what makes a case study believable](https://lowob.com/research/what-makes-a-case-study-believable/).

## How do briefs get researched in parallel?

Several agents each research one brief at the same time, and each fact carries a source and the date it was read. Anything an agent couldn't read stays marked "unconfirmed" for the writer to check. The point of doing it that way is that you can see the gap in a brief, and nobody fills it from memory.

## What does the two-reads price rule look like in numbers?

**lowob** read 178 tools twice, with two separate reads. 79 of them went to a third read, either because the first two disagreed or because one read couldn't reach the price page. The other 99 were settled by the first two reads, and that includes tools where both reads found that the vendor doesn't publish a price.

Here's how the 79 came out: 13 took read A, 30 took read B, 3 were new numbers and 33 stayed unresolved. The 33 matter most. They're about four in ten, where even a third look couldn't settle it, and none of those prices was published. The 3 new numbers matched neither of the first two reads, so they rest on the third read alone, which makes them the first ones to recheck.

## What changed when we rechecked?

Of 321 records rechecked across four result files, 206 were unchanged, 90 changed, 16 were marked passed and 9 were not reached. So 28% of records changed (90 of 321), which is why **lowob** rechecks. The groundcontrol data is rechecked about every 15 days, roughly 300 records at a time. A change is not published until a person reads it.

## How do change packs reach the live site?

A change pack is a folder of files **lowob** would like to upload. It's built from the live files, so it starts from what is on the site. The pack counted here, as of December 20, 2026, has 340 files: 309 replace a live file, each with an undo copy, and 31 are new. Tools went from 978 to 992 entries, and the [groundcontrol tools list](https://lowob.com/research/ground-control/tools/) has grown to 1,031 since. Cloudflare tags are stripped from the upload and undo files.

Then a person uploads in a stated order: data first, pages, then the sitemap and feed last, and then purges the cache. A person checks the live pages afterward. No agent has an upload tool.

![How a change pack reaches the live site. A numbered trace of each step the agent takes.](https://lowob.com/assets/agents/what-we-learned-running-lowob-on-agents-4.svg)

How a change pack reaches the live site

Text version of this visual

1. Read result: Read live: Build the pack from the current live files.
2. Tool call: Write the pack: 340 files; 309 replace a live file, 31 are new.
3. Tool call: Make undo copies: Each replaced file has an undo copy.
4. Person approves: A person uploads: Data first, pages, then sitemap and feed last; then purge.
5. Done: Check: A person checks the live pages.

## How does the shared page-read limit shape the work?

It sets the pace. All agents share about 800 web page reads an hour. When a read fails, the agent waits 5 minutes and tries again, and it may not get around the limit with other tools, mirrors or caches. If a fact still can't be read, the brief says "unconfirmed". Not every run has been audited against that rule, so **lowob** doesn't claim a perfect record.

## How much time does this save?

About 39 hours a week, by a rough estimate: agents do work that would take about 45 hours by hand, and a person spends about 6 hours reviewing it. Here's the working.

| Weekly work | By hand (estimate) | With agents (estimate) |
| --- | --- | --- |
| groundcontrol recheck (about 300 records every 15 days, about 3 minutes each by hand) | 7 to 8 hours a week | about 1 hour of review |
| News desk (about 8 checked news pieces a week, about 1.5 hours each by hand) | about 12 hours | about 2 hours of review and edits |
| Tool price checks with two independent reads (about 50 tools a week) | about 5 hours | about 0.5 hour to settle disagreements |
| Research briefs for new content (about 10 a week, about 2 hours each by hand) | about 20 hours | 2 to 3 hours of review |
| **Total** | **about 45 hours a week** | **about 6 hours of a person's review** |

There are three caveats. These are estimates, agents still get things wrong (which is why every upload needs a person's approval), and the shared page-read limit caps how fast research can go.

## What would we not automate?

The upload, the publish, the purge and the final read of any price. Agents propose, and a person decides. **lowob** also wouldn't let an agent settle a price conflict by picking the number it likes better. The third read decides, and both original reads stay in the record.

## What went wrong?

Three things went wrong. 79 of 178 tools needed a third read, and 33 of those never got a confirmed price. The read limit cut some briefs short. And nobody has counted how many wrong items the final human review stopped, so **lowob** can't tell you how much that step catches.

## What lowob would do

1. Write down your own rule for publishing a fact, such as two independent reads from the vendor's own page.
2. Copy the skill and run it on three tools whose prices you already know.
3. Keep both original reads for every decision.
4. Schedule a recheck, and decide in advance what counts as "changed".
5. Give every agent a draft-only tool set, and put one named person on the upload.
6. Estimate your own time saved, label it an estimate and show the working. If you're a small team, start with one weekly job.

Want help building your first agent? [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse). It starts with a free one-hour call, then an audit from $1,000.

## Common questions

### Do agents run lowob?

They draft, read and check. A person approves every upload.

### How do you stop agents publishing wrong prices?

Two independent reads of the vendor's own page must agree. A disagreement goes to a third read, and if that can't settle it, the price isn't published.

### What does the page-read limit change?

Work is paced, and any fact an agent could not read is marked unconfirmed rather than guessed.

In this series · **lowob** AGENTS · Module 7: Agent teams and orchestration

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [From one agent to a team: the five patterns, and which one you need](https://lowob.com/research/agents/from-one-agent-to-a-team-the-patterns/) Agent teams and orchestration
- [The chief-of-staff agent: one agent that briefs five specialists](https://lowob.com/research/agents/chief-of-staff-agent/) Agent teams and orchestration
- [Handoffs between agents: write the note the next agent needs](https://lowob.com/research/agents/handoffs-between-agents/) Agent teams and orchestration
- [Shared memory for an agent team: one file, one owner per section](https://lowob.com/research/agents/shared-memory-for-an-agent-team/) Agent teams and orchestration
- [How to schedule an agent team to run on its own (without losing control)](https://lowob.com/research/agents/how-to-schedule-an-agent-team-to-run-on-its-own/) Agent teams and orchestration
- [How to review agent work at scale: grade by rule, spot-check by hand](https://lowob.com/research/agents/how-to-review-agent-work-at-scale/) Agent teams and orchestration
- [Security and governance for agent teams: one policy table, one approver per action](https://lowob.com/research/agents/security-and-governance-for-agent-teams/) Agent teams and orchestration

## Next move

Pick one weekly job your team does by copying facts from one place to another. Run the two-reads skill on it for a week and count the disagreements. That count tells you whether an agent can help.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-what-we-learned-running-lowob-on-agents) Starts with a free one-hour consultation.

## Sources

- [groundcontrol by **lowob**](https://lowob.com/research/ground-control/)
- [What makes a case study believable](https://lowob.com/research/what-makes-a-case-study-believable/)
- [A deadline database that does not invent urgency](https://lowob.com/research/a-deadline-database-that-does-not-invent-urgency/)
- [Claude Help Center: skills](https://support.claude.com/en/articles/12512180)
- [Claude Code skills docs](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- [Grammarly support: Pro prices by billing term](https://support.grammarly.com/hc/en-us/articles/115000090011)
- [Claude on **lowob** SYNAPSE](https://lowob.com/synapse/tools/claude/)
- [Claude Code on **lowob** SYNAPSE](https://lowob.com/synapse/tools/claude-code/)
- [Claude Agent SDK on **lowob** SYNAPSE](https://lowob.com/synapse/tools/claude-agent-sdk/)
- **lowob** internal working files, December 2026

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). What we learned running **lowob** on agents. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/what-we-learned-running-lowob-on-agents/](https://lowob.com/research/agents/what-we-learned-running-lowob-on-agents/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Corrected the price rule to say that a third read can settle a disagreement, and removed an uncounted claim about tools with no published price.
- December 20, 2026: First published.
