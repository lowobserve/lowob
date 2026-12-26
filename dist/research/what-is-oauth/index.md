# What Is OAuth?

Source: https://lowob.com/research/what-is-oauth/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Function: Strategy

> Summary: OAuth lets you give an app limited access to your account without sharing your password. Dated history from RFC 6749 to the OAuth 2.1 draft.

**OAuth is an open standard that lets a user give one application limited access to their account on another service, without sharing their password.** The app sends the user to the service to approve specific permissions (scopes). The service then gives the app a token with only those permissions and a limited life. The widely deployed version is OAuth 2.0 (RFC 6749, October 2012). OAuth 2.1 is an IETF draft that folds in later security fixes and is not yet an RFC.

**IN SHORT:** OAuth lets you tell one app "you may use my account on another service, but only for this", without handing over your password. You can cancel it later from your account settings. OAuth 2.1 is still a draft.

## Key facts

| Field | Value |
| --- | --- |
| Term | OAuth |
| Also called | OAuth 2.0 (the version most people mean). "Sign in with Google" buttons use OAuth plus OpenID Connect |
| Created by | OAuth 2.0 ([RFC 6749](https://www.rfc-editor.org/info/rfc6749)) was edited by Dick Hardt. OAuth 2.1 is being written by Aaron Parecki, Dick Hardt and Torsten Lodderstedt ([oauth-v2-1 repository](https://github.com/oauth-wg/oauth-v2-1)) |
| First released | OAuth 2.0: October 2012 (RFC 6749, which obsoletes RFC 5849, OAuth 1.0) |
| Current version | Published standard: OAuth 2.0 (RFC 6749). In draft: OAuth 2.1, draft-ietf-oauth-v2-1-18 (tagged Dec 11, 2026), which would obsolete RFC 6749 and RFC 6750 ([oauth-v2-1 repository](https://github.com/oauth-wg/oauth-v2-1)) |
| Standard body | IETF OAuth Working Group |
| Related terms | Access token, scope, authorization server, PKCE, OpenID Connect, API key, MCP |
| Checked | December 20, 2026 |

## What is OAuth?

OAuth is a way to hand out limited, revocable access instead of a password. Apps used to ask for your password to reach another service, which gave the app full access that you couldn't limit, and you couldn't undo it without changing the password. OAuth replaces the password with a token.

Say you connect a scheduling app to your calendar. The app doesn't ask for your calendar password. It sends you to your calendar provider, which shows "This app wants to view your events" with an Allow button, and once you click Allow, the app gets a token that can only view events. You can cancel it from your account settings at any time.

There are three common confusions. OAuth is about authorization (what an app may do) and not authentication (who you are), and OpenID Connect adds identity on top. "OAuth" in marketing often means "sign in with a Google or Microsoft account", which is OAuth plus OpenID Connect. And OAuth 2.1 isn't a published standard yet, even though products say they support it.

## How does OAuth work, step by step?

You approve, the service issues a one-time code, and the app swaps the code for a token.

![The user is sent to the service, approves specific permissions, and the app exchanges a one-time code for a limited token that it uses until it expires or is revoked.](https://lowob.com/assets/research/visuals/what-is-oauth-2.svg)

OAuth swaps your password for a limited token

Text version of this visual

1. Trigger: You click Connect in the app: For example connect a calendar.
2. Agent step: App sends you to the service: It names the permissions it wants.
3. Person approves: You approve the listed permissions: Or you refuse.
4. Agent step: Service sends the app a one-time code: Back through your browser.
5. Tool call: App swaps the code for a token: Proves it is the same app (PKCE).
6. Output: App calls the service with the token: Only for the approved scopes, until revoked.

Notice that your password is never in this picture, and that you can say no at step three.

## What are scopes and tokens?

A scope is one permission the user approves, such as "view calendar events", and an access token is the limited, short-lived key the app receives for just those scopes. The authorization server is the part of the service that issues it after you approve.

Before you approve any OAuth screen, ask five questions:

1. Which app is asking, and is that the company you expect?
2. Which permissions (scopes)? Read only, or read and write?
3. Does it ask for more than the task needs (for example all mail, to book a meeting)?
4. Who can see or reuse the token (a shared admin account, or just you)?
5. Where do I revoke it later?

## OAuth vs API key vs password vs SSO

Each of these answers a different question. A password is the bluntest of them, because it opens the whole account to whoever has it and you can only take it back by changing it. The others compare with OAuth like this.

- **OAuth vs API key.** A key identifies an app and rarely expires, while OAuth gives a limited, short-lived token after a person approves it. See [what is an API key?](https://lowob.com/research/what-is-an-api-key/).
- **OAuth vs OpenID Connect.** OAuth says what an app may do. OpenID Connect adds who the user is.
- **OAuth vs single sign-on.** Single sign-on proves who you are to many apps. OAuth gives one app limited access to a service.
- **OAuth 2.0 vs 2.1.** OAuth 2.0 is a published RFC (6749, 2012). Version 2.1 is an Internet-Draft that consolidates later security advice, such as requiring PKCE.

## How it came about

OAuth 2.0 was published in October 2012 as RFC 6749, replacing OAuth 1.0 (RFC 5849). OAuth 2.1, which pulls later best practice together, is an IETF draft. It's still a draft after nearly seven years of work, but products already follow it, and MCP's authorization spec cites it.

| Date | Milestone | Source |
| --- | --- | --- |
| Oct 2012 | RFC 6749, "The OAuth 2.0 Authorization Framework", published as a Proposed Standard; obsoletes OAuth 1.0 (RFC 5849) | [RFC 6749](https://www.rfc-editor.org/info/rfc6749) |
| Jul 2015 | RFC 7591, OAuth 2.0 Dynamic Client Registration | [RFC 7591](https://www.rfc-editor.org/info/rfc7591) |
| Sept 2015 | RFC 7636 adds PKCE, protecting apps that cannot keep a secret | [RFC 7636](https://www.rfc-editor.org/info/rfc7636) |
| Feb 2020 | RFC 8707, Resource Indicators for OAuth 2.0 | [RFC 8707](https://www.rfc-editor.org/info/rfc8707) |
| Feb 10, 2020 | Work on OAuth 2.1 begins in a public repository with the commit "add initial rfc6749 text" by Aaron Parecki | [oauth-v2-1 repository](https://github.com/oauth-wg/oauth-v2-1), git log |
| Mar 2022 | RFC 9207, Authorization Server Issuer Identification | [RFC 9207](https://www.rfc-editor.org/info/rfc9207) |
| Mar 26, 2025 | MCP revision 2025-03-26 adopts an OAuth 2.1-based authorization framework for HTTP servers | MCP specification repository, 2025-03-26 changelog |
| Apr 2025 | RFC 9728, OAuth 2.0 Protected Resource Metadata, lets a server tell clients where to sign in; MCP requires it | [RFC 9728](https://www.rfc-editor.org/info/rfc9728) |
| Dec 11, 2026 | OAuth 2.1 draft-ietf-oauth-v2-1-18 tagged; still an Internet-Draft, not an RFC | [oauth-v2-1 repository](https://github.com/oauth-wg/oauth-v2-1), tag |

If you need the current status, check datatracker.ietf.org. The MCP authorization page also pins an older draft (13) while the latest tag is 18.

## What is PKCE and why does it matter?

PKCE (Proof Key for Code Exchange, RFC 7636, September 2015) protects the step where an app swaps a one-time code for a token. It stops someone who intercepts the code from using it. OAuth 2.1 makes it required for the authorization code flow.

## How do AI tools and MCP use OAuth?

For remote (HTTP) MCP servers, OAuth is how authorization is meant to work. The MCP spec says authorization is optional, but servers that use it should follow an OAuth 2.1-based flow, while local (stdio) servers should instead read credentials from the environment. Each person signs in to their own connector, which is why OAuth matters for AI tools that act for a user. If you want the local-versus-remote split, see [remote vs local MCP servers](https://lowob.com/research/remote-vs-local-mcp-servers/), and for the risks, the [MCP security checklist](https://lowob.com/research/mcp-security-checklist/).

## What lowob would do

Open the connected-apps page of your calendar, mail and CRM accounts and list what each AI tool is allowed to do. Remove anything you don't recognize or no longer use, and note which connections have write access. Then run through the five questions above before you approve the next one.

## Common questions

### What does OAuth stand for?

It stands for Open Authorization. The name is used as a label, and the standard itself is RFC 6749.

### What is the difference between OAuth 2.0 and OAuth 2.1?

OAuth 2.0 is a published standard from October 2012. Version 2.1 is an IETF draft that folds in later security advice, such as requiring PKCE, and would replace RFCs 6749 and 6750. As of December 2026 it's still a draft, at version 18.

### Is OAuth secure?

It's designed to be, and recent advice (PKCE, short-lived tokens) improves it. There are still risks, such as approving too many permissions and tokens kept by a shared admin account.

### Can I revoke an OAuth connection?

Yes. Most services list connected apps in account settings, and removing one cancels its token.

### Who maintains OAuth?

The IETF OAuth Working Group.

### Does MCP use OAuth?

For remote HTTP servers, an OAuth 2.1-based flow is the recommended path, while local servers read credentials from the environment.

In this series · AI terms

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Open the connected-apps page on your main work account, find the AI tool with the widest access, and bring the list of what it can reach to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-what-is-oauth) Starts with a free one-hour consultation.

## Sources

- [RFC 6749, The OAuth 2.0 Authorization Framework](https://www.rfc-editor.org/info/rfc6749)
- [RFC 7591](https://www.rfc-editor.org/info/rfc7591), [RFC 7636](https://www.rfc-editor.org/info/rfc7636), [RFC 8707](https://www.rfc-editor.org/info/rfc8707), [RFC 9207](https://www.rfc-editor.org/info/rfc9207), [RFC 9728](https://www.rfc-editor.org/info/rfc9728)
- [oauth-wg/oauth-v2-1 repository](https://github.com/oauth-wg/oauth-v2-1)
- Model Context Protocol specification repository, 2025-03-26 changelog and 2026-07-28 authorization page, read Dec 20, 2026
- Related on **lowob**: [What is an AI connector?](https://lowob.com/research/what-is-an-ai-connector/), [What is agent identity?](https://lowob.com/research/what-is-agent-identity/), [What is the Model Context Protocol?](https://lowob.com/research/what-is-the-model-context-protocol/)

*Checked December 20, 2026. By* ***lowob*** *RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is OAuth?. **lowob**. Published December 20, 2026, updated December 20, 2026. [https://lowob.com/research/what-is-oauth/](https://lowob.com/research/what-is-oauth/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 20, 2026: First published.
