# The best MCP servers for small business (2027), by job

Source: https://lowob.com/research/best-mcp-servers-for-small-business/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-14
Updated: 2026-12-24
Function: Growth

> Summary: The 10 official MCP servers a small business can use in 2027, sorted by job: what each can read and change, what approval it asks for, and what it costs.

**The best MCP servers for a small business in 2027 are the official ones for five jobs: Google Workspace for email, calendar and files, HubSpot for CRM, Stripe, Xero or QuickBooks for money, Box or Dropbox for documents, and Intercom or Zendesk for support. All ten below are published by the vendor. They differ most in what they can change and who has to approve it.**

**IN SHORT:** Pick by job, then read two columns before you connect anything, which are what the server can change and what approval stands between the assistant and that change. Stripe and Zendesk put a human confirmation in the product, while HubSpot and Google leave part of it to settings the owner controls. The two accounting servers that run on a laptop don't ask a person to approve anything, so your assistant's own settings have to do that.

An MCP server is the adapter that lets an AI assistant such as Claude or ChatGPT read and act inside one app, and the [connector explainer](https://lowob.com/research/what-is-an-ai-connector/) covers the idea. This page is for the owner or office manager of a company of 2 to 50 people. Sales and marketing teams have their own list in [the best MCP servers for sales and marketing](https://lowob.com/research/best-mcp-servers-for-gtm/), which covers Salesforce, Gong, Slack, Notion and the ad platforms.

## The list, by job

Every row was read on the vendor's own page on December 14, 2026 unless the row says otherwise. "Official" means the vendor hosts it or publishes it under its own name.

| Job | Server | Where it runs | Can read | Can change | Approval it asks for |
| --- | --- | --- | --- | --- | --- |
| Email and calendar | Google Workspace: Gmail and Calendar | Google-hosted | Mail, events, free/busy | Drafts and sending, filters, events, by the scopes granted | A prompt on sensitive actions such as sending email or changing a shared event. Saved approvals expire after 90 days |
| Files | Google Workspace: Drive, Docs, Sheets, Slides | Google-hosted | Files the user can open | Create and update files; trash with confirmation | Same prompts. Google's admin page says external agents cannot permanently delete |
| CRM | HubSpot | HubSpot-hosted, mcp.hubspot.com | Contacts, companies, deals, tickets, marketing and commerce records, conversations | Create and update most CRM and marketing records, 10 at a time. No deletes | HubSpot recommends setting write tools to "Needs Approval." The setting lives in the assistant |
| Payments and invoicing | Stripe | Stripe-hosted, mcp.stripe.com | Any Stripe API read: customers, invoices, payments, payouts, disputes | Create customers, invoices, prices, payment links, subscriptions; cancel subscriptions; refunds | "Human confirmation" in the Stripe Dashboard for refunds and money movement; an unapproved request expires after 24 hours |
| Accounting | Xero | The user's computer (npm package from Xero's GitHub organization), or [Xero's hosted server](https://developer.xero.com/faq/remote-mcp) at api.xero.com/mcp/v1 | Accounts, contacts, invoices, bank transactions, profit and loss, balance sheet, payroll timesheets | Create and update invoices, contacts, payments, quotes, bank transactions, manual journals. Create, approve and delete payroll timesheets | None described. Repository page read December 23, 2026 |
| Accounting | QuickBooks Online | The user's computer (Intuit's GitHub organization) | 29 record types, including customers, invoices, bills, vendors, payments | Most of the 29 types support create, update and delete | No human approval. Voiding or permanently deleting a transaction takes a second call with a one-time code, which goes back to the assistant. Repository page read December 23, 2026 |
| Documents | Box | Box-hosted, mcp.box.com | Content the user already has permission to open | Scopes include read and write | A Box admin turns the server on in the Admin Console first |
| Documents | Dropbox (Dash) | Dropbox-hosted, mcp.dropbox.com/dash | Search, read and fetch | The tool list describes read-only actions | A Dropbox admin may restrict connecting apps |
| Support | Intercom | Intercom-hosted, US and EU addresses | Conversations, contacts, companies, help articles | Create and update articles, add internal notes, update conversations | Not published. Workspaces hosted in Australia are not supported |
| Support | Zendesk | Zendesk-hosted; early access program | Read and analysis requests across the account; tools are not listed one by one | Changes, such as to tickets or triggers, are proposed and need human confirmation | An admin sets it up in Admin Center and chooses which agent groups can use it |

