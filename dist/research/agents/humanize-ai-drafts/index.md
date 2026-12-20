# How to humanize AI drafts without changing the facts

Source: https://lowob.com/research/agents/humanize-ai-drafts/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Growth

> Summary: Copy a skill that rewrites stiff AI drafts in plain, human language, keeps every fact and flags what needs a real example. Works in Claude and ChatGPT.

<section id="answer">

**To humanize an AI draft, cut the filler openers and stock phrases, vary sentence length, make each claim specific, and keep every fact, number and name exactly as it was.** Copy the skill below to do it in a few minutes. It never adds facts: where a claim needs proof the draft doesn't have, it flags the spot for you to fill. This is for readers, not for AI detectors.

</section>

**IN SHORT:** "Humanizing" a draft means editing it so it sounds like a careful person wrote it, without changing what it says. The skill below does the rewrite and lists what it changed and what it couldn't keep. A person reads that list before anything is published.

## Want this? Copy this skill

Want your AI drafts to sound like a person wrote them, without changing a single fact? Copy this skill. It cuts filler, stock phrases and stacked adjectives, varies the rhythm, and flags every spot where the draft needs a real number or example. It never adds facts.

```markdown
---
name: humanize-ai-drafts
description: Rewrites an AI-written draft so it reads like a specific person wrote it, keeping every fact and claim. Use when the user asks to humanize, de-AI, tighten or "make this sound like me" for a blog post, email, LinkedIn post or page copy.
---

# Humanize an AI draft

## What to keep
- Every fact, number, name, date, link and claim. Do not add new ones.
- The order of the main points, unless a point is repeated.

## What to change
1. Cut throat-clearing openers ("In today's fast-paced world", "Let's dive in", "It's no secret that"). Start with the point.
2. Replace inflated words with plain ones: leverage → use; utilize → use; robust → strong (or cut); seamless → smooth (or cut); delve → look; unlock → get; game-changer → cut it.
3. Remove stacked triplets ("fast, flexible and scalable") unless all three are true and needed. Keep the one that matters.
4. Vary sentence length. Mix short sentences with longer ones. No more than two sentences in a row that start the same way.
5. Turn vague claims into the concrete version the draft already supports. If the draft has no concrete version, keep the claim plain and short. Never invent an example.
6. Cut "not only… but also", "it's important to note", "in conclusion" and summary paragraphs that repeat the post.
7. Use contractions where a person would say them out loud.
8. Remove em-dash chains; use a full stop or a comma.

## Voice
If the user gives a voice sample or rules, follow them over the rules above. If not, write like a clear, direct person explaining something to a smart colleague.

## Output
1. The rewritten draft.
2. A short list headed "Changed" with the 3 to 5 biggest changes.
3. A list headed "Check" with anything you could not keep without a fact the draft lacks.
```

This skill is for readers, not for AI detectors. It makes no promise about detector scores.

Visual: The skill rewrites the voice and a person checks the facts

1. Trigger: You paste an AI draft
2. Agent step: Skill loads when asked to humanize: Description match (S8)
3. Agent step: Rewrite: cut filler, keep facts
4. Agent step: List what changed and what needs a real example
5. Person approves: You read the Check list
6. Output: Draft ready to publish

## Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then your draft. To install it instead, save it as `SKILL.md` inside a folder named `humanize-ai-drafts`, ZIP the folder, and upload it at Customize > Skills > + > "Upload a skill". This needs code execution turned on. Menu names move, so expect small differences.
- **Claude Code:** save it to `.claude/skills/humanize-ai-drafts/SKILL.md` in a project, or `~/.claude/skills/humanize-ai-drafts/SKILL.md` to use it in every project. Then type `/humanize-ai-drafts`.
- **ChatGPT:** paste the block with your draft, or ask "Build me a skill from this" and install it when offered. Which plans get skills isn't confirmed as of December 20, 2026.
- **First message:** "Humanize this draft:" followed by any AI-written paragraph, or the sample in the next section.

