# How to connect Claude or ChatGPT to HubSpot, step by step

Source: https://lowob.com/research/how-to-connect-claude-or-chatgpt-to-hubspot/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-14
Updated: 2026-12-23
Function: Growth

> Summary: Connecting Claude to HubSpot takes five steps and ChatGPT eight, on any HubSpot plan. The steps, what each connector can change and what to lock down.

**Connecting Claude to HubSpot takes five steps and ChatGPT eight, and it works on every HubSpot plan, though HubSpot says the Claude side needs a paid Anthropic plan. A Super Admin approves the connector, each person signs in with their own HubSpot login, and the assistant can then read CRM records and create or update them, 10 at a time. Neither connector can delete anything.**

**IN SHORT:** The setup is short, and what matters is what you decide along the way: which data permissions the Super Admin grants, whether write tools ask before acting, and who is allowed to connect at all. HubSpot's own advice is to set write tools to "Needs Approval." If you do that on day one, the connector is a fast way to read the CRM with a brake on changes.

The steps below come from HubSpot's knowledge base and each assistant vendor's help center, read on December 14, 2026, with HubSpot's two setup pages read again on December 23, 2026. Menu names change, so the vendor pages are linked under Sources.

## Before starting: four things to have

| Requirement | Claude | ChatGPT | Source |
| --- | --- | --- | --- |
| HubSpot plan | All products and plans | All products and plans | HubSpot connector pages |
| Assistant plan | HubSpot says a paid Anthropic plan: Pro, Max, Team or Enterprise | HubSpot states only "an OpenAI account." Plan and region limits: Not published on HubSpot's page | HubSpot connector pages |
| Who can connect first | A Super Admin, or a user with App Marketplace Access. Everyone else needs a Super Admin to approve the connector | Same | HubSpot connector pages |
| Workspace switch | On Claude Team and Enterprise, an Owner adds the connector under Organization settings before members can use it | On Business, Enterprise and Edu, admins manage plugins in the Admin console | Claude Help Center; OpenAI Help Center |

The sources disagree on one point. Claude's own help page says web connectors are available to all users, while HubSpot's page says its connector requires a paid Anthropic subscription, and HubSpot's page is the one that governs this connector.

## Step 1: the Super Admin decides the permissions

Before anyone clicks Connect, the HubSpot Super Admin has two choices to make, since HubSpot's pages say a Super Admin can select which data permissions the connector may access and who in the account can install it.

- **Data permissions.** Start with the objects your team is going to ask about, which means contacts, companies and deals, and leave marketing email, pages and commerce objects off until you have a use for them. If you widen permissions later, HubSpot says each user has to reconnect to pick them up.
- **Sensitive Data.** This is off by default. If your account uses HubSpot's Sensitive Data settings, a Super Admin can grant the connector read-only access to those properties, but for a first setup, leave it off.
- **Who can install.** Name the people. A connector follows each person's own HubSpot permissions, so a rep only sees the records they can already see.

## Step 2a: connect Claude

From HubSpot's setup page for Claude (last updated December 18, 2026):

1. In Claude, click your profile icon, open Settings and click Customize.
2. Search for HubSpot and click Connect.
3. Log in to the HubSpot account.
4. Choose the permissions to allow, then click Connect app.
5. Claude returns to the chat with HubSpot available.

On a Team or Enterprise plan there's a step zero. Claude's help center says an Owner or Primary Owner opens Organization settings, then Connectors, then Browse connectors, selects the connector and clicks Add to your team. That doesn't give anyone access on its own, since each person still has to sign in.

## Step 2b: connect ChatGPT

From HubSpot's setup page for ChatGPT (last updated December 10, 2026):

1. In ChatGPT, click Plugins in the left sidebar.
2. Search for and select HubSpot.
3. Click Install plugin.
4. Click Continue to HubSpot.
5. Sign in with HubSpot credentials.
6. Select the HubSpot account to connect.
7. Choose the permissions to allow, then click Connect App.
8. ChatGPT reopens with the connector ready.

OpenAI's help center says the plugin directory is available across ChatGPT plans, and that what a person sees depends on plan, workspace, role and region. On Business workspaces apps are enabled by default; Enterprise and Edu admins can limit plugin use by role.

## Step 3: set write tools to ask first

This step is easy to skip, so do it before anyone starts using the connector. HubSpot's pages for both assistants recommend setting write tools to "Needs Approval" so that someone confirms a change before it's made.

- **In Claude**, on Team and Enterprise, the Owner sets this for everyone: Organization settings, Connectors, the HubSpot connector, Tools tab. Claude's labels are "Always allow," "Always ask" (previously "Needs approval") and "Blocked." Claude's help page says these settings can only narrow access and cannot be overridden by individual users.
- **In ChatGPT**, HubSpot's page says to open the HubSpot connector's tool settings and set Write tools to "Needs Approval," and it warns that with "Always allow" edits may happen without asking. OpenAI's plugin page only says connected apps remain subject to action approval requirements and doesn't describe the screen, so check the setting right after you install.

## What the connector can and cannot change

From HubSpot's two connector pages and its AI connectors page:

