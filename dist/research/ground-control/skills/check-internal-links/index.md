# Check internal links

groundcontrol by **lowob** BETA · Skills library · SEO · **lowob** original · Version 1.0 · Checked December 20, 2026

**What it does:** Reads a list of your pages and the links between them, then finds orphan pages, broken links and weak spots, and suggests specific links with anchor text.

**Works in:** Claude apps (web, desktop); Claude Code; Claude API (Agent Skills); ChatGPT (Project or custom GPT instructions); Other agent builders (any tool that takes a system prompt).

**A person approves:** A person reviews and approves each link change before it is made on the live site.

## Want this? Copy this skill

Which block do I copy? Using Claude apps, Claude Code or the Claude API: copy the SKILL.md block. Using ChatGPT or another chatbot: use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a `SKILL.md` file with a name, a description and the instructions.

```markdown
---
name: check-internal-links
description: "Analyzes a site's internal links from a crawl export or a pasted page-to-link list: counts inbound links per page, finds orphan pages and broken internal targets, flags vague anchors like 'click here', and proposes new links with source page, target page and anchor text. Use for internal linking audits, site structure reviews and after publishing new content."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/check-internal-links/
---
# Check internal links

## Step 1: Build the map
Input is a list of pages and the internal links on each (from a crawler such as Screaming Frog, a CMS export, or pasted). Treat the list of source pages as the set of known pages unless the user gives a sitemap. Normalize URLs (trailing slashes, lowercase, no query strings) before counting.

## Step 2: Count and find problems
- **Inbound count** for every known page.
- **Orphans:** pages with zero inbound links (excluding the homepage).
- **Thin:** pages with only one inbound link.
- **Broken:** links to targets that aren't known pages. Suggest the likely intended page if it's an obvious typo.
- **Vague anchors:** "click here", "read more", "here", bare URLs.
- **Dead ends:** pages with no outbound internal links.

## Step 3: Suggest links
For each orphan and thin page, suggest one to three links from related pages: source page, target page, anchor text (descriptive, 2 to 6 words), and where in the source page it fits. Prefer links between pages on the same topic.

## Output
1. Inbound count table.
2. Problems by type.
3. Suggested links table.
4. Note: "Make changes after a person approves them. Fix broken links first."
```

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

```text
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

# Check internal links

## Step 1: Build the map
Input is a list of pages and the internal links on each (from a crawler such as Screaming Frog, a CMS export, or pasted). Treat the list of source pages as the set of known pages unless the user gives a sitemap. Normalize URLs (trailing slashes, lowercase, no query strings) before counting.

## Step 2: Count and find problems
- **Inbound count** for every known page.
- **Orphans:** pages with zero inbound links (excluding the homepage).
- **Thin:** pages with only one inbound link.
- **Broken:** links to targets that aren't known pages. Suggest the likely intended page if it's an obvious typo.
- **Vague anchors:** "click here", "read more", "here", bare URLs.
- **Dead ends:** pages with no outbound internal links.

## Step 3: Suggest links
For each orphan and thin page, suggest one to three links from related pages: source page, target page, anchor text (descriptive, 2 to 6 words), and where in the source page it fits. Prefer links between pages on the same topic.

## Output
1. Inbound count table.
2. Problems by type.
3. Suggested links table.
4. Note: "Make changes after a person approves them. Fix broken links first."
```

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named `check-internal-links`; Claude packages it for you to add. Or make a folder named `check-internal-links`, save the text inside it as `SKILL.md`, zip the folder and upload it under Plugins (Add, then Upload). Custom skills need code execution turned on in Settings > Capabilities. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder `~/.claude/skills/check-internal-links/` (for you) or `.claude/skills/check-internal-links/` (for one project) and save the text as `SKILL.md` inside it. Claude picks it when the task fits, or type `/check-internal-links` to call it.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests; skills in the API need the code execution tool. Skills don't sync between Claude surfaces, so add it to each one you use.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

```text
Check our internal links. Each line is a page, then the pages it links to.

/ -> /services/, /blog/
/services/ -> /, /contact/
/blog/ -> /blog/fix-a-leaky-tap/, /blog/water-heater-guide/
/blog/fix-a-leaky-tap/ -> /services/
/blog/water-heater-guide/ -> /blog/
/blog/burst-pipe-what-to-do/ -> /contact/
/contact/ -> /
/about-us/ -> /servces/
Anchor note: /blog/fix-a-leaky-tap/ links to /services/ with "click here".
```

## What you should see

