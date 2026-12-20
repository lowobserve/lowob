# How to draft long-form content with AI, one section at a time

Source: https://lowob.com/research/agents/draft-long-form-in-sections/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Growth

> Summary: Copy a skill that drafts a long article one section at a time from your outline and facts, flags gaps instead of guessing, and avoids repeats.

<section id="answer">

**To draft a long article with AI, work one section per turn from an approved outline and a numbered fact sheet, check each section, and keep a running list of what's already been said. The skill below does that: it writes one section, shows which facts it used, flags every gap instead of filling it, and waits for your go-ahead before the next.**

</section>

**IN SHORT:** One big prompt makes a long draft that repeats itself and invents details. One section per turn lets you check each piece, and the fact numbers tell an editor where every sentence came from.

## Key facts

| Fact | Detail |
|---|---|
| What a skill is | A folder holding a `SKILL.md` file, plus optional folders for scripts and references ([Agent Skills spec](https://agentskills.io/specification)) |
| How to install this one | claude.ai: ZIP the folder and upload it under Customize > Skills ([Claude help](https://support.claude.com/en/articles/12512180)). Claude Code: `.claude/skills/<name>/SKILL.md` or `~/.claude/skills/<name>/SKILL.md` ([Claude Code docs](https://code.claude.com/docs/en/skills)). ChatGPT describes skills as reusable workflows ([OpenAI Academy](https://openai.com/academy/skills)); which plans include them is not confirmed as of December 20, 2026 |
| Is AI-drafted content penalized? | Google doesn't say AI-written content is penalized. Many pages made without adding value may break its policy on scaled content abuse ([Google: AI content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content)) |
| Scaled content abuse | Many pages made mainly to manipulate rankings, typically large amounts of unoriginal content. Violations can mean lower rank, removal or a manual action ([Google: spam policies](https://developers.google.com/search/docs/essentials/spam-policies)) |
| Helpful content | Google's self-test asks for original information, reporting, research or analysis, and warns of content that sends readers back to search ([Google Search Central](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)) |
| Made-up claims | Anthropic advises letting the model say it doesn't know, pulling quotes first and retracting any claim with no quote ([Anthropic docs](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations)) |
| Sample facts | Google primarily finds pages through links from other pages ([SEO starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)). A sitemap file holds up to 50,000 URLs or 50MB uncompressed ([Google: build a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)) |
| Context and output limits | Anthropic lists a 1 million token context and 128,000 maximum output for its latest models ([Anthropic models overview](https://platform.claude.com/docs/en/about-claude/models/overview)) |
| Prices (groundcontrol) | Claude: $20 a month, or $17 on annual billing ($200). ChatGPT: $8 a month ([Claude](https://lowob.com/synapse/tools/claude/), [ChatGPT](https://lowob.com/cortex/tools/chatgpt/)). Notion AI: $20 a seat a month ([Notion AI](https://lowob.com/synapse/tools/notion-ai/)). Writesonic GEO: $79 a month, billed yearly ([groundcontrol directory](https://lowob.com/research/ground-control/directory/)). Jasper: a price is listed but hasn't been checked, so **lowob** doesn't print it |

## Want this? Copy this skill

Want a long article that doesn't repeat itself or invent details? Copy this skill. It drafts one section per turn from your outline and fact sheet, shows which facts it used, flags every gap instead of filling it, and keeps a running list so sections don't repeat. It's a new skill from **lowob**, and it passed the reference validator (agentskills validate) on December 20, 2026.

````markdown
---
name: draft-long-form-in-sections
description: "Drafts a long article one section at a time from an approved outline and a fact sheet, so each section is checked before the next starts. Uses only the supplied facts, carries a running list of terms and claims already used so sections do not repeat, and flags every gap instead of filling it. Use when writing a long article, guide or report from an outline, or when a single-pass draft gets repetitive or invents details."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
---
# Draft long-form in sections

## Input
1. The outline (H1, H2s, what each must contain).
2. The fact sheet: numbered facts, each with its source. Facts are the only source of claims.
3. Voice rules, if any (a voice card or three sample sentences).

## How to work
Write ONE section per turn. After each section, stop and show:
- The section text.
- "Facts used": the fact numbers.
- "Gaps": anything the outline asked for that no fact covers. Do not fill a gap with a guess; write "[NEEDS: ...]" in the text where it belongs.
- "Already said": a running list of definitions, numbers and examples used so far. Never repeat one unless the outline asks.
Then wait for "next", "revise: ..." or "skip".

## Rules for each section
- Open with the point. 120 to 250 words unless the outline says otherwise.
- Every number, date, name and price comes from a numbered fact. Put the fact number in brackets after the sentence, for example [F4]. These are removed before publishing.
- No new examples, quotes or statistics that are not in the fact sheet.
- Do not write an intro or conclusion until asked.
- End each section with a sentence that leads to the next heading only if it adds meaning; otherwise stop.

## Final pass (when the user says "assemble")
Join the sections, remove the brackets, list every "[NEEDS: ...]" still open, and report the total word count.
````

## Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `draft-long-form-in-sections`, ZIP the folder, and upload it at Customize > Skills > + > "Upload a skill". This needs code execution turned on. Menu names move, so check Claude's current help article.
- **Claude Code:** save it to `.claude/skills/draft-long-form-in-sections/SKILL.md` in a project, or `~/.claude/skills/draft-long-form-in-sections/SKILL.md` for every project. Then type `/draft-long-form-in-sections`.
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered. Which ChatGPT plans include skills is not confirmed as of December 20, 2026.
- **First message:** Paste the outline and a numbered fact sheet, then: "Draft section 1." After each section say "next" or "revise: ...".

## What you should see

Tested by **lowob** on December 20, 2026, with the skill text followed exactly, on facts read from Google's own pages. Only one section was run, so no claim is made about time saved. Your output will differ in wording.

*Input (section 1 of an outline: "How does Google find a new page?"; must cover how pages are found, whether a sitemap is needed, and how long indexing takes):*
```text
F1: Google primarily finds pages through links from other pages it already crawled. (Google SEO starter guide)
F2: Sitemaps can help, but they aren't required. (Google SEO starter guide)
F3: A sitemap file holds up to 50,000 URLs or 50MB uncompressed. (Google sitemap docs)
```
*Output:*
```text
Google mostly finds a new page by following a link to it from a page it already knows [F1]. A page that no other page links to has no path for that kind of discovery [F1]. A sitemap can help Google spot pages, but you don't need one [F2]. If you use one, a single file holds up to 50,000 URLs or 50MB uncompressed, so larger sites split theirs into several files [F3]. [NEEDS: how long indexing usually takes; no fact supplied.]

Facts used: F1, F2, F3
Gaps: indexing time (outline asked for it; no fact)
Already said: Google finds pages mainly through links; sitemaps are optional; the 50,000 URL / 50MB limit
Waiting for: next, revise: ..., or skip
```

Notice what it did with the missing fact. The outline asked for how long indexing takes, no fact covered it, and the skill left a visible [NEEDS] marker instead of guessing a time. The facts-used line lets an editor check each sentence against its source in seconds.

## Make it yours

1. Set a word range per section (the skill says 120 to 250).
2. Add your voice card under the facts (see the brand voice piece).
3. Add "never use these words" for your banned list (see the humanize piece).
4. The `description`: add trigger words like "write the article".

## When it goes wrong

The usual failure is sections that start repeating the same definition or example. The one-line fix is to tell it that "Already said" is binding, and to paste the list back at the start of a new chat if the thread gets long.

## Why does one-prompt drafting go wrong?

A single long draft tends to repeat itself and drift, and you can't check 2,000 words at a glance. The model fills gaps with plausible details, and they sit unmarked in the middle of the text. Anthropic lists a 1 million token context and 128,000 tokens of output for its latest models, so length isn't the limit. Checking is. A check per section is still the wiser design.

Visual: One section, one check, then the next

1. Input: Outline + numbered facts
2. Agent step: Draft one section
3. Agent step: Show facts used, gaps, already said
4. Person approves: You approve or revise
5. Agent step: Next section (loop)
6. Output: Assembled draft

## What do you need before section 1?

Three inputs. The outline: the H1, the H2s and what each must contain. The fact sheet: numbered facts, each with its source, and the only source of claims. And voice rules if you have them, a card or three sample sentences. At Quillmoor, **lowob**'s made-up 12-person company, the marketing lead hands over the outline and a fact sheet and approves each section before the next. The brief and outline come from the earlier steps, [write a content brief](https://lowob.com/research/agents/write-a-content-brief/) and outline from search data.

## How does the section loop work?

One section per turn, then a stop. Each turn has the same shape.

| Step | What the skill does | What you check |
|---|---|---|
| Write | 120 to 250 words, opening with the point | Does it say what the outline asked? |
| Facts used | Lists the fact numbers | Does each sentence match its fact? |
| Gaps | Lists what no fact covers | Do you have the missing fact? |
| Already said | Keeps a running list | Is anything repeated? |
| Wait | Stops for "next", "revise" or "skip" | Your call |

## How do fact IDs keep the draft honest?

Every number, date, name and price comes from a numbered fact, and the sentence carries its number in brackets, like [F4]. The brackets come out before publishing. An editor checking a sentence looks up one fact, not the whole web. In the sample, three facts (F1 to F3) from Google's pages produced a four-sentence section plus one open gap, and each sentence traced to one of them.

## How do you handle gaps?

A gap becomes a visible [NEEDS: ...] marker in the text, never a guess. At the end, the assemble step lists every marker still open. Fill each one with a fact and a source, or cut the line.

## How do you avoid repeats?

The "Already said" list records the definitions, numbers and examples used so far, and the skill won't reuse them unless the outline asks. Long threads can lose this list, so paste it back at the start of a fresh chat.

Visual: The five parts of this agent

1. Model, used. A model with a long context.
2. Instructions, used. Outline, voice rules.
3. Skills, used. draft-long-form-in-sections
4. Tools, not used
5. Memory, used. The running "already said" list in the chat.

## How do you assemble the final draft?

Say "assemble". The skill joins the sections, removes the brackets, lists every [NEEDS] still open and reports the word count. It writes no intro or conclusion until you ask. Then run the tighten and fact-check steps. See [fact-check a draft against sources](https://lowob.com/research/agents/fact-check-a-draft-against-sources/).

Cost grows with each section, because every turn re-reads the outline, the facts and the earlier sections. As an illustration only, assume 3,000 tokens of outline and facts and 400 tokens per section. Eight turns then read about 35,000 input tokens and write about 3,200. At Claude Sonnet 5.5 prices of $2 in and $10 out per million tokens, that's roughly 10 cents ([Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing)). Your numbers will differ, so run the sum with your own sizes.

## Where does a person step in?

A person approves each section and the final assembly. The skill never publishes. On the spam question: Google's concern is mass-producing pages with no added value, which a one-article, fact-checked process is not.

Visual: The skill drafts each section; a person approves each one

1. Runs alone: Draft a section from facts: Facts only
2. Needs a person: Approve each section: Editor
3. Needs a person: Fill a [NEEDS] gap: Only a person can
4. Never: Add facts not in the sheet: Invented claims
5. Rule: Gaps stay visible until a person fills them.

## What we'd do

1. Take one approved outline and write its facts as a numbered list with sources.
2. Run section 1 and check every sentence against its fact number.
3. Fill or cut each [NEEDS] marker before you say "next".
4. After the last section, say "assemble" and read the open-gaps list.
5. Run a fact-check on the assembled draft before it goes anywhere.

If you'd like a drafting routine your team can run weekly, [book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse). Engagements start from a fixed scope.

## Common questions

### Can the model write the whole article in one go?

It can, but long single drafts tend to repeat and drift. Sections let you check each one.

### How long can a context be?

Anthropic lists a 1 million token context and 128,000 maximum output for its latest models. A check per section is still wiser.

### Is AI-drafted content a spam risk?

Only if you mass-produce pages with no added value. Google's policy targets scaled content abuse, not AI as such.

### What is a fact sheet?

A numbered list of facts, each with its source. **lowob**'s research-with-citations piece shows how to build one.

## Sources

- [Agent Skills specification](https://agentskills.io/specification)
- [Claude help: upload a skill](https://support.claude.com/en/articles/12512180)
- [Claude Code docs: skills](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- [Google: using generative AI content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content)
- [Google: spam policies](https://developers.google.com/search/docs/essentials/spam-policies)
- [Google: creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- [Google: SEO starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- [Google: build a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- [Anthropic: reduce hallucinations](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations)
- [Anthropic: models overview](https://platform.claude.com/docs/en/about-claude/models/overview)
- [Anthropic: pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- [lowob: Claude](https://lowob.com/synapse/tools/claude/)
- [lowob: ChatGPT](https://lowob.com/cortex/tools/chatgpt/)
- [lowob: Notion AI](https://lowob.com/synapse/tools/notion-ai/)
- [lowob: groundcontrol directory](https://lowob.com/research/ground-control/directory/)
- [lowob: AI content editorial guardrails](https://lowob.com/research/ai-content-editorial-guardrails/)
- [lowob: content with a job](https://lowob.com/research/content-with-a-job/)
- [lowob: writing and research assistants](https://lowob.com/synapse/stack/writing-and-research-assistants/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [How to use AI for content without losing the evidence or your voice](https://lowob.com/research/ai-content-editorial-guardrails/)
- [The Best AI Writing and Research Assistants for 2027](https://lowob.com/synapse/stack/writing-and-research-assistants/)
- [Content With a Job](https://lowob.com/research/content-with-a-job/)
- [Claude Review (2027)](https://lowob.com/synapse/tools/claude/)
