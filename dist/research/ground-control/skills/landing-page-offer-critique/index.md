# Critique a landing page offer

Source: https://lowob.com/research/ground-control/skills/landing-page-offer-critique/
Publisher: lowob (https://lowob.com/)
Updated: 2026-12-23

> Summary: A free AI skill that reads your landing page like a first-time visitor, scores the offer, lists unanswered objections and rewrites the hero.

**What it does:** Reads a landing page the way a first-time visitor would, checks whether the offer is clear within five seconds, lists the objections it leaves unanswered and rewrites the top of the page.

groundcontrol by **lowob** BETA · Skills library · Marketing and ads · **lowob** original · Version 1.0 · Checked December 20, 2026

**Works in:** Claude apps (web, desktop), Claude Code, Claude API (Agent Skills), ChatGPT (Project or custom GPT instructions), Other agent builders (any tool that takes a system prompt).

**A person approves:** Nothing needs sign-off to run it, since it only reads the page and drafts. Check anything marked [needs proof] before the new hero goes live.

## When should you run a landing page critique?

Run it before you put ad money behind a page, or when people are getting there and not converting. Bring the copy, a line describing the main image, and the ad or email that sends people to it, because without that last one the skill can't score whether the page keeps its promise.

It only sees the words, so use the scores to decide what to fix first and your own conversion numbers to decide whether the fix worked. If you haven't settled on the offer yet, do that before you start, since the rewrite can only use facts that are already on the page.

## Want this? Copy this skill

**Which block do I copy?** Using Claude apps, Claude Code or the Claude API? Copy the SKILL.md block. Using ChatGPT or another chatbot? Use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a SKILL.md file with a name, a description and the instructions.

SKILL.md

```
---
name: landing-page-offer-critique
description: "Reviews landing page or sales page copy for conversion: a five-second test (what is it, who is it for, what do I do), clarity of the offer, proof, objections left unanswered, friction around the call to action, and message match with the ad or email that sends traffic. Rewrites the hero section using only facts on the page. Use before launching paid traffic or when a page isn't converting."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/landing-page-offer-critique/
---
# Critique a landing page offer

## Step 1: Five-second test
From the hero section only (headline, subhead, button, first image description), answer: What is it? Who is it for? What do I do next? If any answer is unclear, that's the top problem.

## Step 2: Score (1 to 5 each, with one line of evidence)
- Clarity of the offer
- Specific benefit (outcome, not features)
- Proof (reviews, numbers, logos, guarantees that are real)
- Objections handled (price, time, risk, trust, fit)
- Call to action (one main action, clear button text, low friction)
- Message match (if the ad or email is given: does the page continue its promise?)

## Step 3: Objections
List the five questions a skeptical visitor would still have, and whether the page answers each.

## Step 4: Rewrite the hero
Headline, subhead, button text and a one-line proof element, using only facts on the page. Mark anything that needs a fact the page doesn't have `[needs proof]`.

## Output
Five-second answers, scores, objections, hero rewrite, and the three changes most likely to help, in order.
```

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

Paste-in version

```
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

# Critique a landing page offer

## Step 1: Five-second test
From the hero section only (headline, subhead, button, first image description), answer: What is it? Who is it for? What do I do next? If any answer is unclear, that's the top problem.

## Step 2: Score (1 to 5 each, with one line of evidence)
- Clarity of the offer
- Specific benefit (outcome, not features)
- Proof (reviews, numbers, logos, guarantees that are real)
- Objections handled (price, time, risk, trust, fit)
- Call to action (one main action, clear button text, low friction)
- Message match (if the ad or email is given: does the page continue its promise?)

## Step 3: Objections
List the five questions a skeptical visitor would still have, and whether the page answers each.

## Step 4: Rewrite the hero
Headline, subhead, button text and a one-line proof element, using only facts on the page. Mark anything that needs a fact the page doesn't have `[needs proof]`.

## Output
Five-second answers, scores, objections, hero rewrite, and the three changes most likely to help, in order.
```

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named landing-page-offer-critique; Claude packages it for you to add. Or make a folder named landing-page-offer-critique, save the text inside it as SKILL.md, zip the folder and upload it under Plugins (Add, then Upload). Custom skills need code execution turned on in Settings > Capabilities. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder ~/.claude/skills/landing-page-offer-critique/ (for you) or .claude/skills/landing-page-offer-critique/ (for one project) and save the text as SKILL.md inside it. Claude picks it when the task fits, or type /landing-page-offer-critique to call it.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests. Skills in the API need the code execution tool, and they don't carry over to or from your Claude account. Claude Code can now copy skills from your claude.ai account (version 2.1.273 or later), but Anthropic's developer docs still say to add a skill to each place you use it, so that's the safer plan.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

Prompt to send

```
Critique this landing page hero and the copy below it.

HERO
Headline: Next-Generation Workflow Solutions
Subhead: Empowering teams to achieve more through innovative automation.
Button: Learn More

BELOW
- Connects to Gmail, Slack and Google Sheets
- Automates approvals and reminders
- Setup in under 10 minutes
- Plans from $12 per user per month
- "Cut our approval time from 3 days to 1." (Operations lead, 40-person agency)
```

## What you should see

Tested by **lowob** on December 20, 2026.

The output below is what came back when the skill was followed strictly on this sample. Your wording will differ; the shape should not.

Look at the button in this result. The sample page never mentions a free trial, so the skill marks that wording [needs proof] and gives you "See how it works" as the fallback.

### Before: the sample input

Sample input

```
Headline: Next-Generation Workflow Solutions
Subhead: Empowering teams to achieve more through innovative automation.
Button: Learn More
Below: Connects to Gmail, Slack and Google Sheets / Automates approvals and reminders / Setup in under 10 minutes / Plans from $12 per user per month / "Cut our approval time from 3 days to 1." (Operations lead, 40-person agency)
```

### After: the skill’s output

Skill output

```
Five-second test
- What is it? Unclear. "Workflow solutions" could be anything.
- Who is it for? Unclear. "Teams."
- What do I do? "Learn More", with no hint of what happens next.

Scores
- Clarity: 1. The hero never says it handles approvals and reminders.
- Specific benefit: 2. The best benefit (approval time 3 days to 1) is buried below.
- Proof: 3. One strong quote, attributed by role only.
- Objections: 3. Setup time and price are answered; risk (trial, cancel) is not.
- Call to action: 2. "Learn More" is vague and low-commitment.
- Message match: can't check, no ad or email given.

Objections a skeptic still has
1. What exactly does it automate? Answered below, not in the hero.
2. Does it work with my tools? Answered (Gmail, Slack, Sheets).
3. How long to set up? Answered (under 10 minutes).
4. Can I try it first? Not answered.
5. What does it cost for my team? Partly ($12 per user per month).

Hero rewrite
Headline: Approvals and reminders that run themselves
Subhead: Connects to Gmail, Slack and Google Sheets. Set up in under 10 minutes.
Button: [needs proof: "Start free trial" only if a trial exists; otherwise "See how it works"]
Proof line: "Cut our approval time from 3 days to 1." Operations lead, 40-person agency

Top three changes
1. Replace the headline and subhead with what it does and what it connects to.
2. Move the 3-days-to-1 quote into the hero.
3. Answer "can I try it?" next to the button, and make the button say what happens.
```

## Make it yours

- Paste the ad or email that sends people to the page. The sample didn't include one, which is why its message match line says it can't check.
- Say who's visiting, for example 'visitors are finance managers at companies of 50 to 500'.
- Run it on a competitor's page too, so you can see what visitors are comparing you with.

## When it goes wrong

| What you see | What to do |
| --- | --- |
| The rewrite promises a free trial that doesn't exist. | Look for the [needs proof] mark, then cut the line or make it true before you publish. |
| Scores feel arbitrary. | Ask for the evidence line under each score, and drop any score it can't back up. |
| Whole page rewritten. | Ask for the hero only, plus the top three changes. |

## Tools this skill uses

- **Claude**: [groundcontrol review](https://lowob.com/synapse/tools/claude/); [vendor site](https://claude.ai)
- **ChatGPT**: [groundcontrol review](https://lowob.com/cortex/tools/chatgpt/); [vendor site](https://chatgpt.com)
- **Microsoft Clarity**: [groundcontrol review](https://lowob.com/synapse/tools/microsoft-clarity/); [vendor site](https://clarity.microsoft.com)
- **PostHog**: [groundcontrol review](https://lowob.com/synapse/tools/posthog/); [vendor site](https://posthog.com)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It reads and drafts only. It never sends, posts, pays or deletes anything.

## Related skills

- [Write ad copy variants that fit the limits](https://lowob.com/research/ground-control/skills/ad-copy-variants/): Writes search and social ad copy in sets you can test, inside each platform's character limits, with counts and a quick policy check.
- [Read weekly ad performance](https://lowob.com/research/ground-control/skills/weekly-ad-performance-read/): Turns a campaign export into a one-screen read: what spent, what returned, what to change, with every budget move left for a person to approve.
- [Write a one-page campaign plan](https://lowob.com/research/ground-control/skills/one-page-campaign-plan/): Turns a goal, budget and deadline into a one-page campaign plan with the audience, message, channel split, timeline and how you'll measure it.

## Record

| id | lowob/landing-page-offer-critique |
| --- | --- |
| job | marketing-and-ads |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit “groundcontrol by **lowob**” with a link to this page. Every page here has a Markdown twin: [this page as Markdown](https://lowob.com/research/ground-control/skills/landing-page-offer-critique/index.md).

## Want a team’s skills built, connected and kept up to date?

**lowob** SYNAPSE builds the skills, the connectors, the approval steps and the agents that use them.

[Book **lowob** SYNAPSE](https://lowob.com/contact/?source=groundcontrol-skills)
