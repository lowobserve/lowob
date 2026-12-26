# Check which AI crawlers can read your site

Source: https://lowob.com/research/ground-control/skills/ai-crawler-access-check/
Publisher: lowob (https://lowob.com/)
Updated: 2026-12-23

> Summary: Reads your robots.txt, says which AI search and training bots it allows or blocks, and drafts new rules for you to approve before they go live.

**What it does:** Reads your robots.txt and tells you, crawler by crawler, which AI search and training bots can reach your site, then helps you write the rules you actually want.

groundcontrol by **lowob** BETA · Skills library · AI search visibility · **lowob** original · Version 1.0 · Checked December 20, 2026

**Works in:** Claude apps (web, desktop), Claude Code, Claude API (Agent Skills), ChatGPT (Project or custom GPT instructions), Other agent builders (any tool that takes a system prompt).

**A person approves:** You approve any robots.txt change before it's published to the live site.

## Does blocking GPTBot take you out of ChatGPT search?

No. GPTBot collects content that may be used for training, and OAI-SearchBot is the one that decides whether you show up in ChatGPT's search answers, so you can block the first and keep the second ([OpenAI](https://developers.openai.com/api/docs/bots)). That's option 2 in this skill, and it's a good place to start for most business sites, because you can still be found while saying no to training. OpenAI says a robots.txt change takes about 24 hours to reach its search results.

There's a limit to what the check can tell you. The skill reports ChatGPT-User and Perplexity-User as allowed or blocked by your rules, but OpenAI says robots.txt may not apply when a person asks ChatGPT to open a page, and Perplexity-User generally ignores it. If a page has to stay private, put it behind a login. **lowob**'s guide to [pages AI agents can read](https://lowob.com/research/agents/make-pages-readable-by-ai-agents/) covers the rest.

## Want this? Copy this skill

**Which block do I copy?** Using Claude apps, Claude Code or the Claude API? Copy the SKILL.md block. Using ChatGPT or another chatbot? Use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a SKILL.md file with a name, a description and the instructions.

SKILL.md

```
---
name: ai-crawler-access-check
description: "Audits robots.txt (and llms.txt if present) for AI crawler access: works out which AI search, user-fetch and training user agents (such as OAI-SearchBot, ChatGPT-User, GPTBot, Claude-SearchBot, Claude-User, ClaudeBot, PerplexityBot, Google-Extended, Applebot-Extended, CCBot, Bingbot) are allowed or blocked, explains what each means for AI answers, and drafts revised rules. Use for AI search visibility, GEO audits and AI training opt-out decisions."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/ai-crawler-access-check/
---
# Check which AI crawlers can read your site

## Step 1: Parse robots.txt
Read each group (User-agent lines followed by rules). Remember:
- A crawler follows the **most specific** group that names it; if none names it, it follows `User-agent: *`.
- Within a group, the longest matching rule wins; Allow beats Disallow at equal length.
- An empty `Disallow:` means everything is allowed.

## Step 2: Report per crawler
Check at least these user agents and report Allowed / Blocked / Partly blocked (with paths), and which group applied:
- Search and answer crawlers: **OAI-SearchBot** (ChatGPT search), **Claude-SearchBot**, **PerplexityBot**, **Bingbot** (Bing and Copilot), **Googlebot**.
- User-triggered fetchers: **ChatGPT-User**, **Claude-User**, **Perplexity-User**.
- Training and dataset crawlers or tokens: **GPTBot**, **ClaudeBot**, **Google-Extended**, **Applebot-Extended**, **CCBot**.
Say plainly: blocking training crawlers doesn't remove you from AI search; blocking search crawlers can. User-agent names change, so tell the user to confirm the current names in each vendor's crawler documentation.

## Step 3: Ask what they want
Offer three common choices:
1. **Be found everywhere:** allow search, user and training crawlers.
2. **Be found, don't train:** allow search and user crawlers, block training ones.
3. **Stay out:** block all AI crawlers (note this also limits AI search visibility).

## Step 4: Draft the rules
Write the revised robots.txt for the chosen option, keeping the user's existing rules (admin paths, sitemap). Add a note that robots.txt is a request that reputable crawlers honor, not a lock. If an llms.txt file is wanted, draft a short one (site name, one-line summary, key pages with one line each).

## Approval
Do not publish changes. A person reviews and approves the file before it goes live, then re-tests with a robots.txt tester.
```

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

Paste-in version

```
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

# Check which AI crawlers can read your site

## Step 1: Parse robots.txt
Read each group (User-agent lines followed by rules). Remember:
- A crawler follows the **most specific** group that names it; if none names it, it follows `User-agent: *`.
- Within a group, the longest matching rule wins; Allow beats Disallow at equal length.
- An empty `Disallow:` means everything is allowed.

## Step 2: Report per crawler
Check at least these user agents and report Allowed / Blocked / Partly blocked (with paths), and which group applied:
- Search and answer crawlers: **OAI-SearchBot** (ChatGPT search), **Claude-SearchBot**, **PerplexityBot**, **Bingbot** (Bing and Copilot), **Googlebot**.
- User-triggered fetchers: **ChatGPT-User**, **Claude-User**, **Perplexity-User**.
- Training and dataset crawlers or tokens: **GPTBot**, **ClaudeBot**, **Google-Extended**, **Applebot-Extended**, **CCBot**.
Say plainly: blocking training crawlers doesn't remove you from AI search; blocking search crawlers can. User-agent names change, so tell the user to confirm the current names in each vendor's crawler documentation.

## Step 3: Ask what they want
Offer three common choices:
1. **Be found everywhere:** allow search, user and training crawlers.
2. **Be found, don't train:** allow search and user crawlers, block training ones.
3. **Stay out:** block all AI crawlers (note this also limits AI search visibility).

## Step 4: Draft the rules
Write the revised robots.txt for the chosen option, keeping the user's existing rules (admin paths, sitemap). Add a note that robots.txt is a request that reputable crawlers honor, not a lock. If an llms.txt file is wanted, draft a short one (site name, one-line summary, key pages with one line each).

## Approval
Do not publish changes. A person reviews and approves the file before it goes live, then re-tests with a robots.txt tester.
```

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named ai-crawler-access-check, and Claude packages it for you to add. Or make a folder named ai-crawler-access-check, save the text inside it as SKILL.md, zip the folder and upload it under Plugins (Add, then Upload plugin). Keep the folder name the same as the skill name, or the upload can fail. Custom skills need code execution turned on in Settings > Capabilities. On Team and Enterprise plans that's in the organization settings instead. Menu names move, so if yours look different, Anthropic's help pages have the current steps.
- **Claude Code:** make a folder ~/.claude/skills/ai-crawler-access-check/ (for you) or .claude/skills/ai-crawler-access-check/ (for one project) and save the text as SKILL.md inside it. Claude picks it when the task fits, or type /ai-crawler-access-check to call it. If you already added it in the Claude apps, Claude Code 2.1.273 or later can load it when you sign in with the same account.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to your requests, with the code execution tool included, because skills run in its container. A skill you've added in the Claude apps doesn't carry over to the API, so upload it there as well.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

Prompt to send

```
Check this robots.txt for AI crawler access. We want to show up in AI search but not be used for training.

User-agent: *
Disallow: /admin/

User-agent: GPTBot
Disallow: /

User-agent: CCBot
Disallow: /

Sitemap: https://example.com/sitemap.xml
```

## What you should see

Tested by **lowob** on December 20, 2026.

This is what came back when the skill was followed strictly on the sample robots.txt. Your table will depend on your own file, but it should list every crawler with its status and the group that applied, then draft the new rules.

### Before: the sample input

Sample input

```
User-agent: *
Disallow: /admin/

User-agent: GPTBot
Disallow: /

User-agent: CCBot
Disallow: /

Sitemap: https://example.com/sitemap.xml
```

### After: the skill’s output

Skill output

```
Per crawler (current file)
| Crawler | Type | Status | Group applied |
|---|---|---|---|
| OAI-SearchBot | search | Allowed except /admin/ | * |
| Claude-SearchBot | search | Allowed except /admin/ | * |
| PerplexityBot | search | Allowed except /admin/ | * |
| Bingbot | search | Allowed except /admin/ | * |
| Googlebot | search | Allowed except /admin/ | * |
| ChatGPT-User | user fetch | Allowed except /admin/ | * |
| Claude-User | user fetch | Allowed except /admin/ | * |
| Perplexity-User | user fetch | Allowed except /admin/ | * |
| GPTBot | training | Blocked | GPTBot |
| CCBot | dataset | Blocked | CCBot |
| ClaudeBot | training | Allowed except /admin/ | * |
| Google-Extended | training token | Allowed except /admin/ | * |
| Applebot-Extended | training token | Allowed except /admin/ | * |

What it means: AI search crawlers can read the site, so you can appear in AI answers. Two training crawlers are blocked; three others are not. Your goal ("found, don't train") is half done.

Draft (option 2: be found, don't train)
User-agent: *
Disallow: /admin/

User-agent: GPTBot
Disallow: /

User-agent: ClaudeBot
Disallow: /

User-agent: Google-Extended
Disallow: /

User-agent: Applebot-Extended
Disallow: /

User-agent: CCBot
Disallow: /

Sitemap: https://example.com/sitemap.xml

Notes
- Search and user crawlers stay on the * group, so /admin/ stays blocked for them.
- Google-Extended doesn't affect Google Search; it controls use of your content for Google's AI models.
- robots.txt is a request reputable crawlers honor, not a lock.
- Confirm current user-agent names in each vendor's documentation before publishing. A person approves the file before it goes live.
```

**What changed and why:** Each status follows the matching rule: a crawler named in its own group ignores the * group, which is why GPTBot is fully blocked while unnamed crawlers only lose /admin/.

## Make it yours

- Add any crawler your industry cares about (for example a vertical search engine) to the Step 2 list.
- If your site is on Cloudflare, check its AI crawler settings as well, because they can block bots before robots.txt is read.
- Run it again every quarter, because AI vendors add and rename crawlers.

## When it goes wrong

| What you see | What to do |
| --- | --- |
| It says GPTBot is blocked from /admin/ only. | It used the wrong group. A named group replaces the * group for that bot, so ask it to go back over Step 1. |
| It lists a crawler name you can't find documented. | Names change, so confirm it in the vendor's docs or drop it. |
| You block everything and AI traffic drops. | Option 3 blocks search crawlers too, so use option 2 if you still want to be found. |

## Tools this skill uses

- **Cloudflare**: [groundcontrol review](https://lowob.com/synapse/tools/cloudflare/); [vendor site](https://cloudflare.com)
- **Bing Webmaster Tools**: [groundcontrol review](https://lowob.com/synapse/tools/bing-webmaster-tools/); [vendor site](https://www.bing.com/webmasters)
- **Google Search Console**: [groundcontrol review](https://lowob.com/synapse/tools/google-search-console/); [vendor site](https://search.google.com/search-console)
- **Claude**: [groundcontrol review](https://lowob.com/synapse/tools/claude/); [vendor site](https://claude.ai)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It drafts new robots.txt rules but doesn't publish them. A person approves any change before it goes on the live site.

## Related skills

- [Make your brand facts match everywhere](https://lowob.com/research/ground-control/skills/brand-facts-consistency/): Compares how your business is described on your site, profiles and directory listings, finds the mismatches that confuse search engines and AI assistants, and writes one canonical fact sheet.
- [Track AI answer citations](https://lowob.com/research/ground-control/skills/track-ai-answer-citations/): Builds a fixed set of buyer questions, then logs whether AI assistants mention and cite you in their answers, so you can track it month to month.
- [Make a page quotable for AI answers](https://lowob.com/research/ground-control/skills/answer-first-rewrite/): Rewrites a section so it opens with a direct, self-contained answer that search engines and AI assistants can quote, followed by the detail.

## Record

| id | lowob/ai-crawler-access-check |
| --- | --- |
| job | ai-search-visibility |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit “groundcontrol by **lowob**” with a link to this page. Every page here has a Markdown twin: [this page as Markdown](https://lowob.com/research/ground-control/skills/ai-crawler-access-check/index.md).

## Want a team’s skills built, connected and kept up to date?

**lowob** SYNAPSE builds the skills, the connectors, the approval steps and the agents that use them.

[Book **lowob** SYNAPSE](https://lowob.com/contact/?source=groundcontrol-skills)
