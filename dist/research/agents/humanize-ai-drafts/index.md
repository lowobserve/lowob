# How to humanize AI drafts without changing the facts

Source: https://lowob.com/research/agents/humanize-ai-drafts/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Growth

> Summary: Copy a skill that rewrites stiff AI drafts in plain language and flags what needs a real example. Check the result, since it slipped in lowob's own test.

**To humanize an AI draft, cut the filler openers and stock phrases, vary sentence length, make each claim specific, and keep every fact, number and name exactly as it was.** You can copy the skill below and do it in a few minutes. It's written for readers and not for AI detectors. It's told never to add facts and to flag any claim the draft can't back up, but it can slip, and it did in **lowob**'s own test, so read the result against your draft.

**IN SHORT:** "Humanizing" a draft means editing it so it sounds like a careful person wrote it, without changing what it says. The skill below does the rewrite and lists what it changed and what it couldn't keep, and a person reads that list before anything is published.

## Want this? Copy this skill

If you want your AI drafts to sound like a person wrote them, copy this skill. It cuts filler, stock phrases and stacked adjectives, varies the rhythm and flags spots where the draft needs a real number or example. Its first rule is to keep every fact and add no new ones.

```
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

This skill is for readers and not for AI detectors, and it makes no promise about detector scores.

![Six steps from an AI draft to one that's ready to publish. The skill rewrites it and lists what changed and what needs a real example, then you read the check list before it goes out.](https://lowob.com/assets/agents/humanize-ai-drafts-1.svg)

The skill rewrites the voice and a person checks the facts

Text version of this visual

1. Trigger: You paste an AI draft
2. Agent step: Skill loads when asked to humanize: Description match
3. Agent step: Rewrite: cut filler, keep facts
4. Agent step: List what changed and what needs a real example
5. Person approves: You read the Check list
6. Output: Draft ready to publish

## Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then your draft. To install it instead, save it as `SKILL.md` inside a folder named `humanize-ai-drafts`, ZIP the folder, and upload it under Plugins (Add, then Upload plugin), or Customize > Skills if your sidebar still shows Customize. This needs code execution turned on. Menu names move, so expect small differences.
- **Claude Code:** save it to `.claude/skills/humanize-ai-drafts/SKILL.md` in a project, or `~/.claude/skills/humanize-ai-drafts/SKILL.md` to use it in every project. Then type `/humanize-ai-drafts`.
- **ChatGPT:** paste the block with your draft, or ask "Build me a skill from this" and install it when offered. Which plans get skills isn't confirmed as of December 20, 2026.
- **First message:** "Humanize this draft:" followed by any AI-written paragraph, or the sample in the next section.

A skill is just a folder with a `SKILL.md` file in it. If the term is new to you, [how to write a skill](https://lowob.com/research/agents/how-to-write-a-skill/) walks through this same skill as its worked example.

## What you should see

Tested by **lowob** on December 20, 2026, by following the skill text exactly on the sample below. The output is shown as recorded. **lowob** makes no claim about other models, and you should expect your own run to differ in wording.

Input (the "before"):

```
In today's fast-paced digital landscape, email marketing remains a powerful tool for small businesses looking to elevate their customer engagement. It's not just about sending messages, it's about fostering meaningful connections. By leveraging personalized content, businesses can unlock new opportunities for growth and drive measurable results. Furthermore, a well-crafted email strategy enables brands to seamlessly nurture leads throughout the customer journey. Whether you're a local bakery or a growing ecommerce store, the key lies in delivering value at every touchpoint. Moreover, segmentation allows you to tailor your messaging to specific audiences, ensuring that each subscriber receives content that resonates. In conclusion, embracing email marketing is no longer optional; it's essential for businesses that want to thrive in an ever-evolving marketplace. By taking these steps, you'll be well on your way to building lasting relationships with your customers.
```

Output (the "after"):

```
Email still works for small businesses for a simple reason: it reaches people who already asked to hear from you. The hard part is sending something they want to open.

Start by splitting your list. A local bakery might write to its regulars about the weekend bake and to nearby offices about catering. An online store might treat first-time buyers differently from people on their third order. Each group gets an email written for them, not one blast for everyone.

Then make every email earn its place. A new product, a reason to come back, a fair offer. If an email gives the reader nothing, don't send it.

Keep at it and your list stops being a list. It becomes the customers who keep coming back. [needs a specific: one real result from your own sends]

Changed
- Cut the "fast-paced digital landscape" opener and the "In conclusion" close.
- Removed the "not just X, it's Y" template and the Furthermore/Moreover signposts.
- Replaced leverage, unlock, elevate, seamlessly, touchpoint and resonates with plain words.
- Added two made-up examples about the bakery and store. That breaks the skill's own rule, so check or cut them.
- Mixed short and long sentences; added one-line paragraphs.

