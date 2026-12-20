# Enterprise AI agent platforms compared for 2027

Source: https://lowob.com/research/enterprise-ai-agent-platforms-compared-2027/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: Salesforce, Microsoft, AWS, IBM, UiPath and Claude compared by how they bill: credits, conversations, seats or compute. Read from vendor pages, Dec 2026.

<section id="answer">

**An enterprise AI agent platform is software for building, running and governing AI agents at company scale, and the big vendors bill it five different ways: by credit, by conversation, by seat, by compute hour or by quote. Salesforce charges $2 per conversation or $500 per 100,000 Flex Credits, Amazon bills AgentCore by compute, IBM and UiPath have monthly tiers, and Google, ServiceNow, SAP and OpenAI print no price. Compare them on cost per finished job, not on the entry price.**

</section>

**IN SHORT:** The same agent can cost $2 a conversation on one platform and a few dollars of compute on another. The price meter matters more than the price. Most platforms also leave model usage, connectors and minimum commitments out of the headline number.

## Key facts

| Fact | Detail |
|---|---|
| Agentforce Flex Credits | $500 per 100,000 credits; a standard action is 20 credits, a voice action 30 ([Salesforce](https://www.salesforce.com/agentforce/pricing/)) |
| Agentforce conversations | $2 per conversation ([Salesforce](https://www.salesforce.com/agentforce/pricing/)) |
| Agentforce seats | User license $5 per user a month (needs Flex Credits); Coworker $50; add-ons $150 and $175; Max Edition from $550 per user a month with 2.75 million Flex Credits per org per year ([Salesforce](https://www.salesforce.com/agentforce/pricing/)) |
| Agentforce caveat | Figures are "provided for information purposes only and is subject to change"; contact sales ([Salesforce](https://www.salesforce.com/agentforce/pricing/)) |
| Copilot Studio | $200 a pack a month for 25,000 Copilot Credits; pay-as-you-go meter; up to 20% off on pre-purchase. The only copy **lowob** could read was dated September 24, 2026, so not confirmed as live ([Microsoft](https://www.microsoft.com/en-us/microsoft-365-copilot/pricing/copilot-studio)) |
| Amazon Bedrock AgentCore Runtime | Arm CPU $0.1276 per vCPU-hour, memory $0.0169 per GB-hour; x86 CPU $0.1505, memory $0.0199 ([AWS](https://aws.amazon.com/bedrock/agentcore/pricing/)) |
| AgentCore Gateway and Memory | Gateway $0.005 per 1,000 API invocations (search API $0.025 per 1,000); short-term memory $0.10 per GB-month, long-term $0.75 per 1,000 records a month ([AWS](https://aws.amazon.com/bedrock/agentcore/pricing/)) |
| IBM watsonx Orchestrate | 30-day trial; Essentials from $578 a month; Standard from $6,930 a month; Premium on request ([IBM](https://www.ibm.com/products/watsonx-orchestrate/pricing)) |
| UiPath | Community free; Basic from $25 a month ("evolving"); Standard and Enterprise on request ([UiPath](https://www.uipath.com/pricing)) |
| Claude Enterprise | $20 per seat a month plus tax, billed annually, 20-seat minimum; usage billed at API rates ([Claude](https://claude.com/pricing)) |
| ServiceNow AI Agents | No price on the page; "embedded in the ServiceNow AI Platform" ([ServiceNow](https://www.servicenow.com/products/ai-agents.html)) |
| Gemini Enterprise | No edition or seat price; contact Google Cloud sales; Plus edition free for 30 days ([Google Cloud](https://cloud.google.com/gemini-enterprise)) |

Disclosure: Anthropic makes Claude, and **lowob** uses and writes about several providers. Every platform here is shown the same way.

## What counts as an enterprise AI agent platform?

It's a product that lets a company build agents, run them against company data, and control what they can do. Some are applications you configure (Agentforce, Copilot Studio, watsonx Orchestrate). Some are infrastructure you build on (AgentCore). Some are automation suites that added agents (UiPath). Claude Enterprise is a seat-based assistant with usage on top. They solve overlapping problems, which is why the price meters differ so much.

## How is each platform priced?

| Platform | Billing unit | Entry price | Minimum or catch |
|---|---|---|---|
| Salesforce Agentforce | Credit, conversation or seat | $500 per 100,000 Flex Credits; $2 per conversation; $5 per user a month (license) | User license needs Flex Credits; page is "for information only" |
| Microsoft Copilot Studio | Credit pack | $200 a month per 25,000 credits | Per-credit rate not on the page; copy dated September 24 |
| Amazon Bedrock AgentCore | Compute and calls | $0.1276 per vCPU-hour (Arm) | Model tokens not part of these meters |
| IBM watsonx Orchestrate | Monthly tier | From $578 a month (Essentials) | Standard from $6,930; Premium on request |
| UiPath | Monthly tier | Basic from $25 a month | Described as "evolving"; higher tiers on request |
| Claude Enterprise | Seat plus usage | $20 per seat a month | 20-seat minimum; usage at API rates |
| ServiceNow, Gemini Enterprise, SAP Joule, OpenAI Frontier | Quote | No price published | Contact sales |

## What does 1,000 conversations a month cost on each meter?

This is an illustration with stated assumptions, and it's **lowob**'s own arithmetic, not a vendor quote. The job: one agent handles 1,000 support conversations a month.

| Meter | Calculation | Result |
|---|---|---|
| Agentforce per conversation | 1,000 x $2 | $2,000 |
| Agentforce Flex Credits | 1,000 conversations x A actions x 20 credits x $0.005 | $0.10 per action: $500 at 5 actions a conversation, $2,000 at 20 |
| Copilot Studio | One $200 pack holds 25,000 credits | Covers 25 credits per conversation. Credits per conversation depend on the actions taken, and the page gives no per-credit rate |
| AgentCore runtime | Assume 1 minute, 1 vCPU, 2 GB per conversation, billed on wall-clock time (Arm): 16.7 vCPU-hours x $0.1276 + 33.3 GB-hours x $0.0169 | About $2.70 of runtime. Add gateway calls (5,000 invocations is $0.025) and model tokens, which aren't in these meters |
| IBM, UiPath, Claude Enterprise | Monthly tiers or seats | Can't be converted to a per-conversation price from the pages |

The two Agentforce rows meet at 20 actions: at $0.10 per action, a conversation that takes 20 actions costs the same $2 as the flat rate. Fewer actions favors credits, more favors the flat rate. Credits per conversation vary by use, so test with your own traffic.

## Which platforms publish prices and which say "contact sales"?

Salesforce, Microsoft, AWS, IBM, UiPath and Anthropic publish numbers. ServiceNow, Google (Gemini Enterprise), SAP Joule and OpenAI Frontier don't. SAP's AI assistant page states no price, and OpenAI's Frontier page has only a "Contact sales" button. Workday agents and HubSpot Agent Hub weren't readable when **lowob** checked, so **lowob** leaves them out rather than guess.

Even the publishers hedge. Salesforce calls its page "for information purposes only", and UiPath calls Basic "evolving".

## What is not in the price?

- **Model tokens.** AgentCore's compute and gateway meters don't include the model. Claude Enterprise bills usage at API rates on top of the seat.
- **Seats on top of credits.** Agentforce's $5 user license needs Flex Credits to run.
- **Minimums.** Claude Enterprise has a 20-seat minimum, which is $400 a month before tax at list price.
- **Connectors and memory.** AgentCore charges separately for Gateway invocations and Memory storage.
- **Tax.** Claude's price excludes tax.

## Which platform fits which kind of company?

**lowob** hasn't tested these platforms against each other, so this is a fit rule, not a ranking.

- **Already standardized on one vendor's CRM or suite:** that vendor's agent platform (Salesforce, ServiceNow, Microsoft, Workday) is the first quote to get.
- **Engineering-heavy, building custom agents on AWS:** AgentCore bills compute, so you pay for what you run.
- **Automation-heavy operations:** UiPath and IBM watsonx Orchestrate start from fixed monthly tiers.
- **Mostly knowledge work, little integration:** a seat-based plan, such as Claude Enterprise, is simplest to forecast.

## What should you ask a vendor before signing?

1. What counts as one billable action or conversation, and does an unresolved one count?
2. What does a typical conversation consume, in credits, with our data?
3. What happens when credits run out: a hard stop or overage?
4. Do unused credits roll over?
5. Which costs sit outside the quote: model usage, connectors, support?
6. What's the minimum term and seat count?
7. Can we see the price list in writing, dated?

## When is a framework or SDK enough?

When you have engineers and one or two agents, a framework is usually enough, and it avoids per-conversation fees. A platform earns its price when you need governance, audit trails, many teams and non-engineers building agents. See [agent SDKs compared](https://lowob.com/research/agent-sdks-compared/) and [build vs buy](https://lowob.com/research/build-vs-buy-ai-agents/). This is general information, not purchasing advice.

## What we'd do

1. Pick one job, such as support conversations, and estimate monthly volume.
2. Ask the three or four vendors closest to your stack for a written quote on that job.
3. Run the question list above and record the answers.
4. Price the job on each meter as **lowob** did, with your own actions per conversation.
5. Pilot one platform on one team before you sign anything multi-year.

## Common questions

### What is an enterprise AI agent platform?

It's software for building, running and governing AI agents across a company. The big vendors differ mostly in how they bill.

### What is the cheapest enterprise AI agent platform to start?

On published list prices, UiPath's Basic starts from $25 a month and Community is free. Those aren't like for like with Agentforce or AgentCore, so compare on your job.

### How much does Agentforce cost per conversation?

Salesforce lists $2 per conversation, or $500 per 100,000 Flex Credits with 20 credits for a standard action. The page says figures are for information only.

### Do I need a platform or can I build with an SDK?

If you have engineers and a small number of agents, an SDK is often enough. Platforms add governance and non-engineer tooling.

### What is a Flex Credit?

It's Salesforce's prepaid unit for agent actions: $500 buys 100,000, and a standard action uses 20.

## Sources

- [Salesforce Agentforce pricing](https://www.salesforce.com/agentforce/pricing/)
- [Microsoft Copilot Studio pricing](https://www.microsoft.com/en-us/microsoft-365-copilot/pricing/copilot-studio)
- [Amazon Bedrock AgentCore pricing](https://aws.amazon.com/bedrock/agentcore/pricing/)
- [IBM watsonx Orchestrate pricing](https://www.ibm.com/products/watsonx-orchestrate/pricing)
- [UiPath pricing](https://www.uipath.com/pricing)
- [Claude pricing](https://claude.com/pricing)
- [ServiceNow AI Agents](https://www.servicenow.com/products/ai-agents.html)
- [Gemini Enterprise](https://cloud.google.com/gemini-enterprise)
- Related on **lowob**: [enterprise agent platforms](https://lowob.com/synapse/stack/enterprise-agent-platforms/), [AI agent pricing teardown](https://lowob.com/research/ai-agent-pricing-teardown-2026/), [how to choose an AI agent platform](https://lowob.com/research/how-to-choose-an-ai-agent-platform/), [build vs buy](https://lowob.com/research/build-vs-buy-ai-agents/), [agent SDKs compared](https://lowob.com/research/agent-sdks-compared/), [Agentforce](https://lowob.com/synapse/tools/salesforce-agentforce/), [AgentCore](https://lowob.com/synapse/tools/amazon-bedrock-agentcore/), [watsonx Orchestrate](https://lowob.com/synapse/tools/ibm-watsonx-orchestrate/)

Want a second opinion before you sign? [Book **lowob** SYNAPSE](/contact/?offer=synapse).

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [The Best Enterprise AI Agent Platforms for 2027](https://lowob.com/synapse/stack/enterprise-agent-platforms/)
- [How 20 AI Companies Price Their Agents Going Into 2027 (Teardown)](https://lowob.com/research/ai-agent-pricing-teardown-2026/)
- [How to Choose an AI Agent Platform: A Buyer's Checklist](https://lowob.com/research/how-to-choose-an-ai-agent-platform/)
- [Build vs Buy AI Agents: A Decision Guide for Mid-Size Firms](https://lowob.com/research/build-vs-buy-ai-agents/)
- [Agent SDKs for small teams: what to pick when one developer builds](https://lowob.com/research/agent-sdks-compared/)
- [Salesforce Agentforce Review (2027)](https://lowob.com/synapse/tools/salesforce-agentforce/)
- [Amazon Bedrock AgentCore Review (2027)](https://lowob.com/synapse/tools/amazon-bedrock-agentcore/)
- [IBM watsonx Orchestrate Review (2027)](https://lowob.com/synapse/tools/ibm-watsonx-orchestrate/)
