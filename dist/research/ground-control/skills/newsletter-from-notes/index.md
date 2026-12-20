# Write a newsletter from rough notes

groundcontrol by **lowob** BETA · Skills library · Content writing · **lowob** original · Version 1.0 · Checked December 20, 2026

**What it does:** Turns a pile of links, bullet notes and half-thoughts into a readable newsletter issue with a subject line, a lead story and short items, ready for a person to review and send.

**Works in:** Claude apps (web, desktop); Claude Code; Claude API (Agent Skills); ChatGPT (Project or custom GPT instructions); Other agent builders (any tool that takes a system prompt).

**A person approves:** A person reads the final draft, checks every link and approves before the issue is sent or scheduled.

## Want this? Copy this skill

Which block do I copy? Using Claude apps, Claude Code or the Claude API: copy the SKILL.md block. Using ChatGPT or another chatbot: use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a `SKILL.md` file with a name, a description and the instructions.

```markdown
---
name: newsletter-from-notes
description: "Drafts an email newsletter issue from rough notes and links: three subject line options, a preview line, a lead item, three to five short items with why-it-matters lines, and one call to action. Never sends; a person approves before any send or scheduling. Use for weekly roundups, customer updates, community digests and founder letters."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/newsletter-from-notes/
---
# Write a newsletter from rough notes

## Step 1: Sort the notes
Group the notes into: one lead item (the thing readers most need), three to five short items, and anything to drop. Say what you dropped and why.

## Step 2: Draft
- **Subject lines:** three options under 50 characters. One plain, one curious, one with a number if the notes have one.
- **Preview line:** under 90 characters, adds to the subject instead of repeating it.
- **Lead:** 80 to 150 words. What happened, why it matters to this reader, what to do.
- **Short items:** 30 to 60 words each. Bold the first few words. End each with "Why it matters:" in one line.
- **One call to action** at the end. Just one.
- Keep links exactly as given. If a note has no link and needs one, put `[link needed]`.
- Use only facts in the notes. Mark anything you inferred with `[check]`.

## Step 3: Approval
End with a checklist for the human sender: links clicked, `[check]` items confirmed, audience segment chosen, send time chosen. Do not send, schedule or load the issue into an email tool unless the user approves that specific action in this conversation.
```

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

```text
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

# Write a newsletter from rough notes

## Step 1: Sort the notes
Group the notes into: one lead item (the thing readers most need), three to five short items, and anything to drop. Say what you dropped and why.

## Step 2: Draft
- **Subject lines:** three options under 50 characters. One plain, one curious, one with a number if the notes have one.
- **Preview line:** under 90 characters, adds to the subject instead of repeating it.
- **Lead:** 80 to 150 words. What happened, why it matters to this reader, what to do.
- **Short items:** 30 to 60 words each. Bold the first few words. End each with "Why it matters:" in one line.
- **One call to action** at the end. Just one.
- Keep links exactly as given. If a note has no link and needs one, put `[link needed]`.
- Use only facts in the notes. Mark anything you inferred with `[check]`.

## Step 3: Approval
End with a checklist for the human sender: links clicked, `[check]` items confirmed, audience segment chosen, send time chosen. Do not send, schedule or load the issue into an email tool unless the user approves that specific action in this conversation.
```

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named `newsletter-from-notes`; Claude packages it for you to add. Or make a folder named `newsletter-from-notes`, save the text inside it as `SKILL.md`, zip the folder and upload it under Plugins (Add, then Upload). Custom skills need code execution turned on in Settings > Capabilities. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder `~/.claude/skills/newsletter-from-notes/` (for you) or `.claude/skills/newsletter-from-notes/` (for one project) and save the text as `SKILL.md` inside it. Claude picks it when the task fits, or type `/newsletter-from-notes` to call it.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests; skills in the API need the code execution tool. Skills don't sync between Claude surfaces, so add it to each one you use.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

