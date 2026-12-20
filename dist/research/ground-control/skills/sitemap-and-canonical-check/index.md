# Check your sitemap and canonicals

groundcontrol by **lowob** BETA · Skills library · Site and web dev · **lowob** original · Version 1.0 · Checked December 20, 2026

**What it does:** Cross-checks your sitemap against each page's status code and canonical tag, and lists the URLs confusing search engines (redirects, 404s, http, www and trailing-slash mismatches).

**Works in:** Claude apps (web, desktop); Claude Code; Claude API (Agent Skills); ChatGPT (Project or custom GPT instructions); Other agent builders (any tool that takes a system prompt).

**A person approves:** A person approves sitemap, canonical and redirect changes before they go live.

## Want this? Copy this skill

Which block do I copy? Using Claude apps, Claude Code or the Claude API: copy the SKILL.md block. Using ChatGPT or another chatbot: use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a `SKILL.md` file with a name, a description and the instructions.

```markdown
---
name: sitemap-and-canonical-check
description: "Audits an XML sitemap against crawl data: status codes, canonical tags, noindex, protocol (http vs https), host (www vs non-www) and trailing-slash consistency. Flags sitemap URLs that redirect, 404 or are noindexed, canonicals pointing elsewhere, and duplicates, then lists exact fixes. A person approves changes. Use for indexing problems, 'page not indexed' reports and post-migration checks."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/sitemap-and-canonical-check/
---
# Check your sitemap and canonicals

## Step 1: Inputs
For each URL in the sitemap: status code, canonical URL, robots meta (index or noindex), and whether it appears in internal links. Plus the site's preferred form: https, www or not, trailing slash or not. If the user doesn't know the preferred form, infer it from the majority of canonicals and say so.

## Step 2: Flag
- **In sitemap but not 200:** redirects (3xx) or errors (4xx, 5xx). Sitemaps should list only final, live URLs.
- **Noindexed in sitemap:** remove from sitemap or remove noindex, whichever is intended.
- **Canonical points elsewhere:** the sitemap should list the canonical version.
- **Form mismatches:** http vs https, www vs non-www, slash vs no slash.
- **Duplicates:** two forms of the same page both listed.

## Step 3: Fix list
For each problem: URL, issue, fix (change sitemap entry, fix canonical, add redirect), who usually owns it. Then a clean sitemap URL list.

## Output
Problems table, fix list, clean list. Note: "Resubmit the sitemap in Search Console and Bing Webmaster Tools after a person approves and applies the fixes."
```

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

```text
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

# Check your sitemap and canonicals

## Step 1: Inputs
For each URL in the sitemap: status code, canonical URL, robots meta (index or noindex), and whether it appears in internal links. Plus the site's preferred form: https, www or not, trailing slash or not. If the user doesn't know the preferred form, infer it from the majority of canonicals and say so.

## Step 2: Flag
- **In sitemap but not 200:** redirects (3xx) or errors (4xx, 5xx). Sitemaps should list only final, live URLs.
- **Noindexed in sitemap:** remove from sitemap or remove noindex, whichever is intended.
- **Canonical points elsewhere:** the sitemap should list the canonical version.
- **Form mismatches:** http vs https, www vs non-www, slash vs no slash.
- **Duplicates:** two forms of the same page both listed.

## Step 3: Fix list
For each problem: URL, issue, fix (change sitemap entry, fix canonical, add redirect), who usually owns it. Then a clean sitemap URL list.

## Output
Problems table, fix list, clean list. Note: "Resubmit the sitemap in Search Console and Bing Webmaster Tools after a person approves and applies the fixes."
```

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named `sitemap-and-canonical-check`; Claude packages it for you to add. Or make a folder named `sitemap-and-canonical-check`, save the text inside it as `SKILL.md`, zip the folder and upload it under Plugins (Add, then Upload). Custom skills need code execution turned on in Settings > Capabilities. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder `~/.claude/skills/sitemap-and-canonical-check/` (for you) or `.claude/skills/sitemap-and-canonical-check/` (for one project) and save the text as `SKILL.md` inside it. Claude picks it when the task fits, or type `/sitemap-and-canonical-check` to call it.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests; skills in the API need the code execution tool. Skills don't sync between Claude surfaces, so add it to each one you use.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

