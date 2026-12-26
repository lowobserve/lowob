# How to connect an AI assistant to Google Workspace safely

Source: https://lowob.com/research/how-to-connect-an-ai-assistant-to-google-workspace-safely/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-14
Updated: 2026-12-24
Function: Strategy

> Summary: Google gives Workspace admins four agent approval settings, and its nine MCP servers use 30 distinct scopes. A 12-point checklist, checked Dec 23, 2026.

**Connecting an AI assistant to Google Workspace safely comes down to three settings Google documents: the trust level an admin gives the assistant's OAuth app, the scopes the assistant is granted, and the user-approval rules for agents, which default to asking before an agent reads or shares data outside the organization. From February 1, 2027, external AI agents must use Google's MCP servers or command-line tool.**

**IN SHORT:** Use Google's Workspace MCP servers, grant read-only scopes first, and leave the approval defaults on. Google's admin console has agent access controls with four categories, each set to allow, require user approval or block, and three of the four ship as "Require user approval." So staying safe is mostly a matter of not loosening what Google already switched on. The exception is third-party apps, because by default your users can connect any of them, so decide on that setting first.

If you're a company's Workspace administrator or security lead, treat this as a starting point. It's built from Google's admin and developer documentation, first read on December 14, 2026 and rechecked on December 23, 2026. It is not legal or security advice, and Google's pages govern where they differ from this one.

## What changes on February 1, 2027

