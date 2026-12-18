# Remote vs local MCP servers: which to use, with a table

Source: https://lowob.com/research/remote-vs-local-mcp-servers/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-14
Updated: 2026-12-14
Function: Strategy

> Summary: Use the vendor's remote MCP server when one exists; run a local one only for data on the machine. The rule, a seven-row decision table and nine vendor examples.

Use the vendor's remote MCP server whenever one exists, and run a local server only when the data lives on the machine itself or the vendor publishes nothing else. A remote server is a web address the assistant signs in to with OAuth; a local server is a program the assistant starts on the user's computer, holding its credentials in that computer's environment.

**IN SHORT:** Remote is the default for business software, because the vendor patches it, the sign-in can be revoked in one place and nothing is installed. Local is for files, databases and developer tools on the machine, and for the vendors that only ship a package. The trade is control for upkeep: a local server does exactly what the installed version does until someone updates it.

For what MCP is, see [the MCP explainer](https://lowob.com/research/what-is-the-model-context-protocol/). This piece covers one choice inside it.

## The rule, and the three exceptions

**Rule:** if the vendor hosts a server, use that.

**Exceptions:**

1. **The data is on the machine.** Local files, a local database, a code repository. A remote server cannot reach them.
2. **The vendor only ships a local server.** Xero and Intuit publish accounting servers as packages that run on the user's computer.
3. **The assistant cannot reach a remote one, or the network forbids it.** Stripe's documentation notes that an IT administrator on a managed device might block connections to external MCP servers.

## What the specification says

The Model Context Protocol specification, revision dated July 28, 2026, defines two standard transports and says protocol behavior is the same on both.

| | stdio (local) | Streamable HTTP (remote) |
|---|---|---|
| How the spec describes it | Messages over the standard streams of a subprocess the client launches | Each message is an HTTP POST to a single MCP endpoint |
| Who starts it | The assistant's app, on the same machine | Nobody on the user's side; it is already running at an address |
| Sign-in | Authorization is optional in the spec; a stdio server is expected to take credentials from the environment | An HTTP server that supports authorization follows the spec's OAuth 2.1-based flow |
| Older variant | None | Intercom marks its legacy SSE address deprecated in favor of Streamable HTTP |

The spec's own summary of stdio is "newline-delimited messages over the standard streams of a client-launched subprocess." That sentence is the whole security story of a local server: it is a program on the computer, started with the user's privileges.

## Decision table

| Question | If yes | Why |
|---|---|---|
| Does the vendor host a server? | Remote | Vendor patches it; sign-in is OAuth; nothing installed |
| Will people use it from a web or mobile assistant? | Remote | Claude's help center says custom connectors run from Anthropic's cloud, "not from your local device" |
| Does an admin need one place to switch access off? | Remote | Hosted servers put the control in the vendor's admin console |
| Is the data on the user's own disk? | Local | A hosted server cannot see it |
| Does the vendor publish only a package? | Local | No other official route |
| Is the task unattended, with no person to sign in? | Either, with a key | Stripe documents agent API keys for clients that cannot use OAuth |
| Is there a compliance reason the data cannot pass through another host? | Local, after review | The server's traffic stays on the machine; the model provider still sees results |

## Nine vendors, and what each ships

All read on the vendor's own page on December 14, 2026, except the two repositories, whose pages were captured in November 2026.

| Vendor | Remote | Local | Vendor's own steer |
|---|---|---|---|
| Google Workspace | Nine servers at Google-hosted addresses | None; a separate CLI exists | Remote |
| HubSpot | mcp.hubspot.com, OAuth with PKCE | A developer server set up through the HubSpot CLI, for coding agents | Remote for CRM data; local for building on HubSpot |
| Stripe | mcp.stripe.com, OAuth or agent API key | Setup through the Stripe CLI points clients at the hosted server | Remote |
| Intercom | US and EU hosted addresses | None listed | Remote |
| Dropbox | mcp.dropbox.com/dash | A server on GitHub | Remote: Dropbox says the local one is updated less often |
| CoinGecko | A keyless address and a Pro address | An npm package that needs Node.js | Both offered |
| Dune | api.dune.com/mcp/v1 | None; the docs say there is nothing to install | Remote |
| Xero | None on the repository page | An npm package run with a client ID and secret | Local only |
| QuickBooks Online | None on the repository page | A stdio server run with OAuth client credentials and a refresh token | Local only |

The pattern is plain. Vendors with a hosted product host the server. The two that ship local only are both accounting systems, and both store long-lived credentials in the machine's environment.

## Worked example: the same job both ways

*Illustrative setup, drawn from the vendors' documented steps.* A four-person firm wants its assistant to read invoices.

**Remote, with Stripe.** One address, mcp.stripe.com. Each person signs in through Stripe's OAuth page. Stripe's documentation says OAuth sessions end 14 days after the first authorization, and an administrator can view and revoke any team member's sessions in the Dashboard. Things installed: 0. Secrets stored on laptops: 0. Places to switch it off: 1.

**Local, with Xero.** Each of the four laptops needs Node.js, the package, and a client ID and client secret in a configuration file. Things installed: 4. Secrets stored on laptops: 4 × 2 = 8. Places to switch it off: the Xero developer portal, plus each laptop where the secret still sits.

Neither is wrong. The local route is the only official one Xero offers. But the count of 8 stored secrets against 0 is what "upkeep" means in practice, and it grows by two with every person added.

## What changes over time

Hosted addresses and sign-in rules move, and the vendor moves them:

- Stripe's MCP server stops accepting full-access secret keys and non-agent restricted keys on January 11, 2027; clients move to an agent API key or OAuth.
- Intercom has deprecated its legacy SSE address in favor of Streamable HTTP.
- The specification itself marks Dynamic Client Registration as deprecated and kept for backward compatibility.

With a remote server the vendor carries most of that work. With a local one, the installed version stays as it is until someone updates it, which is how a server ends up two revisions behind without anyone deciding that.

## Building one

A team that writes its own server faces the same choice. Local is quicker to start, since there is no hosting and no sign-in to build. Remote is what other people can use: Cloudflare's guide deploys a server at a workers.dev address ending in /mcp over Streamable HTTP, and notes that without authentication anyone can connect. [What it costs to run an MCP server](https://lowob.com/research/what-it-costs-to-run-an-mcp-server/) prices the hosted route line by line, and the [MCP security checklist](https://lowob.com/research/mcp-security-checklist/) covers what to review before either goes live.

## Common questions

### Can ChatGPT or Claude on the web use a local MCP server?

Not directly. Claude's help center says custom connectors added by URL run from Anthropic's cloud, not from the user's device, so the server has to be reachable on the internet. Local servers work with desktop apps and coding tools that can start a program on the same machine.

### Is a local MCP server more private?

The server's own traffic stays on the machine, but whatever it returns still goes to the assistant's model. A local server keeps the vendor's hosted endpoint out of the path; it does not keep the data away from the AI provider.

### Does the MCP specification prefer one over the other?

No. The July 28, 2026 revision defines two standard transports, stdio and Streamable HTTP, and says protocol behavior is identical on both. It sets different expectations for sign-in: HTTP servers follow its OAuth-based authorization, and stdio servers take credentials from the environment.

## Sources

- [Model Context Protocol specification: Transports](https://modelcontextprotocol.io/specification/latest/basic/transports) (revision 2026-07-28), accessed December 14, 2026
- [Model Context Protocol specification: Authorization](https://modelcontextprotocol.io/specification/latest/basic/authorization) (revision 2026-07-28), accessed December 14, 2026
- [Claude Help Center: Use connectors to extend Claude's capabilities](https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities), accessed December 14, 2026
- [HubSpot Developers: MCP](https://developers.hubspot.com/mcp), accessed December 14, 2026
- [Stripe Docs: Model Context Protocol (MCP)](https://docs.stripe.com/mcp), accessed December 14, 2026
- [CoinGecko API Docs: MCP server](https://docs.coingecko.com/docs/mcp-server), accessed December 14, 2026
- [Dune Docs: MCP](https://docs.dune.com/api-reference/agents/mcp), accessed December 14, 2026
- [Dropbox Help: Set up the MCP server](https://help.dropbox.com/integrations/set-up-MCP-server), accessed December 14, 2026
- [Intercom Developers: MCP](https://developers.intercom.com/docs/guides/mcp), accessed December 14, 2026
- [Cloudflare Docs: Build a remote MCP server](https://developers.cloudflare.com/agents/guides/remote-mcp-server/) (last updated December 1, 2026), accessed December 14, 2026
- [GitHub: XeroAPI/xero-mcp-server](https://github.com/XeroAPI/xero-mcp-server), page as captured November 10, 2026, read December 14, 2026
- [GitHub: intuit/quickbooks-online-mcp-server](https://github.com/intuit/quickbooks-online-mcp-server), page as captured November 3, 2026, read December 14, 2026
- [Google for Developers: Configure the Google Workspace MCP servers](https://developers.google.com/workspace/guides/configure-mcp-servers) (last updated December 12, 2026), accessed December 14, 2026

## Next move

List every MCP server already connected to the team's assistants and write "remote" or "local" beside each. For each local one, note which laptop it runs on, which secret it holds and when it was last updated. Any with a hosted equivalent is a candidate to switch.

That list is the start of an inventory. A **lowob** SYNAPSE audit builds the full one: every assistant, connector and server a team runs, where each lives, what it can change and who can switch it off. **lowob** SYNAPSE audit: starting from $1,000, set by scope on a free one-hour consultation.

**[Book lowob SYNAPSE →](https://lowob.com/synapse/)** Starts with a free one-hour consultation.
