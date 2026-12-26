# Build a voice guide from your best writing

Source: https://lowob.com/research/ground-control/skills/build-voice-guide-from-samples/
Publisher: lowob (https://lowob.com/)
Updated: 2026-12-23

> Summary: Reads three to five samples of writing you like and turns them into a one-page voice card that other skills and teammates can follow.

**What it does:** Reads three to five samples of writing you like and turns them into a one-page voice card that other skills and teammates can follow.

groundcontrol by **lowob** BETA · Skills library · Editing and voice · **lowob** original · Version 1.0 · Checked December 20, 2026

**Works in:** Claude apps (web, desktop), Claude Code, Claude API (Agent Skills), ChatGPT (Project or custom GPT instructions), Other agent builders (any tool that takes a system prompt).

**A person approves:** Nothing here, because the skill only reads and drafts.

## How do I get AI to learn my writing style?

Give it three to five pieces you're proud of and have it write down only the patterns it can back up with a quote. That's what this skill does, and you end up with a card of under 150 words that you can paste into any chat instead of explaining your style again. Pick samples from different channels, because a habit that shows up in an email and a post is more likely to be yours than one that shows up once. If you've only got one good piece, you can still run it, but expect a rough card.

Read the test at the end before you rely on the card. In the sample it came back at 17 words when the skill asks for 40, and it leans hard on very short sentences because all three samples do. If you'd never announce something that way, add a longer piece and run it again. Once the card reads right, **lowob**'s guide to [writing in your brand voice](https://lowob.com/research/agents/write-in-your-brand-voice/) covers scoring drafts against it.

## Want this? Copy this skill

**Which block do I copy?** Using Claude apps, Claude Code or the Claude API? Copy the SKILL.md block. Using ChatGPT or another chatbot? Use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a SKILL.md file with a name, a description and the instructions.

SKILL.md

```
---
name: build-voice-guide-from-samples
description: "Analyzes three to five writing samples and produces a short, usable voice card: traits as 'this, not that', habits, banned words, a word bank and example lines, each backed by evidence from the samples. Use when starting brand voice work, onboarding writers or agents, or when asked to define, capture or document how a person or company writes."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/build-voice-guide-from-samples/
---
# Build a voice guide from samples

## Step 1: Collect
Ask for three to five samples the user is proud of, ideally from different channels. If they give only one, say the card will be rough.

## Step 2: Look for patterns, with evidence
For each pattern you name, quote a short piece of a sample that shows it. Look at:
- Sentence length and rhythm. Count roughly: mostly short, mixed, or long?
- Person: I, we, you, they.
- Contractions or not.
- How it opens (straight to the point, a question, a scene).
- Humor: none, dry, playful.
- Words that recur, and words it avoids.
- Formatting: lists, headers, bold, emoji.

## Step 3: Write the card (under 150 words)
- **Traits:** three to five, each "X, not Y".
- **Do:** four to six habits.
- **Don't:** four to six things, including words to avoid.
- **Word bank:** five to ten words or phrases.
- **Example lines:** two or three lines taken from the samples, quoted exactly.

## Step 4: Test it
Write a 40-word sample in the new voice on a neutral topic (for example, announcing new opening hours) so the user can see if the card works.

## Output
The card, the evidence list, and the test sample. Note any pattern that showed up in only one sample as "weak".
```

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

Paste-in version

```
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

# Build a voice guide from samples

## Step 1: Collect
Ask for three to five samples the user is proud of, ideally from different channels. If they give only one, say the card will be rough.

## Step 2: Look for patterns, with evidence
For each pattern you name, quote a short piece of a sample that shows it. Look at:
- Sentence length and rhythm. Count roughly: mostly short, mixed, or long?
- Person: I, we, you, they.
- Contractions or not.
- How it opens (straight to the point, a question, a scene).
- Humor: none, dry, playful.
- Words that recur, and words it avoids.
- Formatting: lists, headers, bold, emoji.

## Step 3: Write the card (under 150 words)
- **Traits:** three to five, each "X, not Y".
- **Do:** four to six habits.
- **Don't:** four to six things, including words to avoid.
- **Word bank:** five to ten words or phrases.
- **Example lines:** two or three lines taken from the samples, quoted exactly.

## Step 4: Test it
Write a 40-word sample in the new voice on a neutral topic (for example, announcing new opening hours) so the user can see if the card works.

## Output
The card, the evidence list, and the test sample. Note any pattern that showed up in only one sample as "weak".
```

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named build-voice-guide-from-samples, and Claude packages it for you to add. Or make a folder named build-voice-guide-from-samples, save the text inside it as SKILL.md, zip the folder and upload it under Plugins (Add, then Upload plugin). Keep the folder name the same as the skill name, or the upload can fail. Custom skills need code execution turned on in Settings > Capabilities. On Team and Enterprise plans that's in the organization settings instead. Menu names move, so if yours look different, Anthropic's help pages have the current steps.
- **Claude Code:** make a folder ~/.claude/skills/build-voice-guide-from-samples/ (for you) or .claude/skills/build-voice-guide-from-samples/ (for one project) and save the text as SKILL.md inside it. Claude picks it when the task fits, or type /build-voice-guide-from-samples to call it. If you already added it in the Claude apps, Claude Code 2.1.273 or later can load it when you sign in with the same account.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to your requests, with the code execution tool included, because skills run in its container. A skill you've added in the Claude apps doesn't carry over to the API, so upload it there as well.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

Prompt to send

```
Build a voice card from these three samples.

1. "We fixed the login bug. Sorry about Tuesday. If you still can't get in, reply to this email and a real person will sort it out."
2. "New this month: you can export reports to CSV. It's in Settings. That's it. That's the update."
3. "Our pricing page used to have nine plans. Now it has two. Nobody needed nine."
```

## What you should see

Tested by **lowob** on December 20, 2026.

This is what came back when the skill was followed strictly on the three short samples. Yours will be worded differently, but it should still have the card first, then the evidence for each trait, then a short test.

### Before: the sample input

Sample input

```
1. "We fixed the login bug. Sorry about Tuesday. If you still can't get in, reply to this email and a real person will sort it out."
2. "New this month: you can export reports to CSV. It's in Settings. That's it. That's the update."
3. "Our pricing page used to have nine plans. Now it has two. Nobody needed nine."
```

### After: the skill’s output

Skill output

```
VOICE CARD
Traits: Plain, not bland. Honest, not apologetic for show. Dry, not jokey.
Do: very short sentences; "we" and "you"; contractions; say the change first; own mistakes in a few words; end on a short dry line.
Don't: exclamation marks; hype words (exciting, thrilled); long explanations; corporate apology language.
Word bank: fixed, sorry, a real person, that's it, now, used to.
Example lines: "That's it. That's the update." / "Nobody needed nine."

Evidence
- Short sentences: all three samples; most sentences under 10 words.
- Change first: "We fixed the login bug." / "New this month:" / "used to have nine plans. Now it has two."
- Owns mistakes briefly: "Sorry about Tuesday."
- Dry closer: "That's it. That's the update." / "Nobody needed nine."
- Human help: "a real person will sort it out." (one sample only: weak)

Test (new opening hours)
We're open later now. Weekdays until 8, starting Monday. You asked. We listened. That's the whole announcement.
```

## Make it yours

- Run it on your own best emails or posts, then paste the card into the [brand voice skill](https://lowob.com/research/ground-control/skills/write-in-brand-voice/).
- Run it twice, once on writing you love and once on writing you hate, and put the second card's traits in your Don't list.
- Add a 'formality dial' line if you write for different audiences: 'Investors: one notch more formal.'

## When it goes wrong

| What you see | What to do |
| --- | --- |
| The card is generic ('clear, concise, friendly'). | Ask it to back every trait with a quote and drop any trait it can't quote. |
| It copies one sample's quirks as rules. | The skill's output marks single-sample patterns as weak. Delete the weak ones or add more samples. |
| The test sample overdoes the style. | Add 'dial it down 20%' to the card, or a line like 'one dry closer per piece, at most'. |

## Tools this skill uses

- **Claude**: [groundcontrol review](https://lowob.com/synapse/tools/claude/); [vendor site](https://claude.ai)
- **ChatGPT**: [groundcontrol review](https://lowob.com/cortex/tools/chatgpt/); [vendor site](https://chatgpt.com)
- **Notion**: [groundcontrol review](https://lowob.com/cortex/tools/notion/); [vendor site](https://notion.so)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It reads and drafts only. It never sends, posts, pays or deletes anything.

## Related skills

- [Write in your brand voice](https://lowob.com/research/ground-control/skills/write-in-brand-voice/): Writes or rewrites any copy to match a short brand voice card, then checks itself against the card.
- [Humanize AI drafts](https://lowob.com/research/ground-control/skills/humanize-ai-drafts/): Turns a stiff, generic AI draft into plain, specific writing that sounds like a person wrote it, without adding facts or changing the meaning.
- [Fact-check a draft against sources](https://lowob.com/research/ground-control/skills/fact-check-against-sources/): Pulls every checkable claim out of a draft and checks each one against the sources you provide, quoting the line that supports or contradicts it.

## Record

| id | lowob/build-voice-guide-from-samples |
| --- | --- |
| job | editing-and-voice |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit “groundcontrol by **lowob**” with a link to this page. Every page here has a Markdown twin: [this page as Markdown](https://lowob.com/research/ground-control/skills/build-voice-guide-from-samples/index.md).

## Want a team’s skills built, connected and kept up to date?

**lowob** SYNAPSE builds the skills, the connectors, the approval steps and the agents that use them.

[Book **lowob** SYNAPSE](https://lowob.com/contact/?source=groundcontrol-skills)
