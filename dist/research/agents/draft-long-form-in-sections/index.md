# How to draft long-form content with AI, one section at a time

Source: https://lowob.com/research/agents/draft-long-form-in-sections/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Growth

> Summary: Copy a skill that drafts a long article one section at a time from your outline and facts, flags gaps instead of guessing, and avoids repeats.

**To draft a long article with AI, work one section per turn from an approved outline and a numbered fact sheet, check each section, and keep a running list of what's already been said. The skill below does that: it writes one section, shows which facts it used, flags every gap instead of filling it, and waits for your go-ahead before the next.**

**IN SHORT:** If you ask for the whole article in one big prompt, you get a long draft that repeats itself and invents details. Doing one section per turn lets you check each piece, and the fact numbers tell an editor where every sentence came from.

## Key facts

| Fact | Detail |
| --- | --- |
| What a skill is | A folder holding a `SKILL.md` file, plus optional folders for scripts and references ([Agent Skills spec](https://agentskills.io/specification)) |
| How to install this one | claude.ai: ZIP the folder and upload it under Plugins, or under Customize > Skills if your sidebar still shows that ([Claude help](https://support.claude.com/en/articles/12512180)). Claude Code: `.claude/skills/<name>/SKILL.md` or `~/.claude/skills/<name>/SKILL.md` ([Claude Code docs](https://code.claude.com/docs/en/skills)). ChatGPT describes skills as reusable workflows ([OpenAI Academy](https://openai.com/academy/skills)); which plans include them is not confirmed as of December 20, 2026 |
| Is AI-drafted content penalized? | Google doesn't say AI-written content is penalized. Many pages made without adding value may break its policy on scaled content abuse ([Google: AI content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content)) |
| Scaled content abuse | Many pages made mainly to manipulate rankings, typically large amounts of unoriginal content. Violations can mean lower rank, removal or a manual action ([Google: spam policies](https://developers.google.com/search/docs/essentials/spam-policies)) |
| Helpful content | Google's self-test asks for original information, reporting, research or analysis, and warns of content that sends readers back to search ([Google Search Central](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)) |
| Made-up claims | Anthropic advises letting the model say it doesn't know, pulling quotes first and retracting any claim with no quote ([Anthropic docs](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations)) |
| Sample facts | Google primarily finds pages through links from other pages ([SEO starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)). A sitemap file holds up to 50,000 URLs or 50MB uncompressed ([Google: build a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)) |
| Context and output limits | Anthropic lists a 1 million token context and 128,000 maximum output for its latest models ([Anthropic models overview](https://platform.claude.com/docs/en/about-claude/models/overview)) |
| Prices (groundcontrol) | Claude: $20 a month, or $17 on annual billing ($200). ChatGPT Go: $8 a month ([Claude](https://lowob.com/synapse/tools/claude/), [ChatGPT](https://lowob.com/cortex/tools/chatgpt/)). Notion AI: $20 a seat a month ([Notion AI](https://lowob.com/synapse/tools/notion-ai/)). Writesonic GEO: $79 a month, billed yearly ([groundcontrol tools](https://lowob.com/research/ground-control/tools/)). Jasper: $69 a user a month ([groundcontrol tools](https://lowob.com/research/ground-control/tools/)) |

## Want this? Copy this skill

If you want a long article that doesn't repeat itself or invent details, copy this skill. It drafts one section per turn from your outline and fact sheet, shows which facts it used, flags every gap instead of filling it, and keeps a running list so later sections don't go over the same ground. It's a new skill from **lowob**, and it passed the reference validator (agentskills validate) on December 20, 2026.

```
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
```

## Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `draft-long-form-in-sections`, ZIP the folder, and upload it under Plugins (Add, then Upload plugin), or under Customize > Skills if your sidebar still shows that. This needs code execution turned on. Menu names move, so check Claude's current help article.
- **Claude Code:** save it to `.claude/skills/draft-long-form-in-sections/SKILL.md` in a project, or `~/.claude/skills/draft-long-form-in-sections/SKILL.md` for every project. Then type `/draft-long-form-in-sections`.
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered. Which ChatGPT plans include skills is not confirmed as of December 20, 2026.
- **First message:** Paste the outline and a numbered fact sheet, then: "Draft section 1." After each section say "next" or "revise: ...".

## What you should see

Tested by **lowob** on December 20, 2026, with the skill text followed exactly, on facts read from Google's own pages. Only one section was run, so no claim is made about time saved. It came out under the skill's 120 words because only three facts were supplied. Your output will differ in wording.

*Input (section 1 of an outline: "How does Google find a new page?"; must cover how pages are found, whether a sitemap is needed, and how long indexing takes):*

```
F1: Google primarily finds pages through links from other pages it already crawled. (Google SEO starter guide)
F2: Sitemaps can help, but they aren't required. (Google SEO starter guide)
F3: A sitemap file holds up to 50,000 URLs or 50MB uncompressed. (Google sitemap docs)
```

*Output:*

```
Google mostly finds a new page by following a link to it from a page it already knows [F1]. A page that no other page links to has no path for that kind of discovery [F1]. A sitemap can help Google spot pages, but you don't need one [F2]. If you use one, a single file holds up to 50,000 URLs or 50MB uncompressed, so larger sites split theirs into several files [F3]. [NEEDS: how long indexing usually takes; no fact supplied.]

Facts used: F1, F2, F3
Gaps: indexing time (outline asked for it; no fact)
Already said: Google finds pages mainly through links; sitemaps are optional; the 50,000 URL / 50MB limit
Waiting for: next, revise: ..., or skip
```

Look at what it did with the missing fact. The outline asked how long indexing takes and no fact covered it, so the skill left a visible [NEEDS] marker instead of guessing a time. The facts-used line also tells an editor which facts to check the section against.

## Make it yours

1. Set a word range per section (the skill says 120 to 250).
2. Add your voice card under the facts (see [writing in your brand voice](https://lowob.com/research/agents/write-in-your-brand-voice/)).
3. Add "never use these words" for your banned list (see [humanizing AI drafts](https://lowob.com/research/agents/humanize-ai-drafts/)).
4. The `description`: add trigger words like "write the article".

## When it goes wrong

What usually goes wrong is that sections start repeating the same definition or example. The one-line fix is to tell it that "Already said" is binding, and if the thread gets long, to paste the list back at the start of a new chat.

## Why does one-prompt drafting go wrong?

A single long draft tends to repeat itself and drift, and you can't check 2,000 words at a glance. The model also fills gaps with plausible details that sit unmarked in the middle of the text. Anthropic lists a 1 million token context and 128,000 tokens of output for its latest models, so length isn't what limits you. Checking is, which is why a check per section is still the wiser design.

![One section, one check, then the next](https://lowob.com/assets/agents/draft-long-form-in-sections-1.svg)

One section, one check, then the next

Text version of this visual

1. Input: Outline + numbered facts
2. Agent step: Draft one section
3. Agent step: Show facts used, gaps, already said
4. Person approves: You approve or revise
5. Agent step: Next section (loop)
6. Output: Assembled draft

## What do you need before section 1?

You need three things, starting with the outline (the H1, the H2s and what each must contain). Then the fact sheet, which is a numbered list of facts with a source for each and is the only place claims can come from, and voice rules if you have them, either a card or three sample sentences. At Quillmoor, **lowob**'s made-up 12-person company, the marketing lead hands over the outline and a fact sheet and approves each section before the next. The brief and outline come from the earlier steps, [write a content brief](https://lowob.com/research/agents/write-a-content-brief/) and [outline from search data](https://lowob.com/research/agents/outline-from-search-data/).

## How does the section loop work?

It does one section per turn and then stops, and each turn has the same shape.

| Step | What the skill does | What you check |
| --- | --- | --- |
| Write | 120 to 250 words, opening with the point | Does it say what the outline asked? |
| Facts used | Lists the fact numbers | Does each sentence match its fact? |
| Gaps | Lists what no fact covers | Do you have the missing fact? |
| Already said | Keeps a running list | Is anything repeated? |
| Wait | Stops for "next", "revise" or "skip" | Your call |

## How do fact IDs keep the draft honest?

Every number, date, name and price comes from a numbered fact, and the sentence carries that fact's number in brackets, like [F4], which you take out before publishing. That way an editor checking a sentence only has to look up one fact instead of the whole web. In the sample, three facts (F1 to F3) from Google's pages produced a four-sentence section plus one open gap, and each sentence carries a fact number. A number isn't proof, though. The last sentence adds that larger sites split their sitemaps into several files, and F3 only gives the size limit, so that's the kind of addition to catch when you check.

## How do you handle gaps?

A gap shows up in the text as a visible [NEEDS: ...] marker and never as a guess. The assemble step lists every marker that's still open at the end, and you either fill each one with a fact and a source or cut the line.

## How do you avoid repeats?

The "Already said" list records the definitions, numbers and examples used so far, and the skill won't reuse them unless the outline asks. A long thread can lose the list, so paste it back in when you start a fresh chat.

![The five parts of this agent and which ones it uses.](https://lowob.com/assets/agents/draft-long-form-in-sections-2.svg)

The five parts of this agent

Text version of this visual

1. Model, used. A model with a long context.
2. Instructions, used. Outline, voice rules.
3. Skills, used. draft-long-form-in-sections
4. Tools, not used
5. Memory, used. The running "already said" list in the chat.

## How do you assemble the final draft?

Say "assemble" and the skill joins the sections, removes the brackets, lists every [NEEDS] still open and reports the word count. It won't write an intro or conclusion until you ask. After that, run the tighten and fact-check steps (see [fact-check a draft against sources](https://lowob.com/research/agents/fact-check-a-draft-against-sources/)).

The cost goes up with each section, because every turn re-reads the outline, the facts and the earlier sections. As an illustration only, assume 3,000 tokens of outline and facts and 400 tokens per section, which means eight turns read about 35,000 input tokens and write about 3,200. At Claude Sonnet 5.6 prices of $2 in and $10 out per million tokens, that's roughly 10 cents ([Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing)). Your numbers will differ, so run the sum with your own sizes.

On the same assumptions, asking for the whole article in one go would read about 3,000 tokens and write the same 3,200, which is roughly 4 cents. So checking every section adds about 6 cents, and the real cost is the time it takes someone to read eight sections. That's why it makes sense for a long piece with a lot of facts in it, and why you can skip it for a short post you'd read in one sitting anyway.

## Where does a person step in?

A person approves each section and the final assembly, and the skill never publishes anything. On the spam question, what Google is concerned about is mass-producing pages with no added value, and a one-article, fact-checked process isn't that.

![What the agent does alone, what a person approves, and what it never does.](https://lowob.com/assets/agents/draft-long-form-in-sections-4.svg)

The skill drafts each section; a person approves each one

Text version of this visual

1. Runs alone: Draft a section from facts: Facts only
2. Needs a person: Approve each section: Editor
3. Needs a person: Fill a [NEEDS] gap: Only a person can
4. Never: Add facts not in the sheet: Invented claims
5. Rule: Gaps stay visible until a person fills them.

## What lowob would do

1. Take one approved outline and write its facts as a numbered list with sources.
2. Run section 1 and check every sentence against its fact number.
3. Fill or cut each [NEEDS] marker before you say "next".
4. After the last section, say "assemble" and read the open-gaps list.
5. Run a fact-check on the assembled draft before it goes anywhere.

If you'd like a drafting routine your team can run weekly, [book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse). Engagements start from a fixed scope.

## Common questions

### Can the model write the whole article in one go?

It can, but long single drafts tend to repeat and drift, and going section by section lets you check each one.

### How long can a context be?

Anthropic lists a 1 million token context and 128,000 maximum output for its latest models. A check per section is still wiser.

### Is AI-drafted content a spam risk?

Only if you mass-produce pages with no added value. Google's policy is aimed at scaled content abuse and not at AI as such.

### What is a fact sheet?

A numbered list of facts, each with its source. [How to research with AI and get citations you can check](https://lowob.com/research/agents/research-with-citations/) shows how to build one.

In this series · **lowob** AGENTS · Module 2: Content skills

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [How to humanize AI drafts without changing the facts](https://lowob.com/research/agents/humanize-ai-drafts/) Content skills
- [How to make AI write in your brand voice (voice card + skill)](https://lowob.com/research/agents/write-in-your-brand-voice/) Content skills
- [How to research with AI and get citations you can check](https://lowob.com/research/agents/research-with-citations/) Content skills
- [How to write a content brief with AI (copy this skill)](https://lowob.com/research/agents/write-a-content-brief/) Content skills
- [How to outline an article from search data (copy this skill)](https://lowob.com/research/agents/outline-from-search-data/) Content skills
- [How to tighten a draft with AI (and keep every fact)](https://lowob.com/research/agents/edit-and-tighten-a-draft/) Content skills
- [How to fact-check an AI draft against your sources](https://lowob.com/research/agents/fact-check-a-draft-against-sources/) Content skills
- [How to turn one article into five social posts with AI](https://lowob.com/research/agents/repurpose-one-article-into-five-posts/) Content skills
- [How to write a newsletter from your notes with AI](https://lowob.com/research/agents/write-the-newsletter/) Content skills
- [How to write video and podcast scripts from your articles with AI](https://lowob.com/research/agents/write-video-and-podcast-scripts/) Content skills
- [How to make charts from a draft with AI (without inventing data)](https://lowob.com/research/agents/make-charts-and-visuals-from-a-draft/) Content skills

## Next move

Take the next long article on your list and write its facts out as a numbered sheet with a source for each, since every section gets drafted from that. Then draft section 1, and if it comes back full of gaps, bring the sheet and the section to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-draft-long-form-in-sections) Starts with a free one-hour consultation.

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
- [**lowob**: Claude](https://lowob.com/synapse/tools/claude/)
- [**lowob**: ChatGPT](https://lowob.com/cortex/tools/chatgpt/)
- [**lowob**: Notion AI](https://lowob.com/synapse/tools/notion-ai/)
- [**lowob**: groundcontrol tools](https://lowob.com/research/ground-control/tools/)
- [**lowob**: AI content editorial guardrails](https://lowob.com/research/ai-content-editorial-guardrails/)
- [**lowob**: content with a job](https://lowob.com/research/content-with-a-job/)
- [**lowob**: writing and research assistants](https://lowob.com/synapse/stack/writing-and-research-assistants/)

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). How to draft long-form content with AI, one section at a time. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/draft-long-form-in-sections/](https://lowob.com/research/agents/draft-long-form-in-sections/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added what drafting in sections costs compared with one prompt.
- December 23, 2026: Added the Jasper price and noted where the sample goes past its fact sheet.
- December 20, 2026: First published.
