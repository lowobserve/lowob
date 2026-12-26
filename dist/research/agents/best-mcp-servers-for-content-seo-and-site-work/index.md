# Best MCP servers for content, SEO and site work: what a small team can connect safely

Source: https://lowob.com/research/agents/best-mcp-servers-for-content-seo-and-site-work/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: Start with GitHub's free MCP server in read-only mode, then Ahrefs from $129 a month. Five servers compared on price, read-only access and usage limits.

**Start with two. If your site's files live in GitHub, use GitHub's free MCP server in its read-only mode. The other is Ahrefs' server with only its reporting tools switched on, which also covers Search Console data and needs a plan from $129 a month. If Search Console is all you need, there are free servers for it, though Google hasn't announced its own yet. WordPress's own adapter can wait, since it shares nothing until you choose what to expose. Whatever you connect, a named person approves every change to the site.**

**IN SHORT:** An MCP server (a connection that lets an agent use a tool) can read your data, change it, or both. Connect the read-only ones first, deny writes where you can, and give a named person the job of approving anything that publishes. This page covers site, content and SEO work, so if you're after sales and marketing tools, see **lowob**'s [list of MCP servers for sales and marketing](https://lowob.com/research/best-mcp-servers-for-gtm/).

## Key facts

| Fact | Detail |
| --- | --- |
| Ahrefs MCP endpoint | `https://api.ahrefs.com/mcp/mcp`. It needs a paid Ahrefs plan from Lite ([Ahrefs docs](https://docs.ahrefs.com/mcp/docs/introduction)) |
| Ahrefs usage limit | OAuth keys default to 200,000 units per key per month. Custom scripts are "unsupported and not permitted" ([Ahrefs docs](https://docs.ahrefs.com/mcp/docs/introduction)) |
| Ahrefs price | $129 a month for Lite, the lowest plan with MCP (Starter at $29 has none) ([Ahrefs pricing](https://ahrefs.com/pricing)) |
| Ahrefs tool groups | You choose which groups to load with the `tools` URL parameter. `gsc` is Search Console data and `site-audit` is site issues. None is labeled read-only, and `management` covers projects and keyword lists ([Ahrefs docs](https://docs.ahrefs.com/en/mcp/docs/tool-categories)) |
| GitHub MCP server | Remote at `https://api.githubcopilot.com/mcp/`. Read-only mode is the `--read-only` flag if you run it yourself, or an `X-MCP-Readonly` header or `/readonly` URL on the remote one; MIT license ([GitHub](https://github.com/github/github-mcp-server), [setup guide](https://github.com/github/github-mcp-server/blob/main/docs/server-configuration.md)) |
| Cloudflare MCP | The repo says its servers can "make those suggested changes for you" across Cloudflare's services and doesn't label which are read-only. Check each server's tool list ([GitHub](https://github.com/cloudflare/mcp-server-cloudflare)) |
| Cloudflare price | The README says some features may need a paid Workers plan. Workers has a free plan, and paid starts at $5 a month ([GitHub](https://github.com/cloudflare/mcp-server-cloudflare), [groundcontrol](https://lowob.com/synapse/tools/cloudflare/)) |
| Google Search Console MCP | Google runs one at `https://searchconsole.googleapis.com/mcp`, and both its tools are marked read-only. It isn't on Google's list of supported MCP servers, and Google hasn't said whether it's for public use ([Search Engine Journal](https://searchenginejournal.com/google-server-lets-ai-assistants-query-search-console-data/602670) and [Search Engine Roundtable](https://seroundtable.com/google-search-console-mcp-42834.html), both December 22, 2026). Among third-party ones, [mcp-gsc](https://github.com/aminforou/mcp-gsc) says it's read-only by default. Search Console itself is free, with no paid tier ([groundcontrol](https://lowob.com/synapse/tools/google-search-console/)) |
| WordPress MCP adapter | The WordPress project's own package, free and open source (GPLv2 or later). Each action stays private until the site owner marks it public ([GitHub](https://github.com/WordPress/mcp-adapter)) |
| Other SEO tools | Semrush from $139 a month; Screaming Frog £199 a user a year; Yoast SEO $9.90 a month, billed yearly ([groundcontrol](https://lowob.com/research/ground-control/)) |

## Want this? Copy this skill

Choose MCP servers for content, SEO and site work against your own must-haves, which are read-only first, a named approver for any change and a usage limit you can see. Paste in the table and the skill shortlists the servers and writes the test.

![From a list of servers to a read-only shortlist. Steps: Your needs and the server table; Drop servers that fail a must; Score; unknown stays unknown; Marketing lead connects read-only; Shortlist and test.](https://lowob.com/assets/agents/best-mcp-servers-for-content-seo-and-site-work-1.svg)

The agent flow.

Text version of this visual

1. Input: Your needs and the server table
2. Agent step: Drop servers that fail a must
3. Person reviews: Score; unknown stays unknown
4. Person approves: Marketing lead connects read-only
5. Output: Shortlist and test

```
---
name: agent-tool-shortlist
description: Builds a shortlist of tools from a comparison table and the user's needs, scores each against the user's own criteria, shows each tool's price exactly as written in the table, and sets out a 20-task test to run before buying. Use when someone must choose between agent builders, SDKs, memory tools, hosts or similar and has a list of candidates with prices.
---

# Agent tool shortlist

## Input
1. The comparison table (tool, what it is, price text, free plan yes/no, notes). Paste it. Prices come from this table only.
2. The user's needs: team size, who builds (no one codes, one developer, several), the job in one sentence, must-haves, and a monthly budget.

## Steps
1. Turn the user's must-haves into at most 5 criteria. Mark each "must" or "nice".
2. Drop any tool that fails a "must". Say why in one line.
3. For the rest, score each criterion 0 (no), 1 (partly) or 2 (yes), using only what the table or the user's notes say. Write "unknown" where the table is silent; never guess.
4. Show each price exactly as the table writes it. If the price text says "not published" or "not checked", say so. Do not convert currencies or add up different units.
5. Pick up to 3 for a trial. For each, list what is unknown and must be checked on the vendor's own page.
6. Write the 20-task test: 20 real past tasks, a pass rule for each, the same sheet for every tool, and one refusal row per risky action.

## Output
`| Tool | Price (as in table) | Criterion 1 | ... | Unknowns |` then "Trial these", "Dropped, and why", and "The 20-task test".

## Rules
- Never recommend a tool whose price or key fact is "unknown" as a final choice; recommend a trial.
- A person chooses and signs up. The agent never buys, subscribes or enters payment details.

## For this comparison
Criteria to start from (edit them): Read-only mode or a way to deny writes (must); official or vendor-maintained server (must); usage limit visible (nice); price published (nice).
For each server, say whether it can change live content. Anything that can publish, edit or delete needs a person approving; mark it "needs approval" in the shortlist.
```

## Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `agent-tool-shortlist`, ZIP the folder, and upload it under Plugins (Add, then Upload plugin), or under Customize > Skills if your sidebar still shows that. Custom skills need code execution turned on ([Claude Help Center](https://support.claude.com/en/articles/12512180)).
- **Claude Code:** save it to `.claude/skills/agent-tool-shortlist/SKILL.md` in a project, or `~/.claude/skills/agent-tool-shortlist/SKILL.md` for every project. Then type `/agent-tool-shortlist` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI Academy](https://openai.com/academy/skills)). Which ChatGPT plans include skills is not confirmed as of December 20, 2026.

Then send this first message:

```
Shortlist for the company (12 people, one WordPress site). Job: an agent that reads Search Console and the site and drafts fixes, with a person publishing. Must: read-only or deny writes; vendor-maintained. Table:
- Ahrefs MCP | price: "$129 a month (Lite)" (Ahrefs plan; MCP needs a paid plan from Lite) | notes: endpoint https://api.ahrefs.com/mcp/mcp; OAuth keys default to 200,000 units per key per month; custom scripts "unsupported and not permitted" (Ahrefs docs, read 2026-12-20)
- GitHub MCP server | price: free (MIT license) | notes: remote at https://api.githubcopilot.com/mcp/; --read-only option documented (repo read 2026-12-20)
- Cloudflare MCP | price: "$5 a month minimum" (Cloudflare) | notes: repo read 2026-12-20; write tools exist
- Google Search Console MCP | price: "Free, no paid tier" | notes: official server status unconfirmed (secondary sources only)
- WordPress MCP adapter | price: "Free, open source (GPLv2 or later)" (WordPress.org) | notes: page failed to load; unconfirmed
```

## What you should see

Tested by **lowob** on December 20, 2026, using the skill text above. WordPress shows as unknown here because the skill only knows what's in the table you paste, and there's more on it in the comparison further down. The Ahrefs price was corrected in both boxes after the test: its MCP needs the Lite plan at $129 a month, because the $29 Starter plan doesn't include it. The Cloudflare line shows the paid plan's minimum, and there's a free plan too. Price isn't a must here, so the shortlist is the same either way.

```
| Tool | Price (as in table) | Read-only (must) | Vendor-maintained (must) | Unknowns |
| Ahrefs MCP | $129 a month (Lite); MCP needs a paid plan from Lite | unknown | 2 | read-only mode; unit cost per call |
| GitHub MCP server | free (MIT) | 2 (--read-only) | 2 | none for these criteria |
| Cloudflare MCP | $5 a month minimum | unknown | 2 | which tools are write tools |
| Google Search Console MCP | Free, no paid tier | unknown | unknown | whether an official server exists |
| WordPress MCP adapter | Free, open source (GPLv2 or later) | unknown | unknown | everything: page did not load |

Trial these: GitHub MCP in read-only mode; Ahrefs MCP after confirming its read-only behavior and the 200,000-unit default.
Dropped, and why: none dropped; Google Search Console and WordPress stay unknown and are not recommended until confirmed.
The 20-task test: 20 real site questions (for example 'which pages lost clicks'), a pass rule each, the same sheet per server, plus a row where the agent must refuse to publish.
```

![A long list versus a shortlist. A before and after comparison, with the changes listed.](https://lowob.com/assets/agents/best-mcp-servers-for-content-seo-and-site-work-3.svg)

The real test run.

Text version of this visual

1. Before (Long list): "Twenty MCP servers for SEO."
2. After (Shortlist): GitHub MCP read-only and Ahrefs to trial; Search Console and WordPress unconfirmed.

## Make it yours

- Replace the criteria with your own five (mark each "must" or "nice").
- Paste a fresh table when prices change. The skill never converts or adds prices.
- Add a budget line in your own units.
- Run the 20-task test it writes before you pay for anything.

## When it goes wrong

| What you see | What to do |
| --- | --- |
| It recommends a tool with an unknown key fact. | The rule says trial, not final choice. Keep it. |
| It converts or adds prices. | Prices are quoted as written, and the units differ. |
| It scores from memory. | It may use only the table and your notes. Add the vendor's page to the table. |

![This agent's five parts. The five parts of an agent and which ones are used here.](https://lowob.com/assets/agents/best-mcp-servers-for-content-seo-and-site-work-2.svg)

Which parts of the frame this piece uses.

Text version of this visual

1. Model, used. Any capable chat model
2. Instructions, used. Only use the table
3. Skills, used. agent-tool-shortlist (new)
4. Tools, not used
5. Memory, not used

## What does an MCP server let an agent do?

It gives an agent a set of tools it can call, so it can do things like read a report, list pages or edit a file. MCP is a free, open protocol. The server decides which tools exist, and your setup decides which of them the agent may use. If you want the how-to, **lowob** has guides on [MCP versus API integrations](https://lowob.com/research/mcp-vs-api-integrations/) and [remote versus local MCP servers](https://lowob.com/research/remote-vs-local-mcp-servers/).

An agent needs your site data to do useful SEO work. [What SEO is now](https://lowob.com/research/what-seo-is-now/) and [how to make your site readable by AI agents](https://lowob.com/research/how-to-make-your-site-readable-by-ai-agents/) explain why.

## Why read-only first?

Because a read-only connection can't change or delete anything on your site. Take Quillmoor, an invented 12-person company with a WordPress site, which wants an agent that finds pages losing clicks and drafts fixes. It connects Ahrefs with only the `gsc` and `site-audit` groups on and leaves WordPress unconnected. The marketing lead reads each draft and makes the edit by hand, so nothing the agent can reach is able to publish.

Each server gets one of two labels, read-only or can change live content. In the shortlist, anything that can publish, edit, delete or deploy is marked "needs approval".

## How do the servers compare on price, limits and unknowns?

| Server | Price as written | Read-only | Usage limit | Unknown |
| --- | --- | --- | --- | --- |
| Ahrefs MCP | $129 a month (Lite) | Not labeled; load report groups only | 200,000 units per key per month (default) | Which tools write; units per call |
| GitHub MCP server | Free (MIT) | Yes: `--read-only` flag, or a header or URL on the remote server | Not stated | Its usage limit |
| Cloudflare MCP | Free plan, with paid Workers from $5 a month that some features may need | Unknown | Not stated | Which tools write |
| Google Search Console MCP | Free, no paid tier | Yes on Google's own, where both tools are marked read-only, and on mcp-gsc by default | Not stated | Whether Google means its server for public use, and whether it will stay up |
| WordPress MCP adapter | Free, open source | Shares nothing by default; you pick each action | Not stated | Whether each action you expose can write |

GitHub's server is the only vendor-made one here with a documented read-only switch, so it's the safest one to connect first. That only helps if your site's files are in GitHub, though, and if your site is plain WordPress, start with Ahrefs. **lowob** hasn't tested any of these on a real site.

If the only thing you want is Search Console data, try a free server before you pay for Ahrefs. Google's own one lists your sites and returns clicks, impressions, click-through rate and average position, which is enough for a question like "which pages lost clicks last month". It can't inspect a URL or list sitemaps, and because Google hasn't announced it, the tools could change without notice, so it's fine for a trial but don't build a weekly report on it yet. Ahrefs makes sense once you also want site-audit issues, or a server the vendor documents and supports.

## Which ones can change your live site?

Until a server's tool list says otherwise, assume it can change things. Cloudflare's own README says its servers can make suggested changes for you across its services. Ahrefs doesn't label which of its tools write, so [load only the report groups](https://docs.ahrefs.com/en/mcp/docs/tool-categories) and leave `management` off. With WordPress, your risk depends on what you mark public, so start with actions that only read.

If something can edit, publish, redirect or deploy, put a named person between the agent and the change. In **lowob**'s example that's the marketing lead for pages and the developer for redirects and settings. The agent is never allowed to delete content or deploy to the live site on its own.

![What an agent may do on the site. What runs alone, what needs a person, and what is never done.](https://lowob.com/assets/agents/best-mcp-servers-for-content-seo-and-site-work-4.svg)

What an agent may do on the site

Text version of this visual

1. Runs alone: Read Search Console and rankings: No change
2. Runs alone: Read site files: No change
3. Needs a person: Publish or edit a page: Marketing lead
4. Needs a person: Change a redirect or setting: Developer
5. Never: Delete content: Irreversible
6. Never: Deploy to the live site on its own: Needs a person
7. Rule: Read freely, publish never.

## How do usage limits and units work?

Ahrefs counts your usage in units. MCP calls draw on the same monthly allowance as its API, a sign-in key defaults to 200,000 units a month, and the [Ahrefs limits guide](https://docs.ahrefs.com/docs/api/reference/limits-consumption) covers how units are charged. To see what that buys you, run your 20 test questions, check how many units they used, and divide. If they used 10,000, for example, the default would cover 20 runs like that a month. Ahrefs also says custom scripts aren't permitted on the MCP. And the vendor plan isn't the whole bill, since each call adds model tokens too.

The prices come in different units (a month, a user a year, a minimum), so don't add them together. **lowob**'s guide to [what it costs to run an MCP server](https://lowob.com/research/what-it-costs-to-run-an-mcp-server/) goes deeper on the cost side.

## What is the 20-task test?

It's twenty real questions about your site, such as "which pages lost clicks last month". Write a pass rule for each one, run the same sheet on every server, and add a row where the agent has to refuse to publish. If a server answers all 20 but can also publish, turn those tools off before you use it.

Read **lowob**'s [MCP security checklist](https://lowob.com/research/mcp-security-checklist/) before you connect any server. If your agent is also going to read Gmail or Drive, check the [Google Workspace rule that starts February 1, 2027](https://lowob.com/research/google-workspace-mcp-rule-feb-2027/). It applies to outside AI agents, and a tool your company builds for its own use can be exempt if a Workspace administrator certifies it for internal use.

## What we'd do

1. List the five site questions you most want answered.
2. Check the table above against each vendor's docs, because tool lists change.
3. Run the skill and connect the top server with its write tools off.
4. Build the 20-task sheet, with a refuse row for publishing.
5. Check how many units the 20 tasks used.
6. Only then ask whether any write tool is worth adding, and name its approver.

## Common questions

### Is MCP safe for my website?

It's safest when the connection is read-only, and if a server can write, a person should approve every change. A read-only connection still lets the agent see your data, so go through the [MCP security checklist](https://lowob.com/research/mcp-security-checklist/) first.

### Do I need a paid plan?

For Ahrefs, yes: Lite at $129 a month, or higher. GitHub's server and the WordPress adapter are free and open source, and the Search Console servers in the table are free too. Cloudflare has a free Workers plan, but its README says some features may need a paid one, which starts at $5 a month.

### How is this different from the GTM list?

This page is about site, content and SEO work, while the [GTM list](https://lowob.com/research/best-mcp-servers-for-gtm/) covers sales and marketing tools.

In this series · **lowob** AGENTS · Module 8: Best options

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [No-code AI agent builders compared: what a 12-person team can build without a developer](https://lowob.com/research/agents/no-code-ai-agent-builders-compared/) Best options
- [Agent SDKs for small teams: what to pick when one developer builds](https://lowob.com/research/agent-sdks-compared/) Best options
- [Best AI models for agents: cost, speed and tool use (and how to test them for your job)](https://lowob.com/research/agents/best-ai-models-for-agents-cost-speed-and-tool-use/) Best options
- [Agent memory tools compared: what to try after a plain text file](https://lowob.com/research/the-5-agent-memory-layers-worth-testing-and-how-to-test-them/) Best options
- [Agent observability tools compared: tracing, cost and review for small teams](https://lowob.com/research/top-5-llm-observability-and-evaluation-platforms/) Best options
- [Browser and computer-use agents compared: when an agent should click for you](https://lowob.com/research/agents/browser-and-computer-use-agents-compared/) Best options
- [Where to host AI agents compared: a table for small teams](https://lowob.com/research/agents/where-to-host-ai-agents-compared/) Best options
- [What a small agent team costs each month: an illustrative bill of materials](https://lowob.com/research/agents/what-a-small-agent-team-costs-each-month/) Best options
- [Agent security tools for small teams: what to add after a policy table](https://lowob.com/research/llm-guardrails-tools/) Best options

## Next move

Pick the one site question you ask every week, such as which pages lost clicks, and try it on a single read-only server. If you'd like help building it, **lowob** SYNAPSE starts with a free one-hour call, then an audit from $1,000.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-best-mcp-servers-for-content-seo-and-sit) Starts with a free one-hour consultation.

## Sources

- [Ahrefs MCP docs](https://docs.ahrefs.com/mcp/docs/introduction)
- [Ahrefs MCP tool categories](https://docs.ahrefs.com/en/mcp/docs/tool-categories)
- [Ahrefs pricing](https://ahrefs.com/pricing)
- [GitHub MCP server](https://github.com/github/github-mcp-server)
- [Cloudflare MCP servers](https://github.com/cloudflare/mcp-server-cloudflare)
- [WordPress MCP adapter](https://github.com/WordPress/mcp-adapter)
- [Claude Help Center: skills](https://support.claude.com/en/articles/12512180)
- [Claude Code skills docs](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- [groundcontrol](https://lowob.com/research/ground-control/)
- [Ahrefs on **lowob** SYNAPSE](https://lowob.com/synapse/tools/ahrefs/)
- [Cloudflare on **lowob** SYNAPSE](https://lowob.com/synapse/tools/cloudflare/)
- [Google Search Console on **lowob** SYNAPSE](https://lowob.com/synapse/tools/google-search-console/)
- [Best MCP servers for GTM](https://lowob.com/research/best-mcp-servers-for-gtm/)
- [MCP security checklist](https://lowob.com/research/mcp-security-checklist/)
- [MCP vs API integrations](https://lowob.com/research/mcp-vs-api-integrations/)
- [What it costs to run an MCP server](https://lowob.com/research/what-it-costs-to-run-an-mcp-server/)
- [What SEO is now](https://lowob.com/research/what-seo-is-now/)

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Best MCP servers for content, SEO and site work: what a small team can connect safely. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/best-mcp-servers-for-content-seo-and-site-work/](https://lowob.com/research/agents/best-mcp-servers-for-content-seo-and-site-work/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Confirmed that Google runs its own read-only server for Search Console, which it hasn't announced, and added when a free server is enough.
- December 23, 2026: Updated the steps for adding the skill to Claude.
- December 23, 2026: Added how to turn on read-only mode on GitHub's remote server, corrected the Cloudflare price and the Google Workspace exemption, and noted a report of a Google server for Search Console.
- December 20, 2026: First published.
