# How to get a market research brief you can trust from an AI agent

Source: https://lowob.com/research/agents/how-to-run-a-market-research-brief-with-an-ai-agent/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: Get a market research brief where every claim has a source, evidence is graded and gaps are listed. Copy the skill, test it in 5 minutes, see the cost.

**To get a market research brief you can trust from an AI agent, ask one question at a time, require a citation for every claim, grade the evidence, and make the agent list what it could not find or read. A person then opens a few citations and decides what the findings mean.**

**IN SHORT:** A trustworthy brief shows its work: a source for each claim, a grade for how strong that source is, and a plain list of what is still unknown. The agent gathers and writes. You spot-check three citations before anything is shared.

## Key facts

| Fact | Detail |
| --- | --- |
| How Anthropic built its research system | A lead agent spawns parallel search subagents, and a separate step handles citations ([Anthropic engineering](https://www.anthropic.com/engineering/multi-agent-research-system)). Paraphrased from a copy read December 20, 2026 |
| What research costs in tokens | Anthropic reports agents use about 4 times the tokens of a chat, and multi-agent systems about 15 times, so the task has to be worth enough to cover it ([Anthropic engineering](https://www.anthropic.com/engineering/multi-agent-research-system)). Those figures are from June 2025 and earlier Claude models; not confirmed for the 5.x models |
| Web search fee | $10 per 1,000 searches, plus tokens. Web fetch has no extra charge beyond tokens ([Claude pricing docs](https://platform.claude.com/docs/en/about-claude/pricing)) |
| Claude API prices, per million tokens (input / output) | Fable 5.2 $8 / $40; Opus 5.6 and 5.5 $4 / $20; Sonnet 5.6 and 5.5 $2 / $10; Haiku 5.5 $0.10 / $0.50, or $0.50 / $2.50 for a request with a prompt over 100,000 tokens ([Claude pricing](https://claude.com/pricing), [docs](https://platform.claude.com/docs/en/about-claude/pricing)). Confirmed December 23, 2026 |
| Search and research tools | Exa $4 to $7 per 1,000 requests, with $10 of free credit a month ([**lowob** review](https://lowob.com/synapse/tools/exa/)); Tavily $30 a month; Elicit $75 a user a month ([groundcontrol](https://lowob.com/research/ground-control/tools/)). Tavily and Elicit have a free tier too. **lowob** has not compared the three side by side, so this table says nothing about quality |
| Notebook and chat tools | Claude $20 a month, or $17 on annual billing ($200); Gemini Notebook (formerly NotebookLM) is free with a Google account; higher limits from $4.99 a month ([groundcontrol](https://lowob.com/research/ground-control/tools/)) |
| The skill's starting caps | At most 25 searches and 15 page reads per run; adjust after your first logged run (the skill text) |

## Want this? Copy this skill

You ask one research question and get back a short brief where every claim carries a citation, the evidence is graded, and anything that isn't known is said out loud. This is the groundcontrol skill "Write a research brief with citations", with a section for running it as an agent that reads pages before it cites them.

```
---
name: research-brief-with-citations
description: "Researches a question from supplied sources (or a connected search tool) and writes a one-to-two-page brief: the answer in three sentences, key findings each with a citation, strength of evidence, where sources disagree, what's unknown, and sources listed with dates. Never cites a source it didn't read. Use for market questions, background research, policy summaries and 'what do we know about X' requests."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/research-brief-with-citations/
---
# Write a research brief with citations

## Step 1: Frame
Restate the question in one sentence and list two to four sub-questions that would answer it.

## Step 2: Sources
Use the sources the user gives. If a search tool is connected, find more and prefer primary sources (official data, original studies, filings, documentation) over summaries. For every source, record title, publisher, date and link. Never cite something you didn't actually read in this session.

## Step 3: Findings
- Each finding is one or two sentences with a citation like [1].
- Grade each: **strong** (primary data, several agreeing sources), **moderate** (one good source), **weak** (opinion, old, or secondary).
- Note where sources disagree and why (different dates, definitions, samples).

## Step 4: Write the brief
1. **Answer:** three sentences.
2. **Key findings:** bullets with citations and grades.
3. **Disagreements and caveats.**
4. **Unknowns:** what the sources don't answer.
5. **Sources:** numbered list with dates.

## Running as an agent
- Work on one question per run. If it has more than three parts, split it and ask which part first.
- Search with the web tools you were given and read each page before you cite it. A search snippet is not a source.
- Starting caps: at most 25 searches and 15 page reads per run. Adjust after your first logged run.
- If a page cannot be opened, list it under "Not read". Write "Not found" instead of a number you could not see on a page.
- Save the brief as a draft file. Never send it, post it or add it to a shared folder; a person reads it first.
```

## Try it in 5 minutes

1. **Claude (claude.ai or desktop):** paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `research-brief-with-citations`, zip the folder and upload it under Plugins (Add, then Upload plugin), or under Customize > Skills if your sidebar still shows that. Custom skills need code execution turned on, which is in Settings > Capabilities on a personal plan and in Organization settings on Team and Enterprise ([Claude help](https://support.claude.com/en/articles/12512180)).
2. **Claude Code:** save it to `.claude/skills/research-brief-with-citations/SKILL.md` in a project, or `~/.claude/skills/research-brief-with-citations/SKILL.md` for every project. Then type `/research-brief-with-citations`.
3. **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered. Whether your ChatGPT plan supports skills is not confirmed as of December 20, 2026.

Then send this as your first message:

```
Write a brief: "Are four-day work weeks good for small companies?" Use only these sources.

[1] Trial report, 2023, UK pilot of 61 companies: "Of the 61 companies, 56 continued the four-day week after the trial. Revenue stayed broadly the same over the trial period."
[2] Op-ed, 2024, business magazine: "The four-day week is a fad that will fade once the labor market cools."
[3] Survey, 2025, 500 US small business owners: "Only 9% offer a four-day week; of those, 71% say hiring got easier."
```

## What you should see

Tested by **lowob** on December 20, 2026, in the groundcontrol skills library, using this sample. The three sources are there to show how the grading works, so don't quote their figures without finding the originals. The words in your run will differ, but it should come out in the same shape.

**Before (the sample input)**

```
[1] 2023 UK pilot, 61 companies: 56 continued; revenue broadly the same.
[2] 2024 op-ed: "a fad that will fade once the labor market cools."
[3] 2025 survey of 500 US small business owners: 9% offer it; of those, 71% say hiring got easier.
```

**After (the skill's output)**

```
Question: Are four-day work weeks good for small companies?
Sub-questions: Do companies keep it after trying it? Does output or revenue suffer? Does it help hiring? How common is it?

Answer
In one UK pilot, most companies that tried a four-day week kept it, and revenue held broadly steady during the trial [1]. Among US small businesses that offer it, most say hiring got easier, but very few offer it [3]. The evidence is thin and early, and none of it measures long-term results for small companies specifically.

Key findings
- 56 of 61 companies in a 2023 UK pilot kept the four-day week after the trial [1]. Grade: moderate (one pilot; companies chose to take part).
- Revenue stayed broadly the same over the trial period [1]. Grade: moderate (short period; "broadly" isn't defined).
- 9% of 500 US small business owners surveyed in 2025 offer a four-day week [3]. Grade: moderate.
- Of those, 71% say hiring got easier [3]. Grade: weak to moderate (self-reported, roughly 45 owners if 9% of 500).
- One commentator calls it a fad tied to a tight labor market [2]. Grade: weak (opinion).

Disagreements and caveats
- [1] and [3] point to benefits; [2] argues they depend on labor market conditions. No source tests that claim.
- Pilot companies opted in, so they may be the ones most likely to succeed.

Unknowns
- Results beyond the trial period; effects on customer service or costs; results by company size within "small".

Sources
[1] UK four-day week pilot trial report, 2023.
[2] Business magazine op-ed, 2024.
[3] Survey of 500 US small business owners, 2025.
```

The "45 owners" figure is the only derived number. It's shown with its working (9% of 500), so a reader can see how small the base is behind the 71%.

## Make it yours

- Add your citation style (APA, inline links, footnotes).
- Connect a search tool such as Exa, Perplexity or Elicit for finding sources, and keep the "only cite what you read" rule.
- Add a "so what for us" section with your company's context.
- As an agent, change the starting caps (25 searches, 15 page reads) after your first logged run, and add your own "never cite" list, for example forum posts.

## When it goes wrong

| What you see | What to do |
| --- | --- |
| A citation points to a source that doesn't say that. | Ask it to quote the supporting line for each citation, then run the [fact-check skill](https://lowob.com/research/ground-control/skills/fact-check-against-sources/) in the library. |
| Everything is graded strong. | Ask it to justify each grade with the source type and sample. |
| It fills gaps from memory. | The rule is: only supplied or retrieved sources. Unknowns stay unknown. |
| It cites a page it only saw in search results. | Keep the line "read each page before you cite it", and open three citations per brief yourself. |

## What does a trustworthy brief look like?

It has five parts, in this order: the answer in three sentences, key findings with citations and grades, disagreements and caveats, unknowns, and a numbered source list with dates. In the sample, the answer says the evidence is "thin and early". That candor is the sign the skill is working. A brief that says everything is strongly supported has probably filled gaps from memory.

![From one question to a cited brief. Steps: One research question; Search and read pages; Write brief with a source per claim; Grade evidence; list not found and not read; Person spot-checks 3 citations; Shared brief.](https://lowob.com/assets/agents/how-to-run-a-market-research-brief-with-an-ai-agent-1.svg)

The agent flow.

Text version of this visual

1. Input: One research question
2. Tool call: Search and read pages
3. Agent step: Write brief with a source per claim
4. Agent step: Grade evidence; list not found and not read
5. Person approves: Person spot-checks 3 citations
6. Output: Shared brief

## Why one question per run?

Because a long question gets a shallow answer, and a shallow answer with citations still looks authoritative. The skill restates the question in one sentence, lists two to four sub-questions, and if there are more than three parts, asks which one to do first. At Quillmoor, **lowob**'s example company of 12 people, the founders want to know whether four-day weeks suit teams their size before changing the rota. That is one question, so it is one run.

## How should citations work: link, quote, date?

Every source gets its title, publisher, date and link, and every finding carries a number like [1]. The rule that matters most is to never cite something you did not read in this session. A search snippet isn't a source, so the agent should open the page and, where a claim is high-stakes, quote the line that supports it. **lowob** works the same way. Each fact needs a primary page, a date and a short quote, and anything not confirmed is marked unconfirmed. If you're curious how models pick what to cite in the first place, see [how LLMs choose sources](https://lowob.com/research/how-llms-choose-sources/).

## How do you grade the evidence?

There are three grades. **Strong:** primary data with several agreeing sources. **Moderate:** one good source. **Weak:** opinion, old, or secondary. In the sample, the UK pilot gets moderate (one pilot, and companies chose to take part), the survey figure on hiring gets weak to moderate (self-reported, about 45 owners), and the op-ed gets weak. If everything comes back strong, ask for the reasoning behind each grade.

![A claim with and without its source. A before and after comparison, with the changes listed.](https://lowob.com/assets/agents/how-to-run-a-market-research-brief-with-an-ai-agent-3.svg)

An illustration, not the test run.

Text version of this visual

1. Before (Without the skill): "Four-day weeks boost productivity by about 20% in most companies."
2. After (With the skill): Claim, source, date, grade, and a "Not found: no study of firms under 20 people" line.

## What are the "not found" and "not read" lists for?

They're where the brief is upfront about its gaps. "Not found" replaces a number the agent could not see on a page, and "Not read" lists the pages it couldn't open, and without them a gap looks the same as a fact. The sample ends with unknowns, which are results beyond the trial period, effects on customer service or cost, and results by company size. Those are the next questions to ask, one run each.

## What does a research run cost?

More than a chat does. Anthropic reports that agents use about 4 times the tokens of a chat and multi-agent systems about 15 times, but those figures date from earlier models, so treat them as direction, not a quote. **lowob** hasn't measured a run of this skill yet, so log your first one and use the formula: (pages read x tokens per page + brief tokens) x runs, plus web search at $10 per 1,000. Treat that as a floor, because each turn of an agent sends most of the earlier text again ([cost per run](https://lowob.com/research/ai-agent-cost-per-run/)). With the skill's cap of 25 searches, search fees are at most $0.25 a run.

Token cost depends on the model. This table is an **assumption, not a measurement**: 150,000 input tokens and 6,000 output tokens for one run, at prices confirmed December 23, 2026. Haiku 5.5 has a range because its higher rate applies to any single request with a prompt over 100,000 tokens, and not to the run's total. If the agent works in smaller requests, you pay the lower one.

| Model | Input / output per million | Tokens cost | Plus 25 searches |
| --- | --- | --- | --- |
| Haiku 5.5 | $0.10 / $0.50, or $0.50 / $2.50 per request over 100K | $0.02 to $0.09 | $0.27 to $0.34 |
| Sonnet 5.6 or 5.5 | $2 / $10 | $0.36 | $0.61 |
| Opus 5.6 or 5.5 | $4 / $20 | $0.72 | $0.97 |
| Fable 5.2 | $8 / $40 | $1.44 | $1.69 |

A real run that loads many long pages could use far more input than this, so measure before you plan a budget. Anthropic puts an average 10 kB web page at about 2,500 tokens, so the skill's 15 page reads come to about 37,500 tokens on first load, and the 150,000 in the table allows for four times that.

## How do you spot-check in three minutes?

Open three citations at random. For each, find the line that supports the claim. If one fails, ask for the supporting quote on every citation and rerun the fact-check skill. Then read the "Not read" list: if a key page is on it, read that page yourself. At Quillmoor, the ops lead does exactly this and shares the brief only afterward. The agent never shares it.

## When should you build a market map next?

A brief answers a question. A market map lays out who is in a space and how they differ, and it is the natural next step. Read what a [market map that sales actually uses](https://lowob.com/research/market-maps-that-sales-actually-uses/) contains, and why [a competitor map built from lost deals](https://lowob.com/research/a-competitor-map-built-from-lost-deals-not-logos/) beats a logo grid. For what else an agent can research for you, see the [task directory](https://lowob.com/research/what-ai-agents-can-do-task-directory/).

![This agent's five parts. The five parts of an agent and which ones are used here.](https://lowob.com/assets/agents/how-to-run-a-market-research-brief-with-an-ai-agent-2.svg)

Which parts of the frame this piece uses.

Text version of this visual

1. Model, used. Mid-tier model
2. Instructions, used. One question per run
3. Skills, used. research-brief-with-citations
4. Tools, used. Web search + fetch
5. Memory, not used

## What we'd do this week

1. Pick one question you would otherwise spend half a day on.
2. Gather two or three sources you trust, or connect a search tool with a cap of 25 searches.
3. Run the skill, then open three citations.
4. Log the cost of the run and write the number down.
5. Turn the "unknowns" list into your next three questions.

If you'd like help setting up a research agent like this one, **lowob** SYNAPSE engagements start from a fixed scope. [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### Can an agent do market research on its own?

It can gather the sources and cite them, but a person decides what the findings mean and checks the key numbers.

### How do I know a citation is real?

Open three at random per brief. The skill's "Not read" list shows pages it could not open.

### How much does a research run cost?

On **lowob**'s assumptions, about $0.61 on Claude Sonnet 5.6, which is $0.36 in tokens and $0.25 for 25 searches. That's an estimate and not a measured run, so set a cap on searches and log your first one.

### Which search tool is best?

**lowob** hasn't tested them side by side. [Exa](https://lowob.com/synapse/tools/exa/) is **lowob**'s pick for search inside a research agent, at $4 to $7 per 1,000 requests with $10 of free credit a month. Tavily and Elicit are priced in the table above, but **lowob** hasn't compared their features.

In this series · **lowob** AGENTS · Module 6: Research, data and operations

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [How to analyze a spreadsheet with an AI agent (and check its math)](https://lowob.com/research/agents/how-to-analyze-a-spreadsheet-with-an-ai-agent/) Research, data and operations
- [How to write the weekly story behind your dashboard with an AI agent](https://lowob.com/research/agents/how-to-write-a-dashboard-narrative-with-an-ai-agent/) Research, data and operations
- [How to sort invoices and expenses with an AI agent (that never pays or posts)](https://lowob.com/research/agents/how-to-sort-invoices-and-expenses-with-an-ai-agent/) Research, data and operations
- [How to audit your software subscriptions with an AI agent](https://lowob.com/research/agents/how-to-audit-your-software-subscriptions-with-an-ai-agent/) Research, data and operations
- [How to pull the key terms out of a contract with AI (not legal advice)](https://lowob.com/research/agents/how-to-summarize-contract-key-terms-with-ai/) Research, data and operations
- [How to track policy and compliance dates with an AI agent (without invented deadlines)](https://lowob.com/research/agents/how-to-track-policy-and-compliance-dates-with-an-agent/) Research, data and operations
- [How to write a job description and screening notes with AI (without ranking people)](https://lowob.com/research/agents/how-to-write-a-job-description-and-screening-notes-with-ai/) Research, data and operations
- [How to plan your week from your calendar with an AI agent](https://lowob.com/research/agents/how-to-plan-your-week-from-your-calendar-with-an-ai-agent/) Research, data and operations

## Next move

Pick the one question you'd otherwise spend half a day on, run it through the skill, and bring the brief to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-how-to-run-a-market-research-brief-with-) Starts with a free one-hour consultation.

## Sources

- [Anthropic: how we built our multi-agent research system](https://www.anthropic.com/engineering/multi-agent-research-system)
- [Claude pricing](https://claude.com/pricing)
- [Claude API pricing docs](https://platform.claude.com/docs/en/about-claude/pricing)
- [groundcontrol tools](https://lowob.com/research/ground-control/tools/)
- [How LLMs choose sources](https://lowob.com/research/how-llms-choose-sources/)
- [Market maps that sales actually uses](https://lowob.com/research/market-maps-that-sales-actually-uses/)
- [A competitor map built from lost deals](https://lowob.com/research/a-competitor-map-built-from-lost-deals-not-logos/)
- [What AI agents can do: task directory](https://lowob.com/research/what-ai-agents-can-do-task-directory/)

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). How to get a market research brief you can trust from an AI agent. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/how-to-run-a-market-research-brief-with-an-ai-agent/](https://lowob.com/research/agents/how-to-run-a-market-research-brief-with-an-ai-agent/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Corrected a chart caption that called an illustration the test run, and added the free tiers for three search tools.
- December 23, 2026: Reread the Claude prices, named the 5.6 models and corrected how the higher Haiku 5.5 rate applies to a run.
- December 20, 2026: First published.
