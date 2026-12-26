# How to write a content brief with AI (copy this skill)

Source: https://lowob.com/research/agents/write-a-content-brief/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Function: Strategy

> Summary: Copy a skill that writes a one-page content brief: intent, angle, outline, sources, links and a success measure. Includes a facts-to-confirm list.

**A content brief is a one-page plan for an article: the reader's question, the search intent, the angle, the outline, the facts to confirm and how you'll know it worked. Write it before anyone writes a word, whether the writer is a freelancer or an AI agent. The skill below drafts the whole brief from a topic, an audience and a goal.**

**IN SHORT:** A brief means the writer doesn't have to guess. It puts the reader's real question, the one angle the piece takes and every fact that has to be checked on one page, which you can approve in five minutes.

## Key facts

| Fact | Detail |
| --- | --- |
| What a skill is | A folder holding a `SKILL.md` file, plus optional folders for scripts and references ([Agent Skills spec](https://agentskills.io/specification)) |
| How to install this one | claude.ai: ZIP the folder and upload it under Plugins (Add, then "Upload plugin"), or Customize > Skills if your sidebar still shows Customize ([Claude help](https://support.claude.com/en/articles/12512180)). Claude Code: `.claude/skills/<name>/SKILL.md` or `~/.claude/skills/<name>/SKILL.md` ([Claude Code docs](https://code.claude.com/docs/en/skills)). ChatGPT describes skills as reusable workflows ([OpenAI Academy](https://openai.com/academy/skills)); which plans include them is not confirmed as of December 20, 2026 |
| Byline | Google asks for a byline where readers would expect one, and warns against fabricated creator profiles ([Google Search Central](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)) |
| AI disclosure | Google asks whether AI use is clear to visitors, and suggests telling readers how content was created ([Google Search Central](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content)) |
| Original angle | Google's helpful-content self-test asks whether the content gives original information, reporting, research or analysis ([Google Search Central](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)) |
| Thin pages | The same page warns of content that leaves readers needing to search again for better information ([Google Search Central](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)) |
| Spam risk | Google doesn't say AI-written content is penalized. Many pages made without adding value may break its scaled content abuse policy, which can mean lower rank, removal or a manual action ([Google: AI content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content), [Google: spam policies](https://developers.google.com/search/docs/essentials/spam-policies)) |
| Prices (groundcontrol) | Claude: $20 a month, or $17 on annual billing ($200). ChatGPT Go: $8 a month ([Claude](https://lowob.com/synapse/tools/claude/), [ChatGPT](https://lowob.com/cortex/tools/chatgpt/)). Semrush: from $139 a month ([Semrush](https://lowob.com/synapse/tools/semrush/)). Clearscope: $129 a month. Frase: $69 a month. Surfer: $49 a month, billed yearly ([groundcontrol tools](https://lowob.com/research/ground-control/tools/)) |
| Cost to run | A chat plan covers it. SEO tools are optional and bring their own price |

## Want this? Copy this skill

Want a one-page brief before anyone writes a word? Copy this skill. From a topic, an audience and a goal, it returns the reader's real question, the search intent, the angle, an H2 outline, questions to answer, sources to use, internal links, what to avoid and how to measure success. It's the [content brief skill](https://lowob.com/research/ground-control/skills/write-a-content-brief/) from the **lowob** library, with a short block added at the end that covers the byline, the AI disclosure and the facts to confirm.

```
---
name: write-a-content-brief
description: "Creates a one-page content brief from a topic, audience and goal: working title, the reader's real question, search intent, angle, outline with H2s, questions to answer, sources to use, internal links, what to avoid and a success measure. Use before writing any article, guide, landing page or AI-search-friendly explainer, or when asked for a brief, outline or content plan for one piece."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/write-a-content-brief/
---
# Write a content brief

## Step 1: Gather inputs
You need: topic, who it's for, what they should do after reading, and any keywords or search data. If the user has a results page export, competitor URLs or Search Console queries, use them. Ask once for anything missing; otherwise state your assumption.

## Step 2: Work out the real question
Write the reader's question in their words, one sentence. Then name the intent: learn, compare, decide, do. The brief serves that intent.

## Step 3: Write the brief (one page)
- **Working title** and two alternates.
- **Reader and job:** who, what they need, what they do next.
- **Intent:** learn / compare / decide / do.
- **Angle:** what this piece says that the usual results don't. One sentence.
- **Answer first:** the 40-to-60-word answer the piece opens with (this is the part AI answers and featured snippets quote).
- **Outline:** H2s and H3s, each with one line on what it covers.
- **Questions to answer:** five to eight, phrased as people ask them.
- **Proof to include:** data, examples, quotes or screenshots, and where to get them. Mark anything that must be checked.
- **Internal links:** pages on the user's site to link to and from, if known.
- **Avoid:** claims, competitors, angles or words to stay away from.
- **Length and format:** target words, tables, visuals.
- **Success measure:** one metric and a date to check it.

## Rules
- Don't invent statistics for the proof section. Name the kind of source to find instead.
- Keep it to one page. A brief that needs scrolling won't be followed.
## Add to every brief
- **Byline and disclosure:** who is the named author, and how will AI use be disclosed where a reader might ask?
- **Facts to confirm:** every number or price the piece needs, each with the primary source to read.
```

## Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `write-a-content-brief`, ZIP the folder, and upload it under Plugins (Add, then "Upload plugin"), or at Customize > Skills > + > Create skill > "Upload a skill" if your sidebar still shows Customize. This needs code execution turned on. Menu names move, so check Claude's current help article.
- **Claude Code:** save it to `.claude/skills/write-a-content-brief/SKILL.md` in a project, or `~/.claude/skills/write-a-content-brief/SKILL.md` for every project. Then type `/write-a-content-brief`.
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered. Which ChatGPT plans include skills is not confirmed as of December 20, 2026.
- **First message:** "Write a content brief. Topic: [topic]. Audience: [who]. Goal: [what the page should do]."

## What you should see

Tested by **lowob** on December 20, 2026, by following the skill text exactly on the sample below. The output shown leaves out the block added at the end (byline and disclosure, then facts to confirm), so check yours has it. The input is a made-up request. Your output will differ in wording.

*Input / before:*

> Topic: how to choose a CRM for a five-person sales team
> Reader: founder of a small B2B company, currently tracking deals in a spreadsheet
> Goal: they book a demo with one of two or three shortlisted CRMs within a week
> Notes: keep it vendor-neutral; we already have a page called "CRM basics" on our site.

*Output / after:*

> Working title: How to Choose a CRM for a Five-Person Sales Team
> Alternates: Leaving the Spreadsheet: Picking Your First CRM / The Small-Team CRM Checklist
>
> Reader and job: a founder running deals from a spreadsheet who needs a shortlist they trust, then a demo booked this week.
> Intent: decide.
> Angle: most guides rank vendors; this one gives a one-hour process to pick a shortlist from your own deal flow.
>
> Answer first (draft): A five-person team should pick a CRM by mapping its real sales steps, listing the three integrations it can't live without, and testing two or three tools on ten live deals for a week. Price per seat matters less than whether reps will update it daily.
>
> Outline
> - H2 Signs you've outgrown the spreadsheet: missed follow-ups, no history, no forecast.
> - H2 Map your sales steps first: a five-stage pipeline example.
> - H2 The must-haves for a team of five: email sync, pipeline view, reporting, mobile.
> - H2 Integrations to check: email, calendar, billing, forms.
> - H2 How to run a one-week trial: ten live deals, one owner, daily updates.
> - H2 Questions to ask in the demo
> - H2 Making the call: a simple scoring table.
>
> Questions to answer
> - When should a small team move off a spreadsheet?
> - How much should a CRM cost for five users?
> - Which features matter for a team this size?
> - How long does setup take?
> - Can we import our spreadsheet?
> - What happens to our data if we switch later?
>
> Proof to include
> - Current per-seat prices from vendor pricing pages (check on the publish date).
> - A sample five-stage pipeline (screenshot or table).
> - Scoring table template, built in the piece.
>
> Internal links: link to and from "CRM basics".
> Avoid: naming a winner; unverified "X% of teams" stats; vendor logos without permission.
> Length and format: 1,500 to 1,800 words; one comparison table; one scoring table.
> Success measure: demo-intent clicks from the page, checked 30 days after publishing.

## Make it yours

1. Add your site's standing sections, such as "Every brief ends with the standard call to action and an author bio."
2. Paste Search Console queries for the topic into the prompt; the brief will use them for the questions list.
3. Pair it with a content-gap check against the results page to sharpen the angle.
4. Keep briefs in one Notion or Airtable table so writers and agents pull from the same place.
5. Add your own "original angle" field: the one table, calculation or dataset only you can offer.
6. Edit the `description` to add the trigger words your team actually types, so the skill loads when it should.

## When it goes wrong

The usual failure is a proof section full of made-up statistics. The one-line fix is to point at the rule: "Name the kind of source, don't invent numbers." A second failure is an angle that matches every other article. Give it three competitor URLs or headings and ask for an angle none of them take.

## What goes in a content brief?

Twelve things, and the skill covers all of them: working title with two alternates, reader and job, intent, angle, the answer-first paragraph, outline, questions to answer, proof to include, internal links, what to avoid, length and format, and a success measure. The block at the end adds two more lines. One is for who the named author is and how AI use will be disclosed, and the other is for the facts to confirm. That second one saves you the most, because it lists every number or price the piece needs, each with the primary source to read.

| Document | Job | Length |
| --- | --- | --- |
| Brief | Decide the point, the reader and the proof | One page |
| Outline | Order the headings, each backed by data | One to two pages |
| Draft | Say it | The article |

## What is the reader's real question?

Write it in their words, in one sentence, then name the intent: learn, compare, decide or do. The whole brief serves that intent. In the sample, a founder tracking deals in a spreadsheet wants to decide on a CRM, so the angle became a one-hour process for picking a shortlist from your own deal flow, not another vendor ranking.

![A brief fixes the question, angle and facts before writing starts](https://lowob.com/assets/agents/write-a-content-brief-1.svg)

A brief fixes the question, angle and facts before writing starts

Text version of this visual

1. Input: Topic, audience, goal
2. Agent step: Find the reader's real question
3. Agent step: Outline, sources, links
4. Agent step: List facts to confirm
5. Person approves: You approve the angle
6. Output: One-page brief

## How do you pick the angle?

State what this piece says that the usual results don't, in one sentence. The best angles are things only you can offer: your own data, a table, a calculation. Google's own self-test asks for original information, reporting, research or analysis, and the same logic applies to briefs. If you can't write the angle in one sentence, the piece isn't ready to brief.

## How do you list the facts a writer must confirm?

Put every number, price and date the piece needs on a list, and give each one a primary source to read, such as a vendor's pricing page. Never let the brief supply the number itself unless you've read the source. At Quillmoor, **lowob**'s made-up 12-person company, the marketing lead writes one brief per article, and the facts list is the part the freelancer or agent checks first.

![The five parts of this agent and which ones it uses.](https://lowob.com/assets/agents/write-a-content-brief-2.svg)

The five parts of this agent

Text version of this visual

1. Model, used. A chat model writes the brief.
2. Instructions, used. Topic, audience, goal.
3. Skills, used. write-a-content-brief
4. Tools, not used
5. Memory, not used

## What should the brief say to avoid?

Name the claims, competitors, angles and words to stay away from. In the sample, the writer is told not to name a winner, not to use "X% of teams" statistics nobody can source, and not to show vendor logos without permission. A short avoid line saves you from making the same edits on every draft.

## How do you set a success measure?

Pick one metric and one check date. In the sample, it was demo-intent clicks from the page, checked 30 days after publishing. One metric keeps the review honest, while five let you pick whichever one went up.

## How does the brief hand off to outline and draft?

The brief goes first, then an outline built from search data, then a draft written section by section, then a fact-check. See [outline from search data](https://lowob.com/research/agents/outline-from-search-data/) for the next step. Keep briefs in one shared table, in Notion or Airtable for example, so writers and agents pull from the same place.

## Where does a person step in?

A person checks the angle and the facts list before a writer starts. The skill drafts the brief and nothing more.

![What the agent does alone, what a person approves, and what it never does.](https://lowob.com/assets/agents/write-a-content-brief-4.svg)

The skill drafts the brief; a person picks the angle

Text version of this visual

1. Runs alone: Draft the brief: Reads only your input
2. Needs a person: Choose the angle: Editor
3. Needs a person: Approve the facts list: Editor
4. Never: Write the article without a brief: Skips the plan
5. Rule: A person sets the angle.

## What lowob would do

1. Pick the next article you plan to write.
2. Run the skill with a topic, an audience and a goal.
3. Rewrite the angle line until it names something only you can offer.
4. Check that every number on the facts list has a primary source to read.
5. Save the brief where the writer, or the agent, will find it.

If you'd like a brief routine your writers and agents can follow, [book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse). Engagements start from a fixed scope.

## Common questions

### How long should a brief be?

One page. If it runs longer, the facts section is probably doing the writer's job.

### Does the brief need a byline?

Google asks for a byline where readers would expect one, so name the author in the brief.

### Can AI write the brief?

Yes, from a topic, an audience and a goal. A person checks the angle and the facts list.

### What's an original angle?

Something only you can offer: your own data, a table or a calculation.

In this series · **lowob** AGENTS · Module 2: Content skills

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [How to humanize AI drafts without changing the facts](https://lowob.com/research/agents/humanize-ai-drafts/) Content skills
- [How to make AI write in your brand voice (voice card + skill)](https://lowob.com/research/agents/write-in-your-brand-voice/) Content skills
- [How to research with AI and get citations you can check](https://lowob.com/research/agents/research-with-citations/) Content skills
- [How to outline an article from search data (copy this skill)](https://lowob.com/research/agents/outline-from-search-data/) Content skills
- [How to draft long-form content with AI, one section at a time](https://lowob.com/research/agents/draft-long-form-in-sections/) Content skills
- [How to tighten a draft with AI (and keep every fact)](https://lowob.com/research/agents/edit-and-tighten-a-draft/) Content skills
- [How to fact-check an AI draft against your sources](https://lowob.com/research/agents/fact-check-a-draft-against-sources/) Content skills
- [How to turn one article into five social posts with AI](https://lowob.com/research/agents/repurpose-one-article-into-five-posts/) Content skills
- [How to write a newsletter from your notes with AI](https://lowob.com/research/agents/write-the-newsletter/) Content skills
- [How to write video and podcast scripts from your articles with AI](https://lowob.com/research/agents/write-video-and-podcast-scripts/) Content skills
- [How to make charts from a draft with AI (without inventing data)](https://lowob.com/research/agents/make-charts-and-visuals-from-a-draft/) Content skills

## Next move

Give your next article a one-sentence angle before anyone drafts a word of it. If a competitor could use the same sentence, bring it to a call along with any data or numbers only you have.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-write-a-content-brief) Starts with a free one-hour consultation.

## Sources

- [Agent Skills specification](https://agentskills.io/specification)
- [Claude help: upload a skill](https://support.claude.com/en/articles/12512180)
- [Claude Code docs: skills](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- [Google: creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- [Google: using generative AI content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content)
- [Google: spam policies](https://developers.google.com/search/docs/essentials/spam-policies)
- [**lowob**: Claude](https://lowob.com/synapse/tools/claude/)
- [**lowob**: ChatGPT](https://lowob.com/cortex/tools/chatgpt/)
- [**lowob**: Semrush](https://lowob.com/synapse/tools/semrush/)
- [**lowob**: groundcontrol tools](https://lowob.com/research/ground-control/tools/)
- [**lowob**: content with a job](https://lowob.com/research/content-with-a-job/)
- [**lowob**: the B2B content brief that starts with a sales objection](https://lowob.com/research/the-b2b-content-brief-that-starts-with-a-sales-objection/)
- [**lowob**: how to brief a marketing agency](https://lowob.com/research/how-to-brief-a-marketing-agency/)
- [**lowob**: SEO platforms and crawlers](https://lowob.com/synapse/stack/seo-platforms-and-crawlers/)

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). How to write a content brief with AI (copy this skill). **lowob**. Published December 20, 2026, updated December 20, 2026. [https://lowob.com/research/agents/write-a-content-brief/](https://lowob.com/research/agents/write-a-content-brief/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 20, 2026: First published.
