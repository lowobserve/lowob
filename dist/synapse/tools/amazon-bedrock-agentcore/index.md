# Amazon Bedrock AgentCore Review (2027)

Source: https://lowob.com/synapse/tools/amazon-bedrock-agentcore/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-13
Updated: 2026-12-23

> Summary: Amazon Bedrock AgentCore bills by usage in 2027: Runtime $0.1276 per vCPU-hour on arm, Gateway $0.005 per 1,000 calls, Memory $0.75 per 1,000 records.

Amazon Bedrock AgentCore is AWS's managed runtime for AI agents, and you pay purely for usage, from $0.1276 per vCPU-hour and $0.0169 per GB-hour on arm, checked December 23, 2026.

**Verdict:** Buy AgentCore if your engineers already run on AWS and want managed runtime, memory, a tool gateway and identity for agents built in any framework. Skip it if your business users need a no-code builder or your company isn't on AWS.

**lowob take:** AgentCore is plumbing, and it's good plumbing, with per-second billing, no seats and no minimum. The AgentCore line is only part of your bill, though, since model inference, CloudWatch observability and guardrails are all charged elsewhere. It isn't a **lowob** pick because the picks in this category are the platforms where a company's records already live, and AgentCore holds none.

## Key facts

| Category | Enterprise agent platforms |
| --- | --- |
| **lowob** verdict | Reviewed; not a 2027 pick, because it is infrastructure for engineers and holds none of a company's records |
| Best for | AWS teams running agents from any framework with identity, memory and observability. Engineering is required. |
| Not for | Business teams that want a no-code agent builder, and companies not on AWS. |
| Pricing | Usage only: Runtime from $0.1276 per vCPU-hour (arm), Gateway $0.005 per 1,000 calls, Memory $0.75 per 1,000 long-term records a month; no free tier listed for those three. Checked Dec 23, 2026. |
| What sets the bill | vCPU-hours and GB-hours of runtime, plus per-1,000 charges for gateway calls, memory records and evaluations. |
| Watch out for | Model inference, observability (CloudWatch) and guardrails are billed separately. The pricing page lists no free tier for Runtime, Gateway or Memory, and business users who want a no-code agent builder should look elsewhere. |
| Website | [aws.amazon.com/bedrock/agentcore](https://aws.amazon.com/bedrock/agentcore) |
| Last reviewed | Dec 14, 2026 |

## Amazon Bedrock AgentCore pricing in 2027

Prices below come from [Amazon Bedrock AgentCore's pricing page](https://aws.amazon.com/bedrock/agentcore/pricing/), checked December 23, 2026. Prices exclude tax unless noted.

| Plan | Price | Billing | What it includes |
| --- | --- | --- | --- |
| Runtime (arm) | $0.1276 per vCPU-hour plus $0.0169 per GB-hour | Usage, per second | Committed baseline $0.0997 per vCPU-hour and $0.0132 per GB-hour; x86 is $0.1505 and $0.0199 |
| Gateway | $0.005 per 1,000 API invocations | Usage | Search API $0.025 per 1,000; tool indexing $0.02 per 100 tools a month |
| Memory | $0.75 per 1,000 long-term records a month | Usage | Short-term ingestion $1.00 per GB; long-term retrieval $0.50 per 1,000 |
| Browser and Code Interpreter | $0.0895 per vCPU-hour plus $0.00945 per GB-hour | Usage, per second | Sandboxed browser and code execution |
| Identity | $0.010 per 1,000 token or key requests | Usage | No charge when used through Runtime or Gateway |
| Policy | $0.000025 per authorization request | Usage | Natural-language policy authoring $0.13 per 1,000 input tokens |
| Evaluations | $0.50 per 1,000 tasks | Usage | Plus reasoning model tokens at $0.20 in / $1.00 out per 1M |

**Worked cost:** Say an agent holds 1 vCPU and 2 GB for 60 active seconds a session and runs 100,000 sessions a month. That's 1,667 vCPU-hours ($212.67) and 3,333 GB-hours ($56.33), or about $269 a month for Runtime on arm, before model tokens. AWS's own Runtime example, a support agent at 1 million sessions a month, totals $6,703.

**Free option:** The pricing page doesn't list a free tier for Runtime, Gateway or Memory, but new AWS customers get up to $200 in Free Tier credits. Two smaller services do have a monthly free allowance. Web Search includes the first 5,000 queries, and Agent Registry includes the first 5,000 records, 1 million search calls and 2 million list and get calls.

**Costs to watch:** Model inference is billed separately under Bedrock, observability is charged at CloudWatch rates and guardrails are a separate charge too. If you run x86, runtime costs about 18% more than on arm.

**From the vendor's terms:** Runtime, Browser and Code Interpreter bill per second. Runtime's managed session storage wasn't charged during its public preview as of December 14, 2026, so expect a price later. You can also run Runtime on instances, and AWS's worked example for that adds a 12% management fee to the instance price, which the table above doesn't cover, so build your estimate from the rates for the pieces you'll actually use.

## What Amazon Bedrock AgentCore is

AgentCore is a set of managed AWS services for running agents you've built in any framework. Runtime hosts the agent and Gateway exposes tools to it, while Memory stores short-term and long-term context and Identity handles keys and tokens for non-AWS resources. Browser and Code Interpreter give the agent a sandbox, and Evaluations scores its tasks.

Each of those pieces runs on its own meter, mostly per second or per 1,000 units. On arm, Runtime costs $0.1276 per vCPU-hour plus $0.0169 per GB-hour, with a committed baseline of $0.0997 per vCPU-hour, and x86 costs more, at $0.1505 per vCPU-hour. Identity is free when you use it through Runtime or Gateway. The pricing page doesn't name a region, so the rates shown here are its general table.

In **lowob**'s stack map, it sits under [enterprise agent platforms](https://lowob.com/synapse/stack/enterprise-agent-platforms/), which is part of the record layer. Every major platform now pitches itself as the brain, and it usually makes sense to pick the one where most of your records already live.

## Where it sits in lowob's picks

Amazon Bedrock AgentCore isn't one of **lowob**'s 2027 picks for enterprise agent platforms, since it's infrastructure for engineers and holds none of a company's records. The picks there are [Claude Enterprise](https://lowob.com/synapse/tools/claude-enterprise/) (top pick for knowledge work), [Copilot Studio and Agent 365](https://lowob.com/synapse/tools/copilot-studio-and-agent-365/) (top pick on Microsoft 365) and [Gemini Enterprise](https://lowob.com/synapse/tools/gemini-enterprise/) (top pick on Google Workspace). You can see the full list in [**lowob** top picks for 2027: agents and AI providers](https://lowob.com/research/lowob-top-picks-2027-ai-agents/).

## Alternatives to Amazon Bedrock AgentCore

- [**Claude Enterprise**](https://lowob.com/synapse/tools/claude-enterprise/): top pick for enterprise agent platforms. It's for organizations that want one AI platform for knowledge work with central controls.
- [**Copilot Studio and Agent 365**](https://lowob.com/synapse/tools/copilot-studio-and-agent-365/): top pick for agent platform on Microsoft 365. It's the one to look at if your company's records live in Microsoft 365.
- [**Gemini Enterprise**](https://lowob.com/synapse/tools/gemini-enterprise/): top pick for agent platform on Google Workspace, for companies that run on Workspace.
- [**Salesforce Agentforce**](https://lowob.com/synapse/tools/salesforce-agentforce/): Reviewed; the agent layer for companies whose records live in Salesforce.
- [**ServiceNow AI Agents**](https://lowob.com/synapse/tools/servicenow-ai-agents/): Reviewed; the agent layer for companies that run on ServiceNow.
- [**IBM watsonx Orchestrate**](https://lowob.com/synapse/tools/ibm-watsonx-orchestrate/): Reviewed; IBM's enterprise agent platform.

See every option in [enterprise agent platforms](https://lowob.com/synapse/stack/enterprise-agent-platforms/).

## Where lowob RESEARCH covers Amazon Bedrock AgentCore

- [Enterprise AI Agent Platforms: Price, Controls, Lock-In](https://lowob.com/research/enterprise-ai-agent-platforms-compared/)
- [How to Choose an AI Agent Platform: A Buyer's Checklist](https://lowob.com/research/how-to-choose-an-ai-agent-platform/)
- [Build vs Buy AI Agents: A Decision Guide for Mid-Size Firms](https://lowob.com/research/build-vs-buy-ai-agents/)
- [How Much Does an AI Agent Cost? Build, Buy and Run Costs for 2027 Budgets](https://lowob.com/research/how-much-does-an-ai-agent-cost/)

## Common questions

**How much does Amazon Bedrock AgentCore cost?** You're billed by usage, with no seats. On arm, Runtime costs $0.1276 per vCPU-hour plus $0.0169 per GB-hour, while Gateway costs $0.005 per 1,000 API invocations and Memory costs $0.75 per 1,000 long-term records a month.

**What does a real AgentCore workload cost?** It's about $269 a month in Runtime for 100,000 sessions that each hold 1 vCPU and 2 GB for 60 active seconds, before model tokens. AWS's own example, with 1 million support sessions a month, totals $6,703.

**Does AgentCore include model costs?** No. You pay for model inference separately under Bedrock, for observability at CloudWatch rates, and for guardrails separately.

**Is there a free tier for AgentCore?** Only for small parts of it. Web Search includes 5,000 free queries a month and Agent Registry has its own free allowance, but the pricing page doesn't list one for Runtime, Gateway or Memory. New AWS customers get up to $200 in Free Tier credits, and there's no charge for Identity when you use it through Runtime or Gateway.

Know a tool **lowob** should review? [Suggest it for review](mailto:chris@lowob.com?subject=Tool%20review%3A%20Amazon%20Bedrock%20AgentCore). Reviews are editorial. Prices are checked on the vendor's own page and dated. [How **lowob** reviews tools](https://lowob.com/how-we-review/).

Want this tool connected to the rest of your stack? [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-amazon-bedrock-agentcore) It starts with a free one-hour consultation.

## Sources

- [Amazon Bedrock AgentCore's pricing page](https://aws.amazon.com/bedrock/agentcore/pricing/), checked December 23, 2026
- [Amazon Bedrock AgentCore official site](https://aws.amazon.com/bedrock/agentcore)
- [**lowob** SYNAPSE: enterprise agent platforms](https://lowob.com/synapse/stack/enterprise-agent-platforms/)

**lowob** SYNAPSE · free tool

### Build your 2027 stack.

Ten questions, a starting stack and a 30-day plan, with the tools **lowob** picks for each job. Free, and nothing you type leaves your browser unless you send it to **lowob**.

[Build my stack →](https://lowob.com/synapse/builder/?source=stack-box)
