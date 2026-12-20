# How to tighten a draft with AI (and keep every fact)

Source: https://lowob.com/research/agents/edit-and-tighten-a-draft/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Growth

> Summary: Copy a skill that cuts a draft to your word count in a fixed order, protects every number and name, and reports what was removed.

<section id="answer">

**To tighten a draft with AI, protect every number, name and claim first, then cut repeats, openers, filler and hedges in that order until you hit the word count. The skill below follows that order, stops the moment it reaches your target, and reports what it removed. It also checks that every protected item survived.**

</section>

**IN SHORT:** Cutting is where drafts lose facts. This skill lists what must stay before it cuts anything, cuts in a fixed order, and shows you what went, so shorter never means wrong.

## Key facts

| Fact | Detail |
|---|---|
| What a skill is | A folder holding a `SKILL.md` file, plus optional folders for scripts and references ([Agent Skills spec](https://agentskills.io/specification)) |
| How to install this one | claude.ai: ZIP the folder and upload it under Customize > Skills ([Claude help](https://support.claude.com/en/articles/12512180)). Claude Code: `.claude/skills/<name>/SKILL.md` or `~/.claude/skills/<name>/SKILL.md` ([Claude Code docs](https://code.claude.com/docs/en/skills)). ChatGPT describes skills as reusable workflows ([OpenAI Academy](https://openai.com/academy/skills)); which plans include them is not confirmed as of December 20, 2026 |
| Plain language | The US government's plain-language guide defines it as content that is clear and easy to understand ([Digital.gov](https://digital.gov/guides/plain-language)). **lowob** didn't find a sentence-length rule on that page, so **lowob** doesn't state one |
| Padding costs readers | Google's helpful-content questions warn against content that leaves readers needing to search again for better information ([Google Search Central](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)) |
| Original content | The same page asks whether content provides original information, reporting, research or analysis, so cut filler, not findings ([Google Search Central](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)) |
| AI-edited content | Google doesn't say AI-written content is penalized. Pages made at scale without added value may break its spam policy ([Google: AI content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content)) |
| Prices (groundcontrol) | Claude: $20 a month, or $17 on annual billing ($200). ChatGPT: $8 a month ([Claude](https://lowob.com/synapse/tools/claude/), [ChatGPT](https://lowob.com/cortex/tools/chatgpt/)). Hemingway Editor: $25 a user a month ([groundcontrol directory](https://lowob.com/research/ground-control/directory/)). Grammarly: a Pro price is listed but conflicts between groundcontrol sources, so **lowob** doesn't print it |
| Cost to run | A chat plan covers it. The model reads the draft and writes it back, so expect about twice the draft's length in tokens |

## Want this? Copy this skill

Need a draft 30% shorter without losing a single number or name? Copy this skill. It lists what must stay, cuts in a fixed order (repeats, openers, filler, hedges, weak examples), stops at your target and tells you what went. It's groundcontrol skill 04, with one addition: a final must-keep check.

````markdown
---
name: tighten-to-length
description: "Edits a draft down to a target word count or percentage while keeping every key fact, name, number and the main argument. Cuts in a fixed order (repetition, filler, hedges, weak examples) and reports what went. Use when copy is too long for a slot, a word limit, an abstract, a bio, an ad or a social post."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/tighten-to-length/
---
# Tighten a draft to a word count

## Step 1: Set the target
Use the user's target (words, characters or percent). If none, cut 30%. Count the original.

## Step 2: Protect what matters
Before cutting, list the must-keeps: the main point, every number, name, date, link and quote, and any call to action. These stay unless the user says otherwise.

## Step 3: Cut in this order
1. Sentences that repeat an earlier point.
2. Openers and closers that announce or summarize ("In this post", "To sum up").
3. Filler words: very, really, actually, just, in order to, the fact that, it is important to note.
4. Hedges that add nothing ("can potentially help to").
5. The weaker of two examples.
6. Merge sentences that share a subject.
Stop as soon as you hit the target. Do not cut must-keeps to get there; if you can't make the target without them, say so and show the closest version.

## Output
1. The tightened draft.
2. Word count: before, after.
3. What was cut, in one line per category.
4. Must-keep check: confirm each must-keep is still present, or name what is missing.
````

## Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `tighten-to-length`, ZIP the folder, and upload it at Customize > Skills > + > "Upload a skill". This needs code execution turned on. Menu names move, so check Claude's current help article.
- **Claude Code:** save it to `.claude/skills/tighten-to-length/SKILL.md` in a project, or `~/.claude/skills/tighten-to-length/SKILL.md` for every project. Then type `/tighten-to-length`.
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered. Which ChatGPT plans include skills is not confirmed as of December 20, 2026.
- **First message:** Paste the draft, then: "Cut this to 150 words. Keep every number and name." With no target, the skill cuts 30%.

## What you should see

Tested by **lowob** on December 20, 2026, by following the skill text exactly on the sample below, a made-up bio. The word counts check out: 82 before, 48 after. Your output will differ in wording.

*Input / before:*
> Jordan Reyes is a marketing leader who has spent over twelve years helping consumer brands grow. Throughout their career, Jordan has worked with a wide variety of companies, ranging from early-stage startups to well-established household names. Jordan is really passionate about building teams and is known for being very data-driven. Currently, Jordan leads growth at a home goods company, where they have grown revenue by 3x in two years. In their spare time, Jordan enjoys hiking and is also an avid reader.

*Output / after:*
> Jordan Reyes has spent more than twelve years helping consumer brands grow, from early-stage startups to household names. Jordan leads growth at a home goods company and tripled its revenue in two years. Known for building teams and using data, Jordan hikes and reads in their spare time.
>
> Word count: 82 before, 48 after.
>
> Cut
> - Repetition: "marketing leader" (covered by "leads growth").
> - Filler: really, very, currently, throughout their career, a wide variety of.
> - Merged: the teams and data sentences into one phrase; the two hobbies into one clause.
> - Kept: twelve years, startups to household names, 3x in two years, hiking, reading.

The numbers survived: twelve years, startups to household names, 3x in two years. What went was repetition and filler.

Visual: Shorter, with the same facts

1. Before (82 words): Before: 82 words, with a three-sentence opener, two repeats and a hedge.
2. After (48 words): After: 48 words, same numbers and names.
3. Change: Cut the opener
4. Change: Cut repeats
5. Change: Cut the hedge

## Make it yours

1. Set a standing target for each format: 'LinkedIn post: 150 words. Ad primary text: 125 characters. Abstract: 200 words.'
2. Mark must-keeps yourself with [keep] in the draft when a detail matters to you but looks minor.
3. Add 'keep the first sentence word for word' if your opening line has been approved.
4. Add your own cut order, for example "cut adverbs before examples".
5. The `description`: add the trigger words your team actually types, so the skill loads when it should.

## When it goes wrong

The usual failure is that it cuts a number or a name to make the count. Step 2 protects these. Ask it to restore the must-keeps and report the closest count it can reach. A second failure is a choppy result. Ask for one smoothing pass: join sentences that share a subject, with no new content.

## What must stay?

The must-keep list, written before any cutting starts: the main point, every number, name, date, link and quote, and any call to action. These stay unless you say otherwise. You can add your own by putting [keep] beside a detail that looks minor but matters to you. The list is the whole trick. Without it, a model trims whatever reads as least important, and a figure often reads that way.

## In what order should you cut?

Fixed order, stopping as soon as you hit the target.

| Step | What goes | Example from the sample |
|---|---|---|
| 1 | Sentences that repeat an earlier point | "marketing leader", already covered by "leads growth" |
| 2 | Openers and closers that announce or summarize | "In this post", "To sum up" |
| 3 | Filler words | really, very, currently, "throughout their career" |
| 4 | Hedges that add nothing | "can potentially help to" |
| 5 | The weaker of two examples | |
| 6 | Merge sentences that share a subject | The teams and data sentences became one phrase |

Visual: Protect the facts first, then cut in a fixed order

1. Input: Draft + target length
2. Agent step: List the must-keeps
3. Agent step: Cut in a fixed order
4. Agent step: Must-keep check
5. Person approves: You read what was cut
6. Output: Tighter draft

## How do you hit a hard word count?

Give the skill the number in words, characters or percent. It counts the original first, then cuts toward the target. Set a standing target per format, such as a LinkedIn post at 150 words or an ad's primary text at 125 characters, and put it in the skill. At Quillmoor, **lowob**'s made-up 12-person company, the support lead tightens a customer update from 400 to 250 words before it goes out.

## How do you check nothing was lost?

The skill ends with a must-keep check: it confirms each protected item is still present, or names what's missing. Read that line, then scan the "what was cut" report, one line per category. If you want a stricter check, run the fact-check skill on the shortened version against the original.

## When should you refuse to cut?

When the target can't be reached without losing a must-keep. The skill is built to say so and show the closest version it can make. Take that as the answer. Squeezing a 600-word incident report into 100 words may simply not be possible.

## How is tightening different from humanizing?

Humanizing changes voice. Tightening changes length. Run them in that order: humanize, then tighten, then fact-check. See [humanize AI drafts](https://lowob.com/research/agents/humanize-ai-drafts/) for the first step.

## Which tools help?

A chat plan does the job. Hemingway Editor and Grammarly are the editing tools groundcontrol lists for this job. **lowob** hasn't tested either against this skill, so **lowob** doesn't rank them. See the table above for prices.

Visual: The five parts of this agent

1. Model, used. A chat model edits.
2. Instructions, used. Target length and must-keeps.
3. Skills, used. tighten-to-length
4. Tools, not used
5. Memory, not used

## Where does a person step in?

A person reads the "what was cut" report and the must-keep check before using the text. Disclosure is a separate call: Google suggests telling readers how content was created where they might ask.

Visual: The skill cuts; a person confirms nothing important was lost

1. Runs alone: Cut repeats and filler: Reversible
2. Needs a person: Use the shortened text: Author
3. Never: Cut a number, name or quote on the must-keep list: Changes the meaning
4. Rule: Must-keeps never go.

## What we'd do

1. Pick one draft that's too long for its slot.
2. Mark any detail you refuse to lose with [keep].
3. Run the skill with a target, and read the must-keep check first.
4. If it can't reach the target, decide which must-keep goes, or change the slot.
5. Save your usual targets (post, ad, abstract) into the skill.

If you'd like a review step your whole team uses, [book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse). Engagements start from a fixed scope.

## Common questions

### Will it keep my numbers?

Yes. They go on a must-keep list first, and a final check confirms them.

### What if it can't reach the target?

It shows the closest version and says what's blocking it.

### Is this the same as humanizing?

No. Humanizing changes voice. Tightening changes length.

### Should I tell readers I used AI?

Google suggests explaining how content was created where readers might ask.

## Sources

- [Agent Skills specification](https://agentskills.io/specification)
- [Claude help: upload a skill](https://support.claude.com/en/articles/12512180)
- [Claude Code docs: skills](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- [Digital.gov: plain language](https://digital.gov/guides/plain-language)
- [Google: creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- [Google: using generative AI content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content)
- [lowob: Claude](https://lowob.com/synapse/tools/claude/)
- [lowob: ChatGPT](https://lowob.com/cortex/tools/chatgpt/)
- [lowob: groundcontrol directory](https://lowob.com/research/ground-control/directory/)
- [lowob: AI content editorial guardrails](https://lowob.com/research/ai-content-editorial-guardrails/)
- [lowob: writing and research assistants](https://lowob.com/synapse/stack/writing-and-research-assistants/)
- [lowob: personal writing stack](https://lowob.com/cortex/stack/personal-writing/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [The Best AI Writing and Research Assistants for 2027](https://lowob.com/synapse/stack/writing-and-research-assistants/)
- [Personal writing tools for a personal OS](https://lowob.com/cortex/stack/personal-writing/)
- [How to use AI for content without losing the evidence or your voice](https://lowob.com/research/ai-content-editorial-guardrails/)
- [Claude Review (2027)](https://lowob.com/synapse/tools/claude/)
