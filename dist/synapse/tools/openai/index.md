# OpenAI Review (2027)

Source: https://lowob.com/synapse/tools/openai/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-08
Updated: 2026-12-24

> Summary: OpenAI API pricing runs from $0.10 to $8 per 1M input tokens and $0.50 to $40 per 1M output across four GPT-6 models. Worked cost, watch-outs and rivals.

OpenAI's API costs $0.10 to $8 per million input tokens and $0.50 to $40 per million output tokens across the four general GPT-6 models compared here (more for prompts over 272,000 input tokens), on prices checked December 14, 2026. A few trusted-access models, such as gpt-6.2-cyber, are priced higher.

**Verdict:** Build on it when your product needs the widest range of models, tools and integrations, but skip the API if finance needs a fixed monthly bill, since every request is metered. It's **lowob**'s top pick for models with the broadest ecosystem.

**lowob take:** The price ladder is steep, with the flagship gpt-6.3-astra costing 80 times what gpt-6-luna does on input and output alike. Your bill comes down to which rung carries most of the traffic, so route by task and keep the flagship for the hard cases. Cached input is billed at a tenth or less of list, and batch halves everything.

## Key facts

| Category | Models with the broadest ecosystem |
| --- | --- |
| **lowob** verdict | Top pick for models with the broadest ecosystem |
| Best for | Teams that want the broadest ecosystem of models, tools and integrations. |
| Not for | Buyers who need a flat per-seat bill, and teams that cannot re-test when model versions retire. |
| Pricing | $0.10 to $8 per 1M input tokens, $0.50 to $40 per 1M output tokens; no free API tier listed. Checked Dec 14, 2026. |
| The bill is set by | Tokens in and out, by model. Tool calls and containers are billed on top. |
| Watch out for | Model names and retirements change often. Pin versions and test before switching. |
| Website | [openai.com](https://openai.com) |
| Last reviewed | Dec 14, 2026 |

## OpenAI pricing in 2027

Prices come from [OpenAI's API pricing page](https://developers.openai.com/api/docs/pricing), checked December 14, 2026, and exclude tax. ChatGPT seat plans are priced separately.

| Plan | Price | Unit that sets the bill | What it includes |
| --- | --- | --- | --- |
| gpt-6.3-astra | $8 in / $40 out | per 1M tokens | Flagship. Cached input $0.40; batch $4 / $20; Fast mode $16 / $80 |
| gpt-6.2-sol | $2 in / $10 out | per 1M tokens | Cached input $0.10; batch $1 / $5; Fast mode $4 / $20 |
| gpt-6.1-terra | $1 in / $5 out | per 1M tokens | Cached input $0.05; batch $0.50 / $2.50; Fast mode $2 / $10 |
| gpt-6-luna | $0.10 in / $0.50 out | per 1M tokens | Cached input $0.01; batch $0.05 / $0.25; Fast mode $0.20 / $1 |
| Web search tool | $10 | per 1,000 calls | Plus search content tokens at the model's rate |
| File search tool | $2.50 | per 1,000 calls | Storage $0.10 per GB a day after 1 GB free |

**Worked cost:** Say an agent runs 10,000 tasks a month at 20,000 input and 2,000 output tokens each, which adds up to 200M input and 20M output tokens. On gpt-6.2-sol that's 200 × $2 + 20 × $10 = $600 a month, while the same work is $2,400 on gpt-6.3-astra and $30 on gpt-6-luna.

**What routing saves:** Take the same 10,000 tasks and send 1,000 hard ones to gpt-6.3-astra and the other 9,000 to gpt-6-luna. That's $240 plus $27, so $267 a month, which is less than half of the $600 for running everything on gpt-6.2-sol. It only works if Luna passes your own tests on those 9,000. If it doesn't, and nobody is waiting on the answers, running Sol as a batch gets you to $300.

**Costs to watch:** Fast mode doubles the list price, and containers cost $0.03 to $1.92 per 20-minute session depending on memory size, with a 5-minute minimum on eligible sessions. Cached input is cheap to read but costs more than normal input to write, at $2.50 per 1M tokens on gpt-6.2-sol and $10 on gpt-6.3-astra for a 30-minute cache, so it pays off on prompts you reuse.

## Watch-outs from OpenAI's own terms

- Fast mode, the name for priority processing since July 30, 2026, is twice list price: gpt-6.3-astra becomes $16 in and $80 out.
- Ultrafast is on promotional pricing for gpt-6.2-sol and gpt-6.2-astra until February 28, 2027. It's three times Standard now and goes to six times after that.
- You can't use Flex processing on gpt-6.3-astra or gpt-6.2-sol, so if you want half-price tokens on the two top models, you have to go through the Batch API.
- Prompts over 272,000 input tokens cost more for the whole request. On gpt-6.3-astra it goes from $8 in and $40 out to $16 and $60.
- Model names and retirements change often, so pin your versions and re-run your tests before switching.

## What OpenAI is

OpenAI makes the GPT models and ChatGPT, with an API covering text, images, audio, realtime voice and agent tooling.

You'll find it under [model providers](https://lowob.com/synapse/stack/model-providers/) in **lowob**'s stack map, in the plumbing layer with the other labs. The advice there is to keep models swappable behind a gateway, so that switching means re-running your tests while your context stays put.

## Where it sits in lowob's picks

It's the top pick for models with the broadest ecosystem in [**lowob** top picks for 2027: agents and AI providers](https://lowob.com/research/lowob-top-picks-2027-ai-agents/).

## Alternatives to OpenAI

- [**Anthropic**](https://lowob.com/synapse/tools/anthropic/): top pick for models for long documents, reasoning and agentic work. It's the one to look at if your work involves long documents, careful reasoning, coding and agentic tasks.
- [**Qwen**](https://lowob.com/synapse/tools/qwen/): open-source pick for open-weights models, for teams that need open weights for private deployment or fine-tuning.
- [**Mistral AI**](https://lowob.com/synapse/tools/mistral/): Best for European hosting and a mix of open and commercial models.

Google Gemini API, Meta Muse (formerly Llama), SpaceXSI (SpaceX Super Intelligence, formerly xAI) and DeepSeek are in the category too, though **lowob** hasn't reviewed them yet.

See every option in [model providers](https://lowob.com/synapse/stack/model-providers/).

## Where lowob RESEARCH covers OpenAI

- [OpenAI Evals Alternatives: 5 Eval Platforms to Move To](https://lowob.com/research/openai-evals-alternatives/)
- [Content in 2027: Licensing, Libraries and Who Pays Publishers](https://lowob.com/research/content-licensing-2027/)
- [What Is Function Calling? Code for OpenAI, Claude and Gemini, and How It Differs From MCP](https://lowob.com/research/what-is-function-calling/)
- [LangGraph vs CrewAI vs OpenAI Agents SDK vs Claude Agent SDK](https://lowob.com/research/agent-sdks-compared/)
- [AI Startup Valuations Going Into 2027: The Top 30, Revenue Multiples and What the Numbers Mean](https://lowob.com/research/ai-startup-valuations-2026/)

## Common questions

**How does OpenAI charge for the API?** You pay per token, and the rate depends on the model. On prices checked December 14, 2026, input runs from $0.10 per 1M tokens on gpt-6-luna to $8 on gpt-6.3-astra, and output from $0.50 to $40. Tools such as web search are billed per call on top.

**What is the cheapest OpenAI model?** gpt-6-luna, at $0.10 per 1M input tokens and $0.50 per 1M output tokens. If you can run it as a batch, that halves to $0.05 and $0.25.

**What breaks most often when building on OpenAI?** Model versions. Names and retirements change often, so pin a version in production and re-test before you move.

**OpenAI or Anthropic?** Both are **lowob** top picks, and it depends on the work. OpenAI is the pick for range of models, tools and integrations, and Anthropic is the pick for long documents, careful reasoning, coding and agentic work. If you keep models swappable behind a gateway, you don't have to choose once and for all.

This tool also has a card in the [groundcontrol directory](https://lowob.com/research/ground-control/directory/#pick-openai-synapse). Reviews are editorial. Prices are checked on the vendor's own page and dated. [How **lowob** reviews tools](https://lowob.com/how-we-review/). Know a tool **lowob** should review? [Suggest it for review](mailto:chris@lowob.com?subject=Tool%20review%3A%20OpenAI).

Connecting OpenAI to the rest of the stack is **lowob** SYNAPSE work. The SYNAPSE audit starts at $1,000, set by scope on a free one-hour consultation. [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-openai)

## Sources

- [OpenAI's API pricing page](https://developers.openai.com/api/docs/pricing), checked December 14, 2026
- [OpenAI official site](https://openai.com)
- [**lowob** top picks for 2027: agents and AI providers](https://lowob.com/research/lowob-top-picks-2027-ai-agents/)

**lowob** SYNAPSE · free tool

### Build your 2027 stack.

Ten questions, a starting stack and a 30-day plan, with the tools **lowob** picks for each job. Free, and nothing you type leaves your browser unless you send it to **lowob**.

[Build my stack →](https://lowob.com/synapse/builder/?source=stack-box)
