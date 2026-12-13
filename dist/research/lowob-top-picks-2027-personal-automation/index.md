---
title: "lowob Top Picks 2027: Connectors and Automation for One Person"
seoTitle: "Best Personal Automation Tools for 2027: Shortcuts, Zapier, MCP"
slug: lowob-top-picks-2027-personal-automation
description: "Our 2027 picks for connecting your apps to your personal OS: phone automations, no-code connectors, self-hosted workflows, MCP servers and the free doors you already have."
pillar: Strategy
type: guide
series: 2027 Outlook
primary_query: "best personal automation tools 2027"
secondary_queries: ["apple shortcuts ai", "zapier vs n8n personal", "mcp servers for personal use", "connect apps to ai assistant"]
author: Chris Wells
status: published
dataAsOf: 2026-12-03
published: 2026-12-03
updated: 2026-12-03
related: [/research/personal-os/12-connectors-and-mcp/, /research/personal-os/13-build-your-own-connectors/, /research/lowob-top-picks-2027-ai-agents/]
---

# **lowob** top picks for 2027: connectors and automation for one person

*Updated 3 December 2026 · Next review: June 2027 · By Chris Wells*

**IN SHORT:** Most of your life connects through four doors: your assistant's built-in connectors, email forwarding (free, universal), your phone's automations, and a small number of well-maintained MCP servers. Our picks: **Apple Shortcuts** on iPhone (now buildable in plain language), **Zapier** when you need two cloud apps to talk without code, **n8n** if you'd rather self-host, and **Home Assistant** for the house. Choose MCP servers carefully: the registry is huge and most entries are tiny or abandoned.

## Key facts

