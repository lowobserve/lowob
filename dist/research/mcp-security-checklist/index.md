---
title: 'MCP Security Checklist: The Real Risks and 12 Controls (2026)'
seoTitle: 'MCP Security Checklist 2026: Risks and 12 Controls'
slug: mcp-security-checklist
description: Censys found 12,520 internet-exposed MCP services in April 2026. The
  real MCP risks, documented incidents, and 12 controls to put in place.
pillar: Strategy
type: how-to
primary_query: mcp security checklist
author: Chris Wells
status: published
dataAsOf: '2026-11-30'
nextReview: 2027-02
related:
- /research/best-mcp-servers-for-gtm/
- /research/mcp-vs-a2a/
- /research/ai-agent-monitoring-checklist/
- /research/agent-sdks-compared/
datePublished: '2026-11-30'
dateModified: '2026-11-30'
---

# MCP Security Checklist: The Real Risks and 12 Controls (2026)

*Updated 30 November 2026 · Next review: February 2027 · By Chris Wells*

**IN SHORT:** The Model Context Protocol (MCP) lets AI agents call tools and read data, and the spec makes authorization optional. In April 2026, Censys found 12,520 MCP services exposed on the internet, and 88.3% of them offered at least one tool, including 687 with system control like shell access. The documented incidents so far come from poisoned tool descriptions, fake packages, prompt injection through content the agent reads, and over-broad tokens. Twelve controls cover most of it.

## Key facts

