# Write ad copy variants that fit the limits

Source: https://lowob.com/research/ground-control/skills/ad-copy-variants/
Publisher: lowob (https://lowob.com/)
Updated: 2026-12-23

> Summary: Writes search and social ad copy in sets you can test, inside each platform's character limits, with counts and a quick policy check.

**What it does:** Writes search and social ad copy in sets you can test, inside each platform's character limits, with counts and a quick policy check.

groundcontrol by **lowob** BETA · Skills library · Marketing and ads · **lowob** original · Version 1.0 · Checked December 20, 2026

**Works in:** Claude apps (web, desktop), Claude Code, Claude API (Agent Skills), ChatGPT (Project or custom GPT instructions), Other agent builders (any tool that takes a system prompt).

**A person approves:** None while it writes, because the skill only reads and drafts. A person still approves the copy before it's loaded into an ad account.

Give it the offer, the audience, the platform and any proof you can back up. If the offer itself isn't clear yet, [Critique a landing page offer](https://lowob.com/research/ground-control/skills/landing-page-offer-critique/) is a better place to start, since the ads have to match the page they send people to.

## Want this? Copy this skill

**Which block do I copy?** Using Claude apps, Claude Code or the Claude API? Copy the SKILL.md block. Using ChatGPT or another chatbot? Use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a SKILL.md file with a name, a description and the instructions.

SKILL.md

```
---
name: ad-copy-variants
description: "Writes paid ad copy variants for Google Ads responsive search ads (headlines up to 30 characters, descriptions up to 90), Meta ads (primary text, headline, description) and LinkedIn Ads, each built on a different angle (benefit, proof, offer, objection, urgency), with character counts and flags for claims that need proof or may break ad policies. Use for new campaigns, creative refreshes and A/B tests."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/ad-copy-variants/
---
# Write ad copy variants

## Step 1: Inputs
Offer, audience, landing page promise, proof you can use (reviews, numbers, awards), and the platform. Use only claims the user gives you.

## Step 2: Angles
Write variants across five angles: benefit, proof, offer, objection, urgency (only if the urgency is real). Label each.

## Step 3: Limits
- **Google responsive search ads:** up to 15 headlines of 30 characters or less; up to 4 descriptions of 90 or less. Write at least 8 headlines and 3 descriptions. Headlines must work in any order.
- **Meta:** primary text (aim for about 125 characters before the "see more" cut), headline (aim for about 27, Meta's recommendation for Feed ads), description (aim for about 30).
- **LinkedIn:** intro text (aim for about 150 characters before the cut), headline (about 70).
Count characters, including spaces, for every line. Show the count.

## Step 4: Policy and proof check
Flag:
- Claims needing proof ("best", "#1", numbers, "guaranteed").
- Personal attributes on Meta (don't imply you know the reader's health, finances or other personal traits: "Struggling with debt?" is a risk).
- Restricted categories (finance, health, housing, employment, credit) that need extra platform settings.
- Excess caps, symbols or gimmicky punctuation.

## Output
Variants grouped by angle with counts, then the flags. "A person approves the copy before it's loaded into an ad account."
```

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

Paste-in version

```
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

# Write ad copy variants

## Step 1: Inputs
Offer, audience, landing page promise, proof you can use (reviews, numbers, awards), and the platform. Use only claims the user gives you.

## Step 2: Angles
Write variants across five angles: benefit, proof, offer, objection, urgency (only if the urgency is real). Label each.

## Step 3: Limits
- **Google responsive search ads:** up to 15 headlines of 30 characters or less; up to 4 descriptions of 90 or less. Write at least 8 headlines and 3 descriptions. Headlines must work in any order.
- **Meta:** primary text (aim for about 125 characters before the "see more" cut), headline (aim for about 27, Meta's recommendation for Feed ads), description (aim for about 30).
- **LinkedIn:** intro text (aim for about 150 characters before the cut), headline (about 70).
Count characters, including spaces, for every line. Show the count.

## Step 4: Policy and proof check
Flag:
- Claims needing proof ("best", "#1", numbers, "guaranteed").
- Personal attributes on Meta (don't imply you know the reader's health, finances or other personal traits: "Struggling with debt?" is a risk).
- Restricted categories (finance, health, housing, employment, credit) that need extra platform settings.
- Excess caps, symbols or gimmicky punctuation.

## Output
Variants grouped by angle with counts, then the flags. "A person approves the copy before it's loaded into an ad account."
```

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named ad-copy-variants; Claude packages it for you to add. Or make a folder named ad-copy-variants, save the text inside it as SKILL.md, zip the folder and upload it under Plugins (Add, then Upload). Custom skills need code execution turned on in Settings > Capabilities. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder ~/.claude/skills/ad-copy-variants/ (for you) or .claude/skills/ad-copy-variants/ (for one project) and save the text as SKILL.md inside it. Claude picks it when the task fits, or type /ad-copy-variants to call it.
- Claude API: upload the skill folder through the Agent Skills endpoints and attach it to requests; skills in the API need the code execution tool. If you added it in the Claude apps, Claude Code 2.1.273 or later can load it when you sign in with the same account, but the API needs its own upload.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

Prompt to send

```
Write Google responsive search ad copy.
Offer: online bookkeeping for independent restaurants, flat monthly fee, first month free
Proof: "Rated 4.8 on Google" (we have 112 reviews)
Landing page: "Restaurant bookkeeping, done for you"
```

## What you should see

Tested by **lowob** on December 20, 2026.

This is what came back when **lowob** followed the skill strictly on a sample bookkeeping service, for Google search ads only. Your lines will differ, but each one should show its angle and its count, with the flags at the end.

### Before: the sample input

Sample input

```
Offer: online bookkeeping for independent restaurants, flat monthly fee, first month free
Proof: "Rated 4.8 on Google" (112 reviews)
Landing page: "Restaurant bookkeeping, done for you"
```

### After: the skill’s output

Skill output

```
Headlines (30 max)
1. Restaurant Bookkeeping (22) [benefit]
2. Bookkeeping Done for You (24) [benefit]
3. For Independent Restaurants (27) [benefit]
4. Rated 4.8 on Google (19) [proof]
5. 112 Google Reviews (18) [proof]
6. First Month Free (16) [offer]
7. One Flat Monthly Fee (20) [offer]
8. No Surprise Bills (17) [objection]
9. Get Your Evenings Back (22) [benefit]
10. Books Closed Every Month (24) [benefit, check]

Descriptions (90 max)
1. Online bookkeeping for independent restaurants, for one flat monthly fee. (73) [offer]
2. Rated 4.8 on Google by 112 reviewers. Try your first month free. (64) [proof]
3. Stop doing the books after close. We handle it, you run the restaurant. (71) [benefit]

Flags
- "Books Closed Every Month": only use if monthly closing is part of the service. [check]
- "No Surprise Bills": fine if the fee really is flat with no add-ons. [check]
- "Rated 4.8 on Google": keep it current; update if the rating changes.
- No urgency angle: there's no real deadline in the offer, so none was written.

A person approves the copy before it's loaded into an ad account.
```

**What changed and why:** Every count was measured. A first try at headline 3, "Built for Independent Restaurants", came to 33 characters, so it was cut to 27 before the answer went out.

## Make it yours

- Add your list of approved claims and any words you don't allow.
- If you pin headline 1 to position 1 in Google Ads, ask for pin suggestions. [Google](https://support.google.com/google-ads/answer/7684791) doesn't recommend pinning for most advertisers, because it leaves fewer combinations to show.
- Paste in last month's best and worst headlines and ask for more like the ones that worked.

## When it goes wrong

| What you see | What to do |
| --- | --- |
| Counts are off by a few characters. | Recount in a sheet with =LEN() or in the ad editor before loading. |
| Headlines only make sense in one order. | Ask for headlines that stand alone, because Google can show them in any order. |
| It invents a discount or deadline. | Take it out. Step 1 says to use only the claims you give it. |

## What are the character limits for Google, Meta and LinkedIn ads?

Google responsive search ads take 3 to 15 headlines of up to 30 characters and 2 to 4 descriptions of up to 90 ([Google Ads Help](https://support.google.com/google-ads/answer/7684791)). For Facebook Feed image ads, Meta recommends 27 characters for the headline and 50 to 150 for the primary text, as **lowob** [read it on December 20, 2026](https://lowob.com/research/agents/campaign-brief-to-ad-variants/). LinkedIn's [specs for single image ads](https://business.linkedin.com/advertise/ads/sponsored-content/single-image-ads/specs) give 150 characters for the introductory text and 70 for the headline, which match the figures in the skill.

## Why does the sample have no urgency lines?

The skill covers five angles (benefit, proof, offer, objection and urgency), but it only writes urgency when there's a real deadline. The bookkeeping offer doesn't have one, so it left that angle out and said so in the flags.

## Tools this skill uses

- **Google Ads**: [listed in the groundcontrol tool directory](https://lowob.com/research/ground-control/tools/?q=Google%20Ads); [vendor site](https://ads.google.com)
- **Meta Ads**: [listed in the groundcontrol tool directory](https://lowob.com/research/ground-control/tools/?q=Meta%20Ads); [vendor site](https://www.facebook.com/business/ads)
- **LinkedIn Ads**: [groundcontrol review](https://lowob.com/synapse/tools/linkedin-ads/); [vendor site](https://business.linkedin.com/marketing-solutions/ads)
- **Claude**: [groundcontrol review](https://lowob.com/synapse/tools/claude/); [vendor site](https://claude.ai)
- **ChatGPT**: [groundcontrol review](https://lowob.com/cortex/tools/chatgpt/); [vendor site](https://chatgpt.com)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It reads and drafts only. It never sends, posts, pays or deletes anything.

## Related skills

- [Read weekly ad performance](https://lowob.com/research/ground-control/skills/weekly-ad-performance-read/): Turns a campaign export into a one-screen read: what spent, what returned, what to change, with every budget move left for a person to approve.
- [Write a one-page campaign plan](https://lowob.com/research/ground-control/skills/one-page-campaign-plan/): Turns a goal, budget and deadline into a one-page campaign plan with the audience, message, channel split, timeline and how you'll measure it.
- [Write a launch email sequence](https://lowob.com/research/ground-control/skills/launch-email-sequence/): Drafts a three-email launch sequence (announce, proof, last call) with subject lines and send timing, held as drafts until a person approves the send.

## Record

| id | lowob/ad-copy-variants |
| --- | --- |
| job | marketing-and-ads |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit “groundcontrol by **lowob**” with a link to this page. Every page here has a Markdown twin: [this page as Markdown](https://lowob.com/research/ground-control/skills/ad-copy-variants/index.md).

## Want a team’s skills built, connected and kept up to date?

**lowob** SYNAPSE builds the skills, the connectors, the approval steps and the agents that use them.

[Book **lowob** SYNAPSE](https://lowob.com/contact/?source=groundcontrol-skills)