| Fact | As of | Source |
|---|---|---|
| iOS 27 lets Apple Intelligence build Shortcuts from a plain-language description and adds a trigger for notifications from a chosen app | Oct 2026 | [TechRepublic](https://www.techrepublic.com/article/news-ios-27-ai-shortcuts-automations/) |
| The official MCP Registry listed 52,042 servers; 66% offered a hosted endpoint | 28 Oct 2026 | [eSEOspace](https://eseospace.com/blog/mcp-statistics/) |
| Home Assistant's MCP server integration lets an assistant such as ChatGPT or Claude see and control the home | 2026 | [Home Assistant](https://www.home-assistant.io/integrations/mcp%5Fserver/) |

## How we pick

Every pick passes the personal scorecard from [Chapter 8](/research/personal-os/08-permissions-and-scorecard/) of Build Your Personal OS in 2027. Can you see exactly what it reads? Can you export your data? Can you keep it from training on your data? Does it act outward (send, pay, cancel, share) only with your approval? Does it keep personal and work apart? A tool that can act without asking *and* won't let you leave with your data doesn't make the list, however good the demo is.


## What changed in 2026

Phone automation got an AI front end: iOS 27 lets Apple Intelligence build Shortcuts from a natural-language description and added triggers, including one that runs when a notification arrives from a chosen app ([TechRepublic](https://www.techrepublic.com/article/news-ios-27-ai-shortcuts-automations/)). MCP exploded: the official registry listed 52,042 servers in an October count, 66% with a hosted endpoint ([eSEOspace](https://eseospace.com/blog/mcp-statistics/)), and the protocol's auth and transport rules changed in a July update, so older servers may predate them ([DEV](https://dev.to/amareswer/the-mcp-registry-by-the-numbers-38nc)).

## The free doors first

**Email forwarding (start here).** Filters in Gmail, iCloud or Outlook that forward app mail to one Streams address. It's free, every assistant can read it, and it covers most apps that will never ship a connector. See [Chapter 13](/research/personal-os/13-build-your-own-connectors/).

**Your assistant's built-in connectors.** Email, calendar and files from the assistant vendor are usually the best maintained. Start read-only.

## Phone automations

**Apple Shortcuts (top pick for iPhone).** Describe the automation and let it build; then check every step. Best uses: capture notifications from apps with no other door, file receipts from photos, a daily brief note. Keep automations inward (save, file, remind), never outward without a confirmation step.

*Android:* use your phone's built-in routines or an established automation app for the same patterns.

## No-code and self-hosted connectors

**Zapier (top pick for no-code).** Connects thousands of apps and now offers agents and MCP. Good for one or two personal flows (a form to a sheet, a receipt email to a folder). Watch task limits and keep every flow in your Connectors file.

**n8n (top pick to self-host).** The same idea, running on your own machine or server, so data stays with you. A Level 3 choice; you maintain it.

## MCP servers

**Home Assistant's MCP server (top pick for the house).** An official integration lets an assistant such as ChatGPT or Claude see and control your home ([Home Assistant](https://www.home-assistant.io/integrations/mcp%5Fserver/)); a widely used community server runs locally ([PyPI](https://pypi.org/project/ha-mcp/4.14.2/)). Never give it locks, alarms or the garage.

**Filesystem and notes servers (for your core).** If your assistant can't read your core folder directly, a maintained file or notes MCP server is the next best door. Read-only.

How to choose any MCP server: who maintains it, updated since July 2026, narrowest scope, local for anything sensitive, revocable in one place.

## At a glance

| Pick | Best for | Where your data goes | Upkeep |
|---|---|---|---|
| Email forwarding | Any app that emails you | Your own inbox | Almost none |
| Built-in connectors | Email, calendar, files | The assistant vendor | Low; check scopes |
| Apple Shortcuts | iPhone automations | Stays on the phone unless a step sends it | Low |
| Zapier | No-code app-to-app | Zapier's cloud | Medium |
| n8n (self-hosted) | Full control | Your own machine | Medium to high |
| Home Assistant MCP | The house | Your home network | Medium |

![The automation picks, by upkeep.](/assets/research/top-picks-2027/lowob-top-picks-2027-personal-automation-1.svg)

*Chart: **lowob** RESEARCH.*

## How to set it up in your personal OS

1. List the apps from your life audit that have no built-in connector.
2. Route every one that sends email to a single Streams address first; it's free and covers most of them.
3. Build one phone automation for capture (a photo or scan straight to your inbox folder).
4. Only then add Zapier or n8n for the two or three flows forwarding can't do.
5. Record every door in your Connectors file with what it can read and when you added it.

## What we'd do

1. Route app mail to a Streams address this week.
2. Build one Shortcut for the app that causes the most scrambles.
3. Add Zapier or n8n only when two cloud apps truly need to talk.
4. Keep MCP servers to five to ten, each in your Connectors file.

*Disclosure: no vendor paid for a pick or a listing, and none of these links earn us a commission. If we ever work with a vendor named here, we'll say so on the pick. Prices are as published at the time of writing and change often; check before you buy.*

## Common questions

**What's the best way to connect apps to my AI assistant?**
Use the built-in connectors first, forward app emails to one address, then add phone automations. Add MCP servers or no-code tools only where those don't reach.

**Zapier or n8n?**
Zapier for no-code and no maintenance; n8n if you want it on your own machine and don't mind looking after it.

**Are MCP servers safe?**
Maintained ones with narrow scopes, run locally for sensitive data, can be. Avoid random servers you can't trace to a maintainer.

## Next move

Picks are parts, not a system. Start with [Build Your Personal OS in 2027](/research/personal-os/), build the core you own, then plug these in. To build it with us, [book **lowob** CORTEX](/contact/?offer=cortex&source=picks). It starts with a free one-hour consultation.

## Changelog
- **3 Dec 2026:** Added key facts, an at-a-glance table, a setup guide and a chart; facts rechecked.
- **3 Dec 2026:** First published.

## Sources
- [TechRepublic: iOS 27 AI Shortcuts (Oct 2026)](https://www.techrepublic.com/article/news-ios-27-ai-shortcuts-automations/)
- [eSEOspace: MCP statistics 2026](https://eseospace.com/blog/mcp-statistics/)
- [DEV: The MCP Registry by the numbers](https://dev.to/amareswer/the-mcp-registry-by-the-numbers-38nc)
- [Home Assistant: Model Context Protocol Server](https://www.home-assistant.io/integrations/mcp%5Fserver/)
- [PyPI: ha-mcp](https://pypi.org/project/ha-mcp/4.14.2/)

---