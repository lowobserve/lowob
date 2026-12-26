# Qwen Review (2027)

Source: https://lowob.com/synapse/tools/qwen/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-08
Updated: 2026-12-24

> Summary: Qwen API pricing: qwen4-max costs $1.50 in and $4.50 out per 1M tokens; qwen3.7-plus starts at $0.40 and $1.60. Open weights are free. Tiers, limits, rivals.

Qwen is Alibaba's model family, with open weights you can download for free and a hosted flagship, qwen4-max, that costs $1.50 per million input tokens and $4.50 per million output tokens in the Singapore region, on prices checked December 23, 2026.

**Verdict:** Use it when the job needs open weights for private deployment or fine-tuning, or when you want a hosted flagship priced below the big US ones. If your data-residency rules exclude China-linked providers, skip the hosted API. It's **lowob**'s open-source pick for open-weights models.

**lowob take:** The name covers two different purchases. There are the open weights, which are free to download under their licenses and cost whatever your hardware costs, and there's the hosted API on Alibaba Cloud, which is cheap and tiered. The flagship, qwen4-max, only comes the second way. On the Plus models, a request that crosses 256K input tokens is billed entirely at the higher rate.

## Key facts

| Category | Open-weights models |
| --- | --- |
| **lowob** verdict | Open-source pick for open-weights models |
| Best for | Teams that need open weights for private deployment or fine-tuning. |
| Not for | Teams barred from China-linked hosted providers, and teams without engineers that still want to self-host. |
| Pricing | Hosted API from $0.40 in and $1.60 out per 1M tokens (qwen3.7-plus) to $2.50 and $7.50 (qwen3.7-max); 1M free tokens on some models; open weights free. Checked Dec 23, 2026. |
| The bill is set by | Tokens in and out, by model and by input length per request. Self-hosting is set by hardware. |
| Ownership | Alibaba. The hosted API is sold through Alibaba Cloud Model Studio. |
| Watch out for | Self-hosting means owning hosting, updates and security. |
| Website | [qwen.ai](https://qwen.ai) |
| Last reviewed | Dec 14, 2026 |

## Qwen pricing in 2027

Prices come from [Alibaba Cloud Model Studio's model pricing page](https://www.alibabacloud.com/help/en/model-studio/model-pricing), checked December 23, 2026, and exclude tax. Figures are for the International (Singapore) region and are list prices before promotions.

| Plan | Price | Unit that sets the bill | What it includes |
| --- | --- | --- | --- |
| qwen4-max | $1.50 in / $4.50 out | per 1M tokens | Current flagship, hosted only; 1M free tokens |
| qwen3.8-max | $2 in / $6 out | per 1M tokens | 1M free tokens |
| qwen3.7-max | $2.50 in / $7.50 out | per 1M tokens | No free quota |
| qwen3.7-plus | $0.40 in / $1.60 out | per 1M tokens, requests up to 256K input | $1.20 in / $4.80 out for requests of 256K to 1M input; no free quota; a limited-time 20% discount is shown |
| Open weights | $0 | own hardware | Free to download under each model's license |

**Free option:** 1 million free tokens each on qwen4-max and qwen3.8-max in the International region, and on qwen4-max they last 90 days. There's no free quota on qwen3.7-plus or qwen3.7-max. Open weights are free to download.

**Worked cost:** An agent that runs 10,000 tasks a month at 20,000 input and 2,000 output tokens each uses 200M input and 20M output tokens. On qwen4-max that is 200 × $1.50 + 20 × $4.50 = $390 a month; on qwen3.7-plus, 200 × $0.40 + 20 × $1.60 = $112.

**Is it the cheapest option?** Not always. That same workload costs $390 on qwen4-max against $600 on Claude Sonnet 5.6 and $1,200 on Opus 5.6, so Qwen's flagship is cheaper than either. At the small end it turns round, because Claude Haiku 5.5 does the same volume for $30 against $112 on qwen3.7-plus, at [Anthropic's list prices](https://platform.claude.com/docs/en/about-claude/pricing) on December 23, 2026. Long prompts are the exception, since Haiku goes up to $0.50 in and $2.50 out once a prompt passes 100,000 tokens, and qwen3.7-plus stays at $0.40 and $1.60 up to 256K. If a small hosted model is good enough for the job and your prompts are short, price Haiku first, and choose Qwen when you need the weights on your own hardware.

**Costs to watch:** Batch calls are 50% of real-time prices on models that support them, and cannot be combined with cache discounts. The Singapore price list doesn't mark qwen4-max, qwen3.8-max or qwen3.7-plus for batch, so don't budget on half price for those.

## Watch-outs from Qwen's own terms

- Plus-model pricing is tiered by input length: past 256K input tokens the whole request moves to the higher rate.
- Explicit cache creation is billed at 125% of the input price; cache hits at 10%.
- Batch and context-cache discounts cannot apply to the same request.
- The free quota covers only some models, and dated snapshots such as qwen3.8-max-0902 carry none.
- Alibaba notes these are original prices and that bills can differ under promotions.

## What Qwen is

Qwen is Alibaba's family of models, best known for its open weights. Those come in many sizes, including small models that run privately on a team's own hardware.

**Which ones you can run yourself:** Not the flagship. [Qwen4-Max](https://lowob.com/research/qwen4-max/) is sold as a hosted service and its weights aren't out. The newest open model is Qwen4-35B-A3B, released December 4, 2026 under Apache 2.0, and **lowob** estimates it needs roughly 18 GB of memory in compressed 4-bit form, so it's the one to try first on your own hardware. The largest is Qwen3.8-2.4T-A95B, which is very large to self-host and has its own license, with a separate one needed if you sell model access or an AI work assistant and make more than $50 million in any 12 months. You can see both next to the other makers' models in [open-weight leaders compared](https://lowob.com/research/open-weight-leaders-compared/).

In **lowob**'s stack map it sits under [model providers](https://lowob.com/synapse/stack/model-providers/), part of the plumbing layer, alongside the other labs. Whichever you use, put it behind a gateway so you can swap it, and switching should then mean re-running your tests while your context stays where it is.

## Where it sits in lowob's picks

It's the open-source pick for open-weights models in [**lowob** top picks for 2027: agents and AI providers](https://lowob.com/research/lowob-top-picks-2027-ai-agents/).

## Alternatives to Qwen

- [**Anthropic**](https://lowob.com/synapse/tools/anthropic/): top pick for models for long documents, careful reasoning, coding and agentic work.
- [**OpenAI**](https://lowob.com/synapse/tools/openai/): top pick for models with the broadest ecosystem. Go here if you want the widest set of models, tools and integrations.
- [**Mistral AI**](https://lowob.com/synapse/tools/mistral/): Best for European hosting and a mix of open and commercial models. EU-friendly.

Also in the category, without a **lowob** review yet: Google Gemini API, Meta Muse (formerly Llama), SpaceXSI (SpaceX Super Intelligence, formerly xAI) and DeepSeek.

See every option in [model providers](https://lowob.com/synapse/stack/model-providers/).

## Where lowob RESEARCH covers Qwen

- [The Top 100 AI Companies to Watch in 2027, With Short Reviews](https://lowob.com/research/top-100-ai-companies-2027/)

## Common questions

**What does the Qwen API cost?** qwen4-max is $1.50 per 1M input tokens and $4.50 per 1M output tokens in the Singapore region. qwen3.7-plus is $0.40 and $1.60 for requests up to 256K input tokens. Prices were checked December 23, 2026.

**Is Qwen free?** The open weights are free to download under their licenses. The hosted API is paid per token, with 1 million free tokens on some models.

**Why choose Qwen over a closed hosted model?** The reason to choose it is open weights. Qwen comes in many sizes, including small models that run privately on a team's own hardware, which suits private deployment and fine-tuning. That doesn't apply to qwen4-max, which is hosted only.

**What does a team take on by running Qwen itself?** Your team takes on the hosting, updates and security, and all three move over from the vendor.

This tool also has a card in the [groundcontrol directory](https://lowob.com/research/ground-control/directory/#pick-qwen-synapse). Reviews are editorial. Prices are checked on the vendor's own page and dated. [How **lowob** reviews tools](https://lowob.com/how-we-review/). Know a tool **lowob** should review? [Suggest it for review](mailto:chris@lowob.com?subject=Tool%20review%3A%20Qwen).

Connecting Qwen to the rest of the stack is **lowob** SYNAPSE work. The SYNAPSE audit starts from $1,000, set by scope on a free one-hour consultation. [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-qwen)

## Sources

- [Alibaba Cloud Model Studio's model pricing page](https://www.alibabacloud.com/help/en/model-studio/model-pricing), checked December 23, 2026
- [Qwen official site](https://qwen.ai)
- [**lowob** top picks for 2027: agents and AI providers](https://lowob.com/research/lowob-top-picks-2027-ai-agents/)

**lowob** SYNAPSE · free tool

### Build your 2027 stack.

Ten questions, a starting stack and a 30-day plan, with the tools **lowob** picks for each job. Free, and nothing you type leaves your browser unless you send it to **lowob**.

[Build my stack →](https://lowob.com/synapse/builder/?source=stack-box)