Small teams also use Notion and Slack every day, and both are in the sales and marketing list with details read on November 28, 2026. Microsoft 365 isn't covered here, as a Microsoft-published server for Outlook and OneDrive wasn't checked for this page.

## What they cost

| Server | Vendor's stated cost | Plan needed |
| --- | --- | --- |
| Google Workspace | Standard Tier: free, 5,000 requests a day per project per product. Scaled Tier billing starts April 1, 2027 | Google says Claude needs a Pro, Max, Team or Enterprise plan to connect |
| HubSpot | "Every HubSpot seat includes access from your AI tools … at no additional cost" | All products and plans |
| Stripe | Not published as a separate fee | A Stripe account |
| Xero | Not stated on the repository page | A Xero custom connection or app for the package, a paid Xero plan for the hosted server |
| QuickBooks Online | Not stated on the repository page | An Intuit developer app |
| Box | Not stated | One scope needs Enterprise Advanced |
| Dropbox | Not stated | Open to all Dash users |
| Intercom | Not stated; one Fin Operator tool uses Operator credits | Not stated |
| Zendesk | Free during the early access program; Zendesk says pricing may change at general availability | Suite Team and above, or Support Team, Professional or Enterprise |

## Worked example: a six-person agency

*Illustrative company, vendor numbers.* Six people share Google Workspace, HubSpot and Stripe, and each asks an assistant about 40 mail or calendar questions a working day.

- **Google.** 6 × 40 = 240 mail or calendar requests a day. The Standard Tier cap is 5,000 a day per product, so even if all 240 went to Gmail, that's 240 ÷ 5,000 = 4.8% of its free allowance. Google [counts each Gmail search as 10 requests](https://developers.google.com/workspace/guides/quota-pricing), though, so if all 240 were searches the team would use 2,400, or 48%.
- **HubSpot.** No added fee on any plan. The limit that bites is the batch size: cleaning up 250 contacts at 10 records a time is 250 ÷ 10 = 25 batches, and with write tools set to ask, 25 approvals.
- **Stripe.** No fee stated. A refund asked for in chat waits for an approval click in the Stripe Dashboard and lapses after 24 hours if nobody clicks.
- **Added software cost:** no separate fee from any of the three vendors that **lowob** found at this size, as long as the team stays on Google's free Standard Tier. The cost is the assistant's own subscription and the minutes spent approving.

The number to notice is 25. Approval prompts are what you give up for safety, and a bulk job turns one sentence in chat into 25 confirmations, which is how it's designed to work. If your team finds that tiresome and switches write tools to always allow, you've removed the only step between a misread instruction and 250 changed records.

## How to choose

1. **Hosted by the vendor first.** Eight of the ten covered here run on the vendor's servers and sign in with OAuth, while the Xero package and the QuickBooks server run on a laptop with stored credentials. Xero now [hosts a server too](https://developer.xero.com/faq/remote-mcp). [Remote vs local MCP servers](https://lowob.com/research/remote-vs-local-mcp-servers/) explains what that changes.
2. **Read-only first.** Neither Dropbox's server nor a Google connection granted only read-only scopes can change anything.
3. **Money last.** Stripe is the only money server here that asks a person to confirm inside the product. Xero's server describes no confirmation step. QuickBooks now asks for a one-time code before it voids or permanently deletes a transaction, but the code goes to the assistant, and creating or updating a record needs no code at all. So keep the assistant's own tool approval on. With QuickBooks you can go further and start read-only, because its settings let you switch off the create, update and delete tools separately.
4. **One admin owns the switch.** Box, Zendesk, Google and Stripe each give an admin a place to turn agent access on or off for the whole team. Stripe's is under MCP and CLI access in the Dashboard.

