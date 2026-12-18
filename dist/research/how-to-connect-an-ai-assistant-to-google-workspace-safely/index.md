# How to connect an AI assistant to Google Workspace safely

Source: https://lowob.com/research/how-to-connect-an-ai-assistant-to-google-workspace-safely/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-14
Updated: 2026-12-14
Function: Strategy

> Summary: Google gives Workspace admins four agent approval policies, and its nine MCP servers use 27 distinct scopes. A 12-point starting checklist, dated Dec 14, 2026.

Connecting an AI assistant to Google Workspace safely comes down to three settings Google documents: the trust level an admin gives the assistant's OAuth app, the scopes the assistant is granted, and the user-approval rules for agents, which default to asking before an agent reads or shares data outside the organization. Google's own MCP servers are the supported route from February 1, 2027.

**IN SHORT:** Use Google's Workspace MCP servers, grant read-only scopes first, and leave the approval defaults on. Google's admin console has an Agents section with four policies, each set to allow, require user approval or block. Three of the four ship as "Require user approval." The safest setup is mostly a matter of not loosening what Google already switched on.

This is a starting point for a company's own Workspace administrator or security lead, built from Google's admin and developer documentation as read on December 14, 2026. It is not legal or security advice, and Google's pages govern where they differ from this one.

## What changes on February 1, 2027

