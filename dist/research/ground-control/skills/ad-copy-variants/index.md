# Write ad copy variants that fit the limits

groundcontrol by **lowob** BETA · Skills library · Marketing and ads · **lowob** original · Version 1.0 · Checked December 20, 2026

**What it does:** Writes search and social ad copy in sets you can test, inside each platform's character limits, with counts and a quick policy check.

**Works in:** Claude apps (web, desktop); Claude Code; Claude API (Agent Skills); ChatGPT (Project or custom GPT instructions); Other agent builders (any tool that takes a system prompt).

**A person approves:** None: the skill only reads and drafts.

## Want this? Copy this skill

Which block do I copy? Using Claude apps, Claude Code or the Claude API: copy the SKILL.md block. Using ChatGPT or another chatbot: use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a `SKILL.md` file with a name, a description and the instructions.

```markdown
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

```text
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

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named `ad-copy-variants`; Claude packages it for you to add. Or make a folder named `ad-copy-variants`, save the text inside it as `SKILL.md`, zip the folder and upload it under Plugins (Add, then Upload). Custom skills need code execution turned on in Settings > Capabilities. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder `~/.claude/skills/ad-copy-variants/` (for you) or `.claude/skills/ad-copy-variants/` (for one project) and save the text as `SKILL.md` inside it. Claude picks it when the task fits, or type `/ad-copy-variants` to call it.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests; skills in the API need the code execution tool. Skills don't sync between Claude surfaces, so add it to each one you use.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

```text
Write Google responsive search ad copy.
Offer: online bookkeeping for independent restaurants, flat monthly fee, first month free
Proof: "Rated 4.8 on Google" (we have 112 reviews)
Landing page: "Restaurant bookkeeping, done for you"
```

## What you should see

*Tested by **lowob** on December 20, 2026. The output below is what came back when the skill was followed strictly on this sample. Your wording will differ; the shape should not.*

**Before (the sample input)**

```text
Offer: online bookkeeping for independent restaurants, flat monthly fee, first month free
Proof: "Rated 4.8 on Google" (112 reviews)
Landing page: "Restaurant bookkeeping, done for you"
```

**After (the skill's output)**

```text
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

- Add your approved claims list and banned words.
- Ask for 'pin suggestions' if you pin headline 1 to position 1 in Google Ads.
- Feed results back: paste last month's best and worst headlines and ask for more like the winners.

## When it goes wrong

| What you see | What to do |
|---|---|
| Counts are off by a few characters. | Recount in a sheet with =LEN() or in the ad editor before loading. |
| Headlines only make sense in one order. | Ask for headlines that stand alone, since Google mixes them. |
| It invents a discount or deadline. | Step 1 says use only the user's claims. Remove it. |

## Tools this skill uses

- **Google Ads**: listed in the groundcontrol tool directory; [vendor site](https://ads.google.com)
- **Meta Ads**: listed in the groundcontrol tool directory; [vendor site](https://lowob.com/reach/directory/search-and-paid-social/#meta-ads)
- **LinkedIn Ads**: [groundcontrol entry](https://lowob.com/synapse/tools/linkedin-ads/)
- **Claude**: [groundcontrol entry](https://lowob.com/synapse/tools/claude/)
- **ChatGPT**: [groundcontrol entry](https://lowob.com/cortex/tools/chatgpt/)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It reads and drafts only. It never sends, posts, pays or deletes anything.

## Related skills

- [Read weekly ad performance](/research/ground-control/skills/weekly-ad-performance-read/): Turns a campaign export into a one-screen read: what spent, what returned, what to change, with every budget move left for a person to approve.
- [Write a one-page campaign plan](/research/ground-control/skills/one-page-campaign-plan/): Turns a goal, budget and deadline into a one-page campaign plan with the audience, message, channel split, timeline and how you'll measure it.
- [Write a launch email sequence](/research/ground-control/skills/launch-email-sequence/): Drafts a three-email launch sequence (announce, proof, last call) with subject lines and send timing, held as drafts until a person approves the send.

## Record

| Field | Value |
|---|---|
| id | lowob/ad-copy-variants |
| job | marketing-and-ads |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit "groundcontrol by **lowob**" with a link to this page.

Want a team's skills built, connected and kept up to date? **Book **lowob** SYNAPSE.**
