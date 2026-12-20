# Credential vaults for AI agents compared

Source: https://lowob.com/research/credential-vaults-for-ai-agents-compared/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: Auth0 Token Vault, Arcade, Composio and Infisical Agent Vault compared on how they store agent credentials, who sees the secret, and what each costs.

<section id="answer">

**The best secure token vault for AI agent credentials depends on the job: Auth0 Token Vault, Arcade and Composio store OAuth tokens for user-delegated access, while Infisical Agent Vault brokers API keys so the agent never sees them. Pick by who owns the credential. If it belongs to your user (their Google or Slack account), you want a token vault. If it belongs to you (your own API key), you want a secrets manager or a broker. Prices below come from each vendor's own page and were read on December 19 and 20, 2026.**

</section>

**IN SHORT:** "Vault" gets used for three different jobs, and most comparison lists mix them together. One job stores a user's OAuth tokens, one stores your own keys, and one hides the key from the agent entirely. Decide which job you have before you look at a price.

## Key facts

| Fact | Detail |
|---|---|
| Auth0 Token Vault | Stores the refresh token after OAuth consent; the agent asks for a short-lived access token. "30+ integrations" plus custom OAuth 2.0 providers ([Auth0](https://auth0.com/features/token-vault)) |
| Auth0 plans | Free $0 up to 25,000 monthly active users; Essentials $35 a month and Professional $240 a month, both up to 500 monthly active users; Enterprise on request ([Auth0 pricing](https://auth0.com/pricing)) |
| Auth0 Token Vault on plans | Listed in the plan comparison with numbers (2, 3, 3, 4) and "+ADD-ON" on paid tiers. The page doesn't say what the numbers mean, and the add-on price isn't published ([Auth0 pricing](https://auth0.com/pricing)) |
| Arcade | Free $0 with 2,000 tool calls a month; Team $25 a month plus $0.01 per tool call; Enterprise custom ([Arcade](https://www.arcade.dev/pricing)) |
| Composio | Free $0, up to 3 members and 10,000 tool calls a month; Standard $18 per seat a month, marked "coming soon", extra calls $0.005 each ([Composio](https://composio.dev/pricing)) |
| Composio security | Credentials stored with AES-256 encryption, as Composio states; SSO (SAML or OIDC) on Standard and Enterprise ([Composio](https://composio.dev/pricing)) |
| Infisical secrets manager | Free $0 (5 identities); Pro $20 per identity a month billed annually; Advanced $40; Enterprise custom ([Infisical](https://infisical.com/pricing)) |
| Infisical Agent Vault | Pro $11 per 10,000 requests, first 5,000 requests each month free; credential brokering for HTTP APIs, CLIs and MCP servers ([Infisical](https://infisical.com/pricing)) |
| Nango | Free $0; pay-as-you-go $50 a month; Growth add-on $450 a month; $0.001 per tool call; "secure credentials storage, and token refreshing" ([Nango](https://nango.dev/pricing)) |
| Aembit | Agentic AI Starter free for 3 agents; Teams $20 per agent a month; Enterprise custom ([Aembit](https://aembit.io/pricing)) |
| HashiCorp Vault | Price not published on the page **lowob** read ([HashiCorp](https://www.hashicorp.com/)) |
| Standard | OAuth 2.0 Token Exchange is RFC 8693, a Proposed Standard from January 2020 ([IETF](https://datatracker.ietf.org/doc/html/rfc8693)) |

## Why can't agents just hold API keys?

They can, and many do, but a key sitting in an agent's prompt or config is a key the agent can leak. An agent reads untrusted text all day (web pages, emails, tickets). If it holds the secret, a poisoned page can talk it into revealing the secret.

Two separate problems hide in that. First, whose access is it? If a sales agent reads one user's Gmail, the access belongs to that user and must be revocable by that user. Second, who sees the raw secret? A vault that hands the agent the key still leaves the agent holding it. For the concept behind this, see [what agent identity is](https://lowob.com/research/what-is-agent-identity/).

## What are the three kinds of "vault" for agents?

There are three jobs, and every vendor on this page does mainly one of them.

| Kind | Who holds the secret | What the agent sees | Examples read by **lowob** |
|---|---|---|---|
| OAuth token vault | The vault holds a user's refresh token | A short-lived access token | Auth0 Token Vault, Composio, Arcade, Nango |
| Secrets manager | The vault holds your API keys and machine credentials | The key, when it asks and is allowed | Infisical secrets management, HashiCorp Vault |
| Credential broker | A proxy holds the key | Nothing. The proxy adds the credential to the call | Infisical Agent Vault, Aembit |

The Infisical and Aembit placements follow how each vendor describes its product: Infisical calls Agent Vault "transparent credential brokering", and Aembit prices per agent identity. **lowob** hasn't tested either one.

## How does an OAuth token vault work?

The user approves access once, the vault keeps the long-lived token, and the agent only ever gets a short-lived one. Auth0's page describes it this way: after the user consents, Auth0 stores the refresh token, and the agent asks the vault for an access token when it needs one. Auth0 says the vault "handles access and refresh tokens automatically". The refresh step is the part people usually build badly by hand.

Two standards sit underneath. RFC 8693 defines how one token is swapped for another. The draft MCP authorization spec is based on OAuth 2.1, says clients "MUST implement Resource Indicators for OAuth 2.0", and makes authorization optional, so a given MCP server may not use any of this.

## Which vendors fit each job?

| Your situation | Kind to look at | Why |
|---|---|---|
| Your product lets users connect their own Google, Slack or Salesforce to an agent | OAuth token vault | The access is the user's, so consent and revocation must be theirs |
| Internal agents calling your own APIs with service keys | Secrets manager or broker | No user consent step exists; the question is who sees the key |
| You want the agent to be unable to leak the key | Broker | The key never enters the agent's context |

**lowob** hasn't tested any of these vendors, so **lowob** doesn't name a winner. For each pick above, check the vendor's docs against your own stack first.

## What does each cost?

Prices below are list prices read on December 19 and 20, 2026. The units differ, so don't compare columns directly.

| Vendor | Free tier | First paid tier | Meter |
|---|---|---|---|
| Auth0 | $0, 25,000 monthly active users | $35 a month (Essentials), 500 users | Users, plus a Token Vault add-on with no published price |
| Arcade | $0, 2,000 tool calls a month | $25 a month (Team) | $0.01 per tool call |
| Composio | $0, 10,000 tool calls, 3 members | $18 per seat a month (coming soon) | Seats, $0.005 per extra call |
| Infisical | $0, 5 identities | $20 per identity a month, billed annually | Identities; Agent Vault per 10,000 requests |
| Nango | $0 | $50 a month | $0.001 per tool call |
| Aembit | $0, 3 agents | $20 per agent a month | Agents |

### One worked workload

Take 5 agents making 20,000 tool calls a month between them. This is **lowob**'s arithmetic from the published rates. It is an illustration, not a quote, and the meters measure different things.

| Vendor | Calculation | Result |
|---|---|---|
| Arcade Team | $25 + 20,000 x $0.01 | $225 a month |
| Composio Standard | 5 seats x $18 | $90 a month for seats; included calls on Standard not read; plan marked "coming soon" |
| Infisical Agent Vault | 20,000 requests, first 5,000 free, 15,000 billable at $11 per 10,000 | $16.50 if billed pro rata, $22 if billed in full blocks. The page doesn't say, and it doesn't say whether the Pro plan fee applies on top |
| Aembit Teams | 5 agents x $20 | $100 a month |

## What do you get on audit, rotation and revocation?

**lowob** can only say what the vendors' pages say, and the pages say little. Auth0 describes automatic refresh of access and refresh tokens. Composio says credentials are stored with AES-256 encryption, and that's a vendor claim that hasn't been verified. Nango lists credential storage and token refreshing. Audit logs, per-user revocation and key rotation weren't covered on the pages **lowob** read, so ask each vendor directly. Treat any security claim as the vendor's, not as verified.

## Which should you pick for three scenarios?

- **A SaaS product whose users connect their own accounts.** Start with an OAuth token vault: Auth0 Token Vault, Composio, Arcade or Nango. Check the Auth0 add-on price first, since it isn't published.
- **Internal agents using your own API keys.** A secrets manager (Infisical, HashiCorp Vault) or a broker (Infisical Agent Vault, Aembit). If you can, choose the broker so the agent never holds the key.
- **A regulated team.** The extra step is evidence: which vendor will show you audit logs, region options and an exit path. None of that is on the price pages, so it goes in the checklist below. Treat this as general information, not advice.

## What should you check before buying?

1. SOC 2 report: ask for it, and read the scope. **lowob** hasn't seen any vendor's.
2. Data region: where are the tokens stored?
3. Exit: can you export tokens or re-consent users if you leave?
4. Price unit: what exactly counts as a call, request, identity or agent?
5. Plan status: Composio's Standard plan is "coming soon" and Infisical Agent Vault is new. Re-check both before you plan around them.

## What we'd do

1. Write down who owns each credential your agents use: the user or you.
2. Sort them into the three kinds above.
3. Shortlist two vendors per kind and read the docs, not the comparison blogs. Most comparisons online are written by a competitor.
4. Price your own workload, with your own call counts, and ask each vendor what counts as a billable unit.
5. Run one agent on a throwaway account first, and test revocation before you go further.

## Common questions

### What is a token vault?

It's a service that stores a user's OAuth tokens on behalf of an app. The agent asks it for a short-lived token each time instead of keeping the long-lived one.

### Is 1Password enough for AI agents?

**lowob** hasn't read 1Password's agent features, so **lowob** can't say. A password manager built for people solves a different problem than a token vault or a broker, so check which of the three jobs you need first.

### Do agents ever see the real credential?

With a token vault they see a short-lived access token. With a secrets manager they see the key. With a broker such as Infisical Agent Vault, the vendor describes a model where they don't.

### Auth0 Token Vault vs Composio?

Auth0 Token Vault is part of Auth0's identity platform, with plan pricing and an add-on that isn't published. Composio prices on seats and tool calls. **lowob** hasn't tested either, so run both against your own integrations.

### How much does it cost?

From $0 on every vendor here to $225 a month in **lowob**'s 5-agent, 20,000-call example, depending on the meter. Auth0's Token Vault add-on price isn't published.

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

Want a second pair of eyes on your agent credentials? [Book **lowob** SYNAPSE](/contact/?offer=synapse).

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [What Is Agent Identity and an Agent Registry?](https://lowob.com/research/what-is-agent-identity/)
- [The Best AI Security and Governance Tools for 2027](https://lowob.com/synapse/stack/ai-security-identity-and-governance/)
- [The Best Agent Tools for Browsing, Search and Sandboxes in 2027](https://lowob.com/synapse/stack/agent-tools-browsing-and-sandboxes/)
- [Composio Review (2027)](https://lowob.com/synapse/tools/composio/)
- [Agent Governance Pilot Checklist for a Mixed-Vendor Stack](https://lowob.com/research/agent-governance-mixed-vendor-pilot/)
- [AI Governance Framework Template for Mid-Size Financial Firms](https://lowob.com/research/ai-governance-framework-template/)
- [The Best AI Agent Frameworks and SDKs for 2027](https://lowob.com/synapse/stack/agent-frameworks-sdks-and-standards/)
