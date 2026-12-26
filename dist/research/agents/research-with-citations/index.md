# How to research with AI and get citations you can check

Source: https://lowob.com/research/agents/research-with-citations/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Growth

> Summary: Copy a skill that writes a one-page research brief with a source on every finding, flags weak evidence and lists what is still unknown.

**To research with AI and trust the result, give it the sources, ask for a citation on every finding, and have it list what the sources don't say. The skill below returns a one-page brief: a three-sentence answer, findings graded strong, moderate or weak, where sources disagree, and the unknowns. It's told never to cite a source it didn't read, and you still open a few to check.**

**IN SHORT:** AI research can only be as good as what the model actually read. This skill makes it show its sources, grade its own evidence and name the gaps, so you can check the brief in minutes.

## Key facts

| Fact | Detail |
| --- | --- |
| What a skill is | A folder holding a `SKILL.md` file, plus optional folders for scripts and references ([Agent Skills spec](https://agentskills.io/specification)) |
| How to install this one | claude.ai: ZIP the folder and upload it under Plugins > Add ([Claude help](https://support.claude.com/en/articles/12512180)). Claude Code: `.claude/skills/<name>/SKILL.md` or `~/.claude/skills/<name>/SKILL.md` ([Claude Code docs](https://code.claude.com/docs/en/skills)). ChatGPT describes skills as reusable workflows ([OpenAI Academy](https://openai.com/academy/skills)); which plans include them is not confirmed as of December 20, 2026 |
| Made-up claims | Anthropic's guidance for cutting them: let the model say it doesn't know, pull word-for-word quotes first, cite each claim, and retract any claim with no quote ([Anthropic docs](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations)) |
| Claude's Citations feature | Returns the exact supporting passages; PDFs are cited by page number; scanned PDFs without extractable text can't be cited; the quoted text doesn't count toward output tokens ([Anthropic docs](https://platform.claude.com/docs/en/build-with-claude/citations)) |
| Original information | Google's helpful-content self-test asks whether the page offers original information, reporting, research or analysis, and warns of content that leaves readers needing to search again ([Google Search Central](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)) |
| NotebookLM | Google renamed it Gemini Notebook in July 2026 ([Google](https://blog.google/innovation-and-ai/products/gemini-notebook/notebooklm-gemini-notebook/), [help page](https://support.google.com/notebooklm/answer/16206563)). The free plan takes 50 sources a notebook, and Google AI Pro at $19.99 a month raises that to 300 ([**lowob** review](https://lowob.com/synapse/tools/notebooklm/)) |
| Prices (groundcontrol) | Claude: free plan, or Pro at $20 a month, or $17 on annual billing ($200). ChatGPT Go: $8 a month, and it may include ads. Perplexity: free plan, or from $17 a month billed yearly ([Claude](https://lowob.com/synapse/tools/claude/), [ChatGPT](https://lowob.com/cortex/tools/chatgpt/), [Perplexity](https://lowob.com/synapse/tools/perplexity/)). Elicit: free tier, or $75 a user a month. Tavily: free tier, or $30 a month ([groundcontrol tools](https://lowob.com/research/ground-control/tools/)). Exa: $4 to $7 per 1,000 requests, with $10 of free credit a month ([Exa](https://lowob.com/synapse/tools/exa/)). Gemini Notebook, formerly NotebookLM: free, with higher limits from $4.99 a month on Google AI Plus ([NotebookLM](https://lowob.com/synapse/tools/notebooklm/)) |
| Cost to run | A chat plan covers pasted sources. Search tools add per-request fees. Model token cost scales with source length |

## Want this? Copy this skill

This skill is for research you need to be able to check. It answers from sources you give it (or a connected search tool), puts a citation on every finding, says how strong the evidence is, notes where sources disagree and lists what's still unknown. It's groundcontrol skill 41, unchanged.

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
```

## Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `research-brief-with-citations`, ZIP the folder, and upload it under Plugins > Add > Upload plugin (if your sidebar still says Customize, it's Customize > Skills > + > Create skill > Upload a skill). This needs code execution turned on. Menu names move, so check Claude's current help article.
- **Claude Code:** save it to `.claude/skills/research-brief-with-citations/SKILL.md` in a project, or `~/.claude/skills/research-brief-with-citations/SKILL.md` for every project. Then type `/research-brief-with-citations`.
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered. Which ChatGPT plans include skills is not confirmed as of December 20, 2026.
- **First message:** Paste 2 to 5 sources (text or links your tool can read), then: "Write a one-page brief answering: [your question]."

## What you should see

Tested by **lowob** on December 20, 2026, by following the skill text exactly on the sample below. The three sources are made up, so the findings aren't real data. The first one does echo a real UK pilot whose results came out in February 2023, and if you need those figures, go to [the reporting on it](https://www.npr.org/2023/02/21/1158507132/uk-study-companies-four-day-workweek). Your output will differ in wording.

*Input / before:*

> [1] 2023 UK pilot, 61 companies: 56 continued; revenue broadly the same.
> [2] 2024 op-ed: "a fad that will fade once the labor market cools."
> [3] 2025 survey of 500 US small business owners: 9% offer it; of those, 71% say hiring got easier.

*Output / after:*

> Question: Are four-day work weeks good for small companies?
> Sub-questions: Do companies keep it after trying it? Does output or revenue suffer? Does it help hiring? How common is it?
>
> Answer
> In one UK pilot, most companies that tried a four-day week kept it, and revenue held broadly steady during the trial [1]. Among US small businesses that offer it, most say hiring got easier, but very few offer it [3]. The evidence is thin and early, and none of it measures long-term results for small companies specifically.
>
> Key findings
> - 56 of 61 companies in a 2023 UK pilot kept the four-day week after the trial [1]. Grade: moderate (one pilot; companies chose to take part).
> - Revenue stayed broadly the same over the trial period [1]. Grade: moderate (short period; "broadly" isn't defined).
> - 9% of 500 US small business owners surveyed in 2025 offer a four-day week [3]. Grade: moderate.
> - Of those, 71% say hiring got easier [3]. Grade: weak to moderate (self-reported, roughly 45 owners if 9% of 500).
> - One commentator calls it a fad tied to a tight labor market [2]. Grade: weak (opinion).
>
> Disagreements and caveats
> - [1] and [3] point to benefits; [2] argues they depend on labor market conditions. No source tests that claim.
> - Pilot companies opted in, so they may be the ones most likely to succeed.
>
> Unknowns
> - Results beyond the trial period; effects on customer service or costs; results by company size within "small".
>
> Sources
> [1] UK four-day week pilot trial report, 2023.
> [2] Business magazine op-ed, 2024.
> [3] Survey of 500 US small business owners, 2025.

## Make it yours

1. Add your citation style (APA, links inline, footnotes).
2. Connect Exa, Perplexity or Elicit for source finding; keep the 'only cite what you read' rule.
3. Add a 'so what for **us**' section with your company's context.
4. Add "Quote the exact sentence behind each finding" to the Output if you need to check fast, a tip from Anthropic's guidance on pulling quotes first.
5. The `description`: add the trigger words your team actually types, so the skill loads when it should.

## When it goes wrong

The problem you're most likely to hit is a citation pointing to a source that doesn't say that, and the quick fix is to ask for the supporting line behind each citation, then run the fact-check skill on the brief. It can also grade every finding strong, and if it does, ask it to justify each grade with the source type and sample size.

## Why do AI answers need citations?

AI answers need citations because a fluent answer and a true answer look the same. A model can write a confident claim with a made-up source attached, and you won't see the difference without a check. A citation on every finding means you can go and look instead of taking its word for it, and it gives you the other thing a reader needs, which is how much weight the evidence can bear.

This is not the same job as getting cited by AI search engines. For that, see [AI search citations in 2027](https://lowob.com/research/ai-search-citations-2027/) and [how LLMs choose sources](https://lowob.com/research/how-llms-choose-sources/).

## What does a one-page brief look like?

A one-page brief has five parts, in this order: the answer in three sentences, key findings with citations and grades, disagreements and caveats, unknowns, and a numbered source list with dates. At Quillmoor, **lowob**'s made-up 12-person company, the marketing lead needs a market brief for a new offer. They paste five vendor and regulator pages and get back a brief with a source on each finding and a short list of unknowns.

![Every finding carries a source, and the gaps are listed](https://lowob.com/assets/agents/research-with-citations-1.svg)

Every finding carries a source, and the gaps are listed

Text version of this visual

1. Input: Question and sources
2. Tool call: Read sources (or search): Read only
3. Agent step: Write findings, each with a citation
4. Agent step: Grade evidence; list unknowns
5. Person approves: You read and decide
6. Output: One-page brief

## How does the skill grade the evidence?

Each finding gets one of three grades.

| Grade | Means |
| --- | --- |
| Strong | Primary data, several agreeing sources |
| Moderate | One good source |
| Weak | Opinion, old, or secondary |

In the sample run, a 2023 pilot of 61 companies got "moderate" because companies chose to take part. A single op-ed got "weak". It also noted that "71% say hiring got easier" rests on roughly 45 owners if 9% of 500 is the base, and graded it weak to moderate. That's what you want to see, a grade that comes with its reason.

## How do you stop made-up sources?

You stop made-up sources by holding the agent to what it has read and then opening a few of the citations yourself, because a rule in a prompt can still be missed. The skill has three of those rules. It uses only the sources you give it, or what a connected search tool returns. It never cites something it didn't read in the session. And it lists what the sources don't answer as unknown instead of filling the gap. You can also tighten it with Anthropic's advice, which is to allow "I don't know", ask for word-for-word quotes before the analysis on long sources, and drop any claim that has no quote.

## What can Claude's Citations feature add?

If you build on Anthropic's API, the Citations feature returns the exact passages behind an answer, and PDFs are cited by page number. The catch is that scanned PDFs with no extractable text can't be cited. This skill works without the feature, so think of it as an upgrade for builders and not a requirement.

## How do you fact-check the brief after?

Run the fact-check skill on anything you plan to publish, with the same sources as the check list. The research step finds and cites, and the fact-check step tests the draft's claims against those sources. See [fact-check a draft against sources](https://lowob.com/research/agents/fact-check-a-draft-against-sources/).

## Which tools help with finding sources?

For pasted sources, a chat plan is enough. If you need to find new ones, a search tool such as Perplexity, Elicit, Exa or Tavily can feed the skill, and all four have some free use, so run a real question through one before you pay. The rule stays the same: only cite what was read. **lowob** hasn't tested these search tools against each other, so it doesn't name a best one. Prices are in the table above.

![The five parts of this agent and which ones it uses.](https://lowob.com/assets/agents/research-with-citations-2.svg)

The five parts of this agent

Text version of this visual

1. Model, used. A chat model with web search or your pasted sources.
2. Instructions, used. The question and source list.
3. Skills, used. research-brief-with-citations
4. Tools, used. Web search or file reading, if connected (read only).
5. Memory, not used

## Where does a person step in?

A person reads the brief and its unknowns list, then decides what to rely on or quote. The agent only reads, and it's told to list a gap as unknown and not fill it with a guess.

![What the agent does alone, what a person approves, and what it never does.](https://lowob.com/assets/agents/research-with-citations-4.svg)

The agent reads and cites; a person decides what to rely on

Text version of this visual

1. Runs alone: Read the sources you gave it: Read only
2. Runs alone: Draft the brief: Shows each citation
3. Needs a person: Publish or quote the findings: Author owns the claim
4. Never: Cite a source it did not read: Made-up citations
5. Never: Fill a gap with a guess: Unknowns stay unknown
6. Rule: No source, no claim.

## What we'd do

1. Pick one question you need answered this week.
2. Collect two to five sources, ideally primary ones, and paste them in with their dates.
3. Run the skill and read the unknowns list first.
4. Spot-check three findings against the original source.
5. Keep the sources, dates and quotes in a fact table (value, source, date read, a short quote, status) so the next person can recheck.

If you'd like a research routine your team can trust, [book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse). It starts with a free one-hour consultation; a tooling audit starts at $1,000.

## Common questions

### Can AI make up sources?

Yes. Anthropic's advice is to let it say it doesn't know, pull quotes first, and drop any claim with no quote.

### Does the Citations feature cite scanned PDFs?

No. Scanned PDFs without extractable text can't be cited.

### Is NotebookLM a good fit?

It can be, if your sources fit its limits. Google renamed it Gemini Notebook in July 2026, and the free plan takes 50 sources a notebook while Google AI Pro, at $19.99 a month, takes 300 ([**lowob** review](https://lowob.com/synapse/tools/notebooklm/)). Check the current limits before you rely on it.

### Do I still need to check?

Yes. Run the fact-check skill on anything you publish.

In this series · **lowob** AGENTS · Module 2: Content skills

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [How to humanize AI drafts without changing the facts](https://lowob.com/research/agents/humanize-ai-drafts/) Content skills
- [How to make AI write in your brand voice (voice card + skill)](https://lowob.com/research/agents/write-in-your-brand-voice/) Content skills
- [How to write a content brief with AI (copy this skill)](https://lowob.com/research/agents/write-a-content-brief/) Content skills
- [How to outline an article from search data (copy this skill)](https://lowob.com/research/agents/outline-from-search-data/) Content skills
- [How to draft long-form content with AI, one section at a time](https://lowob.com/research/agents/draft-long-form-in-sections/) Content skills
- [How to tighten a draft with AI (and keep every fact)](https://lowob.com/research/agents/edit-and-tighten-a-draft/) Content skills
- [How to fact-check an AI draft against your sources](https://lowob.com/research/agents/fact-check-a-draft-against-sources/) Content skills
- [How to turn one article into five social posts with AI](https://lowob.com/research/agents/repurpose-one-article-into-five-posts/) Content skills
- [How to write a newsletter from your notes with AI](https://lowob.com/research/agents/write-the-newsletter/) Content skills
- [How to write video and podcast scripts from your articles with AI](https://lowob.com/research/agents/write-video-and-podcast-scripts/) Content skills
- [How to make charts from a draft with AI (without inventing data)](https://lowob.com/research/agents/make-charts-and-visuals-from-a-draft/) Content skills

## Next move

Open three citations from the last AI research you were handed, and check that each source says what the brief claims. If one doesn't hold up, bring the brief and its sources to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-research-with-citations) Starts with a free one-hour consultation.

## Sources

- [Agent Skills specification](https://agentskills.io/specification)
- [Claude help: upload a skill](https://support.claude.com/en/articles/12512180)
- [Claude Code docs: skills](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- [Anthropic: reduce hallucinations](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations)
- [Anthropic: citations](https://platform.claude.com/docs/en/build-with-claude/citations)
- [Google: creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- [Google help: NotebookLM](https://support.google.com/notebooklm/answer/16206563)
- [**lowob**: Claude](https://lowob.com/synapse/tools/claude/)
- [**lowob**: ChatGPT](https://lowob.com/cortex/tools/chatgpt/)
- [**lowob**: Perplexity](https://lowob.com/synapse/tools/perplexity/)
- [**lowob**: Exa](https://lowob.com/synapse/tools/exa/)
- [**lowob**: NotebookLM](https://lowob.com/synapse/tools/notebooklm/)
- [**lowob**: groundcontrol tools](https://lowob.com/research/ground-control/tools/)
- [**lowob**: research and citations stack](https://lowob.com/cortex/stack/research-and-citations/)
- [**lowob**: writing and research assistants](https://lowob.com/synapse/stack/writing-and-research-assistants/)

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). How to research with AI and get citations you can check. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/research-with-citations/](https://lowob.com/research/agents/research-with-citations/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added the free tiers of the search tools, and made it clear that the citation rules still need a person to check a few sources.
- December 23, 2026: Corrected Gemini Notebook's source limits and paid prices, noted that one sample source echoes a real UK pilot, and updated the steps for adding a skill in the Claude app.
- December 20, 2026: First published.