Accounting and payment records carry tax and legal weight. This page describes what each vendor's documentation says a server can do; it is not accounting, tax or legal advice, and a bookkeeper or accountant is the right person to decide what an assistant may post to the books.

If you want the steps, there are guides to [connecting Claude or ChatGPT to HubSpot](https://lowob.com/research/how-to-connect-claude-or-chatgpt-to-hubspot/) and [connecting an assistant to Google Workspace safely](https://lowob.com/research/how-to-connect-an-ai-assistant-to-google-workspace-safely/).

## Common questions

### Is there an official MCP server for QuickBooks?

Yes. Intuit's GitHub organization publishes a [QuickBooks Online MCP server](https://github.com/intuit/quickbooks-online-mcp-server) that runs on the user's own computer and needs an Intuit developer app. It covers 29 record types, most with create, read, update and delete, and you can turn off the tools that write. The repository page was read on December 23, 2026.

### Do official MCP servers cost extra?

Not at the vendors that give an answer. HubSpot says every seat includes access from AI tools at no additional cost, Google's Standard Tier is free up to 5,000 requests a day per product, and Zendesk's server is free during its early access program. The other six products on this page don't state a cost, so ask before you roll one out to the whole team. You'll also pay for the assistant's own subscription.

### Which official MCP server is safest to connect first?

The safest one to start with is a server that can't change anything. Dropbox describes read-only search and fetch actions on its Dash server, and a Google connection limited to read-only scopes can't send or delete. Once you've used the read-only one for a few weeks, you can add a server that writes.

## Next move

Write the five jobs down the side of a page, put the app your company already uses beside each one, and mark which have a row in the table above. Then connect one read-only server this week and leave money for last.

A list only tells you which servers exist. A **lowob** SYNAPSE audit maps the tools a team already pays for, which assistants are connected to them, what each connection can change and who approved it. It starts from $1,000, set by scope on a free one-hour consultation.

[Book **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [Google for Developers: Configure the Google Workspace MCP servers](https://developers.google.com/workspace/guides/configure-mcp-servers) (last updated December 12, 2026), accessed December 14, 2026
- [Google for Developers: Usage tiers and quotas for Google Workspace APIs and MCP servers](https://developers.google.com/workspace/guides/quota-usage-tiers) (last updated December 9, 2026), accessed December 14, 2026
- [HubSpot Developers: MCP](https://developers.hubspot.com/mcp), accessed December 14, 2026
- [HubSpot Knowledge Base: Set up and use the HubSpot connector for Claude](https://knowledge.hubspot.com/integrations/set-up-and-use-the-hubspot-connector-for-claude) (last updated November 17, 2026), accessed December 14, 2026
- [Stripe Docs: Model Context Protocol (MCP)](https://docs.stripe.com/mcp), accessed December 14, 2026
- [GitHub: XeroAPI/xero-mcp-server](https://github.com/XeroAPI/xero-mcp-server), read December 23, 2026
- [GitHub: intuit/quickbooks-online-mcp-server](https://github.com/intuit/quickbooks-online-mcp-server), read December 23, 2026
- [Box Developer Docs: Box MCP server, remote](https://developer.box.com/guides/box-mcp/remote/), accessed December 14, 2026
- [Dropbox Help: Set up the MCP server](https://help.dropbox.com/integrations/set-up-MCP-server), accessed December 14, 2026
- [Intercom Developers: MCP](https://developers.intercom.com/docs/guides/mcp), accessed December 14, 2026
- [Zendesk Help: Connecting external AI agents to the Zendesk MCP server or Zendesk AI agents (EAP)](https://support.zendesk.com/hc/en-us/articles/11400026079130), accessed December 14, 2026
- **lowob** RESEARCH: [The best MCP servers for sales and marketing teams](https://lowob.com/research/best-mcp-servers-for-gtm/), Notion and Slack rows checked November 28, 2026

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). The best MCP servers for small business (2027), by job. **lowob**. Published December 14, 2026, updated December 24, 2026. [https://lowob.com/research/best-mcp-servers-for-small-business/](https://lowob.com/research/best-mcp-servers-for-small-business/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.
