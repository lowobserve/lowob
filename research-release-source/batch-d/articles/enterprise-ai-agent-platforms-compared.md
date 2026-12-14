---
id: "BD-08"
title: "Enterprise AI Agent Platforms: Price, Controls, Lock-In"
slug: "enterprise-ai-agent-platforms-compared"
author: "Chris Wells"
author_url: "https://lowob.com/about/#chris"
status: "ready-to-publish"
type: "new"
datePublished: "2026-12-13"
dateModified: "2026-12-13"
canonical_candidate: "https://lowob.com/research/enterprise-ai-agent-platforms-compared/"
primary_section: "Strategy"
search_query: "enterprise ai agent platform"
secondary_queries: ["enterprise ai agents", "ai agent workforce platform", "enterprise ai agent", "ai agents for enterprise", "gemini enterprise pricing", "enterprise ai with no per-seat pricing"]
seo_title: "Enterprise AI Agent Platforms: Price, Controls, Lock-In"
meta_description: "Ten enterprise AI agent platforms compared on December 13, 2026: seat, credit and outcome prices, published governance controls, model lock-in and exit terms."
aeo_question: "How do enterprise AI agent platforms compare on price, controls and lock-in?"
ai_summary: "On December 13, 2026, ten enterprise AI agent platforms sold agents in five ways: per user (Microsoft Agent 365 at $15 a user a month, Agentforce add-ons at $150), per credit (Agentforce Flex Credits at $0.005, Copilot Studio at about $0.008 in a pack), per outcome (HubSpot at $0.50 per resolved conversation), per runtime hour (Claude Managed Agents at $0.08 plus tokens) and per capacity tier (IBM watsonx Orchestrate from $578 a month). ServiceNow and OpenAI Frontier publish no price. None of the ten publishes an export format for agent definitions, logs or memory on the pages read, so exit terms have to be negotiated into the contract."
social_description: "Ten enterprise agent platforms side by side: what each charges, which controls it publishes, which models it allows, and the exit terms none of them put on the page."
visual_alt: "None of 10 platform pages read publishes an export format. Matrix of ten enterprise AI agent platforms showing model choice, governance of other vendors' agents, open protocols, published price and export terms, read December 13, 2026."
robots: "index,follow"
language: "en-US"
reading_time: "13-minute read"
pillar: "Strategy"
charts: ["/assets/research/batch-d/enterprise-ai-agent-platforms-compared-1.svg", "/assets/research/batch-d/enterprise-ai-agent-platforms-compared-2.svg", "/assets/research/batch-d/enterprise-ai-agent-platforms-compared-3.svg"]
related_services: ["lowob SYNAPSE", "lowob READ"]
cta_source: "batchd-bd-08"
---

# Enterprise AI agent platforms compared: price, controls and lock-in

