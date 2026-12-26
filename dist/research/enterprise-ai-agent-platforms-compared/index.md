# Enterprise AI Agent Platforms: Price, Controls, Lock-In

Source: https://lowob.com/research/enterprise-ai-agent-platforms-compared/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-13
Updated: 2026-12-23
Function: Strategy

> Summary: Ten enterprise AI agent platforms compared on December 13, 2026: seat, credit and outcome prices, published governance controls, model lock-in and exit terms.

**An enterprise AI agent platform is software a company uses to build, run and govern AI agents across its own systems, sold under contract with admin controls. Ten of them, checked December 13 and 14, 2026, price agents five different ways: per user, per credit, per outcome, per hour of runtime and per capacity tier. Seat prices run from $5 to $550 a user a month, ServiceNow and OpenAI Frontier publish no price at all, and none of the ten publishes an export format for agents, logs or memory on the pages read.**

**IN SHORT:** Pick the platform that sits on the system holding your records, then price it in its own unit at your real volume. In the controls list, look for the three things that matter most in production, which are who the agent acts as, whether you can cap spend, and whether every action lands in a log. Then negotiate the exit before you sign, because no vendor here prints it. The full list of 16 platforms, with what each is for, is in the **lowob** SYNAPSE directory of [enterprise agent platforms](https://lowob.com/synapse/stack/enterprise-agent-platforms/), and this page adds the prices, controls and lock-in signals the directory doesn't carry.

## Key facts

| Fact | Detail |
| --- | --- |
| Salesforce Agentforce | Flex Credits $500 per 100,000 ($0.005 each), standard action 20 credits; or $2 per conversation; add-ons $150 per user per month ([Salesforce](https://www.salesforce.com/agentforce/pricing/), checked Dec 13, 2026) |
| Microsoft Copilot Studio | $200 a month for 25,000 Copilot Credits, tenant-wide ([Microsoft](https://www.microsoft.com/en-us/microsoft-365-copilot/pricing/copilot-studio), page copy dated Sep 24, 2026) |
| Microsoft Agent 365 | $15 per user per month, paid yearly, priced per user; included in Microsoft 365 E7 at $99 ([Microsoft](https://www.microsoft.com/en-us/microsoft-agent-365), checked Dec 13, 2026) |
| Google Gemini Enterprise | Enterprise $30 per seat a month billed yearly ($35 monthly), unlimited seats; Team Standard $20 and Team Premium $100 per seat on yearly billing ([Google](https://gemini.google/subscriptions/), checked Dec 14, 2026) |
| Amazon Bedrock AgentCore | Metered per component; runtime from $0.1276 per vCPU-hour on arm ([AWS](https://aws.amazon.com/bedrock/agentcore/pricing/), page copy dated Dec 12, 2026) |
| HubSpot agents | $0.50 per resolved conversation, $1.00 per recommended lead, from April 14, 2026 ([HubSpot](https://www.hubspot.com/company-news/hubspots-customer-agent-and-prospecting-agent-now-you-pay-when-the-task-is-complete)) |
| IBM watsonx Orchestrate | Essentials from $578 a month, Standard from $6,930 ([IBM](https://www.ibm.com/products/watsonx-orchestrate/pricing), checked Dec 13, 2026) |
| No published price | ServiceNow AI Agents, OpenAI Frontier, UiPath Standard and Enterprise, IBM watsonx Orchestrate Premium (contact sales) |
| Exit terms | No platform page read publishes an export format for agent definitions, logs or memory, or a data-return period at termination |

## What counts as an enterprise AI agent platform?

An **AI agent** is a model working in a loop toward a goal, taking actions through tools within limits. An **enterprise agent platform** is the software that supplies those tools and limits at company scale: connectors to business systems, the runtime that executes the loop, identity and permissions, approval steps, logs and a bill. The checklist in [how to choose an AI agent platform](https://lowob.com/research/how-to-choose-an-ai-agent-platform/) covers what to test. This page compares what ten vendors actually publish.

The ten fall into three groups, and if you compare prices across groups you're comparing different products.

- **Agents on a system of record.** Salesforce Agentforce, ServiceNow AI Agents, HubSpot's agents, and Microsoft Copilot Studio inside Microsoft 365. The agent works on data the platform already holds.
- **Agent control planes.** Microsoft Agent 365, OpenAI Frontier, IBM watsonx Orchestrate, Google Gemini Enterprise and UiPath. These pitch themselves as the place to run and govern many agents, sometimes including other vendors' agents.
- **Developer runtimes.** Amazon Bedrock AgentCore and Claude Managed Agents. (Microsoft appears in the first two groups but counts once, which makes ten.) Engineers build the agent; the platform hosts it and meters the hours.

You might also be searching for an "AI agent workforce platform", which is another phrase for the same category. Salesforce's price list, for example, includes an Agentforce Coworker User License at $50 per user per month. The label doesn't change how you'd evaluate the product. If you want to build agents without code, the [no-code agent builders](https://lowob.com/synapse/stack/no-code-agent-builders/) list is the better place to start, and if you haven't decided whether to buy at all, read [build vs buy AI agents](https://lowob.com/research/build-vs-buy-ai-agents/) first. Workday and SAP sell agents too, but they weren't researched for this page, so they stay in the directory, and Claude Enterprise, a staff assistant with agents and admin controls, comes up under which platform fits.

## How do the ten platforms price agents?

Five pricing models are in use, and several vendors sell more than one. Prices below were checked December 13, 2026, except where a page copy date is given.

| Platform | Price model | Published price | Source note |
| --- | --- | --- | --- |
| Salesforce Agentforce | Credits, per conversation, or per user | $0.005 per Flex Credit; $2 per conversation; $5 User License plus credits; $50 Coworker; $150 add-ons; Industries add-ons $175; Max Edition from $550 with 2.75M credits per org per year | Salesforce says prices are for information and may change |
| Microsoft Copilot Studio | Credits | $200 per pack of 25,000 credits a month; prepaid commit "save up to 20%"; pay-as-you-go $0.01 per credit in Microsoft's [Copilot Credits Guide](https://www.microsoft.com/licensing/guidance/CopilotCreditsGuide), not on the pricing page | Page copy dated Sep 24, 2026 |
| Microsoft 365 Copilot | Per user | $30 per user per month, paid yearly; includes building internal agents in Copilot Studio at no extra cost | Same Sep 24 copy |
| Microsoft Agent 365 | Per user | $15 per user per month, annual commitment; in E7 at $99 ($90.45 without Teams) | Page says "Now generally available," no date |
| Google Gemini Enterprise | Per seat | Enterprise $30 yearly ($35 monthly); Team Standard $20, Team Premium $100 | Prices on Google's Gemini subscriptions page, checked Dec 14, 2026; Plus has a 30-day trial |
| Amazon Bedrock AgentCore | Consumption, per component | Runtime $0.1276 per vCPU-hour and $0.0169 per GB-hour (arm); Gateway $0.005 per 1,000 calls; Policy $0.000025 per authorization request; up to $200 Free Tier credits for new customers | Page copy dated Dec 12, 2026 |
| ServiceNow AI Agents | Not published | Demo, value calculator and sales contact only |  |
| OpenAI Frontier | Not published | "Contact sales" |  |
| IBM watsonx Orchestrate | Capacity tier | Essentials from $578 a month (4,000 monthly active users, 200,000 messages); Standard from $6,930 (40,000 users, 2,000,000 messages); Premium contact sales | IBM calls prices indicative; overage not stated |
| UiPath | Tiers | Community free; Basic from $25 a month with "Limited" agent calls; Standard and Enterprise contact sales | "Basic is evolving" |
| Claude Managed Agents | Runtime hours plus tokens | Standard Claude token rates plus $0.08 per session-hour of active runtime | Public beta at the Oct 4, 2026 page copy |
| HubSpot agents | Per outcome, in credits | $0.50 per resolved conversation (50 credits), $1.00 per recommended lead (100 credits) | Pro and Enterprise; 28-day trial |

Seat prices are the easiest ones to compare, and there's a wide spread.

![Bar chart of monthly list prices per user, from $5 for the Agentforce User License to $550 for Agentforce Max Edition. Google's Gemini Enterprise is $30, with Team Standard at $20 and Team Premium at $100.](https://lowob.com/assets/research/batch-d/enterprise-ai-agent-platforms-compared-1.svg)

*Chart:* ***lowob*** *RESEARCH. Source: Salesforce Agentforce pricing, Microsoft Agent 365 and Copilot Studio pages (Dec 13, 2026; Copilot Studio copy Sep 24, 2026), and Google's Gemini subscriptions page (Dec 14, 2026)*

Don't read much into the low end of that chart on its own. The $5 Agentforce User License needs Flex Credits to do anything, and Agent 365 at $15 is a registry and governance layer for agents built elsewhere. Max Edition from $550 per user a month includes 2.75 million Flex Credits per org per year, worth $13,750 at list ($0.005 × 2,750,000), but the whole org shares them, so they offset less as you add users. For Microsoft and Agentforce detail, see [Microsoft Copilot pricing](https://lowob.com/research/microsoft-copilot-pricing-2026/) and [Agentforce pricing](https://lowob.com/research/salesforce-agentforce-pricing/). For Google, see [Google Workspace Gemini pricing](https://lowob.com/research/google-workspace-gemini-pricing-2027/).

## Seats, credits or outcomes: which model is cheaper at your volume?

It depends on how many steps one task takes, and you won't know that until a pilot runs. Unit prices only make sense once you've converted them into what one finished task costs.

![One Agentforce conversation costs the same as 20 standard actions. Bar chart of list price per billing unit, from a $0.005 Flex Credit to $3.47 per 1,000 watsonx Standard messages, units not like for like.](https://lowob.com/assets/research/batch-d/enterprise-ai-agent-platforms-compared-2.svg)

*Chart:* ***lowob*** *RESEARCH. Source: Salesforce, Microsoft (copy Sep 24, 2026), Anthropic (copy Oct 4, 2026), AWS, HubSpot and IBM pricing pages; derived figures are* ***lowob*** *arithmetic from those rates (Dec 13, 2026)*

**Worked example (illustrative volumes).** A support team handles 10,000 customer conversations a month, and each needs 4 standard actions on Agentforce.

- Conversations model: 10,000 × $2 = $20,000 a month.
- Flex Credits: 10,000 × 4 actions × 20 credits = 800,000 credits. 800,000 × $0.005 = $4,000 a month.
- If each conversation took 25 actions instead: 10,000 × 25 × 20 = 5,000,000 credits, or $25,000, now above the $20,000 flat price.
- Break-even: $2 ÷ $0.10 per action = 20 actions per conversation.

HubSpot only bills the conversations its agent resolves. Take the same 10,000 conversations and assume 60% get resolved, and it's 6,000 × $0.50 = $3,000. People still have to handle the other 4,000, and that cost doesn't show up on the vendor's bill.

If your internal users are heavy users, the per-user model wins. On Agentforce, the $150 add-on includes unmetered employee usage, while the $5 User License pays $0.10 per standard action. The illustrative break-even is ($150 minus $5) ÷ $0.10 = 1,450 actions per user per month, and below that the license plus credits is cheaper.

Runtime pricing works differently. Claude Managed Agents charges $0.08 per session-hour of active runtime on top of tokens. On AgentCore, one hour of a 1 vCPU, 2 GB arm runtime is $0.1276 + (2 × $0.0169) = about $0.16, before gateway, memory and other components. Neither figure tells you what a task costs until you know how long it runs and how many tokens it burns, and [How to track the cost of each AI agent run](https://lowob.com/research/ai-agent-cost-per-run/) covers the tagging that answers that.

With capacity tiers, you get the most out of them by filling them. watsonx Essentials works out to $2.89 per 1,000 messages at its 200,000-message cap ($578 ÷ 200), and Standard to $3.47 per 1,000 at its 2,000,000 cap ($6,930 ÷ 2,000). Standard costs more per message at full use, and what you get for it is ten times the monthly active users. IBM doesn't state an overage rate.

If you're searching for "enterprise AI with no per-seat pricing", Flex Credits, Copilot Studio credit packs, HubSpot's outcome pricing, AgentCore, Claude Managed Agents and watsonx tiers all price by credit, outcome, runtime or capacity instead of by seat. Ask the vendor whether your use also needs a seat license. Credits have their own traps, which [AI credits explained](https://lowob.com/research/ai-credits-explained/) covers.

## Which governance controls does each platform publish?

Most publish a control list. The lists differ more in specifics than in headings, so the table quotes what each page names.

| Platform | Controls named on the pages read |
| --- | --- |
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

The control that matters most in production is identity, meaning whether the agent acts as itself, as the signed-in user, or as an admin key. Gemini Enterprise says agents run under each user's existing permissions, while OpenAI Frontier and Claude Managed Agents describe agent-level identities. [What is agent identity](https://lowob.com/research/what-is-agent-identity/) explains why the difference changes what a log can prove.

Spend caps come second. Of the pages read here, only Gemini Enterprise's describes an agent pausing at a budget. Salesforce offers threshold alerts through Digital Wallet, and AgentCore bills each policy check at $0.000025, which tells you policy enforcement is metered on AWS.

## Can one platform govern agents built on another?

Two vendors say yes plainly on their own pages, and three more point that way.

Microsoft Agent 365 says agents built on other platforms can connect "without changing their code." Its named partners include Adobe, Claude, OpenAI, Salesforce, ServiceNow, Snowflake, UiPath and Workday. The same page says agents outside Microsoft 365 channels "require additional steps," but it doesn't spell those out. Agent 365 is priced per user, so if you have many agents and few users, you pay the same as a company with few agents.

ServiceNow embeds the Agent2Agent (A2A) protocol, an open standard for agents from different vendors to talk to each other, in its Action Fabric for ServiceNow and third-party agents, and it has an MCP client for external tools and data. MCP, the [Model Context Protocol](https://lowob.com/research/what-is-the-model-context-protocol/), is the open standard for connecting an agent to tools and data. OpenAI Frontier's product diagram lists third-party agents, and IBM lists third-party agent add-ons for watsonx Orchestrate. Gemini Enterprise lets Standard, Plus, Pay-as-you-go and Frontline customers bring their own full-code agents.

Salesforce's Agentforce 3 announcement of June 23, 2025 lists MuleSoft support for MCP and A2A and says "Agentforce will include a native MCP client." Whether that client is generally available now wasn't confirmed for this page. The difference between the two protocols is in [MCP vs A2A](https://lowob.com/research/mcp-vs-a2a/) and [what is the Agent2Agent protocol](https://lowob.com/research/what-is-the-agent2agent-protocol/).

Listing another vendor's agent in a registry is a long way from controlling what it does. So ask each control plane which controls apply to foreign agents (logging, access, kill switch) and which apply only to its own.

## Which platforms lock you to one model or one system of record?

![None of 10 platform pages read publishes an export format. Matrix of ten agent platforms by model choice, governance of other vendors' agents, open protocols, published price and export terms, read December 13, 2026.](https://lowob.com/assets/research/batch-d/enterprise-ai-agent-platforms-compared-3.svg)

*Chart:* ***lowob*** *RESEARCH. Source: each platform's own pages, read Dec 13, 2026 (Copilot Studio, Google product and Anthropic pages as of Sep to Oct 2026)*

| Platform | Model choice stated | Governs other vendors' agents | Open protocols named |
| --- | --- | --- | --- |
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

"Not stated" means the pages read are silent. A feature may exist without being on the page, so put it to the vendor on the sales call.

You see model lock-in most clearly at the developer runtimes. AgentCore says it works with any framework and any model. Anthropic's launch post calls Claude Managed Agents "purpose-built for Claude", and the **lowob** directory lists it as Claude models only. Either can be right for the right buyer, and if your team is committed to one model family, you lose little on a single-model runtime and get a simpler product.

System-of-record lock-in is quieter and costs more. An Agentforce agent works on Salesforce data, a ServiceNow agent on ServiceNow workflows and a HubSpot agent on HubSpot CRM records. The agent is rarely the hard part to move, but the data it reads, the permissions it inherits and the workflows it triggers are. Salesforce adds a pricing constraint, which is that Flex Credits and Conversations can't be used in the same org, so each org runs on one of the two pricing models.

## What does it cost to leave?

On the pages read, no platform publishes an export format for agent definitions, logs or memory, or a period for returning your data after termination. That means the cost of leaving comes down to your contract, and you have to write it in.

Some exit costs can be read off the price pages:

- **Stranded prepaid usage.** Unused Agentforce Flex Credits don't roll over. As an illustration, if you prepay 1,000,000 credits ($5,000) and use 600,000, the 400,000 left are worth $2,000 at list when the term ends.
- **Annual commitments.** Agent 365 is an annual commitment, Microsoft 365 Copilot is paid yearly, and the lower Gemini seat prices are billed yearly.
- **Rebuild.** None of your agent definitions, prompts, tool connections or memory has a published export, so plan to rebuild them on the new platform.
- **Evidence.** You may still need logs that prove what an agent did after you leave. Agentforce agent signals use OpenTelemetry and integrate with Datadog, Splunk and Wayfound, and AgentCore observability is billed at CloudWatch rates. Those are the closest things on this list to a published way of keeping evidence outside the agent product.

[Vendor exit day](https://lowob.com/research/vendor-exit-day-could-you-leave-your-ai-stack/) walks through a restore drill, and [the procurement meeting where nobody asks about the exit](https://lowob.com/research/the-ai-procurement-meeting-where-nobody-asks-about-the-exit/) covers when to raise it in the buying process.

## Which platform fits which company?

Start with where your records live. The platform attached to that system already has the permissions model and the data, which is most of the integration work.

- **Most work happens in Microsoft 365.** Copilot Studio fits, because Microsoft 365 Copilot users can build internal agents in it at no extra cost. Agent 365 fits if you need one registry across vendors. Neither fits customer-facing agents on external channels without a standalone Copilot Studio license. Review: [Copilot Studio and Agent 365](https://lowob.com/synapse/tools/copilot-studio-and-agent-365/).
- **Most work happens in Google Workspace.** Gemini Enterprise fits, for the per-project budget cap and the per-user permissions. Team plans cap at 200 seats, so if you're larger or regulated, price Enterprise. If you want third-party models, ask first, because Google's subscriptions page (read December 23, 2026) says those only come with Team Standard and Premium bought online. Review: [Gemini Enterprise](https://lowob.com/synapse/tools/gemini-enterprise/).
- **Sales and service run on Salesforce.** Agentforce fits, with the choice between Flex Credits and $2 conversations driven by actions per conversation.
- **IT and HR run on ServiceNow.** ServiceNow AI Agents fits, for A2A in Action Fabric. Budget for a sales cycle, since there's no public price.
- **Support on HubSpot, with uneven volume.** HubSpot's per-resolution price fits, because unresolved conversations don't bill.
- **An engineering team building its own agents.** AgentCore fits a multi-model plan; Claude Managed Agents fits a team already set on Claude that wants a hosted runtime. Neither is for a business team without engineers.
- **Regulated, high-volume internal assistants.** watsonx Orchestrate fits, for published capacity tiers and Premium's data isolation.
- **Existing RPA estate.** UiPath fits teams extending bots, though only Basic has a public price.
- **Mostly documents, analysis and code, with no single system of record.** Look past these ten to [Claude Enterprise](https://lowob.com/synapse/tools/claude-enterprise/), which is **lowob**'s pick for knowledge work. It's a seat for each person with admin controls, at $20 a month on annual billing with a 20-seat minimum, so $400 a month before tax, and all usage is billed on top at API rates. The [2027 price comparison](https://lowob.com/research/enterprise-ai-agent-platforms-compared-2027/) puts it next to the platforms here.

If you're a small team with nobody assigned to govern agents, you don't need any of these yet. A large part of what these platforms charge for is the governance features, and without an owner that money is wasted. Before the demo, check every vendor's claims against [what is agent washing](https://lowob.com/research/what-is-agent-washing/).

## What to get in writing before you sign

You won't find these terms on the public pages, or you'll find them with a caveat.

| Term | What to ask for | Why |
| --- | --- | --- |
| Export | Agent definitions, prompts, logs and memory in a documented format | No platform page read publishes one |
| Data return | A fixed period after termination to retrieve data, then confirmed deletion | Not published on any page read |
| Price changes | Notice before burn rates or list prices change | Salesforce says its prices are for information and may change; IBM calls its prices indicative |
| Overage | The overage rate in the order form | Salesforce bills overage at the contracted rate with no penalty; IBM doesn't state one |
| Rollover | Unused credits carry into the next term | Agentforce Flex Credits don't roll over |
| Outcome definition | The written definition of a resolution, with a way to dispute counts | HubSpot bills only resolved conversations |
| Foreign agents | The "additional steps" and which controls apply to other vendors' agents | Agent 365 says agents outside Microsoft 365 channels need extra steps |
| Model terms | Which models you may use, and what happens if one is withdrawn | Model choice is unstated on six of ten platforms |
| Beta status | Service levels for anything still in beta or early access | Claude Managed Agents was in public beta; Gemini third-party models in early access |

For how vendors structure these deals more broadly, see the [AI agent pricing teardown](https://lowob.com/research/ai-agent-pricing-teardown-2026/).

## What lowob would do

1. Pick one workflow with a named owner and find the system that holds its records. Then shortlist the platform on that system plus one alternative.
2. Run a four-week pilot on each with usage alerts on, and pull actions or runtime hours per task from the logs.
3. Price your volume in each vendor's own unit, and compare cost per finished task.
4. Confirm in the pilot that an agent sees only what the signed-in user may see, and that every action lands in a log an admin can read.
5. Put export format, data return, overage rate and price-change notice in the order form before signature.

## Common questions

### What is an enterprise AI agent platform?

Software for putting AI agents to work across a company's systems under company controls: connectors, a runtime, identity, permissions, logs and a contract. Examples include Salesforce Agentforce, Microsoft Copilot Studio and Agent 365, Google Gemini Enterprise and Amazon Bedrock AgentCore.

### What are enterprise AI agents?

They're AI agents that act on company data and systems under company controls, such as a support agent that updates cases in a CRM or an IT agent that resets access. Unlike chat assistants, they take actions through tools.

### What is an AI agent workforce platform?

It's a marketing phrase for the same category, stressing agents that work alongside staff. Salesforce, for example, sells an Agentforce Coworker User License at $50 per user per month.

### How much does Gemini Enterprise cost?

Google's Gemini subscriptions page lists Enterprise at $30 per seat per month billed yearly, or $35 monthly, with unlimited seats. Team Standard is $20 and Team Premium $100 per seat on yearly billing, each for up to 200 seats. Plus has a 30-day free trial. Checked December 14, 2026.

### Is there enterprise AI with no per-seat pricing?

Yes. Agentforce Flex Credits, Copilot Studio credit packs, HubSpot's per-resolution agents, Amazon Bedrock AgentCore, Claude Managed Agents and IBM watsonx Orchestrate's capacity tiers all price by credit, outcome, runtime or capacity instead of by seat. Ask whether a seat license is also required for your use.

### Does Microsoft Agent 365 charge per agent?

No. Agent 365 is $15 per user per month, paid yearly, and is included in Microsoft 365 E7 at $99 per user per month.

### Which enterprise agent platforms publish their prices?

Salesforce, Microsoft, Google, AWS, IBM (Essentials and Standard), Anthropic for Claude Managed Agents and HubSpot publish list prices. UiPath publishes Basic only. ServiceNow and OpenAI Frontier say contact sales.

### Can I use any AI model on an enterprise agent platform?

Amazon Bedrock AgentCore says any model and any framework. Claude Managed Agents is purpose-built for Claude. Gemini Enterprise has third-party models in early access, and Google's subscriptions page limits them to Team Standard and Premium bought online. Six of the ten pages read don't state model choice.

### Can I export my agents if I switch platforms?

None of the ten platforms publishes an export format for agent definitions, logs or memory on the pages read. Ask for one in the contract.

### Do I need an enterprise agent platform to build agents without code?

No. Several no-code builders sell to smaller teams; see the [no-code agent builders](https://lowob.com/synapse/stack/no-code-agent-builders/) list. Gemini Enterprise also offers no-code agent building in preview on most editions.

## Next move

Name the one workflow you'd hand to an agent first and the system that holds its records. Then open the [enterprise agent platforms directory](https://lowob.com/synapse/stack/enterprise-agent-platforms/) and shortlist two platforms.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=batchd-bd-08) · [Or book **lowob** READ →](https://lowob.com/contact/?offer=read&source=batchd-bd-08)

[Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse&source=batchd-bd-08) to choose and connect the platform, or [Book **lowob** READ](https://lowob.com/contact/?offer=read&source=batchd-bd-08) for an audit that covers the contract terms before you sign. It starts with a free one-hour consultation. Mapping the rest of your stack? Try the free [stack builder](https://lowob.com/synapse/stack/).

Building a tool that belongs here? [Suggest it for review](mailto:chris@lowob.com?subject=Tool%20review).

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

*Last checked December 13 and 14, 2026. Written by* ***lowob** RESEARCH**.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Enterprise AI Agent Platforms: Price, Controls, Lock-In. **lowob**. Published December 13, 2026, updated December 23, 2026. [https://lowob.com/research/enterprise-ai-agent-platforms-compared/](https://lowob.com/research/enterprise-ai-agent-platforms-compared/)

BibTeX

```
@online{lowob2026enterpriseaiagentplatformscompared,
  author  = {{lowob RESEARCH}},
  title   = {Enterprise AI Agent Platforms: Price, Controls, Lock-In},
  year    = {2026},
  publisher = {lowob RESEARCH},
  url     = {https://lowob.com/research/enterprise-ai-agent-platforms-compared/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added when to look at Claude Enterprise instead, and Google's limit on which Gemini plans include third-party models.
- December 23, 2026: Redrew the seat price chart with Google's published Gemini prices, added Google to the list of vendors that publish prices, and corrected the checked dates to December 13 and 14.
- December 13, 2026: First published with ten platforms, prices checked December 13, 2026.
- Dec 14, 2026: Gemini Enterprise prices updated to Google's published seat prices ($30 Enterprise, $20 Team Standard, $100 Team Premium).