A skill is a folder with a `SKILL.md` file in it. That's all. If the term is new, [how to write a skill](https://lowob.com/research/agents/how-to-write-a-skill/) walks through this same skill as its worked example.

## What you should see

Tested by **lowob** on December 20, 2026, by following the skill text exactly on the sample below. The output is shown as recorded. **lowob** makes no claim about other models, and you should expect your own run to differ in wording.

Input (the "before"):

```text
In today's fast-paced digital landscape, email marketing remains a powerful tool for small businesses looking to elevate their customer engagement. It's not just about sending messages, it's about fostering meaningful connections. By leveraging personalized content, businesses can unlock new opportunities for growth and drive measurable results. Furthermore, a well-crafted email strategy enables brands to seamlessly nurture leads throughout the customer journey. Whether you're a local bakery or a growing ecommerce store, the key lies in delivering value at every touchpoint. Moreover, segmentation allows you to tailor your messaging to specific audiences, ensuring that each subscriber receives content that resonates. In conclusion, embracing email marketing is no longer optional; it's essential for businesses that want to thrive in an ever-evolving marketplace. By taking these steps, you'll be well on your way to building lasting relationships with your customers.
```

Output (the "after"):

```text
Email still works for small businesses for a simple reason: it reaches people who already asked to hear from you. The hard part is sending something they want to open.

Start by splitting your list. A local bakery might write to its regulars about the weekend bake and to nearby offices about catering. An online store might treat first-time buyers differently from people on their third order. Each group gets an email written for them, not one blast for everyone.

Then make every email earn its place. A new product, a reason to come back, a fair offer. If an email gives the reader nothing, don't send it.

Keep at it and your list stops being a list. It becomes the customers who keep coming back. [needs a specific: one real result from your own sends]

Changed
- Cut the "fast-paced digital landscape" opener and the "In conclusion" close.
- Removed the "not just X, it's Y" template and the Furthermore/Moreover signposts.
- Replaced leverage, unlock, elevate, seamlessly, touchpoint and resonates with plain words.
- Turned "segmentation" into two hypothetical examples drawn from the bakery and store the draft already named.
- Mixed short and long sentences; added one-line paragraphs.

Check
- [needs a specific: one real result from your own sends], such as an open rate or a sale that came from an email.
```

Look at the Check list, not the shorter text. It flagged a claim that needs a real number, and it refused to invent one. That's the behavior you want. Every fact the draft held is still there; what went was the padding.

Visual: The same two facts, in plain words

1. Before (Before): In today's fast-paced digital landscape, it's no secret that businesses need to leverage AI to stay competitive. Our robust, seamless dashboard unlocks powerful insights. In conclusion, this game-changing tool is a must-have.
2. After (After): Our new reporting dashboard saves your team time. Setup takes 15 minutes.
3. Change: Cut the opener and the closer
4. Change: Cut stacked adjectives
5. Change: Flagged "powerful insights" as needing a real example

## Make it yours

1. Paste three paragraphs of your own writing under a heading "My voice" at the top of the skill. The skill already says to follow a voice sample over its own rules.
2. Add your own banned words to the list in "What to change". Every team has a few: "solution", "best-in-class", "world-class".
3. Change the length rule if you want tighter edits, for example "cut at least 30%".
4. For social posts, add: "No hashtags unless I ask. No emoji."
5. Under "Voice", paste three sentences you wrote and add "Match this voice." Pair it with a brand voice skill when you write for a company rather than yourself.
6. Edit the `description` line to include the words your team actually types, so the skill loads when it should.

## When it goes wrong

The usual failure is that it invents a statistic or a customer story to make the copy concrete. Remind it: "Use only facts in my draft. Flag gaps with [needs a specific]." The rule is already in the skill, and pointing at it fixes most slips.

