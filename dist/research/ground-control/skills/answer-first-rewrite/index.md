# Make a page quotable for AI answers

Source: https://lowob.com/research/ground-control/skills/answer-first-rewrite/
Publisher: lowob (https://lowob.com/)
Updated: 2026-12-23

> Summary: Rewrites a section so it opens with a direct, self-contained answer that search engines and AI assistants can quote, followed by the detail.

**What it does:** Rewrites a section so it opens with a direct, self-contained answer that search engines and AI assistants can quote, followed by the detail.

groundcontrol by **lowob** BETA · Skills library · AI search visibility · **lowob** original · Version 1.0 · Checked December 20, 2026

**Works in:** Claude apps (web, desktop), Claude Code, Claude API (Agent Skills), ChatGPT (Project or custom GPT instructions), Other agent builders (any tool that takes a system prompt).

**A person approves:** Nothing to run it, since it only rewrites the text you give it. Check every [source?] item before you publish.

## Which pages should you rewrite this way?

Start with sections where a good answer is already there but sits three or four sentences down, because the skill only uses facts that are in the text. Definitions, how-tos and yes or no questions suit it well. A story or an opinion piece usually doesn't, since the build-up is part of why people read it.

This makes a passage easier to quote, but nobody can promise that Google or an AI assistant will quote it. To see whether it's working, pick your questions first and [track the citations](https://lowob.com/research/ground-control/skills/track-ai-answer-citations/) from month to month.

## Want this? Copy this skill

**Which block do I copy?** Using Claude apps, Claude Code or the Claude API? Copy the SKILL.md block. Using ChatGPT or another chatbot? Use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a SKILL.md file with a name, a description and the instructions.

SKILL.md

```
---
name: answer-first-rewrite
description: "Rewrites web page sections into an answer-first structure for AI search (AEO/GEO) and featured snippets: a question-style heading, a 40-to-60-word self-contained answer, a clear definition, supporting bullets or a table, and a source or date line. Keeps facts unchanged. Use when optimizing content for ChatGPT, Perplexity, Google AI features or Copilot answers."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/answer-first-rewrite/
---
# Make a page quotable for AI answers

## Step 1: Find the question
For each section, write the question it answers, the way a person would ask it. That becomes the heading (H2 or H3).

## Step 2: Write the answer block
- 40 to 60 words, right under the heading.
- Self-contained: it makes sense if quoted alone, without "as mentioned above" or "this".
- Starts with the answer itself (a definition, a yes/no, a number, the steps in short).
- Names the subject in full at least once (no pronoun-only answers).
- Uses only facts already in the section.

## Step 3: Support it
After the answer: bullets, a short table or numbered steps with the detail. Keep any data with its source and date. If a claim has no source in the text, mark `[source?]`.

## Step 4: Check
- Can someone quote the answer block alone and be right?
- Did any facts change? They shouldn't.

## Output
The rewritten section(s), then a list of `[source?]` items.
```

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

Paste-in version

```
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

# Make a page quotable for AI answers

## Step 1: Find the question
For each section, write the question it answers, the way a person would ask it. That becomes the heading (H2 or H3).

## Step 2: Write the answer block
- 40 to 60 words, right under the heading.
- Self-contained: it makes sense if quoted alone, without "as mentioned above" or "this".
- Starts with the answer itself (a definition, a yes/no, a number, the steps in short).
- Names the subject in full at least once (no pronoun-only answers).
- Uses only facts already in the section.

## Step 3: Support it
After the answer: bullets, a short table or numbered steps with the detail. Keep any data with its source and date. If a claim has no source in the text, mark `[source?]`.

## Step 4: Check
- Can someone quote the answer block alone and be right?
- Did any facts change? They shouldn't.

## Output
The rewritten section(s), then a list of `[source?]` items.
```

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named answer-first-rewrite; Claude packages it for you to add. Or make a folder named answer-first-rewrite, save the text inside it as SKILL.md, zip the folder and upload it under Plugins (Add, then Upload). Custom skills need code execution turned on in Settings > Capabilities. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder ~/.claude/skills/answer-first-rewrite/ (for you) or .claude/skills/answer-first-rewrite/ (for one project) and save the text as SKILL.md inside it. Claude picks it when the task fits, or type /answer-first-rewrite to call it.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests. Skills in the API need the code execution tool, and they don't carry over to or from your Claude account. Claude Code can now copy skills from your claude.ai account (version 2.1.273 or later), but Anthropic's developer docs still say to add a skill to each place you use it, so that's the safer plan.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

Prompt to send

```
Rewrite this section answer-first.

"Many people wonder about this, and it's a great question. Over the years, the way businesses think about it has changed a lot. Basically, a 1099 contractor isn't on your payroll, and you don't withhold taxes for them, but you do generally need to file a 1099-NEC if you pay them $600 or more in a year, though there are some exceptions, like payments to corporations in many cases. The rules on who counts as a contractor depend on control over how the work is done."
```

## What you should see

Tested by **lowob** on December 20, 2026.

The output below is what came back when the skill was followed strictly on this sample. Your wording will differ; the shape should not.

### Before: the sample input

Sample input

```
"Many people wonder about this, and it's a great question. Over the years, the way businesses think about it has changed a lot. Basically, a 1099 contractor isn't on your payroll, and you don't withhold taxes for them, but you do generally need to file a 1099-NEC if you pay them $600 or more in a year, though there are some exceptions, like payments to corporations in many cases. The rules on who counts as a contractor depend on control over how the work is done."
```

### After: the skill’s output

Skill output

```
## Do I need to file a 1099-NEC for a contractor?

Generally, yes: if you pay an independent contractor $600 or more in a year, you file Form 1099-NEC for them. A 1099 contractor isn't on your payroll, so you don't withhold taxes from their pay. There are exceptions, including payments to many corporations. [source?]

- **On payroll?** No. Contractors aren't employees.
- **Withholding:** you don't withhold taxes for contractors.
- **Threshold:** file a 1099-NEC at $600 or more in a year. [source?]
- **Common exception:** payments to corporations, in many cases.
- **Who counts as a contractor:** it depends on how much control you have over how the work is done.

Source items
- [source?] $600 threshold and the corporation exception: add a link to the IRS instructions for Form 1099-NEC, and check the threshold for the tax year you're writing about, since it can change.
```

**What changed and why:** The answer block stands alone and keeps every fact from the original, including its hedges ('generally', 'in many cases'). The tax figures are flagged for a primary source rather than confirmed from memory. That flag matters here, because the $600 in the sample is out of date for payments made from January 1, 2026, when the threshold went up to $2,000 ([IRS instructions](https://www.irs.gov/instructions/i1099mec)).

## Make it yours

- Add your site's FAQ or 'Key takeaways' box format to Step 3.
- For regulated topics, add a standing line after the answer: 'General information, not advice.'
- Run the [fact-check skill](https://lowob.com/research/ground-control/skills/fact-check-against-sources/) afterwards with the primary source pasted in.

## When it goes wrong

| What you see | What to do |
| --- | --- |
| The answer block drops a hedge ('generally') and becomes wrong. | Ask it to keep every qualifier from the original. |
| Answer too long to quote. | Step 2 asks for 40 to 60 words, so tell it to aim for 40 and stick to one idea. |
| Headings turn into keyword strings. | Ask for questions a person would say out loud. |

## Tools this skill uses

- **Claude**: [groundcontrol review](https://lowob.com/synapse/tools/claude/); [vendor site](https://claude.ai)
- **ChatGPT**: [groundcontrol review](https://lowob.com/cortex/tools/chatgpt/); [vendor site](https://chatgpt.com)
- **Perplexity**: [groundcontrol review](https://lowob.com/synapse/tools/perplexity/); [vendor site](https://perplexity.ai)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It reads and drafts only. It never sends, posts, pays or deletes anything.

## Related skills

- [Track AI answer citations](https://lowob.com/research/ground-control/skills/track-ai-answer-citations/): Builds a fixed set of buyer questions, then logs whether AI assistants mention and cite you in their answers, so you can track it month to month.
- [Check which AI crawlers can read your site](https://lowob.com/research/ground-control/skills/ai-crawler-access-check/): Reads your robots.txt and tells you, crawler by crawler, which AI search and training bots can reach your site, then helps you write the rules you actually want.
- [Make your brand facts match everywhere](https://lowob.com/research/ground-control/skills/brand-facts-consistency/): Compares how your business is described on your site, profiles and directory listings, finds the mismatches that confuse search engines and AI assistants, and writes one canonical fact sheet.

## Record

| id | lowob/answer-first-rewrite |
| --- | --- |
| job | ai-search-visibility |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit “groundcontrol by **lowob**” with a link to this page. Every page here has a Markdown twin: [this page as Markdown](https://lowob.com/research/ground-control/skills/answer-first-rewrite/index.md).

## Want a team’s skills built, connected and kept up to date?

**lowob** SYNAPSE builds the skills, the connectors, the approval steps and the agents that use them.

[Book **lowob** SYNAPSE](https://lowob.com/contact/?source=groundcontrol-skills)
