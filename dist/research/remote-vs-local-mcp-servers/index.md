# Remote vs local MCP servers: which to use, with a table

Source: https://lowob.com/research/remote-vs-local-mcp-servers/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-14
Updated: 2026-12-23
Function: Strategy

> Summary: Use the vendor's remote MCP server when one exists; run a local one only for data on the machine. The rule, a seven-row decision table and nine vendor examples.

**If the vendor has a remote MCP server, use it, and only run a local one when the data lives on the machine itself or the vendor publishes nothing else. A remote server is a web address the assistant signs in to with OAuth, while a local server is a program the assistant starts on the user's computer, with its credentials held in that computer's environment.**

**IN SHORT:** For business software, remote is the default, because the vendor patches it, you can revoke the sign-in in one place and there's nothing to install. Local is for files, databases and developer tools on the machine, and for vendors that only ship a package. What you're trading is control for upkeep, since a local server does exactly what the installed version does until someone updates it.

If you're still figuring out what MCP is, start with [the MCP explainer](https://lowob.com/research/what-is-the-model-context-protocol/). This piece covers one choice inside it.

## The rule, and the three exceptions

**Rule:** if the vendor hosts a server, use that.

**Exceptions:**

1. **The data is on the machine.** Local files, a local database, a code repository. A remote server cannot reach them.
2. **The vendor only ships a local server for your data.** Intuit's QuickBooks Online repository describes a server that runs on the user's own computer.
3. **The assistant cannot reach a remote one, or the network forbids it.** Stripe's documentation notes that an IT administrator on a managed device might block connections to external MCP servers.

## What the specification says

The Model Context Protocol specification, revision dated July 28, 2026, defines two standard transports and says protocol behavior is the same on both.

|  | stdio (local) | Streamable HTTP (remote) |
| --- | --- | --- |
| How the spec describes it | Messages over the standard streams of a subprocess the client launches | Each message is an HTTP POST to a single MCP endpoint |
| Who starts it | The assistant's app, on the same machine | Nobody on the user's side; it is already running at an address |
| Sign-in | Authorization is optional in the spec; a stdio server is expected to take credentials from the environment | An HTTP server that supports authorization follows the spec's OAuth 2.1-based flow |
| Older variant | None | Intercom marks its legacy SSE address deprecated in favor of Streamable HTTP |

The spec sums up stdio as "newline-delimited messages over the standard streams of a client-launched subprocess." For security, that's the main thing to know about a local server, because it means a program on the computer, started with the user's privileges.

## Decision table

| Question | If yes | Why |
| --- | --- | --- |
| Does the vendor host a server? | Remote | Vendor patches it; sign-in is OAuth; nothing installed |
| Will people use it from a web or mobile assistant? | Remote | Claude's help center says custom connectors run from Anthropic's cloud, "not from your local device" |
| Does an admin need one place to switch access off? | Remote | Hosted servers put the control in the vendor's admin console |
| Is the data on the user's own disk? | Local | A hosted server cannot see it |
| Does the vendor publish only a package? | Local | No other official route |
| Is the task unattended, with no person to sign in? | Either, with a key | Stripe documents agent API keys for clients that cannot use OAuth |
| Is there a compliance reason the data cannot pass through another host? | Local, after review | The server runs on the machine, though it may still call outside services; the model provider still sees results |

## Nine vendors, and what each ships

All read on the vendor's own page on December 14, 2026, except Xero and QuickBooks Online, which were read December 23, 2026.

