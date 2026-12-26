# Map broken URLs to redirects

Source: https://lowob.com/research/ground-control/skills/redirect-map-for-broken-urls/
Publisher: lowob (https://lowob.com/)
Updated: 2026-12-23

> Summary: Matches old or broken URLs to the best current page, writes a redirect map in the format your host uses, and lists the URLs that should stay gone.

**What it does:** Matches old or broken URLs to the best current page, writes a redirect map in the format your host uses, and lists the URLs that should stay gone.

groundcontrol by **lowob** BETA · Skills library · Site and web dev · **lowob** original · Version 1.0 · Checked December 20, 2026

**Works in:** Claude apps (web, desktop), Claude Code, Claude API (Agent Skills), ChatGPT (Project or custom GPT instructions), Other agent builders (any tool that takes a system prompt).

**A person approves:** The map, before any redirect is added to the live site.

## Want this? Copy this skill

**Which block do I copy?** Using Claude apps, Claude Code or the Claude API? Copy the SKILL.md block. Using ChatGPT or another chatbot? Use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a SKILL.md file with a name, a description and the instructions.

SKILL.md

```
---
name: redirect-map-for-broken-urls
description: "Builds a 301 redirect map from a list of 404 or old URLs (from Search Console, a crawler or a site migration) and the current page list: best match for each, reason, confidence, and URLs to leave as 404 or 410. Outputs in CSV and common host formats. A person approves before redirects go live. Use for site migrations, URL changes, fixing 404s and cleaning up after a redesign."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/redirect-map-for-broken-urls/
---
# Map broken URLs to redirects

## Step 1: Inputs
- Broken or old URLs (with clicks or links if available: these matter most).
- Current live pages (a sitemap or page list).
- The host or platform, if known (Cloudflare, Netlify-style `_redirects`, Apache `.htaccess`, Nginx, a CMS redirect screen).

## Step 2: Match
For each old URL, choose the single best current page:
- Same content moved: redirect to the new location (high confidence).
- Similar topic: redirect to the closest page (medium).
- No real equivalent: don't redirect to the homepage by default. Leave it as 404, or 410 if it was removed on purpose (low value). Search engines treat mass homepage redirects like 404s anyway.
- Avoid chains: point straight at the final URL, never at another redirect.
- Keep query strings out unless they change the content.

## Step 3: Output
1. Table: old URL / new URL or 404/410 / reason / confidence.
2. The same map in the host's format (CSV if unknown).
3. Questions for anything low confidence.
4. "Approve before applying. After applying, test five redirects and check Search Console in a week."
```

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

Paste-in version

```
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

# Map broken URLs to redirects

## Step 1: Inputs
- Broken or old URLs (with clicks or links if available: these matter most).
- Current live pages (a sitemap or page list).
- The host or platform, if known (Cloudflare, Netlify-style `_redirects`, Apache `.htaccess`, Nginx, a CMS redirect screen).

## Step 2: Match
For each old URL, choose the single best current page:
- Same content moved: redirect to the new location (high confidence).
- Similar topic: redirect to the closest page (medium).
- No real equivalent: don't redirect to the homepage by default. Leave it as 404, or 410 if it was removed on purpose (low value). Search engines treat mass homepage redirects like 404s anyway.
- Avoid chains: point straight at the final URL, never at another redirect.
- Keep query strings out unless they change the content.

## Step 3: Output
1. Table: old URL / new URL or 404/410 / reason / confidence.
2. The same map in the host's format (CSV if unknown).
3. Questions for anything low confidence.
4. "Approve before applying. After applying, test five redirects and check Search Console in a week."
```

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named redirect-map-for-broken-urls; Claude packages it for you to add. Or make a folder named redirect-map-for-broken-urls, save the text inside it as SKILL.md, zip the folder and upload it under Plugins (Add, then Upload). Custom skills need code execution turned on in Settings > Capabilities. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder ~/.claude/skills/redirect-map-for-broken-urls/ (for you) or .claude/skills/redirect-map-for-broken-urls/ (for one project) and save the text as SKILL.md inside it. Claude picks it when the task fits, or type /redirect-map-for-broken-urls to call it.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests. Skills in the API need the code execution tool, and they don't carry over to or from your Claude account. Claude Code can now copy skills from your claude.ai account (version 2.1.273 or later), but Anthropic's developer docs still say to add a skill to each place you use it, so that's the safer plan.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

Prompt to send

```
Make a redirect map. Host: Netlify-style _redirects file.

Broken URLs (from Search Console):
/services/drain-cleaning.html
/blog/2023/winter-pipes
/team
/old-promo-spring-2022
/services/water-heater-repair.html

Current pages:
/services/drain-cleaning/
/services/water-heaters/
/blog/protect-pipes-in-winter/
/about-us/
/contact/
```

## What you should see

Tested by **lowob** on December 20, 2026.

The output below is what came back when the skill was followed strictly on this sample. Drain cleaning and the winter pipes post should still match with high confidence, and the 2022 promotion should be left as a 410 or 404.

### Before: the sample input

Sample input

```
Broken: /services/drain-cleaning.html, /blog/2023/winter-pipes, /team, /old-promo-spring-2022, /services/water-heater-repair.html
Current: /services/drain-cleaning/, /services/water-heaters/, /blog/protect-pipes-in-winter/, /about-us/, /contact/
```

### After: the skill’s output

Skill output

```
| Old URL | New URL | Reason | Confidence |
|---|---|---|---|
| /services/drain-cleaning.html | /services/drain-cleaning/ | same page, new URL format | high |
| /services/water-heater-repair.html | /services/water-heaters/ | repair is covered by the water heaters page | medium |
| /blog/2023/winter-pipes | /blog/protect-pipes-in-winter/ | same topic, likely the same post | high |
| /team | /about-us/ | team info usually lives on About | medium |
| /old-promo-spring-2022 | 410 | expired promotion, no equivalent | high |

_redirects
/services/drain-cleaning.html      /services/drain-cleaning/       301
/services/water-heater-repair.html /services/water-heaters/        301
/blog/2023/winter-pipes            /blog/protect-pipes-in-winter/  301
/team                              /about-us/                      301
/old-promo-spring-2022             /gone/                          410

Questions
- Does /about-us/ include the team? If not, /team may deserve its own page.
- Does /services/water-heaters/ cover repairs, or only installs?

Note on the 410 line: in Netlify-style files a 410 rule still needs a target; the host serves that page (here a simple /gone/ page saying the offer has ended) with a 410 status instead of redirecting. Check your host's docs for the exact syntax.
Approve before applying. After applying, test five redirects and check Search Console in a week.
```

## Make it yours

- Paste the 'Not found (404)' list from Search Console's Pages report, sorted by links or clicks if you have them.
- Set your host format in the skill once, so you don't have to name it on every run.
- For big migrations, run it in Claude Code so matching uses the full sitemap and the output is a file.

## When it goes wrong

| What you see | What to do |
| --- | --- |
| Everything goes to the homepage. | Step 2 says not to do that by default. Ask for 404/410 where nothing fits. |
| Redirect chains appear after a second migration. | Give it the existing redirect list too and ask it to point every old URL at the final page. |
| Wrong syntax for your host. | Name the host, then check one rule in its docs before applying the rest. |

## Does the 410 line work on every host?

No. The sample is written for a Netlify-style file, and [Cloudflare's _redirects file for Workers](https://developers.cloudflare.com/workers/static-assets/redirects/) only takes 301, 302, 303, 307 and 308 for redirects, so a 410 line won't work there. Leaving the old URL as a plain 404 is fine, and the skill allows either. If your host does take the 410 line, make the /gone/ page first. The sample points at it, but it isn't in the list of current pages.

## Which broken URLs should you fix first?

The ones that still get clicks or have links pointing at them, because those are the ones real people are hitting. Paste those numbers in with the URLs and ask for the map in that order. Then read the medium-confidence rows yourself. In the sample, sending /team to /about-us/ only makes sense if the about page shows the team, which is why the skill asks. A host's limits matter on a big migration as well, and Cloudflare's file stops at 2,000 static and 100 dynamic redirects.

## Tools this skill uses

- **Google Search Console**: [groundcontrol review](https://lowob.com/synapse/tools/google-search-console/); [vendor site](https://search.google.com/search-console)
- **Screaming Frog SEO Spider**: [listed in the groundcontrol tool directory](https://lowob.com/research/ground-control/tools/?q=Screaming%20Frog); [vendor site](https://screamingfrog.co.uk)
- **Cloudflare**: [groundcontrol review](https://lowob.com/synapse/tools/cloudflare/); [vendor site](https://cloudflare.com)
- **Claude**: [groundcontrol review](https://lowob.com/synapse/tools/claude/); [vendor site](https://claude.ai)
- **Claude Code**: [groundcontrol review](https://lowob.com/synapse/tools/claude-code/); [vendor site](https://claude.com/claude-code)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- The redirects are site changes, so a person reviews the map and approves it before any redirect is added to the live site.

## Related skills

- [Build a site change pack from live, with undo copies](https://lowob.com/research/ground-control/skills/site-change-pack-with-undo/): Before changing any page, saves an exact copy of what's live, makes the edits on separate copies, and hands a person one tidy pack: the new files, the undo files and a plain change list to approve.
- [Check your sitemap and canonicals](https://lowob.com/research/ground-control/skills/sitemap-and-canonical-check/): Cross-checks your sitemap against each page's status code and canonical tag, and lists the URLs confusing search engines (redirects, 404s, http, www and trailing-slash mismatches).
- [Triage a slow page](https://lowob.com/research/ground-control/skills/page-speed-triage/): Turns a PageSpeed Insights or Lighthouse report into a short, plain-English fix list: what matters, who fixes it, and what to do first.

## Record

| id | lowob/redirect-map-for-broken-urls |
| --- | --- |
| job | site-and-web-dev |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit “groundcontrol by **lowob**” with a link to this page. Every page here has a Markdown twin: [this page as Markdown](https://lowob.com/research/ground-control/skills/redirect-map-for-broken-urls/index.md).

## Want a team’s skills built, connected and kept up to date?

**lowob** SYNAPSE builds the skills, the connectors, the approval steps and the agents that use them.

[Book **lowob** SYNAPSE](https://lowob.com/contact/?source=groundcontrol-skills)
