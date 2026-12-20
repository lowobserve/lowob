# How to fact-check an AI draft against your sources

Source: https://lowob.com/research/agents/fact-check-a-draft-against-sources/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Growth

> Summary: Copy a skill that checks every claim in a draft against your sources, labels each one and quotes the line. It never uses outside facts.

<section id="answer">

**To fact-check a draft, list every factual claim, check each against the sources you supplied, label it Supported, Partly supported, Contradicted or Not in sources, and quote the line that proves it. The skill below does that and uses only your sources, never its own memory. Nothing counts as Supported without a quote.**

</section>

**IN SHORT:** A fact-check is a table: each claim, a label, the source line and the smallest fix. It only knows what you gave it, so a claim it can't find is marked "Not in sources" instead of being guessed at.

## Key facts

| Fact | Detail |
|---|---|
| What a skill is | A folder holding a `SKILL.md` file, plus optional folders for scripts and references ([Agent Skills spec](https://agentskills.io/specification)) |
| How to install this one | claude.ai: ZIP the folder and upload it under Customize > Skills ([Claude help](https://support.claude.com/en/articles/12512180)). Claude Code: `.claude/skills/<name>/SKILL.md` or `~/.claude/skills/<name>/SKILL.md` ([Claude Code docs](https://code.claude.com/docs/en/skills)). ChatGPT describes skills as reusable workflows ([OpenAI Academy](https://openai.com/academy/skills)); which plans include them is not confirmed as of December 20, 2026 |
| Can the model check itself? | Not reliably on its own. Anthropic advises letting it admit uncertainty, pulling word-for-word quotes first, citing each claim and retracting any claim with no quote ([Anthropic docs](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations)) |
| Claude's Citations feature | Returns the exact supporting passages and cites PDFs by page number. Scanned PDFs without extractable text can't be cited ([Anthropic docs](https://platform.claude.com/docs/en/build-with-claude/citations)) |
| Original information | Google's helpful-content self-test asks whether the content gives original information, reporting, research or analysis, and whether pages carry a byline where one might be expected ([Google Search Central](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)) |
| AI use and spam | Google doesn't say AI-written content is penalized. Pages made without added value may break its scaled content policy ([Google: AI content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content)) |
| NotebookLM | Google's help page now describes the product as Gemini Notebook. The name and per-notebook source limits are not confirmed as of December 20, 2026 ([Google help](https://support.google.com/notebooklm/answer/16206563)) |
| Prices (groundcontrol) | Claude: $20 a month, or $17 on annual billing ($200). ChatGPT: $8 a month. Perplexity: from $17 a month billed yearly ([Claude](https://lowob.com/synapse/tools/claude/), [ChatGPT](https://lowob.com/cortex/tools/chatgpt/), [Perplexity](https://lowob.com/synapse/tools/perplexity/)). Elicit: $75 a user a month ([groundcontrol directory](https://lowob.com/research/ground-control/directory/)). NotebookLM: free plan, paid price not published ([NotebookLM](https://lowob.com/synapse/tools/notebooklm/)) |
| Cost to run | A chat plan covers it. Cost rises with source length |

## Want this? Copy this skill

Want to check a draft before it goes out? Copy this skill. It lists every factual claim, labels each Supported, Partly supported, Contradicted or Not in sources, quotes the source line and suggests a fix. It checks against the sources you supply, nothing else. It's groundcontrol skill 03, unchanged.

````markdown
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
````

## Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `fact-check-against-sources`, ZIP the folder, and upload it at Customize > Skills > + > "Upload a skill". This needs code execution turned on. Menu names move, so check Claude's current help article.
- **Claude Code:** save it to `.claude/skills/fact-check-against-sources/SKILL.md` in a project, or `~/.claude/skills/fact-check-against-sources/SKILL.md` for every project. Then type `/fact-check-against-sources`.
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered. Which ChatGPT plans include skills is not confirmed as of December 20, 2026.
- **First message:** Paste the draft and your sources (label them S1, S2 and so on), then: "Fact-check this draft against these sources only."

## What you should see

Tested by **lowob** on December 20, 2026, by following the skill text exactly on the sample below. The draft is made up, written to contain errors, and so are its two sources (S1, a survey summary, and S2, a press release). The "2026 Main Street Survey" doesn't exist. Your output will differ in wording.

*Input / before:*
> Most small businesses now use AI. According to the 2026 Main Street Survey, 64% of owners use an AI tool every week, up from 30% in 2024. The survey's lead author, Dana Ortiz, called it "the fastest change we've ever measured." AI use is highest in retail.

*Output / after:*
```text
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

Seven claims, six needing work. One line shows the skill earning its keep: it caught a quote credited to the wrong person.

Visual: A wrong number, caught with a quote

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

The usual failure is a Supported label from memory, with no quote. The one-line fix is to say: "Every Supported label needs a quote from my sources. Re-check." A second failure is that it misses claims hidden in adjectives, like "the leading" or "the first". Ask for a second pass for superlatives and "only, first, largest" words.

## What counts as a claim?

Anything a reader could check: numbers, dates, names, quotes, rankings, cause-and-effect statements, "first, only, largest" claims and anything about what a product or law does. Opinions are skipped, but an opinion dressed as fact gets noted. In the sample, "Most small businesses now use AI" looks like a statistic and is really a rounding of a number.

## How do the four labels work?

Each claim gets exactly one.

| Label | Means | What the skill adds |
|---|---|---|
| Supported | A source says the same thing | The quoted line |
| Partly supported | A source backs part of it, or the draft rounds or drops a condition | The line and what differs |
| Contradicted | A source says something different | The quoted line |
| Not in sources | Nothing provided covers it | No guess either way |

Visual: Every claim gets a label and a quote from your sources

1. Input: Draft + sources
2. Agent step: List every claim
3. Agent step: Compare each to the sources
4. Agent step: Label + quote + suggest fix
5. Person approves: You decide each change
6. Output: Claim table

## How do you check a number or a quote?

Watch for the usual slips: a wrong year, a wrong unit, a percent turned into "most", a forecast stated as fact, a quote credited to the wrong person, an old number shown as current. In the sample, the draft's 64% became 46% in the source, and "most" became "nearly half". The fix is the smallest edit that makes the sentence true to the sources, or a cut.

## What if the sources disagree?

Say so in the table instead of picking one. If two sources give different figures, label the claim against each and name the difference, such as a different year or a different definition. Then a person decides which source to trust. The skill doesn't break the tie by itself.

## How do you check a PDF or a long source?

Paste the relevant pages as text, and ask for the quote before the label. Anthropic's Citations feature, if you build on its API, can return exact passages and page numbers for PDFs, but it can't cite scanned PDFs without extractable text. For those, run OCR first or type out the lines you need.

## What can't this skill catch?

Anything your sources don't cover. A claim that's wrong but absent from your sources comes back as "Not in sources", not as an error. The skill also can't tell you a source itself is wrong. If you allow outside lookups, keep them in a separate list, not in the table.

## How do you log what was checked?

Keep the table with the draft: the claims, labels, quotes and the verdict line. That's your record of what was checked and by whom. See [the AI audit trail checklist](https://lowob.com/research/ai-audit-trail-checklist/). At Quillmoor, **lowob**'s made-up 12-person company, the marketing lead checks a customer-facing stats page against the survey summary and the press release before publishing, and files the table with the page.

Visual: The five parts of this agent

1. Model, used. A chat model compares claims to sources.
2. Instructions, used. "Use only the sources."
3. Skills, used. fact-check-against-sources
4. Tools, not used
5. Memory, not used

## Where does a person step in?

A person reviews the table and decides every change. The skill never edits the live page. Run it before you publish, and again on any rewrite. For the step before this one, see [research with citations](https://lowob.com/research/agents/research-with-citations/).

Visual: The skill labels claims; a person changes the draft

1. Runs alone: Read draft and sources: Read only
2. Runs alone: Label each claim: Shows the quote
3. Needs a person: Apply the fixes: Editor
4. Never: Mark Supported without a quote: No quote, no label
5. Never: Use facts outside the sources: Unchecked
6. Rule: No quote, no Supported.

## What we'd do

1. Gather the sources a draft rests on, and label them S1, S2 and so on.
2. Paste the draft and run the skill.
3. Read the riskiest claim first, then every row that isn't Supported.
4. Apply or reject each fix yourself.
5. Save the table with the draft.

If you'd like a checked-before-published routine for your team, [book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse). Engagements start from a fixed scope.

## Common questions

### Can AI fact-check itself?

Not reliably. Anthropic advises asking for quotes and retracting any claim with none.

### Does it use the internet?

Not unless you connect a tool and say so. The default is your sources only.

### What about scanned PDFs?

The Claude Citations feature can't cite scanned PDFs without extractable text.

### Do I still need an editor?

Yes. The editor decides what to change.

## Sources

- [Agent Skills specification](https://agentskills.io/specification)
- [Claude help: upload a skill](https://support.claude.com/en/articles/12512180)
- [Claude Code docs: skills](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- [Anthropic: reduce hallucinations](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations)
- [Anthropic: citations](https://platform.claude.com/docs/en/build-with-claude/citations)
- [Google: creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- [Google: using generative AI content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content)
- [Google help: NotebookLM](https://support.google.com/notebooklm/answer/16206563)
- [lowob: Claude](https://lowob.com/synapse/tools/claude/)
- [lowob: ChatGPT](https://lowob.com/cortex/tools/chatgpt/)
- [lowob: Perplexity](https://lowob.com/synapse/tools/perplexity/)
- [lowob: NotebookLM](https://lowob.com/synapse/tools/notebooklm/)
- [lowob: groundcontrol directory](https://lowob.com/research/ground-control/directory/)
- [lowob: AI content editorial guardrails](https://lowob.com/research/ai-content-editorial-guardrails/)
- [lowob: AI audit trail checklist](https://lowob.com/research/ai-audit-trail-checklist/)
- [lowob: research and citations stack](https://lowob.com/cortex/stack/research-and-citations/)
- [lowob: writing and research assistants](https://lowob.com/synapse/stack/writing-and-research-assistants/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [How to use AI for content without losing the evidence or your voice](https://lowob.com/research/ai-content-editorial-guardrails/)
- [AI Audit Trail Checklist: What to Log for Every AI Decision](https://lowob.com/research/ai-audit-trail-checklist/)
- [The Best AI Writing and Research Assistants for 2027](https://lowob.com/synapse/stack/writing-and-research-assistants/)
- [Research and citations tools for a personal OS](https://lowob.com/cortex/stack/research-and-citations/)
- [Claude Review (2027)](https://lowob.com/synapse/tools/claude/)
