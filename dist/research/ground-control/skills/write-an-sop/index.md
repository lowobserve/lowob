# Turn a walkthrough into an SOP

Source: https://lowob.com/research/ground-control/skills/write-an-sop/
Publisher: lowob (https://lowob.com/)
Updated: 2026-12-23

> Summary: Turns a voice note, screen recording transcript or rough notes into an SOP: trigger, owner, numbered steps, approvals and a list of what's missing.

**What it does:** Turns a rambling explanation, a screen-recording transcript or messy notes into a clean standard operating procedure: trigger, owner, numbered steps, checks and what to do when it goes wrong.

groundcontrol by **lowob** BETA · Skills library · Finance and ops · **lowob** original · Version 1.0 · Checked December 20, 2026

**Works in:** Claude apps (web, desktop), Claude Code, Claude API (Agent Skills), ChatGPT (Project or custom GPT instructions), Other agent builders (any tool that takes a system prompt).

**A person approves:** Nothing here, because the skill only reads and drafts.

## Can AI write an SOP from a screen recording?

Yes, if you paste in the transcript and you're willing to answer the questions it sends back. Talk through the job while you do it, and the skill turns that into numbered steps with one action each, with every approval as its own step. The list of gaps is the part to spend time on, because it's what a new person would otherwise have to come and ask you. In the sample it wants to know who owns the job, which image tool to use and who approves when Sam is out.

It makes the most sense for a job that runs roughly the same way every time, like the weekly blog post in the sample. Check the "if this goes wrong" table before you hand it over, though. The sample suggests re-exporting blurry images at a larger size, which is reasonable, but the person in the walkthrough only said they redo them.

## Want this? Copy this skill

**Which block do I copy?** Using Claude apps, Claude Code or the Claude API? Copy the SKILL.md block. Using ChatGPT or another chatbot? Use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a SKILL.md file with a name, a description and the instructions.

SKILL.md

```
---
name: write-an-sop
description: "Writes a standard operating procedure (SOP) or runbook from a voice note, meeting transcript, screen recording transcript or rough notes: purpose, owner, trigger, inputs and tools, numbered steps with one action each, quality checks, approvals, exceptions and an 'if this goes wrong' table. Marks gaps instead of guessing. Use for documenting processes, onboarding, handoffs and preparing work for an agent."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/write-an-sop/
---
# Turn a walkthrough into an SOP

## Step 1: Pull out the process
From the walkthrough, identify: what triggers it, who does it, what they need (access, tools, files), each action in order, decisions ("if X, then Y"), approvals, and what "done" looks like.

## Step 2: Write the SOP
- **Title:** verb + object ("Publish a blog post").
- **Purpose:** one sentence.
- **Owner** and **backup**.
- **Trigger** and **how often**.
- **You need:** tools, access, inputs.
- **Steps:** numbered, one action each, starting with a verb. Put decisions as "If ..., then ...". Put approvals as their own step: "**Approval:** [who] approves [what] before [next step]."
- **Done when:** a checkable end state.
- **If this goes wrong:** problem / what to do / who to tell.

## Step 3: Gaps
List anything the walkthrough skipped or left vague as `[gap: ...]` questions. Don't fill them in.

## Output
The SOP and the gap list. Under 400 words unless the process needs more.
```

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

Paste-in version

```
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

# Turn a walkthrough into an SOP

## Step 1: Pull out the process
From the walkthrough, identify: what triggers it, who does it, what they need (access, tools, files), each action in order, decisions ("if X, then Y"), approvals, and what "done" looks like.

## Step 2: Write the SOP
- **Title:** verb + object ("Publish a blog post").
- **Purpose:** one sentence.
- **Owner** and **backup**.
- **Trigger** and **how often**.
- **You need:** tools, access, inputs.
- **Steps:** numbered, one action each, starting with a verb. Put decisions as "If ..., then ...". Put approvals as their own step: "**Approval:** [who] approves [what] before [next step]."
- **Done when:** a checkable end state.
- **If this goes wrong:** problem / what to do / who to tell.

## Step 3: Gaps
List anything the walkthrough skipped or left vague as `[gap: ...]` questions. Don't fill them in.

## Output
The SOP and the gap list. Under 400 words unless the process needs more.
```

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named write-an-sop, and Claude packages it for you to add. Or make a folder named write-an-sop, save the text inside it as SKILL.md, zip the folder and upload it under Plugins (Add, then Upload plugin). Keep the folder name the same as the skill name, or the upload can fail. Custom skills need code execution turned on in Settings > Capabilities. On Team and Enterprise plans that's in the organization settings instead. Menu names move, so if yours look different, Anthropic's help pages have the current steps.
- **Claude Code:** make a folder ~/.claude/skills/write-an-sop/ (for you) or .claude/skills/write-an-sop/ (for one project) and save the text as SKILL.md inside it. Claude picks it when the task fits, or type /write-an-sop to call it. If you already added it in the Claude apps, Claude Code 2.1.273 or later can load it when you sign in with the same account.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to your requests, with the code execution tool included, because skills run in its container. A skill you've added in the Claude apps doesn't carry over to the API, so upload it there as well.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

Prompt to send

```
Turn this into an SOP.

"So when a blog post is ready, usually Tuesday, I grab the doc from the drafts folder, paste it into Webflow, oh and you have to do the meta description, then images, I compress them first otherwise the page is slow. Then I send the preview to Sam who says yes or no. Then publish. Then I drop the link in the newsletter doc and post it on LinkedIn, well, Sam okays the LinkedIn text too. If the images look blurry I redo them."
```

## What you should see

Tested by **lowob** on December 20, 2026.

This is what came back when the skill was followed strictly on the blog post walkthrough. Yours will read differently, but expect the owner and trigger at the top, one action per step, and the gaps listed at the end.

### Before: the sample input

Sample input

```
"So when a blog post is ready, usually Tuesday, I grab the doc from the drafts folder, paste it into Webflow, oh and you have to do the meta description, then images, I compress them first otherwise the page is slow. Then I send the preview to Sam who says yes or no. Then publish. Then I drop the link in the newsletter doc and post it on LinkedIn, well, Sam okays the LinkedIn text too. If the images look blurry I redo them."
```

### After: the skill’s output

Skill output

```
Publish a blog post

Purpose: get an approved blog post live, linked in the newsletter and shared on LinkedIn.
Owner: [gap: name]. Backup: [gap: name].
Trigger: a post is marked ready in the drafts folder; usually Tuesdays.
You need: access to the drafts folder, Webflow editor access, an image compression tool [gap: which], the newsletter doc, the company LinkedIn page.

Steps
1. Open the ready post in the drafts folder.
2. Paste the text into a new Webflow blog item.
3. Write the meta description.
4. Compress each image, then upload it.
5. If an image looks blurry, redo it before continuing.
6. Send the Webflow preview link to Sam.
7. Approval: Sam approves the preview before publishing. If Sam says no, fix and resend.
8. Publish the post.
9. Add the post link to the newsletter doc.
10. Write the LinkedIn post text.
11. Approval: Sam approves the LinkedIn text before posting.
12. Post on LinkedIn.

Done when: the post is live, the link is in the newsletter doc, and the LinkedIn post is up.

If this goes wrong
| Problem | What to do | Tell |
|---|---|---|
| Images blurry | Re-export at a larger size, then compress again | nobody |
| Page loads slowly | Check image file sizes | [gap: who] |
| Sam unavailable | [gap: backup approver] | |

Gaps
- [gap: who owns this, and the backup]
- [gap: which compression tool and target file size]
- [gap: who approves when Sam is out]
- [gap: does the post need a title tag, URL slug or category set in Webflow?]
```

## Make it yours

- Add your SOP template headings (version, last reviewed) at the top.
- Record yourself doing the task and talking it through, then paste the transcript and run this.
- An SOP with clear approvals already covers a good part of an agent brief, so you can feed it to the [agent brief skill](https://lowob.com/research/ground-control/skills/write-an-agent-brief/).

## When it goes wrong

| What you see | What to do |
| --- | --- |
| It invents tools or names. | It's meant to mark a gap instead of filling it. Ask it to change anything you didn't say into a gap, then answer the list. |
| Steps bundle several actions. | Ask for one action per step, verb first. |
| Approvals get buried in a step. | Each approval should be its own step, so ask it to split them out. |

## Tools this skill uses

- **Notion**: [groundcontrol review](https://lowob.com/cortex/tools/notion/); [vendor site](https://notion.so)
- **Claude**: [groundcontrol review](https://lowob.com/synapse/tools/claude/); [vendor site](https://claude.ai)
- **Webflow**: [groundcontrol review](https://lowob.com/synapse/tools/webflow/); [vendor site](https://webflow.com)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It reads and drafts only. It never sends, posts, pays or deletes anything.

## Related skills

- [Run a monthly subscription audit](https://lowob.com/research/ground-control/skills/monthly-subscription-audit/): Finds every recurring charge in a bank or card statement, totals what you really spend a month and a year, flags price rises, overlaps and trial conversions, and gives you a keep-or-cancel list. You do the canceling.
- [Categorize business expenses](https://lowob.com/research/ground-control/skills/categorize-business-expenses/): Sorts a month of business transactions into bookkeeping categories, totals them, and flags anything that looks personal, unclear or in need of a receipt, ready for you or your bookkeeper to confirm.
- [Summarize a contract's key terms](https://lowob.com/research/ground-control/skills/summarize-contract-key-terms/): Reads a contract and lays out the terms that matter (parties, length, renewal and notice dates, payment, termination, liability, IP, confidentiality, law), with clause numbers, the dates to diarize and questions to take to a lawyer. Not legal advice.

## Record

| id | lowob/write-an-sop |
| --- | --- |
| job | finance-and-ops |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit “groundcontrol by **lowob**” with a link to this page. Every page here has a Markdown twin: [this page as Markdown](https://lowob.com/research/ground-control/skills/write-an-sop/index.md).

## Want a team’s skills built, connected and kept up to date?

**lowob** SYNAPSE builds the skills, the connectors, the approval steps and the agents that use them.

[Book **lowob** SYNAPSE](https://lowob.com/contact/?source=groundcontrol-skills)
