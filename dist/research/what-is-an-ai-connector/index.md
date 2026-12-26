# What Is an AI Connector?

Source: https://lowob.com/research/what-is-an-ai-connector/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-09-03
Updated: 2026-12-24
Function: Strategy

> Summary: An AI connector makes one business system readable or writable by an AI assistant or agent. Synced vs live designs, how permissions carry over, what to check.

An AI connector is an integration that makes one business system, such as email, a CRM or a shared drive, readable or writable by an AI assistant or agent. Some connectors copy content into an index ahead of time; others fetch it live when someone asks, increasingly through the Model Context Protocol (MCP). A good connector carries the source system's permissions with it, which makes those permissions the first thing to check. Connectors are wiring, so it makes sense to rent them rather than build them.

## What an AI connector means

On its own, an assistant only knows what you type into it, and a connector gives it a route into a system your company already runs.

There are two main designs, and Microsoft and Glean both document them.

|  | Synced (indexed) connector | Live (federated) connector |
| --- | --- | --- |
| Where data sits | Copied into the AI vendor's index | Stays in the source system |
| Freshness | As of the last sync | Current at the moment of the query |
| Permissions | Copied with each item, as of the last sync | Checked by the source, usually through the user's own sign-in |
| Strong at | Fast search across large volumes of documents | Current records and taking actions |
| Weak at | Lag on changes, including permission changes | Speed, and depends on the source's API limits |
| Typical build | Vendor crawler or indexing API | MCP server or direct API call |

Microsoft's documentation describes the synced kind precisely. Each item ingested "includes content, metadata (like title and URL), and an access control list (ACL) that enforces permissions". Connectors periodically check for changes, and admins set the sync frequency. Federated connectors keep data in the source and fetch it "in real time when users query Copilot or Search".

Connectors can also be read-only or able to write. If a connector can create a CRM task or draft an email, it can act, and you should set its tools to an [autonomy level](https://lowob.com/research/what-is-an-ai-autonomy-level/) as you would any agent. If it can send, it usually makes sense to turn that off.

## How permissions carry over

Enterprise connectors tend to make the same promise, which is that a user sees through the assistant only what they could already open. Microsoft states that search and Copilot "only show items to users who have access in the source system". Glean states that results "only show a user what they're already allowed to see in the source application".

Whether that promise holds comes down to two details. First, the connector must know who people are. Glean's native connectors collect identities, roles, groups and access control information alongside content, and if group memberships are missing or stale, permissions are wrong. Second, the credential matters. Anthropic's documentation notes that a custom connector using a shared credential can reach whatever that credential can access, regardless of who is asking, so one set up with an administrator's token gives every user an administrator's view.

So [permission-aware retrieval](https://lowob.com/research/what-is-permission-aware-retrieval/) is only as good as the permissions beneath it.

## Why it matters for a commercial team

Connectors are what turn a general assistant into a commercial one. A meeting brief that draws on the CRM, the last email thread and the current proposal needs three connectors and no custom code. In **lowob**'s model they sit in the wiring stage, between the store and reasoning, and the principle is to rent the wiring and own the record. Vendors maintain connectors for their own systems, and switching assistants shouldn't mean rebuilding them.

Anthropic's documentation also notes that enabling a connector for an organization "doesn't automatically grant anyone access": each person authenticates. That is the right default, because access follows people, and leavers should lose it when their accounts close.

## What to check before connecting

| Question | Why it matters |
| --- | --- |
| Does it use each person's own sign-in, or a shared credential? | Shared credentials flatten permissions |
| How often does it sync content and permissions? | A revoked share stays visible until the next sync |
| Which objects and fields does it read? | Pricing and notes fields are often the sensitive ones |
| Can it write, and can each write tool require approval? | Writes are actions at an autonomy level |
| Are its calls logged, and can you export the logs? | Audit and incident review |
| What happens when someone leaves? | Access should end with their account |

## What lowob would do

- **A connector is a route into one system.** It gives an assistant read or write access.
- **Synced connectors trade freshness for speed, and live ones do the opposite.** Know which one you're using.
- **Permissions are inherited, good and bad.** Check which credentials are used and how far the sync lags.
- **Rent connectors, own the record.** You can replace the wiring, but not your decisions.

## Common questions

### What are connectors in AI tools?

They're integrations that let an AI assistant or agent read from, and sometimes act in, a business system such as a CRM, email or file store, so its answers can draw on company data.

### What is the difference between a connector and MCP?

A connector is the general idea of linking an AI tool to one system. MCP is an open standard that many connectors are now built on, so one server can serve any compatible assistant.

### Do AI connectors respect file permissions?

Enterprise connectors are designed to show users only what they can already open in the source system. Whether they do depends on correct identity data, current syncs and per-user credentials.

## Sources and notes

- [Microsoft Learn, Microsoft 365 Copilot connectors gallery overview](https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/prebuilt-connectors-overview), accessed November 2026. Vendor documentation.
- [Microsoft Learn, Copilot connectors overview](https://learn.microsoft.com/en-us/microsoftsearch/connectors-overview), accessed November 2026. Vendor documentation.
- [Anthropic, Use the connectors directory to extend Claude's capabilities](https://support.claude.com/en/articles/11724452-use-the-connectors-directory-to-extend-claude-s-capabilities), accessed November 2026. Vendor help article; plan features change.
- [Glean, About connectors](https://docs.glean.com/connectors/about), accessed November 2026. Vendor documentation.
- The wiring stage and "rent the wiring, own the record" are **lowob**'s working method.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is an AI Connector?. **lowob**. Published September 3, 2026, updated December 24, 2026. [https://lowob.com/research/what-is-an-ai-connector/](https://lowob.com/research/what-is-an-ai-connector/)

BibTeX

```
@online{lowob2026whatisanaiconnector,
  author  = {{lowob RESEARCH}},
  title   = {What Is an AI Connector?},
  organization = {lowob},
  date    = {2026-09-03},
  urldate = {2026-09-03},
  url     = {https://lowob.com/research/what-is-an-ai-connector/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Corrected which kind of connector gives up freshness and which gives up speed.
- December 23, 2026: Corrected the update date, because this page already cited sources newer than the old one.
- Sep 3, 2026: First published.

## Next move

For each connector your assistant already uses, find out whether it runs on each person's sign-in or on one shared account. If a shared account is connected to commercial systems, put it at the top of this week's list.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
