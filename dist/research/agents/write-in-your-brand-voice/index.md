# How to make AI write in your brand voice (voice card + skill)

Source: https://lowob.com/research/agents/write-in-your-brand-voice/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Growth

> Summary: Copy a voice-card skill that writes in your brand voice, then scores the draft against each trait. Build the card from three samples. Works in Claude.

**To make AI write in your brand voice, give it a short voice card (traits, do and don't lists, a word bank and example lines) and have it score each draft against that card. The card sets the target and the score shows where a draft drifts, so a person fixes the card once instead of fixing every draft. Copy the skill below to do both in a single chat.**

**IN SHORT:** A voice card is one page that says how your company sounds. The skill writes with it, grades itself trait by trait, and you read the draft and the grades before anything goes out.

## Key facts

| Fact | Detail |
| --- | --- |
| What a skill is | A folder holding a `SKILL.md` file, plus optional folders for scripts and references ([Agent Skills spec](https://agentskills.io/specification)) |
| How to install this one | claude.ai: ZIP the folder and upload it under Plugins, or Customize > Skills on the older menu ([Claude help](https://support.claude.com/en/articles/12512180)). Claude Code: `.claude/skills/<name>/SKILL.md` or `~/.claude/skills/<name>/SKILL.md` ([Claude Code docs](https://code.claude.com/docs/en/skills)). ChatGPT describes skills as reusable workflows ([OpenAI Academy](https://openai.com/academy/skills)); which plans include them is not confirmed as of December 20, 2026 |
| Claude styles are becoming skills | Anthropic plans to move every custom style over to a skill for you. Moved styles start switched off, so you turn on the ones you want under Customize > Skills and then call one with `/{style-name}-style` ([Claude help: styles](https://support.claude.com/en/articles/10181068-configure-and-use-styles)). The article gives no date for the change, so recheck it |
| AI use should be clear | Google's helpful-content self-test asks whether pages carry a byline where readers expect one and whether AI use is clear to visitors ([Google Search Central](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)) |
| How content was made | Google suggests telling readers how content was created ([Google Search Central](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content)) |
| Prices (groundcontrol) | Claude: $20 a month, or $17 on annual billing ($200). ChatGPT Go: $8 a month ([Claude](https://lowob.com/synapse/tools/claude/), [ChatGPT](https://lowob.com/cortex/tools/chatgpt/)). Copy.ai: $29 a month. Anyword: $49 a user a month. Jasper: $69 a user a month ([groundcontrol tools](https://lowob.com/research/ground-control/tools/)). Writer: pricing on request |
| Cost to run | A chat plan covers it. The card adds a few hundred tokens a run |

## Want this? Copy this skill

If you want every draft to sound like your company and not like a chatbot, copy this skill. You give it a short voice card (or let it build one from samples), and it writes the piece and then scores the result against each trait on the card. It's the [brand voice skill](https://lowob.com/research/ground-control/skills/write-in-brand-voice/) from the **lowob** library, unchanged, and if you don't have a card yet, another skill there will [build a voice guide from samples](https://lowob.com/research/ground-control/skills/build-voice-guide-from-samples/).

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

## Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `write-in-brand-voice`, ZIP the folder, and upload it under Plugins (Add, then "Upload plugin"), or at Customize > Skills > + > Create skill > "Upload a skill" if your sidebar still shows that. This needs code execution turned on. Menu names move, so check Claude's current help article.
- **Claude Code:** save it to `.claude/skills/write-in-brand-voice/SKILL.md` in a project, or `~/.claude/skills/write-in-brand-voice/SKILL.md` for every project. Then type `/write-in-brand-voice`.
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered. **lowob** hasn't confirmed which ChatGPT plans include skills as of December 20, 2026, so check OpenAI's [Skills in ChatGPT](https://help.openai.com/en/articles/20001066-skills-in-chatgpt) article.
- **First message:** Paste your voice card (or three samples of your best writing), then: "Write a 120-word product announcement about [topic] in this voice."

## What you should see

**lowob** tested this on December 20, 2026, by following the skill text exactly on the sample below, which is one run on one made-up announcement from a coffee roaster. Your output will differ in wording, so your own run is the real check. The sample card said: friendly, not cute; direct, not curt; proud of craft, not snobby. Don't use "artisanal", "elevate" or exclamation marks.

*Input / before:*

> We are thrilled to announce the launch of our new artisanal seasonal blend. This exquisite offering features complex tasting notes of dark chocolate and cherry, carefully crafted to elevate your morning ritual. Available now in-store and online while supplies last.

*Output / after:*

> Our winter blend is here. It tastes like dark chocolate and cherry, and it's built for the first cup of a cold morning.
>
> You can grab a bag at the bar or order online. We roasted a small batch, so when it's gone, it's gone.
>
> Voice check
> - Friendly, not cute: 4. "built for the first cup of a cold morning" is warm without gushing.
> - Direct, not curt: 5. Two short paragraphs; what it is, where to get it.
> - Proud of craft, not snobby: 4. Plain tasting notes, no jargon.
> - Don't list: no "artisanal", no "elevate", no exclamation marks.
>
> Assumed
> - "Winter blend" for "seasonal blend". Change it if the name is different.
> - "Small batch" stands in for "while supplies last". Confirm the batch really is small.

## Make it yours

1. Replace the sample card with yours. Keep it under 150 words. That limit is a rule of thumb.
2. Add one 'never say' legal line if you have one (for example 'never say guaranteed').
3. Keep the card in a Project's files or your Claude Code project folder so every chat uses the same card.
4. Add channel notes to the card: 'On LinkedIn, one line per paragraph. In email, subject lines under 45 characters.'
5. Build the voice card first with the library skill that helps you [build a voice guide from samples](https://lowob.com/research/ground-control/skills/build-voice-guide-from-samples/) (three to five samples), then paste it under the skill's card heading.
6. The `description`: add the trigger words your team actually types, so the skill loads when it should.

## When it goes wrong

The usual failure is that the copy mimics your example lines too closely, and you can fix that by adding one line to the card: "Example lines show tone, not wording. Don't reuse them." You might also get scores that are all 5s while the copy still feels off. When that happens, ask for scores from a second reader, "a skeptical regular", and have it quote the weakest line.

## What is a voice card?

A voice card is a one-page description of how your company writes, short enough that a model will actually follow it. It has five parts, and the illustration here is for Quillmoor, **lowob**'s made-up 12-person company, where the marketing lead built the card from the founder's three best posts. The card content is invented for the example.

| Part | What goes in it | Quillmoor example |
| --- | --- | --- |
| Traits | Three to five, each as "this, not that" | Plain, not clipped. Dry, not jokey. Confident, not pushy |
| Do | Habits | Short sentences, contractions, "you" |
| Don't | Banned words, styles, claims | No exclamation marks, no "thrilled", never "guaranteed" |
| Word bank | Words you use, and plain words for jargon | "customers" not "end users" |
| Example lines | Two or three that sound right | A line each from the founder's posts |

**lowob** would keep the whole card under 150 words. That's a rule of thumb and not a tested limit, and the idea is that a short card is easier for a model to follow all the way through.

## How do you build one from three writing samples?

Pick three pieces you'd be happy to see your name on. Paste them into a chat and ask for traits in the "this, not that" form, then the banned words you never used, then two lines worth keeping. Read what comes back and strike anything that isn't true of you. The skill can do this too: with no card, it asks for two or three samples, builds a card and shows it before writing. If you skip that, it writes a draft and labels the voice "assumed".

One caution. A card built from a named person's writing needs that person's consent.

![The card sets the voice and the score keeps it honest](https://lowob.com/assets/agents/write-in-your-brand-voice-1.svg)

The card sets the voice and the score keeps it honest

Text version of this visual

1. Input: Voice card (or 3 samples)
2. Agent step: Write the piece
3. Agent step: Score each trait with a quote
4. Agent step: Revise the weakest trait
5. Person approves: You read draft and score
6. Output: On-voice draft

## How does the skill use the card?

The skill uses the card in three steps: it looks for one in the chat or your project files, writes the piece following the card over its own defaults, and then scores itself. It's also told not to add product claims, prices, dates or promises you didn't give it. The sample still wrote "small batch" and flagged it, so check the assumptions list. That rule matters more than it looks, because on-voice copy that invents a feature is worse than flat copy that's right.

## How does the score work?

For each trait the skill gives a score from 1 to 5, with one line of evidence from the draft. It fixes anything below 4 before answering, and it checks your Don't list word by word. In the sample run, the three traits scored 4, 5 and 4, and the Don't list showed no "artisanal", no "elevate" and no exclamation marks.

Treat the scores as a pointer and not a measurement, since the model is grading its own work. **lowob** ran this once and hasn't averaged scores across several requests yet, so it makes no claim about how much the skill improves a draft.

## How do you keep voice across a team?

Keep one card in one place: inside the skill, or as a file in a shared project folder, so every chat starts from the same page. At Quillmoor the marketing lead owns the card, and everyone drafting product notes and emails uses it. Add channel notes to the card, such as one line per paragraph on LinkedIn or subject lines under 45 characters in email. Run the voice step first, then humanize the draft, then tighten it. See [humanize AI drafts](https://lowob.com/research/agents/humanize-ai-drafts/) for the second step.

![The five parts of this agent and which ones it uses.](https://lowob.com/assets/agents/write-in-your-brand-voice-2.svg)

The five parts of this agent

Text version of this visual

1. Model, used. A capable chat model writes and scores.
2. Instructions, used. The voice card.
3. Skills, used. write-in-brand-voice; optional build-voice-guide-from-samples
4. Tools, not used
5. Memory, used. The voice card is kept in the skill or a project file.

## How is this different from Claude styles?

A style is a saved writing preset inside Claude. Anthropic's help article says custom styles are being migrated to skills, so the two are converging. A skill is the more portable of the two, because it's a folder of plain text you can paste into another app, and it keeps the card, the writing steps and the scoring step together in one place.

## Where does a person step in?

A person reads the draft and the trait score before anything is sent or published, owns the voice card, and decides when it changes. The skill never publishes, and it should never imitate a real person's voice without that person's consent.

![What the agent does alone, what a person approves, and what it never does.](https://lowob.com/assets/agents/write-in-your-brand-voice-4.svg)

The skill writes and scores; a person publishes

Text version of this visual

1. Runs alone: Draft in the voice: Reads only the card
2. Runs alone: Score against the card: Shows quotes
3. Needs a person: Publish or send: Account owner
4. Needs a person: Change the voice card: Brand owner
5. Never: Imitate a real person's voice without consent: Legal and trust risk
6. Rule: The card is the rule. A person owns the brand.

## What lowob would do

1. Gather three samples of your best writing this week.
2. Build a card from them, cut it to under 150 words, and cross out anything untrue.
3. Paste the card and the skill into a chat and run one real request, such as a product announcement.
4. Read the scores and the weakest quoted line, then fix the card, not the draft.
5. Save the card where your team can find it.

If you'd like one voice across your team's AI writing, [book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse). Engagements start from a fixed scope.

## Common questions

### Do I need a long brand guide?

No. One page of traits, banned words and example lines is enough to start. Add to it only when a draft misses in the same way twice.

### What happened to Claude's styles?

They're turning into skills. Anthropic's help article says your custom styles get moved over automatically but start switched off, so you turn on the ones you want under Customize > Skills. It doesn't give a date, so check the current version.

### Will it match my voice exactly?

Not exactly, but the score shows where it drifts so a person can fix the card.

### Can I use the same card in ChatGPT?

Yes, paste it in with the skill text. If you'd rather install it as a skill, **lowob** hasn't confirmed which ChatGPT plans include skills as of December 20, 2026, so check OpenAI's [Skills in ChatGPT](https://help.openai.com/en/articles/20001066-skills-in-chatgpt) article.

In this series · **lowob** AGENTS · Module 2: Content skills

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [How to humanize AI drafts without changing the facts](https://lowob.com/research/agents/humanize-ai-drafts/) Content skills
- [How to research with AI and get citations you can check](https://lowob.com/research/agents/research-with-citations/) Content skills
- [How to write a content brief with AI (copy this skill)](https://lowob.com/research/agents/write-a-content-brief/) Content skills
- [How to outline an article from search data (copy this skill)](https://lowob.com/research/agents/outline-from-search-data/) Content skills
- [How to draft long-form content with AI, one section at a time](https://lowob.com/research/agents/draft-long-form-in-sections/) Content skills
- [How to tighten a draft with AI (and keep every fact)](https://lowob.com/research/agents/edit-and-tighten-a-draft/) Content skills
- [How to fact-check an AI draft against your sources](https://lowob.com/research/agents/fact-check-a-draft-against-sources/) Content skills
- [How to turn one article into five social posts with AI](https://lowob.com/research/agents/repurpose-one-article-into-five-posts/) Content skills
- [How to write a newsletter from your notes with AI](https://lowob.com/research/agents/write-the-newsletter/) Content skills
- [How to write video and podcast scripts from your articles with AI](https://lowob.com/research/agents/write-video-and-podcast-scripts/) Content skills
- [How to make charts from a draft with AI (without inventing data)](https://lowob.com/research/agents/make-charts-and-visuals-from-a-draft/) Content skills

## Next move

Three pieces of writing you'd be happy to put your name on are enough for a first voice card, so dig them out and have the skill build one. Cross out anything that isn't true of you, and if your team can't agree on what's left, bring the card to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-write-in-your-brand-voice) Starts with a free one-hour consultation.

## Sources

- [Agent Skills specification](https://agentskills.io/specification)
- [Claude help: upload a skill](https://support.claude.com/en/articles/12512180)
- [Claude help: configure and use styles](https://support.claude.com/en/articles/10181068-configure-and-use-styles)
- [Claude Code docs: skills](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- [Google: creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- [Google: using generative AI content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content)
- [**lowob**: Claude](https://lowob.com/synapse/tools/claude/)
- [**lowob**: ChatGPT](https://lowob.com/cortex/tools/chatgpt/)
- [**lowob**: groundcontrol tools](https://lowob.com/research/ground-control/tools/)
- [**lowob**: writing and research assistants](https://lowob.com/synapse/stack/writing-and-research-assistants/)
- [**lowob**: AI content editorial guardrails](https://lowob.com/research/ai-content-editorial-guardrails/)

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). How to make AI write in your brand voice (voice card + skill). **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/write-in-your-brand-voice/](https://lowob.com/research/agents/write-in-your-brand-voice/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added Jasper's price, and noted that Claude styles moved to skills start switched off.
- December 23, 2026: Updated where Claude's skill upload sits, and corrected the comparison between a style and a skill.
- December 20, 2026: First published.