The other one: the rewrite is punchy but now sounds like a different stock style, with short fragments everywhere. Ask for "mostly medium-length sentences, one short one per paragraph at most", or give it a sample of your voice.

## What does "humanize" actually mean?

It means fixing the voice and leaving the claims alone. The goal is a draft a reader finishes, not one a detector passes. That's the line between editing and disguise, and the skill's last rule says so: it won't describe output as undetectable.

**lowob**'s own rules are the seed of the skill. The house style is plain English, no hype words and American spelling, and the skill's list of tells comes from that.

## Which phrases give AI drafts away?

Here's the swap table **lowob** would start with. Each row is a phrase the skill hunts, with a plain replacement. If the plain word adds nothing, delete the phrase.

| Stock phrase | Plain version |
|---|---|
| In today's fast-paced world | Delete it and start with the point |
| It's no secret that | Delete it |
| leverage, utilize | use |
| robust | strong, or cut |
| seamless | smooth, or cut |
| delve into | look at |
| unlock | get |
| game-changer | cut it |
| Furthermore, Moreover, Additionally | Cut, or start a new sentence |
| It's not just X, it's Y | Say Y |
| fast, flexible and scalable | Keep the one that matters |
| In conclusion | Cut the paragraph if it repeats the post |
| you'll be well on your way to | Say what to do next |

## How does the skill rewrite a draft?

In four moves, in order: read the whole draft and note who it's for, mark the tells, rewrite, then check. Here's what it keeps, changes or flags:

| Keep | Change | Flag |
|---|---|---|
| Every fact, number, name, date, link and claim | Openers, stock words, triplets, repeated sentence shapes | Any claim the draft can't back up |
| The order of the main points | Rhythm: mix short and long sentences | Anything it couldn't keep without a new fact |

A company with 12 people shows how it fits. Two marketing people and one founder each produce AI first drafts. They install the skill in Claude, with the founder's three sentences under "Voice". One person reads the Check list before anything goes out.

