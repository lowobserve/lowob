# How to tighten a draft with AI (and keep every fact)

Source: https://lowob.com/research/agents/edit-and-tighten-a-draft/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Growth

> Summary: Copy a skill that cuts a draft to your word count in a fixed order, protects every number and name, and reports what was removed.

**To tighten a draft with AI, protect every number, name and claim first, then cut repeats, openers, filler and hedges in that order until you hit the word count. The skill below follows that order and is told to stop at your target, then it reports what it removed and checks each protected item against the shorter version.**

**IN SHORT:** Drafts tend to lose facts when they get cut. So this skill lists what has to stay before it touches anything, cuts in a fixed order and shows you what went, so you can catch a lost fact before you use the text.

## Key facts

| Fact | Detail |
| --- | --- |
| What a skill is | A folder holding a `SKILL.md` file, plus optional folders for scripts and references ([Agent Skills spec](https://agentskills.io/specification)) |
| How to install this one | claude.ai: ZIP the folder and upload it under Plugins, or under Customize > Skills if your sidebar still shows that ([Claude help](https://support.claude.com/en/articles/12512180)). Claude Code: `.claude/skills/<name>/SKILL.md` or `~/.claude/skills/<name>/SKILL.md` ([Claude Code docs](https://code.claude.com/docs/en/skills)). ChatGPT describes skills as reusable workflows ([OpenAI Academy](https://openai.com/academy/skills)); which plans include them is not confirmed as of December 20, 2026 |
| Plain language | The US government's plain-language guide defines it as content that is clear and easy to understand ([Digital.gov](https://digital.gov/guides/plain-language)) |
| Helpful content | Google's helpful-content questions warn against content that leaves readers needing to search again for better information ([Google Search Central](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)) |
| Original content | The same page asks whether content provides original information, reporting, research or analysis, so cut filler, not findings ([Google Search Central](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)) |
| AI-edited content | Google doesn't say AI-written content is penalized. Pages made at scale without added value may break its spam policy ([Google: AI content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content)) |
| Prices (groundcontrol) | Claude: $20 a month, or $17 on annual billing ($200). ChatGPT Go: $8 a month ([Claude](https://lowob.com/synapse/tools/claude/), [ChatGPT](https://lowob.com/cortex/tools/chatgpt/)). Hemingway Editor: $25 a user a month ([groundcontrol tools](https://lowob.com/research/ground-control/tools/)). Grammarly: free plan, or Pro at $30 a member billed monthly, or $144 a year ($12 a month) ([Grammarly support](https://support.grammarly.com/hc/en-us/articles/115000090011)) |
| Cost to run | A chat plan covers it. The model reads the draft and writes a shorter one back, so at the default 30% cut expect about 1.7 times the draft's length in tokens, plus the skill text and the report |

## Want this? Copy this skill

If you need a draft 30% shorter and want to keep every number and name, copy this skill. It lists what must stay, cuts in a fixed order (repeats, openers, filler, hedges, weak examples), stops at your target and tells you what went. It's groundcontrol skill 04 with one addition, which is a final must-keep check.

```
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
```

## Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `tighten-to-length`, ZIP the folder, and upload it under Plugins (Add, then Upload plugin), or under Customize > Skills if your sidebar still shows that. This needs code execution turned on. Menu names move, so check Claude's current help article.
- **Claude Code:** save it to `.claude/skills/tighten-to-length/SKILL.md` in a project, or `~/.claude/skills/tighten-to-length/SKILL.md` for every project. Then type `/tighten-to-length`.
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered. Which ChatGPT plans include skills is not confirmed as of December 20, 2026.
- **First message:** Paste the draft, then: "Cut this to 150 words. Keep every number and name." With no target, the skill cuts 30%.

## What you should see

Tested by **lowob** on December 20, 2026, by following the skill text exactly on the sample below, a made-up bio, with a target of 50 words or fewer. It went from 82 words to 48, which is a 41% cut. Your output will differ in wording.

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

The facts it was told to protect all survived (twelve years, startups to household names, 3x in two years), and what went was repetition and filler. It did drop the job title "marketing leader", so if a detail like that matters to you, mark it with [keep].

![A made-up bio cut from 82 words to 48 with the same numbers and name. Related sentences were merged, and repeats and filler were cut.](https://lowob.com/assets/agents/edit-and-tighten-a-draft-3.svg)

Shorter, with the same facts

Text version of this visual

1. Before (82 words): Before: 82 words, with a repeated point, filler and details spread over extra sentences.
2. After (48 words): After: 48 words, same numbers and name.
3. Change: Merged related sentences
4. Change: Cut repeats
5. Change: Cut filler

## Make it yours

1. Set a standing target for each format: 'LinkedIn post: 150 words. Ad primary text: 125 characters. Abstract: 200 words.'
2. Mark must-keeps yourself with [keep] in the draft when a detail matters to you but looks minor.
3. Add 'keep the first sentence word for word' if your opening line has been approved.
4. Add your own cut order, for example "cut adverbs before examples".
5. The `description`: add the trigger words your team actually types, so the skill loads when it should.

## When it goes wrong

What usually goes wrong is that it cuts a number or a name to make the count, even though Step 2 protects them. Ask it to restore the must-keeps and report the closest count it can reach. The other thing you might see is a choppy result, and for that you can ask for one smoothing pass that joins sentences sharing a subject, with no new content.

## What must stay?

The skill writes a must-keep list before any cutting starts, covering the main point, every number, name, date, link and quote, and any call to action. These stay unless you say otherwise, and you can add your own by putting [keep] beside a detail that looks minor but matters to you. The list is the whole trick, because without it a model trims whatever reads as least important, and a figure often reads that way.

## In what order should you cut?

You cut in a fixed order and stop as soon as you hit the target.

| Step | What goes | Example |
| --- | --- | --- |
| 1 | Sentences that repeat an earlier point | "marketing leader", already covered by "leads growth" |
| 2 | Openers and closers that announce or summarize | "In this post", "To sum up" |
| 3 | Filler words | really, very, currently, "throughout their career" |
| 4 | Hedges that add nothing | "can potentially help to" |
| 5 | The weaker of two examples | Two customer stories that make the same point |
| 6 | Merge sentences that share a subject | The teams and data sentences became one phrase |

![Protect the facts first, then cut in a fixed order](https://lowob.com/assets/agents/edit-and-tighten-a-draft-1.svg)

Protect the facts first, then cut in a fixed order

Text version of this visual

1. Input: Draft + target length
2. Agent step: List the must-keeps
3. Agent step: Cut in a fixed order
4. Agent step: Must-keep check
5. Person approves: You read what was cut
6. Output: Tighter draft

## How do you hit a hard word count?

Give the skill the number in words, characters or percent, and it counts the original first and then cuts toward the target. It's worth putting a standing target for each format into the skill, such as a LinkedIn post at 150 words or an ad's primary text at 125 characters. At Quillmoor, **lowob**'s made-up 12-person company, the support lead tightens a customer update from 400 to 250 words before it goes out.

## How do you check nothing was lost?

The skill ends with a must-keep check, where it confirms each protected item is still there or names what's missing. Read that line, then scan the "what was cut" report, which has one line per category. If you want a stricter check, run the [fact-check skill](/research/agents/fact-check-a-draft-against-sources/) on the shortened version against the original.

## When should you refuse to cut?

Refuse when you can't reach the target without losing a must-keep. The skill is built to say so and show the closest version it can make, and you should take that as the answer. Squeezing a 600-word incident report into 100 words may simply not be possible.

## How is tightening different from humanizing?

Humanizing changes voice, while tightening changes length. Run humanize first, then tighten, then fact-check, and see [humanize AI drafts](https://lowob.com/research/agents/humanize-ai-drafts/) for the first step.

## Which tools help?

A chat plan does the job. groundcontrol lists Hemingway Editor and Grammarly as the editing tools for it, but **lowob** hasn't tested either one against this skill, so it doesn't rank them. Prices are in the table above.

![The five parts of this agent and which ones it uses.](https://lowob.com/assets/agents/edit-and-tighten-a-draft-2.svg)

The five parts of this agent

Text version of this visual

1. Model, used. A chat model edits.
2. Instructions, used. Target length and must-keeps.
3. Skills, used. tighten-to-length
4. Tools, not used
5. Memory, not used

## Where does a person step in?

A person reads the "what was cut" report and the must-keep check before using the text. Whether to disclose the AI help is a separate call, and Google suggests telling readers how content was created where they might ask.

![What the agent does alone, what a person approves, and what it never does.](https://lowob.com/assets/agents/edit-and-tighten-a-draft-4.svg)

The skill cuts; a person confirms nothing important was lost

Text version of this visual

1. Runs alone: Cut repeats and filler: Reversible
2. Needs a person: Use the shortened text: Author
3. Never: Cut a number, name or quote on the must-keep list: Changes the meaning
4. Rule: Must-keeps never go.

## What lowob would do

1. Pick one draft that's too long for its slot.
2. Mark any detail you refuse to lose with [keep].
3. Run the skill with a target, and read the must-keep check first.
4. If it can't reach the target, decide which must-keep goes, or change the slot.
5. Save your usual targets (post, ad, abstract) into the skill.

If you'd like a review step your whole team uses, [book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse). Engagements start from a fixed scope.

## Common questions

### Will it keep my numbers?

It's built to. Numbers go on a must-keep list first, and a final check confirms each one or names what's missing. It can still drop one, so read that check before you use the text.

### What if it can't reach the target?

It shows the closest version and says what's blocking it.

### Is this the same as humanizing?

No. Humanizing changes voice. Tightening changes length.

### Should I tell readers I used AI?

Google suggests explaining how content was created where readers might ask.

In this series · **lowob** AGENTS · Module 2: Content skills

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [How to humanize AI drafts without changing the facts](https://lowob.com/research/agents/humanize-ai-drafts/) Content skills
- [How to make AI write in your brand voice (voice card + skill)](https://lowob.com/research/agents/write-in-your-brand-voice/) Content skills
- [How to research with AI and get citations you can check](https://lowob.com/research/agents/research-with-citations/) Content skills
- [How to write a content brief with AI (copy this skill)](https://lowob.com/research/agents/write-a-content-brief/) Content skills
- [How to outline an article from search data (copy this skill)](https://lowob.com/research/agents/outline-from-search-data/) Content skills
- [How to draft long-form content with AI, one section at a time](https://lowob.com/research/agents/draft-long-form-in-sections/) Content skills
- [How to fact-check an AI draft against your sources](https://lowob.com/research/agents/fact-check-a-draft-against-sources/) Content skills
- [How to turn one article into five social posts with AI](https://lowob.com/research/agents/repurpose-one-article-into-five-posts/) Content skills
- [How to write a newsletter from your notes with AI](https://lowob.com/research/agents/write-the-newsletter/) Content skills
- [How to write video and podcast scripts from your articles with AI](https://lowob.com/research/agents/write-video-and-podcast-scripts/) Content skills
- [How to make charts from a draft with AI (without inventing data)](https://lowob.com/research/agents/make-charts-and-visuals-from-a-draft/) Content skills

## Next move

Take the draft that's furthest over its word count, put [keep] next to the details you won't lose, and run it through the skill. If your whole team keeps running long, bring the before and after to a call along with the lengths you're aiming for.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-edit-and-tighten-a-draft) Starts with a free one-hour consultation.

## Sources

- [Agent Skills specification](https://agentskills.io/specification)
- [Claude help: upload a skill](https://support.claude.com/en/articles/12512180)
- [Claude Code docs: skills](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- [Digital.gov: plain language](https://digital.gov/guides/plain-language)
- [Google: creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- [Google: using generative AI content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content)
- [**lowob**: Claude](https://lowob.com/synapse/tools/claude/)
- [**lowob**: ChatGPT](https://lowob.com/cortex/tools/chatgpt/)
- [**lowob**: groundcontrol tools](https://lowob.com/research/ground-control/tools/)
- [**lowob**: AI content editorial guardrails](https://lowob.com/research/ai-content-editorial-guardrails/)
- [**lowob**: writing and research assistants](https://lowob.com/synapse/stack/writing-and-research-assistants/)
- [**lowob**: personal writing stack](https://lowob.com/cortex/stack/personal-writing/)

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). How to tighten a draft with AI (and keep every fact). **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/edit-and-tighten-a-draft/](https://lowob.com/research/agents/edit-and-tighten-a-draft/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added Grammarly's free plan and corrected the estimate of what a run uses.
- December 23, 2026: Corrected the word target used in the test and what the skill can promise about keeping numbers.
- December 20, 2026: First published.
