# Triage a slow page

Source: https://lowob.com/research/ground-control/skills/page-speed-triage/
Publisher: lowob (https://lowob.com/)
Updated: 2026-12-23

> Summary: Turns a PageSpeed Insights or Lighthouse report into a short, plain-English fix list: what matters, who fixes it, and what to do first.

**What it does:** Turns a PageSpeed Insights or Lighthouse report into a short, plain-English fix list: what matters, who fixes it, and what to do first.

groundcontrol by **lowob** BETA · Skills library · Site and web dev · **lowob** original · Version 1.0 · Checked December 20, 2026

**Works in:** Claude apps (web, desktop), Claude Code, Claude API (Agent Skills), ChatGPT (Project or custom GPT instructions), Other agent builders (any tool that takes a system prompt).

**A person approves:** Nothing to sign off, because the skill only reads and drafts.

## Want this? Copy this skill

**Which block do I copy?** Using Claude apps, Claude Code or the Claude API? Copy the SKILL.md block. Using ChatGPT or another chatbot? Use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a SKILL.md file with a name, a description and the instructions.

SKILL.md

```
---
name: page-speed-triage
description: "Reads a PageSpeed Insights or Lighthouse report (Core Web Vitals LCP, INP, CLS plus opportunities and diagnostics) and produces a prioritized fix list in plain English, with the likely owner (content editor, designer, developer, hosting or CMS setting) and the expected effect. Use when a site feels slow, Core Web Vitals fail in Search Console, or a speed report is hard to read."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/page-speed-triage/
---
# Triage a slow page

## Step 1: Read the vitals
Report each Core Web Vital against Google's "good" thresholds:
- **LCP** (largest content shows up): good at 2.5 s or less.
- **INP** (page responds to taps and clicks): good at 200 ms or less.
- **CLS** (layout doesn't jump): good at 0.1 or less.
Say whether the numbers are field data (real users) or lab data (one test). Field data is what search uses; lab data helps diagnose.

## Step 2: Map opportunities to causes
Group the report's suggestions under the vital they affect. Typical causes:
- LCP: large hero image, slow server response, render-blocking CSS or scripts, web fonts.
- INP: heavy JavaScript, third-party scripts (chat, tag managers, trackers), long tasks.
- CLS: images or embeds without size set, late-loading banners, font swaps.

## Step 3: Prioritize
Order fixes by: fails a vital first, then estimated savings in the report, then effort. For each fix: what to do in plain words, who usually does it, effort (small, medium, large).

## Output
1. Vitals table with pass/fail.
2. Top five fixes, ordered.
3. "Don't bother yet": items with tiny savings.
Don't promise ranking changes. Speed is one signal among many.
```

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

Paste-in version

```
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

# Triage a slow page

## Step 1: Read the vitals
Report each Core Web Vital against Google's "good" thresholds:
- **LCP** (largest content shows up): good at 2.5 s or less.
- **INP** (page responds to taps and clicks): good at 200 ms or less.
- **CLS** (layout doesn't jump): good at 0.1 or less.
Say whether the numbers are field data (real users) or lab data (one test). Field data is what search uses; lab data helps diagnose.

## Step 2: Map opportunities to causes
Group the report's suggestions under the vital they affect. Typical causes:
- LCP: large hero image, slow server response, render-blocking CSS or scripts, web fonts.
- INP: heavy JavaScript, third-party scripts (chat, tag managers, trackers), long tasks.
- CLS: images or embeds without size set, late-loading banners, font swaps.

## Step 3: Prioritize
Order fixes by: fails a vital first, then estimated savings in the report, then effort. For each fix: what to do in plain words, who usually does it, effort (small, medium, large).

## Output
1. Vitals table with pass/fail.
2. Top five fixes, ordered.
3. "Don't bother yet": items with tiny savings.
Don't promise ranking changes. Speed is one signal among many.
```

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named page-speed-triage; Claude packages it for you to add. Or make a folder named page-speed-triage, save the text inside it as SKILL.md, zip the folder and upload it under Plugins (Add, then Upload). Custom skills need code execution turned on in Settings > Capabilities. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder ~/.claude/skills/page-speed-triage/ (for you) or .claude/skills/page-speed-triage/ (for one project) and save the text as SKILL.md inside it. Claude picks it when the task fits, or type /page-speed-triage to call it.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests. Skills in the API need the code execution tool, and they don't carry over to or from your Claude account. Claude Code can now copy skills from your claude.ai account (version 2.1.273 or later), but Anthropic's developer docs still say to add a skill to each place you use it, so that's the safer plan.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

Prompt to send

```
Triage this PageSpeed Insights mobile report for our homepage.

Field data: LCP 4.1 s, INP 180 ms, CLS 0.24
Opportunities: Properly size images (est. savings 1.8 s); Eliminate render-blocking resources (0.6 s); Reduce unused JavaScript (0.4 s); Serve images in next-gen formats (1.2 s)
Diagnostics: Image elements do not have explicit width and height; Avoid large layout shifts (cookie banner); Third-party code blocked the main thread for 320 ms (chat widget)
```

## What you should see

Tested by **lowob** on December 20, 2026.

The output below is what came back when the skill was followed strictly on this sample. LCP and CLS should still fail, INP should pass, and the image fixes should sit near the top of the list.

### Before: the sample input

Sample input

```
Field data: LCP 4.1 s, INP 180 ms, CLS 0.24
Opportunities: Properly size images (1.8 s); Eliminate render-blocking resources (0.6 s); Reduce unused JavaScript (0.4 s); Next-gen image formats (1.2 s)
Diagnostics: images without width/height; layout shift from cookie banner; chat widget blocked main thread 320 ms
```

### After: the skill’s output

Skill output

```
Vitals (field data, real users)
| Vital | Value | Good at | Result |
|---|---|---|---|
| LCP | 4.1 s | 2.5 s or less | Fail |
| INP | 180 ms | 200 ms or less | Pass |
| CLS | 0.24 | 0.1 or less | Fail |

Top five fixes
1. Resize and compress the homepage images, especially the hero (LCP; report estimates 1.8 s). Who: content editor or designer. Effort: small.
2. Serve images as WebP or AVIF (LCP; 1.2 s, overlaps with fix 1). Who: CMS setting or developer. Effort: small to medium.
3. Set width and height on images (CLS). Who: developer or theme setting. Effort: small.
4. Stop the cookie banner pushing content down: show it as an overlay or reserve its space (CLS). Who: developer or the consent tool's settings. Effort: small.
5. Cut render-blocking CSS and scripts in the page head (LCP; 0.6 s). Who: developer. Effort: medium.

Don't bother yet
- Unused JavaScript (0.4 s): worth doing after the above.
- Chat widget (320 ms main thread): INP passes today; load the widget after the page settles if INP starts slipping.

Savings estimates overlap, so they don't add up. Re-test after fixes 1 to 4; field data takes about four weeks to update.
```

## Make it yours

- Add your platform ('We're on Shopify') so owners and fixes match what you can actually change.
- Run it on your top five templates (home, category, product, article, landing), not just the homepage.
- Pair it with [Build a site change pack from live, with undo copies](https://lowob.com/research/ground-control/skills/site-change-pack-with-undo/) to make the fixes safely.

## When it goes wrong

| What you see | What to do |
| --- | --- |
| It adds up the savings into a promise. | Ignore any total, because the savings estimates in a report overlap. |
| Lab and field numbers disagree. | Fix toward the field data, since that comes from real users and it's what search uses. Lab data is a single test. |
| Fixes assume developer access you don't have. | Tell it your platform and access level. |

## Why doesn't your report look like the sample?

Newer PageSpeed Insights reports use different names for some of the same problems. [Lighthouse 13](https://developer.chrome.com/blog/lighthouse-13-0), announced in October 2025, moved image sizing and image formats into one image delivery insight, and render-blocking files, layout shifts and third-party code got new insights as well. Paste whatever your report says. The skill sorts by which vital a problem affects and not by the audit's name, so the older sample still shows you what to expect.

## How soon will you see a difference?

Expect field data to take about four weeks to catch up, so run a fresh lab test after each fix to see if it worked, then wait for the field numbers before you call it done. In the sample, the images and the cookie banner come first because LCP and CLS are the two vitals that fail. INP already passes at 180 ms, which is why the chat widget can wait. If all three of your vitals pass in the field data, you can leave this alone and spend the time on the page itself.

## Tools this skill uses

- **PageSpeed Insights**: [listed in the groundcontrol tool directory](https://lowob.com/research/ground-control/tools/?q=PageSpeed%20Insights); [vendor site](https://pagespeed.web.dev)
- **Google Search Console**: [groundcontrol review](https://lowob.com/synapse/tools/google-search-console/); [vendor site](https://search.google.com/search-console)
- **Cloudflare**: [groundcontrol review](https://lowob.com/synapse/tools/cloudflare/); [vendor site](https://cloudflare.com)
- **Claude**: [groundcontrol review](https://lowob.com/synapse/tools/claude/); [vendor site](https://claude.ai)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It reads and drafts only. It never sends, posts, pays or deletes anything.

## Related skills

- [Build a site change pack from live, with undo copies](https://lowob.com/research/ground-control/skills/site-change-pack-with-undo/): Before changing any page, saves an exact copy of what's live, makes the edits on separate copies, and hands a person one tidy pack: the new files, the undo files and a plain change list to approve.
- [Map broken URLs to redirects](https://lowob.com/research/ground-control/skills/redirect-map-for-broken-urls/): Matches old or broken URLs to the best current page, writes a redirect map in the format your host uses, and lists the URLs that should stay gone.
- [Run an accessibility quick check](https://lowob.com/research/ground-control/skills/accessibility-quick-check/): Checks a page's HTML for the most common accessibility problems (missing alt text, skipped headings, vague links, unlabeled form fields, low contrast) and gives the fixed code.

## Record

| id | lowob/page-speed-triage |
| --- | --- |
| job | site-and-web-dev |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit “groundcontrol by **lowob**” with a link to this page. Every page here has a Markdown twin: [this page as Markdown](https://lowob.com/research/ground-control/skills/page-speed-triage/index.md).

## Want a team’s skills built, connected and kept up to date?

**lowob** SYNAPSE builds the skills, the connectors, the approval steps and the agents that use them.

[Book **lowob** SYNAPSE](https://lowob.com/contact/?source=groundcontrol-skills)
