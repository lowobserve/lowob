# How to moderate a community and keep an FAQ current with an agent

Source: https://lowob.com/research/agents/community-moderation-and-faq/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Growth

> Summary: A weekly digest, rule-cited flags for a moderator and FAQ candidates for Discord or Telegram. The agent never bans or deletes. Free skill.

<section id="answer">

**To moderate a community with an agent, have it read public channels each week, write a digest, flag posts that may break your written rules for a moderator, and list questions asked three or more times for your FAQ, while a person removes, bans and posts. The agent flags and drafts. It never takes a moderation action.**

</section>

**IN SHORT:** An agent can read a week of chat faster than you can. It tells you what people keep asking, what looks broken and what might break the rules. The person who owns the community decides what happens next.

## Key facts

| Fact | Detail |
|---|---|
| Discord AutoMod | Custom keyword rules hold up to 1,000 terms of 60 characters. It can block a message, alert a moderator channel or time out a member; mention-spam limit up to 50. Admins and members with Manage Server are exempt. Rules can't be edited on mobile ([Discord](https://support.discord.com/hc/en-us/articles/4421269296535-AutoMod-FAQ)) |
| Telegram bots | About 1 message a second to one chat, no more than 20 a minute to a group, about 30 a second for bulk. With privacy mode on, a bot in a group sees only commands and replies to it ([Telegram](https://core.telegram.org/bots/faq)). **lowob**'s copy of that page is from October 26, 2026, so check it for changes |
| Affiliate disclosure | An affiliate commission is a material connection that must be disclosed clearly and close to the recommendation. "Affiliate link" or "buy now" buttons are not enough. Brands should monitor those who post for them ([FTC](https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking)) |
| Community tools | Discord servers are free and Discord Nitro is $2.99 a user a month; Circle $89 a month on annual billing; Telegram free; Slack Connect $8.75 a user a month; Common Room $2,500 a month billed annually ([groundcontrol](https://lowob.com/research/ground-control/tools/)) |
| Locking the agent down | Pair `allowed_tools` with `permission_mode="dontAsk"` ([Claude Agent SDK permissions](https://code.claude.com/docs/en/agent-sdk/permissions)) |
| Human approval in n8n | n8n can pause an AI Agent before a chosen tool runs and ask a person to approve or deny ([n8n docs](https://docs.n8n.io/advanced-ai/human-in-the-loop-tools/)) |
| Claude | $20 a month, or $17 on annual billing ($200); Claude Code $20 a month ($17 annual) ([groundcontrol](https://lowob.com/research/ground-control/tools/)) |

## Want this? Copy this skill

This skill reads public channels and writes a weekly digest: repeated questions, bugs, requests, mood and helpful members, plus a public version for the community. The added rules turn it into a moderation helper that flags posts for a person and never removes, bans or posts anything.

```markdown
---
name: weekly-community-digest
description: "Summarizes a week of community activity from Discord, Slack, Telegram or forum exports into a digest: most-asked questions with answered or unanswered status, bug reports grouped, feature requests, sentiment, helpful members to thank, and items for the team. No private messages or personal data. Posting is approved by a person. Use for community management, moderator handoffs and product feedback loops."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.1"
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

## Added rules for this piece
- Add a section "Flagged for a moderator": messages that may break the written rules (spam, scams, harassment, private information), each with the rule it may break and the link. You do not remove, hide, time out or ban anyone. A person does.
- Add a section "FAQ candidates": questions asked three or more times this week with the best existing answer and where it lives. If no answer exists, write "no answer yet".
- Never repeat personal details from a message in the digest.
- Public replies you draft are drafts. A person posts them. Never promise a fix or a date.
```

## Try it in 5 minutes

1. Add the skill. In the Claude app, save the block as `SKILL.md` inside a folder named `weekly-community-digest`, zip the folder and upload it at Customize > Skills > + > Upload a skill (custom skills need code execution turned on). In Claude Code, save it as `.claude/skills/weekly-community-digest/SKILL.md`. In ChatGPT, paste the block into the chat with your input.
2. Start a new chat and send the prompt below. It has a short sample, so you can watch the skill work before you use your own material.
3. Compare what you get with the next section, then swap in your own material.

```text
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

*Tested by **lowob** on December 20, 2026, on the library version of this skill (1.0), using this sample. The added rules in version 1.1 were not part of that run, so your own output may show them as extra lines or checks. Your wording will differ; the shape should not.*

**Before (the sample input)**

```text
#help: export how-to (answered by @mira); Safari export broken (@dev_k, @lin); username change? (@ash); API? (@lin)
#ideas: dark mode (@mira, @tomas)
#general: "loving the new dashboard" (@rio)
```

**After (the skill's output)**

```text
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

- Add your channels and which ones count as public.
- Add your "never say" list (no dates for fixes, no roadmap promises).
- Run it every Friday with a scheduled task and post on Monday after review.
- Paste your community rules so flags can cite a rule.
- Decide who moderates (names, hours) so every flag has an owner.

## When it goes wrong

| What you see | What to do |
|---|---|
| The public version promises a fix date. | Remove it. Only the team can commit to dates. |
| It includes private messages. | Step 1 limits it to public channels. Remove them. |
| Counts look inflated. | Ask it to count unique people per item, not messages. |
| It flags something that is only criticism. | The rule says flag possible rule breaks only; criticism is not one. Tighten the rules text. |

## What can an agent do in a community, and what can't it?

It can read public channels, group questions, count repeats, spot bugs, note the mood and draft a digest. It can flag a message that may break a written rule. It can't, and in this design shouldn't, remove, hide, time out or ban anyone, or post anything. Those actions are hard to undo and they involve judgment about people. Give the agent no moderation permissions at all.

Visual: The agent reads and flags; a moderator acts

1. Trigger: Weekly
2. Input: Public channels
3. Agent step: Group questions, bugs, requests
4. Agent step: Flag possible rule breaks
5. Agent step: List FAQ candidates
6. Person approves: A moderator reviews
7. Output: Digest and FAQ update posted by a person

## What does a flag for a moderator look like?

Each flag names the message, the rule it may break, and a link. The categories in the skill are spam, scams, harassment and private information. Add your own, such as undisclosed affiliate links: the FTC says a commission link is a material connection that needs a clear disclosure, and that brands should monitor the people who post for them. The flag says "may break", never "breaks". The moderator decides.

Visual: Reading and flagging are automatic; acting on people is a person

1. Runs alone: Read public channels: Read only
2. Runs alone: Write the digest: Draft
3. Runs alone: Flag possible rule breaks: Suggestion
4. Needs a person: Remove, warn or ban: Moderator
5. Needs a person: Post the public digest: Community lead
6. Never: Ban or delete itself: Harm to a member
7. Never: Promise fixes: Unconfirmed
8. Rule: Flag, cite the rule, stop.

## How do you find FAQ candidates from real questions?

The skill lists questions asked three or more times in the week, each with the best existing answer and where it lives, or "no answer yet". In the sample, "how do I export my data?" was answered by a member, while the username and API questions went unanswered. Those unanswered repeats are the first FAQ entries to write. The companion FAQ skill in the groundcontrol library can draft them from real questions. A person reviews each one before it goes live.

## What does Discord AutoMod already do?

A lot of the blunt work. Custom keyword rules hold up to 1,000 terms of 60 characters each. AutoMod can block a message, alert a moderator channel or time out a member, and its mention-spam limit goes up to 50. Admins and members with Manage Server are exempt. Rules can't be edited from mobile. (Discord help, read December 20, 2026.) Use AutoMod for the obvious cases and the agent for the judgment calls a person has to see.

## What should you know about Telegram bots?

Two things. Rate limits: about 1 message a second to one chat, no more than 20 a minute to a group, and about 30 a second for bulk sends. And privacy mode: with it on, a bot in a group sees only commands and replies to it, so it can't read the whole chat unless privacy mode is off or it is an admin. **lowob**'s copy of Telegram's FAQ is dated October 26, 2026, so confirm the numbers before you build.

| | Discord AutoMod | Telegram bot |
|---|---|---|
| Built-in action | Block, alert, time out | Whatever you build |
| Key limit | 1,000 keyword terms of 60 characters | 20 messages a minute to a group |
| Can see all messages | Yes, in the server | Only if privacy mode is off or it is an admin |
| Who must act | A person for anything beyond the rules | A person for every moderation step |

## Who posts the public digest?

A person. The community version has no unconfirmed promises about fixes or dates, and a moderator approves it before it goes up. At Quillmoor, **lowob**'s example company of 12 people, the support person runs a small customer Discord, acts as the moderator and approves every flag action. Tools and setup are on the [community stack page](https://lowob.com/synapse/stack/community/); for the strategy, read [community is a job, not a number](https://lowob.com/research/community-is-a-job-not-a-number/).

Visual: The community agent has read access and no moderation powers

1. Model, used. Claude reads and groups.
2. Instructions, used. Library skill plus 4 added rules.
3. Skills, used. weekly-community-digest v1.1 (+ #10).
4. Tools, used. Read public channels; no moderation permissions.
5. Memory, used. The FAQ and last week's digest.

## How do you measure it?

Two numbers: unanswered questions at the end of the week, and time to first answer. The digest already counts the first. **lowob** hasn't measured either one for this skill yet, so start a baseline this week and compare after four weeks. See [building a community that lasts](https://lowob.com/research/building-a-community-that-lasts/) for the wider picture.

## What we'd do this week

1. Write down your community rules and the names of the people who moderate.
2. List which channels are public.
3. Run the sample, then one real week of a public channel.
4. Read the flags with a moderator and decide what each would have meant.
5. Turn the unanswered repeat questions into FAQ entries.

Want a community routine your moderators trust? **lowob** SYNAPSE engagements are starting from a fixed scope. [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### What can Discord AutoMod do?

It can block messages that match keyword rules, alert moderators and time members out. It can't be edited from mobile, and admins are exempt, according to Discord's help center.

### Can a Telegram bot see all group messages?

Only if privacy mode is off or the bot is an admin. With privacy mode on it sees commands and replies to itself, according to Telegram's FAQ.

### Should the bot ban people?

In this design, no. A person decides every removal, timeout or ban.

### Is community chat personal data?

Yes. The skill reads public channels only and leaves personal details out of the digest.

## Sources

- [Discord AutoMod FAQ](https://support.discord.com/hc/en-us/articles/4421269296535-AutoMod-FAQ)
- [Telegram Bots FAQ](https://core.telegram.org/bots/faq)
- [FTC endorsement guides Q&A](https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking)
- [Claude Agent SDK permissions](https://code.claude.com/docs/en/agent-sdk/permissions)
- [n8n human-in-the-loop tools](https://docs.n8n.io/advanced-ai/human-in-the-loop-tools/)
- [groundcontrol tools](https://lowob.com/research/ground-control/tools/)
- [Community stack on **lowob** SYNAPSE](https://lowob.com/synapse/stack/community/)
- [Community is a job, not a number](https://lowob.com/research/community-is-a-job-not-a-number/)
- [Building a community that lasts](https://lowob.com/research/building-a-community-that-lasts/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [The Best Community Platforms for 2027](https://lowob.com/synapse/stack/community/)
- [Give Your Community a Job](https://lowob.com/research/community-is-a-job-not-a-number/)
- [Building a Community That Lasts: The Complete Guide](https://lowob.com/research/building-a-community-that-lasts/)
- [Can AI answer your community and support queue?](https://lowob.com/research/company-brain/18-community-queue/)
- [Discord Review (2027)](https://lowob.com/synapse/tools/discord/)
- [Circle Review (2027)](https://lowob.com/synapse/tools/circle/)
