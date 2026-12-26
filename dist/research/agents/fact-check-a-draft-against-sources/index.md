# How to fact-check an AI draft against your sources

Source: https://lowob.com/research/agents/fact-check-a-draft-against-sources/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Growth

> Summary: Copy a skill that checks every claim in a draft against your sources, labels each one and quotes the line, so you know what to fix before publishing.

**To fact-check a draft, list every factual claim, check each against the sources you supplied, label it Supported, Partly supported, Contradicted or Not in sources, and quote the line that proves it. The skill below does that, and it's told to use only your sources and never its own memory, so if a Supported label comes back without a quote, send it back.**

**IN SHORT:** What you get from a fact-check is a table with each claim, a label, the source line and the smallest fix. It only knows what you gave it, so when it can't find a claim it marks it "Not in sources" and doesn't guess.

## Key facts

| Fact | Detail |
| --- | --- |
| What a skill is | A folder holding a `SKILL.md` file, plus optional folders for scripts and references ([Agent Skills spec](https://agentskills.io/specification)) |
| How to install this one | claude.ai: ZIP the folder and upload it under Plugins, or under Customize > Skills if your sidebar still shows that ([Claude help](https://support.claude.com/en/articles/12512180)). Claude Code: `.claude/skills/<name>/SKILL.md` or `~/.claude/skills/<name>/SKILL.md` ([Claude Code docs](https://code.claude.com/docs/en/skills)). ChatGPT describes skills as reusable workflows ([OpenAI Academy](https://openai.com/academy/skills)); which plans include them is not confirmed as of December 20, 2026 |
| Can the model check itself? | Not reliably on its own. Anthropic advises letting it admit uncertainty, pulling word-for-word quotes first, citing each claim and retracting any claim with no quote ([Anthropic docs](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations)) |
| Claude's Citations feature | Returns the exact supporting passages and cites PDFs by page number. Scanned PDFs without extractable text can't be cited ([Anthropic docs](https://platform.claude.com/docs/en/build-with-claude/citations)) |
| Original information | Google's helpful-content self-test asks whether the content gives original information, reporting, research or analysis, and whether pages carry a byline where one might be expected ([Google Search Central](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)) |
| AI use and spam | Google doesn't say AI-written content is penalized. Pages made without added value may break its scaled content policy ([Google: AI content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content)) |
| NotebookLM | Google renamed it Gemini Notebook on July 16, 2026. The free version takes 50 sources per notebook, and Google AI Pro at $19.99 a month raises that to 300 ([**lowob** review](https://lowob.com/synapse/tools/notebooklm/), [Google help](https://support.google.com/notebooklm/answer/16206563)) |
| Prices (groundcontrol) | Claude: $20 a month, or $17 on annual billing ($200). ChatGPT Go: $8 a month, and it may include ads. Perplexity: from $17 a month billed yearly ([Claude](https://lowob.com/synapse/tools/claude/), [ChatGPT](https://lowob.com/cortex/tools/chatgpt/), [Perplexity](https://lowob.com/synapse/tools/perplexity/)). Elicit: $75 a user a month ([groundcontrol tools](https://lowob.com/research/ground-control/tools/)). Gemini Notebook (formerly NotebookLM): free, with higher limits from $4.99 a month on Google AI Plus ([**lowob** review](https://lowob.com/synapse/tools/notebooklm/)) |
| Cost to run | A chat plan covers it. Cost rises with source length |

## Want this? Copy this skill

If you want to check a draft before it goes out, copy this skill. It lists every factual claim, labels each one Supported, Partly supported, Contradicted or Not in sources, quotes the source line and suggests a fix, and it checks against the sources you supply and nothing else. It's groundcontrol skill 03, unchanged.

```
---
name: fact-check-against-sources
description: "Checks a draft's factual claims against supplied sources only. Lists each claim, labels it Supported, Partly supported, Contradicted or Not in sources, quotes the source line, and suggests a fix. Use before publishing articles, reports, posts, newsletters or sales decks, or when asked to fact-check, verify or source a draft."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/fact-check-against-sources/
---
# Fact-check a draft against sources

Check the draft against the sources the user gives you. Your own memory is not a source.

## Step 1: List the claims
Pull out every checkable claim: numbers, dates, names, quotes, rankings, cause-and-effect statements, "first/only/largest" claims, and anything about what a product or law does. Skip opinions, but note an opinion that is presented as fact.

## Step 2: Check each claim
For each claim, search the sources. Give one label:
- **Supported:** a source says the same thing. Quote the line.
- **Partly supported:** a source supports part of it, or the draft rounds, generalizes or drops a condition. Quote the line and say what differs.
- **Contradicted:** a source says something different. Quote it.
- **Not in sources:** nothing provided covers it. Do not guess whether it is true.

Watch for: wrong year, wrong unit, a percent turned into "most", a forecast stated as fact, a quote attributed to the wrong person, an old number presented as current.

## Step 3: Suggest fixes
For anything not Supported, give the smallest edit that makes the sentence true to the sources, or suggest cutting it. If the user allows outside checking, say which claims are worth looking up and what to search for, but keep those separate from the source-based result.

## Output
A table: # / claim / label / source and quote / fix. Then a one-line verdict: how many claims, how many need work, and the single riskiest one.
```

## Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `fact-check-against-sources`, ZIP the folder, and upload it under Plugins (Add, then Upload plugin), or under Customize > Skills if your sidebar still shows that. This needs code execution turned on. Menu names move, so check Claude's current help article.
- **Claude Code:** save it to `.claude/skills/fact-check-against-sources/SKILL.md` in a project, or `~/.claude/skills/fact-check-against-sources/SKILL.md` for every project. Then type `/fact-check-against-sources`.
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered. Which ChatGPT plans include skills is not confirmed as of December 20, 2026.
- **First message:** Paste the draft and your sources (label them S1, S2 and so on), then: "Fact-check this draft against these sources only."

## What you should see

Tested by **lowob** on December 20, 2026, by following the skill text exactly on the sample below. The draft is made up, written to contain errors, and so are its two sources (S1, a survey summary, and S2, a press release). The "2026 Main Street Survey" doesn't exist. You can copy the draft and both sources from the [skill's groundcontrol page](https://lowob.com/research/ground-control/skills/fact-check-against-sources/) and run it yourself. Your output will differ in wording.

*Input / before:*

> Most small businesses now use AI. According to the 2026 Main Street Survey, 64% of owners use an AI tool every week, up from 30% in 2024. The survey's lead author, Dana Ortiz, called it "the fastest change we've ever measured." AI use is highest in retail.

*Output / after:*

```
| # | Claim | Label | Source and quote | Fix |
|---|---|---|---|---|
| 1 | Most small businesses now use AI. | Partly supported | S1: "46% said they used an AI tool at least weekly" | 46% weekly is not "most". Try "Nearly half of small business owners use AI weekly." |
| 2 | 64% of owners use an AI tool every week in 2026. | Contradicted | S1: "46% said they used an AI tool at least weekly" | Change 64% to 46%, and "every week" to "at least weekly". |
| 3 | Up from 30% in 2024. | Supported | S1: "compared with 30% in 2024" | None. |
| 4 | Lead author Dana Ortiz said the quote. | Contradicted | S2: "said research director Sam Lee" | Attribute to Sam Lee, research director. |
| 5 | Quote: "the fastest change we've ever measured." | Partly supported | S2: "This is the fastest shift in tool use we have recorded" | Use the exact wording from S2. |
| 6 | AI use is highest in retail. | Contradicted | S1: "highest among professional services firms (58%)" | Change to professional services (58%). |
| 7 | The survey is called the "2026 Main Street Survey". | Not in sources | Neither source names the survey. | Confirm the name with the publisher or cut it. |

Verdict: 7 claims, 6 need work. Riskiest: #4, a quote attributed to the wrong person.
```

It found seven claims, six of which needed work. The line that shows why the skill is worth running is the one where it caught a quote credited to the wrong person.

![A real before and after for this skill.](https://lowob.com/assets/agents/fact-check-a-draft-against-sources-3.svg)

A wrong number, caught with a quote

Text version of this visual

1. Before (A claim): "64% of owners use an AI tool every week."
2. After (Checked claim): Contradicted. Source: "46% said they used an AI tool at least weekly." Fix: change 64% to 46%.
3. Change: Found a wrong number
4. Change: Quoted the source line
5. Change: Suggested the fix

## Make it yours

1. Add your house rules for numbers, for example 'always give the year and the base (n=) with a percent'.
2. For regulated topics, add: 'Flag any claim about returns, health outcomes or legal effect even if Supported, for a human check.'
3. If you allow web lookups, add a final section: 'Claims worth checking outside the sources' with search terms, kept apart from the table.
4. Use it with the humanize skill: fact-check first, then rewrite, then fact-check the rewrite.
5. The `description`: add the trigger words your team actually types, so the skill loads when it should.

## When it goes wrong

What usually goes wrong is a Supported label that came from memory, with no quote. The one-line fix is to say: "Every Supported label needs a quote from my sources. Re-check." It can also miss claims hidden in adjectives, like "the leading" or "the first". Ask for a second pass for superlatives and "only, first, largest" words.

## What counts as a claim?

A claim is anything a reader could check, which means numbers, dates, names, quotes, rankings, cause-and-effect statements, "first, only, largest" claims and anything about what a product or law does. It skips opinions, but it does note an opinion dressed up as fact. In the sample, "Most small businesses now use AI" reads like a general remark, but it's a claim about a number, and the source only gets to 46% using it weekly.

## How do the four labels work?

Every claim gets exactly one of them.

| Label | Means | What the skill adds |
| --- | --- | --- |
| Supported | A source says the same thing | The quoted line |
| Partly supported | A source backs part of it, or the draft rounds or drops a condition | The line and what differs |
| Contradicted | A source says something different | The quoted line |
| Not in sources | Nothing provided covers it | No guess either way |

![Every claim gets a label and a quote from your sources](https://lowob.com/assets/agents/fact-check-a-draft-against-sources-1.svg)

Every claim gets a label and a quote from your sources

Text version of this visual

1. Input: Draft + sources
2. Agent step: List every claim
3. Agent step: Compare each to the sources
4. Agent step: Label + quote + suggest fix
5. Person approves: You decide each change
6. Output: Claim table

## How do you check a number or a quote?

The usual slips to watch for are a wrong year, a wrong unit, a percent turned into "most", a forecast stated as fact, a quote credited to the wrong person and an old number shown as current. In the sample, the draft said 64% where the source said 46%, and the suggested fix turned "most" into "nearly half". The fix is the smallest edit that makes the sentence true to the sources, or else you cut it.

## What if the sources disagree?

The table should say so and not pick one. If two sources give different figures, label the claim against each and name the difference, such as a different year or a different definition, and then a person decides which source to trust. The skill doesn't break the tie by itself.

## How do you check a PDF or a long source?

Paste in the relevant pages as text, and ask for the quote before the label. If you build on Anthropic's API, its Citations feature can return exact passages and page numbers for PDFs, but it can't cite scanned PDFs without extractable text. For those, run OCR first or type out the lines you need.

## What can't this skill catch?

It can't catch anything your sources don't cover, so a claim that's wrong but absent from them comes back as "Not in sources" and not as an error. It also can't tell you that a source itself is wrong. If you allow outside lookups, keep them in a separate list and out of the table.

## How do you log what was checked?

Keep the table with the draft, including the claims, labels, quotes and the verdict line, because that's your record of what was checked and by whom (see [the AI audit trail checklist](https://lowob.com/research/ai-audit-trail-checklist/)). At Quillmoor, **lowob**'s made-up 12-person company, the marketing lead checks a customer-facing stats page against the survey summary and the press release before publishing, and files the table with the page.

![The five parts of this agent and which ones it uses.](https://lowob.com/assets/agents/fact-check-a-draft-against-sources-2.svg)

The five parts of this agent

Text version of this visual

1. Model, used. A chat model compares claims to sources.
2. Instructions, used. "Use only the sources."
3. Skills, used. fact-check-against-sources
4. Tools, not used
5. Memory, not used

## Where does a person step in?

A person goes through the table and decides every change, and the skill never edits the live page. Run it before you publish, and again on any rewrite. For the step before this one, see [research with citations](https://lowob.com/research/agents/research-with-citations/).

![What the agent does alone, what a person approves, and what it never does.](https://lowob.com/assets/agents/fact-check-a-draft-against-sources-4.svg)

The skill labels claims; a person changes the draft

Text version of this visual

1. Runs alone: Read draft and sources: Read only
2. Runs alone: Label each claim: Shows the quote
3. Needs a person: Apply the fixes: Editor
4. Never: Mark Supported without a quote: No quote, no label
5. Never: Use facts outside the sources: Unchecked
6. Rule: No quote, no Supported.

## What lowob would do

1. Gather the sources a draft rests on, and label them S1, S2 and so on.
2. Paste the draft and run the skill.
3. Read the riskiest claim first, then every row that isn't Supported.
4. Apply or reject each fix yourself.
5. Save the table with the draft.

If you'd like a checked-before-published routine for your team, [book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse). It starts with a free one-hour consultation, and a tooling audit starts at $1,000.

## Common questions

### Can AI fact-check itself?

Not reliably. Anthropic advises asking for quotes and retracting any claim with none.

### Does it use the internet?

Not unless you connect a tool and say so. The default is your sources only.

### What about scanned PDFs?

The Claude Citations feature can't cite scanned PDFs without extractable text.

### Do I still need an editor?

Yes. The editor decides what to change.

In this series · **lowob** AGENTS · Module 2: Content skills

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [How to humanize AI drafts without changing the facts](https://lowob.com/research/agents/humanize-ai-drafts/) Content skills
- [How to make AI write in your brand voice (voice card + skill)](https://lowob.com/research/agents/write-in-your-brand-voice/) Content skills
- [How to research with AI and get citations you can check](https://lowob.com/research/agents/research-with-citations/) Content skills
- [How to write a content brief with AI (copy this skill)](https://lowob.com/research/agents/write-a-content-brief/) Content skills
- [How to outline an article from search data (copy this skill)](https://lowob.com/research/agents/outline-from-search-data/) Content skills
- [How to draft long-form content with AI, one section at a time](https://lowob.com/research/agents/draft-long-form-in-sections/) Content skills
- [How to tighten a draft with AI (and keep every fact)](https://lowob.com/research/agents/edit-and-tighten-a-draft/) Content skills
- [How to turn one article into five social posts with AI](https://lowob.com/research/agents/repurpose-one-article-into-five-posts/) Content skills
- [How to write a newsletter from your notes with AI](https://lowob.com/research/agents/write-the-newsletter/) Content skills
- [How to write video and podcast scripts from your articles with AI](https://lowob.com/research/agents/write-video-and-podcast-scripts/) Content skills
- [How to make charts from a draft with AI (without inventing data)](https://lowob.com/research/agents/make-charts-and-visuals-from-a-draft/) Content skills

## Next move

Find the last thing you published with numbers in it, put its sources next to it and run the check. If several claims come back as anything other than Supported, bring the table to a call so you can figure out where they're slipping through.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-fact-check-a-draft-against-sources) Starts with a free one-hour consultation.

## Sources

- [Agent Skills specification](https://agentskills.io/specification)
- [Claude help: upload a skill](https://support.claude.com/en/articles/12512180)
- [Claude Code docs: skills](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- [Anthropic: reduce hallucinations](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations)
- [Anthropic: citations](https://platform.claude.com/docs/en/build-with-claude/citations)
- [Google: creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- [Google: using generative AI content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content)
- [Google help: Gemini Notebook](https://support.google.com/notebooklm/answer/16206563)
- [**lowob**: Claude](https://lowob.com/synapse/tools/claude/)
- [**lowob**: ChatGPT](https://lowob.com/cortex/tools/chatgpt/)
- [**lowob**: Perplexity](https://lowob.com/synapse/tools/perplexity/)
- [**lowob**: Gemini Notebook](https://lowob.com/synapse/tools/notebooklm/)
- [**lowob**: groundcontrol tools](https://lowob.com/research/ground-control/tools/)
- [**lowob**: AI content editorial guardrails](https://lowob.com/research/ai-content-editorial-guardrails/)
- [**lowob**: AI audit trail checklist](https://lowob.com/research/ai-audit-trail-checklist/)
- [**lowob**: research and citations stack](https://lowob.com/cortex/stack/research-and-citations/)
- [**lowob**: writing and research assistants](https://lowob.com/synapse/stack/writing-and-research-assistants/)

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). How to fact-check an AI draft against your sources. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/fact-check-a-draft-against-sources/](https://lowob.com/research/agents/fact-check-a-draft-against-sources/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Linked the full sample so you can run the test yourself, and corrected how the first claim in it is described.
- December 23, 2026: Added the cheapest paid plan for Gemini Notebook, Google AI Plus at $4.99 a month.
- December 23, 2026: Corrected the price and source limits for Gemini Notebook, formerly NotebookLM.
- December 20, 2026: First published.
