# How MCP Sign-In Works

Source: https://lowob.com/research/how-mcp-sign-in-works/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: MCP sign-in uses an OAuth 2.1-based flow for remote servers. Step by step, the RFCs it relies on, dated changes since 2025, and what is still draft.

<section id="answer">

**MCP sign-in is the OAuth 2.1-based authorization flow that lets an MCP client get a user's permission to use a protected HTTP MCP server, then send a bearer token with each request.** Authorization is optional in the MCP specification. When a remote server requires it, the server acts as an OAuth resource server and the client follows the flow below. Local stdio servers are told not to use this flow and to read credentials from the environment instead. OAuth 2.1 is still an IETF draft.

</section>

**IN SHORT:** MCP sign-in lets an AI app ask you to approve access to a remote server, then use a limited token instead of your password. It's optional, and it rests on a draft standard. Whose identity the connection carries is the question to ask.

## Key facts

| Field | Value |
|---|---|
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

Eight steps, and your password never reaches the assistant. A plain example first. You add your company's CRM to your AI assistant. The assistant tries the CRM's MCP server and is told to sign in. A browser tab opens on your CRM login. You approve "read accounts and deals". Back in the assistant, the connection now works with a limited token. If you remove the connection, the token stops working.

Visual: MCP sign-in in eight steps

