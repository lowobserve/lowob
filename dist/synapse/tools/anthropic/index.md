# Anthropic Review (2027)

Source: https://lowob.com/synapse/tools/anthropic/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-08
Updated: 2026-12-23

> Summary: Anthropic API prices for 2027 per 1M tokens in and out: Claude Haiku 5.5 $0.10 and $0.50, Sonnet 5.6 $2 and $10, Opus 5.6 $4 and $20, Fable 5.2 $8 and $40.

Anthropic sells its Claude models by the token, from $0.10 in and $0.50 out per 1 million tokens on Claude Haiku 5.5 to $8 in and $40 out on Claude Fable 5.2, checked December 23, 2026.

**Verdict:** Build on Anthropic's API if your work is long documents, coding or multi-step agent tasks. If your team only needs chat seats, skip the API, since the Claude plans cover that for $20 to $25 a seat.

**lowob take:** Anthropic is **lowob**'s top pick for models that read long documents and run agentic work, and current models except Haiku 5.5 get the full 1M-token window at standard rates. Output tokens cost five times as much as input, but agents reread so much context that input can still be the bigger part of the bill, and in the worked cost below it's $400 of $600. Models are also retired on a schedule, so put them behind a gateway and pin the versions.

## Key facts

| Category | Models for long documents, reasoning and agentic work |
| --- | --- |
| **lowob** verdict | Top pick for models for long documents, reasoning and agentic work |
| Best for | Work that involves long documents, careful reasoning, coding and agentic tasks. |
| Not for | Teams that only need chat seats, or that must run open weights on their own hardware. |
| Pricing | Per 1M tokens: Haiku 5.5 $0.10 in / $0.50 out; Sonnet 5.6 $2 / $10; Opus 5.6 $4 / $20; Fable 5.2 $8 / $40. Sonnet 5.5 and Opus 5.5 cost the same as the 5.6 versions, which were released December 21. No seats. Checked Dec 23, 2026. |
| What sets the bill | Tokens: input, output, cache writes and cache reads, priced per 1 million. |
| Watch out for | Model versions are [retired on a schedule](https://lowob.com/research/ai-model-retirement-calendar/). Pin versions and keep a test set. |
| Website | [www.anthropic.com](https://www.anthropic.com) |
| Last reviewed | Dec 14, 2026 |

## Anthropic pricing in 2027

Prices below come from [Anthropic's pricing page](https://platform.claude.com/docs/en/about-claude/pricing), checked December 23, 2026. Prices exclude tax unless noted.

| Plan | Price | Billing | What it includes |
| --- | --- | --- | --- |
| Claude Fable 5.2 | $8 in / $40 out per 1M tokens | Usage | Cache read $0.20; 5-minute cache write $10; batch $4 / $20 |
| Claude Opus 5.6 (Opus 5.5 is the same price) | $4 in / $20 out per 1M tokens | Usage | Cache read $0.20; 5-minute cache write $5; batch $2 / $10 |
| Claude Sonnet 5.6 (Sonnet 5.5 is the same price) | $2 in / $10 out per 1M tokens | Usage | Cache read $0.10; 5-minute cache write $2.50; batch $1 / $5 |
| Claude Haiku 5.5 | $0.10 in / $0.50 out per 1M tokens | Usage | Prompts up to 100,000 tokens; $0.50 / $2.50 above that |

**Worked cost:** 10,000 agent tasks a month at 20,000 input and 2,000 output tokens each is 200M input and 20M output tokens. On Sonnet 5.6 that is $400 + $200 = $600 a month, on Opus 5.6 it is $1,200, and on Haiku 5.5 it is $20 + $10 = $30. The Batch API halves all three.

**Costs to watch:** A cache write costs 1.25x the input price for 5 minutes or 2x for 1 hour. Haiku 5.5 costs 5x as much once a prompt goes over 100,000 tokens. Web search is $10 per 1,000 searches plus tokens, and keeping inference in the US adds a 1.1x multiplier. Fast mode doubles the price, to $8 in and $40 out on Opus 5.6 and $16 and $80 on Fable 5.2.

**From the vendor's terms:** Batch requests get 50% off and cannot use fast mode. Code execution is free alongside the current web search or web fetch tools; otherwise it bills $0.05 per container-hour after 1,550 free hours a month. Failed web searches are not billed.

## What Anthropic is

Anthropic builds the Claude family of models, offered through its API, the Claude apps and major clouds including AWS, Google Cloud and Microsoft.

In **lowob**'s stack map it sits under [model providers](https://lowob.com/synapse/stack/model-providers/), part of the plumbing layer. Keep your models behind a gateway so you can swap them, and then switching only means re-running your tests.

## Where it sits in lowob's picks

It's the top pick for models for long documents, reasoning and agentic work in [**lowob** top picks for 2027: agents and AI providers](https://lowob.com/research/lowob-top-picks-2027-ai-agents/).

## Alternatives to Anthropic

- [**OpenAI**](https://lowob.com/synapse/tools/openai/): top pick for models with the broadest ecosystem, for teams that want the widest range of models, tools and integrations.
- [**Qwen**](https://lowob.com/synapse/tools/qwen/): open-source pick for open-weights models. Teams that need open weights for private deployment or fine-tuning.
- [**Mistral AI**](https://lowob.com/synapse/tools/mistral/): Best for European hosting and a mix of open and commercial models.

See every option in [model providers](https://lowob.com/synapse/stack/model-providers/).

## Where lowob RESEARCH covers Anthropic

- [Anthropic IPO: What Is Known About the Listing, Lock-Ups, Governance and What It Means for Buyers](https://lowob.com/research/anthropic-ipo-what-we-know/)
- [AI Inference Cost: Price per 1M Tokens for 2027 Planning (Checked November 2026) and What a Task Really Costs](https://lowob.com/research/what-is-ai-inference-cost/)
- [AI Startup Valuations Going Into 2027: The Top 30, Revenue Multiples and What the Numbers Mean](https://lowob.com/research/ai-startup-valuations-2026/)
- [AI M&A in 2027: The Year the Toolchain Gets Bought](https://lowob.com/research/ai-consolidation-2027/)
- [Claude Agent SDK Review: What It Is Good For in Commercial Teams](https://lowob.com/research/claude-agent-sdk-review/)

## Common questions

**How is the Anthropic API priced?** Per token. Per 1 million tokens, Claude Haiku 5.5 is $0.10 in and $0.50 out, Sonnet 5.6 is $2 and $10, Opus 5.6 is $4 and $20, and Fable 5.2 is $8 and $40, as checked on December 23, 2026.

**What does a typical agent workload cost on Claude?** 10,000 tasks a month at 20,000 input and 2,000 output tokens each costs about $600 on Sonnet 5.6, $1,200 on Opus 5.6 and $30 on Haiku 5.5. Batch processing halves that, and prompt caching cuts repeated input to a fraction.

**Is the API or a Claude plan cheaper for a team?** For chat, a plan is, and Team Standard is $20 a seat a month on annual billing. The API suits software and agents, where every token is metered.

**What should you plan for when building on Claude models?** Plan for model versions being retired on a schedule. Pin your versions, keep a test set and put models behind a gateway, so that switching means re-running your tests.

This tool also has a card in the [groundcontrol directory](https://lowob.com/research/ground-control/directory/#pick-anthropic-synapse), alongside every vendor, event and funding listing **lowob** tracks. Know a tool **lowob** should review? [Suggest it for review](mailto:chris@lowob.com?subject=Tool%20review%3A%20Anthropic). Reviews are editorial. Prices are checked on the vendor's own page and dated. [How **lowob** reviews tools](https://lowob.com/how-we-review/).

Want this tool connected to the rest of your stack? [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-anthropic) It starts with a free one-hour consultation.

## Sources

- [Anthropic's pricing page](https://platform.claude.com/docs/en/about-claude/pricing), checked December 23, 2026
- [Anthropic official site](https://www.anthropic.com)
- [**lowob** top picks for 2027: agents and AI providers](https://lowob.com/research/lowob-top-picks-2027-ai-agents/)

**lowob** SYNAPSE · free tool

### Build your 2027 stack.

Ten questions, a starting stack and a 30-day plan, with the tools **lowob** picks for each job. Free, and nothing you type leaves your browser unless you send it to **lowob**.

[Build my stack →](https://lowob.com/synapse/builder/?source=stack-box)