```text
Check these sitemap entries. We use https, no www, trailing slashes.

URL | status | canonical | robots
https://example.com/ | 200 | https://example.com/ | index
https://example.com/pricing | 301 -> https://example.com/pricing/ | n/a | n/a
http://example.com/about/ | 301 -> https://example.com/about/ | n/a | n/a
https://example.com/blog/ | 200 | https://example.com/blog/ | index
https://www.example.com/contact/ | 200 | https://example.com/contact/ | index
https://example.com/thank-you/ | 200 | https://example.com/thank-you/ | noindex
https://example.com/old-guide/ | 404 | n/a | n/a
```

## What you should see

*Tested by **lowob** on December 20, 2026. The output below is what came back when the skill was followed strictly on this sample. Your wording will differ; the shape should not.*

**Before (the sample input)**

```text
https://example.com/ 200 canonical self index
https://example.com/pricing 301 to /pricing/
http://example.com/about/ 301 to https
https://example.com/blog/ 200 self index
https://www.example.com/contact/ 200 canonical https://example.com/contact/
https://example.com/thank-you/ 200 noindex
https://example.com/old-guide/ 404
```

**After (the skill's output)**

```text
| URL in sitemap | Issue | Fix |
|---|---|---|
| https://example.com/pricing | Redirects (no trailing slash) | List https://example.com/pricing/ instead |
| http://example.com/about/ | Redirects (http) | List https://example.com/about/ instead |
| https://www.example.com/contact/ | www form; canonical points to non-www | List https://example.com/contact/ instead; check www redirects to non-www |
| https://example.com/thank-you/ | Noindexed page in sitemap | Remove from sitemap (thank-you pages usually stay noindexed) |
| https://example.com/old-guide/ | 404 | Remove from sitemap; redirect if a replacement exists (see the redirect map skill) |
| https://example.com/ | OK | none |
| https://example.com/blog/ | OK | none |

Clean sitemap list
https://example.com/
https://example.com/pricing/
https://example.com/about/
https://example.com/blog/
https://example.com/contact/

Also check: www.example.com/contact/ returns 200 instead of redirecting. If www pages load without redirecting to non-www, set a site-wide redirect at the host (a person approves it).

Resubmit the sitemap in Search Console and Bing Webmaster Tools after a person approves and applies the fixes.
```

## Make it yours

- Use a crawler's sitemap report (Screaming Frog crawls a sitemap in list mode) and paste the columns above.
- Add your CMS: many generate sitemaps automatically, so the fix is a setting, not a file edit.
- Run monthly and after any migration or URL change.

## When it goes wrong

| What you see | What to do |
|---|---|
| It guesses the preferred URL form wrong. | State it: https, www or not, slash or not. |
| It removes pages you want indexed. | Noindex might be the mistake, not the sitemap entry. Tell it which pages should be indexed. |
| Thousands of URLs. | Do the matching in code (Claude Code or a sheet); use the skill to explain and prioritize. |

## Tools this skill uses

- **Google Search Console**: [groundcontrol entry](https://lowob.com/synapse/tools/google-search-console/)
- **Bing Webmaster Tools**: [groundcontrol entry](https://lowob.com/synapse/tools/bing-webmaster-tools/)
- **Screaming Frog SEO Spider**: listed in the groundcontrol tool directory; [vendor site](https://screamingfrog.co.uk)
- **Claude**: [groundcontrol entry](https://lowob.com/synapse/tools/claude/)
- **Claude Code**: [groundcontrol entry](https://lowob.com/synapse/tools/claude-code/)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It involves site changes. Before any of that happens, a person approves sitemap, canonical and redirect changes before they go live.

## Related skills

- [Map broken URLs to redirects](/research/ground-control/skills/redirect-map-for-broken-urls/): Matches old or broken URLs to the best current page, writes a redirect map in the format your host uses, and lists the URLs that should stay gone.
- [Build a site change pack from live, with undo copies](/research/ground-control/skills/site-change-pack-with-undo/): Before changing any page, saves an exact copy of what's live, makes the edits on separate copies, and hands a person one tidy pack: the new files, the undo files and a plain change list to approve.
- [Triage a slow page](/research/ground-control/skills/page-speed-triage/): Turns a PageSpeed Insights or Lighthouse report into a short, plain-English fix list: what matters, who fixes it, and what to do first.

## Record

| Field | Value |
|---|---|
| id | lowob/sitemap-and-canonical-check |
| job | site-and-web-dev |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit "groundcontrol by **lowob**" with a link to this page.

Want a team's skills built, connected and kept up to date? **Book **lowob** SYNAPSE.**
