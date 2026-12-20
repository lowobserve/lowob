# How OAuth came to be, and why AI agents now depend on it

Source: https://lowob.com/research/how-oauth-came-to-be/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: OAuth started as a 2007 community spec so apps could act for you without your password. Its RFCs, OAuth 2.1, and why MCP depends on it. Checked Dec 2026.

<section id="answer">

**OAuth is an open standard that lets an app act on your behalf at another service, with limited permissions you approve, without ever seeing your password.** The app receives an access token scoped to what you allowed (for example, "read calendar"), and you can revoke it later. OAuth 2.0 is defined in RFC 6749 (October 2012); OAuth 2.1, which folds in a decade of security fixes, is still an IETF draft in December 2026.

</section>

**IN SHORT:** OAuth is a valet key. It lets an app drive your account a little, without handing over the master key. It began as a community spec in December 2007, became an IETF standard in 2012, and since 2025 it is how AI agents get permission through MCP.

## Key facts

| Fact | Detail |
|---|---|
| Created by | A group of 17 authors who published OAuth Core 1.0 on December 4, 2007 ([OAuth Core 1.0](https://oauth.net/core/1.0/)) |
| First standardized | OAuth 2.0 is RFC 6749, October 2012, which obsoletes RFC 5849 (OAuth 1.0) ([IETF](https://datatracker.ietf.org/doc/html/rfc6749)) |
| Current deployed version | OAuth 2.0, plus RFC 9700, the security best current practice, dated January 2025 ([RFC Editor](https://www.rfc-editor.org/rfc/rfc9700.html)) |
| Next version | OAuth 2.1 is an IETF draft, latest dated December 11, 2026, not yet an RFC ([oauth.net/specs](https://oauth.net/specs/)) |
| Standards body | IETF OAuth Working Group ([IETF](https://datatracker.ietf.org/doc/html/rfc6749)) |
| MCP link | MCP's authorization framework has been "based on OAuth 2.1" since revision 2025-03-26 ([MCP changelog](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/docs/specification/2025-03-26/changelog.mdx)) |

Visual: OAuth replaced shared passwords in 2007, and AI agents made it central again in 2025

1. Dec 4, 2007 (origin): OAuth Core 1.0. Source: oauth.net.
2. Oct 2012 (standard): RFC 6749 OAuth 2.0. Source: IETF.
3. Jan 2025 (standard): Security BCP, RFC 9700. Source: rfc-editor.
4. Mar 26, 2025 (adoption): MCP adopts OAuth 2.1. Source: MCP changelog.
5. Apr 2025 (standard): RFC 9728 resource metadata. Source: rfc-editor.
6. Nov 25, 2025 (adoption): MCP: client ID metadata documents. Source: MCP changelog.
7. Dec 11, 2026 (shift): OAuth 2.1 draft, still not an RFC. Source: oauth.net/specs.
8. Now, Dec 2026: Where it stands: OAuth 2.0 deployed, 2.1 draft, MCP the new big consumer

## How it came about

"Read" means **lowob** read the primary record on December 20, 2026. A few rows come from search-result titles, and some dates were not confirmed; those are marked.

| Date | Milestone | Source | Evidence |
|---|---|---|---|
| December 4, 2007 | OAuth Core 1.0 is published by 17 authors, so sites can share data "without requiring Users to disclose their Service Provider credentials". | [OAuth Core 1.0](https://oauth.net/core/1.0/) | Read |
| 2009 | OAuth Core 1.0 Revision A fixes a session-fixation flaw. | [OAuth Core 1.0](https://oauth.net/core/1.0/) | Existence read. Date not confirmed |
| April 2010 | OAuth 1.0 is published as informational RFC 5849. | [RFC 6749 header](https://datatracker.ietf.org/doc/html/rfc6749) | Number read. Date not confirmed |
| October 2012 | RFC 6749, The OAuth 2.0 Authorization Framework, edited by Dick Hardt. | [IETF](https://datatracker.ietf.org/doc/html/rfc6749) | Read |
| October 2012 | RFC 6750 defines bearer tokens. | RFC 6750 | Not confirmed as of December 20, 2026 |
| February 2014 | OpenID Connect Core 1.0 adds sign-in (identity) on top of OAuth 2.0. | OpenID Foundation | Not confirmed as of December 20, 2026 |
| 2015 | RFC 7591, Dynamic Client Registration, and RFC 7636, PKCE (proof key for code exchange, which protects public clients such as mobile apps). | [oauth.net/specs](https://oauth.net/specs/) | Numbers read. Dates not confirmed |
| 2019 | RFC 8628, the device authorization grant for TVs and command-line tools. | [oauth.net/specs](https://oauth.net/specs/) | Number read. Date not confirmed |
| January 2025 | RFC 9700, Best Current Practice for OAuth 2.0 Security. | [RFC Editor](https://www.rfc-editor.org/rfc/rfc9700.html) | Month read from the page title |
| March 26, 2025 | MCP revision 2025-03-26 adds an authorization framework "based on OAuth 2.1". | [MCP changelog](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/docs/specification/2025-03-26/changelog.mdx) | Read |
| April 2025 | RFC 9728, OAuth 2.0 Protected Resource Metadata. | [RFC Editor](https://www.rfc-editor.org/rfc/rfc9728.html) | Month read from the page title |
| June 18, 2025 | MCP classifies servers as OAuth resource servers and requires RFC 8707 resource indicators. | [MCP changelog](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/docs/specification/2025-06-18/changelog.mdx) | Read |
| November 25, 2025 | MCP recommends OAuth Client ID Metadata Documents for client registration. | [MCP changelog](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/docs/specification/2025-11-25/changelog.mdx) | Read |
| July 28, 2026 | MCP requires clients to validate the `iss` parameter (RFC 9207) and bind credentials to their issuer. | [MCP changelog](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/docs/specification/2026-07-28/changelog.mdx) | Read |
| December 11, 2026 | Latest OAuth 2.1 draft (draft-ietf-oauth-v2-1) is dated; still not an RFC. | [oauth.net/specs](https://oauth.net/specs/) | Read |

## Why did OAuth happen?

In the mid-2000s, an app that wanted your contacts or photos asked for your password at the other site. That gave it full access, forever. OAuth swapped the password for a limited, revocable token. Five forces shaped what came next.

1. **The password anti-pattern.** Handing over a password meant handing over everything. A token can be scoped and taken back.
2. **APIs needed delegated access.** As web APIs spread (see [how REST and webhooks took over](https://lowob.com/research/how-webhooks-and-rest-took-over/)), "who is this request for?" needed a standard answer.
3. **2.0 traded strictness for reach.** OAuth 1.0 required request signing that was hard to implement. OAuth 2.0 relied on HTTPS and bearer tokens and became a framework with many options. It spread fast and left security gaps.
4. **The gaps were patched one RFC at a time.** PKCE, native-app guidance, the security best current practice (RFC 9700) and OAuth 2.1 tighten the defaults: authorization code with PKCE for everyone, no implicit grant, no password grant.
5. **AI agents made it urgent.** An agent that books meetings or reads mail acts for a person. MCP adopted OAuth 2.1 in March 2025 because it was the existing standard for exactly that. The full MCP story is in [how MCP came about](https://lowob.com/research/how-mcp-came-about/).

## Where does OAuth stand in December 2026?

OAuth 2.0 (RFC 6749) is the deployed standard. OAuth 2.1 remains a draft, and its latest version is dated December 11, 2026. RFC 9700 from January 2025 is the security baseline.

MCP's authorization spec is the most visible new consumer. Its 2025 and 2026 revisions each added OAuth pieces: resource indicators, protected-resource metadata, client ID metadata documents and issuer validation. If you are choosing agent tools, that is the part of the spec that decides who can do what. For the security side, see [what agent identity is](https://lowob.com/research/what-is-agent-identity/) and the [MCP security checklist](https://lowob.com/research/mcp-security-checklist/).

## What does it look like when you use it?

You click "Sign in with Google" on a scheduling app and approve "see your calendar". The app gets an OAuth token that can read your calendar. It never sees your Google password, and you can remove its access in your Google account settings.

## What gets mixed up with OAuth?

- **OAuth vs OpenID Connect.** OAuth grants access (authorization). OpenID Connect, built on it, tells an app who you are (authentication). "Sign in with" buttons usually use both.
- **OAuth vs an API key.** An API key is a static secret for an app. An OAuth token is issued per user, scoped and revocable.
- **OAuth vs SSO.** SSO (single sign-on) is the experience of one login for many apps. It can be built on SAML or OpenID Connect.

For a plain definition, see [what is OAuth](https://lowob.com/research/what-is-oauth/).

## What we'd do

Three habits cover most of the risk, and you can start all of them this week.

1. **Prefer OAuth over pasted secrets.** If an AI tool asks you to paste a password or a long-lived API key, look for one that connects with OAuth instead. You can revoke OAuth access later.
2. **Run a 10-minute grant review each quarter.**
   1. Open each major account's connected-apps page. Google, Microsoft and Slack each have one.
   2. Remove any app nobody on the team uses.
   3. For AI tools and agents, check scopes and choose read-only where you can.
   4. Note which grants belong to a person who has left, revoke them, and reconnect under a current owner.
3. **Ask one question before you buy an agent platform.** Do its MCP connectors use OAuth with per-user consent, or one shared admin token? Agent connectors pile up fast, and a shared token means one leak opens everything.

## Common questions

### Who created OAuth?

A group of 17 authors published OAuth Core 1.0 on December 4, 2007. The IETF later standardized it as OAuth 2.0.

### What is the difference between OAuth 2.0 and 2.1?

OAuth 2.1 removes insecure options (the implicit and password grants), requires PKCE and consolidates later RFCs. As of December 2026 it is still a draft.

### Is OAuth 2.1 finished?

No. The latest IETF draft is dated December 11, 2026, and it has not been published as an RFC.

### Is OAuth a login?

Not by itself. OAuth lets an app access resources for you. OpenID Connect, layered on OAuth 2.0, is what tells the app who you are.

### Does MCP use OAuth?

Yes. Since revision 2025-03-26, MCP's authorization for HTTP transports has been based on OAuth 2.1. MCP servers act on your data in other services, which is the delegated-access problem OAuth solves.

### Can I revoke OAuth access?

Yes. Each provider lists connected apps in account settings, and removing one invalidates its tokens.

## Sources

- [OAuth Core 1.0](https://oauth.net/core/1.0/)
- [RFC 6749, IETF](https://datatracker.ietf.org/doc/html/rfc6749)
- [OAuth specs list, oauth.net](https://oauth.net/specs/)
- [RFC 9700](https://www.rfc-editor.org/rfc/rfc9700.html) and [RFC 9728](https://www.rfc-editor.org/rfc/rfc9728.html)
- MCP changelogs: [2025-03-26](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/docs/specification/2025-03-26/changelog.mdx), [2025-06-18](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/docs/specification/2025-06-18/changelog.mdx), [2025-11-25](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/docs/specification/2025-11-25/changelog.mdx), [2026-07-28](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/docs/specification/2026-07-28/changelog.mdx)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [What Is Agent Identity and an Agent Registry?](https://lowob.com/research/what-is-agent-identity/)
- [MCP Security Checklist: The Real Risks and 12 Controls (2027)](https://lowob.com/research/mcp-security-checklist/)
- [What Is the Model Context Protocol (MCP)?](https://lowob.com/research/what-is-the-model-context-protocol/)
- [MCP vs API Integrations: What Changes and What Does Not](https://lowob.com/research/mcp-vs-api-integrations/)