**lowob** NEWSDESK reported the change on November 29, 2026: from [February 1, 2027, external AI agents that read Gmail, Calendar or Drive go through Google's MCP servers or its command-line tool](https://lowob.com/news/google-workspace-mcp-servers-feb-2027/), with heavier use billed from April 1. The [research note on the rule](https://lowob.com/research/google-workspace-mcp-rule-feb-2027/) covers what software vendors have to rebuild, while this page covers the other side, which is what the customer's admin controls.

Three details have moved since that item first ran, and the item has since been updated to match:

| Point | NEWSDESK item (November 29, 2026) | Google's pages (read December 23, 2026) |
| --- | --- | --- |
| Generally available servers | Eight | Nine: Gmail, Drive, Docs, Sheets, Slides, Calendar, Chat, Tasks and People. Classroom and Universal Search are in developer preview |
| Who the requirement covers | Agents and similar tools | External AI agents. Google's tiers page says internal agentic use cases are not required to use MCP |
| Agents still calling REST directly | Reports disagreed on the date | Limited to Standard Tier quotas from February 1, 2027, whatever tier the project chose |

Google's wording for the requirement is that external agents "must use Google Workspace MCP servers or the Google Workspace command-line interface."

## The three layers of control

### 1. App access: trusted, limited, specific or blocked

Google's admin help page puts this under Security, Access and data control, API controls, Manage App Access. Agents sign in with OAuth client IDs, so you govern them like any third-party app, and each app gets one of four levels:

| Level | What Google says it means |
| --- | --- |
| Trusted | Access to all Workspace services, including restricted ones |
| Limited | Access only to unrestricted Google services |
| Specific Google data | Only the scopes the admin lists for that app |
| Blocked | No access to any Google service |

There's a separate setting for apps nobody has configured, and by default it lets users access any third-party app. The other two choices are sign-in information only, or no third-party apps at all.

### 2. Scopes: what the assistant is allowed to ask for

Google's MCP configuration page lists the OAuth scopes each server uses, and if you count them you get 36 entries across the nine servers and 30 distinct scopes. The read-only ones are the place to start:

| Server | Read-only scopes | Scopes that write |
| --- | --- | --- |
| Gmail | gmail.readonly | gmail.compose, gmail.modify, gmail.settings.basic (filters only) |
| Calendar | calendar.calendarlist.readonly, calendar.events.readonly, calendar.events.freebusy | calendar.events |
| Drive | drive.readonly | drive.file |
| Docs, Sheets, Slides | drive.readonly plus documents.readonly, spreadsheets.readonly or presentations.readonly | drive.file plus documents, spreadsheets or presentations |
| Chat | chat.spaces.readonly, chat.memberships.readonly, chat.messages.readonly | chat.messages.create, chat.messages.reactions.create, chat.memberships, chat.spaces.create and two user-setting scopes |
| Tasks | tasks.readonly | tasks |
| People | directory.readonly, userinfo.profile, contacts.readonly | None listed |

The count: Gmail 4, Drive 2, Docs 4, Sheets 4, Slides 4, Calendar 4, Chat 9, Tasks 2, People 3. 4 + 2 + 4 + 4 + 4 + 4 + 9 + 2 + 3 = 36. Google lists drive.readonly and drive.file again under Docs, Sheets and Slides, which is 3 × 2 = 6 repeats, so 36 − 6 = 30 distinct scopes. That was the list on December 23, 2026. **lowob** counted 6 for Chat on December 14, so check it again before you approve anything.

### 3. User review: when the person is asked

Under AI and agents, Agent access controls, View settings, Google lists four categories for external agents using the MCP servers or the CLI, each set to Allow, Require user approval or Block:

| Category | Default |
| --- | --- |
| External collaboration | Require user approval |
| Internal collaboration | Require user approval |
| External data access | Require user approval |
| Internal data access | Allow |

Google's developer page says sensitive actions such as sending email, changing shared calendar events, updating or trashing files and reaching shared data trigger an approval prompt, and states: "A user approval never overrides an administrator or platform policy block." Users can save an approval for up to 90 days, and audit logs record that an agent took the action, along with the agent's ID and whether the user approved. Data that colleagues share inside your organization is the exception to the prompts, because that category ships as Allow.

## A 12-point starting checklist

This is for your own administrator to adapt, and most lines name the Google setting they rely on.

**Before connecting**

1. List who will use the assistant and which of the nine servers each person needs. Most roles need Gmail, Calendar and Drive.
2. Confirm the assistant uses Google's MCP servers. Google names Claude.ai and Claude Desktop, its own Antigravity, and other hosts that support Streamable HTTP and OAuth 2.0.
3. Decide the setting for unconfigured third-party apps. The default allows any.
4. Set the assistant's app to Specific Google data and list read-only scopes only.

**When connecting**

5. In the Google Cloud project, create the OAuth client with the option Google labels *Use this client for an AI-powered agent*.
6. Choose Internal for the consent screen where the account allows it.
7. Leave external collaboration, internal collaboration and external data access on Require user approval. Internal data access ships as Allow, which means an agent can read files, messages and events that colleagues have shared without asking the user, so decide whether you're comfortable with that or switch it to Require user approval.
8. Set agent attribution under AI and agents, Agent access controls, View settings, External agent access, so the record shows when an agent acted.

**After connecting**

9. Run three read tasks with known answers and one write task on a test document. Confirm the prompt appears.
10. Open the security investigation tool and find the OAuth log events and the agent's entries in the audit log.
11. Add one write scope at a time, and repeat the test after each.
12. Put a date in the calendar 90 days out, when saved approvals expire, to review which apps appear under Accessed apps.

The [checklist as a Markdown file](https://lowob.com/assets/research/how-to-connect-an-ai-assistant-to-google-workspace-safely/workspace-assistant-checklist.md) can be copied into a ticket or a policy document.

## Worked example: a 12-person firm

This is an illustrative firm set against Google's published limits. Twelve people connect an assistant to Gmail, Calendar and Drive on one Google Cloud project, and each of them makes about 60 requests a day to each product.

- Gmail: 12 × 60 = 720 requests a day against a Standard Tier cap of 5,000 per project per product. 720 ÷ 5,000 = 14.4%. That's if each call counts once. Google [counts each Gmail search as 10 requests](https://developers.google.com/workspace/guides/quota-pricing), so 720 searches would be 7,200 and over the cap.
- Calendar and Drive: the same 720 each, counted separately, because the cap is per product.
- Cost on the Standard Tier: $0. Google says usage on this tier never produces a charge, and past the cap, requests are throttled until the window resets.

The firm would need roughly seven times the usage, 5,000 ÷ 720 = 6.9, before Gmail alone hit the cap, but that only holds if few of the calls are Gmail searches. At 10 requests a search, 500 searches a day use up the 5,000, so work out how many of the 720 are searches.

## What Google's documentation does not settle

- **Prompt injection.** An assistant that reads your email also reads whatever strangers send you. The control Google documents is the approval prompt on sending and sharing, and the [prompt injection explainer](https://lowob.com/research/what-is-prompt-injection/) covers the problem.
- **What the assistant vendor keeps.** Google's controls end at the API, so retention and training terms sit in your agreement with the assistant vendor.
- **Editions.** The admin help page read for this piece does not list which Workspace editions include the agent controls.
- **Rollout.** Google's developer page notes that some Workspace MCP tools are still rolling out and might be temporarily unavailable.

## Common questions

### Can an AI agent delete files in Google Drive?

Google's admin help page says moving items to trash always requires confirmation and that external agents cannot permanently delete.

### Do users or admins control saved approvals?

Both, in different ways. Users can save an approval for up to 90 days, and Google's pages now say they can review and remove saved permissions in Workspace Studio settings, unless an admin has turned Workspace Studio off. An admin can require a prompt every time by unchecking "Except when user always allows," and an administrator policy block always wins over a user approval.

### Does a small Workspace account need the Scaled Tier?

Usually not. The Standard Tier is free and allows 5,000 requests a day per project per product on the generally available MCP servers. The Scaled Tier needs a Google Cloud Billing account and bills Gmail, Calendar and Drive MCP use from the first request once billing starts on April 1, 2027.

## Next move

Open the admin console, go to API controls, and look at two lists, Configured apps and Accessed apps. If an assistant is already on the second list and not on the first, a user connected it under the default, and that's the first thing to settle.

Workspace is only one system. A **lowob** SYNAPSE audit lists every assistant and connector a team has switched on across email, files, CRM and finance, what each can change, and who approved it. **lowob** SYNAPSE audit: starting from $1,000, set by scope on a free one-hour consultation.

[Book **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [Google for Developers: Configure the Google Workspace MCP servers](https://developers.google.com/workspace/guides/configure-mcp-servers) (last updated December 18, 2026), accessed December 23, 2026
- [Google Workspace Help: Control which apps access Google Workspace data](https://knowledge.workspace.google.com/admin/apps/control-which-apps-access-google-workspace-data) (last updated December 18, 2026), accessed December 23, 2026
- [Google for Developers: Usage tiers and quotas for Google Workspace APIs and MCP servers](https://developers.google.com/workspace/guides/quota-usage-tiers) (last updated December 9, 2026), accessed December 23, 2026
- [Google Workspace Updates: MCP servers, CLI, standardized usage tiers, and admin policies](https://workspaceupdates.googleblog.com/2026/11/mcp-servers-cli-standardized-usage-tiers-now-available.html) (November 24, 2026), accessed December 14, 2026
- **lowob** NEWSDESK: [Google moves AI agents onto its own Workspace connectors on February 1](https://lowob.com/news/google-workspace-mcp-servers-feb-2027/) (November 29, 2026)

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). How to connect an AI assistant to Google Workspace safely. **lowob**. Published December 14, 2026, updated December 24, 2026. [https://lowob.com/research/how-to-connect-an-ai-assistant-to-google-workspace-safely/](https://lowob.com/research/how-to-connect-an-ai-assistant-to-google-workspace-safely/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.
