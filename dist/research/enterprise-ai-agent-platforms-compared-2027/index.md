# Enterprise AI agent platforms compared for 2027

Source: https://lowob.com/research/enterprise-ai-agent-platforms-compared-2027/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: Salesforce, Microsoft, AWS, IBM, UiPath and Claude compared by how they bill: credits, conversations, seats or compute. Read from vendor pages, Dec 2026.

**The same 1,000 support conversations a month cost about $2.70 in computing time on Amazon's AgentCore before you pay for the model, $200 on Microsoft Copilot Studio, $500 in Salesforce Flex Credits or $2,000 at Salesforce's per-conversation price. That's list price, at five actions and one minute per conversation. An enterprise AI agent platform is software for building, running and controlling AI agents across a company, and the vendors bill by credit, conversation, seat, monthly tier or computing time. ServiceNow AI Agents, SAP Joule and OpenAI Frontier print no price.**

**IN SHORT:** Compare platforms on what one finished job costs, and the entry price won't tell you that. Then check what sits outside it, like model usage, connectors and minimum commitments.

## Key facts

| Fact | Detail |
| --- | --- |
| Agentforce Flex Credits | $500 per 100,000 credits; a standard action is 20 credits, a voice action 30 ([Salesforce](https://www.salesforce.com/agentforce/pricing/)) |
| Agentforce conversations | $2 per conversation ([Salesforce](https://www.salesforce.com/agentforce/pricing/)) |
| Agentforce seats | User license $5 per user a month (needs Flex Credits); Coworker $50; add-ons $150 and $175; Max Edition from $550 per user a month with 2.75 million Flex Credits per org per year ([Salesforce](https://www.salesforce.com/agentforce/pricing/)) |
| Agentforce caveat | Figures are "provided for information purposes only and is subject to change"; contact sales ([Salesforce](https://www.salesforce.com/agentforce/pricing/)) |
| Copilot Studio | $200 a month for a pack of 25,000 Copilot Credits, or $0.01 a credit pay-as-you-go; up to 20% off on pre-purchase. A generated answer uses 2 credits and an agent action 5 ([Microsoft](https://www.microsoft.com/en-us/microsoft-365-copilot/pricing/copilot-studio), page copy dated September 24, 2026; [rates explained](https://lowob.com/research/ai-credits-explained/)) |
| Amazon Bedrock AgentCore Runtime | Arm CPU $0.1276 per vCPU-hour, memory $0.0169 per GB-hour; x86 CPU $0.1505, memory $0.0199 ([AWS](https://aws.amazon.com/bedrock/agentcore/pricing/)) |
| AgentCore Gateway and Memory | Gateway $0.005 per 1,000 API invocations (search API $0.025 per 1,000); short-term memory $0.10 per GB-month, long-term $0.75 per 1,000 records a month ([AWS](https://aws.amazon.com/bedrock/agentcore/pricing/)) |
| IBM watsonx Orchestrate | 30-day trial; Essentials from $578 a month; Standard from $6,930 a month; Premium on request ([IBM](https://www.ibm.com/products/watsonx-orchestrate/pricing)) |
| UiPath | Community free; Basic from $25 a month ("evolving"); Standard and Enterprise on request ([UiPath](https://www.uipath.com/pricing)) |
| Claude Enterprise | $20 per seat a month plus tax, billed annually, 20-seat minimum; usage billed at API rates ([Claude](https://claude.com/pricing)) |
| ServiceNow AI Agents | No price on the page; "embedded in the ServiceNow AI Platform" ([ServiceNow](https://www.servicenow.com/products/ai-agents.html)) |
| Gemini Enterprise | Team Standard $20 and Team Premium $100 per seat a month billed annually, up to 200 seats; Enterprise from $30 ([Google Cloud](https://cloud.google.com/gemini/pricing)) |

Disclosure: Anthropic makes Claude, and **lowob** uses and writes about several providers. Every platform here is shown the same way.

## What counts as an enterprise AI agent platform?

It's a product that lets your company build agents, run them on company data and control what they can do. Some are applications you configure (Agentforce, Copilot Studio, watsonx Orchestrate), while AgentCore is infrastructure your engineers build on. UiPath is an automation suite that added agents, and Claude Enterprise and Gemini Enterprise start from a seat for each person. They solve overlapping problems, which is why they bill so differently.

## How is each platform priced?

| Platform | Billing unit | Entry price | Minimum or catch |
| --- | --- | --- | --- |
| Salesforce Agentforce | Credit, conversation or seat | $500 per 100,000 Flex Credits; $2 per conversation; $5 per user a month (license) | User license needs Flex Credits; Salesforce says prices may change |
| Microsoft Copilot Studio | Credit pack | $200 a month per 25,000 credits ($0.008 each) | $0.01 a credit without a pack; page copy dated September 24 |
| Amazon Bedrock AgentCore | Compute and calls | $0.1276 per vCPU-hour (Arm) | Model tokens not part of these meters |
| IBM watsonx Orchestrate | Monthly tier | From $578 a month (Essentials) | Standard from $6,930; Premium on request |
| UiPath | Monthly tier | Basic from $25 a month | Described as "evolving"; higher tiers on request |
| Claude Enterprise | Seat plus usage | $20 per seat a month | 20-seat minimum; usage at API rates |
| Gemini Enterprise | Seat | $20 per seat a month, billed annually (Team Standard) | Up to 200 seats; Enterprise from $30 |
| ServiceNow, SAP Joule, OpenAI Frontier | Quote | No price published | Contact sales |

## What does 1,000 conversations a month cost on each meter?

It runs from a few dollars to $2,000, before model costs. The example job is one agent handling 1,000 support conversations a month and taking five actions in each. The volumes are only there as an example, and the arithmetic is **lowob**'s.

| Meter | Calculation | Result |
| --- | --- | --- |
| Agentforce per conversation | 1,000 x $2 | $2,000 |
| Agentforce Flex Credits | 1,000 conversations x 5 actions x 20 credits = 100,000 credits x $0.005 | $500 |
| Copilot Studio | 1,000 x 5 actions x 5 credits = 25,000 credits, exactly one pack | $200, or $250 pay-as-you-go. Generated answers add 2 credits each |
| AgentCore runtime (Arm) | 1 minute, 1 vCPU and 2 GB per conversation: 16.7 vCPU-hours x $0.1276 + 33.3 GB-hours x $0.0169 | About $2.70, plus model tokens. AWS doesn't bill the processor while it waits on the model, so this runs slightly high |
| IBM watsonx Orchestrate | Flat tier; Essentials covers up to 200,000 messages a month | $578 |
| UiPath, Claude Enterprise, Gemini Enterprise | Priced by tier or seat | No per-conversation price |

The two Salesforce rows meet at 20 actions, because at $0.10 an action a conversation with 20 of them costs the same $2 as the flat rate. Below that credits are cheaper, and above it the flat rate is. AgentCore looks almost free since it only prices the computing time, but your engineers still build the agent and the model bill comes on top. Test with your own traffic, because action counts vary a lot.

## Which platforms publish prices and which say "contact sales"?

Salesforce, Microsoft, AWS, IBM, UiPath, Anthropic and Google publish numbers. ServiceNow, SAP Joule and OpenAI Frontier don't. HubSpot publishes too, at $0.50 for each conversation its agent resolves, so the 1,000-conversation job above would cost $500 at most, and $300 if the agent resolved 60% of them. The [ten-platform comparison](https://lowob.com/research/enterprise-ai-agent-platforms-compared/) has the details, along with controls and exit terms.

Whichever you pick, get the price in writing. Salesforce says its prices are for information and may change, and UiPath describes its Basic plan as still evolving.

## What is not in the price?

- **Model tokens.** AgentCore's compute and gateway meters don't include the model. Claude Enterprise bills usage at API rates on top of the seat.
- **Seats on top of credits.** Agentforce's $5 user license needs Flex Credits to run.
- **Minimums.** Claude Enterprise has a 20-seat minimum, which is $400 a month before tax at list price.
- **Connectors and memory.** AgentCore charges separately for Gateway invocations and Memory storage.
- **Tax.** Claude's price excludes tax.

## Which platform fits which kind of company?

Use this as a rule for choosing from published prices and features. **lowob** hasn't run the platforms side by side.

- **Already standardized on one vendor's CRM or suite:** get your first quote for that vendor's agent platform (Salesforce, ServiceNow, Microsoft, Workday).
- **Engineering-heavy, building custom agents on AWS:** AgentCore bills compute, so you pay for what you run.
- **Automation-heavy operations:** UiPath and IBM watsonx Orchestrate start from fixed monthly tiers.
- **Mostly knowledge work, little integration:** a seat-based plan is the easiest to budget, but check what the seat includes. Claude Enterprise adds all usage on top at API rates, while Gemini Enterprise and Microsoft 365 Copilot are priced mainly by the seat.

## What should you ask a vendor before signing?

1. What counts as one billable action or conversation, and does an unresolved one count?
2. What does a typical conversation consume, in credits, with our data?
3. What happens when credits run out: a hard stop or overage?
4. Do unused credits roll over?
5. Which costs sit outside the quote: model usage, connectors, support?
6. What's the minimum term and seat count?
7. Can we see the price list in writing, dated?

## When is a framework or SDK enough?

If you have engineers and one or two agents, a framework is usually enough, and you avoid per-conversation fees. A platform is worth paying for when you need governance, audit trails, many teams and non-engineers building agents. See [agent SDKs compared](https://lowob.com/research/agent-sdks-compared/) and [build vs buy](https://lowob.com/research/build-vs-buy-ai-agents/). This is general information, not purchasing advice.

## What lowob would do

1. Pick one job, such as support conversations. Count a month of volume and the actions each one takes.
2. Ask the three or four vendors closest to your stack for a written quote on that job.
3. Run the question list above and record the answers.
4. Price the job on each platform's unit as in the table above.
5. Pilot one platform on one team before you sign anything multi-year.

## Common questions

### What is an enterprise AI agent platform?

It's software for building, running and controlling AI agents across a company, with admin controls, connections to your systems and a log of what agents did.

### What is the cheapest enterprise AI agent platform to start?

It depends on what you're counting, so go by how each one bills. Among flat monthly tiers, UiPath's Basic starts from $25 a month, and its Community plan is free. Agentforce has a $5 per user license, but it needs Flex Credits on top, and AgentCore has no monthly fee because you pay for computing time and model tokens. None of these are like for like, so compare them on your own job.

### How much does Agentforce cost per conversation?

It's $2 on the per-conversation plan. On Flex Credits it depends on the work, since a standard action costs $0.10, which makes five actions $0.50 and 20 actions the same $2. Salesforce says prices are for information and may change.

### Do I need a platform or can I build with an SDK?

If you have engineers and a small number of agents, an SDK is often enough. What a platform adds is governance and tooling for people who aren't engineers.

### What is a Flex Credit?

It's Salesforce's prepaid unit for agent actions: $500 buys 100,000, and a standard action uses 20.

## Next move

Count last month's support conversations and the average number of actions in each, and you can price the credit and per-conversation platforms on this page. For the seat, tier and runtime ones, also note how many people need access, how many messages you handle and how many minutes a conversation runs.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-enterprise-ai-agent-platforms-compared-2) Starts with a free one-hour consultation.

## Sources

- [Salesforce Agentforce pricing](https://www.salesforce.com/agentforce/pricing/)
- [Microsoft Copilot Studio pricing](https://www.microsoft.com/en-us/microsoft-365-copilot/pricing/copilot-studio)
- [Amazon Bedrock AgentCore pricing](https://aws.amazon.com/bedrock/agentcore/pricing/)
- [IBM watsonx Orchestrate pricing](https://www.ibm.com/products/watsonx-orchestrate/pricing)
- [UiPath pricing](https://www.uipath.com/pricing)
- [Claude pricing](https://claude.com/pricing)
- [ServiceNow AI Agents](https://www.servicenow.com/products/ai-agents.html)
- [Gemini Enterprise pricing](https://cloud.google.com/gemini/pricing)
- Related on **lowob**: [enterprise agent platforms](https://lowob.com/synapse/stack/enterprise-agent-platforms/), [AI agent pricing teardown](https://lowob.com/research/ai-agent-pricing-teardown-2026/), [how to choose an AI agent platform](https://lowob.com/research/how-to-choose-an-ai-agent-platform/), [build vs buy](https://lowob.com/research/build-vs-buy-ai-agents/), [agent SDKs compared](https://lowob.com/research/agent-sdks-compared/), [Agentforce](https://lowob.com/synapse/tools/salesforce-agentforce/), [AgentCore](https://lowob.com/synapse/tools/amazon-bedrock-agentcore/), [watsonx Orchestrate](https://lowob.com/synapse/tools/ibm-watsonx-orchestrate/)

Want a second opinion before you sign? [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Enterprise AI agent platforms compared for 2027. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/enterprise-ai-agent-platforms-compared-2027/](https://lowob.com/research/enterprise-ai-agent-platforms-compared-2027/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added what HubSpot's per-resolution price comes to on the same 1,000 conversations.
- December 23, 2026: Clarified which entry prices can be compared with each other and what you need to price each platform.
- December 20, 2026: First published.
