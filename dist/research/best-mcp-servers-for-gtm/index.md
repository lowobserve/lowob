# The Best MCP Servers for Sales and Marketing Teams

Source: https://lowob.com/research/best-mcp-servers-for-gtm/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-11-29
Updated: 2026-12-08
Function: Growth

> Summary: The official MCP servers worth connecting first for sales and marketing: CRM, inbox, ads and notes, with scopes, auth, cost and Google's Feb 1, 2027 rule.

<section id="answer">

**The best MCP servers for sales and marketing are the official ones for the systems you already live in: Google Workspace for email and docs, HubSpot or Salesforce for CRM, Meta and Google Ads for paid media, Gong for calls, Slack and Notion for team notes.** Connect read-only first, then add write access one tool at a time.

</section>

**IN SHORT:** An MCP server is the adapter that lets an AI assistant read and act inside one app. Official servers now exist for most go-to-market tools, they use OAuth, and they act within your existing permissions. The risk is write access, so the permissions you grant matter more than which server you pick.

This review is based on vendor documentation as of November 2026. No server was run against a live account for this page; "How to test it" describes the test.

## Key facts

| | |
|---|---|
| Google Workspace GA MCP servers | 9: Gmail, Drive, Docs, Sheets, Slides, Calendar, Chat, Tasks, People (plus 2 in developer preview) |
| Google's agent rule | From Feb 1, 2027, agents must use Workspace MCP servers or the Workspace CLI for Workspace data |
| Google Standard Tier cap | 5,000 requests per day, per project, per product for the GA MCP servers, no billing account needed (from Nov 24, 2026) |
| Google MCP billing | Scaled Tier: Gmail, Calendar and Drive MCP billed from the first request, from Apr 1, 2027 |
| Gong MCP server | Read-only, any Gong plan |
| Notion legacy SSE endpoint | Shuts down Feb 23, 2027; switch to `mcp.notion.com/mcp` |
| Saved approvals (Google) | Expire after 90 days |
| Last checked | November 28, 2026 |

