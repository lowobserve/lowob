# Google Moves AI Agents Onto Its Own Workspace Connectors on February 1

Source: https://lowob.com/news/google-workspace-mcp-servers-feb-2027/
Publisher: lowob (https://lowob.com/)
Published: 2026-11-29
Updated: 2026-12-23

> Summary: From February 1, 2027, outside AI agents that read Gmail, Calendar or Drive must use Google's MCP servers or its CLI. Heavier use is billed from April 1.

**IN SHORT:** From February 1, 2027, outside AI agents that read Gmail, Calendar or Drive must go through Google's MCP servers or its CLI. Agents a company runs for its own use can be exempt if a Workspace administrator certifies them. Heavier use is billed from April 1.

![Steps: Inventory every Workspace API call your product makes, by product and volume.; Work out which tier that traffic falls into and price the April bill.; Put the MCP migration on the Q1 roadmap now.; Tell customers what's changing before a competitor does.](https://lowob.com/assets/news/visuals/google-workspace-mcp-servers-feb-2027-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the steps in this piece.*

## What happened

Google made nine Workspace MCP servers generally available: Gmail, Calendar, Drive, Docs, Sheets, Slides, Chat, Tasks and People. An MCP server is a standard connector that lets an AI tool read and act on an app's data. Under a new Workspace AI Tools Addendum, agents and similar tools that touch Workspace data must use these servers or the Workspace command-line tool from February 1, 2027. The free Standard tier allows 5,000 requests a day per project per product. From April 1, heavy Scaled tier use is billed, and Scaled tier Gmail, Calendar and Drive MCP calls are charged from the first request.

## Why it matters

The company holding the data is now setting the terms for how agents get in. If you sell a notetaker, a sales assistant or an enterprise search tool that reads a customer's inbox or calendar, your integration, your costs and possibly your pricing change in Q1. Google also gets a clean view of which agents touch its customers' data and how much.

To see whether the free tier is enough, divide it by what one user does in a day. [**lowob**'s guide to the rule](https://lowob.com/research/google-workspace-mcp-rule-feb-2027/) uses a notetaker that makes 20 Calendar requests per user per day, so 5,000 requests cover 250 users. That's 250 across all your customers in the project, because the cap applies per project and not per customer. Google also counts some MCP tools as several requests, so if each of those calls counts as two, you're down to 125. Pick your busiest customer, measure a normal weekday and do the sum with that. If you're under half the cap, stay on Standard and spend the time on the migration. If you're over it, know that moving to Scaled removes the free MCP allowance for that project, so Gmail, Calendar and Drive calls are charged from the first one starting April 1.

## What lowob would do

1. Inventory every Workspace API call your product makes, by product and volume.
2. Work out which tier that traffic falls into and price the April bill.
3. Put the MCP migration on the Q1 roadmap now. Late January is too late.
4. Tell customers what's changing before a competitor does.

## If you already know this

If your agent still calls Google's REST APIs directly, February 1 is the date that matters. [Google's tiers page](https://developers.google.com/workspace/guides/quota-usage-tiers), last updated December 9, 2026, says outside agents that do that are held to Standard limits from then, whatever tier they pay for. April 1 is when billing and wider quota enforcement begin.

## Go deeper

- [Google Workspace Feb 1 Rule for AI Notetakers](https://lowob.com/research/google-workspace-mcp-rule-feb-2027/)
- [The Best MCP Servers for Sales and Marketing Teams](https://lowob.com/research/best-mcp-servers-for-gtm/)
- [Build your AI stack](https://lowob.com/synapse/builder/) with the **lowob** SYNAPSE stack builder
- [How to connect an AI assistant to Google Workspace safely](https://lowob.com/research/how-to-connect-an-ai-assistant-to-google-workspace-safely/)

## Sources

- [Google Workspace developers: quota and usage tiers](https://developers.google.com/workspace/guides/quota-usage-tiers)

*Checked November 28, 2026. Written by **lowob** NEWSDESK.*