*By [Chris Wells](https://lowob.com/about/#chris) · Published December 13, 2026 · Updated December 13, 2026 · 13-minute read · Strategy*

<section id="answer">

**An enterprise AI agent platform is software a company uses to build, run and govern AI agents across its own systems, sold under contract with admin controls. Ten of them, checked December 13, 2026, price agents five different ways: per user, per credit, per outcome, per hour of runtime and per capacity tier. Seat prices run from $5 to $550 a user a month, ServiceNow and OpenAI Frontier publish no price at all, and none of the ten publishes an export format for agents, logs or memory on the pages read.**

</section>

**IN SHORT:** Pick the platform that sits on the system holding your records, then price it in its own unit at your real volume. Read the controls list for the three things that matter most in production: who the agent acts as, whether you can cap spend, and whether every action lands in a log. Then negotiate the exit before you sign, because no vendor here prints it. The full list of 16 platforms, with what each is for, is in the **lowob** SYNAPSE directory of [enterprise agent platforms](/synapse/stack/enterprise-agent-platforms/). This page adds the prices, the controls and the lock-in signals the directory doesn't carry.

## Key facts

| Fact | Detail |
|---|---|
| Salesforce Agentforce | Flex Credits $500 per 100,000 ($0.005 each), standard action 20 credits; or $2 per conversation; add-ons $150 per user per month ([Salesforce](https://www.salesforce.com/agentforce/pricing/), checked Dec 13, 2026) |
| Microsoft Copilot Studio | $200 a month for 25,000 Copilot Credits, tenant-wide ([Microsoft](https://www.microsoft.com/en-us/microsoft-365-copilot/pricing/copilot-studio), page copy dated Sep 24, 2026) |
| Microsoft Agent 365 | $15 per user per month, paid yearly, priced per user; included in Microsoft 365 E7 at $99 ([Microsoft](https://www.microsoft.com/en-us/microsoft-agent-365), checked Dec 13, 2026) |
| Google Gemini Enterprise | $30 per seat for Standard and Plus, $21 for Business annual, as reported by [TechCrunch](https://techcrunch.com/2025/10/09/google-ramps-up-its-ai-in-the-workplace-ambitions-with-gemini-enterprise); not verified on Google's site |
| Amazon Bedrock AgentCore | Metered per component; runtime from $0.1276 per vCPU-hour on arm ([AWS](https://aws.amazon.com/bedrock/agentcore/pricing/), page copy dated Dec 12, 2026) |
| HubSpot agents | $0.50 per resolved conversation, $1.00 per recommended lead, from April 14, 2026 ([HubSpot](https://www.hubspot.com/company-news/hubspots-customer-agent-and-prospecting-agent-now-you-pay-when-the-task-is-complete)) |
| IBM watsonx Orchestrate | Essentials from $578 a month, Standard from $6,930 ([IBM](https://www.ibm.com/products/watsonx-orchestrate/pricing), checked Dec 13, 2026) |
| No published price | ServiceNow AI Agents, OpenAI Frontier, UiPath Standard and Enterprise (contact sales) |
| Exit terms | No platform page read publishes an export format for agent definitions, logs or memory, or a data-return period at termination |

## What counts as an enterprise AI agent platform?

An **AI agent** is a model working in a loop toward a goal, taking actions through tools within limits. An **enterprise agent platform** is the software that supplies those tools and limits at company scale: connectors to business systems, the runtime that executes the loop, identity and permissions, approval steps, logs and a bill. The checklist in [how to choose an AI agent platform](/research/how-to-choose-an-ai-agent-platform/) covers what to test. This page compares what ten vendors actually publish.

The ten fall into three groups, and a price comparison across groups compares different products.

- **Agents on a system of record.** Salesforce Agentforce, ServiceNow AI Agents, HubSpot's agents, and Microsoft Copilot Studio inside Microsoft 365. The agent works on data the platform already holds.
- **Agent control planes.** Microsoft Agent 365, OpenAI Frontier, IBM watsonx Orchestrate, Google Gemini Enterprise and UiPath. These pitch themselves as the place to run and govern many agents, sometimes including other vendors' agents.
- **Developer runtimes.** Amazon Bedrock AgentCore and Claude Managed Agents. Engineers build the agent; the platform hosts it and meters the hours.

"AI agent workforce platform" is another search phrase for the same category. Salesforce's price list, for example, includes an Agentforce Coworker User License at $50 per user per month. The label changes nothing about how to evaluate the product. If you want to build agents without code, the [no-code agent builders](/synapse/stack/no-code-agent-builders/) list is the better starting point, and if you haven't decided whether to buy at all, read [build vs buy AI agents](/research/build-vs-buy-ai-agents/) first. Workday and SAP sell agents too; they weren't researched for this page, so they stay in the directory.

## How do the ten platforms price agents?

Five pricing models are in use, and several vendors sell more than one. Prices below were checked December 13, 2026, except where a page copy date is given.

| Platform | Price model | Published price | Source note |
|---|---|---|---|
| Salesforce Agentforce | Credits, per conversation, or per user | $0.005 per Flex Credit; $2 per conversation; $5 User License plus credits; $50 Coworker; $150 add-ons; Industries add-ons $175; Max Edition from $550 with 2.75M credits per org per year | Salesforce says prices are for information and may change |
| Microsoft Copilot Studio | Credits | $200 per pack of 25,000 credits a month; prepaid commit "save up to 20%"; pay-as-you-go $0.01 per credit in Microsoft's [Copilot Credits Guide](https://www.microsoft.com/licensing/guidance/CopilotCreditsGuide), not on the pricing page | Page copy dated Sep 24, 2026 |
| Microsoft 365 Copilot | Per user | $30 per user per month, paid yearly; includes building internal agents in Copilot Studio at no extra cost | Same Sep 24 copy |
| Microsoft Agent 365 | Per user | $15 per user per month, annual commitment; in E7 at $99 ($90.45 without Teams) | Page says "Now generally available," no date |
| Google Gemini Enterprise | Per seat | $30 Standard and Plus, $21 Business annual (reported) | Google's pricing page failed to load; Plus has a 30-day trial |
| Amazon Bedrock AgentCore | Consumption, per component | Runtime $0.1276 per vCPU-hour and $0.0169 per GB-hour (arm); Gateway $0.005 per 1,000 calls; Policy $0.000025 per authorization request; up to $200 Free Tier credits for new customers | Page copy dated Dec 12, 2026 |
| ServiceNow AI Agents | Not published | Demo, value calculator and sales contact only | |
| OpenAI Frontier | Not published | "Contact sales" | |
| IBM watsonx Orchestrate | Capacity tier | Essentials from $578 a month (4,000 monthly active users, 200,000 messages); Standard from $6,930 (40,000 users, 2,000,000 messages); Premium contact sales | IBM calls prices indicative; overage not stated |
| UiPath | Tiers | Community free; Basic from $25 a month with "Limited" agent calls; Standard and Enterprise contact sales | "Basic is evolving" |
| Claude Managed Agents | Runtime hours plus tokens | Standard Claude token rates plus $0.08 per session-hour of active runtime | Public beta at the Oct 4, 2026 page copy |
| HubSpot agents | Per outcome, in credits | $0.50 per resolved conversation (50 credits), $1.00 per recommended lead (100 credits) | Pro and Enterprise; 28-day trial |

Seat prices are the easiest to compare, and they spread widely.

![Agentforce Max, from $550 a user, tops the published seat prices. Bar chart of per-user monthly list prices, from the $5 Agentforce User License to the $550 Agentforce Max Edition, with Gemini prices shown dashed as press-reported.](/assets/research/batch-d/enterprise-ai-agent-platforms-compared-1.svg)
*Chart: **lowob** RESEARCH. Source: Salesforce Agentforce pricing, Microsoft Agent 365 and Copilot Studio pages (Dec 13, 2026; Copilot Studio copy Sep 24, 2026), TechCrunch (Gemini, reported)*

The low end of that chart is misleading on its own. The $5 Agentforce User License needs Flex Credits to do anything, and Agent 365 at $15 is a registry and governance layer for agents built elsewhere. The $550 Max Edition looks expensive until you count the 2.75 million Flex Credits it includes, which are worth $13,750 a year at list ($0.005 × 2,750,000). For Microsoft and Agentforce detail, see [Microsoft Copilot pricing](/research/microsoft-copilot-pricing-2026/) and [Agentforce pricing](/research/salesforce-agentforce-pricing/). For Google, see [Google Workspace Gemini pricing](/research/google-workspace-gemini-pricing-2027/).

## Seats, credits or outcomes: which model is cheaper at your volume?

It depends on how many steps one task takes, and you won't know that until a pilot runs. Unit prices only make sense once converted to the cost of one finished task.

![One Agentforce conversation costs the same as 20 standard actions. Bar chart of list price per billing unit, from a $0.005 Flex Credit to $3.47 per 1,000 watsonx Standard messages, units not like for like.](/assets/research/batch-d/enterprise-ai-agent-platforms-compared-2.svg)
*Chart: **lowob** RESEARCH. Source: Salesforce, Microsoft (copy Sep 24, 2026), Anthropic (copy Oct 4, 2026), AWS, HubSpot and IBM pricing pages; derived figures are **lowob** arithmetic from those rates (Dec 13, 2026)*

**Worked example (illustrative volumes).** A support team handles 10,000 customer conversations a month, and each needs 4 standard actions on Agentforce.

- Conversations model: 10,000 × $2 = $20,000 a month.
- Flex Credits: 10,000 × 4 actions × 20 credits = 800,000 credits. 800,000 × $0.005 = $4,000 a month.
- If each conversation took 25 actions instead: 10,000 × 25 × 20 = 5,000,000 credits, or $25,000, now above the $20,000 flat price.
- Break-even: $2 ÷ $0.10 per action = 20 actions per conversation.

HubSpot bills only the conversations its agent resolves. With the same 10,000 conversations and an assumed 60% resolution rate, 6,000 × $0.50 = $3,000. The other 4,000 still need people, and that cost sits outside the vendor's bill.

The per-user model wins for heavy internal users. On Agentforce, the $150 add-on includes unmetered employee usage, while the $5 User License pays $0.10 per standard action. The illustrative break-even is ($150 minus $5) ÷ $0.10 = 1,450 actions per user per month. Below that, the license plus credits is cheaper.

Runtime pricing is a different animal. Claude Managed Agents charges $0.08 per session-hour of active runtime on top of tokens. On AgentCore, one hour of a 1 vCPU, 2 GB arm runtime is $0.1276 + (2 × $0.0169) = about $0.16, before gateway, memory and other components. Neither figure says anything about the cost of a task until you know how long a task runs and how many tokens it burns. [How to track the cost of each AI agent run](/research/ai-agent-cost-per-run/) covers the tagging that answers that.

Capacity tiers reward filling them. watsonx Essentials works out to $2.89 per 1,000 messages at its 200,000-message cap ($578 ÷ 200), and Standard to $3.47 per 1,000 at its 2,000,000 cap ($6,930 ÷ 2,000). Standard costs more per message at full use; what it buys is ten times the monthly active users. IBM doesn't state an overage rate.

For anyone searching "enterprise AI with no per-seat pricing": Flex Credits, Copilot Studio credit packs, HubSpot's outcome pricing, AgentCore, Claude Managed Agents and watsonx tiers all price by credit, outcome, runtime or capacity instead of by seat. Whether a seat license is also needed for your use is a question for the vendor. Credits have their own traps, covered in [AI credits explained](/research/ai-credits-explained/).

## Which governance controls does each platform publish?

Most publish a control list. The lists differ more in specifics than in headings, so the table quotes what each page names.

| Platform | Controls named on the pages read |
|---|---|
| Salesforce Agentforce | Command Center for health, latency, escalation and error-rate analytics with alerts; agent signals in OpenTelemetry, with Datadog, Splunk and Wayfound integrations; Digital Wallet usage tracking and threshold alerts |
| Microsoft Copilot Studio | Agent management in the Power Platform admin center; usage and cost oversight; ROI analytics in Purview and the Power Platform admin center |
| Microsoft Agent 365 | Registry for Microsoft and non-Microsoft agents; access control through Entra; threat protection through Defender; data security through Purview; cost management |
| Google Gemini Enterprise | Basic agent governance on every edition except Frontline; enterprise-grade security and compliance on every edition except Business; per-project budget cap ("your agent pauses instead of overspending"); runs under each user's permissions with a complete audit trail; prompts and outputs not used to train Google models |
| Amazon Bedrock AgentCore | Identity, Policy, Evaluations and Observability components; authorizes tool calls, traces decisions, handles MCP server authentication |
| ServiceNow AI Agents | Guardrails set in natural language in AI Agent Studio; Control Tower to manage, monitor and optimize any AI |
| OpenAI Frontier | Agent identities that scope access per task; auditing and logs; evaluation loops |
| IBM watsonx Orchestrate | Control plane, control events, security and access control (Essentials); data isolation and a HIPAA-ready option on Premium |
| UiPath | None listed on the pricing page read |
| Claude Managed Agents | Scoped permissions, identity management, execution tracing, credentials stored in a vault |
| HubSpot agents | None listed on the announcement read |

The control that matters most in production is identity: whether the agent acts as itself, as the signed-in user, or as an admin key. Gemini Enterprise says agents run under each user's existing permissions. OpenAI Frontier and Claude Managed Agents describe agent-level identities. [What is agent identity](/research/what-is-agent-identity/) explains why the difference changes what a log can prove.

Spend caps come second. Gemini Enterprise is the only page read here that describes an agent pausing at a budget. Salesforce offers threshold alerts through Digital Wallet, and AgentCore bills each policy check at $0.000025, which tells you policy enforcement is metered on AWS.

## Can one platform govern agents built on another?

Two vendors say yes plainly on their own pages, and three more point that way.

Microsoft Agent 365 says agents built on other platforms can connect "without changing their code." Its named partners include Adobe, Claude, OpenAI, Salesforce, ServiceNow, Snowflake, UiPath and Workday. The same page says agents outside Microsoft 365 channels "require additional steps," and it doesn't spell those out. Agent 365 is priced per user, so a company with many agents and few users pays the same as one with few agents.

ServiceNow embeds the Agent2Agent (A2A) protocol, an open standard for agents from different vendors to talk to each other, in its Action Fabric for ServiceNow and third-party agents, and it has an MCP client for external tools and data. MCP, the [Model Context Protocol](/research/what-is-the-model-context-protocol/), is the open standard for connecting an agent to tools and data. OpenAI Frontier's product diagram lists third-party agents, and IBM lists third-party agent add-ons for watsonx Orchestrate. Gemini Enterprise lets Standard, Plus, Pay-as-you-go and Frontline customers bring their own full-code agents.

Salesforce's Agentforce 3 announcement of June 23, 2025 lists MuleSoft support for MCP and A2A and says "Agentforce will include a native MCP client." Whether that client is generally available now wasn't confirmed for this page. The difference between the two protocols is in [MCP vs A2A](/research/mcp-vs-a2a/) and [what is the Agent2Agent protocol](/research/what-is-the-agent2agent-protocol/).

A registry that lists another vendor's agent is a long way from controlling what that agent does. Ask each control plane which controls apply to foreign agents (logging, access, kill switch) and which apply only to its own.

## Which platforms lock you to one model or one system of record?

![None of 10 platform pages read publishes an export format. Matrix of ten agent platforms by model choice, governance of other vendors' agents, open protocols, published price and export terms, read December 13, 2026.](/assets/research/batch-d/enterprise-ai-agent-platforms-compared-3.svg)
*Chart: **lowob** RESEARCH. Source: each platform's own pages, read Dec 13, 2026 (Copilot Studio, Google product and Anthropic pages from stored copies dated Sep to Oct 2026)*

| Platform | Model choice stated | Governs other vendors' agents | Open protocols named |
|---|---|---|---|
| Salesforce Agentforce | Claude Sonnet via Amazon Bedrock, inside Salesforce's trust boundary; latency-based failover between model providers (2025 announcement) | Not stated | MCP client (announced), MuleSoft MCP and A2A, OpenTelemetry |
| Copilot Studio and Agent 365 | Not stated | Yes, registry | Not stated |
| Gemini Enterprise | Third-party models in early access | Bring-your-own full-code agents | Not stated |
| Bedrock AgentCore | Any model, any framework | Runs agents from LangChain, OpenAI Agents SDK, Claude Agent SDK, Strands SDK | MCP (authentication); A2A not mentioned |
| ServiceNow AI Agents | Not stated | Yes, through Action Fabric | A2A, MCP client |
| OpenAI Frontier | Not stated | Third-party agents in diagram | Not stated |
| IBM watsonx Orchestrate | Not stated | Third-party add-ons listed | Not stated |
| UiPath | Not stated | Not stated | Not stated |
| Claude Managed Agents | "Purpose-built for Claude" | Not stated | Not stated in the launch post |
| HubSpot agents | Not stated | Not stated | Not stated |

"Not stated" means the pages read are silent. It is a question for the sales call, and a feature may exist without being on the page.

Model lock-in is clearest at the developer runtimes. AgentCore says it works with any framework and any model. Anthropic's launch post calls Claude Managed Agents "purpose-built for Claude"; the **lowob** directory lists it as Claude models only, which wasn't re-checked here. Neither is wrong for the right buyer. A team committed to one model family loses little on a single-model runtime and gets a simpler product.

System-of-record lock-in is quieter and costs more. An Agentforce agent works on Salesforce data, a ServiceNow agent on ServiceNow workflows, a HubSpot agent on HubSpot CRM records. The agent is rarely the hard part to move. The data it reads, the permissions it inherits and the workflows it triggers are. Salesforce adds a pricing constraint: Flex Credits and Conversations can't be used in the same org, so each org runs on one of the two pricing models.

## What does it cost to leave?

No platform page read publishes an export format for agent definitions, logs or memory, or a period for returning your data after termination. That is the finding. The cost of leaving is in the contract, and you have to write it in.

Some exit costs can be read off the price pages:

- **Stranded prepaid usage.** Unused Agentforce Flex Credits don't roll over. Illustrative: prepay 1,000,000 credits ($5,000), use 600,000, and the 400,000 left are worth $2,000 at list when the term ends.
- **Annual commitments.** Agent 365 is an annual commitment, Microsoft 365 Copilot is paid yearly, and the reported Gemini Business price is annual.
- **Rebuild.** Agent definitions, prompts, tool connections and memory have no published export, so plan to rebuild them on the new platform.
- **Evidence.** Logs that prove what an agent did may be needed after you leave. Agentforce agent signals use OpenTelemetry and integrate with Datadog, Splunk and Wayfound, and AgentCore observability is billed at CloudWatch rates. Those are the closest things on this list to a published way of keeping evidence outside the agent product.

[Vendor exit day](/research/vendor-exit-day-could-you-leave-your-ai-stack/) walks through a restore drill, and [the procurement meeting where nobody asks about the exit](/research/the-ai-procurement-meeting-where-nobody-asks-about-the-exit/) covers when to raise it in the buying process.

## Which platform fits which company?

Start with where the records live. The platform attached to that system already has the permissions model and the data, which is most of the integration work.

- **Most work happens in Microsoft 365.** Copilot Studio fits, because Microsoft 365 Copilot users can build internal agents in it at no extra cost. Agent 365 fits if you need one registry across vendors. Neither fits customer-facing agents on external channels without a standalone Copilot Studio license. Review: [Copilot Studio and Agent 365](/synapse/tools/copilot-studio-and-agent-365/).
- **Most work happens in Google Workspace.** Gemini Enterprise fits, for the per-project budget cap and the per-user permissions. Business edition caps at 500 users and lacks enterprise-grade security and compliance, so regulated teams should look at Standard or Plus. Review: [Gemini Enterprise](/synapse/tools/gemini-enterprise/).
- **Sales and service run on Salesforce.** Agentforce fits, with the choice between Flex Credits and $2 conversations driven by actions per conversation.
- **IT and HR run on ServiceNow.** ServiceNow AI Agents fits, for A2A in Action Fabric. Budget for a sales cycle, since there's no public price.
- **Support on HubSpot, with uneven volume.** HubSpot's per-resolution price fits, because unresolved conversations don't bill.
- **An engineering team building its own agents.** AgentCore fits a multi-model plan; Claude Managed Agents fits a team already set on Claude that wants a hosted runtime. Neither is for a business team without engineers.
- **Regulated, high-volume internal assistants.** watsonx Orchestrate fits, for published capacity tiers and Premium's data isolation.
- **Existing RPA estate.** UiPath fits teams extending bots, though only Basic has a public price.

A small team with nobody assigned to govern agents doesn't need any of these yet. The governance features are a large part of what these platforms charge for, and they're wasted without an owner. Check every vendor's claims against [what is agent washing](/research/what-is-agent-washing/) before the demo.

## What to get in writing before you sign

These terms aren't on the public pages, or are on them with a caveat.

| Term | What to ask for | Why |
|---|---|---|
| Export | Agent definitions, prompts, logs and memory in a documented format | No platform page read publishes one |
| Data return | A fixed period after termination to retrieve data, then confirmed deletion | Not published on any page read |
| Price changes | Notice before burn rates or list prices change | Salesforce says its prices are for information and may change; IBM calls its prices indicative |
| Overage | The overage rate in the order form | Salesforce bills overage at the contracted rate with no penalty; IBM doesn't state one |
| Rollover | Unused credits carry into the next term | Agentforce Flex Credits don't roll over |
| Outcome definition | The written definition of a resolution, with a way to dispute counts | HubSpot bills only resolved conversations |
| Foreign agents | The "additional steps" and which controls apply to other vendors' agents | Agent 365 says agents outside Microsoft 365 channels need extra steps |
| Model terms | Which models you may use, and what happens if one is withdrawn | Model choice is unstated on six of ten platforms |
| Beta status | Service levels for anything still in beta or early access | Claude Managed Agents was in public beta; Gemini third-party models in early access |

For how vendors structure these deals more broadly, see the [AI agent pricing teardown](/research/ai-agent-pricing-teardown-2026/).

## What **lowob** would do

1. Pick one workflow with a named owner and find the system that holds its records. Shortlist the platform on that system plus one alternative.
2. Run a four-week pilot on each with usage alerts on, and pull actions or runtime hours per task from the logs.
3. Price your volume in each vendor's own unit, and compare cost per finished task.
4. Confirm in the pilot that an agent sees only what the signed-in user may see, and that every action lands in a log an admin can read.
5. Put export format, data return, overage rate and price-change notice in the order form before signature.

## Common questions

### What is an enterprise AI agent platform?
Software for putting AI agents to work across a company's systems under company controls: connectors, a runtime, identity, permissions, logs and a contract. Examples include Salesforce Agentforce, Microsoft Copilot Studio and Agent 365, Google Gemini Enterprise and Amazon Bedrock AgentCore.

### What are enterprise AI agents?
AI agents that act on company data and systems under company controls, such as a support agent that updates cases in a CRM or an IT agent that resets access. They differ from chat assistants in that they take actions through tools.

### What is an AI agent workforce platform?
A marketing phrase for the same category, stressing agents that work alongside staff. Salesforce, for example, sells an Agentforce Coworker User License at $50 per user per month.

### How much does Gemini Enterprise cost?
TechCrunch reported $30 per seat per month for Standard and Plus and $21 for Gemini Business on annual terms. Google's own pricing page couldn't be verified for this page, so check it before you budget. Plus has a 30-day free trial.

### Is there enterprise AI with no per-seat pricing?
Yes. Agentforce Flex Credits, Copilot Studio credit packs, HubSpot's per-resolution agents, Amazon Bedrock AgentCore, Claude Managed Agents and IBM watsonx Orchestrate's capacity tiers all price by credit, outcome, runtime or capacity instead of by seat. Ask whether a seat license is also required for your use.

### Does Microsoft Agent 365 charge per agent?
No. Agent 365 is $15 per user per month, paid yearly, and is included in Microsoft 365 E7 at $99 per user per month.

### Which enterprise agent platforms publish their prices?
Salesforce, Microsoft, AWS, IBM (Essentials and Standard), Anthropic for Claude Managed Agents and HubSpot publish list prices. UiPath publishes Basic only. ServiceNow and OpenAI Frontier say contact sales.

### Can I use any AI model on an enterprise agent platform?
Amazon Bedrock AgentCore says any model and any framework. Claude Managed Agents is purpose-built for Claude. Gemini Enterprise has third-party models in early access. Six of the ten pages read don't state model choice.

### Can I export my agents if I switch platforms?
None of the ten platforms publishes an export format for agent definitions, logs or memory on the pages read. Ask for one in the contract.

### Do I need an enterprise agent platform to build agents without code?
No. Several no-code builders sell to smaller teams; see the [no-code agent builders](/synapse/stack/no-code-agent-builders/) list. Gemini Enterprise also offers no-code agent building in preview on most editions.

## Next move

Name the one workflow you'd hand to an agent first and the system that holds its records. Then open the [enterprise agent platforms directory](/synapse/stack/enterprise-agent-platforms/) and shortlist two.

[Book **lowob** SYNAPSE](/contact/?offer=synapse&source=batchd-bd-08) to choose and connect the platform, or [Book **lowob** READ](/contact/?offer=read&source=batchd-bd-08) for a one-hour look at the contract terms before you sign. Mapping the rest of your stack? Try the free [stack builder](/synapse/stack/).

Building a tool that belongs here? [Suggest it for review](/contact/?offer=review&source=batchd-bd-08).

## Related research

- [How to choose an AI agent platform](/research/how-to-choose-an-ai-agent-platform/)
- [Agentforce pricing explained](/research/salesforce-agentforce-pricing/)
- [Microsoft Copilot pricing](/research/microsoft-copilot-pricing-2026/)
- [How to track the cost of each AI agent run](/research/ai-agent-cost-per-run/)
- [Vendor exit day: could you leave your AI stack?](/research/vendor-exit-day-could-you-leave-your-ai-stack/)
- [Per-resolution vs per-seat AI support pricing](/research/per-resolution-vs-per-seat-ai-support-pricing/)

## Sources

- [Salesforce: Agentforce pricing](https://www.salesforce.com/agentforce/pricing/)
- [Salesforce: Agentforce 3 announcement, June 23, 2025](https://www.salesforce.com/news/press-releases/2025/06/23/agentforce-3-announcement)
- [Microsoft: Copilot Studio pricing (page copy dated September 24, 2026)](https://www.microsoft.com/en-us/microsoft-365-copilot/pricing/copilot-studio)
- [Microsoft: Agent 365](https://www.microsoft.com/en-us/microsoft-agent-365)
- [Google Cloud: Gemini Enterprise editions](https://docs.cloud.google.com/gemini/enterprise/docs/editions)
- [Google Cloud: Gemini Enterprise (page copy dated October 13, 2026)](https://cloud.google.com/gemini-enterprise?hl=en)
- [TechCrunch: Google ramps up its AI in the workplace ambitions with Gemini Enterprise, October 9, 2025 (reported)](https://techcrunch.com/2025/10/09/google-ramps-up-its-ai-in-the-workplace-ambitions-with-gemini-enterprise)
- [AWS: Amazon Bedrock AgentCore pricing](https://aws.amazon.com/bedrock/agentcore/pricing/)
- [AWS: Amazon Bedrock AgentCore](https://aws.amazon.com/bedrock/agentcore/)
- [ServiceNow: AI Agents](https://www.servicenow.com/products/ai-agents.html)
- [OpenAI: Frontier](https://openai.com/business/frontier/)
- [IBM: watsonx Orchestrate pricing](https://www.ibm.com/products/watsonx-orchestrate/pricing)
- [UiPath: Pricing](https://www.uipath.com/pricing)
- [Anthropic: Claude Managed Agents (page copy dated October 4, 2026)](https://claude.com/blog/claude-managed-agents)
- [HubSpot: Customer Agent and Prospecting Agent, pay when the task is complete](https://www.hubspot.com/company-news/hubspots-customer-agent-and-prospecting-agent-now-you-pay-when-the-task-is-complete)

## Changelog

- December 13, 2026: First published with ten platforms, prices checked December 13, 2026.

*Last checked December 13, 2026. Written by Chris Wells, **lowob**.*
