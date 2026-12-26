# Write in your brand voice

Source: https://lowob.com/research/ground-control/skills/write-in-brand-voice/
Publisher: lowob (https://lowob.com/)
Updated: 2026-12-23

> Summary: Writes or rewrites any copy to match a short brand voice card, then checks itself against the card.

**What it does:** Writes or rewrites any copy to match a short brand voice card, then checks itself against the card.

groundcontrol by **lowob** BETA · Skills library · Editing and voice · **lowob** original · Version 1.0 · Checked December 20, 2026

**Works in:** Claude apps (web, desktop), Claude Code, Claude API (Agent Skills), ChatGPT (Project or custom GPT instructions), Other agent builders (any tool that takes a system prompt).

**A person approves:** None: the skill only reads and drafts.

You need a voice card, or two or three samples of copy you like so it can build a quick one. To do the card properly first, use [Build a voice guide from your best writing](https://lowob.com/research/ground-control/skills/build-voice-guide-from-samples/). If you only want a draft to stop sounding like AI, [Humanize AI drafts](https://lowob.com/research/ground-control/skills/humanize-ai-drafts/) is simpler and doesn't need a card.

## Want this? Copy this skill

**Which block do I copy?** Using Claude apps, Claude Code or the Claude API? Copy the SKILL.md block. Using ChatGPT or another chatbot? Use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a SKILL.md file with a name, a description and the instructions.

SKILL.md

```
---
name: write-in-brand-voice
description: "Writes and rewrites copy in a specific brand voice using a voice card (traits, do and don't lists, word bank, example lines). Builds a quick card from samples if none exists, writes the piece, then scores it against each trait. Use for on-brand emails, product pages, posts, ads and announcements, or when asked to 'make this sound like us'."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/write-in-brand-voice/
---
# Write in your brand voice

## Step 1: Get the voice card
Look for a voice card in the conversation or project files. A card has:
- **Three to five traits**, each with "this, not that" (for example "Warm, not gushing").
- **Do:** habits (short sentences, contractions, second person).
- **Don't:** banned words, styles, claims.
- **Word bank:** words the brand uses, and the words it uses instead of jargon.
- **Two or three example lines** that sound exactly right.

If there is no card, ask for two or three samples of copy the brand likes. Build a card from them (see the voice guide skill) and show it before writing. If the user wants to skip this, write a draft and label the voice "assumed".

## Step 2: Write
- Follow the card over your own defaults.
- Match the format asked for (length, channel, structure).
- Use the word bank naturally; never stuff it.
- Never add product claims, prices, dates or promises that the user did not give you.

## Step 3: Score yourself
For each trait, give a score from 1 to 5 and one line of evidence from your draft. Fix anything below 4 before you answer. Check the Don't list word by word.

## Output
1. The copy.
2. A short voice check: each trait, score, evidence.
3. Anything you had to assume.
```

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

Paste-in version

```
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

# Write in your brand voice

## Step 1: Get the voice card
Look for a voice card in the conversation or project files. A card has:
- **Three to five traits**, each with "this, not that" (for example "Warm, not gushing").
- **Do:** habits (short sentences, contractions, second person).
- **Don't:** banned words, styles, claims.
- **Word bank:** words the brand uses, and the words it uses instead of jargon.
- **Two or three example lines** that sound exactly right.

If there is no card, ask for two or three samples of copy the brand likes. Build a card from them (see the voice guide skill) and show it before writing. If the user wants to skip this, write a draft and label the voice "assumed".

## Step 2: Write
- Follow the card over your own defaults.
- Match the format asked for (length, channel, structure).
- Use the word bank naturally; never stuff it.
- Never add product claims, prices, dates or promises that the user did not give you.

## Step 3: Score yourself
For each trait, give a score from 1 to 5 and one line of evidence from your draft. Fix anything below 4 before you answer. Check the Don't list word by word.

## Output
1. The copy.
2. A short voice check: each trait, score, evidence.
3. Anything you had to assume.
```

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named write-in-brand-voice; Claude packages it for you to add. Or make a folder named write-in-brand-voice, save the text inside it as SKILL.md, zip the folder and upload it under Plugins (Add, then Upload). Custom skills need code execution turned on in Settings > Capabilities. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder ~/.claude/skills/write-in-brand-voice/ (for you) or .claude/skills/write-in-brand-voice/ (for one project) and save the text as SKILL.md inside it. Claude picks it when the task fits, or type /write-in-brand-voice to call it. If you already added it in the Claude apps, Claude Code 2.1.273 or later can load it when you sign in with the same account.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests; skills in the API need the code execution tool. A skill you've added in the Claude apps doesn't carry over to the API, so upload it there as well.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

Prompt to send

```
Here's our voice card, then a draft. Rewrite the draft in our voice.

VOICE CARD (Northside Roasters, a neighborhood coffee roaster)
Traits: Friendly, not cute. Direct, not curt. Proud of craft, not snobby.
Do: short sentences, contractions, talk to "you", name the coffee.
Don't: "artisanal", "elevate", exclamation marks, coffee-snob jargon.
Word bank: roast day, fresh, the bar, regulars, beans.
Example line: "Roast day is Tuesday. Come early, the Ethiopia goes fast."

DRAFT
We are thrilled to announce the launch of our new artisanal seasonal blend! This exquisite offering features complex tasting notes of dark chocolate and cherry, carefully crafted to elevate your morning ritual. Available now in-store and online while supplies last!
```

## What you should see

Tested by **lowob** on December 20, 2026.

This is what came back when **lowob** followed the skill strictly on a sample coffee roaster's card and draft. Your copy will read differently, but it should come with a score and a line of evidence for each trait, plus a list of anything it assumed.

### Before: the sample input

Sample input

```
We are thrilled to announce the launch of our new artisanal seasonal blend! This exquisite offering features complex tasting notes of dark chocolate and cherry, carefully crafted to elevate your morning ritual. Available now in-store and online while supplies last!
```

### After: the skill’s output

Skill output

```
Our winter blend is here. It tastes like dark chocolate and cherry, and it's built for the first cup of a cold morning.

You can grab a bag at the bar or order online. We roasted a small batch, so when it's gone, it's gone.

Voice check
- Friendly, not cute: 4. "built for the first cup of a cold morning" is warm without gushing.
- Direct, not curt: 5. Two short paragraphs; what it is, where to get it.
- Proud of craft, not snobby: 4. Plain tasting notes, no jargon.
- Don't list: no "artisanal", no "elevate", no exclamation marks.

Assumed
- "Winter blend" for "seasonal blend". Change it if the name is different.
- "Small batch" stands in for "while supplies last". Confirm the batch really is small.
```

**What changed and why:** The facts (two tasting notes, in-store and online, limited supply) stayed. The banned words and exclamation marks went, and the two assumptions are listed instead of slipped in.

## Make it yours

- Swap the sample card for yours and keep it under 150 words, because longer cards get followed less closely.
- If there's something you can't say for legal reasons, add it as a 'never say' line (for example 'never say guaranteed').
- Keep the card in a Project's files or your Claude Code project folder so every chat uses the same card.
- Add notes for each channel to the card, such as 'On LinkedIn, one line per paragraph. In email, subject lines under 45 characters.'

## When it goes wrong

| What you see | What to do |
| --- | --- |
| The copy mimics the example lines too closely. | Add to the card: 'Example lines show tone, not wording. Don't reuse them.' |
| Scores are all 5s and the copy still feels off. | Ask it to score again as a second reader, 'a skeptical regular', and to quote the weakest line. |
| It adds a claim the brand can't back up. | Take it out, since Step 2 forbids it, and add that claim to the card's Don't list so it stays out. |
| No card and no samples. | Ask for three short options in different tones, pick one and turn it into your card. |

## What goes on a voice card?

A voice card has three to five traits written as "this, not that", a list of habits to follow, a list of words and claims to avoid, a word bank, and two or three example lines. The Northside Roasters card in the sample prompt covers that in about 50 words with only one example line, so you don't need much to get started.

## Can you trust the scores?

Treat them as a pointer, because the model is grading its own draft. It's also told to fix anything below 4 before it answers, so you'd expect to see mostly high numbers. The evidence line and the list of assumptions tell you more. In the sample, "small batch" was the model's stand-in for "while supplies last", and the list is where you'd catch that.

## Tools this skill uses

- **Claude**: [groundcontrol review](https://lowob.com/synapse/tools/claude/); [vendor site](https://claude.ai)
- **ChatGPT**: [groundcontrol review](https://lowob.com/cortex/tools/chatgpt/); [vendor site](https://chatgpt.com)
- **Notion**: [groundcontrol review](https://lowob.com/cortex/tools/notion/); [vendor site](https://notion.so)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It reads and drafts only. It never sends, posts, pays or deletes anything.
- If the card is built from one person's writing, get that person's OK before you use it.

## Related skills

- [Humanize AI drafts](https://lowob.com/research/ground-control/skills/humanize-ai-drafts/): Turns a stiff, generic AI draft into plain, specific writing that sounds like a person wrote it, without adding facts or changing the meaning.
- [Fact-check a draft against sources](https://lowob.com/research/ground-control/skills/fact-check-against-sources/): Pulls every checkable claim out of a draft and checks each one against the sources you provide, quoting the line that supports or contradicts it.
- [Build a voice guide from your best writing](https://lowob.com/research/ground-control/skills/build-voice-guide-from-samples/): Reads three to five samples of writing you like and turns them into a one-page voice card that other skills and teammates can follow.

## Record

| id | lowob/write-in-brand-voice |
| --- | --- |
| job | editing-and-voice |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit “groundcontrol by **lowob**” with a link to this page. Every page here has a Markdown twin: [this page as Markdown](https://lowob.com/research/ground-control/skills/write-in-brand-voice/index.md).

## Want a team’s skills built, connected and kept up to date?

**lowob** SYNAPSE builds the skills, the connectors, the approval steps and the agents that use them.

[Book **lowob** SYNAPSE](https://lowob.com/contact/?source=groundcontrol-skills)
