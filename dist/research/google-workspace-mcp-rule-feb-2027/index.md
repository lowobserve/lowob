# Google's Feb 1 Workspace Rule: What AI Notetakers and Agents Must Change

Source: https://lowob.com/research/google-workspace-mcp-rule-feb-2027/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-11-29
Updated: 2026-12-08
Function: Strategy

> Summary: From Feb 1, 2027, AI tools reading Gmail, Calendar or Drive must use Google's Workspace MCP servers or CLI. Billing starts Apr 1. A Q1 plan.

<section id="answer">

**From February 1, 2027, AI agents and similar tools that read or act on Google Workspace data must go through Google's Workspace MCP servers or the Workspace command-line tool, under a new Workspace AI Tools Addendum.** The free tier is capped at 5,000 requests a day per project per product, and billing for heavier use starts April 1, 2027.

</section>

**IN SHORT:** If your product reads a customer's Gmail, Calendar or Drive, Q1 now includes an integration change and possibly a new cost line. Notetakers, sales assistants and enterprise search tools are the most exposed. Start the migration in December.

## Key facts

| | |
|---|---|
| MCP servers available | Gmail, Calendar, Drive, Docs, Sheets, Slides, Chat, Tasks |
| Rule starts | February 1, 2027 |
| Free tier | Standard: 5,000 requests per day per project per product |
| Billing starts | April 1, 2027 |
| Charged from first request | Scaled tier Gmail, Calendar and Drive MCP use |
| Governing terms | Workspace AI Tools Addendum |

![Key numbers: Gmail, Calendar, Drive, Docs, Sheets, Slides, Chat, Tasks; February 1, 2027; Standard: 5,000 requests per day per project per product; April 1, 2027](https://lowob.com/assets/research/visuals/google-workspace-mcp-rule-feb-2027-at-a-glance.svg)

*Chart: **lowob** RESEARCH. Source: the key facts in this piece.* [Link to this chart](#figure-1)

An MCP server is a standard connector, built on the Model Context Protocol, that lets an AI tool read and act on an app's data with defined permissions.

## Who is affected

| Product type | Exposure |
|---|---|
| AI notetakers that read calendars and join meetings | High: Calendar access plus volume |
| Sales and inbox assistants | High: Gmail read and write at volume |
| Enterprise search and context platforms | High: Drive and Docs indexing |
| Agents that schedule or send for a user | Medium to high |
| Tools that only use Google sign-in | Low: sign-in alone doesn't read data |

## What changes in practice

1. **Integration path.** Direct REST integrations that power AI features move to MCP or the CLI.
2. **Cost.** At volume, Workspace access becomes a metered cost. Model it per customer before April.
3. **Visibility.** Google sees which agents touch its customers' data and how much. Expect admin controls to follow.
4. **Sales.** Buyers' IT teams will ask whether you're on the official connectors. "Yes, since January" is a better answer than "we're working on it."

## A Q1 plan

| When | Do |
|---|---|
| December | Inventory every Workspace call by product and daily volume. Read the addendum. |
| Early January | Build against the MCP servers in staging. Work out your tier. |
| Mid January | Migrate customers in waves. Tell them what's changing. |
| February 1 | Old paths off for AI features. |
| March | Model the April bill per customer. Decide whether to absorb or pass on the cost. |

## Where the notetaker ranking stands

Each tool in the [AI notetakers ranking](https://lowob.com/research/top-5-ai-notetakers-for-decision-capture/) is being checked against the change, and that page will be updated by mid-January.

## Common questions

### Which Workspace apps have MCP servers?

Eight: Gmail, Calendar, Drive, Docs, Sheets, Slides, Chat and Tasks.

### What's the free limit?

The Standard tier allows 5,000 requests a day per project per product.

### When does billing start?

April 1, 2027. Heavy Scaled tier REST use is charged above daily free allowances, and Scaled tier Gmail, Calendar and Drive MCP use is charged from the first request.

### Does this affect tools that only use Google sign-in?

Sign-in alone doesn't read Workspace data. The rule is about tools that read or act on Gmail, Calendar, Drive and the other apps.

### Is the February 1 date firm?

It's the date in Google's addendum. Secondary reports disagree on when agents still calling REST directly are cut to Standard limits, so check Google's own table before you commit.

On the calendar · **groundcontrol**

- Nov 30, 2026 [AWS re:Invent](https://lowob.com/research/ground-control/events/#aws-re-invent) Event

[See every date →](https://lowob.com/research/ground-control/)

## Next move

Count your daily Workspace requests per customer this week. That number decides your tier and your April bill.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)

[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [Google Workspace developers: quota and usage tiers](https://developers.google.com/workspace/guides/quota-usage-tiers)

*Last checked November 28, 2026. Written by Chris Wells, **lowob**.*

## Changelog

- Nov 29, 2026: First published.
