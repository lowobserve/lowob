# Write a launch email sequence

Source: https://lowob.com/research/ground-control/skills/launch-email-sequence/
Publisher: lowob (https://lowob.com/)
Updated: 2026-12-23

> Summary: Drafts a three-email launch sequence (announce, proof, last call) with subject lines and send timing, held as drafts until a person approves the send.

**What it does:** Drafts a three-email launch sequence (announce, proof, last call) with subject lines and send timing, held as drafts until a person approves the send.

groundcontrol by **lowob** BETA · Skills library · Marketing and ads · **lowob** original · Version 1.0 · Checked December 20, 2026

**Works in:** Claude apps (web, desktop), Claude Code, Claude API (Agent Skills), ChatGPT (Project or custom GPT instructions), Other agent builders (any tool that takes a system prompt).

**A person approves:** A person approves the copy, the audience and the send times before anything is sent or scheduled.

## When does a three-email launch make sense?

It fits a product or a sale where you have something real for the second email, like reviews, a detail about how it's made or an answer to the main objection. The third email depends on a true end date. If there isn't one, the skill turns it into a plain reminder, and that's the right call because people notice when a deadline keeps moving.

Use it for subscribers who already hear from you. The skill can't see your list, so set up the exclusions in your email platform, including anyone who has bought by the second email. For someone who doesn't know you yet, the [cold email skill](https://lowob.com/research/ground-control/skills/cold-email-first-draft/) is a better place to start.

## Want this? Copy this skill

**Which block do I copy?** Using Claude apps, Claude Code or the Claude API? Copy the SKILL.md block. Using ChatGPT or another chatbot? Use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a SKILL.md file with a name, a description and the instructions.

SKILL.md

```
---
name: launch-email-sequence
description: "Writes a short launch or promotion email sequence for a list: announce, proof or detail, and last call, each with subject options, preview text, body and one call to action, plus send timing and who to exclude (recent buyers, unsubscribers). Drafts only; a person approves before anything is sent or scheduled. Use for product launches, sales, events, waitlist openings and ecommerce drops."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/launch-email-sequence/
---
# Write a launch email sequence

## Inputs
What's launching, the offer and its real end date (if any), the audience, links, and proof you can use.

## The three emails
1. **Announce (day 0):** what it is, who it's for, one reason to care, one CTA.
2. **Proof (day 2 or 3):** a detail, a story, a review or a how-it-works. Answer the top objection.
3. **Last call (final day, only if there's a real deadline):** what ends and when. Short.

For each: three subject lines (under 50 characters), preview text (under 90), body (under 150 words), one CTA button text.

## Audience rules
- Exclude people who already bought, from email 2 on.
- Never email unsubscribed or suppressed contacts.
- Say which segment each email goes to.

## Rules
- Use only facts and offers given. Mark gaps `[check]`.
- No fake urgency: if there's no deadline, email 3 becomes a reminder, not a last call.
- End with: "Drafts only. A person approves copy, audience and send times before anything is sent or scheduled." Don't send, schedule or load into an email platform yourself.
```

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

Paste-in version

```
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

# Write a launch email sequence

## Inputs
What's launching, the offer and its real end date (if any), the audience, links, and proof you can use.

## The three emails
1. **Announce (day 0):** what it is, who it's for, one reason to care, one CTA.
2. **Proof (day 2 or 3):** a detail, a story, a review or a how-it-works. Answer the top objection.
3. **Last call (final day, only if there's a real deadline):** what ends and when. Short.

For each: three subject lines (under 50 characters), preview text (under 90), body (under 150 words), one CTA button text.

## Audience rules
- Exclude people who already bought, from email 2 on.
- Never email unsubscribed or suppressed contacts.
- Say which segment each email goes to.

## Rules
- Use only facts and offers given. Mark gaps `[check]`.
- No fake urgency: if there's no deadline, email 3 becomes a reminder, not a last call.
- End with: "Drafts only. A person approves copy, audience and send times before anything is sent or scheduled." Don't send, schedule or load into an email platform yourself.
```

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named launch-email-sequence; Claude packages it for you to add. Or make a folder named launch-email-sequence, save the text inside it as SKILL.md, zip the folder and upload it under Plugins (Add, then Upload). Custom skills need code execution turned on in Settings > Capabilities. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder ~/.claude/skills/launch-email-sequence/ (for you) or .claude/skills/launch-email-sequence/ (for one project) and save the text as SKILL.md inside it. Claude picks it when the task fits, or type /launch-email-sequence to call it.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests. Skills in the API need the code execution tool, and they don't carry over to or from your Claude account. Claude Code can now copy skills from your claude.ai account (version 2.1.273 or later), but Anthropic's developer docs still say to add a skill to each place you use it, so that's the safer plan.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

Prompt to send

```
Write a launch sequence. Product: a new linen bedding set, 3 colors. Offer: 15% off for subscribers through Sunday, Dec 27, midnight. List: 8,000 subscribers. Proof: our existing cotton sheets have 1,900 five-star reviews. Link: example.com/linen
```

## What you should see

Tested by **lowob** on December 20, 2026.

The output below is what came back when the skill was followed strictly on this sample. Your wording will differ; the shape should not.

### Before: the sample input

Sample input

```
Linen bedding, 3 colors. 15% off for subscribers through Sunday, Dec 27, midnight. 8,000 subscribers. Cotton sheets have 1,900 five-star reviews. example.com/linen
```

### After: the skill’s output

Skill output

```
Email 1: Announce (Monday)
Segment: all subscribers.
Subjects: Linen is here / Our new linen set, in 3 colors / 15% off our new linen, this week
Preview: Subscribers get 15% off through Sunday.
Body: Our linen bedding set is out today, in three colors [check: color names]. It's the same care we put into our cotton sheets, now in linen. As a subscriber, you get 15% off through Sunday, December 27, at midnight [check: time zone].
CTA: Shop linen (example.com/linen)

Email 2: Proof (Wednesday)
Segment: subscribers who haven't bought linen.
Subjects: 1,900 five-star reviews later / Why we made linen next / Your 15% is still waiting
Preview: What our cotton customers taught us.
Body: Our cotton sheets have 1,900 five-star reviews. Those customers asked for something lighter. That's what our new linen set is for. [check: one detail on the linen itself, such as weight or how it softens]. Your 15% off runs through Sunday at midnight.
CTA: See the linen set

Email 3: Last call (Sunday morning)
Segment: subscribers who haven't bought linen.
Subjects: Ends tonight: 15% off linen / Last day for your 15% / Midnight tonight
Preview: The subscriber offer ends at midnight.
Body: Your 15% off our new linen set ends tonight at midnight. After that, it's full price.
CTA: Shop before midnight

Exclusions: recent linen buyers from email 2 on; unsubscribed and suppressed contacts always.

Drafts only. A person approves copy, audience and send times before anything is sent or scheduled.
```

**What changed and why:** Email 2 uses the cotton reviews honestly, as proof for the brand, not as reviews of the new linen. One line did slip through, though. "Those customers asked for something lighter" isn't in the sample input, so in your own run you'd cut a line like that unless it's true.

## Make it yours

- Add your email platform's personalization tags and footer rules.
- Ask for a plain text version if your list prefers it.
- Paste your five subject lines with the best open rates and ask for more like them.

## When it goes wrong

| What you see | What to do |
| --- | --- |
| It writes linen reviews that don't exist. | Proof has to come from what you gave it, so take out anything that didn't. |
| Email 3 invents a deadline. | The skill isn't allowed to fake urgency. Give it the real end date, or say there isn't one. |
| It tries to schedule in your email tool. | Say no, because a person approves and schedules. |

## Tools this skill uses

- **Klaviyo**: [groundcontrol review](https://lowob.com/synapse/tools/klaviyo/); [vendor site](https://klaviyo.com)
- **HubSpot**: [groundcontrol review](https://lowob.com/synapse/tools/hubspot/); [vendor site](https://hubspot.com)
- **Claude**: [groundcontrol review](https://lowob.com/synapse/tools/claude/); [vendor site](https://claude.ai)
- **ChatGPT**: [groundcontrol review](https://lowob.com/cortex/tools/chatgpt/); [vendor site](https://chatgpt.com)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- The skill stops at drafts. A person approves the copy, the audience and the send times before anything is sent or scheduled.

## Related skills

- [Write a one-page campaign plan](https://lowob.com/research/ground-control/skills/one-page-campaign-plan/): Turns a goal, budget and deadline into a one-page campaign plan with the audience, message, channel split, timeline and how you'll measure it.
- [Write ad copy variants that fit the limits](https://lowob.com/research/ground-control/skills/ad-copy-variants/): Writes search and social ad copy in sets you can test, inside each platform's character limits, with counts and a quick policy check.
- [Read weekly ad performance](https://lowob.com/research/ground-control/skills/weekly-ad-performance-read/): Turns a campaign export into a one-screen read: what spent, what returned, what to change, with every budget move left for a person to approve.

## Record

| id | lowob/launch-email-sequence |
| --- | --- |
| job | marketing-and-ads |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit “groundcontrol by **lowob**” with a link to this page. Every page here has a Markdown twin: [this page as Markdown](https://lowob.com/research/ground-control/skills/launch-email-sequence/index.md).

## Want a team’s skills built, connected and kept up to date?

**lowob** SYNAPSE builds the skills, the connectors, the approval steps and the agents that use them.

[Book **lowob** SYNAPSE](https://lowob.com/contact/?source=groundcontrol-skills)