1. Trigger: 1. Client calls the server with no token: The server replies 401.
2. Agent step: 2. Server says where to sign in: WWW-Authenticate points to its metadata (RFC 9728).
3. Agent step: 3. Client reads the sign-in server's metadata: OAuth or OpenID Connect discovery.
4. Agent step: 4. Client identifies itself: Metadata document (preferred), pre-registered, or DCR.
5. Person approves: 5. You sign in and approve: Browser, PKCE challenge, resource named.
6. Agent step: 6. Client swaps the code for a token: PKCE verifier proves it is the same client.
7. Tool call: 7. Client sends the token on each request: Authorization: Bearer ...
8. Output: 8. Server checks audience and scope: Rejects tokens meant for other servers.
Notice step 5. It's the only step with a person in it, and it's where the scopes (the list of things you're approving) appear. Read them.

Two details for the fluent reader. The sign-in server's discovery uses OAuth or OpenID Connect metadata (RFC 8414 is one of the two routes the spec names). And in step 8 the server must reject tokens meant for other servers, which is the job of the resource parameter below.

## Is MCP authorization required?

No. The spec says authorization is optional. When an HTTP server uses it, the server should follow the OAuth 2.1-based flow. Local stdio servers should not follow that flow and should read credentials from the environment. Public read-only servers may need no sign-in at all.

## What standards does it use?

A stack of them. This is the part that surprises people, because "OAuth 2.1" isn't a finished standard. It's an Internet-Draft, and the MCP spec pins an earlier version (draft-13) than the latest (v2-1-18, tagged Dec 11, 2026). Say "OAuth 2.1-based" and "IETF draft" until it's published as an RFC. OAuth 2.0 is RFC 6749 (2012).

| Piece | What it does |
|---|---|
| Protected resource metadata (RFC 9728) | Servers must implement it. It tells the client where to sign in. Clients must use it for discovery |
| Resource indicator (RFC 8707) | Clients must include the resource parameter in authorization and token requests. It ties a token to one server, so a malicious server can't reuse a token meant for another |
| PKCE (RFC 7636) | A check that only the app that started sign-in can finish it. MCP clients must use it |
| Issuer check (RFC 9207) | Clients must validate a present issuer (iss) parameter |
| Bearer token (RFC 6750) | Sent on each request |

## How does a client register?

Three ways. Clients prefer Client ID Metadata Documents (CIMD), fall back to pre-registration, and can still use Dynamic Client Registration (DCR, RFC 7591), which is now deprecated and kept for backwards compatibility.

A CIMD lets an app register without a prior relationship: the client's ID is an HTTPS URL that points to a JSON document describing the client. MCP clients and authorization servers should support it. It's itself an IETF draft.

## How did MCP authorization change from 2025 to 2026?

It got tighter in every revision.

| Date | Milestone | Source |
|---|---|---|
| Mar 26, 2025 | Authorization framework based on OAuth 2.1 added; Streamable HTTP added | [MCP repository](https://github.com/modelcontextprotocol/modelcontextprotocol), 2025-03-26 changelog |
| Apr 2025 | IETF publishes RFC 9728, OAuth 2.0 Protected Resource Metadata, which MCP servers use to say where to sign in | [RFC 9728](https://www.rfc-editor.org/info/rfc9728) |
| Jun 18, 2025 | MCP servers classed as OAuth resource servers; clients must use Resource Indicators (RFC 8707) | [MCP repository](https://github.com/modelcontextprotocol/modelcontextprotocol), 2025-06-18 changelog |
| Nov 25, 2025 | Client ID Metadata Documents added as a recommended registration method; OpenID Connect discovery; incremental scope consent | [MCP repository](https://github.com/modelcontextprotocol/modelcontextprotocol), 2025-11-25 changelog |
| Jul 28, 2026 | Clients must validate a present issuer (iss) parameter (RFC 9207). Dynamic Client Registration is deprecated in favor of Client ID Metadata Documents. The revision text also requires PKCE | [MCP repository](https://github.com/modelcontextprotocol/modelcontextprotocol), 2026-07-28 changelog and authorization page |
| Dec 11, 2026 | OAuth 2.1 draft-ietf-oauth-v2-1-18 tagged. MCP still pins draft-13, so the spec lags the draft | [oauth-wg repository](https://github.com/oauth-wg/oauth-v2-1), tags |

Why it exists: early MCP servers were local programs with credentials in environment variables. Once servers moved to the web, clients needed a standard way to sign a user in to a server they had never met, without a shared password and without every server inventing its own login. The OAuth parts rely on IETF standards written by others.

## What about local (stdio) servers?

They skip all this. A local server runs as a program on your computer, so the spec tells it to read credentials from the environment, such as an environment variable or a secrets manager. See [remote vs local MCP servers](https://lowob.com/research/remote-vs-local-mcp-servers/).

## What can go wrong?

Three common mistakes.

1. **"MCP requires OAuth."** It doesn't. Authorization is optional.
2. **"MCP uses OAuth 2.1."** It uses an OAuth 2.1 Internet-Draft plus several RFCs.
3. **"Remote MCP means signed in as me."** A server using one shared credential can return the same data to every user, regardless of who asks. Check whose identity the connection carries. **lowob**'s [AI connector page](https://lowob.com/research/what-is-an-ai-connector/) explains why.

The spec also explains why servers must check a token's audience and forbids passing a token through to other services. **lowob** hasn't tested individual products against these rules, so don't read this page as a rating of any vendor. Two related mix-ups: an API key identifies an app and rarely expires, while MCP sign-in gives a limited token after a person approves it. And single sign-on proves who you are, while MCP sign-in grants an app limited access to a server. They often run together.

For controls, see the [MCP security checklist](https://lowob.com/research/mcp-security-checklist/), [what is agent identity?](https://lowob.com/research/what-is-agent-identity/) and [what is permission-aware retrieval?](https://lowob.com/research/what-is-permission-aware-retrieval/)

## What should you check on a remote server?

Copy this into your review:

1. Does it use OAuth with your own account, or one shared credential?
2. Which scopes does the sign-in screen list? Narrower than the task needs is better.
3. Is the token tied to this server (resource parameter), not reusable elsewhere?
4. How do you revoke it, and who can?
5. For local servers: where does the key live (environment variable, secrets manager)?
6. Is the vendor following the current spec revision (2026-07-28)?

## What we'd do

For each remote MCP server your team uses, record whose sign-in it runs on and which scopes it was granted. Replace shared credentials with per-person sign-in where the server allows it. Re-check after the next spec revision, because the drafts underneath are still moving.

## Common questions

### Does MCP require OAuth?

No. The spec says authorization is optional. When an HTTP server uses it, the server should follow the OAuth 2.1-based flow. Local stdio servers should read credentials from the environment.

### Is OAuth 2.1 a finished standard?

No. As of December 20, 2026 it's an IETF draft, version 18, tagged December 11, 2026. The MCP spec cites an earlier draft, version 13.

### What is a Client ID Metadata Document?

A way for an app to register without a prior relationship. The client's ID is an HTTPS URL that points to a JSON document describing the client.

### Why does an MCP token name the server?

The resource parameter (RFC 8707) ties a token to one MCP server, so a malicious server can't reuse a token meant for another.

### Do I need to sign in to every MCP server?

Only those that use authorization. Public read-only servers may not need it.

### Is a remote MCP server safe if it uses OAuth?

OAuth reduces risk but doesn't remove it. Scope narrowly and log tool calls.

### What is PKCE?

A check that only the app that started sign-in can finish it (RFC 7636, September 2015). MCP clients must use it.

### Where does the token live?

In the host app, per server. Removing the connection should revoke it.

## Sources

- [Model Context Protocol specification repository](https://github.com/modelcontextprotocol/modelcontextprotocol): 2026-07-28 authorization and security pages; changelogs for 2025-03-26, 2025-06-18, 2025-11-25 and 2026-07-28
- [RFC 9728, OAuth 2.0 Protected Resource Metadata, rfc-editor.org](https://www.rfc-editor.org/info/rfc9728)
- [OAuth 2.1 draft repository, oauth-wg](https://github.com/oauth-wg/oauth-v2-1)
- Related on **lowob**: [What is the Model Context Protocol?](https://lowob.com/research/what-is-the-model-context-protocol/), [Remote vs local MCP servers](https://lowob.com/research/remote-vs-local-mcp-servers/), [MCP security checklist](https://lowob.com/research/mcp-security-checklist/)

*Checked December 20, 2026. By the **lowob** RESEARCH.*

## Changelog

- December 20, 2026: First published.

## Related research

- [What Is the Model Context Protocol (MCP)?](https://lowob.com/research/what-is-the-model-context-protocol/)
- [MCP Security Checklist: The Real Risks and 12 Controls (2027)](https://lowob.com/research/mcp-security-checklist/)
- [Remote vs local MCP servers: which to use, with a table](https://lowob.com/research/remote-vs-local-mcp-servers/)
- [What Is an AI Connector?](https://lowob.com/research/what-is-an-ai-connector/)
- [What Is Agent Identity and an Agent Registry?](https://lowob.com/research/what-is-agent-identity/)
- [What Is Permission-Aware Retrieval?](https://lowob.com/research/what-is-permission-aware-retrieval/)
