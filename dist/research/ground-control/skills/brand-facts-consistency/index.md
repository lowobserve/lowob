# Make your brand facts match everywhere

Source: https://lowob.com/research/ground-control/skills/brand-facts-consistency/
Publisher: lowob (https://lowob.com/)
Updated: 2026-12-23

> Summary: Compares how your site, profiles and listings describe you, finds the mismatches and writes one fact sheet. Free AI skill with a tested sample.

**What it does:** Compares how your business is described on your site, profiles and directory listings, finds the mismatches that confuse search engines and AI assistants, and writes one canonical fact sheet.

groundcontrol by **lowob** BETA · Skills library · AI search visibility · **lowob** original · Version 1.0 · Checked December 20, 2026

**Works in:** Claude apps (web, desktop), Claude Code, Claude API (Agent Skills), ChatGPT (Project or custom GPT instructions), Other agent builders (any tool that takes a system prompt).

**A person approves:** Nothing to approve while it runs, because it gives you a fact sheet and a fix list. You make the changes on each site yourself.

## Collect your listings first

The skill compares what you paste in and doesn't go looking, so set aside a few minutes to copy your about page, footer, LinkedIn, Google Business Profile and any directory that lists you. Old directory entries are worth hunting for, since those are the ones nobody has looked at since you moved or changed your name. It's a good first job after a rebrand, or when an AI assistant keeps getting your company wrong. Once the facts are settled, the [schema skill](https://lowob.com/research/ground-control/skills/write-schema-markup/) can put them on your site as structured data.

## Want this? Copy this skill

**Which block do I copy?** Using Claude apps, Claude Code or the Claude API? Copy the SKILL.md block. Using ChatGPT or another chatbot? Use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a SKILL.md file with a name, a description and the instructions.

SKILL.md

```
---
name: brand-facts-consistency
description: "Audits entity consistency for a business or person across the website, social profiles, Google Business Profile, directories and press bios: name, category, one-line description, founding year, location, leaders, contact and links. Flags mismatches, writes a canonical fact sheet and boilerplate, and suggests Organization schema sameAs links. Use for AI search visibility, knowledge panel issues, rebrands and 'AI gets our company wrong' problems."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/brand-facts-consistency/
---
# Make your brand facts match everywhere

## Step 1: Collect
For each source the user pastes (site about page, footer, LinkedIn, Google Business Profile, directories, app stores, press bios, Wikipedia or Wikidata if any), extract: name (exact), category, one-line description, founded, headquarters or service area, leaders, phone, email, website URL, social links.

## Step 2: Compare
Make a table: fact / each source / match? Flag:
- different names (Inc. vs no Inc., old brand names),
- different categories ("software" vs "agency"),
- old addresses, phone numbers or leaders,
- descriptions that say different things.

## Step 3: Pick the canonical version
For each fact, propose the canonical value. Prefer the website if it's current. If sources disagree and you can't tell which is right, ask; don't choose a date or name yourself.

## Step 4: Output
1. The mismatch table.
2. The canonical fact sheet.
3. Boilerplate in three lengths: 15 words, 50 words, 100 words.
4. A fix list: source, what to change, who usually controls it.
5. A note to add the official profile URLs as `sameAs` in Organization schema (see the schema skill).
```

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

Paste-in version

```
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

# Make your brand facts match everywhere

## Step 1: Collect
For each source the user pastes (site about page, footer, LinkedIn, Google Business Profile, directories, app stores, press bios, Wikipedia or Wikidata if any), extract: name (exact), category, one-line description, founded, headquarters or service area, leaders, phone, email, website URL, social links.

## Step 2: Compare
Make a table: fact / each source / match? Flag:
- different names (Inc. vs no Inc., old brand names),
- different categories ("software" vs "agency"),
- old addresses, phone numbers or leaders,
- descriptions that say different things.

## Step 3: Pick the canonical version
For each fact, propose the canonical value. Prefer the website if it's current. If sources disagree and you can't tell which is right, ask; don't choose a date or name yourself.

## Step 4: Output
1. The mismatch table.
2. The canonical fact sheet.
3. Boilerplate in three lengths: 15 words, 50 words, 100 words.
4. A fix list: source, what to change, who usually controls it.
5. A note to add the official profile URLs as `sameAs` in Organization schema (see the schema skill).
```

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named brand-facts-consistency; Claude packages it for you to add. Or make a folder named brand-facts-consistency, save the text inside it as SKILL.md, zip the folder and upload it under Plugins (Add, then Upload plugin), or under Customize > Skills if your sidebar still shows that. Custom skills need code execution turned on, which is in Settings > Capabilities on a personal plan and in Organization settings on Team and Enterprise. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder ~/.claude/skills/brand-facts-consistency/ (for you) or .claude/skills/brand-facts-consistency/ (for one project) and save the text as SKILL.md inside it. Claude picks it when the task fits, or type /brand-facts-consistency to call it.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests; skills in the API need the code execution tool. They don't carry over to or from your Claude account. Claude Code can now copy skills from your claude.ai account (version 2.1.273 or later), but Anthropic's developer docs still say to add a skill to each place you use it, so that's the safer plan.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

Prompt to send

```
Check our brand facts across these sources.

WEBSITE ABOUT: "Harbor & Pine is a design studio in Portland, Oregon, founded in 2019. We design websites and brand identities for outdoor brands."
LINKEDIN: "Harbor and Pine Creative LLC. Marketing agency. Founded 2018. Portland, OR."
GOOGLE BUSINESS PROFILE: "Harbor & Pine. Graphic designer. 412 SE Oak St, Portland. (503) 555-0142."
DIRECTORY LISTING: "Harbor Pine Studio. Web design. Seattle, WA. (503) 555-0199."
```

## What you should see

Tested by **lowob** on December 20, 2026.

This is the result for the made-up design studio in the sample. Yours will be longer or shorter depending on how many sources you paste, but the mismatch table, fact sheet, three descriptions and fix list should all be there.

The skill did well to stop and ask about the founding year and the phone number. The line to question is the legal name. It took "Harbor and Pine Creative LLC" from LinkedIn, which is the only source that uses it and has two other facts in dispute. Check a legal name against your registration papers before it goes on the sheet.

### Before: the sample input

Sample input

```
Website: Harbor & Pine, design studio, Portland OR, founded 2019, websites and brand identities for outdoor brands.
LinkedIn: Harbor and Pine Creative LLC, marketing agency, founded 2018, Portland OR.
Google Business Profile: Harbor & Pine, graphic designer, 412 SE Oak St Portland, (503) 555-0142.
Directory: Harbor Pine Studio, web design, Seattle WA, (503) 555-0199.
```

### After: the skill’s output

Skill output

```
Mismatch table
| Fact | Website | LinkedIn | Google | Directory | Match? |
|---|---|---|---|---|---|
| Name | Harbor & Pine | Harbor and Pine Creative LLC | Harbor & Pine | Harbor Pine Studio | No |
| Category | design studio | marketing agency | graphic designer | web design | No |
| Founded | 2019 | 2018 | n/a | n/a | No |
| Location | Portland, Oregon | Portland, OR | Portland (412 SE Oak St) | Seattle, WA | No (directory) |
| Phone | n/a | n/a | (503) 555-0142 | (503) 555-0199 | No |
| Focus | outdoor brands | n/a | n/a | n/a | only on website |

Canonical fact sheet (proposed)
- Name: Harbor & Pine (legal name Harbor and Pine Creative LLC, used only where a legal name is asked for)
- Category: design studio (websites and brand identity)
- Founded: needs your answer: 2018 or 2019?
- Location: 412 SE Oak St, Portland, Oregon
- Phone: needs your answer: 0142 or 0199? Google shows 0142.
- One line: Harbor & Pine is a Portland design studio that builds websites and brand identities for outdoor brands.

Boilerplate
- 15 words: Harbor & Pine is a Portland design studio making websites and brand identities for outdoor brands.
- 50 words: Harbor & Pine is a design studio in Portland, Oregon. The team designs websites and brand identities for outdoor brands, from first logo to full site launch. [founded year once confirmed]
- 100 words: hold until the founding year and phone are confirmed, then expand the 50-word version with services and how to get in touch.

Fix list
- LinkedIn (you control): change category to design studio; fix founded year once confirmed; display name "Harbor & Pine".
- Google Business Profile (you control): category could add "Website designer" if the platform offers it; confirm phone.
- Directory (often listing owner or directory support): fix name, city (Seattle to Portland) and phone.
- Website: add the full address and phone to the footer.
Then add the LinkedIn, Google and directory URLs as sameAs in Organization schema.
```

**What changed and why:** The 50-word description stops short of 30 words because the sources don't say enough to fill it. The skill also leaves the founding year open and asks you, where a guess would mean picking 2018 or 2019.

## Make it yours

- Add the sources that matter in your field, like app stores, marketplaces, review sites and industry directories.
- Keep the final fact sheet in one place and point every team and agent at it.
- Run it again after a move, a rebrand or a change of leadership.

## When it goes wrong

| What you see | What to do |
| --- | --- |
| It picks a founding year on its own. | Step 3 tells it to ask. Give it the answer and it'll finish the sheet. |
| It treats '&' and 'and' as a serious conflict. | Tell it which versions of the name are fine, so it only flags the real conflicts. |
| You can't change a directory yourself. | The fix list says who controls each source. Use that directory's own update process. |

## Tools this skill uses

- **Claude**: [groundcontrol review](https://lowob.com/synapse/tools/claude/); [vendor site](https://claude.ai)
- **ChatGPT**: [groundcontrol review](https://lowob.com/cortex/tools/chatgpt/); [vendor site](https://chatgpt.com)
- **Google Search Console**: [groundcontrol review](https://lowob.com/synapse/tools/google-search-console/); [vendor site](https://search.google.com/search-console)
- **Bing Webmaster Tools**: [groundcontrol review](https://lowob.com/synapse/tools/bing-webmaster-tools/); [vendor site](https://www.bing.com/webmasters)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It reads and drafts only. It never sends, posts, pays or deletes anything.

## Related skills

- [Check which AI crawlers can read your site](https://lowob.com/research/ground-control/skills/ai-crawler-access-check/): Reads your robots.txt and tells you, crawler by crawler, which AI search and training bots can reach your site, then helps you write the rules you actually want.
- [Track AI answer citations](https://lowob.com/research/ground-control/skills/track-ai-answer-citations/): Builds a fixed set of buyer questions, then logs whether AI assistants mention and cite you in their answers, so you can track it month to month.
- [Make a page quotable for AI answers](https://lowob.com/research/ground-control/skills/answer-first-rewrite/): Rewrites a section so it opens with a direct, self-contained answer that search engines and AI assistants can quote, followed by the detail.

## Record

| id | lowob/brand-facts-consistency |
| --- | --- |
| job | ai-search-visibility |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit “groundcontrol by **lowob**” with a link to this page. Every page here has a Markdown twin: [this page as Markdown](https://lowob.com/research/ground-control/skills/brand-facts-consistency/index.md).

## Want a team’s skills built, connected and kept up to date?

**lowob** SYNAPSE builds the skills, the connectors, the approval steps and the agents that use them.

[Book **lowob** SYNAPSE](https://lowob.com/contact/?source=groundcontrol-skills)
