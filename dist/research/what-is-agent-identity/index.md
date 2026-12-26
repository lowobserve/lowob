# What Is Agent Identity and an Agent Registry?

Source: https://lowob.com/research/what-is-agent-identity/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-06-15
Updated: 2026-12-23
Function: Strategy

> Summary: Agent identity gives each AI agent its own credentials, owner and permissions; an agent registry lists every agent a firm runs. Why both matter once agents act.

Agent identity means giving each AI agent its own identity, separate from the people who use it, with its own credentials, scoped permissions and a named human owner, so that every action can be traced to the agent and to the person who authorized it. An agent registry is the inventory of those agents: what exists, who owns it, what it can reach and whether it is still in use. Together they answer the question a security team or auditor will ask you first, which is which agents act for your company, and on whose authority.

For access design in agent security reviews, see [The trust tax](https://lowob.com/research/selling-ai-agents-trust-and-security/).

## What agent identity means

The simplest way to deploy an agent is to let it borrow an identity, so it runs on the installing user's login, a shared service account or an API key in a configuration file. That works until something goes wrong, and then the logs show a person, or nobody, where the agent acted.

An agent identity keeps the two apart. NIST's concept paper names the building blocks it wants to test with existing standards:

| Element | Question it answers | Standards named by NIST |
| --- | --- | --- |
| Identification | Is this an agent or a person, and which agent? | SPIFFE/SPIRE for workload identity |
| Authentication | Is it really that agent? | OpenID Connect |
| Authorization | What may it do, on which data? | OAuth 2.0 and 2.1 |
| Delegation | On whose behalf is it acting? | Open question in the paper |
| Lifecycle | When was it created, changed or revoked? | SCIM |
| Audit and non-repudiation | Can its actions be proven and tied to a human approval? | Open question in the paper |

The paper also asks how agents can log their actions and intent "in a tamper-proof and verifiable manner", and it calls for linking specific user identities to agents to maintain accountability.

## Why it matters for a commercial team

Commercial agents work across your CRM, email, calendar, document stores and proposal tools, and each connection is a credential. Without a separate identity for the agent, you get three problems.

**Excess privilege.** ASI03, one of the risks in OWASP's Top 10 for Agentic Applications, describes agents that reuse, escalate or expose inherited credentials. If an agent runs as your sales director, it inherits the director's access to every account.

**Broken delegation.** The OpenID Foundation's October 2025 paper notes that today's authentication frameworks work for simple, single-organization agents but "weren't designed for recursive delegation chains", which is where one agent calls another on a user's behalf. The NCCoE paper puts "on behalf of" delegation on its list of open questions.

**No accountability.** If the logs can't separate the agent from its user, an audit trail can't show who decided what. **lowob**'s rule that nothing sends without a person depends on knowing which agent drafted it and which person approved it. That rule covers client-facing work, which stays at level 2 or below on **lowob**'s [autonomy dial](https://lowob.com/research/what-is-an-ai-autonomy-level/). Levels 3 and 4 are for internal work, and the log matters even more there because nobody approves each step.

> So give every agent an owner you can name and a set of permissions you can read.

## What an agent registry holds

A registry is the inventory that makes identities manageable. Microsoft describes its Agent 365 registry as "a unified inventory of all agents operating in the organization, including both Microsoft and non-Microsoft agents", including agents without an Entra identity. If your firm doesn't have that product, you can keep the same record in a spreadsheet or your governance tool.

| Field | Why it is needed |
| --- | --- |
| Agent name and purpose | Ties the agent to a task as written |
| Human owner or sponsor | Someone answers for it and approves changes |
| Identity and credential type | Shows whether it runs as itself or borrows a person's access |
| Systems and scopes | The real extent of its agency |
| Autonomy level | 0 answer, 1 draft, 2 act with approval, 3 act and report, 4 act alone. Client-facing work stays at 2 or below |
| Model and instruction version | Links runs to the configuration that produced them |
| Status and review date | Retires agents nobody uses, before they become a risk |

The registry is also a good place to start with AI governance. If your inventory only lists models and tools, it misses the agents built on top of them, and those are the ones that act.

## What lowob would do

- **Give agents their own identity.** When they borrow logins, you can't trace their actions and their access is too broad.
- **Name a human owner.** Every agent needs a sponsor who answers for how it behaves.
- **Keep a registry.** List every agent with its scopes and autonomy level, and review the list on a schedule.
- **Use existing standards first.** OAuth, OpenID Connect, SPIFFE and SCIM already cover much of what you need, though NIST's paper still lists delegation and proof of approval as open questions.

## Common questions

### What is an AI agent identity?

It's a distinct digital identity for an AI agent, with its own credentials, permissions and a named owner, so its actions are recorded separately from those of the people who use it.

### What is an agent registry?

It's an inventory of every AI agent an organization runs, with each one's owner, purpose, systems accessed, permissions, autonomy level and status.

### Why should AI agents not use a person's login?

The agent inherits all of that person's access, and the logs can't show whether it was the person or the agent that acted.

### What standards apply to AI agent identity?

NIST's NCCoE is examining OAuth 2.0 and 2.1, OpenID Connect, SPIFFE/SPIRE and SCIM for agent identity and authorization.

## Sources and notes

- [NIST NCCoE, Accelerating the Adoption of Software and AI Agent Identity and Authorization (concept paper)](https://www.nccoe.nist.gov/sites/default/files/2026-02/accelerating-the-adoption-of-software-and-ai-agent-identity-and-authorization-concept-paper.pdf), February 2026, with [NIST's announcement](https://www.nist.gov/news-events/news/2026/02/new-concept-paper-identity-and-authority-software-agents). Draft for comment; not final guidance.
- [OpenID Foundation, New whitepaper tackles AI agent identity challenges](https://openid.net/new-whitepaper-tackles-ai-agent-identity-challenges/), October 7, 2025. Standards body summary of its whitepaper.
- [TechRepublic, OWASP drops first AI agent risk list](https://www.techrepublic.com/article/news-owasp-ai-agent-risk-list/), December 19, 2025. Press summary of the OWASP Top 10 for Agentic Applications.
- [Microsoft Learn, Agent registry convergence with Microsoft Agent 365](https://learn.microsoft.com/en-us/entra/agent-id/agent-registry-convergence) and [What's new in Agent ID](https://learn.microsoft.com/en-us/entra/agent-id/whats-new-agent-id), 2026. Vendor documentation, cited as an example of the category.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is Agent Identity and an Agent Registry?. **lowob**. Published June 15, 2026, updated December 23, 2026. [https://lowob.com/research/what-is-agent-identity/](https://lowob.com/research/what-is-agent-identity/)

BibTeX

```
@online{lowob2026whatisagentidentity,
  author  = {{lowob RESEARCH}},
  title   = {What Is Agent Identity and an Agent Registry?},
  organization = {lowob},
  date    = {2026-06-15},
  urldate = {2026-06-15},
  url     = {https://lowob.com/research/what-is-agent-identity/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Explained how lowob's rule on sending fits the five autonomy levels.
- Jun 15, 2026: First published.

## Next move

List every agent and automation that connects to your CRM or email, and note whose credentials each one uses. Move the ones that run on a named person's login to their own identity first.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
