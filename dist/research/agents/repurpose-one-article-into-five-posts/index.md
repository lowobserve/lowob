# How to turn one article into five social posts with AI

Source: https://lowob.com/research/agents/repurpose-one-article-into-five-posts/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Distribution

> Summary: Copy a skill that turns one article into five different social posts: takeaway, how-to, myth, number and story. Drafts only; a person approves.

<section id="answer">

**To turn one article into five posts, give each post its own angle (a takeaway, a how-to, a myth, a number and a story) with its own hook, and have a person approve each one before it is scheduled. The skill below drafts all five from one article, uses only facts the article contains, and never posts anything itself.**

</section>

**IN SHORT:** Five posts that say the same thing five times are one post. Five angles on the same article give a week of distinct posts, and every fact in them traces back to the article.

## Key facts

| Fact | Detail |
|---|---|
| What a skill is | A folder holding a `SKILL.md` file, plus optional folders for scripts and references ([Agent Skills spec](https://agentskills.io/specification)) |
| How to install this one | claude.ai: ZIP the folder and upload it under Customize > Skills ([Claude help](https://support.claude.com/en/articles/12512180)). Claude Code: `.claude/skills/<name>/SKILL.md` or `~/.claude/skills/<name>/SKILL.md` ([Claude Code docs](https://code.claude.com/docs/en/skills)). ChatGPT describes skills as reusable workflows ([OpenAI Academy](https://openai.com/academy/skills)); which plans include them is not confirmed as of December 20, 2026 |
| Post length limits | Not confirmed as of December 20, 2026. LinkedIn's help page on post length couldn't be read, so **lowob** states no character limit ([LinkedIn help](https://www.linkedin.com/help/linkedin/answer/a528176)). The word and character guides inside the skill are **lowob**'s rules of thumb |
| Telling readers how it was made | Google suggests telling readers how content was created ([Google: AI content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content)) |
| Bylines and AI use | Google asks for a byline where readers would expect one, and asks whether AI use is clear to visitors ([Google Search Central](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)) |
| Is it spam? | Scaled content abuse means many pages made mainly to manipulate rankings. Violations can lead to lower rank, removal or a manual action ([Google: spam policies](https://developers.google.com/search/docs/essentials/spam-policies)) |
| Video disclosure | YouTube asks creators to disclose realistic altered or synthetic content. Using generative AI to write or improve a script, outline, title or thumbnail is exempt ([YouTube help](https://support.google.com/youtube/answer/14328491)) |
| Prices (groundcontrol) | Claude: $20 a month, or $17 on annual billing ($200). ChatGPT: $8 a month ([Claude](https://lowob.com/synapse/tools/claude/), [ChatGPT](https://lowob.com/cortex/tools/chatgpt/)). Buffer: $5 per channel a month, or $60 a channel billed yearly ([Buffer](https://lowob.com/synapse/tools/buffer/)). Typefully: not published in the page text **lowob** read; a reported price isn't confirmed, so **lowob** doesn't print it ([Typefully](https://lowob.com/synapse/tools/typefully/)) |
| Cost to run | A chat plan covers drafting. Scheduling tools add their own price |

## Want this? Copy this skill

Want five social posts from one article, each with its own hook? Copy this skill. It drafts a takeaway, a how-to, a myth, a number and a story post. It only drafts: a person approves every post before it is scheduled. It's groundcontrol skill 07, unchanged. The Buffer or Typefully step stays manual, as the page below explains.

````markdown
---
name: one-article-to-five-posts
description: "Repurposes one article, transcript or report into five distinct social posts (LinkedIn, X, Threads or similar), each with its own hook and angle: a takeaway, a how-to, a myth, a number and a story. Drafts only; a person approves before anything is posted. Use when asked to repurpose, atomize or create social posts from long-form content."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/one-article-to-five-posts/
---
# Turn one article into five posts

## Step 1: Pull the raw material
Read the article. List:
- the main claim in one sentence,
- every specific number, example, step and quote,
- one moment of tension (a mistake, a surprise, a myth).

## Step 2: Draft five posts, five different jobs
1. **The takeaway:** the main claim and why it matters.
2. **The how-to:** three to five steps from the article.
3. **The myth:** a common belief the article pushes back on.
4. **The number:** one figure from the article and what it means. Use only numbers in the article.
5. **The story:** a scene or example from the article, told short.

For each post:
- First line is the hook. It must make sense alone in a feed.
- Use only facts from the article. Quote or paraphrase; don't add.
- Fit the channel: LinkedIn 80 to 200 words with short paragraphs; X under 280 characters unless told threads are fine.
- End with a link line placeholder `[link]` or a question, not both.
- No hashtags unless asked. No emoji unless asked.

## Step 3: Hand off for approval
Output the five posts, numbered, with the channel and a suggested day for each. End with: "Drafts only. Review, edit and approve each post before scheduling." Do not post, schedule or connect to a scheduling tool unless the user explicitly approves a specific post in this conversation.
````

## Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `one-article-to-five-posts`, ZIP the folder, and upload it at Customize > Skills > + > "Upload a skill". This needs code execution turned on. Menu names move, so check Claude's current help article.
- **Claude Code:** save it to `.claude/skills/one-article-to-five-posts/SKILL.md` in a project, or `~/.claude/skills/one-article-to-five-posts/SKILL.md` for every project. Then type `/one-article-to-five-posts`.
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered. Which ChatGPT plans include skills is not confirmed as of December 20, 2026.
- **First message:** Paste the article, then: "Draft the five posts for LinkedIn, Monday to Friday."

## What you should see

Tested by **lowob** on December 20, 2026, by following the skill text exactly on the sample below. The article is made up, including its "40 stores" test, so the figures aren't real data. Your output will differ in wording.

*Input / before:*
> Most small online stores send one welcome email and stop. That's a mistake. In our test across 40 stores, a three-email welcome series earned 2.1 times the revenue of a single welcome email over 30 days. The second email did the heavy lifting: it answered the question new subscribers ask most, "Is this right for me?" The common advice to lead with a discount didn't hold up: stores that opened with a story about the founder saw similar first-order rates and fewer people waiting for the next sale. Setup takes an afternoon: write three emails, set a two-day gap, and send the third only to people who haven't bought.

*Output / after:*
> 1. The takeaway (LinkedIn, Monday)
> One welcome email isn't a welcome series.
>
> Most small online stores send a single email when someone subscribes, then go quiet.
>
> Three emails did better. Much better.
>
> The full breakdown is in the article. [link]
>
> 2. The how-to (LinkedIn, Tuesday)
> A welcome series you can set up this afternoon:
>
> 1. Write three emails.
> 2. Space them two days apart.
> 3. Send the third only to people who haven't bought yet.
>
> That's the whole build. What's in each email matters more. [link]
>
> 3. The myth (LinkedIn, Wednesday)
> "Lead your welcome email with a discount."
>
> We tested it. Stores that opened with the founder's story instead got similar first-order rates.
>
> And fewer customers sat around waiting for the next sale.
>
> Would you drop the discount? [question]
>
> 4. The number (LinkedIn, Thursday)
> 2.1x.
>
> That's how much more revenue a three-email welcome series earned than a single welcome email, over 30 days, across 40 stores we tested.
>
> One extra afternoon of writing. [link]
>
> 5. The story (LinkedIn, Friday)
> The email that did the most work wasn't the first one.
>
> It was the second. It answered the one question new subscribers kept asking: "Is this right for me?"
>
> Answer that, and the sale gets a lot easier. [link]
>
> Drafts only. Review, edit and approve each post before scheduling.

Five posts, five different first lines, and one number (2.1x) that comes straight from the article. The output ends with the reminder to review and approve each post before scheduling.

Visual: One article becomes five different posts

1. Before (Article): One 1,200-word article.
2. After (Five posts): Five posts: a takeaway, a how-to, a myth, a number and a story, each with its own hook.
3. Change: Gave each post a different angle
4. Change: Used only facts in the article

## Make it yours

1. Change the five jobs to suit your channel: swap 'the number' for 'the quote' if your articles rarely have data.
2. Add your posting days and times to Step 3.
3. Run each draft through the humanize or brand voice skill before approval.
4. In Claude Code or an agent builder, add a step that writes approved posts to a 'ready' column in your scheduler's import sheet, never straight to the live account.
5. The `description`: add the trigger words your team actually types, so the skill loads when it should.

## When it goes wrong

The usual failure is two posts that say the same thing. The one-line fix is to ask it to name the one idea behind each post first, then rewrite any duplicates. A second failure is a post that adds a stat that isn't in the article. Step 2 forbids this. Ask for each post's facts with the article sentence they came from.

## What are the five angles?

Each post does a different job, which is what keeps them from blurring.

| Angle | Hook | What it takes from the article |
|---|---|---|
| Takeaway | The main claim | The one-sentence claim and why it matters |
| How-to | The result of the steps | Three to five steps |
| Myth | A common belief, then the turn | The belief the article pushes back on |
| Number | The figure on its own | One number, with what it means |
| Story | A scene | One example, told short |

Visual: One article, five angles, and a person approves each post

1. Input: One article
2. Agent step: Pick five angles
3. Agent step: Draft five posts
4. Person approves: You approve each post
5. Tool call: You schedule it: Manual
6. Output: Five scheduled posts

## How do you keep posts from sounding the same?

Give each post one idea, and make the first line work alone in a feed. If two posts share a hook, one of them has no job. Ask the skill to name the one idea behind each post before it writes, and rewrite duplicates. **lowob** hasn't measured how often sameness slips through. Only one article was run. A fair test is five articles, five posts each, scored by an editor.

## How do you protect the facts?

The skill uses only facts in the article, quoted or paraphrased, and never adds. Numbers come only from the article. To check, ask for each post's facts alongside the article sentence they came from. In the sample, the 2.1x figure, the 40 stores and the 30 days all trace to one paragraph of the source.

## What about platform differences?

The skill writes for the channel you name, with a rule of thumb for each: a LinkedIn post of 80 to 200 words in short paragraphs, an X post under 280 characters unless you say threads are fine. Treat those as **lowob**'s defaults, not platform rules. No platform's character limit could be confirmed as of December 20, 2026, so check each platform's own help page before you rely on a number.

## How do you schedule, with approval?

You schedule. The skill never posts, never schedules and never connects to a scheduling tool unless you approve one specific post in the conversation. If you automate, have approved posts land in a "ready" column of your scheduler's import sheet, never straight on the live account. Buffer and Typefully both work as the manual step. At Quillmoor, **lowob**'s made-up 12-person company, the marketing lead posts each new article's five drafts to LinkedIn over a week, after the founder approves them.

Visual: The five parts of this agent

1. Model, used. A chat model drafts posts.
2. Instructions, used. Audience and platforms.
3. Skills, used. one-article-to-five-posts
4. Tools, not used
5. Memory, not used

## How do you disclose AI use?

Rules vary by platform. Google suggests telling readers how content was created where they might ask. YouTube asks for disclosure of realistic altered or synthetic content, and exempts using AI to write a script or outline. Check the platform you post on. Posting five distinct posts from one article isn't the spam Google describes, which is mass-produced pages with little added value.

## How do you measure what worked?

Pick one measure per post type before you start, such as replies for the myth post and link clicks for the how-to. Compare after a month. **lowob** hasn't run this on enough articles to say which angle wins. Expect it to vary by audience.

## Where does a person step in?

A person reviews each post and schedules it, and the agent never posts. Posting is public, so the approval stays even when the drafts are good. See also the sibling piece on [writing the newsletter](https://lowob.com/research/agents/write-the-newsletter/).

Visual: The skill drafts; a person approves and posts

1. Runs alone: Draft five posts: Drafts only
2. Needs a person: Approve each post: Account owner
3. Needs a person: Schedule or post: Account owner
4. Never: Post on its own: Public and irreversible
5. Rule: Nothing posts without a person.

## What we'd do

1. Pick one finished article with at least one number, one list of steps and one belief it challenges.
2. Run the skill and ask it to name each post's one idea.
3. Edit the posts into your voice, then check every number against the article.
4. Schedule them yourself across a week.
5. Note which angle drew the most replies.

If you'd like a repurposing routine your team approves each week, [book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse). Engagements start from a fixed scope.

## Common questions

### How many characters can a LinkedIn post be?

Not confirmed as of December 20, 2026. Check LinkedIn's help page before you state a limit.

### Can AI post for me?

It can draft. This skill never posts, and a person approves each post.

### Do I have to disclose AI use?

Platform rules vary. Google suggests explaining how content was created where readers might ask.

### Is it spam to post many versions?

The spam concern is mass-producing low-value pages. Five distinct posts from one article are not that.

## Sources

- [Agent Skills specification](https://agentskills.io/specification)
- [Claude help: upload a skill](https://support.claude.com/en/articles/12512180)
- [Claude Code docs: skills](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- [LinkedIn help: post length](https://www.linkedin.com/help/linkedin/answer/a528176)
- [Google: using generative AI content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content)
- [Google: creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- [Google: spam policies](https://developers.google.com/search/docs/essentials/spam-policies)
- [YouTube help: disclosing altered or synthetic content](https://support.google.com/youtube/answer/14328491)
- [lowob: Claude](https://lowob.com/synapse/tools/claude/)
- [lowob: ChatGPT](https://lowob.com/cortex/tools/chatgpt/)
- [lowob: Buffer](https://lowob.com/synapse/tools/buffer/)
- [lowob: Typefully](https://lowob.com/synapse/tools/typefully/)
- [lowob: founder interview content engine](https://lowob.com/research/founder-interview-content-engine/)
- [lowob: content with a job](https://lowob.com/research/content-with-a-job/)
- [lowob: writing and research assistants](https://lowob.com/synapse/stack/writing-and-research-assistants/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [One Founder Interview Should Produce a Month of Content. Here Is the System.](https://lowob.com/research/founder-interview-content-engine/)
- [Content With a Job](https://lowob.com/research/content-with-a-job/)
- [The Best AI Writing and Research Assistants for 2027](https://lowob.com/synapse/stack/writing-and-research-assistants/)
- [Buffer Review (2027)](https://lowob.com/synapse/tools/buffer/)
- [Typefully Review (2027)](https://lowob.com/synapse/tools/typefully/)