![Key numbers: 9: Gmail, Drive, Docs, Sheets, Slides, Calendar, Chat, Tasks, People (plus 2 in developer preview); From Feb 1, 2027, agents must use Workspace MCP servers or the Workspace CLI for Workspace data; 5,000 requests per day, per project, per product for the GA MCP servers; Scaled Tier: Gmail, Calendar and Drive MCP billed from the first request, from Apr 1, 2027](https://lowob.com/assets/research/visuals/best-mcp-servers-for-gtm-at-a-glance.svg)

*Chart: **lowob** RESEARCH. Source: the key facts in this piece.* [Link to this chart](#figure-1)

## What is an MCP server, in one paragraph?

The Model Context Protocol is an open standard for connecting AI assistants to tools. An MCP server exposes an app's actions (search contacts, draft an email, pull a report) as tools the assistant can call. The assistant is the client; the app's server decides what it's allowed to do. The explainer on [the Model Context Protocol](https://lowob.com/research/what-is-the-model-context-protocol/) goes deeper, and [MCP vs API integrations](https://lowob.com/research/mcp-vs-api-integrations/) covers when you'd still build a plain integration.

## Which MCP servers should a GTM team connect first?

| App | Official or community | Read scope | Write scope | Auth | Cost | lowob score |
|---|---|---|---|---|---|---|
| **Google Workspace** (Gmail, Drive, Docs, Sheets, Slides, Calendar, Chat, Tasks, People) | Official, Google-hosted | Search and read mail, files, docs, sheets, events, chats, profiles | Draft email, create tasks, update files; sensitive actions prompt for approval | OAuth 2.0; client flagged for an AI-powered agent | Standard Tier free (5,000 requests a day per product); Scaled Tier billed | 5/5 |
| **HubSpot** | Official, remote (`mcp.hubspot.com`) | Contacts, companies, deals, tickets and more | Create and update records | OAuth, handled by the AI client | Not stated | 4/5 |
| **Salesforce Hosted MCP** | Official, hosted | Records, with field-level security and sharing rules | Create, update, delete records; custom Apex, Flows as tools | Per-user OAuth 2.0 with PKCE; External Client App | Flex Credits; usage may be billed | 4/5 |
| **Meta Ads** | Official, remote (`mcp.facebook.com/ads`) | Performance reports, catalog issues, signal health, tests, activity log | Create and edit campaigns, ad sets, ads; catalogs; A/B and lift tests | OAuth via Facebook Login for Business, or a user access token | Not stated | 4/5 |
| **Google Ads** | Official (Google docs), local or self-hosted remote | Accounts, GAQL searches, metadata | Assets, video uploads, labels only, with propose-and-confirm; read-only mode | OAuth 2.0; Cloud project needs production access | Not stated; remote runs on your Cloud Run | 4/5 |
| **Gong** | Official | Calls, transcripts, AI insights, CRM account and deal IDs | None | Gong sign-in; admin-installed client ID option | Any Gong plan | 5/5 |
| **Slack** | Official (`mcp.slack.com/mcp`) | Messages, files, channels, canvases, lists | Send, schedule and draft messages; canvases; files; lists | OAuth user tokens via a registered Slack app | Not stated | 4/5 |
| **Notion** | Official, hosted (`mcp.notion.com/mcp`) | Search, query data sources, connected-source search on Business and up (with Notion AI) | Create and update pages, comments, uploads up to 20 MiB | OAuth; MCP tokens on Business and Enterprise | Every plan; some tools Business and up | 4/5 |

**Scoring (5 points):** one point each for (1) official and vendor-hosted, (2) OAuth that inherits the user's existing permissions, (3) a way to limit writes (read-only mode, approvals or minimal scopes), (4) admin visibility (approval or audit logs), and (5) clear, published cost. Most lose the cost point because the vendor doesn't state one. Google Ads loses the hosting point because you run it yourself, locally or on your own Cloud Run. Gong gets full marks for being read-only by design, which makes it the safest first connection for a sales team.

Community-built servers also turn up on GitHub and PyPI for several of these apps. Use one only where no official server covers the job, and only after reading its code.

## What is Google's February 1, 2027 rule?

From February 1, 2027, Google says AI agents or similar tools that get Workspace data must use the Workspace MCP servers or the Google Workspace CLI. That's about nine weeks from when this was checked. Agents that call the REST APIs directly are capped at Standard Tier quotas, regardless of the tier you picked. The Workspace AI Tools Addendum also takes effect that day.

The dates around it matter for budgeting:

| Date | What changes |
|---|---|
| May 1, 2026 | Baseline quotas for Gmail, Calendar and Drive APIs on new Cloud projects |
| Nov 24, 2026 (now live) | Standard and Scaled Tiers launch; quota dashboard in Google Cloud console |
| Feb 1, 2027 | MCP requirement enforcement for agents; AI Tools Addendum effective |
| Apr 1, 2027 | Billing and quota enforcement; projects over limits revert to Standard unless they opt in to Scaled |

What this means for a GTM team: if you built a homegrown agent that reads Gmail through the API to log replies to your CRM, it keeps working after February 1 but gets throttled at Standard quotas. Move it to the Gmail MCP server, or stay small. For details, see the [explainer on AI connectors](https://lowob.com/research/what-is-an-ai-connector/).

## What permissions should you check before connecting?

Check what the server can write, whose permissions it uses, and who can see what it did. A sales assistant with send-email and delete-record rights is a different risk from one that only reads.

**Security checklist**

- [ ] **Official first.** Use the vendor-hosted server when one exists. A local server runs code on your machine with your client's privileges.
- [ ] **Smallest scopes.** The MCP security guidance warns against broad scopes granted up front; start read-only and add write scopes when a workflow needs them. Meta's token setup lists seven permissions, including `ads_management`; ask whether your workflow needs each one before you grant it.
- [ ] **User-level auth.** Prefer servers where the agent acts within the signed-in user's permissions (Salesforce, Notion and Gong say so explicitly).
- [ ] **Approvals on.** Google prompts for approval on sensitive actions such as sending email or trashing files, and saved approvals expire after 90 days. Keep that friction.
- [ ] **Admin control.** Slack lets workspace admins approve MCP clients and audit activity. Google admins manage OAuth app access and audit logs. Gong requires a Tech admin to enable the server.
- [ ] **No campaign writes by default.** Meta's server can create and edit campaigns. Decide who's allowed to let an agent touch live spend.
- [ ] **Shared vs personal tokens.** Gong's shared access uses one token for company-wide data. Use personal access unless you mean to share.
- [ ] **Review community code.** Read the startup command before you install anything local.

## Worked example: a weekly pipeline review (illustrative)

Illustrative workflow. A head of sales wants a Monday summary of deals that moved and why.

1. **Gong (read-only):** pull last week's calls on open deals and the AI insights.
2. **HubSpot or Salesforce (read):** pull stage changes and close dates for those deals.
3. **Gmail (read):** search threads with those accounts since last Monday.
4. **Google Docs (write, with approval):** draft the summary doc.
5. **Slack (draft, not send):** draft the post to the sales channel for a human to send.

Five connections, one write action that matters, and a human sends the message. That's the shape to start with.

## Who does each suit?

- **Paid media teams:** Meta Ads and Google Ads first. Meta for actually editing campaigns; Google for reporting and asset work, since it can't touch budgets or bids.
- **Sales teams:** Gong plus your CRM. Gong is the low-risk start.
- **Marketing ops:** Google Workspace plus HubSpot, for briefs, lists and reporting.
- **Founders doing their own GTM:** Gmail, Calendar, your CRM and Notion. Skip ads write access until you have a review step.

## How to test it

1. Connect each server to a sandbox or test account with read-only scopes.
2. Run the same 10 tasks (find a contact, summarize a deal, pull last week's spend) and log errors and wrong answers.
3. Add one write scope at a time and confirm approvals fire.
4. Check the admin audit log shows every action.

## What **lowob** would do

1. List the five apps your team uses daily and check which have an official MCP server in the table above.
2. Connect Gong or your CRM read-only this week.
3. If you have a homegrown agent reading Gmail, Calendar or Drive through the REST API, plan its move to the MCP servers before February 1, 2027.
4. Write a one-page rule on who can grant write scopes, especially ad spend.
5. Turn on admin approval for MCP clients in Slack and review OAuth apps in Google's Admin console.

## Common questions

### What is the best MCP server for marketing?

Start with the official server for the system you work in most: Meta's Ads MCP server or Google's Ads MCP server for paid media, HubSpot's for CRM, and Google Workspace's for email and docs. Official servers use OAuth and respect your existing permissions.

### Is there an MCP server for Salesforce?

Yes. Salesforce Hosted MCP Servers let an AI client read, create, update and delete records within the connected user's permissions, using OAuth with PKCE. Usage is meant for customers with Flex Credits and may be billed.

### What is the Google Workspace February 1, 2027 rule?

From February 1, 2027, AI agents that get Workspace data must use Google's Workspace MCP servers or the Workspace CLI. Agents that call the REST APIs directly are held to Standard Tier quotas whatever tier the project chose.

### Do MCP servers cost money?

Most official servers have no separate fee and run on your existing plan. Exceptions to watch: Salesforce bills hosted MCP usage against Flex Credits, and Google bills Gmail, Calendar and Drive MCP calls on its Scaled Tier from April 1, 2027.

### Can an MCP server change my ad campaigns?

Meta's can: its tools include creating and editing ads, ad sets and campaigns. Google's Ads MCP server can't create or change campaigns, ads, budgets or bids; its write tools are limited to assets, videos and labels.

### Are community MCP servers safe?

Treat them like any code you install. A local server runs with your client's privileges, so read the startup command, prefer the official remote server when one exists, and give it the smallest scopes that work.

### Which MCP servers are read-only?

Gong's MCP server is read-only: it can't create, update or delete data in Gong or the CRM. Google's Ads server can be set to read-only by turning off its write tools. Most others, including Meta's, HubSpot's and Salesforce's, can write.

### Does HubSpot have an MCP server?

Yes. HubSpot runs a remote MCP server at mcp.hubspot.com that can read, create and update records such as contacts, companies, deals and tickets. You sign in with OAuth through your AI tool; HubSpot doesn't state a separate price.

In the **groundcontrol** directory

[Notion](https://lowob.com/research/ground-control/directory/#notion)

On the calendar · **groundcontrol**

- Nov 30, 2026 [AWS re:Invent](https://lowob.com/research/ground-control/events/#aws-re-invent) Event

[See every date →](https://lowob.com/research/ground-control/)

## Next move

Connect one read-only server this week, Gong or your CRM, and run your Monday pipeline review through it. Then read [MCP vs API integrations](https://lowob.com/research/mcp-vs-api-integrations/) and [what an AI connector is](https://lowob.com/research/what-is-an-ai-connector/) before you grant write access.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)

[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [Google Workspace: Configure the Google Workspace MCP servers](https://developers.google.com/workspace/guides/configure-mcp-servers)
- [Google Workspace: Standardized model for agent tools and APIs](https://developers.google.com/workspace/tools-safety)
- [Google Workspace Updates: Agent tools and security updates for Workspace developers](https://workspaceupdates.googleblog.com/2026/05/agent-tools-and-security-updates-for-workspace-developers.html)
- [HubSpot: Remote MCP server](https://developers.hubspot.com/docs/build-with-ai/remote-mcp-server.md)
- [Salesforce: Hosted MCP Servers overview](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/hosted-mcp-servers-overview.md)
- [Slack: MCP server overview](https://docs.slack.dev/ai/slack-mcp-server.md)
- [Gong: About Gong MCP server](https://help.gong.io/docs/about-gong-mcp-server.md)
- [Notion: Get started with Notion MCP](https://developers.notion.com/guides/mcp/get-started-with-mcp.md)
- [Notion developer changelog: legacy SSE endpoint retiring February 23, 2027](https://developers.notion.com/page/changelog?date=2026-10-15)
- [Meta: Ads MCP server overview](https://developers.facebook.com/documentation/ads-commerce/ads-ai-connectors/ads-mcp-server/ads-mcp-server-overview)
- [Meta: Ads MCP server, get started](https://developers.facebook.com/documentation/ads-commerce/ads-ai-connectors/ads-mcp-server/ads-mcp-server-get-started)
- [Google Ads API: MCP server developer guide](https://developers.google.com/google-ads/api/docs/developer-toolkit/mcp-server)
- [Model Context Protocol: Security best practices](https://modelcontextprotocol.io/specification/draft/basic/security_best_practices)

*Last checked November 28, 2026. Written by Chris Wells, **lowob**.*

## Changelog

- Nov 29, 2026: First published.
