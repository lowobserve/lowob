# The Best MCP Servers for Sales and Marketing Teams

Source: https://lowob.com/research/best-mcp-servers-for-gtm/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-29
Updated: 2026-12-24
Function: Growth

> Summary: The official MCP servers worth connecting first for sales and marketing: CRM, inbox, ads and notes, with scopes, auth, cost and Google's Feb 1, 2027 rule.

**The best MCP servers for sales and marketing are the official ones for the systems you already live in: Google Workspace for email and docs, HubSpot or Salesforce for CRM, Meta and Google Ads for paid media, Gong for calls, Slack and Notion for team notes.** Connect read-only first, then add write access one tool at a time.

**IN SHORT:** An MCP server is the adapter that lets an AI assistant read and act inside one app. Most go-to-market tools have an official one now, and they use OAuth and act within your existing permissions. The risk is in write access, so the permissions you grant matter more than which server you pick.

This review is based on vendor documentation as of November 2026. No server was run against a live account for this page, but "How to test it" describes how you would.

## Key facts

|  |  |
| --- | --- |
| Google Workspace GA MCP servers | 9: Gmail, Drive, Docs, Sheets, Slides, Calendar, Chat, Tasks, People (plus 2 in developer preview) |
| Google's agent rule | From Feb 1, 2027, external agents must use Workspace MCP servers or the Workspace CLI for Workspace data. Your own internal agents can be exempt if a Workspace administrator certifies them |
| Google Standard Tier cap | 5,000 requests per day, per project, per product for the GA MCP servers, no billing account needed (from Nov 24, 2026) |
| Google MCP billing | Scaled Tier: Gmail, Calendar and Drive MCP billed from the first request, from Apr 1, 2027 |
| Gong MCP server | Read-only, any Gong plan |
| Notion legacy SSE endpoint | Shuts down Feb 23, 2027; switch to `mcp.notion.com/mcp` |
| Saved approvals (Google) | Expire after 90 days |
| Last checked | November 28, 2026 |

