# Google's Feb 1 Workspace Rule: What AI Notetakers and Agents Must Change

Source: https://lowob.com/research/google-workspace-mcp-rule-feb-2027/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-29
Updated: 2026-12-23
Function: Strategy

> Summary: From Feb 1, 2027, AI tools reading Gmail, Calendar or Drive must use Google's Workspace MCP servers or CLI. Billing starts Apr 1. A Q1 plan.

**From February 1, 2027, any outside AI agent or AI tool that reads or acts on a company's Google Workspace data must connect through Google's own MCP servers or its Workspace command-line tool.** The requirement sits in Google's new [Workspace AI Tools Addendum](https://workspace.google.com/terms/ai-tools/), and the date is on its [usage tiers page](https://developers.google.com/workspace/guides/quota-usage-tiers). Direct calls to the older REST APIs aren't described as switched off that day, but outside agents that keep making them are capped at the free Standard limits, whatever tier they pay for. AI tools a company builds for its own use can be exempt. The free tier is capped at 5,000 requests a day per project per product, and billing for heavier use starts April 1, 2027.

**IN SHORT:** If your product uses AI on a customer's Gmail, Calendar or Drive, your Q1 now includes an integration change and possibly a new cost. Notetakers, sales assistants and enterprise search tools are the most exposed, so start now to give yourself time to test the change before February 1.

## Key facts