Cost to run: a chat plan covers ordinary use. Through the API, one run is roughly the draft's tokens twice (in and out) plus the skill's own body, around 1,000 tokens. Multiply by your model's rate from the [groundcontrol prices page](https://lowob.com/research/ground-control/prices/), or use the Claude and OpenAI rates published on [Anthropic's pricing](https://platform.claude.com/docs/en/about-claude/pricing) and [OpenAI's pricing](https://developers.openai.com/api/docs/pricing).

Visual: The five parts of this agent

1. Model, used. Any capable chat model rewrites the draft.
2. Instructions, used. A voice sample under "Voice".
3. Skills, used. humanize-ai-drafts
4. Tools, not used
5. Memory, not used

## Will this fool an AI detector? Why that's the wrong goal

Don't count on it, and don't aim at it. Detectors are unreliable. OpenAI withdrew its own AI-text classifier on July 20, 2023, because of its low rate of accuracy: it flagged 26% of AI-written text and wrongly flagged 9% of human-written text ([OpenAI](https://openai.com/index/new-ai-classifier-for-indicating-ai-written-text/)). That's a 2023 figure for one tool, so don't generalize it. The point is that nobody should bet a decision on a score.

## Does Google penalize AI-written content?

Google says the problem isn't AI. Its guidance says pages made at scale without adding value may break its policy on scaled content abuse ([Google Search Central](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content), updated December 1, 2026). That abuse means many pages made mainly to manipulate rankings, and it can lead to lower rank, removal or a manual action ([Google spam policies](https://developers.google.com/search/docs/essentials/spam-policies)).

Google's self-test asks whether the content provides original information, reporting, research or analysis ([Google helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)). That's why the Check list matters: it points you at where your real examples go. Google also suggests telling readers how content was created, and asks for a byline where one would be expected. For the bigger picture, see [what SEO is now](https://lowob.com/research/what-seo-is-now/) and **lowob**'s [editorial guardrails for AI content](https://lowob.com/research/ai-content-editorial-guardrails/), the policy side of this hands-on skill.

## How do you check nothing was lost?

Read the Check list first. Then compare numbers, names, dates and links in the draft and the rewrite side by side. A fact-check skill does this faster: see [how to fact-check a draft against sources](https://lowob.com/research/agents/fact-check-a-draft-against-sources/). The rule of thumb: if the rewrite has a figure the draft didn't, delete it.

## Where should a person step in?

It can rewrite and list what changed. It can't publish, and it can't supply a real example. A person must approve what goes out, add the real number where it's flagged, and own the claims. The skill edits words, and a person owns the claims.

Visual: The skill rewrites; a person decides what is published

1. Runs alone: Rewrite the draft: No change to facts
2. Runs alone: List what changed: Shows its work
3. Needs a person: Publish or send the text: Account owner
4. Needs a person: Add a real example where flagged: Only a person has it
5. Never: Invent a fact or example: Breaks trust
6. Never: Promise to beat AI detectors: Can't be tested honestly
7. Rule: The skill edits words. A person owns the claims.

## What we'd do

1. Copy the skill and run it on one real AI draft today.
2. Read the Check list, and fill each flagged gap with a real example from your own work.
3. Add three paragraphs of your own writing under "My voice".
4. After a week, add the stock words you keep seeing to the list.
5. Tell readers how a piece was made if they'd reasonably ask.

Options that help beyond the skill: Claude from $20 a month ($17 a month on annual billing), ChatGPT from $8 a month, and Hemingway Editor at $25 per user per month, all from the [groundcontrol tools list](https://lowob.com/research/ground-control/prices/). Grammarly has a free plan, but **lowob** hasn't confirmed its paid prices. Want your whole team's drafts to sound like one voice? **lowob** SYNAPSE engagements start from a fixed scope: [book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse). More on this stack: [writing and research assistants](https://lowob.com/synapse/stack/writing-and-research-assistants/), [personal writing](https://lowob.com/cortex/stack/personal-writing/), [Claude](https://lowob.com/synapse/tools/claude/) and [content with a job](https://lowob.com/research/content-with-a-job/).

## Common questions

### Does Google penalize AI-written content?

Google says the problem is mass-produced pages that add no value, not AI itself.

### Do AI detectors work?

Not reliably. OpenAI withdrew its own detector in 2023 after it flagged 26% of AI text and wrongly flagged 9% of human text.

### Does humanizing change my facts?

It shouldn't. The skill's first rule is to keep every fact, and its Check list shows anything it couldn't keep.

### Should I tell readers I used AI?

Google suggests explaining how content was created where readers might ask, and asks whether AI use is clear to visitors.

## Sources

- [Google: using generative AI content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content), updated December 1, 2026, copy read December 19, 2026
- [Google: spam policies](https://developers.google.com/search/docs/essentials/spam-policies), updated November 23, 2026
- [Google: creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content), updated October 5, 2026
- [OpenAI: new AI classifier](https://openai.com/index/new-ai-classifier-for-indicating-ai-written-text/), July 20, 2023
- [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing) and [OpenAI pricing](https://developers.openai.com/api/docs/pricing)
- [groundcontrol prices](https://lowob.com/research/ground-control/prices/), read December 20, 2026

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [How to use AI for content without losing the evidence or your voice](https://lowob.com/research/ai-content-editorial-guardrails/)
- [What SEO Is Now: How Search Ranking Works Today](https://lowob.com/research/what-seo-is-now/)
- [The Best AI Writing and Research Assistants for 2027](https://lowob.com/synapse/stack/writing-and-research-assistants/)
- [Personal writing tools for a personal OS](https://lowob.com/cortex/stack/personal-writing/)
- [Claude Review (2027)](https://lowob.com/synapse/tools/claude/)
- [Content With a Job](https://lowob.com/research/content-with-a-job/)
