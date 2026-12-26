# Watch competitors' pricing pages

Source: https://lowob.com/research/ground-control/skills/watch-competitor-pricing/
Publisher: lowob (https://lowob.com/)
Updated: 2026-12-23

> Summary: A free skill that compares dated snapshots of a competitor's pricing page and reports changes to plans, prices, limits and wording.

**What it does:** Keeps a dated snapshot of each competitor's pricing page and, on every run, reports exactly what changed: plans, prices, limits, wording and what it might mean.

groundcontrol by **lowob** BETA · Skills library · Research · **lowob** original · Version 1.0 · Checked December 20, 2026

**Works in:** Claude apps (web, desktop), Claude Code, Claude API (Agent Skills), ChatGPT (Project or custom GPT instructions), Other agent builders (any tool that takes a system prompt).

**A person approves:** None: the skill only reads and drafts.

The comparison needs two captures, so your first run only sets the starting point and the change report comes with the second one. If you want a picture of the whole field and not a few rivals over time, use [Build a market map](https://lowob.com/research/ground-control/skills/build-a-market-map/).

## Want this? Copy this skill

**Which block do I copy?** Using Claude apps, Claude Code or the Claude API? Copy the SKILL.md block. Using ChatGPT or another chatbot? Use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a SKILL.md file with a name, a description and the instructions.

SKILL.md

```
---
name: watch-competitor-pricing
description: "Monitors competitor pricing pages over time: captures a dated text snapshot of plans, prices, billing terms, limits and feature lists, compares each new capture with the last one, and writes a change report (added, removed, changed, wording shifts) with a short read on what it may signal. Reads public pages only. Use for competitive intelligence, pricing strategy and sales battlecards."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/watch-competitor-pricing/
---
# Watch competitors' pricing pages

## Setup (once)
Keep a list: competitor, pricing page URL, date added. Store each capture as dated text (for example `pricing-snapshots/competitor/2026-12-20.md`), or in a sheet if you're working in chat.

## Each run
1. **Capture:** fetch the public pricing page (or the user pastes it). Record the date and URL. Extract into a fixed structure: plan names; price per plan (monthly and annual, currency, per seat or flat); free trial or free plan; usage limits; key features per plan; add-ons; fine print (minimum seats, contract length).
2. **Compare** with the last capture, field by field:
   - **Added / removed** plans, features or add-ons.
   - **Changed** prices, limits or terms (show old to new).
   - **Wording shifts** in headlines or plan descriptions (quote both).
3. **Read:** two or three sentences on what it may signal (moving upmarket, pushing annual, bundling AI features). Label it as interpretation.
4. **Report:** change table, the read, and "no change" lines for competitors that stayed the same.

## Rules
- Public pages only. Don't log in, bypass paywalls or scrape against a site's terms.
- If a page uses a calculator or region-based pricing, note the settings you captured (region, currency, seat count).
- Never guess a price you can't see.
```

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

Paste-in version

```
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

# Watch competitors' pricing pages

## Setup (once)
Keep a list: competitor, pricing page URL, date added. Store each capture as dated text (for example `pricing-snapshots/competitor/2026-12-20.md`), or in a sheet if you're working in chat.

## Each run
1. **Capture:** fetch the public pricing page (or the user pastes it). Record the date and URL. Extract into a fixed structure: plan names; price per plan (monthly and annual, currency, per seat or flat); free trial or free plan; usage limits; key features per plan; add-ons; fine print (minimum seats, contract length).
2. **Compare** with the last capture, field by field:
   - **Added / removed** plans, features or add-ons.
   - **Changed** prices, limits or terms (show old to new).
   - **Wording shifts** in headlines or plan descriptions (quote both).
3. **Read:** two or three sentences on what it may signal (moving upmarket, pushing annual, bundling AI features). Label it as interpretation.
4. **Report:** change table, the read, and "no change" lines for competitors that stayed the same.

## Rules
- Public pages only. Don't log in, bypass paywalls or scrape against a site's terms.
- If a page uses a calculator or region-based pricing, note the settings you captured (region, currency, seat count).
- Never guess a price you can't see.
```

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named watch-competitor-pricing; Claude packages it for you to add. Or make a folder named watch-competitor-pricing, save the text inside it as SKILL.md, zip the folder and upload it under Plugins (Add, then Upload). Custom skills need code execution turned on in Settings > Capabilities. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder ~/.claude/skills/watch-competitor-pricing/ (for you) or .claude/skills/watch-competitor-pricing/ (for one project) and save the text as SKILL.md inside it. Claude picks it when the task fits, or type /watch-competitor-pricing to call it.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests. Skills in the API need the code execution tool, and they don't carry over to or from your Claude account. Claude Code can now copy skills from your claude.ai account (version 2.1.273 or later), but Anthropic's developer docs still say to add a skill to each place you use it, so that's the safer plan.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

Prompt to send

```
Compare these two captures of a competitor's pricing page and write the change report.

CAPTURE 1 (Nov 20, 2026, https://example-rival.com/pricing)
Starter: $19/mo, 3 users, 1,000 contacts
Pro: $49/mo, 10 users, 10,000 contacts, automations
Business: $99/mo, unlimited users, 50,000 contacts, automations, API
Free trial: 14 days

CAPTURE 2 (Dec 20, 2026, same URL)
Starter: $24/mo, 3 users, 1,000 contacts
Pro: $49/mo, 10 users, 10,000 contacts, automations, AI assistant
Business: $99/mo billed annually ($119 monthly), unlimited users, 50,000 contacts, automations, AI assistant, API
Free trial: 14 days
Headline changed from "Simple pricing for growing teams" to "Pricing for teams that run on AI"
```

## What you should see

Tested by **lowob** on December 20, 2026.

This is what came back when **lowob** followed the skill strictly on two sample captures taken a month apart. The wording will vary, but a run should give you the old and new values side by side, the things that didn't change, and a short read that's labeled as interpretation.

### Before: the sample input

Sample input

```
Nov 20: Starter $19, 3 users, 1,000 contacts / Pro $49, 10 users, 10,000, automations / Business $99, unlimited, 50,000, automations, API / 14-day trial / "Simple pricing for growing teams"
Dec 20: Starter $24 / Pro $49 + AI assistant / Business $99 annual or $119 monthly + AI assistant / 14-day trial / "Pricing for teams that run on AI"
```

### After: the skill’s output

Skill output

```
Change report: example-rival.com/pricing, Nov 20 to Dec 20, 2026

| Item | Type | Nov 20 | Dec 20 |
|---|---|---|---|
| Starter price | changed | $19/mo | $24/mo (+$5, +26%) |
| Pro features | added | automations | automations, AI assistant |
| Business price | changed (terms) | $99/mo | $99/mo billed annually; $119 billed monthly |
| Business features | added | automations, API | automations, AI assistant, API |
| Page headline | wording | "Simple pricing for growing teams" | "Pricing for teams that run on AI" |
| Free trial | no change | 14 days | 14 days |
| Users and contact limits | no change | | |

The read (interpretation)
They raised the entry price and added an AI assistant to the top two plans without raising those plans' prices. With the new $119 monthly option, Business at $99 now needs an annual commitment. Together with the headline, it looks like a push to sell AI as the reason to upgrade and to lock in annual revenue. Starter buyers comparing on price now see $24.

Snapshot saved: 2026-12-20. Captured settings: default region and currency (USD), no seat calculator.
```

## Make it yours

- Run it once a month with a scheduled task in Claude, or with a scheduled agent in n8n or Zapier that fetches the pages and hands the text to the skill.
- Ask for a "battlecard line" at the end, which is one sentence your sales team can use when that competitor comes up.
- Track your own pricing page too, so you can see both sets of changes side by side.
- Page-change monitors such as Visualping can tell you when to run it.

## When it goes wrong

| What you see | What to do |
| --- | --- |
| It invents a price from a hidden calculator. | Have it leave the price out, because the rules say never to guess. Note the settings you can see, or run the calculator yourself and paste in the result. |
| False 'changes' from page layout or currency. | Keep the same fields in the same order every time, and record the region and currency with each capture. |
| Site blocks automated fetches. | Paste the page text in yourself, and don't try to get around the block. |

## Where do the snapshots get saved?

In Claude Code, or any agent that can write files, each capture can be saved as a dated text file. In an ordinary chat, save it yourself. The sample ends with "Snapshot saved", but a new chat may not have it, so copy the capture into a sheet or a document and paste it back in next time.

## Is it OK to check a competitor's pricing page automatically?

That depends on the site's terms, so read them before you automate anything. The skill sticks to public pages, with no logins and no getting around paywalls, and if the terms rule out automated checks you can still paste the text in by hand. **lowob**'s [longer guide to pricing watches](https://lowob.com/research/agents/competitor-pricing-watch/) goes through terms and robots.txt. This is general information and not legal advice.

## Tools this skill uses

- **Firecrawl**: [groundcontrol review](https://lowob.com/synapse/tools/firecrawl/); [vendor site](https://firecrawl.dev)
- **Visualping**: [listed in the groundcontrol tool directory](https://lowob.com/research/ground-control/tools/?q=Visualping); [vendor site](https://visualping.io)
- **n8n**: [groundcontrol review](https://lowob.com/synapse/tools/n8n/); [vendor site](https://n8n.io)
- **Zapier**: [groundcontrol review](https://lowob.com/synapse/tools/zapier/); [vendor site](https://zapier.com)
- **Claude**: [groundcontrol review](https://lowob.com/synapse/tools/claude/); [vendor site](https://claude.ai)
- **Google Sheets**: [listed in the groundcontrol tool directory](https://lowob.com/research/ground-control/tools/?q=Google%20Sheets); [vendor site](https://sheets.google.com)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It reads and drafts only. It never sends, posts, pays or deletes anything.

## Related skills

- [Write a research brief with citations](https://lowob.com/research/ground-control/skills/research-brief-with-citations/): Answers a research question in a short brief where every claim carries a citation, the evidence is graded, and what isn't known is said out loud.
- [Synthesize customer interviews](https://lowob.com/research/ground-control/skills/customer-interview-synthesis/): Reads a set of customer interview notes and pulls out the themes, with how many people said each and their exact words, plus what surprised you.
- [Build a market map](https://lowob.com/research/ground-control/skills/build-a-market-map/): Sorts a list of companies or tools into a clear market map by segment and approach, and points out where the market is crowded and where it's thin.

## Record

| id | lowob/watch-competitor-pricing |
| --- | --- |
| job | research |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit “groundcontrol by **lowob**” with a link to this page. Every page here has a Markdown twin: [this page as Markdown](https://lowob.com/research/ground-control/skills/watch-competitor-pricing/index.md).

## Want a team’s skills built, connected and kept up to date?

**lowob** SYNAPSE builds the skills, the connectors, the approval steps and the agents that use them.

[Book **lowob** SYNAPSE](https://lowob.com/contact/?source=groundcontrol-skills)