Related research: [The best MCP servers for small business (2027), by job](https://lowob.com/research/best-mcp-servers-for-small-business/), [How to connect Claude or ChatGPT to HubSpot, step by step](https://lowob.com/research/how-to-connect-claude-or-chatgpt-to-hubspot/), [Remote vs local MCP servers: which to use, with a table](https://lowob.com/research/remote-vs-local-mcp-servers/).

![Key numbers: 9 Google Workspace GA MCP servers: Gmail, Drive, Docs, Sheets, Slides, Calendar, Chat, Tasks, People (plus 2 in developer preview); From Feb 1, 2027, external agents must use Workspace MCP servers or the Workspace CLI for Workspace data; 5,000 requests per day, per project, per product for the GA MCP servers; Scaled Tier: Gmail, Calendar and Drive MCP billed from the first request, from Apr 1, 2027](https://lowob.com/assets/research/visuals/best-mcp-servers-for-gtm-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the key facts in this piece.*

## What is an MCP server, in one paragraph?

The Model Context Protocol is an open standard for connecting AI assistants to tools. An MCP server exposes an app's actions (search contacts, draft an email, pull a report) as tools the assistant can call, where the assistant is the client and the app's server decides what it's allowed to do. The explainer on [the Model Context Protocol](https://lowob.com/research/what-is-the-model-context-protocol/) goes deeper, and [MCP vs API integrations](https://lowob.com/research/mcp-vs-api-integrations/) covers when you'd still build a plain integration.

## Which MCP servers should a GTM team connect first?

| App | Official or community | Read scope | Write scope | Auth | Cost | **lowob** score |
| --- | --- | --- | --- | --- | --- | --- |
| **Google Workspace** (Gmail, Drive, Docs, Sheets, Slides, Calendar, Chat, Tasks, People) | Official, Google-hosted | Search and read mail, files, docs, sheets, events, chats, profiles | Draft email, create tasks, update files; sensitive actions prompt for approval | OAuth 2.0; client flagged for an AI-powered agent | Standard Tier free (5,000 requests a day per product); Scaled Tier billed | 5/5 |
| **HubSpot** | Official, remote (`mcp.hubspot.com`) | Contacts, companies, deals, tickets and more | Create and update records | OAuth, handled by the AI client | Included with every HubSpot seat | 5/5 |
| **Salesforce Hosted MCP** | Official, hosted | Records, with field-level security and sharing rules | Create, update, delete records; custom Apex, Flows as tools | Per-user OAuth 2.0 with PKCE; External Client App | Flex Credits; usage may be billed | 4/5 |
| **Meta Ads** | Official, remote (`mcp.facebook.com/ads`) | Performance reports, catalog issues, signal health, tests, activity log | Create and edit campaigns, ad sets, ads; catalogs; A/B and lift tests | OAuth via Facebook Login for Business, or a user access token | Not stated | 4/5 |
| **Google Ads** | Official (Google docs), local or self-hosted remote | Accounts, GAQL searches, metadata | Assets, video uploads, labels only, with propose-and-confirm; read-only mode | OAuth 2.0; Cloud project needs production access | Not stated; remote runs on your Cloud Run | 3/5 |
| **Gong** | Official | Calls, transcripts, AI insights, CRM account and deal IDs | None | Gong sign-in; admin-installed client ID option | Any Gong plan | 5/5 |
| **Slack** | Official (`mcp.slack.com/mcp`) | Messages, files, channels, canvases, lists | Send, schedule and draft messages; canvases; files; lists | OAuth user tokens via a registered Slack app | Not stated | 4/5 |
| **Notion** | Official, hosted (`mcp.notion.com/mcp`) | Search, query data sources, connected-source search on Business and up (with Notion AI) | Create and update pages, comments, uploads up to 20 MiB | OAuth; MCP tokens on Business and Enterprise | Every plan; some tools Business and up | 4/5 |

**Scoring (5 points):** one point each for (1) official and vendor-hosted, (2) OAuth that inherits the user's existing permissions, (3) a way to limit writes (read-only mode, approvals or minimal scopes), (4) admin visibility (approval or audit logs), and (5) clear, published cost. Meta Ads, Slack and Google Ads lose the cost point because the vendor doesn't state one. Salesforce loses it because it says only that usage may be billed. Notion loses the point for limiting writes, because its setup guide doesn't describe a read-only mode or an approval step, so set that up in your assistant. It keeps the admin point because Enterprise workspaces can limit members to approved MCP clients and see who connected each one ([Notion](https://www.notion.com/en-gb/help/notion-mcp)), but you won't get that on a smaller plan. Google Ads also loses the hosting point because you run it yourself, locally or on your own Cloud Run. Gong gets full marks and is read-only by design, which makes it the safest first connection for a sales team.

You'll also find community-built servers on GitHub and PyPI for several of these apps. They're only worth using where no official server covers the job, and only after you've read the code.

## What is Google's February 1, 2027 rule?

From February 1, 2027, external AI agents and similar tools that pull Workspace data must go through Google's Workspace MCP servers or the Google Workspace CLI. "External" means a tool from outside your organization, such as a vendor's notetaker or sales assistant. Agents your own company builds for its own staff can be exempt if a Workspace administrator certifies them for internal use, and then they can keep using the REST APIs, the older direct route ([Google](https://developers.google.com/workspace/tools-safety)). An external agent that calls those APIs directly is held to Standard Tier quotas, whatever tier the project picked ([Google](https://developers.google.com/workspace/guides/quota-usage-tiers)). The [Workspace AI Tools Addendum](https://workspace.google.com/terms/ai-tools/), which sets that condition, takes effect the same day.

The dates around it matter for budgeting:

| Date | What changes |
| --- | --- |
| May 1, 2026 | Baseline quotas for Gmail, Calendar and Drive APIs on new Cloud projects |
| Nov 24, 2026 (now live) | Standard and Scaled Tiers launch; quota dashboard in Google Cloud console |
| Feb 1, 2027 | MCP or CLI required for external agents; AI Tools Addendum effective |
| Apr 1, 2027 | Billing and quota enforcement; projects over limits revert to Standard unless they opt in to Scaled |

For a GTM team, this means your own internal agent doesn't have to move, as long as a Workspace administrator certifies it for internal use. It runs on Standard quotas unless you qualify for more, either through the internal use exception a Workspace super admin turns on or through the Scaled Tier. What you do need to do is ask each vendor that reads your Gmail whether it uses Google's MCP servers or CLI. For details, see the [explainer on AI connectors](https://lowob.com/research/what-is-an-ai-connector/).

## What permissions should you check before connecting?

Check what the server can write, whose permissions it uses, and who can see what it did. A sales assistant that can send email and delete records is a very different risk from one that only reads.

**Security checklist**

- [ ] **Official first.** Use the vendor-hosted server when one exists. A local server runs code on your machine with your client's privileges.
- [ ] **Smallest scopes.** The MCP security guidance warns against broad scopes granted up front; start read-only and add write scopes when a workflow needs them. Meta's token setup lists seven permissions, including `ads_management`; ask whether your workflow needs each one before you grant it.
- [ ] **User-level auth.** Prefer servers where the agent acts within the signed-in user's permissions (Salesforce, Notion and Gong say so explicitly).
- [ ] **Approvals on.** Google prompts for approval on sensitive actions such as sending email or trashing files, and saved approvals expire after 90 days. Keep that friction.
- [ ] **Admin control.** Slack lets workspace admins approve MCP clients and audit activity. Google admins manage OAuth app access and audit logs. Gong requires a Tech admin to enable the server. Notion lets Enterprise owners approve clients and disconnect them.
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

That's five connections and only one write action that matters, with a human sending the message, and it's a good shape to start with.

## Who does each suit?

- **Paid media teams:** Start with Meta Ads and Google Ads. Meta is the one for actually editing campaigns, while Google is for reporting and asset work, since it can't touch budgets or bids.
- **Sales teams:** Gong plus your CRM, and Gong is the low-risk place to start.
- **Marketing ops:** Google Workspace plus HubSpot, for briefs, lists and reporting.
- **Founders doing their own GTM:** Gmail, Calendar, your CRM and Notion, and it's best to skip ads write access until you have a review step.

## How to test it

1. Connect each server to a sandbox or test account with read-only scopes.
2. Run the same 10 tasks (find a contact, summarize a deal, pull last week's spend) and log errors and wrong answers.
3. Add one write scope at a time and confirm approvals fire.
4. Check the admin audit log shows every action.

## What lowob would do

1. List the five apps your team uses daily and check which have an official MCP server in the table above.
2. Connect Gong or your CRM read-only this week.
3. Ask every outside tool that reads Gmail, Calendar or Drive whether it will be on Google's MCP servers or CLI by February 1, 2027. Your own internal agent isn't required to move if a Workspace administrator certifies it for internal use.
4. Write a one-page rule on who can grant write scopes, especially ad spend.
5. Turn on admin approval for MCP clients in Slack and review OAuth apps in Google's Admin console.

## Common questions

### What is the best MCP server for marketing?

Start with the official server for the system you work in most, which means Meta's Ads MCP server or Google's Ads MCP server for paid media, HubSpot's for CRM and Google Workspace's for email and docs. Official servers use OAuth and respect your existing permissions.

### Is there an MCP server for Salesforce?

Yes. Salesforce Hosted MCP Servers let an AI client read, create, update and delete records within the connected user's permissions, using OAuth with PKCE. Usage is meant for customers with Flex Credits and may be billed.

### What is the Google Workspace February 1, 2027 rule?

From February 1, 2027, external AI agents that get Workspace data must use Google's Workspace MCP servers or the Workspace CLI. Internal agents your company builds for its own staff can be exempt if a Workspace administrator certifies them. External agents that call the REST APIs directly are held to Standard Tier quotas whatever tier the project chose.

### Do MCP servers cost money?

Often not. HubSpot includes its server with every seat, Gong with any plan and Notion with every plan, and Google's Standard Tier is free up to 5,000 requests a day per product. There are two to watch. Salesforce may bill hosted MCP usage against Flex Credits, and Google bills Gmail, Calendar and Drive MCP calls on its Scaled Tier from April 1, 2027. Meta, Slack and Google Ads don't state a cost.

### Can an MCP server change my ad campaigns?

Meta's can: its tools include creating and editing ads, ad sets and campaigns. Google's Ads MCP server can't create or change campaigns, ads, budgets or bids; its write tools are limited to assets, videos and labels.

### Are community MCP servers safe?

Treat them like any code you install. A local server runs with your client's privileges, so read the startup command, give it the smallest scopes that work and use the official remote server instead when there is one.

### Which MCP servers are read-only?

Gong's MCP server is read-only: it can't create, update or delete data in Gong or the CRM. Google's Ads server can be set to read-only by turning off its write tools. Most others, including Meta's, HubSpot's and Salesforce's, can write.

### Does HubSpot have an MCP server?

Yes. HubSpot runs a remote MCP server at mcp.hubspot.com that can read, create and update records such as contacts, companies, deals and tickets. You sign in with OAuth through your AI tool; HubSpot says every seat includes it at no additional cost.

In the **groundcontrol** directory

[Notion](https://lowob.com/research/ground-control/directory/#notion)

## Next move

Connect one read-only server this week, Gong or your CRM, and run your Monday pipeline review through it. Then read [MCP vs API integrations](https://lowob.com/research/mcp-vs-api-integrations/) and [what an AI connector is](https://lowob.com/research/what-is-an-ai-connector/) before you grant write access. If you want help connecting the tools, [**lowob** SYNAPSE](https://lowob.com/synapse/) starts with an audit from $1,000, followed by an 8-week build.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [Google Workspace: Configure the Google Workspace MCP servers](https://developers.google.com/workspace/guides/configure-mcp-servers)
- [Google Workspace: Standardized model for agent tools and APIs](https://developers.google.com/workspace/tools-safety)
- [Google Workspace Updates: Agent tools and security updates for Workspace developers](https://workspaceupdates.googleblog.com/2026/05/agent-tools-and-security-updates-for-workspace-developers.html)
- [Google Workspace: Usage tiers and quotas](https://developers.google.com/workspace/guides/quota-usage-tiers), read December 23, 2026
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

*Last checked November 28, 2026. Written by **lowob** RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). The Best MCP Servers for Sales and Marketing Teams. **lowob**. Published November 29, 2026, updated December 24, 2026. [https://lowob.com/research/best-mcp-servers-for-gtm/](https://lowob.com/research/best-mcp-servers-for-gtm/)

BibTeX

```
@online{lowob2026bestmcpserversforgtm,
  author  = {{lowob RESEARCH}},
  title   = {The Best MCP Servers for Sales and Marketing Teams},
  organization = {lowob},
  date    = {2026-11-29},
  urldate = {2026-12-08},
  url     = {https://lowob.com/research/best-mcp-servers-for-gtm/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Added that Notion's admin controls for MCP clients are on its Enterprise plan.
- December 23, 2026: Explained why Notion's MCP server scores 4 out of 5.
- December 23, 2026: Corrected who is exempt from Google's February 2027 rule, since an internal agent needs a Workspace administrator to certify it.
- December 23, 2026: Corrected Google's Standard Tier limit on direct API calls, which applies to external agents.
- Nov 29, 2026: First published.
