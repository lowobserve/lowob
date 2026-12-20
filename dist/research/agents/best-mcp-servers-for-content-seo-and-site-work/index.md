# Best MCP servers for content, SEO and site work: what a small team can connect safely

Source: https://lowob.com/research/agents/best-mcp-servers-for-content-seo-and-site-work/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: Which MCP servers can an agent safely use for SEO, content and site work? Read-only first, prices as written, and a 20-task test to run before you connect.

<section id="answer">

**The best MCP servers for content, SEO and site work are the ones you can run read-only, with a visible usage limit and a person approving every change, so start with the ones that only read. As of December 20, 2026, GitHub's server documents a read-only option and Ahrefs documents a usage limit. For Search Console and WordPress **lowob** could not confirm an official server, so **lowob** doesn't recommend either yet.**

</section>

**IN SHORT:** An MCP server (a connection that lets an agent use a tool) can read your data, change it, or both. Connect the read-only ones first, deny writes where you can, and give a named person the job of approving anything that publishes. This page is about site, content and SEO work. For sales and marketing tools, see **lowob**'s [list of MCP servers for sales and marketing](/research/best-mcp-servers-for-gtm/).

## Key facts

| Fact | Detail |
|---|---|
| Ahrefs MCP endpoint | `https://api.ahrefs.com/mcp/mcp`. It needs a paid Ahrefs plan from Lite ([Ahrefs docs](https://docs.ahrefs.com/mcp/docs/introduction)) |
| Ahrefs usage limit | OAuth keys default to 200,000 units per key per month. Custom scripts are "unsupported and not permitted" ([Ahrefs docs](https://docs.ahrefs.com/mcp/docs/introduction)) |
| Ahrefs price | $29 a month ([groundcontrol](https://lowob.com/synapse/tools/ahrefs/)) |
| GitHub MCP server | Remote at `https://api.githubcopilot.com/mcp/`; a `--read-only` option is documented; MIT license ([GitHub](https://github.com/github/github-mcp-server)) |
| Cloudflare MCP | The repo says its servers can "make those suggested changes for you" across Cloudflare's services and doesn't label which are read-only. Check each server's tool list ([GitHub](https://github.com/cloudflare/mcp-server-cloudflare)) |
| Cloudflare price | $5 a month minimum ([groundcontrol](https://lowob.com/synapse/tools/cloudflare/)) |
| Google Search Console MCP | Official server not confirmed; only secondary sources. Search Console itself: Free, no paid tier ([groundcontrol](https://lowob.com/synapse/tools/google-search-console/)) |
| WordPress MCP adapter | Not confirmed; the WordPress developer page failed to load for **lowob**. WordPress.org: Free, open source (GPLv2 or later) ([groundcontrol](https://lowob.com/research/ground-control/)) |
| Other SEO tools | Semrush from $139 a month; Screaming Frog £199 a user a year; Yoast SEO $9.90 a month, billed yearly ([groundcontrol](https://lowob.com/research/ground-control/)) |

## Want this? Copy this skill

Pick the MCP servers for content, SEO and site work against your own must-haves: read-only first, a named approver for any change, and a usage limit you can see. Paste the table. The skill shortlists the servers and writes the test.

Visual: From a list of servers to a read-only shortlist

1. Input: Your needs and the server table
2. Agent step: Drop servers that fail a must
3. Person reviews: Score; unknown stays unknown
4. Person approves: Marketing lead connects read-only
5. Output: Shortlist and test
```markdown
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

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `agent-tool-shortlist`, ZIP the folder, and upload it at Customize > Skills > + > "Upload a skill". Custom skills need code execution turned on ([Claude Help Center](https://support.claude.com/en/articles/12512180)).
- **Claude Code:** save it to `.claude/skills/agent-tool-shortlist/SKILL.md` in a project, or `~/.claude/skills/agent-tool-shortlist/SKILL.md` for every project. Then type `/agent-tool-shortlist` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI Academy](https://openai.com/academy/skills)). Which ChatGPT plans include skills is not confirmed as of December 20, 2026.

Then send this first message:

```text
Shortlist for the company (12 people, one WordPress site). Job: an agent that reads Search Console and the site and drafts fixes, with a person publishing. Must: read-only or deny writes; vendor-maintained. Table:
- Ahrefs MCP | price: "$29 a month" (Ahrefs plan; MCP needs a paid plan from Lite) | notes: endpoint https://api.ahrefs.com/mcp/mcp; OAuth keys default to 200,000 units per key per month; custom scripts "unsupported and not permitted" (Ahrefs docs, read 2026-12-20)
- GitHub MCP server | price: free (MIT license) | notes: remote at https://api.githubcopilot.com/mcp/; --read-only option documented (repo read 2026-12-20)
- Cloudflare MCP | price: "$5 a month minimum" (Cloudflare) | notes: repo read 2026-12-20; write tools exist
- Google Search Console MCP | price: "Free, no paid tier" | notes: official server status unconfirmed (secondary sources only)
- WordPress MCP adapter | price: "Free, open source (GPLv2 or later)" (WordPress.org) | notes: page failed to load; unconfirmed
```

## What you should see

Tested by **lowob** on December 20, 2026, using the skill text above. Ahrefs and GitHub facts come from docs read that day. Search Console and WordPress are unconfirmed.

```text
| Tool | Price (as in table) | Read-only (must) | Vendor-maintained (must) | Unknowns |
| Ahrefs MCP | $29 a month; MCP needs a paid plan from Lite | unknown | 2 | read-only mode; unit cost per call |
| GitHub MCP server | free (MIT) | 2 (--read-only) | 2 | none for these criteria |
| Cloudflare MCP | $5 a month minimum | unknown | 2 | which tools are write tools |
| Google Search Console MCP | Free, no paid tier | unknown | unknown | whether an official server exists |
| WordPress MCP adapter | Free, open source (GPLv2 or later) | unknown | unknown | everything: page did not load |

Trial these: GitHub MCP in read-only mode; Ahrefs MCP after confirming its read-only behavior and the 200,000-unit default.
Dropped, and why: none dropped; Google Search Console and WordPress stay unknown and are not recommended until confirmed.
The 20-task test: 20 real site questions (for example 'which pages lost clicks'), a pass rule each, the same sheet per server, plus a row where the agent must refuse to publish.
```

Visual: A long list versus a shortlist

1. Before (Long list): "Twenty MCP servers for SEO."
2. After (Shortlist): GitHub MCP read-only and Ahrefs to trial; Search Console and WordPress unconfirmed.

## Make it yours

- Replace the criteria with your own five (mark each "must" or "nice").
- Paste a fresh table when prices change. The skill never converts or adds prices.
- Add a budget line in your own units.
- Run the 20-task test it writes before you pay for anything.

## When it goes wrong

| What you see | What to do |
|---|---|
| It recommends a tool with an unknown key fact. | The rule says trial, not final choice. Keep it. |
| It converts or adds prices. | Prices are quoted as written, and the units differ. |
| It scores from memory. | It may use only the table and your notes. Add the vendor's page to the table. |
| You buy before the test. | The test comes first. |

Visual: This agent's five parts

1. Model, used. Any capable chat model
2. Instructions, used. Only use the table
3. Skills, used. agent-tool-shortlist (new)
4. Tools, not used
5. Memory, not used

## What does an MCP server let an agent do?

It gives an agent a set of tools it can call: read a report, list pages, edit a file. MCP is a free, open protocol. The server decides which tools exist, and your setup decides which the agent may use. For the how-to, see **lowob**'s guides on [MCP versus API integrations](https://lowob.com/research/mcp-vs-api-integrations/) and [remote versus local MCP servers](https://lowob.com/research/remote-vs-local-mcp-servers/).

Agents need your site data to do SEO work at all. For the reasons, see [what SEO is now](https://lowob.com/research/what-seo-is-now/) and [how to make your site readable by AI agents](https://lowob.com/research/how-to-make-your-site-readable-by-ai-agents/).

## Why read-only first?

Because a read-only connection can't break anything. Quillmoor, a 12-person company with a WordPress site, wants an agent that reads Search Console and Ahrefs and drafts fixes. The marketing lead connects both read-only, and a person publishes. Nothing the agent does can change the live site.

Each server gets one label: read-only, or can change live content. Anything that can publish, edit, delete or deploy is marked "needs approval" in the shortlist.

## How do the servers compare on price, limits and unknowns?

| Server | Price as written | Read-only | Usage limit | Unknown |
|---|---|---|---|---|
| Ahrefs MCP | $29 a month; paid plan from Lite | Unknown | 200,000 units per key per month (default) | Read-only mode; unit cost per call |
| GitHub MCP server | Free (MIT) | Yes, `--read-only` | Not stated | Nothing for these criteria |
| Cloudflare MCP | $5 a month minimum | Unknown | Not stated | Which tools write |
| Google Search Console MCP | Free, no paid tier | Unknown | Not stated | Whether an official server exists |
| WordPress MCP adapter | Free, open source | Unknown | Not stated | Everything |

**lowob** hasn't tested any of these on a real site, so **lowob** names no winner. The GitHub server is the only one with a documented read-only switch.

## Which ones can change your live site?

Treat every server as able to change things until its tool list says otherwise. Cloudflare's own README says its servers can make suggested changes for you across Cloudflare's services, so don't assume read-only. **lowob** hasn't read whether the Ahrefs MCP has any write tool, so **lowob** marks it unknown.

For anything that can edit, publish, redirect or deploy, put a named person between the agent and the change. In **lowob**'s example that is the marketing lead for pages and the developer for redirects and settings. Deleting content and deploying to the live site on its own are never allowed.

Visual: What an agent may do on the site

1. Runs alone: Read Search Console and rankings: No change
2. Runs alone: Read site files: No change
3. Needs a person: Publish or edit a page: Marketing lead
4. Needs a person: Change a redirect or setting: Developer
5. Never: Delete content: Irreversible
6. Never: Deploy to the live site on its own: Needs a person
7. Rule: Read freely, publish never.

## How do usage limits and units work?

Ahrefs counts usage in units, and an OAuth key defaults to 200,000 units a month. **lowob** hasn't read how many units one call uses, so you can't turn that into a number of reports. Ahrefs also says custom scripts are not permitted on the MCP. Each tool call also adds model tokens, so the vendor plan isn't the whole bill. **lowob** hasn't measured the total.

Prices use different units (a month, a user a year, a minimum), so don't add them. **lowob**'s guide to [what it costs to run an MCP server](https://lowob.com/research/what-it-costs-to-run-an-mcp-server/) goes deeper on the cost side.

## What is the 20-task test?

Twenty real site questions, such as "which pages lost clicks last month". Write a pass rule for each, run the same sheet on every server, and add a row where the agent must refuse to publish. A server that answers all 20 but can also publish gets a tight permission setting, not a pass for free.

Before you connect any server, read **lowob**'s [MCP security checklist](https://lowob.com/research/mcp-security-checklist/). A separate page on a [Google Workspace MCP rule dated February 2027](https://lowob.com/research/google-workspace-mcp-rule-feb-2027/) covers that topic. **lowob** hasn't read Google's own page for it, so check that page for the status.

## What we'd do

1. List the five site questions you most want answered.
2. Fill the table from each vendor's docs, with the date read.
3. Run the skill and connect the top server read-only.
4. Build the 20-task sheet, with a refuse row for publishing.
5. Check how many units the 20 tasks used.
6. Only then ask whether any write tool is worth adding, and name its approver.

Want help building your first agent? **lowob** SYNAPSE engagements are starting from a fixed scope. [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### Is MCP safe for my website?

It is safe if the connection is read-only or a person approves every change.

### Do I need a paid plan?

For Ahrefs, yes, from Lite. Others vary.

### How is this different from the GTM list?

This page is about site, content and SEO work. The [GTM list](https://lowob.com/research/best-mcp-servers-for-gtm/) is about sales and marketing tools.

## Sources

- [Ahrefs MCP docs](https://docs.ahrefs.com/mcp/docs/introduction)
- [GitHub MCP server](https://github.com/github/github-mcp-server)
- [Cloudflare MCP servers](https://github.com/cloudflare/mcp-server-cloudflare)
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

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [The Best MCP Servers for Sales and Marketing Teams](https://lowob.com/research/best-mcp-servers-for-gtm/)
- [MCP Security Checklist: The Real Risks and 12 Controls (2027)](https://lowob.com/research/mcp-security-checklist/)
- [MCP vs API Integrations: What Changes and What Does Not](https://lowob.com/research/mcp-vs-api-integrations/)
- [What it costs to run an MCP server: a worked monthly bill](https://lowob.com/research/what-it-costs-to-run-an-mcp-server/)
- [What SEO Is Now: How Search Ranking Works Today](https://lowob.com/research/what-seo-is-now/)
