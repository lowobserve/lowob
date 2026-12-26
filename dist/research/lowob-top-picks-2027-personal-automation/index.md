# lowob top picks for 2027: connectors and automation for one person

Source: https://lowob.com/research/lowob-top-picks-2027-personal-automation/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-03
Updated: 2026-12-23
Function: Strategy

> Summary: The 2027 picks for connecting apps to a personal OS: Apple Shortcuts, Zapier, n8n, Home Assistant, carefully chosen MCP servers and free doors like email.

*Updated December 23, 2026 · Next review: June 2027*

**IN SHORT:** Most of your life connects through four doors, which are your assistant's built-in connectors, email forwarding (free, universal), your phone's automations and a small number of well-maintained MCP servers. The picks are **Apple Shortcuts** on iPhone (now buildable in plain language), **Zapier** when you need two cloud apps to talk without code (free for 100 tasks a month, then from $19.99 a month billed annually), **n8n** if you'd rather self-host (free, or from €20 a month billed annually for the cloud version) and **Home Assistant** for the house. Prices are from the **lowob** [Zapier](https://lowob.com/cortex/tools/zapier/) and [n8n](https://lowob.com/cortex/tools/n8n/) reviews, checked December 14, 2026. Be careful choosing MCP servers, since the registry is huge and a lot of what's in it isn't kept up.

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| iOS 27 lets Apple Intelligence build Shortcuts from a plain-language description and adds a trigger for notifications from a chosen app | Oct 2026 | [TechRepublic](https://www.techrepublic.com/article/news-ios-27-ai-shortcuts-automations/) |
| The official MCP Registry listed 52,042 servers; 66% offered a hosted endpoint | Oct 28, 2026 | [eSEOspace](https://eseospace.com/blog/mcp-statistics/) |
| Home Assistant's MCP server integration lets an assistant such as ChatGPT or Claude see and control the home | 2026 | [Home Assistant](https://www.home-assistant.io/integrations/mcp%5Fserver/) |

## How the picks are made

The picks are judged against the personal scorecard from [Chapter 8](https://lowob.com/research/personal-os/08-permissions-and-scorecard/) of Build Your Personal OS in 2027. It asks whether you can see exactly what a tool reads, whether you can get your data out and stop it training on that data, and whether it keeps personal and work apart. It also asks whether it waits for your approval before it sends, pays, cancels or shares anything. One that acts without asking and won't let you leave with your data is out, however good the demo is.

## What changed in 2026

Phone automation got an AI front end this year. iOS 27 lets Apple Intelligence build Shortcuts from a natural-language description and added triggers, including one that runs when a notification arrives from a chosen app ([TechRepublic](https://www.techrepublic.com/article/news-ios-27-ai-shortcuts-automations/)). MCP also exploded, with the official registry listing 52,042 servers in an October count, 66% of them with a hosted endpoint ([eSEOspace](https://eseospace.com/blog/mcp-statistics/)). An earlier count, from September 10, covered 30,375 unique servers and found that 62% had only ever published one version and about 36% had no update in three months or more, or no date to check ([DEV](https://dev.to/amareswer/the-mcp-registry-by-the-numbers-38nc)). The protocol's auth and transport rules changed in a July update, so older servers may predate them ([DEV](https://dev.to/amareswer/the-mcp-registry-by-the-numbers-38nc)).

## The free doors first

**Email forwarding (start here for apps with no connector).** Set up filters in Gmail, iCloud or Outlook that forward app mail to one dedicated email address, which the series calls Streams. It's free, every assistant can read it, and it covers most apps that will never ship a connector. See [Chapter 13](https://lowob.com/research/personal-os/13-build-your-own-connectors/).

**Your assistant's built-in connectors.** The email, calendar and file connectors from your assistant's vendor are usually the best maintained. Start them as read-only.

## Phone automations

**[Apple Shortcuts](https://lowob.com/cortex/tools/apple-shortcuts/) (top pick for iPhone).** You describe the automation, let it build it, and then check every step. It's at its best capturing notifications from apps with no other door, filing receipts from photos and writing a daily brief note. Keep your automations pointed inward (save, file, remind), and never let one act outward without a confirmation step.

On Android, you can run the same patterns with your phone's built-in routines or an established automation app.

## No-code and self-hosted connectors

**[Zapier](https://lowob.com/cortex/tools/zapier/) (top pick for no-code).** It connects thousands of apps and now offers agents and MCP, and it's good for one or two personal flows, like a form to a sheet or a receipt email to a folder. Watch your task limits. Zapier counts each action as a task, so saving three receipt emails a day is about 90 tasks a month and fits in the free 100, but the free plan stops at two steps. If you want the same email to update a sheet as well, that's Professional, at $239.88 a year. Zapier's [rate page](https://zapier.com/pricing/rates) shows MCP tool calls as free for a limited time, and a third-party tracker has that ending at noon Eastern on January 5, 2027, when each call starts using one task ([UsagePricing](https://www.usagepricing.com/blueprint/activity/zapier-2026-12-02-mcp-tool-call-rate-cut)). Keep every flow in your Connectors file.

**[n8n](https://lowob.com/cortex/tools/n8n/) (top pick to self-host).** It's the same idea running on your own machine or server, so your data stays with you, and it counts a whole run once however many steps it has, which makes it the one to compare when a Zapier flow grows past two steps. Treat it as a Level 3 choice, since you're the one maintaining it.

## MCP servers

**Home Assistant's MCP server (top pick for the house).** It's an official integration that lets an assistant such as ChatGPT or Claude see and control your home ([Home Assistant](https://www.home-assistant.io/integrations/mcp%5Fserver/)), and there's also a community server that runs locally ([PyPI](https://pypi.org/project/ha-mcp/4.14.2/)). The official one has two sets of tools. Use the one called Device control, which only reaches devices you've exposed, and turn the Home Assistant set off, because it's on by default and can reach everything. Never give it locks, alarms or the garage. The server is free, but a cloud assistant has to reach your home over the internet, and Home Assistant Link does that for $65 a year ([review](https://lowob.com/cortex/tools/home-assistant-mcp-server/), checked December 23, 2026).

**Filesystem and notes servers (for your core).** If your assistant can't read your core folder directly, the next best door is a maintained file or notes MCP server, set to read-only.

Before you choose any MCP server, check who maintains it and that it's been updated since July 2026. Give it the narrowest scope, run it locally for anything sensitive and make sure you can revoke it in one place.

It also helps to know where each pick stands on training before you connect anything. n8n's privacy policy says it doesn't use personal data to train AI models, and if you self-host, your workflow data stays on your own server. Zapier's data privacy page doesn't say either way, and Apple's Shortcuts guide doesn't cover it. With Home Assistant, whatever your assistant reads falls under that assistant's terms, so the setting to check is the assistant's own. A simple rule is to use forwarding or Shortcuts for anything about health, money or children, self-host n8n if a flow has to touch it, and leave Zapier for things you wouldn't mind a vendor holding, such as form entries and receipts.

## At a glance

| Pick | Best for | Where your data goes | Upkeep |
| --- | --- | --- | --- |
| Email forwarding | Any app that emails you | Your own inbox | Almost none |
| Built-in connectors | Email, calendar, files | The assistant vendor | Low; check scopes |
| Apple Shortcuts | iPhone automations | Stays on the phone unless a step sends it | Low |
| Zapier | No-code app-to-app | Zapier's cloud | Medium |
| n8n (self-hosted) | Full control | Your own machine | Medium to high |
| Home Assistant MCP | The house | Your home network, plus the assistant's vendor if it runs in the cloud | Medium |

![The automation picks, by upkeep.](https://lowob.com/assets/research/top-picks-2027/lowob-top-picks-2027-personal-automation-1.svg)

*Chart: **lowob** RESEARCH.*

## How to set it up in your personal OS

1. Start by listing the apps from your life audit that have no built-in connector.
2. Send every one of them that emails you to a single Streams address first, which is free and covers most of them.
3. Build one phone automation for capture, such as a photo or scan that goes straight to your inbox folder.
4. Only then should you add Zapier or n8n, for the two or three flows forwarding can't do.
5. Record every door in your Connectors file, noting what it can read and when you added it.

## What lowob would do

1. Route app mail to a Streams address this week.
2. Build one Shortcut for the app that causes the most scrambles.
3. Add Zapier or n8n only when two cloud apps truly need to talk.
4. Keep MCP servers to five to ten, and list each one in your Connectors file.

*Reviews are editorial. Any future work with a vendor named here will be disclosed on the pick. Prices are dated and change often; check the vendor's page before you buy.*

## Common questions

### What's the best way to connect apps to my AI assistant?

Use four doors, in order. Start with your assistant's built-in connectors for email, calendar and files, set to read-only. Next, forward app emails to one Streams address, which is free and covers most apps that will never ship a connector, and then add phone automations. MCP servers or no-code tools are only for what those don't reach.

### Zapier or n8n?

Go with Zapier if you want no-code and no maintenance. It connects thousands of apps, now offers agents and MCP, and suits one or two personal flows, though task limits apply. Go with n8n if you want it on your own machine or server so your data stays with you, and you don't mind looking after it. Either way, only add one when two cloud apps truly need to talk.

### Are MCP servers safe?

They can be, if they're maintained, narrowly scoped and run locally for sensitive data. Before adding one, check who maintains it, that it has been updated since the July 2026 change to the protocol's auth and transport rules, that its scope is the narrowest available and that you can revoke it in one place. Avoid any server you can't trace to a maintainer.

### How many MCP servers should I use?

Five to ten, each recorded in your Connectors file with what it can read and when you added it. More isn't better, because the official MCP Registry listed 52,042 servers in an October 2026 count, and an earlier count that September found 62% had only ever published one version. For the house, the pick is Home Assistant's MCP server, and you should never give it locks, alarms or the garage.

### Can Apple Shortcuts build automations from a description?

Yes. With iOS 27, Apple Intelligence can build Shortcuts from a plain-language description, and there's a new trigger for notifications from a chosen app. Check every step it builds. It's good for capturing notifications from apps with no other door, filing receipts from photos and writing a daily brief note. Keep automations inward, never outward without a confirmation step.

## Next move

Picks are parts. You assemble the system. Start with [Build Your Personal OS in 2027](https://lowob.com/research/personal-os/), build the core you own, then plug these in. To have it built with you, [book **lowob** CORTEX](https://lowob.com/contact/?offer=cortex&source=picks). It starts with a free one-hour consultation.

## Changelog

- December 23, 2026: Corrected the Home Assistant advice, since its wider tool set is on by default, and added what Zapier's free plan covers.
- December 23, 2026: Added sources for the Zapier and n8n prices and the MCP server counts, and corrected where Home Assistant data goes when the assistant runs in the cloud.
- **Dec 14, 2026:** Common questions expanded to five, answered from this page, with FAQ structured data.
- **Dec 3, 2026:** Added key facts, an at-a-glance table, a setup guide and a chart; facts rechecked.
- **Dec 3, 2026:** First published.

## Sources

- [TechRepublic: iOS 27 AI Shortcuts (Oct 2026)](https://www.techrepublic.com/article/news-ios-27-ai-shortcuts-automations/)
- [eSEOspace: MCP statistics 2026](https://eseospace.com/blog/mcp-statistics/)
- [DEV: The MCP Registry by the numbers](https://dev.to/amareswer/the-mcp-registry-by-the-numbers-38nc)
- [Home Assistant: Model Context Protocol Server](https://www.home-assistant.io/integrations/mcp%5Fserver/)
- [PyPI: ha-mcp](https://pypi.org/project/ha-mcp/4.14.2/)

---

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). **lowob** top picks for 2027: connectors and automation for one person. **lowob**. Published December 3, 2026, updated December 23, 2026. [https://lowob.com/research/lowob-top-picks-2027-personal-automation/](https://lowob.com/research/lowob-top-picks-2027-personal-automation/)

BibTeX

```
@online{lowob2026lowobtoppicksfor2027conn,
  author = {{lowob RESEARCH}},
  title = {lowob top picks for 2027: connectors and automation for one person},
  organization = {lowob},
  date = {2026-12-03},
  url = {https://lowob.com/research/lowob-top-picks-2027-personal-automation/}
}
```

Using a chart? Each chart has its own link (for example https://lowob.com/research/lowob-top-picks-2027-personal-automation/#figure-1). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.