|  | Claude connector | ChatGPT connector |
| --- | --- | --- |
| Read | Contacts, leads, companies, deals, tickets, custom objects, marketing data, commerce data, engagement history, inbox conversations, pipelines, properties, users, teams, audit logs, call and meeting transcripts | The same families |
| Create and update | Contacts, leads, companies, deals, tickets, custom objects, campaigns, pages, blog posts, marketing emails, lists, line items, products, engagements. Pipelines; properties (create only) | Contacts, leads, companies, deals, tickets, custom objects and several marketing and activity objects |
| Read-only | Invoices, orders, carts, payments, subscriptions, conversations, users, teams, audit logs | Quotes, invoices, orders, carts, subscriptions, conversations, users, teams, audit logs |
| Delete | Nothing | Nothing |
| Bulk limit | 10 records per create or update | 10 records per create or update |
| Logged | Write actions are attributed to the user and the connector in the HubSpot Audit Log | Same |

HubSpot adds that its API usage limits apply to connector activity, that drafts of pages and posts expose only metadata, and that required properties and pipeline stage rules still apply to anything the assistant writes.

## Worked example: a 300-contact cleanup

*Illustrative task, HubSpot's stated limits.* A sales lead asks the assistant to fill in the missing industry field on 300 contacts.

- At 10 records per bulk update, that is 300 ÷ 10 = 30 batches.
- With write tools set to ask, that is 30 approvals. At roughly 20 seconds to read and approve each, 30 × 20 = 600 seconds, or 10 minutes.
- Each batch lands in the Audit Log under the user and the connector.

Those ten minutes of approvals are what it costs to see every batch before it gets written. For a job of 3,000 contacts the same arithmetic gives 300 approvals and 100 minutes, and at that point you're better off with an import file or a HubSpot workflow. The connector is built for asking questions and making small edits.

## Step 4: test, then widen

1. Ask three read questions with known answers, such as the number of open deals in one pipeline, and compare with HubSpot.
2. Ask for one small change on a test record and confirm the approval prompt appears.
3. Open the HubSpot Audit Log and find the change.
4. Only then add people or permissions.

To disconnect: in Claude, open HubSpot in your connector settings and choose Disconnect. In ChatGPT, Plugins, HubSpot, the three-dot menu, Uninstall.

## What to keep in mind about data

HubSpot's AI connectors page describes each assistant vendor's training position as that vendor states it, and those terms sit in the assistant vendor's agreement, not HubSpot's. CRM records hold personal data about customers. This page describes what the vendors' documentation says; it is not legal or privacy advice, and whether a given connection fits a company's own privacy notices and contracts is a question for its own counsel.

Developers have a second route, HubSpot's remote MCP server at mcp.hubspot.com, which any MCP client that supports OAuth with PKCE can use, and you create it under Development, MCP Connectors in HubSpot. For everyone else, the connectors above are the simpler path. [The best MCP servers for small business](https://lowob.com/research/best-mcp-servers-for-small-business/) compares it with the servers for email, accounting, files and support.

## Common questions

### Can Claude or ChatGPT delete HubSpot records?

No. HubSpot's connector pages for both assistants list no delete action for any object, and its AI connectors page says connectors do not support delete actions. Both can create and update contacts, companies, deals, tickets and several marketing records.

### Does connecting an AI assistant to HubSpot cost extra?

HubSpot lists the connectors under all products and plans, and its developer page says every seat includes access from AI tools at no additional cost. The assistant's subscription is separate: HubSpot's Claude page says a paid Anthropic plan is required.

### Does the assistant train on HubSpot data?

HubSpot's AI connectors page, updated December 1, 2026, says Anthropic does not use shared HubSpot data for training except in certain instances such as an opt-in, and that for ChatGPT it depends on the plan: Business, Enterprise and Education data is not used for training.

## Next move

Before connecting, have the Super Admin write down three lines: which objects the connector may read, who may install it, and that write tools ask first. Then run the four-step test on one person's account.

HubSpot is usually only one of several systems an assistant ends up connected to. A **lowob** SYNAPSE audit lists every tool, seat and connector a team runs, what each connection can change and what it costs, and the [HubSpot review](https://lowob.com/synapse/tools/hubspot/) has current seat prices. **lowob** SYNAPSE audit: starting from $1,000, set by scope on a free one-hour consultation.

[Book **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [HubSpot Knowledge Base: Set up and use the HubSpot connector for Claude](https://knowledge.hubspot.com/integrations/set-up-and-use-the-hubspot-connector-for-claude) (last updated December 18, 2026), accessed December 23, 2026
- [HubSpot Knowledge Base: Set up and use the HubSpot connector for ChatGPT](https://knowledge.hubspot.com/integrations/connect-your-hubspot-account-to-chatgpt) (last updated December 10, 2026), accessed December 23, 2026
- [HubSpot Knowledge Base: AI connectors](https://knowledge.hubspot.com/integrations/frequently-asked-questions-ai-connectors) (last updated December 1, 2026), accessed December 14, 2026
- [HubSpot Developers: MCP](https://developers.hubspot.com/mcp), accessed December 14, 2026
- [Claude Help Center: Use connectors to extend Claude's capabilities](https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities), accessed December 14, 2026
- [OpenAI Help Center: Plugins in ChatGPT](https://help.openai.com/en/articles/20001256-plugins-in-chatgpt), accessed December 14, 2026

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). How to connect Claude or ChatGPT to HubSpot, step by step. **lowob**. Published December 14, 2026, updated December 23, 2026. [https://lowob.com/research/how-to-connect-claude-or-chatgpt-to-hubspot/](https://lowob.com/research/how-to-connect-claude-or-chatgpt-to-hubspot/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.