|  |  |
| --- | --- |
| MCP servers available | Gmail, Calendar, Drive, Docs, Sheets, Slides, Chat, Tasks, People |
| Rule starts | February 1, 2027 |
| Free tier | Standard: 5,000 MCP requests per day per project per product. It never produces a charge; over the limit, you're slowed down |
| Billing starts | April 1, 2027, for projects that opt in to the paid Scaled tier |
| Charged from first request | Scaled tier Gmail, Calendar and Drive MCP use |
| Governing terms | [Workspace AI Tools Addendum](https://workspace.google.com/terms/ai-tools/) |
| Who is exempt | Tools a company runs inside its own Workspace, if an administrator certifies them for internal use |
| Data rules | No training models on user data. Embeddings, memory indexes and user profiles built from it can be stored for no more than 30 days. Delete it all when the tool is disconnected |

![Key numbers: Gmail, Calendar, Drive, Docs, Sheets, Slides, Chat, Tasks, People; February 1, 2027; Standard: 5,000 requests per day per project per product; billing starts April 1, 2027, for projects that opt in to the paid Scaled tier](https://lowob.com/assets/research/visuals/google-workspace-mcp-rule-feb-2027-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the key facts in this piece.*

An MCP server is a standard connector, built on the Model Context Protocol, that lets an AI tool read and act on an app's data with defined permissions. A project is the Google Cloud project that your product's connection runs in. The daily cap matters because most of your customers may share one.

## Who is affected

| Product type | Exposure |
| --- | --- |
| AI notetakers that read calendars and join meetings | High: Calendar access plus volume |
| Sales and inbox assistants | High: Gmail read and write at volume |
| Enterprise search and context platforms | High: Drive and Docs indexing |
| Agents that schedule or send for a user | Medium to high: fewer calls, but they write as well as read |
| Tools that only use Google sign-in | Low: sign-in alone doesn't read data |
| AI tools a company builds for its own staff | Low: internal use can stay on the direct API once a Workspace administrator certifies it |

## What changes in practice

1. **Integration path.** If AI in your product calls Google's APIs directly (the REST route), move that traffic over to MCP or the command-line tool. The addendum requires it, and Google's tiers page says outside agents still calling REST directly are held to Standard limits from February 1, whatever tier they pay for. So treat the cap as what happens if you're late, and not as a second option.
2. **Cost.** Google expects fewer than 1% of active Workspace developers to need the paid Scaled tier. If you're one of them, know the catch, which is that joining removes your free MCP allowance, and Gmail, Calendar and Drive calls through MCP are charged from the first request.
3. **Data handling.** You can't use Workspace user data to train or fine-tune models or to build evaluation sets, and you can't keep it once the tool is disconnected or its access is revoked. Embeddings, memory indexes and user profiles built by an AI agent can be stored for 30 days at most, so check your own retention settings against the addendum.
4. **Sales.** Your buyers' IT teams will ask whether you're on the official connectors, and "Yes, since January" is a better answer than "we're working on it."

### Will you fit in the free tier?

Here's a sum to illustrate it. Say your notetaker makes 20 Calendar requests per user per day, and 5,000 divided by 20 is 250 users. The cap is per project and not per customer, so that's 250 users across all your customers in that project. Google also counts some MCP tools as several requests, so measure your real traffic before you trust the estimate.

## A Q1 plan

| When | Do |
| --- | --- |
| Now | Inventory every Workspace call by product and daily volume. Mark which ones AI triggers. Read the [addendum](https://workspace.google.com/terms/ai-tools/). |
| Early January | Build against the MCP servers in staging. Work out whether you fit in Standard. |
| Mid January | Migrate customers in waves. Tell them what's changing. |
| February 1 | Direct REST calls off for AI features. |
| March | Model the April bill per customer. Decide whether to absorb or pass on the cost. |

## Where the notetaker ranking stands

The order in the [AI notetakers ranking](https://lowob.com/research/top-5-ai-notetakers-for-decision-capture/) hasn't changed because of this rule, and Granola is still first. Four of the five (Granola, Fireflies.ai, Fathom and Circleback) are outside tools, so before you buy or renew one, ask the vendor in writing whether its Calendar and Drive connections run on Google's MCP servers, and whether April's billing changes your price. The fifth, Google Meet with Gemini notes, is Google's own product, so it isn't an outside tool in the first place.

Related research: [How to connect an AI assistant to Google Workspace safely](https://lowob.com/research/how-to-connect-an-ai-assistant-to-google-workspace-safely/).

## Common questions

### Which Workspace apps have MCP servers?

Nine: Gmail, Calendar, Drive, Docs, Sheets, Slides, Chat, Tasks and People.

### What's the free limit?

The Standard tier allows 5,000 requests a day per project per product.

### When does billing start?

April 1, 2027, and only for projects on the Scaled tier. Heavy REST use is charged above daily free allowances, while Gmail, Calendar and Drive use through MCP is charged from the first request. The Standard tier stays free.

### Does this affect tools that only use Google sign-in?

Signing in with Google doesn't by itself read any Workspace data. The rule is about tools that read or act on Gmail, Calendar, Drive and the other apps.

### Does it cover AI tools we build for our own company?

Not necessarily. Google says internal agent use doesn't have to go through MCP. The addendum exempts tools that a Workspace administrator has certified under its internal-use exception, so ask yours to do that before February 1.

### Is the February 1 date firm?

It's the date on Google's [usage tiers page](https://developers.google.com/workspace/guides/quota-usage-tiers), which says external agents must use MCP or the command-line tool, and that agents still calling REST directly are held to Standard Tier limits from February 1, 2027. The addendum doesn't show a start date of its own. Google last changed it on December 21, 2026, so read the current version before you commit to a plan.

## Next move

Count your daily Workspace requests per project this week, and mark the ones an AI feature triggers. That number tells you whether you fit in the free tier. If you want help mapping the connections, [**lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse) starts with a free one-hour call, and the audit is from $1,000.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [Google Workspace developers: quota and usage tiers](https://developers.google.com/workspace/guides/quota-usage-tiers)
- [Google: Workspace AI Tools Addendum](https://workspace.google.com/terms/ai-tools/)
- [Google Workspace developers: configure MCP servers](https://developers.google.com/workspace/guides/configure-mcp-servers)

Addendum and usage tiers page last checked December 23, 2026. MCP setup page last checked November 28, 2026. Written by **lowob** RESEARCH.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Google's Feb 1 Workspace Rule: What AI Notetakers and Agents Must Change. **lowob**. Published November 29, 2026, updated December 23, 2026. [https://lowob.com/research/google-workspace-mcp-rule-feb-2027/](https://lowob.com/research/google-workspace-mcp-rule-feb-2027/)

BibTeX

```
@online{lowob2026googleworkspacemcprulefe,
  author  = {{lowob RESEARCH}},
  title   = {Google's Feb 1 Workspace Rule: What AI Notetakers and Agents Must Change},
  organization = {lowob},
  date    = {2026-11-29},
  urldate = {2026-11-29},
  url     = {https://lowob.com/research/google-workspace-mcp-rule-feb-2027/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Said where the notetaker ranking stands, and which of its five tools the rule applies to.
- December 23, 2026: Explained what happens to direct REST calls after February 1, and noted that Google updated the addendum on December 21, 2026.
- Nov 29, 2026: First published.
