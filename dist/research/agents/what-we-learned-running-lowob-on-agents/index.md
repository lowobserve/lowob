# What we learned running lowob on agents

Source: https://lowob.com/research/agents/what-we-learned-running-lowob-on-agents/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: A real case study: parallel research briefs, a two-reads price rule, scheduled rechecks, change packs with undo copies and a person approving every upload.

<section id="answer">

**lowob's research runs on agents with one rule: nothing goes live until a person approves it, and no price is published until two independent reads agree. In its own files, 178 tools were read twice, a recheck of 321 records found 90 changes, and one change pack held 340 files with undo copies. By a rough estimate, agents now do about 40 hours a week of research and checking, and a person spends about 6 hours reviewing it.**

</section>

**IN SHORT:** Agents draft, read and check for **lowob**. People approve every upload. The numbers below come from **lowob**'s own work files, read on December 20, 2026, and the time saving is an estimate, not something that was timed.

## Key facts

| Fact | Detail |
|---|---|
| Researched briefs | 50, in the briefs index. A shared page-read limit cut some reads short, so those facts were marked "unconfirmed" instead of guessed (**lowob** internal working files, December 2026) |
| Page-read limit | Shared across agents at about 800 reads an hour. On a failure, wait 5 minutes and retry. Give up only after three failures that aren't the limit (**lowob** internal working files, December 2026) |
| Price rule | A price is published only when two independent reads agree, and only the vendor's own page counts (**lowob** internal working files, December 2026) |
| Tools read twice | 178, each by two separate reads. 79 went to a third read, either because the two reads disagreed or because one couldn't reach the price (**lowob** internal working files, December 2026) |
| Third-read decisions | 79 in total: 13 took read A, 30 took read B, 3 were new numbers, 33 stayed unresolved (**lowob** internal working files, December 2026) |
| Rechecks | 321 records in 5 tiers. Results: 206 unchanged, 90 changed, 16 passed, 9 not reached (**lowob** internal working files, December 2026) |
| Change pack | 340 files: 309 replace a live file and each has an undo copy, 31 are new. Tools went from 978 to 992 (**lowob** internal working files, December 2026) |
| Changes in the pack | 1,194 listed, 886 of them fact changes (**lowob** internal working files, December 2026) |
| Claude | $20 a month, or $17 on annual billing ($200); Claude Code $20 a month ($17 annual); the Claude Agent SDK is $0, with usage at API token rates ([groundcontrol](https://lowob.com/research/ground-control/)) |
| Time saved | An estimate, not a measurement. The working is in the table below |

## Want this? Copy this skill

This is a case study from **lowob**'s own work: how agents are used to research briefs, check prices twice, recheck the data on a schedule and build change packs, and the human gates that were kept. The skill below is the one used for prices. It compares two independent reads of a vendor's price and sends the tool to a third read only when they disagree.

Visual: From a price to a published price

1. Input: A tool to price
2. Agent: Read A and Read B, independently
3. Person reviews: Compare plan, number, unit, billing
4. Agent step: Third read only if they differ
5. Person approves: Person approves before upload
6. Publish: Price goes live
````markdown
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

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `two-reads-price-check`, ZIP the folder, and upload it at Customize > Skills > + > "Upload a skill". Custom skills need code execution turned on ([Claude Help Center](https://support.claude.com/en/articles/12512180)).
- **Claude Code:** save it to `.claude/skills/two-reads-price-check/SKILL.md` in a project, or `~/.claude/skills/two-reads-price-check/SKILL.md` for every project. Then type `/two-reads-price-check` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI Academy](https://openai.com/academy/skills)). Which ChatGPT plans include skills is not confirmed as of December 20, 2026.

Then send this first message:

```text
Tool: Grammarly.
Read A: plan Pro, $12, USD, per month, billing not stated, evidence "Pro $12 USD / month", https://www.grammarly.com/plans
Read B: plan Pro, $30, USD, per user a month, billed monthly (and $12 billed annually), evidence "/ member / month, billed annually", https://grammarly.com
Tool: LlamaParse.
Read A: plan Pay-as-you-go, $0 base, per month, 10,000 free credits a month then $1.25 per 1,000, evidence "Then $1.25 per 1,000 purchased or auto-reloaded credits"
Read B: plan Pay-as-you-go, $1.25, per 1,000 credits, evidence "$1.25 per 1,000 purchased or auto-reloaded credits"
```

## What you should see

Tested by **lowob** on December 20, 2026, using the skill text above and these two real price disagreements from its own work, trimmed. The skill compares only. The third read was a separate look at the vendor's page.

```text
Tool: Grammarly
Result: send to a third read
Differences:
- price: A $12 vs B $30
- unit: A month vs B user a month
- billing: A not stated vs B monthly (B also shows $12 billed yearly)
Third-read question: On Grammarly's own plans page, what does Pro cost per member per month, and is $12 monthly or yearly billing?
Publish text: do not publish
```

```text
Tool: LlamaParse
Result: send to a third read
Differences:
- price: A $0 vs B $1.25
- unit: A month vs B per 1,000 credits
Third-read question: Is $0 the plan price or the free allowance, and what is the first paid price and its unit?
Publish text: do not publish
```

In **lowob**'s real work the third reads settled both. Grammarly's page showed Pro at $12 a month, and the $30 was not on the page. LlamaParse's $0 was the free allowance, so the first paid price is $1.25 per 1,000 credits. Vendors change prices, so check the vendor's page before you rely on either number.

One number looked fine in both reads and was wrong in one of them. Two reads caught it. A single read would have published it.

Visual: One wrong price caught before it went live

1. Before (One read): Grammarly Pro $30 per user a month, billed monthly.
2. After (Two reads, then a third): Reads disagreed ($12 vs $30); the page shows $12 a month. Not published until checked.
Visual: This agent's five parts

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
|---|---|
| Both reads copy the same wrong page. | Require different pages or a different reader, and a short quote of evidence. |
| A vendor changes the price after your reads. | Run a scheduled recheck (see below). |
| The skill treats "not reached" as "no price". | It shouldn't: it marks that case "not confirmed", not "not published". |
| You are tempted to average two numbers. | Never. The skill forbids it. |

## How do we use agents, in one paragraph?

Agents draft, read pages and compare. They write files. They never upload, publish or purge. A **lowob** specialist uploads every change pack after reading it. Models are mixed by job, and which model does which job isn't recorded in the work files, so it isn't listed here. For the standard this case study tries to meet, see [what makes a case study believable](https://lowob.com/research/what-makes-a-case-study-believable/): real numbers, and what went wrong.

## How do briefs get researched in parallel?

Several agents each research one brief at the same time, and each fact in a brief carries a source and the date it was read. **lowob** has 50 researched briefs. Anything an agent couldn't read stays marked "unconfirmed" for the writer to re-read. That is the point of the system: a gap in a brief is visible, not filled from memory.

## What does the two-reads price rule look like in numbers?

**lowob** read 178 tools twice, with two separate reads. 79 of them went to a third read, either because the first two disagreed or because one read couldn't reach the price page. Most of the rest had no published price at all, which is a finding in itself.

The third-read decisions do add up: 13 took read A, 30 took read B, 3 were new numbers and 33 stayed unresolved, which is 79. The unresolved 33 are the honest part. When two reads disagree and a third can't settle it, the price isn't published.

## What changed when we rechecked?

Of 321 records rechecked across four result files, 206 were unchanged, 90 changed, 16 were marked passed and 9 were not reached. So 28% of records changed (90 of 321), which is why **lowob** rechecks. The groundcontrol data is rechecked about every 15 days, roughly 300 records at a time. A change is not published until a person reads it.

## How do change packs reach the live site?

A change pack is a folder of files **lowob** would like to upload. It's built from the live files, so it starts from what is on the site. The current pack has 340 files: 309 replace a live file, each with an undo copy, and 31 are new. Tools went from 978 to 992 entries. Cloudflare tags are stripped from the upload and undo files.

Then a person uploads in a stated order: data first, pages, then the sitemap and feed last, and then purges the cache. A person checks the live pages afterward. No agent has an upload tool.

Visual: How a change pack reaches the live site

1. Read result: Read live: Build the pack from the current live files.
2. Tool call: Write the pack: 340 files; 309 replace a live file, 31 are new.
3. Tool call: Make undo copies: Each replaced file has an undo copy.
4. Person approves: A person uploads: Data first, pages, then sitemap and feed last; then purge.
5. Done: Check: A person checks the live pages.

## How does the shared page-read limit shape the work?

It paces **lowob**, and it forces honesty. The rule says the shared limit is about 800 reads an hour across all agents. When a read fails, the agent waits 5 minutes and tries again, and the rule forbids getting around the limit with other tools, mirrors or caches. When a fact still can't be read, the brief says "unconfirmed". Not every step of every run has been audited against that rule, so a perfect record isn't claimed.

## How much time does this save?

By **lowob**'s rough estimate, agents now do about 40 hours a week of research and checking, and a person spends about 6 hours reviewing it. That is an estimate, not a measured figure.

| Weekly work | By hand (estimate) | With agents (estimate) |
|---|---|---|
| groundcontrol recheck (about 300 records every 15 days, about 3 minutes each by hand) | 7 to 8 hours a week | about 1 hour of review |
| News desk (about 8 checked news pieces a week, about 1.5 hours each by hand) | about 12 hours | about 2 hours of review and edits |
| Tool price checks with two independent reads (about 50 tools a week) | about 5 hours | about 0.5 hour to settle disagreements |
| Research briefs for new content (about 10 a week, about 2 hours each by hand) | about 20 hours | 2 to 3 hours of review |
| **Total** | **about 45 hours a week** | **about 6 hours of a person's review** |

Three caveats. These are estimates, not timed. Agents still get things wrong, which is why every upload has a person's approval step. And the shared page-read limit caps how fast research can go.

## What would we not automate?

The upload, the publish, the purge and the final read of any price. Agents propose, and a person decides. **lowob** also wouldn't let an agent settle a price conflict by picking the number it likes better. The third read decides, and both original reads stay in the record.

## What went wrong?

79 tools needed a third read. A shared limit cut some briefs short. 90 of 321 rechecked records had changed, and changes at that rate are why **lowob** rechecks. A person approves each upload, but how many wrong items that review stopped hasn't been measured.

## What we'd do

1. Write down your own rule for publishing a fact, such as two independent reads from the vendor's own page.
2. Copy the skill and run it on three tools whose prices you already know.
3. Keep both original reads for every decision.
4. Schedule a recheck, and decide in advance what counts as "changed".
5. Give every agent a draft-only tool set, and put one named person on the upload.
6. Estimate your own time saved, label it an estimate and show the working. A 12-person company like Quillmoor can start with one weekly job.

Want help building your first agent? **lowob** SYNAPSE engagements are starting from a fixed scope. [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### Do agents run **lowob**?

They draft, read and check. A person approves every upload.

### How do you stop agents publishing wrong prices?

Two independent reads of the vendor's own page must agree. A disagreement goes to a third read, and if that can't settle it, the price isn't published.

### What does the page-read limit change?

Work is paced, and any fact an agent could not read is marked unconfirmed rather than guessed.

## Sources

- [groundcontrol by **lowob**](https://lowob.com/research/ground-control/)
- [What makes a case study believable](https://lowob.com/research/what-makes-a-case-study-believable/)
- [A deadline database that does not invent urgency](https://lowob.com/research/a-deadline-database-that-does-not-invent-urgency/)
- [Claude Help Center: skills](https://support.claude.com/en/articles/12512180)
- [Claude Code skills docs](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- [Claude on **lowob** SYNAPSE](https://lowob.com/synapse/tools/claude/)
- [Claude Code on **lowob** SYNAPSE](https://lowob.com/synapse/tools/claude-code/)
- [Claude Agent SDK on **lowob** SYNAPSE](https://lowob.com/synapse/tools/claude-agent-sdk/)
- **lowob** internal working files, December 2026

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [How to Write a B2B Case Study People Believe: Checklist and Before/After Example](https://lowob.com/research/what-makes-a-case-study-believable/)
- [A Deadline Database Built on Verified Dates](https://lowob.com/research/a-deadline-database-that-does-not-invent-urgency/)
- [What we’re seeing on the frontier.](https://lowob.com/research/ground-control/)
- [Funding deadlines.Grants, accelerators, pitch competitions.](https://lowob.com/research/ground-control/deadlines/)
