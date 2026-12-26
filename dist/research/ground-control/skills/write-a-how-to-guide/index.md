# Write a beginner how-to guide

Source: https://lowob.com/research/ground-control/skills/write-a-how-to-guide/
Publisher: lowob (https://lowob.com/)
Updated: 2026-12-23

> Summary: Writes a clear 101-level guide that walks a beginner through a task step by step, with the answer first, real checkpoints and the common mistakes.

**What it does:** Writes a clear 101-level guide that walks a beginner through a task step by step, with the answer first, real checkpoints and the common mistakes.

groundcontrol by **lowob** BETA · Skills library · Content writing · **lowob** original · Version 1.0 · Checked December 20, 2026

**Works in:** Claude apps (web, desktop), Claude Code, Claude API (Agent Skills), ChatGPT (Project or custom GPT instructions), Other agent builders (any tool that takes a system prompt).

**A person approves:** Nothing here, because the skill only reads and drafts.

## Can AI write a how-to guide a beginner can follow?

Yes, provided it tells you what it isn't sure about and somebody then tests the steps. This skill puts a checkpoint after every step, so the reader knows whether it worked before moving on, and it marks uncertain labels as [check] so you know where to look. Before you publish, open the product and do each step with the guide beside you, because that's the only way to settle those marks.

Read the timings with the same care. The Google Ads sample marks three things as [check], but it also says a test call shows up as a conversion "within a day or two" with no mark next to it, so confirm that before you repeat it. The skill suits a task with a clear start and finish. If you're explaining an idea and there's nothing to click through, start with the [content brief skill](https://lowob.com/research/ground-control/skills/write-a-content-brief/).

## Want this? Copy this skill

**Which block do I copy?** Using Claude apps, Claude Code or the Claude API? Copy the SKILL.md block. Using ChatGPT or another chatbot? Use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a SKILL.md file with a name, a description and the instructions.

SKILL.md

```
---
name: write-a-how-to-guide
description: "Writes beginner-friendly how-to guides and 101 explainers: a direct answer up top, what you need before you start, numbered steps with a checkpoint after each, common mistakes, and a short FAQ. Written for search and AI answers. Use for tutorials, setup guides, onboarding docs, 'how to set up X' articles and help center pages."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/write-a-how-to-guide/
---
# Write a beginner how-to guide

## Step 1: Confirm the task and the reader
One sentence: "This guide helps [who] [do what] in [about how long]." If the user didn't give the reader's starting point, assume a smart beginner who has never done it.

## Step 2: Structure
1. **Title:** "How to [task]" or "How to [task] (for [reader])".
2. **Answer first:** two to three sentences that give the whole process in short. A reader who stops here should still know what to do.
3. **Before you start:** accounts, tools, costs, time. Only what the user told you or what the task obviously needs. Mark anything uncertain `[check]`.
4. **Steps:** numbered. One action per step. Start each with a verb. After each step, a **Check:** line saying what the reader should see if it worked.
5. **Common mistakes:** three to five, each with the fix.
6. **FAQ:** three to five real questions, two-to-three-sentence answers.
7. **Next step:** one link or action.

## Step 3: Plain language rules
- Define a term the first time you use it, in a few words.
- Short sentences. No "simply" or "just": if it were simple they wouldn't need a guide.
- Name buttons and menus exactly as given. If you don't know the exact label, write it as `[menu name: check]` rather than guess.
- Don't invent prices, limits or feature names.
```

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

Paste-in version

```
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

# Write a beginner how-to guide

## Step 1: Confirm the task and the reader
One sentence: "This guide helps [who] [do what] in [about how long]." If the user didn't give the reader's starting point, assume a smart beginner who has never done it.

## Step 2: Structure
1. **Title:** "How to [task]" or "How to [task] (for [reader])".
2. **Answer first:** two to three sentences that give the whole process in short. A reader who stops here should still know what to do.
3. **Before you start:** accounts, tools, costs, time. Only what the user told you or what the task obviously needs. Mark anything uncertain `[check]`.
4. **Steps:** numbered. One action per step. Start each with a verb. After each step, a **Check:** line saying what the reader should see if it worked.
5. **Common mistakes:** three to five, each with the fix.
6. **FAQ:** three to five real questions, two-to-three-sentence answers.
7. **Next step:** one link or action.

## Step 3: Plain language rules
- Define a term the first time you use it, in a few words.
- Short sentences. No "simply" or "just": if it were simple they wouldn't need a guide.
- Name buttons and menus exactly as given. If you don't know the exact label, write it as `[menu name: check]` rather than guess.
- Don't invent prices, limits or feature names.
```

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named write-a-how-to-guide, and Claude packages it for you to add. Or make a folder named write-a-how-to-guide, save the text inside it as SKILL.md, zip the folder and upload it under Plugins (Add, then Upload plugin). Keep the folder name the same as the skill name, or the upload can fail. Custom skills need code execution turned on in Settings > Capabilities. On Team and Enterprise plans that's in the organization settings instead. Menu names move, so if yours look different, Anthropic's help pages have the current steps.
- **Claude Code:** make a folder ~/.claude/skills/write-a-how-to-guide/ (for you) or .claude/skills/write-a-how-to-guide/ (for one project) and save the text as SKILL.md inside it. Claude picks it when the task fits, or type /write-a-how-to-guide to call it. If you already added it in the Claude apps, Claude Code 2.1.273 or later can load it when you sign in with the same account.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to your requests, with the code execution tool included, because skills run in its container. A skill you've added in the Claude apps doesn't carry over to the API, so upload it there as well.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

Prompt to send

```
Write a beginner guide: how to set up a first Google Ads search campaign for a local plumbing business. Budget about $20 a day. Keep it under 600 words.
```

## What you should see

Tested by **lowob** on December 20, 2026.

This is what came back when the skill was followed strictly on the plumber's Google Ads prompt, and it stays under the 600 words asked for. Your guide will be worded differently, but every numbered step should still have a check under it.

### Before: the sample input

Sample input

```
How to set up a first Google Ads search campaign for a local plumbing business. Budget about $20 a day. Under 600 words.
```

### After: the skill’s output

Skill output

```
How to Set Up Your First Google Ads Search Campaign (for a Local Plumber)

Answer first: Create a Google Ads account, start a Search campaign with a "calls" or "leads" goal, target only the area you serve, add a small set of keywords people type when they need a plumber now, write one ad, and set a $20 daily budget. Check it every couple of days for the first two weeks.

Before you start
- A Google account and a payment method.
- Your service area (towns or a radius).
- A phone number and a page on your site about your services.
- About an hour.

Steps
1. Create your account at ads.google.com and choose to create a campaign. [menu names: check, Google changes them]
Check: you're on a screen asking for your campaign goal.

2. Pick your goal. Choose leads or phone calls, whichever brings you work.
Check: the campaign type options include Search.

3. Choose a Search campaign. Search ads show when people type into Google.
Check: you're asked for a campaign name and how to measure results.

4. Set your location to only the area you serve. Choose "presence" (people in your area), not "interest". [option wording: check]
Check: the map shows only your area.

5. Add 10 to 20 keywords. Think urgent and local: "emergency plumber", "plumber near me", "burst pipe repair". Add negative keywords for jobs you don't want, like "jobs" or "training".
Check: every keyword is something a paying customer would type.

6. Write one ad. Use your town, what you fix, and a reason to call (fast response, licensed, upfront quotes, only if true).
Check: the preview reads like something you'd say on the phone.

7. Set your budget to $20 a day. Leave bidding on the default for leads or calls to start.
Check: the summary shows $20 daily.

8. Turn on call tracking or conversion tracking so you can see which ads bring calls.
Check: a test call or form shows up as a conversion within a day or two.

Common mistakes
- Targeting a whole state. Fix: only the towns you'll drive to.
- Broad keywords like "plumbing". Fix: use urgent, local phrases and add negatives.
- No tracking. Fix: set up conversions before you spend.
- Changing everything daily. Fix: give it two weeks of data.

FAQ
Is $20 a day enough? It's enough to learn which keywords bring calls in a small area. Expect to adjust once you see results.
How fast will I get calls? Ads can start showing once approved, often within a day. [check]
Do I need a website? A clear service page helps. Call-focused ads can work with just a number.

Next step: after two weeks, read your search terms report and pause anything that isn't bringing jobs.
```

**What changed and why:** Menu labels it couldn't confirm are marked [check] instead of guessed, and nothing about Google's pricing or approval times is stated as fact.

## Make it yours

- Add your help center's house style (screenshots after each step, 'Tip' boxes).
- Give it the real menu labels from your product and remove the [check] rule.
- Run it with the [FAQ skill](https://lowob.com/research/ground-control/skills/faq-from-real-questions/) to build the FAQ from real customer questions.

## When it goes wrong

| What you see | What to do |
| --- | --- |
| It guesses menu names. | Ask it to mark any label it isn't sure of as [check], then fill those in from a live screen before you publish. |
| Steps bundle two actions. | Ask for 'one action per step' and to split any step with 'and'. |
| It's too advanced. | Tell it the reader's real starting point: 'has never logged into Google Ads'. |

## Tools this skill uses

- **Claude**: [groundcontrol review](https://lowob.com/synapse/tools/claude/); [vendor site](https://claude.ai)
- **ChatGPT**: [groundcontrol review](https://lowob.com/cortex/tools/chatgpt/); [vendor site](https://chatgpt.com)
- **Google Ads**: [listed in the groundcontrol tool directory](https://lowob.com/research/ground-control/tools/?q=Google%20Ads); [vendor site](https://ads.google.com)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It reads and drafts only. It never sends, posts, pays or deletes anything.

## Related skills

- [Write a content brief](https://lowob.com/research/ground-control/skills/write-a-content-brief/): Turns a topic and a target reader into a one-page brief a writer (or an agent) can execute: angle, questions to answer, outline, sources, and how you'll know it worked.
- [Turn one article into five posts](https://lowob.com/research/ground-control/skills/one-article-to-five-posts/): Breaks one article into five different social posts, each built around a different idea from the piece, ready for a person to review and schedule.
- [Write a newsletter from rough notes](https://lowob.com/research/ground-control/skills/newsletter-from-notes/): Turns a pile of links, bullet notes and half-thoughts into a readable newsletter issue with a subject line, a lead story and short items, ready for a person to review and send.

## Record

| id | lowob/write-a-how-to-guide |
| --- | --- |
| job | content-writing |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit “groundcontrol by **lowob**” with a link to this page. Every page here has a Markdown twin: [this page as Markdown](https://lowob.com/research/ground-control/skills/write-a-how-to-guide/index.md).

## Want a team’s skills built, connected and kept up to date?

**lowob** SYNAPSE builds the skills, the connectors, the approval steps and the agents that use them.

[Book **lowob** SYNAPSE](https://lowob.com/contact/?source=groundcontrol-skills)
