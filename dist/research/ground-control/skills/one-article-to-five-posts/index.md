# Turn one article into five posts

groundcontrol by **lowob** BETA · Skills library · Content writing · **lowob** original · Version 1.0 · Checked December 20, 2026

**What it does:** Breaks one article into five different social posts, each built around a different idea from the piece, ready for a person to review and schedule.

**Works in:** Claude apps (web, desktop); Claude Code; Claude API (Agent Skills); ChatGPT (Project or custom GPT instructions); Other agent builders (any tool that takes a system prompt).

**A person approves:** A person reviews and approves each post before it is scheduled or published; the skill only drafts.

## Want this? Copy this skill

Which block do I copy? Using Claude apps, Claude Code or the Claude API: copy the SKILL.md block. Using ChatGPT or another chatbot: use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a `SKILL.md` file with a name, a description and the instructions.

```markdown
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
```

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

```text
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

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
```

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named `one-article-to-five-posts`; Claude packages it for you to add. Or make a folder named `one-article-to-five-posts`, save the text inside it as `SKILL.md`, zip the folder and upload it under Plugins (Add, then Upload). Custom skills need code execution turned on in Settings > Capabilities. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder `~/.claude/skills/one-article-to-five-posts/` (for you) or `.claude/skills/one-article-to-five-posts/` (for one project) and save the text as `SKILL.md` inside it. Claude picks it when the task fits, or type `/one-article-to-five-posts` to call it.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests; skills in the API need the code execution tool. Skills don't sync between Claude surfaces, so add it to each one you use.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

```text
Turn this article excerpt into five LinkedIn posts.

ARTICLE EXCERPT
Most small online stores send one welcome email and stop. That's a mistake. In our test across 40 stores, a three-email welcome series earned 2.1 times the revenue of a single welcome email over 30 days. The second email did the heavy lifting: it answered the question new subscribers ask most, "Is this right for me?" The common advice to lead with a discount didn't hold up: stores that opened with a story about the founder saw similar first-order rates and fewer people waiting for the next sale. Setup takes an afternoon: write three emails, set a two-day gap, and send the third only to people who haven't bought.
```

## What you should see

*Tested by **lowob** on December 20, 2026. The output below is what came back when the skill was followed strictly on this sample. Your wording will differ; the shape should not.*

**Before (the sample input)**

```text
Most small online stores send one welcome email and stop. That's a mistake. In our test across 40 stores, a three-email welcome series earned 2.1 times the revenue of a single welcome email over 30 days. The second email did the heavy lifting: it answered the question new subscribers ask most, "Is this right for me?" The common advice to lead with a discount didn't hold up: stores that opened with a story about the founder saw similar first-order rates and fewer people waiting for the next sale. Setup takes an afternoon: write three emails, set a two-day gap, and send the third only to people who haven't bought.
```

**After (the skill's output)**

```text
1. The takeaway (LinkedIn, Monday)
One welcome email isn't a welcome series.

Most small online stores send a single email when someone subscribes, then go quiet.

Three emails did better. Much better.

The full breakdown is in the article. [link]

2. The how-to (LinkedIn, Tuesday)
A welcome series you can set up this afternoon:

1. Write three emails.
2. Space them two days apart.
3. Send the third only to people who haven't bought yet.

That's the whole build. What's in each email matters more. [link]

3. The myth (LinkedIn, Wednesday)
"Lead your welcome email with a discount."

We tested it. Stores that opened with the founder's story instead got similar first-order rates.

And fewer customers sat around waiting for the next sale.

Would you drop the discount? [question]

4. The number (LinkedIn, Thursday)
2.1x.

That's how much more revenue a three-email welcome series earned than a single welcome email, over 30 days, across 40 stores we tested.

One extra afternoon of writing. [link]

5. The story (LinkedIn, Friday)
The email that did the most work wasn't the first one.

It was the second. It answered the one question new subscribers kept asking: "Is this right for me?"

Answer that, and the sale gets a lot easier. [link]

Drafts only. Review, edit and approve each post before scheduling.
```

**What changed and why:** Every number and claim comes from the excerpt (40 stores, 2.1x, 30 days, two-day gap). Post 3 ends in a question with no link, per the rule.

## Make it yours

- Change the five jobs to suit your channel: swap 'the number' for 'the quote' if your articles rarely have data.
- Add your posting days and times to Step 3.
- Run each draft through the humanize (01) or brand voice (02) skill before approval.
- In Claude Code or an agent builder, add a step that writes approved posts to a 'ready' column in your scheduler's import sheet, never straight to the live account.

## When it goes wrong

| What you see | What to do |
|---|---|
| Two posts say the same thing. | Ask it to name the one idea behind each post first, then rewrite any duplicates. |
| A post adds a stat that isn't in the article. | Step 2 forbids this. Ask for each post's facts with the article sentence they came from. |
| Hooks are clickbait. | Add: 'Hooks state a real finding. No "You won't believe" or "Here's the thing".' |
| It offers to post for you. | Decline. The skill drafts only; posting is a separate step a person approves. |

## Tools this skill uses

- **Claude**: [groundcontrol entry](https://lowob.com/synapse/tools/claude/)
- **ChatGPT**: [groundcontrol entry](https://lowob.com/cortex/tools/chatgpt/)
- **Typefully**: [groundcontrol entry](https://lowob.com/synapse/tools/typefully/)
- **Buffer**: [groundcontrol entry](https://lowob.com/synapse/tools/buffer/)
- **Metricool**: [groundcontrol entry](https://lowob.com/synapse/tools/metricool/)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It involves posting. Before any of that happens, a person reviews and approves each post before it is scheduled or published; the skill only drafts.

## Related skills

- [Write a content brief](/research/ground-control/skills/write-a-content-brief/): Turns a topic and a target reader into a one-page brief a writer (or an agent) can execute: angle, questions to answer, outline, sources, and how you'll know it worked.
- [Write a newsletter from rough notes](/research/ground-control/skills/newsletter-from-notes/): Turns a pile of links, bullet notes and half-thoughts into a readable newsletter issue with a subject line, a lead story and short items, ready for a person to review and send.
- [Write a beginner how-to guide](/research/ground-control/skills/write-a-how-to-guide/): Writes a clear 101-level guide that walks a beginner through a task step by step, with the answer first, real checkpoints and the common mistakes.

## Record

| Field | Value |
|---|---|
| id | lowob/one-article-to-five-posts |
| job | content-writing |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit "groundcontrol by **lowob**" with a link to this page.

Want a team's skills built, connected and kept up to date? **Book **lowob** SYNAPSE.**
