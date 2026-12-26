# Write a weekly community digest

Source: https://lowob.com/research/ground-control/skills/weekly-community-digest/
Publisher: lowob (https://lowob.com/)
Updated: 2026-12-23

> Summary: A free AI skill that turns a week of Discord, Slack or forum messages into a digest of questions, bugs, ideas and thanks for a person to post.

**What it does:** Reads a week of community messages (Discord, Slack, Telegram or a forum) and writes two digests, a full one for your team and a friendly one for the community. They cover the top questions and whether they were answered, bugs, ideas, mood and members to thank, ready for a person to review and post.

groundcontrol by **lowob** BETA · Skills library · Support and community · **lowob** original · Version 1.0 · Checked December 20, 2026

**Works in:** Claude apps (web, desktop), Claude Code, Claude API (Agent Skills), ChatGPT (Project or custom GPT instructions), Other agent builders (any tool that takes a system prompt).

**A person approves:** A person reviews the digest and approves it before it is posted in the community.

## When is a weekly community digest worth doing?

It makes sense once questions are getting buried and no one person reads every channel. Start with the team version, because it shows you what went unanswered and which bugs hit more than one person, and that's useful even if you never post the public one.

If you can still read the whole community in a few minutes, skip this and just reply to people. You'll also need a way to get the messages out, either an export you paste in or a connected tool, and it sticks to public channels unless you include private ones for internal use.

## Want this? Copy this skill

**Which block do I copy?** Using Claude apps, Claude Code or the Claude API? Copy the SKILL.md block. Using ChatGPT or another chatbot? Use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a SKILL.md file with a name, a description and the instructions.

SKILL.md

```
---
name: weekly-community-digest
description: "Summarizes a week of community activity from Discord, Slack, Telegram or forum exports into a digest: most-asked questions with answered or unanswered status, bug reports grouped, feature requests, sentiment, helpful members to thank, and items for the team. No private messages or personal data. Posting is approved by a person. Use for community management, moderator handoffs and product feedback loops."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/weekly-community-digest/
---
# Write a weekly community digest

## Step 1: Read
Public channels only. Skip private or direct messages unless the user explicitly includes them for internal use. Don't include personal details (emails, phone numbers, locations) in the digest.

## Step 2: Group
- **Questions:** merge repeats; count; answered (with where) or unanswered.
- **Bugs:** what, how many people, any steps to reproduce.
- **Ideas and requests:** grouped, counted.
- **Mood:** one or two sentences, with an example message.
- **Helpful members:** people who answered others (handles only).

## Step 3: Two versions
1. **Team version:** everything, including unanswered questions, bugs and anything worrying.
2. **Community version:** a friendly public digest: what was answered, what's being looked at, thanks. No unconfirmed promises about fixes or dates.

## Step 4: Approval
"A person reviews and approves before posting." Don't post.
```

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

Paste-in version

```
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

# Write a weekly community digest

## Step 1: Read
Public channels only. Skip private or direct messages unless the user explicitly includes them for internal use. Don't include personal details (emails, phone numbers, locations) in the digest.

## Step 2: Group
- **Questions:** merge repeats; count; answered (with where) or unanswered.
- **Bugs:** what, how many people, any steps to reproduce.
- **Ideas and requests:** grouped, counted.
- **Mood:** one or two sentences, with an example message.
- **Helpful members:** people who answered others (handles only).

## Step 3: Two versions
1. **Team version:** everything, including unanswered questions, bugs and anything worrying.
2. **Community version:** a friendly public digest: what was answered, what's being looked at, thanks. No unconfirmed promises about fixes or dates.

## Step 4: Approval
"A person reviews and approves before posting." Don't post.
```

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named weekly-community-digest; Claude packages it for you to add. Or make a folder named weekly-community-digest, save the text inside it as SKILL.md, zip the folder and upload it under Plugins (Add, then Upload). Custom skills need code execution turned on in Settings > Capabilities. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder ~/.claude/skills/weekly-community-digest/ (for you) or .claude/skills/weekly-community-digest/ (for one project) and save the text as SKILL.md inside it. Claude picks it when the task fits, or type /weekly-community-digest to call it.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests. Skills in the API need the code execution tool, and they don't carry over to or from your Claude account. Claude Code can now copy skills from your claude.ai account (version 2.1.273 or later), but Anthropic's developer docs still say to add a skill to each place you use it, so that's the safer plan.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

Prompt to send

```
Write this week's digest from these Discord messages.

#help @rio: how do I export my data? / @mira: Settings > Export, takes a few minutes
#help @dev_k: export button does nothing on Safari
#help @lin: same, Safari export broken for me too
#help @ash: can I change my username?
#ideas @mira: dark mode please!!
#ideas @tomas: +1 dark mode
#general @rio: honestly loving the new dashboard
#help @lin: is there an API?
```

## What you should see

Tested by **lowob** on December 20, 2026.

The output below is what came back when the skill was followed strictly on this sample. Your wording will differ; the shape should not.

One line in this result needs a check. The community version says the team is looking into the Safari bug, but nothing in the messages says that, and the team version still lists the bug as something to confirm. Make sure a line like that is true before you post it, and the same goes for the promise to follow up in #help.

### Before: the sample input

Sample input

```
#help: export how-to (answered by @mira); Safari export broken (@dev_k, @lin); username change? (@ash); API? (@lin)
#ideas: dark mode (@mira, @tomas)
#general: "loving the new dashboard" (@rio)
```

### After: the skill’s output

Skill output

```
Team version
Questions
- How do I export my data? 1 ask. Answered by @mira: Settings > Export.
- Can I change my username? 1 ask. Unanswered.
- Is there an API? 1 ask. Unanswered.
Bugs
- Export button does nothing on Safari. 2 people (@dev_k, @lin). No steps or versions given; ask for the Safari version.
Ideas
- Dark mode: 2 (@mira, @tomas).
Mood: positive. "honestly loving the new dashboard" (@rio).
Thank: @mira for answering the export question.
For the team: confirm the Safari export bug; answer the username and API questions.

Community version
This week in the community
- Exporting your data: Settings > Export. Thanks @mira for the answer.
- Safari export issue: we've seen the reports and the team is looking into it. If it's happening to you, reply with your Safari version.
- Dark mode got two votes in #ideas. Keep them coming.
- Glad the new dashboard is landing well.
Questions about usernames or the API? We'll follow up in #help.

A person reviews and approves before posting.
```

## Make it yours

- Add your channel names and say which ones count as public.
- Add a 'never say' list, such as no dates for fixes and no roadmap promises.
- Run it every Friday as a scheduled task, then post on Monday once someone has reviewed it.

## When it goes wrong

| What you see | What to do |
| --- | --- |
| The public version promises a fix date. | Take it out, because only the team can commit to a date. |
| It includes private messages. | Step 1 limits it to public channels unless you include others for internal use. Take them out before anything is posted. |
| Counts look inflated. | Ask it to count unique people per item, not messages. |

## Tools this skill uses

- **Discord**: [groundcontrol review](https://lowob.com/synapse/tools/discord/); [vendor site](https://discord.com)
- **Claude**: [groundcontrol review](https://lowob.com/synapse/tools/claude/); [vendor site](https://claude.ai)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- Posting is the step that needs a person. The skill writes both versions and stops there, and someone reviews the digest and approves it before it goes into the community.

## Related skills

- [Draft support replies from your help docs](https://lowob.com/research/ground-control/skills/support-reply-drafts/): Drafts a reply to a customer ticket using only your help docs and policies, cites the doc it used, and hands anything outside policy (refunds, exceptions, angry escalations) to a person.
- [Tag and triage support tickets](https://lowob.com/research/ground-control/skills/triage-support-tickets/): Reads a batch of incoming tickets and gives each one a category, urgency and route, with a one-line reason, so the right person sees the right ticket first.
- [Write a content brief](https://lowob.com/research/ground-control/skills/write-a-content-brief/): Turns a topic and a target reader into a one-page brief a writer (or an agent) can execute: angle, questions to answer, outline, sources, and how you'll know it worked.

## Record

| id | lowob/weekly-community-digest |
| --- | --- |
| job | support-and-community |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit “groundcontrol by **lowob**” with a link to this page. Every page here has a Markdown twin: [this page as Markdown](https://lowob.com/research/ground-control/skills/weekly-community-digest/index.md).

## Want a team’s skills built, connected and kept up to date?

**lowob** SYNAPSE builds the skills, the connectors, the approval steps and the agents that use them.

[Book **lowob** SYNAPSE](https://lowob.com/contact/?source=groundcontrol-skills)