**lowob** NEWSDESK reported the change on November 29, 2026: from [February 1, 2027, AI tools that read Gmail, Calendar or Drive go through Google's MCP servers or its command-line tool](https://lowob.com/news/google-workspace-mcp-servers-feb-2027/), with heavier use billed from April 1. The [research note on the rule](https://lowob.com/research/google-workspace-mcp-rule-feb-2027/) covers what software vendors have to rebuild. This page is the other side: what the customer's admin controls.

Three details in Google's documentation have moved since that item ran:

| Point | NEWSDESK item (November 29, 2026) | Google's pages (read December 14, 2026) |
|---|---|---|
| Generally available servers | Eight | Nine: Gmail, Drive, Docs, Sheets, Slides, Calendar, Chat, Tasks and People. Classroom and Universal Search are in developer preview |
| Who the requirement covers | Agents and similar tools | External AI agents. Google's tiers page says internal agentic use cases are not required to use MCP |
| Agents still calling REST directly | Reports disagreed on the date | Limited to Standard Tier quotas from February 1, 2027, whatever tier the project chose |

Google's wording for the requirement is that external agents "must use Google Workspace MCP servers or the Google Workspace command-line interface."

## The three layers of control

### 1. App access: trusted, limited, specific or blocked

Google's admin help page puts this under Security, Access and data control, API controls, Manage App Access. Agents sign in with OAuth client IDs, so they are governed like any third-party app. Each app gets one of four levels:

| Level | What Google says it means |
|---|---|
| Trusted | Access to all Workspace services, including restricted ones |
| Limited | Access only to unrestricted Google services |
| Specific Google data | Only the scopes the admin lists for that app |
| Blocked | No access to any Google service |

A separate setting covers apps nobody has configured. Its default is to allow users to access any third-party app. The other two choices are sign-in information only, or no third-party apps at all.

### 2. Scopes: what the assistant is allowed to ask for

Google's MCP configuration page lists the OAuth scopes each server uses. Counting them gives 33 entries across the nine servers and 27 distinct scopes. The read-only ones are the place to start:

| Server | Read-only scopes | Scopes that write |
|---|---|---|
| Gmail | gmail.readonly | gmail.compose, gmail.modify, gmail.settings.basic (filters only) |
| Calendar | calendar.calendarlist.readonly, calendar.events.readonly, calendar.events.freebusy | calendar.events |
| Drive | drive.readonly | drive.file |
| Docs, Sheets, Slides | drive.readonly plus documents.readonly, spreadsheets.readonly or presentations.readonly | drive.file plus documents, spreadsheets or presentations |
| Chat | chat.spaces.readonly, chat.memberships.readonly, chat.messages.readonly | chat.messages.create and two user-setting scopes |
| Tasks | tasks.readonly | tasks |
| People | directory.readonly, userinfo.profile, contacts.readonly | None listed |

The count: Gmail 4, Drive 2, Docs 4, Sheets 4, Slides 4, Calendar 4, Chat 6, Tasks 2, People 3. 4 + 2 + 4 + 4 + 4 + 4 + 6 + 2 + 3 = 33. Google lists drive.readonly and drive.file again under Docs, Sheets and Slides, which is 3 × 2 = 6 repeats, so 33 − 6 = 27 distinct scopes.

### 3. User review: when the person is asked

Under Agents, Agent access management, Google lists four categories for external agents using the MCP servers or the CLI, each set to Allow, Require user approval or Block:

| Category | Default |
|---|---|
| External collaboration | Require user approval |
| Internal collaboration | Require user approval |
| External data access | Require user approval |
| Internal data access | Allow |

Google's developer page says sensitive actions such as sending email, changing shared calendar events, updating or trashing files and reaching shared data trigger an approval prompt, and states: "A user approval never overrides an administrator or platform policy block." Users can save an approval for up to 90 days. Audit logs record that an action was taken by an agent, the agent's ID and whether the user approved.

## A 12-point starting checklist

For the reader's own administrator to adapt. Each line names the Google setting it relies on.

**Before connecting**

1. List who will use the assistant and which of the nine servers each person needs. Most roles need Gmail, Calendar and Drive.
2. Confirm the assistant uses Google's MCP servers. Google names Claude.ai and Claude Desktop, its own Antigravity, and other hosts that support Streamable HTTP and OAuth 2.0.
3. Decide the setting for unconfigured third-party apps. The default allows any.
4. Set the assistant's app to Specific Google data and list read-only scopes only.

**When connecting**

5. In the Google Cloud project, create the OAuth client with the option Google labels *Use this client for an AI-powered agent*.
6. Choose Internal for the consent screen where the account allows it.
7. Leave all four user review categories at their defaults.
8. Turn on agent attribution under Agent access management, Settings, External agent access.

**After connecting**

9. Run three read tasks with known answers and one write task on a test document. Confirm the prompt appears.
10. Open the security investigation tool and find the OAuth log events and the agent's entries in the audit log.
11. Add one write scope at a time, and repeat the test after each.
12. Put a date in the calendar 90 days out, when saved approvals expire, to review which apps appear under Accessed apps.

The [checklist as a Markdown file](https://lowob.com/assets/research/how-to-connect-an-ai-assistant-to-google-workspace-safely/workspace-assistant-checklist.md) can be copied into a ticket or a policy document.

## Worked example: a 12-person firm

*Illustrative firm, Google's published limits.* Twelve people connect an assistant to Gmail, Calendar and Drive on one Google Cloud project. Each makes about 60 requests a day to each product.

- Gmail: 12 × 60 = 720 requests a day against a Standard Tier cap of 5,000 per project per product. 720 ÷ 5,000 = 14.4%.
- Calendar and Drive: the same 720 each, counted separately, because the cap is per product.
- Cost on the Standard Tier: $0. Google says usage on this tier never produces a charge; past the cap, requests are throttled until the window resets.

The firm would need roughly seven times the usage, 5,000 ÷ 720 = 6.9, before Gmail alone reached the cap. For a company this size the bill is not the issue. The scopes are.

## What Google's documentation does not settle

- **Prompt injection.** An assistant that reads email reads whatever strangers send. The approval prompts on sending and sharing are the control Google documents; the [prompt injection explainer](https://lowob.com/research/what-is-prompt-injection/) covers the problem.
- **What the assistant vendor keeps.** Google's controls end at the API. Retention and training terms sit in the assistant vendor's agreement.
- **Editions.** The admin help page read for this piece does not list which Workspace editions include the agent controls. Not published there.
- **Rollout.** Google's developer page notes that some Workspace MCP tools are still rolling out and might be temporarily unavailable.

## Common questions

### Can an AI agent delete files in Google Drive?

Google's admin help page says moving items to trash always requires confirmation and that external agents cannot permanently delete.

### Do users or admins control saved approvals?

Users can save an approval for a tool, and Google's developer page says saved approvals expire after 90 days and that users cannot view or revoke them themselves. An administrator policy block always wins over a user approval.

### Does a small Workspace account need the Scaled Tier?

Usually not. The Standard Tier is free and allows 5,000 requests a day per project per product on the generally available MCP servers. The Scaled Tier needs a Google Cloud Billing account and bills Gmail, Calendar and Drive MCP use from the first request once billing starts on April 1, 2027.

## Sources

- [Google for Developers: Configure the Google Workspace MCP servers](https://developers.google.com/workspace/guides/configure-mcp-servers) (last updated December 12, 2026), accessed December 14, 2026
- [Google Workspace Help: Control which apps access Google Workspace data](https://knowledge.workspace.google.com/admin/apps/control-which-apps-access-google-workspace-data) (last updated December 10, 2026), accessed December 14, 2026
- [Google for Developers: Usage tiers and quotas for Google Workspace APIs and MCP servers](https://developers.google.com/workspace/guides/quota-usage-tiers) (last updated December 9, 2026), accessed December 14, 2026
- [Google Workspace Updates: MCP servers, CLI, standardized usage tiers, and admin policies](https://workspaceupdates.googleblog.com/2026/11/mcp-servers-cli-standardized-usage-tiers-now-available.html) (November 24, 2026), accessed December 14, 2026
- **lowob** NEWSDESK: [Google moves AI agents onto its own Workspace connectors on February 1](https://lowob.com/news/google-workspace-mcp-servers-feb-2027/) (November 29, 2026)

## Next move

Open the admin console, go to API controls, and look at two lists: Configured apps and Accessed apps. Any assistant already on the second list and not on the first was connected by a user under the default. That is the first thing to settle.

Workspace is one system. A **lowob** SYNAPSE audit lists every assistant and connector a team has switched on across email, files, CRM and finance, what each can change, and who approved it. **lowob** SYNAPSE audit: starting from $1,000, set by scope on a free one-hour consultation.

**[Book lowob SYNAPSE →](https://lowob.com/synapse/)** Starts with a free one-hour consultation.
