# Credential vaults for AI agents compared

Source: https://lowob.com/research/credential-vaults-for-ai-agents-compared/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: Auth0 Token Vault, Arcade, Composio and Infisical Agent Vault compared on how they store agent credentials, who sees the secret, and what each costs.

**The right vault for AI agent credentials depends on the job: Auth0 Token Vault, Arcade and Composio store OAuth tokens for user-delegated access, while Infisical Agent Vault brokers API keys so the agent never sees them. Pick by who owns the credential. If it belongs to your user (their Google or Slack account), you want a token vault. If it belongs to you (your own API key), you want a secrets manager or a broker. Prices below come from each vendor's own page and were read on December 19 and 20, 2026.**

**IN SHORT:** "Vault" gets used for three different jobs, and most comparison lists mix them together. It can mean storing a user's OAuth tokens, storing your own keys or hiding the key from the agent entirely, so figure out which job you have before you look at a price.

## Key facts

| Fact | Detail |
| --- | --- |
| Auth0 Token Vault | Stores the refresh token after OAuth consent; the agent asks for a short-lived access token. "30+ integrations" plus custom OAuth 2.0 providers ([Auth0](https://auth0.com/features/token-vault)) |
| Auth0 plans | Free $0 up to 25,000 monthly active users; Essentials $35 a month and Professional $240 a month, both up to 500 monthly active users; Enterprise on request ([Auth0 pricing](https://auth0.com/pricing)) |
| Auth0 Token Vault on plans | Listed in the plan comparison with numbers (2, 3, 3, 4) and "+ADD-ON" on paid tiers. The page doesn't say what the numbers mean, and the add-on price isn't published ([Auth0 pricing](https://auth0.com/pricing)) |
| Arcade | Free $0 with 2,000 tool calls a month; Team $25 a month plus $0.01 per tool call; Enterprise custom ([Arcade](https://www.arcade.dev/pricing)) |
| Composio | Free $0, up to 3 members and 10,000 tool calls a month; Standard $18 per seat a month, marked "coming soon", 10,000 pooled calls a seat, extra calls $0.001 each ([Composio](https://composio.dev/pricing)) |
| Composio security | Credentials stored with AES-256 encryption, as Composio states; SSO (SAML or OIDC) on Standard and Enterprise ([Composio](https://composio.dev/pricing)) |
| Infisical secrets manager | Free $0 (5 identities); Pro $20 per identity a month billed annually; Advanced $40; Enterprise custom ([Infisical](https://infisical.com/pricing)) |
| Infisical Agent Vault | Pro $11 per 10,000 requests, first 5,000 requests each month free; credential brokering for HTTP APIs, CLIs and MCP servers ([Infisical](https://infisical.com/pricing)) |
| Nango | Free $0; pay-as-you-go $50 a month; Growth add-on $450 a month; $0.001 per tool call; "secure credentials storage, and token refreshing" ([Nango](https://nango.dev/pricing)) |
| Aembit | Agentic AI Starter free for 3 agents; Teams $20 per agent a month; Enterprise custom ([Aembit](https://aembit.io/pricing)) |
| HashiCorp Vault | Price not published on the page **lowob** read ([HashiCorp](https://www.hashicorp.com/)) |
| Standard | OAuth 2.0 Token Exchange is RFC 8693, a Proposed Standard from January 2020 ([IETF](https://datatracker.ietf.org/doc/html/rfc8693)) |

## Why can't agents just hold API keys?

They can, and many do, but if a key is sitting in an agent's prompt or config, the agent can leak it. An agent reads untrusted text all day (web pages, emails, tickets), and if it holds the secret, a poisoned page can talk it into revealing it.

There are two separate problems hiding in that. The first is whose access it is. If a sales agent reads one user's Gmail, the access belongs to that user, and they have to be able to revoke it. The second is who sees the raw secret, since a vault that hands the agent the key still leaves the agent holding it. For the concept behind this, see [what agent identity is](https://lowob.com/research/what-is-agent-identity/).

## What are the three kinds of "vault" for agents?

There are three jobs. Most vendors on this page mainly do one of them, though Infisical sells both a secrets manager and a broker.

| Kind | Who holds the secret | What the agent sees | Examples read by **lowob** |
| --- | --- | --- | --- |
| OAuth token vault | The vault holds a user's refresh token | A short-lived access token | Auth0 Token Vault, Composio, Arcade, Nango |
| Secrets manager | The vault holds your API keys and machine credentials | The key, when it asks and is allowed | Infisical secrets management, HashiCorp Vault |
| Credential broker | A proxy holds the key | Nothing. The proxy adds the credential to the call | Infisical Agent Vault, Aembit |

**lowob** placed Infisical and Aembit by how each one describes its product. Infisical calls Agent Vault "transparent credential brokering", and Aembit prices per agent identity. **lowob** hasn't tested either one.

## How does an OAuth token vault work?

With an OAuth token vault, the user approves access once, the vault keeps the long-lived token, and the agent only ever gets a short-lived one. Auth0's page describes it this way: after the user consents, Auth0 stores the refresh token, and the agent asks the vault for an access token when it needs one. Auth0 says the vault "handles access and refresh tokens automatically", so you don't have to build the refresh step yourself.

There are two standards underneath. RFC 8693 defines how one token is swapped for another. Then there's the [MCP authorization spec](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization), version 2026-07-28, which is based on OAuth 2.1 and says clients "MUST implement Resource Indicators for OAuth 2.0". It also makes authorization optional, so a given MCP server may not use any of this.

## Which vendors fit each job?

| Your situation | Kind to look at | Why |
| --- | --- | --- |
| Your product lets users connect their own Google, Slack or Salesforce to an agent | OAuth token vault | The access is the user's, so consent and revocation must be theirs |
| Internal agents calling your own APIs with service keys | Secrets manager or broker | No user consent step exists; the question is who sees the key |
| You want the agent to be unable to leak the key | Broker | The key never enters the agent's context |

**lowob** hasn't tested any of these vendors and doesn't name a winner. So for whichever pick above fits you, check the vendor's docs against your own stack first.

## What does each cost?

These are list prices, read on December 19 and 20, 2026. The units differ, so don't compare the columns directly.

| Vendor | Free tier | First paid tier | Meter |
| --- | --- | --- | --- |
| Auth0 | $0, 25,000 monthly active users | $35 a month (Essentials), 500 users | Users, plus a Token Vault add-on with no published price |
| Arcade | $0, 2,000 tool calls a month | $25 a month (Team) | $0.01 per tool call |
| Composio | $0, 10,000 tool calls, 3 members | $18 per seat a month (coming soon) | Seats, $0.001 per extra call |
| Infisical | $0, 5 identities | $20 per identity a month, billed annually | Identities; Agent Vault per 10,000 requests |
| Nango | $0 | $50 a month | $0.001 per tool call |
| Aembit | $0, 3 agents | $20 per agent a month | Agents |

### One worked workload

Say you have 5 agents making 20,000 tool calls a month between them. The figures below are **lowob**'s arithmetic from the published rates, so take them as an illustration and not a quote, and keep in mind that the meters measure different things.

| Vendor | Calculation | Result |
| --- | --- | --- |
| Arcade Team | $25 + 20,000 x $0.01 | $225 a month |
| Composio Standard | 5 seats x $18, with 10,000 pooled calls a seat | $90 a month, with the 20,000 calls inside the pool. Seats are people and not agents, so 2 seats at $36 would cover it too; plan marked "coming soon" |
| Infisical Agent Vault | 20,000 requests, first 5,000 free, 15,000 billable at $11 per 10,000 | $16.50 if billed pro rata, $22 if billed in full blocks. The page doesn't say, and it doesn't say whether the Pro plan fee applies on top |
| Aembit Teams | 5 agents x $20 | $100 a month |

**Compare prices within one kind.** Among the token vaults, the per-call rate is what moves the bill. $200 of Arcade's $225 is calls at $0.01 each, and at 40,000 calls the total would be $425. Composio and Nango both list $0.001 a call, so Nango's $50 plan would come to $70 for this workload even if it includes no calls. Among the brokers, Aembit charges by agent and Infisical Agent Vault by request. At $20 an agent against $11 per 10,000 requests, an agent would have to make more than about 18,000 requests a month before Aembit's Teams price is the lower one, assuming Infisical adds no plan fee.

## What do you get on audit, rotation and revocation?

**lowob** can only tell you what the vendors' pages say, and they say little. Auth0 describes automatic refresh of access and refresh tokens. Composio says credentials are stored with AES-256 encryption, which is a vendor claim that hasn't been verified, and Nango lists credential storage and token refreshing. The pages **lowob** read didn't cover audit logs, per-user revocation or key rotation, so ask each vendor directly. Treat any security claim as the vendor's, not as verified.

## Which should you pick for three scenarios?

- **A SaaS product whose users connect their own accounts.** Start with an OAuth token vault: Auth0 Token Vault, Composio, Arcade or Nango. Check the Auth0 add-on price first, since it isn't published.
- **Internal agents using your own API keys.** Look at a secrets manager (Infisical, HashiCorp Vault) or a broker (Infisical Agent Vault, Aembit). If you can, go with the broker so the agent never holds the key.
- **A regulated team.** Your extra step is evidence, meaning which vendor will show you audit logs, region options and an exit path. None of that is on the price pages, so it goes in the checklist below. Treat this as general information, not advice.

## What should you check before buying?

1. SOC 2 report: ask for it, and read the scope. **lowob** hasn't seen any vendor's.
2. Data region: where are the tokens stored?
3. Exit: can you export tokens or re-consent users if you leave?
4. Price unit: what exactly counts as a call, request, identity or agent?
5. Plan status: Composio's Standard plan is "coming soon" and Infisical Agent Vault is new. Re-check both before you plan around them.

## What lowob would do

1. Write down who owns each credential your agents use: the user or you.
2. Sort them into the three kinds above.
3. Shortlist two vendors per kind and read their docs rather than the comparison blogs, since a comparison blog may be run by one of the vendors it ranks.
4. Price your own workload, with your own call counts, and ask each vendor what counts as a billable unit.
5. Run one agent on a throwaway account first, and test revocation before you go further.

## Common questions

### What is a token vault?

A token vault is a service that stores a user's OAuth tokens on behalf of an app. The agent asks it for a short-lived token each time, so it isn't keeping the long-lived one.

### Is 1Password enough for AI agents?

**lowob** hasn't read 1Password's agent features, so it can't say. A password manager built for people does solve a different problem than a token vault or a broker, so check which of the three jobs you need first.

### Do agents ever see the real credential?

It depends on the kind. With a token vault they see a short-lived access token, and with a secrets manager they see the key. With a broker such as Infisical Agent Vault, the vendor describes a model where they don't.

### Auth0 Token Vault vs Composio?

Auth0 Token Vault is part of Auth0's identity platform, with plan pricing and an add-on whose price isn't published, while Composio prices on seats and tool calls. **lowob** hasn't tested either, so run both against your own integrations.

### How much does it cost?

Most vendors here have a free tier. In the example with 5 agents and 20,000 calls, the listed prices run from about $17 to $225 a month. The low end may leave out a plan fee, since Infisical's page doesn't say whether one applies on top, and the Composio figure is for a plan that was still marked "coming soon". Auth0's Token Vault add-on price isn't published.

## Next move

Write down who owns each credential your agents use, the user or you, and bring the list to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-credential-vaults-for-ai-agents-compared) Starts with a free one-hour consultation.

## Sources

- [Auth0 Token Vault](https://auth0.com/features/token-vault)
- [Auth0 pricing](https://auth0.com/pricing)
- [Arcade pricing](https://www.arcade.dev/pricing)
- [Composio pricing](https://composio.dev/pricing)
- [Infisical pricing](https://infisical.com/pricing)
- [Nango pricing](https://nango.dev/pricing)
- [Aembit pricing](https://aembit.io/pricing)
- [RFC 8693, OAuth 2.0 Token Exchange](https://datatracker.ietf.org/doc/html/rfc8693)
- Related on **lowob**: [What is agent identity](https://lowob.com/research/what-is-agent-identity/), [AI security, identity and governance](https://lowob.com/synapse/stack/ai-security-identity-and-governance/), [agent tools, browsing and sandboxes](https://lowob.com/synapse/stack/agent-tools-browsing-and-sandboxes/), [Composio](https://lowob.com/synapse/tools/composio/), [agent governance pilot](https://lowob.com/research/agent-governance-mixed-vendor-pilot/), [AI governance framework template](https://lowob.com/research/ai-governance-framework-template/), [agent frameworks, SDKs and standards](https://lowob.com/synapse/stack/agent-frameworks-sdks-and-standards/)

Want a second pair of eyes on your agent credentials? [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

Checked December 20, 2026. By **lowob** SYNAPSE.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Credential vaults for AI agents compared. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/credential-vaults-for-ai-agents-compared/](https://lowob.com/research/credential-vaults-for-ai-agents-compared/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Corrected the Composio example, since Standard lists 10,000 pooled calls a seat and seats are people, and added how the per-call and per-agent prices compare.
- December 23, 2026: Updated the MCP authorization reference to version 2026-07-28 and noted that the low end of the worked cost range may leave out a plan fee.
- December 20, 2026: First published.