```text
Write this week's newsletter for our customers (owners of small gyms) from my notes.

- booking app update: waitlists now auto-fill when someone cancels. shipped tuesday. link: example.com/waitlists
- reminder: price change for annual plans jan 15, current customers locked in until renewal
- blog: 5 ways to cut no-shows (example.com/no-shows)
- we're hiring a support person, remote
- office closed dec 24-26
```

## What you should see

*Tested by **lowob** on December 20, 2026. The output below is what came back when the skill was followed strictly on this sample. Your wording will differ; the shape should not.*

**Before (the sample input)**

```text
- booking app update: waitlists now auto-fill when someone cancels. shipped tuesday. link: example.com/waitlists
- reminder: price change for annual plans jan 15, current customers locked in until renewal
- blog: 5 ways to cut no-shows (example.com/no-shows)
- we're hiring a support person, remote
- office closed dec 24-26
```

**After (the skill's output)**

```text
Subject options
1. Waitlists now fill themselves
2. The cancellation you'll never notice
3. 5 ways to cut no-shows, plus a new feature

Preview line: Plus: what the January price change means for you.

LEAD: Waitlists now fill themselves
When a member cancels a class, the next person on the waitlist now gets the spot automatically. No texts, no manual shuffling at the front desk. It went live on Tuesday, so it's already working in your account. Here's how it works: example.com/waitlists

**Annual plan pricing changes January 15.** If you're a current customer, your price stays the same until your renewal date.
Why it matters: nothing changes for you this year; new annual plans after January 15 use the new price.

**5 ways to cut no-shows.** Our latest guide covers simple fixes you can try this week. example.com/no-shows
Why it matters: every no-show is a spot someone on the waitlist could have taken.

**We're hiring.** We're looking for a remote support person. [link needed]
Why it matters: know someone great at helping gym owners? Send them our way.

**Holiday hours.** Our office is closed December 24 to 26.
Why it matters: plan any account changes before or after those dates.

See how waitlists work: example.com/waitlists

Dropped: nothing.

Before sending
- Click both links.
- [link needed] for the job post.
- Confirm support coverage on December 24 to 26 (the notes say the office is closed; they don't say whether support is).
- Pick the segment and send time.
```

## Make it yours

- Add your fixed sections (a sign-off, a footer line, a 'from the team' note) to Step 2.
- Set your subject-line length to match your email tool's preview width.
- If you use Klaviyo, beehiiv or HubSpot, keep the skill on drafting and paste the result in yourself; the approval step stays with you.

## When it goes wrong

| What you see | What to do |
|---|---|
| Subject lines are clickbait. | Add: 'Subject lines describe the lead honestly.' |
| It invents details about a feature. | Ask for each sentence's source note; delete anything without one. |
| Too long. | Cap it: 'Whole issue under 350 words.' |

## Tools this skill uses

- **Claude**: [groundcontrol entry](https://lowob.com/synapse/tools/claude/)
- **ChatGPT**: [groundcontrol entry](https://lowob.com/cortex/tools/chatgpt/)
- **Klaviyo**: [groundcontrol entry](https://lowob.com/synapse/tools/klaviyo/)
- **HubSpot**: [groundcontrol entry](https://lowob.com/synapse/tools/hubspot/)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It involves email. Before any of that happens, a person reads the final draft, checks every link and approves before the issue is sent or scheduled.

## Related skills

- [Write a content brief](/research/ground-control/skills/write-a-content-brief/): Turns a topic and a target reader into a one-page brief a writer (or an agent) can execute: angle, questions to answer, outline, sources, and how you'll know it worked.
- [Turn one article into five posts](/research/ground-control/skills/one-article-to-five-posts/): Breaks one article into five different social posts, each built around a different idea from the piece, ready for a person to review and schedule.
- [Write a beginner how-to guide](/research/ground-control/skills/write-a-how-to-guide/): Writes a clear 101-level guide that walks a beginner through a task step by step, with the answer first, real checkpoints and the common mistakes.

## Record

| Field | Value |
|---|---|
| id | lowob/newsletter-from-notes |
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
