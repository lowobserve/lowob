# How OAuth came to be, and why AI agents now depend on it

Source: https://lowob.com/research/how-oauth-came-to-be/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: OAuth started as a 2007 community spec so apps could act for you without your password. Its RFCs, OAuth 2.1, and why MCP depends on it. Checked Dec 2026.

**OAuth is an open standard that lets an app act on your behalf at another service, with limited permissions you approve, without ever seeing your password.** The app receives an access token scoped to what you allowed (for example, "read calendar"), and you can revoke it later. OAuth 2.0 is defined in RFC 6749 (October 2012); OAuth 2.1, which folds in a decade of security fixes, is still an IETF draft in December 2026.

**IN SHORT:** OAuth is like a valet key, which lets an app drive your account a little without you handing over the master key. It began as a community spec in December 2007 and became an IETF standard in 2012, and since 2025 it's been how AI agents get permission through MCP.

## Key facts

| Fact | Detail |
| --- | --- |
| Created by | A group of 17 authors who published OAuth Core 1.0 on December 4, 2007 ([OAuth Core 1.0](https://oauth.net/core/1.0/)) |
| First standardized | OAuth 2.0 is RFC 6749, October 2012, which obsoletes RFC 5849 (OAuth 1.0) ([IETF](https://datatracker.ietf.org/doc/html/rfc6749)) |
| Current deployed version | OAuth 2.0, plus RFC 9700, the security best current practice, dated January 2025 ([RFC Editor](https://www.rfc-editor.org/rfc/rfc9700.html)) |
| Next version | OAuth 2.1 is an IETF draft, latest dated December 11, 2026, not yet an RFC ([oauth.net/specs](https://oauth.net/specs/)) |
| Standards body | IETF OAuth Working Group ([IETF](https://datatracker.ietf.org/doc/html/rfc6749)) |
| MCP link | MCP's authorization framework has been "based on OAuth 2.1" since revision 2025-03-26 ([MCP changelog](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/docs/specification/2025-03-26/changelog.mdx)) |

![OAuth began as a 2007 community spec to stop apps asking for passwords, became RFC 6749 in 2012, and since 2025 underpins how AI agents get permission through MCP.](https://lowob.com/assets/research/visuals/how-oauth-came-to-be-1.svg)

OAuth replaced shared passwords in 2007, and AI agents made it central again in 2025

Text version of this visual

1. Dec 4, 2007 (origin): OAuth Core 1.0. Source: oauth.net.
2. Oct 2012 (standard): RFC 6749 OAuth 2.0. Source: IETF.
3. Jan 2025 (standard): Security BCP, RFC 9700. Source: rfc-editor.
4. Mar 26, 2025 (adoption): MCP adopts OAuth 2.1. Source: MCP changelog.
5. Apr 2025 (standard): RFC 9728 resource metadata. Source: rfc-editor.
6. Nov 25, 2025 (adoption): MCP: client ID metadata documents. Source: MCP changelog.
7. Dec 11, 2026 (shift): OAuth 2.1 draft, still not an RFC. Source: oauth.net/specs.
8. Now, Dec 2026: Where it stands: OAuth 2.0 deployed, 2.1 draft, MCP the new big consumer

## How it came about

Where a row says "Read", **lowob** read the primary record on December 20, 2026, or on the later date the row gives. Every row lists its sources.

| Date | Milestone | Source | Evidence |
| --- | --- | --- | --- |
| December 4, 2007 | OAuth Core 1.0 is published by 17 authors, so sites can share data "without requiring Users to disclose their Service Provider credentials". | [OAuth Core 1.0](https://oauth.net/core/1.0/) | Read |
| June 24, 2009 | OAuth Core 1.0 Revision A replaces the first version to fix a session-fixation flaw. | [OAuth Core 1.0](https://oauth.net/core/1.0/) | Read December 23, 2026 |
| April 2010 | OAuth 1.0 is published as informational RFC 5849. | [RFC 5849](https://www.rfc-editor.org/rfc/rfc5849.txt) | Read December 23, 2026 |
| October 2012 | RFC 6749, The OAuth 2.0 Authorization Framework, edited by Dick Hardt. | [IETF](https://datatracker.ietf.org/doc/html/rfc6749) | Read |
| October 2012 | RFC 6750 defines bearer tokens. | RFC 6750 | Read |
| February 25, 2014 | OpenID Connect Core 1.0 adds sign-in (identity) on top of OAuth 2.0. | [OpenID Foundation](https://openid.net/specs/openid-connect-core-1_0-final.html) | Read December 23, 2026 |
| July and September 2015 | RFC 7591, Dynamic Client Registration, and RFC 7636, PKCE (proof key for code exchange, which protects public clients such as mobile apps). | [RFC 7591, RFC 7636](https://oauth.net/specs/) | Read |
| August 2019 | RFC 8628, the device authorization grant for TVs and command-line tools. | [RFC 8628](https://www.rfc-editor.org/rfc/rfc8628.txt) | Read December 23, 2026 |
| January 2025 | RFC 9700, Best Current Practice for OAuth 2.0 Security. | [RFC Editor](https://www.rfc-editor.org/rfc/rfc9700.html) | Month read from the page title |
| March 26, 2025 | MCP revision 2025-03-26 adds an authorization framework "based on OAuth 2.1". | [MCP changelog](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/docs/specification/2025-03-26/changelog.mdx) | Read |
| April 2025 | RFC 9728, OAuth 2.0 Protected Resource Metadata. | [RFC Editor](https://www.rfc-editor.org/rfc/rfc9728.html) | Month read from the page title |
| June 18, 2025 | MCP classifies servers as OAuth resource servers and requires RFC 8707 resource indicators. | [MCP changelog](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/docs/specification/2025-06-18/changelog.mdx) | Read |
| November 25, 2025 | MCP recommends OAuth Client ID Metadata Documents for client registration. | [MCP changelog](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/docs/specification/2025-11-25/changelog.mdx) | Read |
| July 28, 2026 | MCP requires clients to validate the `iss` parameter (RFC 9207) and bind credentials to their issuer. It also deprecates Dynamic Client Registration (RFC 7591) in favor of Client ID Metadata Documents. | [MCP changelog](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/docs/specification/2026-07-28/changelog.mdx) | Read |
| December 11, 2026 | Latest OAuth 2.1 draft (draft-ietf-oauth-v2-1) is dated; still not an RFC. | [oauth.net/specs](https://oauth.net/specs/) | Read |

![How OAuth connects to the terms around it. The term OAuth sits in the middle, linked to access token, scope, PKCE, OpenID Connect, API key, SSO, MCP authorization, agent identity.](https://lowob.com/assets/research/visuals/how-oauth-came-to-be-2.svg)

How OAuth connects to the terms around it

Text version of this visual

- The term: OAuth
- Related: access token
- Related: scope
- Related: PKCE
- Related: OpenID Connect
- Related: API key
- Related: SSO
- Related: MCP authorization
- Related: agent identity

## Why did OAuth happen?

In the mid-2000s, if an app wanted your contacts or photos from another site, it asked for your password there, and that gave it full access until you changed the password. OAuth swapped the password for a limited token that you can revoke. Five forces shaped what came next.

1. **The password anti-pattern.** If you handed over a password, you handed over everything, while a token can be scoped and taken back.
2. **APIs needed delegated access.** As web APIs spread (see [how REST and webhooks took over](https://lowob.com/research/how-webhooks-and-rest-took-over/)), there had to be a standard answer to "who is this request for?"
3. **2.0 traded strictness for reach.** OAuth 1.0 required request signing that was hard to implement. OAuth 2.0 relied on HTTPS and bearer tokens instead and became a framework with lots of options. It spread fast and left security gaps.
4. **The gaps were patched one RFC at a time.** PKCE, native-app guidance, the security best current practice (RFC 9700) and OAuth 2.1 tighten the defaults: authorization code with PKCE for everyone, no implicit grant, no password grant.
5. **AI agents made it urgent.** An agent that books meetings or reads your mail is acting for a person. MCP based its sign-in on OAuth 2.1 in March 2025, because OAuth was already the standard way to do exactly that, even though 2.1 itself was and still is a draft. For the full MCP story, see [how MCP came about](https://lowob.com/research/how-mcp-came-about/).

## Where does OAuth stand in December 2026?

OAuth 2.0 (RFC 6749) is the deployed standard. OAuth 2.1 remains a draft, and its latest version is dated December 11, 2026. RFC 9700 from January 2025 is the security baseline.

The most visible new user of it is MCP's authorization spec. Its 2025 and 2026 revisions each added OAuth pieces, including resource indicators, protected-resource metadata, client ID metadata documents and issuer validation. If you're choosing agent tools, that's the part of the spec that decides who can do what. For the security side, see [what agent identity is](https://lowob.com/research/what-is-agent-identity/) and the [MCP security checklist](https://lowob.com/research/mcp-security-checklist/).

## What does it look like when you use it?

Say you click "Sign in with Google" on a scheduling app and approve "see your calendar". The app gets an OAuth token that can read your calendar. It never sees your Google password, and you can remove its access in your Google account settings.

## What gets mixed up with OAuth?

- **OAuth vs OpenID Connect.** OAuth grants access (authorization), and OpenID Connect, which is built on it, tells an app who you are (authentication). "Sign in with" buttons usually use both.
- **OAuth vs an API key.** An API key is a static secret for an app. An OAuth token is usually issued per user, scoped and revocable.
- **OAuth vs SSO.** SSO (single sign-on) is the experience of one login for many apps. It can be built on SAML or OpenID Connect.

For a plain definition, see [what is OAuth](https://lowob.com/research/what-is-oauth/).

## What we'd do

There are three habits worth setting up, and you can get all of them going this week.

1. **Prefer OAuth over pasted secrets.** If an AI tool asks you to paste in a password or a long-lived API key, look for one that connects with OAuth instead, which gives you access you can revoke later.
2. **Run a 10-minute grant review each quarter.**
3. Open each major account's connected-apps page. Google, Microsoft and Slack each have one.
4. Remove any app nobody on the team uses.
5. For AI tools and agents, check scopes and choose read-only where you can.
6. Note which grants belong to a person who has left, revoke them, and reconnect under a current owner.
7. **Ask one question before you buy an agent platform.** Do its MCP connectors use OAuth with per-user consent, or one shared admin token? Agent connectors pile up fast, and with a shared token, one leak opens everything.

## Common questions

### Who created OAuth?

A group of 17 authors published OAuth Core 1.0 on December 4, 2007. The IETF published it as RFC 5849 in April 2010 and replaced it with OAuth 2.0 (RFC 6749) in October 2012.

### What is the difference between OAuth 2.0 and 2.1?

OAuth 2.1 takes out the insecure options (the implicit and password grants), requires PKCE and pulls later RFCs together. As of December 2026 it's still a draft.

### Is OAuth 2.1 finished?

No. The latest IETF draft is dated December 11, 2026, and it has not been published as an RFC.

### Is OAuth a login?

Not by itself. OAuth lets an app get to resources for you, and OpenID Connect, layered on OAuth 2.0, is what tells the app who you are.

### Does MCP use OAuth?

Yes. MCP's authorization for HTTP transports has been based on OAuth 2.1 since revision 2025-03-26. MCP servers act on your data in other services, and that's the delegated-access problem OAuth solves.

### Can I revoke OAuth access?

Yes, you can. Most big providers, including Google, Microsoft and Slack, list connected apps in your account settings, and removing one cuts off its access. It isn't always instant, because [some services use short-lived tokens](https://www.rfc-editor.org/rfc/rfc7009.txt) that can keep working until they expire.

In this series · AI terms

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Open the connected-apps page on one major account, see which grants your team no longer uses, and bring any questions to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-how-oauth-came-to-be) Starts with a free one-hour consultation.

## Sources

- [OAuth Core 1.0](https://oauth.net/core/1.0/)
- [RFC 6749, IETF](https://datatracker.ietf.org/doc/html/rfc6749)
- [OAuth specs list, oauth.net](https://oauth.net/specs/)
- [RFC 9700](https://www.rfc-editor.org/rfc/rfc9700.html) and [RFC 9728](https://www.rfc-editor.org/rfc/rfc9728.html)
- MCP changelogs: [2025-03-26](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/docs/specification/2025-03-26/changelog.mdx), [2025-06-18](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/docs/specification/2025-06-18/changelog.mdx), [2025-11-25](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/docs/specification/2025-11-25/changelog.mdx), [2026-07-28](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/docs/specification/2026-07-28/changelog.mdx)

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). How OAuth came to be, and why AI agents now depend on it. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/how-oauth-came-to-be/](https://lowob.com/research/how-oauth-came-to-be/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added that MCP deprecated Dynamic Client Registration on July 28, 2026.
- December 23, 2026: Confirmed four dates that were marked unconfirmed (2009, 2010, 2014 and 2019) and corrected what happens to tokens when you remove an app.
- December 20, 2026: First published.
