# What Is an API Key?

Source: https://lowob.com/research/what-is-an-api-key/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-24
Function: Strategy

> Summary: An API key is a secret string that tells a service which app is calling. How it differs from OAuth, how to store it, and how MCP handles credentials.

**An API key is a secret string that a service gives you so it can recognize which application or account is calling its API.** You send the key with each request, usually in a header. The service checks it, applies that key's permissions and rate limits, and can switch it off without affecting other keys. A key proves which app is calling, not which person; for per-person access, services use OAuth.

**IN SHORT:** An API key is a long secret password for a program, and a service checks it on every request to know who is calling. Keep it out of code, chat and tickets. If it leaks, revoke it first and investigate second.

## Key facts

| Field | Value |
| --- | --- |
| Term | API key |
| Also called | Access key, secret key, API token (loosely). Not the same as an OAuth access token |
| Created by | No creator; a convention that predates the standards below. Earliest use not confirmed |
| First released | Not confirmed |
| Current version | Not versioned. Related standard: bearer token usage, [RFC 6750](https://www.rfc-editor.org/info/rfc6750) (Oct 2012) |
| Standard body | None defines "API key". The IETF OAuth Working Group defines tokens ([RFC 6749](https://www.rfc-editor.org/info/rfc6749), RFC 6750) |
| Related terms | OAuth, bearer token, secret, environment variable, rate limit, scope, MCP |
| Checked | December 20, 2026 |

## What is an API key?

An API key is a per-app secret that a service hands you so it knows who's calling. It's the simplest way for a program to identify itself.

Say your AI notetaker app calls a transcription service. You paste a key from the service's dashboard into the app's settings once, and every time the app sends audio, it includes that key. The service sees "this is the notetaker app", counts the usage against your account, and would stop the app instantly if you deleted the key.

Vendors blur the words "API key", "secret key", "access token" and "API token". Some issue a "publishable" key meant for browsers and a "secret" key that must stay on a server, and the rules vary. A good test is whether someone who got hold of it could spend your money or read your data. If they could, it's a secret.

## How does an API key work?

You create the key once, store it as a secret and send it with every request, and the service checks it every time.

![A key is created, stored as a secret, sent with each request and checked by the service. If it leaks, a person revokes that one key and replaces it.](https://lowob.com/assets/research/visuals/what-is-an-api-key-2.svg)

A key is checked on every request, and can be switched off alone

Text version of this visual

1. Trigger: You create a key in the service: It is shown once.
2. Agent step: You store it as a secret: Environment variable or secrets manager.
3. Tool call: Your app sends it with each request: In a header, over HTTPS.
4. Tool call: The service checks it: Valid? What may it do? Under its limit?
5. Person approves: A person revokes it if it leaks: Only that key stops working.
6. Output: A new key replaces it: Rotate on a schedule.

Notice the fourth step. Because the service checks the key on every call, it can switch off one key and leave the others running. That's why you want one key per app.

## API key vs OAuth token: what is the difference?

A key identifies an app and usually lasts until you revoke it, while an OAuth token is usually short-lived and issued after a person approves specific access. Use OAuth when the app acts for a user, and a key when the app acts as itself.

- **API key vs password.** A password signs a person in, and a key lets a program call an API. Both are secrets, but a key is usually tied to an app, not a human.
- **API key vs license key.** A license key lets you run software you bought. An API key lets you make calls to a live service.
- **API key vs bearer token.** Both are secrets sent with a request. A bearer token goes in the Authorization header in the format RFC 6750 sets out. A key can be sent that way too, but some services ask for it in a header of their own, so check the vendor's docs.

For the OAuth side, see [what is OAuth?](https://lowob.com/research/what-is-oauth/).

## How it came about

API keys have no author or standard. As web APIs spread, they became the default way for an application to identify itself to a web service, and the related idea that did get standardized is the bearer token, in RFC 6750 (October 2012). A service needs to know who is calling, apply permissions and limits, and cut off one caller without breaking the rest. A per-app secret does that with no user sign-in.

**lowob** couldn't confirm when API keys first appeared.

| Date | Milestone | Source |
| --- | --- | --- |
| Oct 2012 | IETF publishes OAuth 2.0 (RFC 6749) and Bearer Token Usage (RFC 6750), the standard way to send a secret token in an HTTP header | [RFC 6750](https://www.rfc-editor.org/info/rfc6750), [RFC 6749](https://www.rfc-editor.org/info/rfc6749) |
| Mar 26, 2025 | MCP revision 2025-03-26 adds an authorization framework based on OAuth 2.1 for HTTP servers | MCP specification repository, 2025-03-26 changelog |
| Jun 18, 2025 | MCP revision 2025-06-18 requires clients to use Resource Indicators (RFC 8707), so a token is tied to one server | MCP specification repository, 2025-06-18 changelog |
| Jul 28, 2026 | MCP revision 2026-07-28 keeps authorization optional: HTTP servers should use OAuth; stdio servers should read credentials from the environment | MCP specification repository, 2026-07-28 authorization page |
| Read Dec 20, 2026 | Anthropic's docs tell third-party products built on the Claude Agent SDK to use API-key authentication, and not to offer claude.ai login unless Anthropic has approved it | [Claude Agent SDK overview](https://code.claude.com/docs/en/agent-sdk/overview) |

Where things stand today, API keys remain the simplest way to call a service as an application. For anything acting for a person, OAuth tokens are preferred.

## Where should you store an API key, and where must you never put it?

Store it as a secret on a server, and never put it in code, chat, tickets, screenshots or a public repository. Anyone who sees it can use it, and you pay for it.

Copy this checklist into your team notes:

1. One key per app and per environment (test, live). Never share a key between tools.
2. Keep it in an environment variable or a secrets manager. Never in code, chat, tickets or screenshots.
3. Give it the narrowest permissions the service offers.
4. Set a spending or usage cap where the service allows it.
5. Rotate on a schedule, and the same day anyone with access leaves.
6. If it leaks: revoke first, then investigate.

```
export SERVICE_API_KEY="paste-here"     # set in your shell, not in the script
```

Is it safe to put a key in client-side code? Generally no, because anything that runs in a user's browser or app can be read. Keep secret keys on a server. Some vendors issue separate publishable keys that are safe in a browser, but check each vendor's rules before you use one.

## What do you do if a key leaks?

Revoke it first, in the service's dashboard. Then create a new one, update the apps that used the old one, and check the service's usage log for calls you didn't make. If you rotate keys on a schedule, a leak doesn't stay live as long.

## How do AI tools and MCP servers handle keys?

MCP itself doesn't require a key, since authorization is optional in the spec. An HTTP MCP server that needs sign-in should follow the OAuth 2.1-based flow, and a local stdio server should read credentials from the environment. Many local servers still ask you for a key from the service they wrap.

If you manage many model keys, an LLM gateway swaps them for one control point. That also makes the gateway the thing to protect most, since it holds every key. Releases of LiteLLM, an open-source one, carried credential-stealing malware twice in 2026, so if you run it yourself, pin the exact version. See [what is an LLM gateway?](https://lowob.com/research/what-is-an-llm-gateway/) and [best LLM gateways](https://lowob.com/research/best-llm-gateways/). For the wider risk list, see the [MCP security checklist](https://lowob.com/research/mcp-security-checklist/).

## How do you limit what a key can do?

Ask the service for the narrowest permissions and a usage cap, and give each app its own key. Features vary by vendor, so check the dashboard. If a key with a cap and narrow scope leaks, you've got an annoyance on your hands instead of an emergency.

## What lowob would do

List every AI tool your team has pasted a key into, and who created each key. If two tools share one, replace it with separate keys. Then set a calendar reminder to rotate them, and make it a rule that a key gets revoked the day its owner leaves.

## Common questions

### What does an API key look like?

It's a long random string, often with a prefix that names the vendor or environment.

### Can I have more than one key?

Yes, and you should: one per app and per environment, so one leak doesn't stop everything.

### Do API keys expire?

Some do, but many don't. Treat every key as long-lived and rotate it on your own schedule.

### Is an API key the same as a bearer token?

Not quite. Both are secrets sent with a request, and a bearer token (RFC 6750) is a format for sending one in the Authorization header. Some services take a key that way, and others ask for it in a header of their own.

### Do I need an API key for MCP?

Not for MCP itself. Many local servers still ask you for a key from the service they wrap.

In this series · AI terms

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Make the list of tools your team has pasted a key into, and if any share a key or have no owner, bring the list (never the keys) to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-what-is-an-api-key) Starts with a free one-hour consultation.

## Sources

- [RFC 6750, Bearer Token Usage](https://www.rfc-editor.org/info/rfc6750)
- [RFC 6749, The OAuth 2.0 Authorization Framework](https://www.rfc-editor.org/info/rfc6749)
- [Claude Agent SDK overview](https://code.claude.com/docs/en/agent-sdk/overview)
- [Model Context Protocol specification repository](https://github.com/modelcontextprotocol/modelcontextprotocol), changelogs 2025-03-26, 2025-06-18 and 2026-07-28, read Dec 20, 2026
- Related on **lowob**: [What is agent identity?](https://lowob.com/research/what-is-agent-identity/), [What is the Model Context Protocol?](https://lowob.com/research/what-is-the-model-context-protocol/)

*Checked December 20, 2026. By* ***lowob*** *RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is an API Key?. **lowob**. Published December 20, 2026, updated December 24, 2026. [https://lowob.com/research/what-is-an-api-key/](https://lowob.com/research/what-is-an-api-key/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Added the risk of keeping every model key in one gateway.
- December 23, 2026: Corrected how API keys are sent, since not every service uses the Authorization header.
- December 20, 2026: First published.