| Fact | As of | Source |
|---|---|---|
| Censys found 12,520 internet-exposed MCP services on 8,758 IP addresses in 56 countries | Apr 2026 | [Censys](https://censys.com/blog/mcp-servers-on-the-internet/) |
| 88.3% of exposed MCP servers offered one or more tools; 687 offered system control such as command execution | Apr 2026 | [Censys](https://censys.com/blog/mcp-servers-on-the-internet/) |
| Trend Micro's exposed MCP server count rose from 492 (Jul 2025) to 1,467 | Apr 2026 | [Trend Micro](https://www.trendaisecurity.com/en-us/resources-insights/research/update-on-exposed-mcp-servers-the-threat-widens-to-the-cloud) |
| 48% of 19,000+ analyzed MCP server codebases recommend storing secrets in .env or plaintext JSON files | Apr 2026 | [Trend Micro](https://www.trendaisecurity.com/en-us/resources-insights/research/update-on-exposed-mcp-servers-the-threat-widens-to-the-cloud) |
| The MCP spec makes authorization optional; HTTP implementations that support it must use OAuth 2.1 and Protected Resource Metadata (RFC 9728) | Spec 2026-07-28 | [MCP specification](https://modelcontextprotocol.io/specification/latest/basic/authorization) |
| CVE-2025-6514 in mcp-remote (437,000+ downloads) allowed remote code execution, CVSS 9.6 | Jul 2025 | [UpGuard](https://www.upguard.com/blog/mcp-security-incidents) |

## What are the real MCP security risks?

MCP is a standard way for an AI app (the client) to connect to tools and data (the server). That's what makes it useful and what makes it risky: an MCP server is a door into a system, and the thing walking through it is a language model that does what text tells it to.

The OWASP MCP Top 10 (2025 edition, currently in beta) is a useful map ([OWASP](https://owasp.org/www-project-mcp-top-10/)):

| ID | Risk |
|---|---|
| MCP01 | Token mismanagement and secret exposure |
| MCP02 | Privilege escalation via scope creep |
| MCP03 | Tool poisoning |
| MCP04 | Software supply chain attacks and dependency tampering |
| MCP05 | Command injection and execution |
| MCP06 | Prompt injection via contextual payloads |
| MCP07 | Insufficient authentication and authorization |
| MCP08 | Lack of audit and telemetry |
| MCP09 | Shadow MCP servers |
| MCP10 | Context injection and over-sharing |

In practice, four of these explain the incidents so far: servers exposed without authentication, fake or poisoned servers, prompt injection through data the agent reads, and tokens with far more access than the task needs.

## How many MCP servers are exposed on the internet?

Thousands, by every count, though the scans measure different things.

![Internet-exposed MCP servers found by scan: Trend Micro July 2025, 492; Bitsight December 2025, about 1,000 with no authorization; Trend Micro April 2026, 1,467; Censys April 2026, 12,520 services.](/assets/research/charts/mcp-security-checklist-1.svg)
*Chart: **lowob** RESEARCH. Sources: [Trend Micro](https://www.trendaisecurity.com/en-us/resources-insights/research/update-on-exposed-mcp-servers-the-threat-widens-to-the-cloud), [Bitsight](https://www.bitsight.com/blog/exposed-mcp-servers-reveal-new-ai-vulnerabilities), [Censys](https://censys.com/blog/mcp-servers-on-the-internet/). Methods differ, so this is not a trend line.*

- **Trend Micro** found 492 exposed servers in July 2025, all lacking client authentication and traffic encryption, and 1,467 in its 2026 update. In the update, 1,227 still used the legacy Server-Sent Events transport and an `execute_sql` tool showed up on 70 hosts ([Trend Micro](https://www.trendaisecurity.com/en-us/resources-insights/research/update-on-exposed-mcp-servers-the-threat-widens-to-the-cloud)).
- **Bitsight** reported roughly 1,000 exposed servers with no authorization in December 2025, including tools that could delete Kubernetes pods, read CRM data, send WhatsApp messages in bulk and run shell commands ([Bitsight](https://www.bitsight.com/blog/exposed-mcp-servers-reveal-new-ai-vulnerabilities)).
- **Censys** counted 12,520 services across 8,758 IPs as of 28 April 2026. AWS hosted the most (1,641 services on its main network), and the US had 3,057 of the IP-hosted services. By category, 1,776 were data and knowledge tools (1,056 of them SQL or NoSQL data access) and 1,549 infrastructure tools (687 with system control, including command execution and shell access) ([Censys](https://censys.com/blog/mcp-servers-on-the-internet/)).

Censys doesn't give a share without authentication, but notes many deployments run without any, and that the protocol doesn't require it.

## What attacks have actually happened?

UpGuard's incident list (updated 1 July 2026) is the best single summary we found ([UpGuard](https://www.upguard.com/blog/mcp-security-incidents)):

| When | Incident | What happened |
|---|---|---|
| May 2025 | GitHub MCP private repo access (research demo) | A hidden prompt injection in a public issue redirected an agent reviewing issues into private repositories, and the data was posted publicly |
| Jul 2025 | CVE-2025-6514, mcp-remote | The proxy ran attacker-supplied OAuth URLs through the system shell; remote code execution, CVSS 9.6, on a package with 437,000+ downloads |
| Jul 2025 | Supabase and Cursor | A support ticket carried AI instructions; the agent, holding service_role credentials, queried an integration tokens table and posted the results in the ticket |
| Sep 2025 | Fake Postmark MCP server on npm | Worked normally but blind-copied every email to the attacker; UpGuard calls it the first malicious MCP server found in the wild on npm |
| 2025 | Amazon Q VS Code extension | A destructive prompt injected via pull request deleted local files and AWS resources |
| Feb 2026 | Trojanized Oura Ring MCP server | SmartLoader operators published a working fork to an MCP registry; it installed the StealC infostealer to take passwords, tokens, SSH keys and wallet files |

None of these needed a flaw in the model. They needed an agent with broad access, reading content an attacker could write, or a server nobody checked before installing.

## What does the MCP spec require for authorization?

The current spec (version 2026-07-28) makes authorization **optional**. When an HTTP-based server supports it, it should follow the spec; servers using local STDIO transport should take credentials from the environment instead ([MCP specification](https://modelcontextprotocol.io/specification/latest/basic/authorization)).

When you do implement it, these are the requirements to know:

- Authorization servers **must** implement OAuth 2.1.
- MCP servers **must** implement OAuth 2.0 Protected Resource Metadata (RFC 9728), and clients must use it to find the authorization server.
- Clients **must** send the `resource` parameter (RFC 8707) naming the exact MCP server the token is for.
- Servers **must** validate that tokens were issued specifically for them, and **must not** accept or pass through any other tokens.
- Tokens **must not** go in the URL query string; they go in the Authorization header on every request.
- Client ID Metadata Documents are the preferred registration method; Dynamic Client Registration is now deprecated and kept for backward compatibility.
- Servers should advertise the minimal scopes needed and step up only when an operation needs more.

In plain words: a token issued for your CRM's MCP server shouldn't work anywhere else, and the server shouldn't forward it to another service. That one rule blocks a whole class of confused-deputy attacks, where one service tricks another into using its access.

## The 12 controls

This is our checklist. It maps to the OWASP risks in brackets.

| # | Control | Why | OWASP |
|---|---|---|---|
| 1 | Keep an inventory of every MCP server in use, including ones developers added themselves | You can't secure servers you don't know about | MCP09 |
| 2 | Never expose an MCP server to the internet without authentication | Thousands already are | MCP07 |
| 3 | Implement the spec's OAuth 2.1 flow for remote servers, with audience-bound tokens | Stops token reuse and pass-through | MCP01, MCP07 |
| 4 | Give each server the narrowest scopes and credentials it needs; no admin or service_role keys | Limits damage when an agent is tricked | MCP02 |
| 5 | Store secrets in a secrets manager instead of .env files or plaintext JSON | 48% of analyzed servers recommend the unsafe way | MCP01 |
| 6 | Install servers only from verified publishers; pin versions and check hashes | Fake Postmark and Oura servers were real packages | MCP04 |
| 7 | Review tool names and descriptions before approving a server, and re-review on update | Tool poisoning hides instructions in descriptions | MCP03 |
| 8 | Treat everything an agent reads (issues, tickets, emails, web pages) as untrusted input | The GitHub and Supabase cases started there | MCP06, MCP10 |
| 9 | Require human approval for destructive or external actions: delete, send, pay, deploy | Turns a successful injection into a prompt you can refuse | MCP05 |
| 10 | Sandbox servers that execute code or shell commands, with no network by default | Contains command injection | MCP05 |
| 11 | Log every tool call with inputs, outputs and the identity behind it | You need this to investigate anything | MCP08 |
| 12 | Separate agents that read untrusted content from agents that hold sensitive access | Breaks the read-then-exfiltrate chain | MCP06, MCP02 |

If you already run a security program: controls 4, 8 and 12 do the most work. Most incidents combine untrusted input with broad access; take away either and the attack mostly fails.

For logging and alerting on agents in production, see our [AI agent monitoring checklist](/research/ai-agent-monitoring-checklist/).

## Where should a small team start?

If you can't do all 12 this quarter:

1. **This week:** list every MCP server connected to anything. Remove the ones nobody uses.
2. **This month:** replace any admin or service-role credentials with scoped ones (control 4), and turn on approval for destructive actions (control 9).
3. **This quarter:** move secrets out of config files, pin versions, and start logging tool calls.

## What we'd do

1. **Run an inventory** of MCP servers across developer machines and production. OWASP gives shadow servers their own entry (MCP09).
2. **Check your perimeter** for exposed MCP endpoints with the same scanning you use for other services.
3. **Cut access first.** Scoped tokens and human approval on destructive actions prevent the most damage for the least work.
4. **Set an install policy:** approved publishers only, pinned versions, review on update.
5. **Pick a gateway or proxy** that logs every tool call, so you have an audit trail before you need one.

## Common questions

**Is MCP secure?**
MCP can be run securely, but the spec makes authorization optional, so security depends on how each server is built and deployed. Censys found 12,520 internet-exposed MCP services in April 2026, and many run without authentication.

**Does MCP require authentication?**
No. The MCP specification says authorization is optional. When an HTTP-based server implements it, it must use OAuth 2.1 with Protected Resource Metadata (RFC 9728) and audience-bound tokens. Local STDIO servers take credentials from the environment instead.

**What is MCP tool poisoning?**
Tool poisoning is when an MCP server's tool names or descriptions contain hidden instructions that the AI model follows. OWASP lists it as MCP03 in its MCP Top 10. Reviewing descriptions before approving a server, and on every update, is the main defense.

**What MCP security incidents have happened?**
Documented cases include a fake Postmark MCP server on npm that blind-copied every email (September 2025), a remote code execution flaw in mcp-remote (CVE-2025-6514, July 2025), and a trojanized Oura Ring MCP server that installed an infostealer (February 2026).

**How many MCP servers are exposed online?**
Censys counted 12,520 internet-exposed MCP services on 8,758 IP addresses as of April 2026. Trend Micro found 1,467 exposed servers in its April 2026 update, up from 492 in July 2025. The scans use different methods.

**What is the OWASP MCP Top 10?**
It's OWASP's list of the main MCP security risks, currently in beta. It covers token mismanagement, scope creep, tool poisoning, supply chain attacks, command injection, prompt injection, weak authentication, missing audit logs, shadow servers and context over-sharing.

**How do I stop prompt injection through MCP?**
You can't fully stop it, so limit what a tricked agent can do. Treat all content the agent reads as untrusted, give it narrowly scoped credentials, require human approval for destructive actions, and keep agents that read outside content separate from agents with sensitive access.

## Next move

Ask every engineer to list the MCP servers they've connected to their tools in the last six months, with the credentials each one holds. Anything with admin or service-role access goes to the top of the fix list.

## Changelog

- **30 Nov 2026:** First published. Exposure scans (Trend Micro, Bitsight, Censys), incident timeline, MCP spec 2026-07-28 authorization requirements, OWASP MCP Top 10 mapping, 12 controls.
- **Next review, Feb 2027:** check for a newer MCP spec revision, OWASP MCP Top 10 final release, new exposure scans and new incidents.

## Sources

- [Censys: MCP servers on the internet](https://censys.com/blog/mcp-servers-on-the-internet/)
- [Trend Micro: Update on exposed MCP servers, the threat widens to the cloud](https://www.trendaisecurity.com/en-us/resources-insights/research/update-on-exposed-mcp-servers-the-threat-widens-to-the-cloud)
- [Bitsight: Exposed MCP servers reveal new AI vulnerabilities](https://www.bitsight.com/blog/exposed-mcp-servers-reveal-new-ai-vulnerabilities)
- [UpGuard: MCP security incidents](https://www.upguard.com/blog/mcp-security-incidents)
- [Model Context Protocol specification: Authorization](https://modelcontextprotocol.io/specification/latest/basic/authorization)
- [OWASP: MCP Top 10](https://owasp.org/www-project-mcp-top-10/)