| Vendor | Remote | Local | Vendor's own steer |
| --- | --- | --- | --- |
| Google Workspace | Nine servers at Google-hosted addresses | None; a separate CLI exists | Remote |
| HubSpot | mcp.hubspot.com, OAuth with PKCE | A developer server set up through the HubSpot CLI, for coding agents | Remote for CRM data; local for building on HubSpot |
| Stripe | mcp.stripe.com, OAuth or agent API key | Setup through the Stripe CLI points clients at the hosted server | Remote |
| Intercom | US and EU hosted addresses | None listed | Remote |
| Dropbox | mcp.dropbox.com/dash | A server on GitHub | Remote: Dropbox says the local one is updated less often |
| CoinGecko | A keyless address and a Pro address | An npm package that needs Node.js | Both offered |
| Dune | api.dune.com/mcp/v1 | None; the docs say there is nothing to install | Remote |
| Xero | api.xero.com/mcp/v1, signed in to with OAuth 2.0 and PKCE. Paid plans include it, while free ones reach only the demo organization | An npm package run with a client ID and secret | Both offered |
| QuickBooks Online | None for company books. [Intuit's hosted server](https://claude.com/connectors/intuit-developer) is for developer setup and sandboxes | A stdio server run with OAuth client credentials and a refresh token | Local, going by the repository |

Eight of these nine vendors host a server for the business data itself. Intuit hosts one too, but [its listing](https://claude.com/connectors/intuit-developer) says it's there to help developers set up an API integration, and it isn't meant for running QuickBooks day to day. For your actual books, the official route **lowob** found is the local server, and its setup keeps a client ID, a client secret and a refresh token in a file on the machine. That can change, so check Intuit's developer site before you set that one up.

## Worked example: the same job both ways

*Illustrative setup, drawn from the vendors' documented steps.* A four-person firm wants its assistant to read invoices.

**Remote, with Stripe.** One address, mcp.stripe.com. Each person signs in through Stripe's OAuth page. Stripe's documentation says OAuth sessions end 14 days after the first authorization, and an administrator can view and revoke any team member's sessions in the Dashboard. Things installed: 0. Secrets stored on laptops: 0. Places to switch it off: 1.

**Local, with Xero's package.** Each of the four laptops needs Node.js, the package, and a client ID and client secret in a configuration file. Things installed: 4. Credentials stored on laptops: 4 × 2 = 8 (4 of them secrets). Places to switch it off: the Xero developer portal, plus each laptop where the secret still sits.

Both work, but 8 stored credentials against 0 is what "upkeep" means in practice, and every person you add grows it by two. Xero also [hosts a server now](https://developer.xero.com/faq/remote-mcp), and its sign-in needs no client secret, so check that route before you put the package on anyone's laptop.

## What changes over time

Hosted addresses and sign-in rules move, and it's the vendor that moves them:

- Stripe's MCP server stops accepting full-access secret keys and non-agent restricted keys on January 11, 2027; clients move to an agent API key or OAuth.
- Intercom has deprecated its legacy SSE address in favor of Streamable HTTP.
- The specification itself marks Dynamic Client Registration as deprecated and kept for backward compatibility.

With a remote server, the vendor does most of that work for you. A local one usually stays on the installed version until someone updates it, which is how a server ends up two revisions behind without anyone deciding it should. The exception is a setup that asks for the newest version each time it starts, as Xero's sample configuration does. That keeps it current, but it also means new code runs on the machine without anyone reviewing it.

## Building one

If your team writes its own server, you face the same choice. Local is quicker to get started, since there's no hosting and no sign-in to build, but remote is what other people can use. Cloudflare's guide deploys a server at a workers.dev address ending in /mcp over Streamable HTTP, and notes that without authentication anyone can connect. [What it costs to run an MCP server](https://lowob.com/research/what-it-costs-to-run-an-mcp-server/) prices the hosted route line by line, and the [MCP security checklist](https://lowob.com/research/mcp-security-checklist/) covers what to review before either goes live.

## Common questions

### Can ChatGPT or Claude on the web use a local MCP server?

Not directly. Claude's help center says custom connectors added by URL run from Anthropic's cloud, not from the user's device, so the server has to be reachable on the internet. Local servers work with desktop apps and coding tools that can start a program on the same machine.

### Is a local MCP server more private?

Only partly. If it reads files or a database on the machine, that step stays on the machine, but a local server for something like Xero or QuickBooks still has to call the vendor's service to get your data. Either way, whatever it returns goes to the assistant's model, so running it locally doesn't keep the data away from the AI provider.

### Does the MCP specification prefer one over the other?

No. The July 28, 2026 revision defines two standard transports, stdio and Streamable HTTP, and says protocol behavior is identical on both. It sets different expectations for sign-in: HTTP servers follow its OAuth-based authorization, and stdio servers take credentials from the environment.

## Next move

Start by listing every MCP server that's already connected to your team's assistants, and write "remote" or "local" beside each one. For the local ones, note which laptop each runs on, which secret it holds and when it was last updated. Any that has a hosted equivalent is a candidate to switch.

That list is a good start on an inventory, and a **lowob** SYNAPSE audit builds out the full one. It covers every assistant, connector and server your team runs, where each lives, what it can change and who can switch it off. **lowob** SYNAPSE audit: starting from $1,000, set by scope on a free one-hour consultation.

[Book **lowob** SYNAPSE →](https://lowob.com/synapse/)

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
- [Xero Developer: Remote MCP](https://developer.xero.com/faq/remote-mcp) and [GitHub: XeroAPI/xero-mcp-server](https://github.com/XeroAPI/xero-mcp-server), read December 23, 2026
- [GitHub: intuit/quickbooks-online-mcp-server](https://github.com/intuit/quickbooks-online-mcp-server), read December 23, 2026, and [Claude connectors: Intuit Developer](https://claude.com/connectors/intuit-developer), from a copy dated December 3, 2026
- [Google for Developers: Configure the Google Workspace MCP servers](https://developers.google.com/workspace/guides/configure-mcp-servers) (last updated December 12, 2026), accessed December 14, 2026

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Remote vs local MCP servers: which to use, with a table. **lowob**. Published December 14, 2026, updated December 23, 2026. [https://lowob.com/research/remote-vs-local-mcp-servers/](https://lowob.com/research/remote-vs-local-mcp-servers/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.
