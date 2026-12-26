# What Is an AI Kill Switch?

Source: https://lowob.com/research/what-is-an-ai-kill-switch/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-09-11
Updated: 2026-12-24
Function: Distribution

> Summary: An AI kill switch lets a named person stop an AI agent or every agent at once. What the EU AI Act and NIST expect, the layers of stopping, and how to test it.

An AI kill switch is a control that lets a named person stop an AI agent, or every agent, immediately. It's rarely one button. Instead it's a set of layers, where you can pause the agent, revoke its credentials, cut its tools and cap its spending. If you've never tested yours, you don't know that it works, so run a drill before you need it.

For how kill switches fit into an agent security review, see [The trust tax](https://lowob.com/research/selling-ai-agents-trust-and-security/).

## What an AI kill switch means

The term suggests a single red button, but in a working firm it means knowing, quickly, who can stop the agents, how they do it, and what happens to work already in progress.

The word "named" matters in that definition, because a button that nobody is sure they're allowed to press doesn't stop anything.

You can also stop things at different depths, and each layer stops something different.

| Layer | What it stops | Example mechanism | What it does not stop |
| --- | --- | --- | --- |
| Pause the agent | New runs of one agent | Deactivate in the agent platform | Runs already queued elsewhere; other agents |
| Revoke the identity | The agent signing in to anything | Disable its account or agent identity | Tokens already issued, unless revoked too |
| Cut the tools | Specific actions, such as sending email | Remove the connector or API key | Reading data through other routes |
| Cap the rate and spend | Volume of damage | Rate limits, daily send limits, budget caps | A single harmful action |
| Stop everything | All agent activity | A documented runbook covering all of the above | Anything the agent has already sent, paid or changed |

## Why it matters for a commercial team

Regulation sets the expectation here. Article 14(4)(e) of the EU AI Act requires that people overseeing a high-risk system can "intervene in the operation of the high-risk AI system or interrupt the system through a 'stop' button or a similar procedure", and for Annex III high-risk systems that duty applies from December 2, 2027. Most commercial agents aren't high-risk under the Act, but it's a sensible principle to hold them to, and one an auditor or enterprise buyer may ask about.

NIST's framework puts the weight on people. MANAGE 2.4 asks that "responsibilities are assigned and understood" for deactivating systems whose "performance or outcomes" are "inconsistent with intended use", and a button with no owner fails that test.

Vendors now provide the mechanisms, with caveats that matter. Microsoft's Entra Agent ID documentation describes disabling an agent identity to "prevent an agent identity from receiving tokens and authenticating", and the same page warns that disabling "might have broader consequences" and that "existing agents running in your organization might begin to fail". It doesn't say how quickly the change takes effect. Salesforce's CLI reference says deactivating an agent "makes it unavailable to your users", and neither page describes what happens to a task halfway through.

That gap is why rate limits matter. OWASP's guidance on excessive agency recommends rate limiting "to reduce the number of undesirable actions that can take place within a given time period". Say it takes someone 15 minutes to notice a fault. An agent capped at 20 emails an hour has sent about 5 by then, and one that can send 2,000 an hour has sent about 500.

## How to set one up and prove it works

1. **Name the owner and a deputy,** so one person can stop every agent and a second covers absence. Publish both names.
2. **Write the runbook.** For each agent, list where to pause it, which identity and keys to revoke, and which connectors to cut.
3. **Set caps before launch.** Daily send limits, rate limits and spend caps mean a fault is bounded even before anyone acts.
4. **Decide what happens to in-flight work.** Queued emails, half-written CRM updates and pending approvals each need a rule: cancel, hold or finish.
5. **Run a drill.** Stop a test agent on a schedule, time how long it takes, and record what kept running, then repeat it quarterly.

An agent register helps here, since if each agent is listed with its identity, tools, autonomy level and owner, you can write the runbook from the register instead of from memory. If your agents call models through an [LLM gateway](https://lowob.com/research/what-is-an-llm-gateway/), suspending their keys there stops all of those calls from one place, as long as no agent still holds its own provider key.

## What lowob would do

- **A kill switch is a set of layers.** Pause, revoke, cut tools and cap volume.
- **Name the person.** NIST asks for assigned responsibility as well as a mechanism.
- **Caps limit damage before anyone notices.** Set rate and spend limits at launch.
- **Test it.** Time a drill and record what kept running.

## Common questions

### What is an AI kill switch?

It's a control that lets a named person stop one AI agent or all of them quickly, by pausing the agent, revoking its access and cutting its tools.

### Does the EU AI Act require a kill switch?

Only for high-risk AI systems. Article 14 requires that human overseers can interrupt the system through a stop button or similar procedure that brings it to a halt in a safe state, and for stand-alone (Annex III) systems that applies from December 2, 2027.

### How do you stop an AI agent immediately?

Deactivate it in the platform that runs it, disable its identity and API keys, revoke any tokens it already holds, and remove its connectors. A written runbook makes this fast.

### Who should own the AI kill switch?

One named person with the authority to stop every agent, usually in operations or security, along with a named deputy.

## Sources and notes

- [European Commission AI Act Service Desk, Article 14: Human oversight](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-14). Official text; obligations apply to high-risk systems.
- [Ankura, Implementing the NIST AI Risk Management Framework: Manage](https://ankura.com/insights/implementing-the-nist-artificial-intelligence-risk-management-framework-manage). Consultancy summary quoting the MANAGE subcategories of NIST AI 100-1.
- [Microsoft Learn, Disable agent identities in your tenant](https://learn.microsoft.com/entra/agent-id/disable-agent-identities), last updated November 5, 2026. Vendor documentation; timing of effect not stated.
- [Salesforce CLI Command Reference, agent deactivate](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_agent_deactivate.html), undated. Vendor developer documentation.
- [OWASP Gen AI Security Project, LLM06:2025 Excessive Agency](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/), 2025. Community security standard.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is an AI Kill Switch? **lowob**. Published September 11, 2026, updated December 24, 2026. [https://lowob.com/research/what-is-an-ai-kill-switch/](https://lowob.com/research/what-is-an-ai-kill-switch/)

BibTeX

```
@online{lowob2026whatisanaikillswitch,
  author  = {{lowob RESEARCH}},
  title   = {What Is an AI Kill Switch?},
  organization = {lowob},
  date    = {2026-09-11},
  urldate = {2026-09-11},
  url     = {https://lowob.com/research/what-is-an-ai-kill-switch/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Added revoking issued tokens to the answer on stopping an agent, and a worked example of what a rate limit saves.
- December 23, 2026: Corrected what stopping every agent can't undo, and added the December 2, 2027 date to the EU AI Act answer.
- Sep 11, 2026: First published.

## Next move

Pick one agent you're using today and ask its owner to stop it while you time them. Write down how long it took, which steps they had to look up, and what kept running afterwards.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
