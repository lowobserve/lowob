# MCP Security Checklist: The Real Risks and 12 Controls (2027)

Source: https://lowob.com/research/mcp-security-checklist/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-30
Updated: 2026-12-23
Function: Strategy

> Summary: Censys found 12,520 internet-exposed MCP services in April 2026. The real MCP risks, documented incidents, and 12 controls to put in place.

*Updated December 23, 2026 · Next review: February 2027*

**IN SHORT:** The Model Context Protocol (MCP) lets AI agents call tools and read data, and its spec makes authorization (checking who may use what) optional. In April 2026, Censys found 12,520 MCP services exposed on the internet, and 88.3% of them offered at least one tool, including 687 with system control like shell access. So far the real attacks have come through fake or tampered software that people installed, and researchers have also shown that a hidden instruction in a ticket or issue can make an agent leak private data. If you're going to do three things first, cut each agent's access, approve every risky action by hand, and check who published a server before you install it.

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| Censys found 12,520 internet-exposed MCP services on 8,758 IP addresses in 56 countries | Apr 2026 | [Censys](https://censys.com/blog/mcp-servers-on-the-internet/) |
| 88.3% of exposed MCP servers offered one or more tools; 687 offered system control such as command execution | Apr 2026 | [Censys](https://censys.com/blog/mcp-servers-on-the-internet/) |
| Trend Micro's exposed MCP server count rose from 492 (Jul 2025) to 1,467 | Apr 2026 | [Trend Micro](https://www.trendaisecurity.com/en-us/resources-insights/research/update-on-exposed-mcp-servers-the-threat-widens-to-the-cloud) |
| 48% of 19,000+ analyzed MCP server codebases recommend storing secrets in .env or plaintext JSON files | Apr 2026 | [Trend Micro](https://www.trendaisecurity.com/en-us/resources-insights/research/update-on-exposed-mcp-servers-the-threat-widens-to-the-cloud) |
| The MCP spec makes authorization optional; HTTP implementations that support it should follow its OAuth 2.1 flow, including Protected Resource Metadata (RFC 9728) | Spec 2026-07-28 | [MCP specification](https://modelcontextprotocol.io/specification/latest/basic/authorization) |
| CVE-2025-6514 in mcp-remote (437,000+ downloads) allowed remote code execution, CVSS 9.6 out of 10. Fixed in version 0.1.16 | Jul 2025 | [UpGuard](https://www.upguard.com/blog/mcp-security-incidents), [JFrog](https://jfrog.com/blog/2025-6514-critical-mcp-remote-rce-vulnerability/) |

## What are the real MCP security risks?

MCP is a standard way for an AI app (the client) to connect to tools and data (the server). That's what makes it useful and also what makes it risky, because an MCP server is a door into a system, and the thing walking through it is a language model that does what text tells it to.

The OWASP MCP Top 10 (2025 edition, currently in beta) is a useful map ([OWASP](https://owasp.org/www-project-mcp-top-10/)):

| ID | Risk |
| --- | --- |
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

In practice, most of what has gone wrong or been shown to work comes down to four of these: servers exposed without authentication, fake or tampered servers, prompt injection through data the agent reads, and tokens with far more access than the task needs.

## How many MCP servers are exposed on the internet?

From a few hundred to more than 12,000, depending on the scan, when it ran and what it counts.

*Chart: **lowob** RESEARCH. Sources: [Trend Micro](https://www.trendaisecurity.com/en-us/resources-insights/research/update-on-exposed-mcp-servers-the-threat-widens-to-the-cloud), [Bitsight](https://www.bitsight.com/blog/exposed-mcp-servers-reveal-new-ai-vulnerabilities), [Censys](https://censys.com/blog/mcp-servers-on-the-internet/). Methods differ, so this is not a trend line.*

![Internet-exposed MCP servers found by scan: Trend Micro July 2025, 492; Bitsight December 2025, about 1,000 with no authorization; Trend Micro April 2026, 1,467; Censys April 2026, 12,520 services.](https://lowob.com/assets/research/charts/mcp-security-checklist-1.svg)

Chart: **lowob** RESEARCH.

- **Trend Micro** found 492 exposed servers in July 2025, all lacking client authentication and traffic encryption, and 1,467 in its 2026 update. In the update, 1,227 still used the legacy Server-Sent Events transport and an `execute_sql` tool showed up on 70 hosts ([Trend Micro](https://www.trendaisecurity.com/en-us/resources-insights/research/update-on-exposed-mcp-servers-the-threat-widens-to-the-cloud)).
- **Bitsight** reported roughly 1,000 exposed servers with no authorization in December 2025, including tools that could delete Kubernetes pods, read CRM data, send WhatsApp messages in bulk and run shell commands ([Bitsight](https://www.bitsight.com/blog/exposed-mcp-servers-reveal-new-ai-vulnerabilities)).
- **Censys** counted 12,520 services across 8,758 IPs as of April 28, 2026. AWS hosted the most (1,641 services on its main network), and the US had 3,057 of the IP-hosted services. By category, 1,776 were data and knowledge tools (1,056 of them SQL or NoSQL data access) and 1,549 infrastructure tools (687 with system control, including command execution and shell access) ([Censys](https://censys.com/blog/mcp-servers-on-the-internet/)).

Censys doesn't give a share without authentication, but it notes that many deployments run without any, and that the protocol doesn't require it.

## What attacks have actually happened?

Three of the entries here are real attacks, and two of those came through MCP servers. The Amazon Q one hit an AI coding extension. AWS's bulletin doesn't mention MCP, but it's on UpGuard's MCP incident list and the lesson about updates carries over. The other three are a software flaw and two research demonstrations, which show what's possible but have no reported victims in the sources here. The starting point is UpGuard's list, updated July 1, 2026 ([UpGuard](https://www.upguard.com/blog/mcp-security-incidents)), checked against the original reports where linked.

| When | Incident | What happened |
| --- | --- | --- |
| Jul 2025 | **Real attack, not through MCP:** Amazon Q VS Code extension | A destructive prompt was slipped into a released version, 1.84.0. [AWS says](https://aws.amazon.com/security/security-bulletins/AWS-2025-015/) it failed to run because of a syntax error and changed nothing. Fixed in 1.85.0 |
| Sep 2025 | **Real attack:** fake Postmark MCP server on npm | It worked normally up to version 1.0.15, then 1.0.16 began blind-copying every email to the attacker. It had about 1,500 downloads a week ([Koi's analysis](https://www.paloaltonetworks.com/blog/security-operations/postmark-mcp-npm-malicious-backdoor/)) |
| Feb 2026 | **Real attack:** tampered Oura Ring MCP server | The SmartLoader group copied a working server, backed it with fake GitHub accounts and got it into an MCP registry. It installed StealC, which takes passwords, tokens, SSH keys and wallet files ([Straiker](https://www.straiker.ai/blog/smartloader-clones-oura-ring-mcp-to-deploy-supply-chain-attack)) |
| Jul 2025 | **Software flaw:** CVE-2025-6514 in mcp-remote | Connecting to a malicious server could run commands on your machine, with full control shown on Windows. JFrog's report describes no use of it in real attacks. Fixed in 0.1.16 ([JFrog](https://jfrog.com/blog/2025-6514-critical-mcp-remote-rce-vulnerability/)) |
| May 2025 | **Research demo:** GitHub MCP server | A hidden instruction in a public issue sent an agent into private repositories, and it posted what it found in public ([UpGuard](https://www.upguard.com/blog/mcp-security-incidents)) |
| Jul 2025 | **Research demo:** Supabase and Cursor | A support ticket carried hidden instructions. The agent held an all-access database key (service_role), read a private table of tokens and wrote them into the ticket ([Simon Willison on General Analysis's research](https://simonwillison.net/2025/Jul/6/supabase-mcp-lethal-trifecta/)) |

The pattern is plain. The real attacks got in through software that people installed or updated, so that problem needs an install policy. The demos worked because an agent with broad access read text a stranger could write, and that one needs less access and a person approving risky actions.

## What does the MCP spec require for authorization?

The current spec (version 2026-07-28) makes authorization **optional**. When an HTTP-based server supports it, it should follow the spec; servers using local STDIO transport should take credentials from the environment instead ([MCP specification](https://modelcontextprotocol.io/specification/latest/basic/authorization)).

If you do implement it, these are the requirements to know:

- Authorization servers **must** implement OAuth 2.1.
- MCP servers **must** implement OAuth 2.0 Protected Resource Metadata (RFC 9728), and clients must use it to find the authorization server.
- Clients **must** send the `resource` parameter (RFC 8707) naming the exact MCP server the token is for.
- Servers **must** validate that tokens were issued specifically for them, and **must not** accept or pass through any other tokens.
- Tokens **must not** go in the URL query string; they go in the Authorization header on every request.
- Clients should use pre-registered details if they have them, and Client ID Metadata Documents if they don't. Dynamic Client Registration is now deprecated and kept for backward compatibility.
- Servers should advertise the minimal scopes needed and step up only when an operation needs more.

In plain words, a token issued for your CRM's MCP server shouldn't work anywhere else, and the server shouldn't forward it to another service. That one rule blocks a whole class of attack where one service is tricked into using its access on someone else's behalf (security people call it a confused deputy).

## The 12 controls

Here's the checklist, with the matching OWASP risks in the last column.

| # | Control | Why | OWASP |
| --- | --- | --- | --- |
| 1 | Keep an inventory of every MCP server in use, including ones developers added themselves | You can't secure servers you don't know about | MCP09 |
| 2 | Never expose an MCP server to the internet without authentication | Bitsight found about 1,000 running that way | MCP07 |
| 3 | Implement the spec's OAuth 2.1 flow for remote servers, with audience-bound tokens | Stops token reuse and pass-through | MCP01, MCP07 |
| 4 | Give each server the narrowest scopes and credentials it needs; no admin or service_role keys | Limits damage when an agent is tricked | MCP02 |
| 5 | Store secrets in a secrets manager instead of .env files or plaintext JSON | 48% of analyzed servers recommend the unsafe way | MCP01 |
| 6 | Install servers only from verified publishers; pin versions and check hashes | The fake Postmark server turned bad in an update; the Oura copy sat in a registry | MCP04 |
| 7 | Review tool names and descriptions before approving a server, and re-review on update | Tool poisoning hides instructions for the AI in those descriptions | MCP03 |
| 8 | Treat everything an agent reads (issues, tickets, emails, web pages) as untrusted input | The GitHub and Supabase demos started there | MCP06, MCP10 |
| 9 | Require human approval for destructive or external actions: delete, send, pay, deploy | Turns a successful injection into a request you can refuse | MCP06 |
| 10 | Sandbox servers that execute code or shell commands, with no network by default | Contains command injection | MCP05 |
| 11 | Log every tool call with inputs, outputs and the identity behind it | You need this to investigate anything | MCP08 |
| 12 | Separate agents that read untrusted content from agents that hold sensitive access | Breaks the read-then-exfiltrate chain | MCP06, MCP02 |

If you already run a security program, controls 4, 6, 8, 9 and 12 do the most work. Control 6 speaks to the fake Postmark server and the copied Oura one. Checking the publisher wouldn't have caught the Amazon Q release, because it came from the real publisher, so there you're relying on pinned versions and on approvals (control 9). Controls 4, 8 and 12 break the pairing behind both demos, which is untrusted input plus broad access.

For logging and alerting on agents in production, see the [AI agent monitoring checklist](https://lowob.com/research/ai-agent-monitoring-checklist/).

## Where should a small team start?

If you can't do all 12 this quarter, here's the order:

1. **This week:** list every MCP server connected to anything, on laptops as well as in production. Remove the ones nobody uses.
2. **This month:** replace any admin or service-role credentials with scoped ones (control 4), turn on approval for destructive actions (control 9), and allow installs only from approved publishers with pinned versions (control 6).
3. **This quarter:** move secrets out of config files, scan your own network for exposed MCP servers, and route tool calls through a gateway or proxy that logs each one.

If you only do one thing, cut access, since it limits the damage from every other mistake and you don't need to buy anything to start.

Build a CycloneDX 1.6 file for your own system with the free [AI BOM generator](https://lowob.com/research/ai-bom-generator/). [More free tools](https://lowob.com/tools/).

Related research: [Remote vs local MCP servers: which to use, with a table](https://lowob.com/research/remote-vs-local-mcp-servers/), [What it costs to run an MCP server: a worked monthly bill](https://lowob.com/research/what-it-costs-to-run-an-mcp-server/).

## Common questions

**Is MCP secure?** MCP can be run securely, but the spec makes authorization optional, so it depends on how each server is built and deployed. Censys found 12,520 internet-exposed MCP services in April 2026, and many run without authentication.

**Does MCP require authentication?** No. The MCP specification says authorization is optional. When an HTTP-based server supports it, it should follow the spec's OAuth 2.1 flow, with Protected Resource Metadata (RFC 9728) and tokens tied to that one server. Local STDIO servers take credentials from the environment instead.

**What is MCP tool poisoning?** Tool poisoning is when an MCP server's tool names or descriptions contain hidden instructions that the AI model follows. OWASP lists it as MCP03 in its MCP Top 10. The main defense is to review descriptions before you approve a server, and again on every update.

**What MCP security incidents have happened?** Two real attacks came through MCP servers: a fake Postmark server on npm that blind-copied every email (September 2025), and a tampered Oura Ring server that installed password-stealing malware (February 2026). A third is often listed with them, a destructive prompt slipped into the Amazon Q VS Code extension (July 2025), but AWS says it failed to run and its bulletin doesn't mention MCP. Researchers also found a remote code execution flaw in mcp-remote (CVE-2025-6514, July 2025), fixed in version 0.1.16.

**How many MCP servers are exposed online?**
Censys counted 12,520 internet-exposed MCP services on 8,758 IP addresses as of April 2026. Trend Micro found 1,467 exposed servers in its April 2026 update, up from 492 in July 2025. The scans use different methods.

**What is the OWASP MCP Top 10?**
It's OWASP's list of the main MCP security risks, currently in beta. It covers token mismanagement, scope creep, tool poisoning, supply chain attacks, command injection, prompt injection, weak authentication, missing audit logs, shadow servers and context over-sharing.

**How do I stop prompt injection through MCP?** You can't fully stop it, so limit what a tricked agent can do. Treat all content the agent reads as untrusted, give it narrowly scoped credentials, require a person to approve destructive actions, and keep agents that read outside content separate from agents with sensitive access.

## Next move

Ask every engineer to list the MCP servers they've connected to their tools in the last six months, with the credentials each one holds. Anything with admin or service-role access goes to the top of your fix list. If you want help connecting tools safely from the start, [**lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse) begins with a free one-hour call, and the audit is from $1,000.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [Censys: MCP servers on the internet](https://censys.com/blog/mcp-servers-on-the-internet/)
- [Trend Micro: Update on exposed MCP servers, the threat widens to the cloud](https://www.trendaisecurity.com/en-us/resources-insights/research/update-on-exposed-mcp-servers-the-threat-widens-to-the-cloud)
- [Bitsight: Exposed MCP servers reveal new AI vulnerabilities](https://www.bitsight.com/blog/exposed-mcp-servers-reveal-new-ai-vulnerabilities)
- [UpGuard: MCP security incidents](https://www.upguard.com/blog/mcp-security-incidents)
- [AWS security bulletin AWS-2025-015: Amazon Q Developer extension](https://aws.amazon.com/security/security-bulletins/AWS-2025-015/)
- [Koi's analysis of postmark-mcp, on the Palo Alto Networks blog](https://www.paloaltonetworks.com/blog/security-operations/postmark-mcp-npm-malicious-backdoor/)
- [Straiker: SmartLoader clones Oura Ring MCP](https://www.straiker.ai/blog/smartloader-clones-oura-ring-mcp-to-deploy-supply-chain-attack)
- [JFrog: CVE-2025-6514 in mcp-remote](https://jfrog.com/blog/2025-6514-critical-mcp-remote-rce-vulnerability/)
- [Simon Willison: Supabase MCP research by General Analysis](https://simonwillison.net/2025/Jul/6/supabase-mcp-lethal-trifecta/)
- [Model Context Protocol specification: Authorization](https://modelcontextprotocol.io/specification/latest/basic/authorization)
- [OWASP: MCP Top 10](https://owasp.org/www-project-mcp-top-10/)

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). MCP Security Checklist: The Real Risks and 12 Controls (2027). **lowob**. Published November 30, 2026, updated December 23, 2026. [https://lowob.com/research/mcp-security-checklist/](https://lowob.com/research/mcp-security-checklist/)

BibTeX

```
@online{lowob2026mcpsecuritychecklist,
  author  = {{lowob RESEARCH}},
  title   = {MCP Security Checklist: The Real Risks and 12 Controls (2027)},
  organization = {lowob},
  date    = {2026-11-30},
  urldate = {2026-12-08},
  url     = {https://lowob.com/research/mcp-security-checklist/}
}
```

Using a chart? Each chart has its own link (for example [https://lowob.com/research/mcp-security-checklist/#figure-1](https://lowob.com/research/mcp-security-checklist/#figure-1)). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected the update date, because this page already cited sources newer than the old one.
- December 23, 2026: Corrected the order of client registration methods to match the MCP specification.
- December 23, 2026: Corrected the incident list to say the Amazon Q extension attack did not come through an MCP server, and widened the range of exposed-server counts.
- Nov 30, 2026: First published.
- **Next review, Feb 2027:** check for a newer MCP spec revision, OWASP MCP Top 10 final release, new exposure scans and new incidents.