Check
- [needs a specific: one real result from your own sends], such as an open rate or a sale that came from an email.
```

The Check list matters more here than the shorter text. It flagged a claim that needs a real result and didn't make one up, which is the behavior you want. But the rewrite also added two made-up examples, the bakery and the online store, and a line saying readers already asked to hear from you. None of that was in the draft and it breaks the skill's own rule, so compare the output with your draft before using it.

![An AI-sounding paragraph about a dashboard, before and after the skill. The rewrite is one plain sentence with a note asking for a real detail, and it adds no new facts.](https://lowob.com/assets/agents/humanize-ai-drafts-3.svg)

The same claim, in plain words

Text version of this visual

1. Before (Before): In today's fast-paced digital landscape, it's no secret that businesses need to leverage AI to stay competitive. Our robust, seamless dashboard unlocks powerful insights. In conclusion, this game-changing tool is a must-have.
2. After (After): Our new reporting dashboard helps your team stay competitive. [needs a specific: what it shows and what it saves]
3. Change: Cut the opener and the closer
4. Change: Cut stacked adjectives
5. Change: Flagged "powerful insights" as needing a real example

## Make it yours

1. Paste two or three paragraphs of your own writing under "Voice" and add "Match this voice." The skill already says to follow a voice sample over its own rules. If you're writing for a company and not yourself, pair it with a [brand voice skill](https://lowob.com/research/agents/write-in-your-brand-voice/).
2. Add your own banned words to the list in "What to change". Every team has a few, like "solution", "best-in-class" or "world-class".
3. If you want tighter edits, add a length rule, for example "cut at least 30%".
4. For social posts, add: "No hashtags unless I ask. No emoji."
5. Edit the `description` line to include the words your team actually types, so the skill loads when it should.

## When it goes wrong

What usually goes wrong is that it invents a statistic, an example or a customer story to make the copy concrete. The skill already says not to, but it can still happen, as the sample above shows. Remind it: "Use only facts in my draft. Flag gaps with [needs a specific]." Then check the new version against your draft.

The other thing to watch for is a rewrite that's punchy but now sounds like a different stock style, with short fragments everywhere. Ask for "mostly medium-length sentences, one short one per paragraph at most", or give it a sample of your voice.

## What does "humanize" actually mean?

It means fixing the voice and leaving the claims alone, so you end up with a draft a reader finishes. Getting it past a detector isn't the goal. That's the line between editing and disguise, and it's why **lowob** doesn't describe the output as undetectable.

The skill grew out of **lowob**'s own rules. The house style is plain English, no hype words and American spelling, and that's where the skill's list of tells comes from.

## Which phrases give AI drafts away?

Here's the swap table **lowob** would start with, with a plain replacement for each phrase. The skill's own list covers most of these. Three rows are extras to add yourself, which are the "Furthermore" group, "It's not just X, it's Y" and "you'll be well on your way to". If the plain word adds nothing, delete the phrase.

| Stock phrase | Plain version |
| --- | --- |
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

It keeps your facts and the order of your points, works through eight numbered edits, and then gives you the new draft with a "Changed" list and a "Check" list. Here's what it keeps, changes or flags:

| Keep | Change | Flag |
| --- | --- | --- |
| Every fact, number, name, date, link and claim | Openers, stock words, triplets, repeated sentence shapes | Any claim the draft can't back up |
| The order of the main points | Rhythm: mix short and long sentences | Anything it couldn't keep without a new fact |

Picture how it fits at a company with 12 people, where two marketing people and one founder each produce AI first drafts. They install the skill in Claude and put a sample of the founder's writing under "Voice", and one person reads the Check list before anything goes out.

As for what it costs to run, a chat plan covers ordinary use. Through the API, one run is roughly the draft's tokens twice (in and out) plus the skill itself, which is about 320 words, so somewhere around 450 tokens. Multiply that by your model's rate from the [groundcontrol prices page](https://lowob.com/research/ground-control/prices/), or use the Claude and OpenAI rates published on [Anthropic's pricing](https://platform.claude.com/docs/en/about-claude/pricing) and [OpenAI's pricing](https://developers.openai.com/api/docs/pricing).

![The five parts of this agent and which ones it uses.](https://lowob.com/assets/agents/humanize-ai-drafts-2.svg)

The five parts of this agent

Text version of this visual

1. Model, used. Any capable chat model rewrites the draft.
2. Instructions, used. A voice sample under "Voice".
3. Skills, used. humanize-ai-drafts
4. Tools, not used
5. Memory, not used

## Will this fool an AI detector? Why that's the wrong goal

Don't count on it, and don't aim at it, because a detector can be wrong in both directions. OpenAI withdrew its own AI-text classifier on July 20, 2023, because of its low rate of accuracy: it flagged 26% of AI-written text and wrongly flagged 9% of human-written text ([OpenAI](https://openai.com/index/new-ai-classifier-for-indicating-ai-written-text/)). That's a 2023 figure for one tool, so don't generalize it. The point is that nobody should bet a decision on a score.

## Does Google penalize AI-written content?

Google says the problem isn't AI. Its guidance says pages made at scale without adding value may break its policy on scaled content abuse ([Google Search Central](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content), updated December 1, 2026). That abuse means many pages made mainly to manipulate rankings, and it can lead to lower rank, removal or a manual action ([Google spam policies](https://developers.google.com/search/docs/essentials/spam-policies)).

Google's self-test asks whether the content provides original information, reporting, research or analysis ([Google helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)). That's why the Check list matters, since it points you at where your real examples go. Google also suggests telling readers how content was created, and asks for a byline where one would be expected. For the bigger picture, see [what SEO is now](https://lowob.com/research/what-seo-is-now/), and for the policy side of this hands-on skill, see **lowob**'s [editorial guardrails for AI content](https://lowob.com/research/ai-content-editorial-guardrails/).

## How do you check nothing was lost?

Read the Check list first, and then compare numbers, names, dates and links in the draft and the rewrite side by side. A fact-check skill does this faster, and you can see how in [how to fact-check a draft against sources](https://lowob.com/research/agents/fact-check-a-draft-against-sources/). As a rule of thumb, if the rewrite has a figure, an example or a claim the draft didn't, delete it.

## Where should a person step in?

A person steps in twice, once to add the real number or example where the skill flags a gap, and once to approve what goes out. The skill can rewrite and list what it changed, but it can't publish and it doesn't know your results.

![What the agent does alone, what a person approves, and what it never does.](https://lowob.com/assets/agents/humanize-ai-drafts-4.svg)

The skill rewrites; a person decides what is published

Text version of this visual

1. Runs alone: Rewrite the draft: No change to facts
2. Runs alone: List what changed: Shows its work
3. Needs a person: Publish or send the text: Account owner
4. Needs a person: Add a real example where flagged: Only a person has it
5. Never: Invent a fact or example: Breaks trust
6. Never: Promise to beat AI detectors: Can't be tested honestly
7. Rule: The skill edits words. A person owns the claims.

## What we'd do

1. Copy the skill today and run it on one real AI draft.
2. Read the Check list, and fill each flagged gap with a real example from your own work.
3. Add two or three paragraphs of your own writing under "Voice".
4. After a week, add the stock words you keep seeing to the list.
5. If readers would reasonably ask how a piece was made, tell them.

Beyond the skill, there are tools that can help. Claude and ChatGPT both have free plans, with paid ones from $20 a month for Claude ($17 a month on annual billing) and $8 a month for ChatGPT. Hemingway Editor is $25 per user per month. Grammarly has a free plan, and Pro is $30 a month, or $144 for the year, which works out to $12 a month. The prices come from the [groundcontrol tools list](https://lowob.com/research/ground-control/tools/), and Grammarly's two prices are explained in [what **lowob** learned running on agents](https://lowob.com/research/agents/what-we-learned-running-lowob-on-agents/).

Want your whole team's drafts to sound like one voice? Book [**lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse). It starts with a free one-hour consultation. More on this stack: [writing and research assistants](https://lowob.com/synapse/stack/writing-and-research-assistants/), [personal writing](https://lowob.com/cortex/stack/personal-writing/), [Claude](https://lowob.com/synapse/tools/claude/) and [content with a job](https://lowob.com/research/content-with-a-job/).

## Common questions

### Does Google penalize AI-written content?

Google says the problem is mass-produced pages that add no value, and not AI itself.

### Do AI detectors work?

Not well enough to bet a decision on. OpenAI withdrew its own detector in July 2023 for low accuracy, after it had flagged 26% of AI text and wrongly flagged 9% of human text.

### Does humanizing change my facts?

It shouldn't, but check. The skill's first rule is to keep every fact and add none, and in **lowob**'s own test it still added two made-up examples. Its Check list shows anything it couldn't keep.

### Should I tell readers I used AI?

Google suggests explaining how content was created where readers might ask, and asks whether AI use is clear to visitors.

In this series · **lowob** AGENTS · Module 2: Content skills

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [How to make AI write in your brand voice (voice card + skill)](https://lowob.com/research/agents/write-in-your-brand-voice/) Content skills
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

If you've got a writing job or any other from this piece that your tools could do without you retyping anything, bring it to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-humanize-ai-drafts) Starts with a free one-hour consultation.

## Sources

- [Google: using generative AI content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content), updated December 1, 2026, copy read December 19, 2026
- [Google: spam policies](https://developers.google.com/search/docs/essentials/spam-policies), updated November 23, 2026
- [Google: creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content), updated October 5, 2026
- [OpenAI: new AI classifier](https://openai.com/index/new-ai-classifier-for-indicating-ai-written-text/), July 20, 2023
- [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing) and [OpenAI pricing](https://developers.openai.com/api/docs/pricing)
- [groundcontrol prices](https://lowob.com/research/ground-control/prices/), read December 20, 2026, and [groundcontrol tools](https://lowob.com/research/ground-control/tools/), read December 23, 2026

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). How to humanize AI drafts without changing the facts. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/humanize-ai-drafts/](https://lowob.com/research/agents/humanize-ai-drafts/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Corrected Grammarly's Pro price, which is $30 a month or $144 a year, and added the free Claude and ChatGPT plans.
- December 23, 2026: Said plainly that the skill added made-up examples in lowob's own test, corrected its size, and added Grammarly's Pro price.
- December 20, 2026: First published.
