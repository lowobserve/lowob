# Langfuse Review (2027)

Source: https://lowob.com/synapse/tools/langfuse/
Publisher: lowob (https://lowob.com)
Published: 2026-12-08 · Updated: 2026-12-14

> Summary: Is Langfuse right for your team in 2027? Who it suits, what drives the bill, how it compares with LangSmith and Braintrust, and who owns it now.

**Verdict:** Buy Langfuse if you want tracing and evals with no per-seat charge and a self-hosted option. Skip it if everything you run is LangChain and you want one vendor. It is **lowob**'s top pick and best value for observability and evals.

****lowob** take:** No seat charge is why it wins on value: Core lets the whole team in for $29. The meter is units, which include scores, so scoring every trace is how a $29 plan becomes a $500 one. Sample evaluations. Langfuse has joined ClickHouse and remains open source, so the self-hosted exit is still there.

## Key facts

|                    |                                                                                                               |
|--------------------|---------------------------------------------------------------------------------------------------------------|
| Category           | Tracing, prompts and evals                                                                                    |
| **lowob** verdict  | Top pick and best value for observability and evals                                                           |
| Best for           | Teams that want tracing and evals they can self-host.                                                         |
| Pricing            | Hobby free with 50,000 units a month; Core $29, Pro $199, Enterprise $2,499 a month. Checked Dec 14, 2026. |
| What sets the bill | Units, at $8 per 100,000 past the allowance                                                                  |
| Watch out for      | Score every trace and costs rise. Sample where you can.                                                       |
| Owner              | ClickHouse                                                                                                    |
| Notes              | Changed hands, Free plan, Open source                                                                         |
| Website            | [langfuse.com](https://langfuse.com)                                                                          |
| Last reviewed      | Dec 14, 2026                                                                                                  |

## Langfuse pricing in 2027

Prices come from [Langfuse's pricing page](https://langfuse.com/pricing), checked December 14, 2026. Prices exclude tax unless noted. For units, volume tiers and worked bills, see [Langfuse pricing explained](https://lowob.com/research/langfuse-pricing/).

| Plan         | Price             | Billing           | What it includes                                                  |
|--------------|-------------------|-------------------|-------------------------------------------------------------------|
| Hobby        | $0 per month     | None              | 50,000 units a month, 2 users, 30 days of data                    |
| Core         | $29 per month    | Monthly           | 100,000 units, unlimited users, 90 days of data                   |
| Pro          | $199 per month   | Monthly           | 100,000 units, unlimited users, 3 years of data, high rate limits |
| Teams add-on | $300 per month   | Monthly           | Enterprise SSO, SSO enforcement, fine-grained RBAC                |
| Enterprise   | $2,499 per month | Yearly commitment | Audit logs, SCIM, uptime and support SLAs                         |

Hobby $0 per month, None 50,000 units a month, 2 users, 30 days of data Core $29 per month, Monthly 100,000 units, unlimited users, 90 days of data Pro $199 per month, Monthly 100,000 units, unlimited users, 3 years of data, high rate limits Teams add-on $300 per month, Monthly Enterprise SSO, SSO enforcement, fine-grained RBAC Enterprise $2,499 per month, Yearly commitment Audit logs, SCIM, uptime and support SLAs

**Free option:** Hobby: 50,000 units a month, 2 users, 30 days of data, no card.

**What sets the bill:** Units. Every paid plan includes 100,000 a month and charges $8 per additional 100,000, falling with volume.

**Worked cost:** A team logging 2 million units a month on Core pays $29 + 19 × $8 = $181, for any number of users. On Pro the same usage is $351, and adding SSO through the Teams add-on makes it $651.

**Minimum:** Enterprise is a yearly commitment.

**Who it fits:** Teams that want open-source LLM tracing and evals with cheap cloud plans. Teams that need SSO pay $300 more or go Enterprise.

Before scoring every trace, model units at production volume in Langfuse's calculator and set a sampling rate. [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=synapse-pricing)

## Watch-outs in Langfuse's terms

- Overage is $8 per 100,000 units "lower with volume"; the breakpoints are shown only in the calculator.
- SSO and role-based access cost $300 a month through the Teams add-on, or come with Enterprise.
- Hobby keeps data for 30 days and allows 2 users.
- Enterprise at $2,499 a month is billed on a yearly commitment.

**Ownership:** Langfuse's pricing page carries a banner that it has joined ClickHouse. It remains open source and self-hostable; ask how cloud pricing is protected at renewal.

## What Langfuse is

Langfuse is an open-source platform for tracing AI applications, managing prompts and running evaluations. It's now owned by ClickHouse and still open source.

In **lowob**'s stack map it sits under [observability and evals](https://lowob.com/synapse/stack/observability-and-evals/), part of the governance layer. Traces and scored tasks. Buy the tool, build the task set: that's the part that travels with you.

## Where it sits in **lowob**'s picks

It's the top pick and best value for observability and evals in [**lowob** top picks for 2027: run and govern](https://lowob.com/research/lowob-top-picks-2027-ai-governance/), matching the deeper [LLM observability comparison](https://lowob.com/research/top-5-llm-observability-and-evaluation-platforms/), which ranks it first. Core at $29 a month lets everyone in, and a score costs about $0.08 per 1,000. [Braintrust](https://lowob.com/synapse/tools/braintrust/) is the pick for eval-heavy teams.

## Alternatives to Langfuse

- [**Braintrust**](https://lowob.com/synapse/tools/braintrust/): pick for eval-heavy teams. Teams that judge model and prompt changes against scored test sets every day.
- [**LangSmith**](https://lowob.com/synapse/tools/langsmith/): Best for tracing and evaluating LangChain and LangGraph apps. Works with other frameworks too.
- [**Arize AX**](https://lowob.com/synapse/tools/arize-ax/): Best for enterprise LLM and ML observability. Now part of Dynatrace.
- [**Helicone**](https://lowob.com/synapse/tools/helicone/): Best for simple request logging. Mintlify bought it on March 3, 2026 and put it in maintenance mode, and it was sold on to Experiential Labs on December 6, 2026 (reported), so avoid it for new builds.

Also in this category, without a **lowob** review yet: Arize Phoenix, W&B Weave. Each is listed in [observability and evals](https://lowob.com/synapse/stack/observability-and-evals/).

Side by side: [Langfuse vs Braintrust vs Arize AX](https://lowob.com/synapse/compare/langfuse-vs-braintrust-vs-arize-ax/).

## Where **lowob** RESEARCH covers Langfuse

- [Langfuse vs LangSmith for 2027: Pricing, Self-Hosting, Evals and a Verdict](https://lowob.com/research/langfuse-vs-langsmith/)
- [LLM Observability Pricing Compared for 2027 (Checked November 2026): Langfuse, LangSmith, Arize, Braintrust, Datadog](https://lowob.com/research/llm-observability-pricing-compared/)
- [LLM Observability Tools: 5 Platforms Compared on Tracing, Evals, OpenTelemetry and Price](https://lowob.com/research/top-5-llm-observability-and-evaluation-platforms/)
- [OpenAI Evals Alternatives: 5 Eval Platforms to Move To](https://lowob.com/research/openai-evals-alternatives/)
- [Watching the Agents in 2027: Observability, Evals and the Consolidation Wave](https://lowob.com/research/agent-observability-2027/)
- [OpenTelemetry GenAI semantic conventions explained](https://lowob.com/research/opentelemetry-genai-semantic-conventions-explained/)

## Common questions

**What does Langfuse cost?** Core is $29 a month and Pro $199, each with 100,000 units and unlimited users, then $8 per additional 100,000 units. Hobby is free with 50,000 units, and Enterprise is $2,499 a month. Checked December 14, 2026.

**Does Langfuse charge per user?** No. Core, Pro and Enterprise have unlimited users. The free Hobby plan allows 2.

**Is Langfuse still open source after the ClickHouse deal?** Yes. It has joined ClickHouse and remains open source.

**How do you keep Langfuse costs under control?** Sample. Scores count toward units, so scoring every trace pushes the bill up at $8 per 100,000 units.

This tool also has a card in the [groundcontrol directory](https://lowob.com/research/ground-control/directory/#pick-langfuse-synapse), alongside every vendor, event and funding listing **lowob** tracks. Know a tool **lowob** should review? [Suggest it for review](mailto:chris@lowob.com?subject=Tool%20review%3A%20Langfuse).

Reviews are editorial. Prices are checked on the vendor's own page and dated. [How **lowob** reviews tools](https://lowob.com/how-we-review/).

Want Langfuse wired into the rest of the stack? **lowob** SYNAPSE audit starting from $1,000, set by scope on a free one-hour consultation. [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-langfuse)

## Sources

- [Langfuse: pricing](https://langfuse.com/pricing), checked December 14, 2026
- [Langfuse official site](https://langfuse.com)
- [**lowob** top picks for 2027: run and govern](https://lowob.com/research/lowob-top-picks-2027-ai-governance/)
