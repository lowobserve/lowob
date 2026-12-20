# Make your brand facts match everywhere

groundcontrol by **lowob** BETA · Skills library · AI search visibility · **lowob** original · Version 1.0 · Checked December 20, 2026

**What it does:** Compares how your business is described on your site, profiles and directory listings, finds the mismatches that confuse search engines and AI assistants, and writes one canonical fact sheet.

**Works in:** Claude apps (web, desktop); Claude Code; Claude API (Agent Skills); ChatGPT (Project or custom GPT instructions); Other agent builders (any tool that takes a system prompt).

**A person approves:** None: the skill only reads and drafts.

## Want this? Copy this skill

Which block do I copy? Using Claude apps, Claude Code or the Claude API: copy the SKILL.md block. Using ChatGPT or another chatbot: use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a `SKILL.md` file with a name, a description and the instructions.

```markdown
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

```text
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

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named `brand-facts-consistency`; Claude packages it for you to add. Or make a folder named `brand-facts-consistency`, save the text inside it as `SKILL.md`, zip the folder and upload it under Plugins (Add, then Upload). Custom skills need code execution turned on in Settings > Capabilities. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder `~/.claude/skills/brand-facts-consistency/` (for you) or `.claude/skills/brand-facts-consistency/` (for one project) and save the text as `SKILL.md` inside it. Claude picks it when the task fits, or type `/brand-facts-consistency` to call it.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests; skills in the API need the code execution tool. Skills don't sync between Claude surfaces, so add it to each one you use.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

```text
Check our brand facts across these sources.

WEBSITE ABOUT: "Harbor & Pine is a design studio in Portland, Oregon, founded in 2019. We design websites and brand identities for outdoor brands."
LINKEDIN: "Harbor and Pine Creative LLC. Marketing agency. Founded 2018. Portland, OR."
GOOGLE BUSINESS PROFILE: "Harbor & Pine. Graphic designer. 412 SE Oak St, Portland. (503) 555-0142."
DIRECTORY LISTING: "Harbor Pine Studio. Web design. Seattle, WA. (503) 555-0199."
```

## What you should see

*Tested by **lowob** on December 20, 2026. The output below is what came back when the skill was followed strictly on this sample. Your wording will differ; the shape should not.*

**Before (the sample input)**

```text
Website: Harbor & Pine, design studio, Portland OR, founded 2019, websites and brand identities for outdoor brands.
LinkedIn: Harbor and Pine Creative LLC, marketing agency, founded 2018, Portland OR.
Google Business Profile: Harbor & Pine, graphic designer, 412 SE Oak St Portland, (503) 555-0142.
Directory: Harbor Pine Studio, web design, Seattle WA, (503) 555-0199.
```

**After (the skill's output)**

```text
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

**What changed and why:** The 50-word version doesn't reach 50 words because the missing founding year would have filled it; the skill asks rather than picking 2018 or 2019.

## Make it yours

- Add the sources that matter in your field (app stores, marketplaces, review sites, industry directories).
- Store the canonical sheet in one place and point every team and agent at it.
- Re-run after any move, rebrand or leadership change.

## When it goes wrong

| What you see | What to do |
|---|---|
| It picks a founding year on its own. | Step 3 says ask. Give it the answer and it will finish the sheet. |
| It treats '&' vs 'and' as a crisis. | Tell it which variants are acceptable; it will flag only real conflicts. |
| Directory data can't be changed by you. | The fix list says who controls each source; use the directory's own update process. |

## Tools this skill uses

- **Claude**: [groundcontrol entry](https://lowob.com/synapse/tools/claude/)
- **ChatGPT**: [groundcontrol entry](https://lowob.com/cortex/tools/chatgpt/)
- **Google Search Console**: [groundcontrol entry](https://lowob.com/synapse/tools/google-search-console/)
- **Bing Webmaster Tools**: [groundcontrol entry](https://lowob.com/synapse/tools/bing-webmaster-tools/)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It reads and drafts only. It never sends, posts, pays or deletes anything.

## Related skills

- [Check which AI crawlers can read your site](/research/ground-control/skills/ai-crawler-access-check/): Reads your robots.txt and tells you, crawler by crawler, which AI search and training bots can reach your site, then helps you write the rules you actually want.
- [Track AI answer citations](/research/ground-control/skills/track-ai-answer-citations/): Builds a fixed set of buyer questions, then logs whether AI assistants mention and cite you in their answers, so you can track it month to month.
- [Make a page quotable for AI answers](/research/ground-control/skills/answer-first-rewrite/): Rewrites a section so it opens with a direct, self-contained answer that search engines and AI assistants can quote, followed by the detail.

## Record

| Field | Value |
|---|---|
| id | lowob/brand-facts-consistency |
| job | ai-search-visibility |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit "groundcontrol by **lowob**" with a link to this page.

Want a team's skills built, connected and kept up to date? **Book **lowob** SYNAPSE.**