*Tested by **lowob** on December 20, 2026. The output below is what came back when the skill was followed strictly on this sample. Your wording will differ; the shape should not.*

**Before (the sample input)**

```text
/ -> /services/, /blog/
/services/ -> /, /contact/
/blog/ -> /blog/fix-a-leaky-tap/, /blog/water-heater-guide/
/blog/fix-a-leaky-tap/ -> /services/
/blog/water-heater-guide/ -> /blog/
/blog/burst-pipe-what-to-do/ -> /contact/
/contact/ -> /
/about-us/ -> /servces/
```

**After (the skill's output)**

```text
Inbound links
| Page | Inbound | From |
|---|---|---|
| / | 2 | /services/, /contact/ |
| /services/ | 2 | /, /blog/fix-a-leaky-tap/ |
| /blog/ | 2 | /, /blog/water-heater-guide/ |
| /contact/ | 2 | /services/, /blog/burst-pipe-what-to-do/ |
| /blog/fix-a-leaky-tap/ | 1 | /blog/ |
| /blog/water-heater-guide/ | 1 | /blog/ |
| /blog/burst-pipe-what-to-do/ | 0 | none |
| /about-us/ | 0 | none |

Problems
- Orphans: /blog/burst-pipe-what-to-do/, /about-us/.
- Thin (1 inbound): /blog/fix-a-leaky-tap/, /blog/water-heater-guide/.
- Broken: /about-us/ links to /servces/, likely meant /services/.
- Vague anchor: "click here" on /blog/fix-a-leaky-tap/ to /services/.
- Dead ends: none (every page links somewhere).

Suggested links
| Source | Target | Anchor text | Where |
|---|---|---|---|
| /blog/ | /blog/burst-pipe-what-to-do/ | what to do if a pipe bursts | in the post list |
| /services/ | /blog/burst-pipe-what-to-do/ | burst pipe first steps | near emergency repairs |
| / | /about-us/ | about our team | footer or intro |
| /blog/fix-a-leaky-tap/ | /blog/water-heater-guide/ | water heater guide | in related reading |
| /blog/water-heater-guide/ | /services/ | book a water heater repair | end of the post |
| /blog/fix-a-leaky-tap/ | /services/ | plumbing repair services | replace "click here" |

Fix first: change /servces/ to /services/ on /about-us/. Make changes after a person approves them.
```

## Make it yours

- Export 'All Inlinks' from Screaming Frog and paste source and destination columns; the skill handles the rest.
- Add your priority pages ('money pages'): the skill will make sure each gets at least three inbound links.
- Run it after every content batch so new posts never launch as orphans.

## When it goes wrong

| What you see | What to do |
|---|---|
| Counts are off because of trailing slashes. | Step 1 normalizes; if your site mixes /page and /page/, tell it which is canonical. |
| Suggested links are irrelevant. | Give it one line per page on what the page is about. |
| Large site. | Run in Claude Code or a spreadsheet so counting is done in code; use the skill for the suggestions. |

## Tools this skill uses

- **Screaming Frog SEO Spider**: listed in the groundcontrol tool directory; [vendor site](https://screamingfrog.co.uk)
- **Ahrefs**: [groundcontrol entry](https://lowob.com/synapse/tools/ahrefs/)
- **Google Search Console**: [groundcontrol entry](https://lowob.com/synapse/tools/google-search-console/)
- **Claude**: [groundcontrol entry](https://lowob.com/synapse/tools/claude/)
- **Claude Code**: [groundcontrol entry](https://lowob.com/synapse/tools/claude-code/)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It involves site changes. Before any of that happens, a person reviews and approves each link change before it is made on the live site.

## Related skills

- [Cluster Search Console queries](/research/ground-control/skills/cluster-search-console-queries/): Groups a Search Console query export into topic clusters, totals clicks and impressions for each, and says which page should own each cluster and what to do next.
- [Audit a page's on-page SEO](/research/ground-control/skills/audit-on-page-seo/): Checks one page against a short on-page SEO checklist (title, description, headings, answer-first intro, links, images, schema, URL) and gives a ranked fix list with rewrites.
- [Write schema markup](/research/ground-control/skills/write-schema-markup/): Writes valid JSON-LD structured data for a page using only facts that are visible on the page, then tells you how to test it.

## Record

| Field | Value |
|---|---|
| id | lowob/check-internal-links |
| job | seo |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit "groundcontrol by **lowob**" with a link to this page.

Want a team's skills built, connected and kept up to date? **Book **lowob** SYNAPSE.**
