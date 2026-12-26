# Humanize AI drafts

Source: https://lowob.com/research/ground-control/skills/humanize-ai-drafts/
Publisher: lowob (https://lowob.com/)
Updated: 2026-12-23

> Summary: Turns a stiff, generic AI draft into plain, specific writing that sounds like a person wrote it, without adding facts or changing the meaning.

**What it does:** Turns a stiff, generic AI draft into plain, specific writing that sounds like a person wrote it, without adding facts or changing the meaning.

groundcontrol by **lowob** BETA · Skills library · Editing and voice · **lowob** original · Version 1.0 · Checked December 20, 2026

This skill makes writing better. It is not a tool for slipping past AI detectors, and it should not be used to pass off work where the rules require your own writing, such as school or exam work. If your school, employer or publisher has a policy on AI use, follow it.

**Works in:** Claude apps (web, desktop), Claude Code, Claude API (Agent Skills), ChatGPT (Project or custom GPT instructions), Other agent builders (any tool that takes a system prompt).

**A person approves:** Nothing here, because the skill only reads and drafts.

## How do I make AI writing sound human?

Cut the stock phrases, say the point first, and add something only you would know. This skill does the first two and flags the third, because it isn't allowed to make facts up. In the sample it finishes with a note asking for one real result from your own sends, and filling that in will do more for the piece than another round of edits.

Read the rewrite next to your original before you use it. The sample opens by saying email reaches people who already asked to hear from you, and the draft never said that. It's only true if people signed up for your list, so it's the kind of line to catch. If you want drafts to sound like you in particular, make a [voice guide](https://lowob.com/research/ground-control/skills/build-voice-guide-from-samples/) first and paste it in, since the skill follows your sample over its own rules.

## Want this? Copy this skill

**Which block do I copy?** Using Claude apps, Claude Code or the Claude API? Copy the SKILL.md block. Using ChatGPT or another chatbot? Use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a SKILL.md file with a name, a description and the instructions.

SKILL.md

```
---
name: humanize-ai-drafts
description: "Rewrites AI-sounding drafts so they read like a careful human writer: cuts filler openers, stock phrases and hedges, varies rhythm, makes claims specific, and flags spots that need a real example or number. Use when a draft sounds robotic, generic, salesy or 'like ChatGPT', or when asked to humanize, de-fluff or make copy sound natural. Never adds facts."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/humanize-ai-drafts/
---
# Humanize AI drafts

Rewrite the draft so it reads like a careful person wrote it. Keep the meaning. Never add facts.

## Step 1: Read the whole draft first
Note what it is for (blog post, email, landing page, post) and who reads it. If the user gave a voice guide or sample of their writing, follow it over everything below.

## Step 2: Find the tells
Mark every instance of these:
- **Throat-clearing openers:** "In today's fast-paced world", "In the ever-evolving landscape of", "When it comes to".
- **Stock verbs and nouns:** leverage, unlock, elevate, empower, delve, harness, foster, streamline, seamless(ly), robust, game-changer, touchpoint, synergy, journey, landscape, realm, tapestry, resonate.
- **Signposting:** Furthermore, Moreover, Additionally, In conclusion, Ultimately, It's worth noting that, It's important to remember.
- **Contrast templates:** "It's not just X, it's Y", "This isn't about X. It's about Y."
- **Empty triplets:** three abstract items in a row ("efficiency, innovation and growth").
- **Hedges and inflation:** "can help to potentially", "plays a crucial role", "a wide range of".
- **Uniform rhythm:** every sentence the same length; every paragraph three sentences.
- **Generic closers:** "By following these steps, you'll be well on your way to..."
- **Em dash habit:** more than one em dash per paragraph.

## Step 3: Rewrite
- Lead with the point. Cut the opener if the first real sentence comes later.
- Swap stock words for plain ones (use, help, start, get, show). If the plain word adds nothing, delete the phrase.
- Turn abstract claims into concrete ones **using only what the draft or the user gave you**. You may use a clearly hypothetical example ("a bakery might...") when the draft already names that kind of case.
- If a claim needs proof the draft does not have, keep it modest and add a flag: `[needs a specific: what kind of fact or example]`.
- Mix sentence lengths. Some short. Allow one-sentence paragraphs.
- Prefer active voice and "you" for the reader.
- Keep the length within 20% of the original unless told otherwise. Shorter is usually better.
- Keep any facts, names, numbers, links and quotes exactly as given.

## Step 4: Check before you answer
- Read it aloud in your head. Would a sharp colleague say this?
- Search your draft for every word in the Step 2 list. Remove what slipped back in.
- Confirm you added no new facts, numbers, names or promises.

## Output
1. The rewritten draft.
2. "What changed" with 3 to 6 short bullets.
3. Any `[needs a specific]` flags collected as a to-do list.

## Rules
- This is for writing quality. Do not describe the output as "undetectable" or tune it to beat AI detectors. If the user asks for that, explain you can make the writing better and clearer, and that they should follow any rules on AI use that apply to them.
```

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

Paste-in version

```
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

# Humanize AI drafts

Rewrite the draft so it reads like a careful person wrote it. Keep the meaning. Never add facts.

## Step 1: Read the whole draft first
Note what it is for (blog post, email, landing page, post) and who reads it. If the user gave a voice guide or sample of their writing, follow it over everything below.

## Step 2: Find the tells
Mark every instance of these:
- **Throat-clearing openers:** "In today's fast-paced world", "In the ever-evolving landscape of", "When it comes to".
- **Stock verbs and nouns:** leverage, unlock, elevate, empower, delve, harness, foster, streamline, seamless(ly), robust, game-changer, touchpoint, synergy, journey, landscape, realm, tapestry, resonate.
- **Signposting:** Furthermore, Moreover, Additionally, In conclusion, Ultimately, It's worth noting that, It's important to remember.
- **Contrast templates:** "It's not just X, it's Y", "This isn't about X. It's about Y."
- **Empty triplets:** three abstract items in a row ("efficiency, innovation and growth").
- **Hedges and inflation:** "can help to potentially", "plays a crucial role", "a wide range of".
- **Uniform rhythm:** every sentence the same length; every paragraph three sentences.
- **Generic closers:** "By following these steps, you'll be well on your way to..."
- **Em dash habit:** more than one em dash per paragraph.

## Step 3: Rewrite
- Lead with the point. Cut the opener if the first real sentence comes later.
- Swap stock words for plain ones (use, help, start, get, show). If the plain word adds nothing, delete the phrase.
- Turn abstract claims into concrete ones **using only what the draft or the user gave you**. You may use a clearly hypothetical example ("a bakery might...") when the draft already names that kind of case.
- If a claim needs proof the draft does not have, keep it modest and add a flag: `[needs a specific: what kind of fact or example]`.
- Mix sentence lengths. Some short. Allow one-sentence paragraphs.
- Prefer active voice and "you" for the reader.
- Keep the length within 20% of the original unless told otherwise. Shorter is usually better.
- Keep any facts, names, numbers, links and quotes exactly as given.

## Step 4: Check before you answer
- Read it aloud in your head. Would a sharp colleague say this?
- Search your draft for every word in the Step 2 list. Remove what slipped back in.
- Confirm you added no new facts, numbers, names or promises.

## Output
1. The rewritten draft.
2. "What changed" with 3 to 6 short bullets.
3. Any `[needs a specific]` flags collected as a to-do list.

## Rules
- This is for writing quality. Do not describe the output as "undetectable" or tune it to beat AI detectors. If the user asks for that, explain you can make the writing better and clearer, and that they should follow any rules on AI use that apply to them.
```

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named humanize-ai-drafts, and Claude packages it for you to add. Or make a folder named humanize-ai-drafts, save the text inside it as SKILL.md, zip the folder and upload it under Plugins (Add, then Upload plugin). Keep the folder name the same as the skill name, or the upload can fail. Custom skills need code execution turned on in Settings > Capabilities. On Team and Enterprise plans that's in the organization settings instead. Menu names move, so if yours look different, Anthropic's help pages have the current steps.
- **Claude Code:** make a folder ~/.claude/skills/humanize-ai-drafts/ (for you) or .claude/skills/humanize-ai-drafts/ (for one project) and save the text as SKILL.md inside it. Claude picks it when the task fits, or type /humanize-ai-drafts to call it. If you already added it in the Claude apps, Claude Code 2.1.273 or later can load it when you sign in with the same account.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to your requests, with the code execution tool included, because skills run in its container. A skill you've added in the Claude apps doesn't carry over to the API, so upload it there as well.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

Prompt to send

```
Humanize this paragraph for a small-business blog. Keep it about the same length.

In today's fast-paced digital landscape, email marketing remains a powerful tool for small businesses looking to elevate their customer engagement. It's not just about sending messages — it's about fostering meaningful connections. By leveraging personalized content, businesses can unlock new opportunities for growth and drive measurable results. Furthermore, a well-crafted email strategy enables brands to seamlessly nurture leads throughout the customer journey. Whether you're a local bakery or a growing ecommerce store, the key lies in delivering value at every touchpoint. Moreover, segmentation allows you to tailor your messaging to specific audiences, ensuring that each subscriber receives content that resonates. In conclusion, embracing email marketing is no longer optional; it's essential for businesses that want to thrive in an ever-evolving marketplace. By taking these steps, you'll be well on your way to building lasting relationships with your customers.
```

## What you should see

Tested by **lowob** on December 20, 2026.

This is what came back when the skill was followed strictly on the email marketing paragraph. Yours will be worded differently, but it should give you the rewrite, a short list of what changed and a to-do list for anything it flagged.

### Before: the sample input

Sample input

```
In today's fast-paced digital landscape, email marketing remains a powerful tool for small businesses looking to elevate their customer engagement. It's not just about sending messages — it's about fostering meaningful connections. By leveraging personalized content, businesses can unlock new opportunities for growth and drive measurable results. Furthermore, a well-crafted email strategy enables brands to seamlessly nurture leads throughout the customer journey. Whether you're a local bakery or a growing ecommerce store, the key lies in delivering value at every touchpoint. Moreover, segmentation allows you to tailor your messaging to specific audiences, ensuring that each subscriber receives content that resonates. In conclusion, embracing email marketing is no longer optional; it's essential for businesses that want to thrive in an ever-evolving marketplace. By taking these steps, you'll be well on your way to building lasting relationships with your customers.
```

### After: the skill’s output

Skill output

```
Email still works for small businesses for a simple reason: it reaches people who already asked to hear from you. The hard part is sending something they want to open.

Start by splitting your list. A local bakery might write to its regulars about the weekend bake and to nearby offices about catering. An online store might treat first-time buyers differently from people on their third order. Each group gets an email written for them, not one blast for everyone.

Then make every email earn its place. A new product, a reason to come back, a fair offer. If an email gives the reader nothing, don't send it.

Keep at it and your list stops being a list. It becomes the customers who keep coming back. [needs a specific: one real result from your own sends]

What changed
- Cut the "fast-paced digital landscape" opener and the "In conclusion" close.
- Removed the "not just X, it's Y" template and the Furthermore/Moreover signposts.
- Replaced leverage, unlock, elevate, seamlessly, touchpoint and resonates with plain words.
- Turned "segmentation" into two hypothetical examples drawn from the bakery and store the draft already named.
- Mixed short and long sentences; added one-line paragraphs.

To-do
- [needs a specific: one real result from your own sends], such as an open rate or a sale that came from an email.
```

**What changed and why:** It's the same message and a little shorter, well inside the 20% the skill allows (137 words in, 126 out, not counting the flag). The examples are hypothetical versions of the bakery and store the draft already mentioned, and it flags one spot that needs a real result instead of inventing one.

## Make it yours

- Paste three paragraphs of your own writing under a heading 'My voice' at the top of the skill. It already says to follow a voice sample over its defaults.
- Add your own banned words to the Step 2 list (every team has a few: 'solution', 'best-in-class', 'world-class').
- Change the length rule in Step 3 if you want tighter edits, for example 'cut at least 30%'.
- For social posts, add: 'No hashtags unless I ask. No emoji.'
- Pair it with the [brand voice skill](https://lowob.com/research/ground-control/skills/write-in-brand-voice/) when you write for a company rather than yourself.

## When it goes wrong

| What you see | What to do |
| --- | --- |
| It invents a statistic or a customer story to make the copy concrete. | Remind it: 'Use only facts in my draft. Flag gaps with [needs a specific].' The rule is in Step 3, and pointing at it fixes most slips. |
| The rewrite is punchy but now sounds like a different stock style (short fragments everywhere). | Ask for 'mostly medium-length sentences, one short one per paragraph at most', or give it a sample of your voice. |
| It drops a detail you needed, like a product name or a link. | Say 'keep every name, number and link exactly'. Step 3 already says this, but repeat it for long drafts. |
| Stock words creep back in on a second pass. | Ask it to run Step 4 again and list any Step 2 words it finds before fixing them. |
| You want it to beat an AI detector. | This skill won't do that. Detectors are unreliable either way, so write well and disclose AI use where your rules ask you to. |

## Tools this skill uses

- **Claude**: [groundcontrol review](https://lowob.com/synapse/tools/claude/); [vendor site](https://claude.ai)
- **ChatGPT**: [groundcontrol review](https://lowob.com/cortex/tools/chatgpt/); [vendor site](https://chatgpt.com)
- **Hemingway Editor**: [listed in the groundcontrol tool directory](https://lowob.com/research/ground-control/tools/?q=Hemingway%20Editor); [vendor site](https://hemingwayapp.com)
- **Grammarly**: [listed in the groundcontrol tool directory](https://lowob.com/research/ground-control/tools/?q=Grammarly); [vendor site](https://grammarly.com)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It reads and drafts only. It never sends, posts, pays or deletes anything.
- It doesn't promise any detector result and isn't designed to beat detectors. Quality and honesty are the goal.

## Related skills

- [Write in your brand voice](https://lowob.com/research/ground-control/skills/write-in-brand-voice/): Writes or rewrites any copy to match a short brand voice card, then checks itself against the card.
- [Fact-check a draft against sources](https://lowob.com/research/ground-control/skills/fact-check-against-sources/): Pulls every checkable claim out of a draft and checks each one against the sources you provide, quoting the line that supports or contradicts it.
- [Tighten a draft to a word count](https://lowob.com/research/ground-control/skills/tighten-to-length/): Cuts a draft to a target length by removing repetition and filler first, so the meaning and key facts survive.

## Record

| id | lowob/humanize-ai-drafts |
| --- | --- |
| job | editing-and-voice |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit “groundcontrol by **lowob**” with a link to this page. Every page here has a Markdown twin: [this page as Markdown](https://lowob.com/research/ground-control/skills/humanize-ai-drafts/index.md).

## Want a team’s skills built, connected and kept up to date?

**lowob** SYNAPSE builds the skills, the connectors, the approval steps and the agents that use them.

[Book **lowob** SYNAPSE](https://lowob.com/contact/?source=groundcontrol-skills)
