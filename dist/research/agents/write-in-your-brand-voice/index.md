# How to make AI write in your brand voice (voice card + skill)

Source: https://lowob.com/research/agents/write-in-your-brand-voice/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Growth

> Summary: Copy a voice-card skill that writes in your brand voice, then scores the draft against each trait. Build the card from three samples. Works in Claude.

<section id="answer">

**To make AI write in your brand voice, give it a short voice card (traits, do and don't lists, a word bank and example lines) and have it score each draft against that card. The card sets the target, and the score shows where a draft drifts. That way a person fixes the card once instead of fixing every draft. Copy the skill below to do both in a single chat.**

</section>

**IN SHORT:** A voice card is one page that says how your company sounds. The skill writes with it, grades itself trait by trait, and you read the draft and the grades before anything goes out.

## Key facts

| Fact | Detail |
|---|---|
| What a skill is | A folder holding a `SKILL.md` file, plus optional folders for scripts and references ([Agent Skills spec](https://agentskills.io/specification)) |
| How to install this one | claude.ai: ZIP the folder and upload it under Customize > Skills ([Claude help](https://support.claude.com/en/articles/12512180)). Claude Code: `.claude/skills/<name>/SKILL.md` or `~/.claude/skills/<name>/SKILL.md` ([Claude Code docs](https://code.claude.com/docs/en/skills)). ChatGPT describes skills as reusable workflows ([OpenAI Academy](https://openai.com/academy/skills)); which plans include them is not confirmed as of December 20, 2026 |
| Claude styles are becoming skills | Anthropic's help article says custom styles are being migrated to skills, turned on under Customize > Skills, and a migrated style is invoked as `/{style-name}-style` ([Claude help: styles](https://support.claude.com/en/articles/10181068-configure-and-use-styles)). The article's date is unknown, so recheck it |
| AI use should be clear | Google's helpful-content self-test asks whether pages carry a byline where readers expect one and whether AI use is clear to visitors ([Google Search Central](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)) |
| How content was made | Google suggests telling readers how content was created ([Google Search Central](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content)) |
| Prices (groundcontrol) | Claude: $20 a month, or $17 on annual billing ($200). ChatGPT: $8 a month ([Claude](https://lowob.com/synapse/tools/claude/), [ChatGPT](https://lowob.com/cortex/tools/chatgpt/)). Copy.ai: $29 a month. Anyword: $49 a user a month ([groundcontrol directory](https://lowob.com/research/ground-control/directory/)). Writer: pricing on request. Jasper: a price is listed, but it hasn't been checked, so **lowob** doesn't print it |
| Cost to run | A chat plan covers it. The card adds a few hundred tokens a run |

## Want this? Copy this skill

Want every draft to sound like your company, not like a chatbot? Copy this skill. You give it a short voice card (or let it build one from samples), it writes the piece, then it scores the result against each trait on the card. It's groundcontrol skill 02 from the **lowob** library, unchanged. If you have no card yet, library skill 05 (build a voice guide from samples) makes one.

````markdown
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
````

## Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `write-in-brand-voice`, ZIP the folder, and upload it at Customize > Skills > + > "Upload a skill". This needs code execution turned on. Menu names move, so check Claude's current help article.
- **Claude Code:** save it to `.claude/skills/write-in-brand-voice/SKILL.md` in a project, or `~/.claude/skills/write-in-brand-voice/SKILL.md` for every project. Then type `/write-in-brand-voice`.
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered. Which ChatGPT plans include skills is not confirmed as of December 20, 2026.
- **First message:** Paste your voice card (or three samples of your best writing), then: "Write a 120-word product announcement about [topic] in this voice."

## What you should see

Tested by **lowob** on December 20, 2026, by following the skill text exactly on the sample below. Your output will differ in wording, so your own run is the real check. The sample is one run, on one made-up announcement from a coffee roaster.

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

1. Replace the sample card with yours. Keep it under 150 words; longer cards get followed less closely.
2. Add one 'never say' legal line if you have one (for example 'never say guaranteed').
3. Keep the card in a Project's files or your Claude Code project folder so every chat uses the same card.
4. Add channel notes to the card: 'On LinkedIn, one line per paragraph. In email, subject lines under 45 characters.'
5. Build the voice card first with library skill 05 (three to five writing samples), then paste it under the skill's card heading.
6. The `description`: add the trigger words your team actually types, so the skill loads when it should.

## When it goes wrong

The usual failure is that the copy mimics your example lines too closely. The one-line fix is to add this to the card: "Example lines show tone, not wording. Don't reuse them." A second failure is scores that are all 5s while the copy still feels off. Ask for scores from a second reader, "a skeptical regular", and have it quote the weakest line.

## What is a voice card?

A voice card is a one-page description of how your company writes, short enough that a model will actually follow it. It has five parts. Here is an illustration for Quillmoor, **lowob**'s made-up 12-person company, built by its marketing lead from the founder's three best posts. The card content is invented for the example.

| Part | What goes in it | Quillmoor example |
|---|---|---|
| Traits | Three to five, each as "this, not that" | Plain, not clipped. Dry, not jokey. Confident, not pushy |
| Do | Habits | Short sentences, contractions, "you" |
| Don't | Banned words, styles, claims | No exclamation marks, no "thrilled", never "guaranteed" |
| Word bank | Words you use, and plain words for jargon | "customers" not "end users" |
| Example lines | Two or three that sound right | A line each from the founder's posts |

**lowob** would keep the whole card under 150 words. Longer cards get followed less closely.

## How do you build one from three writing samples?

Pick three pieces you'd be happy to see your name on. Paste them into a chat and ask for traits in the "this, not that" form, then the banned words you never used, then two lines worth keeping. Read what comes back and strike anything that isn't true of you. The skill can do this too: with no card, it asks for two or three samples, builds a card and shows it before writing. If you skip that, it writes a draft and labels the voice "assumed".

One caution. A card built from a named person's writing needs that person's consent.

Visual: The card sets the voice and the score keeps it honest

1. Input: Voice card (or 3 samples)
2. Agent step: Write the piece
3. Agent step: Score each trait with a quote
4. Agent step: Revise the weakest trait
5. Person approves: You read draft and score
6. Output: On-voice draft

## How does the skill use the card?

In three steps. It looks for a card in the chat or your project files, writes the piece following the card over its own defaults, then scores itself. It also won't add product claims, prices, dates or promises you didn't give it. That rule matters more than it looks: on-voice copy that invents a feature is worse than flat copy that's right.

## How does the score work?

For each trait the skill gives a score from 1 to 5, with one line of evidence from the draft. It fixes anything below 4 before answering, and it checks your Don't list word by word. In the sample run, the three traits scored 4, 5 and 4, and the Don't list showed no "artisanal", no "elevate" and no exclamation marks.

Treat the scores as a pointer, not a measurement. The model is grading its own work. **lowob** ran this once; scores haven't yet been averaged across several requests, so no claim is made about how much it improves a card.

## How do you keep voice across a team?

Keep one card in one place: inside the skill, or as a file in a shared project folder, so every chat starts from the same page. At Quillmoor the marketing lead owns the card, and everyone drafting product notes and emails uses it. Add channel notes to the card, such as one line per paragraph on LinkedIn or subject lines under 45 characters in email. Run the voice step first, then humanize the draft, then tighten it. See [humanize AI drafts](https://lowob.com/research/agents/humanize-ai-drafts/) for the second step.

Visual: The five parts of this agent

1. Model, used. A capable chat model writes and scores.
2. Instructions, used. The voice card.
3. Skills, used. write-in-brand-voice; optional build-voice-guide-from-samples
4. Tools, not used
5. Memory, used. The voice card is kept in the skill or a project file.

## How is this different from Claude styles?

A style is a saved writing preset inside Claude. Anthropic's help article says custom styles are being migrated to skills, so the two are converging. A skill is the more portable of the two: it's a plain text folder you can paste into another app, and it can include the scoring step, which a style doesn't.

## Where does a person step in?

A person reads the draft and the trait score before anything is sent or published, owns the voice card, and decides when it changes. The skill never publishes, and it should never imitate a real person's voice without that person's consent.

Visual: The skill writes and scores; a person publishes

1. Runs alone: Draft in the voice: Reads only the card
2. Runs alone: Score against the card: Shows quotes
3. Needs a person: Publish or send: Account owner
4. Needs a person: Change the voice card: Brand owner
5. Never: Imitate a real person's voice without consent: Legal and trust risk
6. Rule: The card is the rule. A person owns the brand.

## What we'd do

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

Anthropic's help article says custom styles are being migrated to skills, enabled under Customize > Skills. The article's date is unknown, so check the current version.

### Will it match my voice exactly?

Not exactly. The score shows where it drifts so a person can fix the card.

### Can I use the same card in ChatGPT?

Yes, paste it in with the skill text. Which ChatGPT plans include skills is not confirmed as of December 20, 2026.

## Sources

- [Agent Skills specification](https://agentskills.io/specification)
- [Claude help: upload a skill](https://support.claude.com/en/articles/12512180)
- [Claude help: configure and use styles](https://support.claude.com/en/articles/10181068-configure-and-use-styles)
- [Claude Code docs: skills](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- [Google: creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- [Google: using generative AI content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content)
- [lowob: Claude](https://lowob.com/synapse/tools/claude/)
- [lowob: ChatGPT](https://lowob.com/cortex/tools/chatgpt/)
- [lowob: groundcontrol directory](https://lowob.com/research/ground-control/directory/)
- [lowob: writing and research assistants](https://lowob.com/synapse/stack/writing-and-research-assistants/)
- [lowob: AI content editorial guardrails](https://lowob.com/research/ai-content-editorial-guardrails/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [The Best AI Writing and Research Assistants for 2027](https://lowob.com/synapse/stack/writing-and-research-assistants/)
- [Personal writing tools for a personal OS](https://lowob.com/cortex/stack/personal-writing/)
- [Content With a Job](https://lowob.com/research/content-with-a-job/)
- [Claude Review (2027)](https://lowob.com/synapse/tools/claude/)
- [How to use AI for content without losing the evidence or your voice](https://lowob.com/research/ai-content-editorial-guardrails/)
