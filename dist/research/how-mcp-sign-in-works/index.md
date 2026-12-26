# How MCP Sign-In Works

Source: https://lowob.com/research/how-mcp-sign-in-works/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: MCP sign-in uses an OAuth 2.1-based flow for remote servers. Step by step, the RFCs it relies on, dated changes since 2025, and what is still draft.

**MCP sign-in is the OAuth 2.1-based authorization flow that lets an MCP client get a user's permission to use a protected HTTP MCP server, then send a bearer token with each request.** Authorization is optional in the MCP specification. When a remote server requires it, the server acts as an OAuth resource server and the client follows the flow below. Local stdio servers are told not to use this flow and to read credentials from the environment instead. OAuth 2.1 is still an IETF draft.

**IN SHORT:** MCP sign-in lets an AI app ask you to approve access to a remote server, and then it uses a limited token instead of your password. It's optional and rests on a draft standard, and the question to ask is whose identity the connection carries.

## Key facts

| Field | Value |
| --- | --- |
| Term | MCP authorization (sign-in) |
| Also called | MCP auth, MCP OAuth |
| Created by | Specified in the MCP spec. The authorization framework was first added in revision 2025-03-26 ([changelog](https://github.com/modelcontextprotocol/modelcontextprotocol)) |
| First released | Mar 26, 2025 (spec revision 2025-03-26) |
| Current version | Spec revision 2026-07-28. It cites OAuth 2.1 draft-13 and Client ID Metadata Document draft-00. The latest drafts **lowob** read are OAuth 2.1 v2-1-18 (Dec 11, 2026, [oauth-wg repository](https://github.com/oauth-wg/oauth-v2-1)) and CIMD -03 (Nov 2, 2026) |
| Required or optional | Optional. When supported, HTTP servers SHOULD follow the spec; stdio servers SHOULD NOT and read credentials from the environment |
| Roles | MCP server: OAuth 2.1 resource server. MCP client: OAuth 2.1 client. A separate authorization server issues tokens |
| Standards used | OAuth 2.1 (draft), RFC 6750, RFC 8414, RFC 7591, RFC 8707, RFC 9728, RFC 9207, Client ID Metadata Documents (draft), OpenID Connect Discovery |
| Related terms | OAuth, PKCE, bearer token, scope, resource indicator, protected resource metadata, DCR, CIMD |
| Checked | December 20, 2026 |

## How does MCP sign-in work, step by step?

It takes eight steps, and your password never reaches the assistant. Say you add your company's CRM to your AI assistant. The assistant tries the CRM's MCP server and gets told to sign in, so a browser tab opens on your CRM login and you approve "read accounts and deals". Back in the assistant, the connection now works with a limited token. Removing the connection should end access, but to be sure, revoke the app in your CRM account settings too.

![The client calls without a token and gets a 401 that points to the server's metadata, discovers the sign-in server, identifies itself, the user approves in a browser, the client swaps a code for a token with PKCE, sends it as a bearer token, and the server checks audience and scope.](https://lowob.com/assets/research/visuals/how-mcp-sign-in-works-2.svg)

MCP sign-in in eight steps

Text version of this visual

1. Trigger: 1. Client calls the server with no token: The server replies 401.
2. Agent step: 2. Server says where to sign in: WWW-Authenticate points to its metadata (RFC 9728).
3. Agent step: 3. Client reads the sign-in server's metadata: OAuth or OpenID Connect discovery.
4. Agent step: 4. Client identifies itself: Pre-registered details first, then a metadata document, then DCR.
5. Person approves: 5. You sign in and approve: Browser, PKCE challenge, resource named.
6. Agent step: 6. Client swaps the code for a token: PKCE verifier proves it is the same client.
7. Tool call: 7. Client sends the token on each request: Authorization: Bearer ...
8. Output: 8. Server checks audience and scope: Rejects tokens meant for other servers.

Notice step 5. It's the only step with a person in it, and it's where the scopes (the list of things you're approving) appear. Read them.

There are two details if you already know OAuth. To discover the sign-in server, the client uses OAuth or OpenID Connect metadata (RFC 8414 is one of the two routes the spec names). And in step 8 the server has to reject tokens meant for other servers, which is the job of the resource parameter below.

## Is MCP authorization required?

No. The spec says authorization is optional, and when an HTTP server does use it, the server should follow the OAuth 2.1-based flow. Local stdio servers shouldn't follow that flow and should read credentials from the environment instead. A public read-only server may not need any sign-in at all.

## What standards does it use?

It uses a whole stack of them, and the one in the name isn't finished. OAuth 2.1 is an Internet-Draft, and the MCP spec cites an earlier version (draft-13) than the latest (v2-1-18, tagged Dec 11, 2026), so say "OAuth 2.1-based" and "IETF draft" until it's published as an RFC. The deployed standard is still OAuth 2.0, which is RFC 6749 (2012).

| Piece | What it does |
| --- | --- |
| Protected resource metadata (RFC 9728) | Servers must implement it. It tells the client where to sign in. Clients must use it for discovery |
| Resource indicator (RFC 8707) | Clients must include the resource parameter in authorization and token requests. It ties a token to one server, so a malicious server can't reuse a token meant for another |
| PKCE (RFC 7636) | A check that only the app that started sign-in can finish it. MCP clients must use it |
| Issuer check (RFC 9207) | Clients must validate a present issuer (iss) parameter |
| Bearer token (RFC 6750) | Sent on each request |

## How does a client register?

A client can register in three ways, and [the spec gives an order](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/docs/specification/2026-07-28/basic/authorization/client-registration.mdx). If the client already has pre-registered details for that server, it should use those. If it doesn't, it uses a Client ID Metadata Document (CIMD) when the authorization server supports them, which is the usual route when the two have never met. Dynamic Client Registration (DCR, RFC 7591) is the fallback, but it's now deprecated and only kept for backwards compatibility. If none of those work, the client asks you to enter the client details yourself.

With a CIMD, an app can register without a prior relationship. The client's ID is an HTTPS URL that points to a JSON document describing the client. MCP clients and authorization servers should support it, and it's an IETF draft itself.

## How did MCP authorization change from 2025 to 2026?

It got tighter with every revision.

| Date | Milestone | Source |
| --- | --- | --- |
| Mar 26, 2025 | Authorization framework based on OAuth 2.1 added; Streamable HTTP added | [MCP repository](https://github.com/modelcontextprotocol/modelcontextprotocol), 2025-03-26 changelog |
| Apr 2025 | IETF publishes RFC 9728, OAuth 2.0 Protected Resource Metadata, which MCP servers use to say where to sign in | [RFC 9728](https://www.rfc-editor.org/info/rfc9728) |
| Jun 18, 2025 | MCP servers classed as OAuth resource servers; clients must use Resource Indicators (RFC 8707) | [MCP repository](https://github.com/modelcontextprotocol/modelcontextprotocol), 2025-06-18 changelog |
| Nov 25, 2025 | Client ID Metadata Documents added as a recommended registration method; OpenID Connect discovery; incremental scope consent | [MCP repository](https://github.com/modelcontextprotocol/modelcontextprotocol), 2025-11-25 changelog |
| Jul 28, 2026 | Clients must validate a present issuer (iss) parameter (RFC 9207). Dynamic Client Registration is deprecated in favor of Client ID Metadata Documents. The revision text also requires PKCE | [MCP repository](https://github.com/modelcontextprotocol/modelcontextprotocol), 2026-07-28 changelog and authorization page |
| Dec 11, 2026 | OAuth 2.1 draft-ietf-oauth-v2-1-18 tagged. MCP still pins draft-13, so the spec lags the draft | [oauth-wg repository](https://github.com/oauth-wg/oauth-v2-1), tags |

MCP sign-in exists because early MCP servers were local programs that kept credentials in environment variables. Once servers moved to the web, clients needed a standard way to sign a user in to a server they'd never met, without a shared password and without every server inventing its own login. The OAuth parts rely on IETF standards that other people wrote.

## What about local (stdio) servers?

They skip all of this. A local server runs as a program on your computer, so the spec tells it to read credentials from the environment, such as an environment variable or a secrets manager. See [remote vs local MCP servers](https://lowob.com/research/remote-vs-local-mcp-servers/).

## What can go wrong?

Three mistakes come up a lot.

1. **"MCP requires OAuth."** It doesn't. Authorization is optional.
2. **"MCP uses OAuth 2.1."** It uses an OAuth 2.1 Internet-Draft plus several RFCs.
3. **"Remote MCP means signed in as me."** It depends on the server. One that uses a shared credential can return the same data to every user, no matter who's asking, so check whose identity the connection carries. **lowob**'s [AI connector page](https://lowob.com/research/what-is-an-ai-connector/) explains why.

The spec also explains why servers have to check a token's audience, and it forbids passing a token through to other services. **lowob** hasn't tested individual products against these rules, so don't read this page as a rating of any vendor. There are two related mix-ups too. An API key identifies an app and rarely expires, while MCP sign-in gives a limited token after a person approves it. Single sign-on proves who you are, and MCP sign-in grants an app limited access to a server, and the two often run together.

For controls, see the [MCP security checklist](https://lowob.com/research/mcp-security-checklist/), [what is agent identity?](https://lowob.com/research/what-is-agent-identity/) and [what is permission-aware retrieval?](https://lowob.com/research/what-is-permission-aware-retrieval/)

## What should you check on a remote server?

Copy this into your review:

1. Does it use OAuth with your own account, or one shared credential?
2. Which scopes does the sign-in screen list? They should be as narrow as the task allows.
3. Is the token tied to this server (resource parameter), not reusable elsewhere?
4. How do you revoke it, and who can?
5. For local servers: where does the key live (environment variable, secrets manager)?
6. Is the vendor following the current spec revision (2026-07-28)?

## What lowob would do

For each remote MCP server your team uses, write down whose sign-in it runs on and which scopes it was granted. Where the server allows it, replace shared credentials with per-person sign-in. Then check again after the next spec revision, since the drafts underneath are still moving.

## Common questions

### Does MCP require OAuth?

No. The spec makes authorization optional. An HTTP server that uses it should follow the OAuth 2.1-based flow, and a local stdio server should read credentials from the environment.

### Is OAuth 2.1 a finished standard?

No. As of December 20, 2026 it's an IETF draft, version 18, tagged December 11, 2026. The MCP spec cites an earlier draft, version 13.

### What is a Client ID Metadata Document?

It's a way for an app to register without a prior relationship. The client's ID is an HTTPS URL that points to a JSON document that describes the client.

### Why does an MCP token name the server?

The resource parameter (RFC 8707) ties a token to one MCP server, so a malicious server can't reuse a token meant for another.

### Do I need to sign in to every MCP server?

You only need to for the ones that use authorization. Public read-only servers may not need it.

### Is a remote MCP server safe if it uses OAuth?

OAuth reduces the risk but doesn't remove it, and you should still keep scopes narrow and log tool calls.

### What is PKCE?

A check that only the app that started sign-in can finish it (RFC 7636, September 2015). MCP clients must use it.

### Where does the token live?

In the host app, per server. Removing the connection should revoke it, but check the app list in that service's account settings to be sure.

In this series · AI terms

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Pick one remote MCP server your team uses and find out whose sign-in it runs on and which scopes it has. If it runs on one shared credential, ask the vendor whether it supports per-person sign-in.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-how-mcp-sign-in-works) Starts with a free one-hour consultation.

## Sources

- [Model Context Protocol specification repository](https://github.com/modelcontextprotocol/modelcontextprotocol): 2026-07-28 authorization and security pages; changelogs for 2025-03-26, 2025-06-18, 2025-11-25 and 2026-07-28
- [RFC 9728, OAuth 2.0 Protected Resource Metadata, rfc-editor.org](https://www.rfc-editor.org/info/rfc9728)
- [OAuth 2.1 draft repository, oauth-wg](https://github.com/oauth-wg/oauth-v2-1)
- Related on **lowob**: [What is the Model Context Protocol?](https://lowob.com/research/what-is-the-model-context-protocol/), [Remote vs local MCP servers](https://lowob.com/research/remote-vs-local-mcp-servers/), [MCP security checklist](https://lowob.com/research/mcp-security-checklist/)

*Checked December 20, 2026. By* ***lowob*** *RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). How MCP Sign-In Works. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/how-mcp-sign-in-works/](https://lowob.com/research/how-mcp-sign-in-works/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected the order in which an MCP client picks a registration method.
- December 20, 2026: First published.
