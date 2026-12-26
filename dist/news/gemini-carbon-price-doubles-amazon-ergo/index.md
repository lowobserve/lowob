# Gemini 4 Carbon Doubled in Price on December 1. Amazon's Ergo Launched at $1 In and $3 Out

Source: https://lowob.com/news/gemini-carbon-price-doubles-amazon-ergo/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-03
Updated: 2026-12-23

> Summary: Gemini 4 Carbon doubled to $4 in and $20 out per million tokens on December 1, 2026. Amazon's Ergo launched at $1 and $3. What to route where.

**IN SHORT:** Since December 1, 2026, Gemini 4 Carbon, which Google calls its strongest model, costs $4 in and $20 out per million tokens, twice its launch price. Amazon's new open-weight model, Ergo, costs $1 and $3. The gap between the top tier and good enough is widening, and routing work between them is where the savings are.

![Steps: Pull your Carbon usage from before December 1 and reprice it at $4 and $20.; Route only the hardest tasks to Carbon.; Test Ergo on one real, high-volume task and compare cost per finished task alongside cost per token.; Have counsel read the Ergo license before you self-host; it's Amazon's own license.](https://lowob.com/assets/news/visuals/gemini-carbon-price-doubles-amazon-ergo-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the steps in this piece.*

## What happened

Gemini 4 Carbon, the model Google pitches for its hardest reasoning and long agent tasks, launched at an introductory $2 per million input tokens and $10 per million output tokens (a token is roughly three quarters of a word). Google's own post says that price ran through November 30. From December 1 it's $4 in and $20 out. Google also says Carbon uses more tokens than Gemini 4 Argon on complex work, because it reasons and checks itself longer.

On December 1 Amazon released Ergo, its first in-house open-weight model (one whose weights you can download and run yourself). It's built for coding and agent work, reads about 1 million tokens of context and writes up to 128,000. On Amazon Bedrock it costs $1 in, $3 out and $0.03 per million cached input tokens. Weights are on Hugging Face under the Amazon Ergo Open Weight License.

## Why it matters

If you moved traffic to Carbon at launch, the same workload now costs double, and a model that uses more tokens per task multiplies the price change. Meanwhile, a capable model at $1 and $3 changes what counts as cheap enough for high-volume agent loops. Your margin depends on sending each task to the cheapest model that does it well.

Here's the size of it, for 10,000 tasks a month at 20,000 tokens in and 2,000 out. These are list prices with no caching, and they assume both models use the same number of tokens.

| Setup | Monthly cost |
| --- | --- |
| All Carbon, at the launch price | $600 |
| All Carbon, from December 1 | $1,200 |
| All Gemini 4 Neon, Google's cheaper tier | $900 |
| One task in five on Carbon, the rest on Ergo | $448 |
| All Ergo on Bedrock | $260 |

So sending the easy four fifths to Ergo more than cancels out the price rise. If you'd rather stay with Google, Gemini 4 Neon at $3 and $15 takes a quarter off Carbon's new price, but that's still more than Carbon cost you in November. The catch is the retries. An Ergo task costs $0.026 and a Carbon task $0.12, so Ergo can fail and be redone on Carbon and you've still only paid $0.146 for that task. On these prices Ergo is the cheaper first try as long as it gets more than about 22% of tasks right, provided something reliable catches the failures.

Check one more thing if your code still calls Gemini 4 Argon. Since December 15, the Gemini API has been sending those requests to Carbon at Carbon's price, according to a press report that cites Google's December 1 release notes, while Google's enterprise agent platform still lists Argon until October 13, 2027. [The Gemini 4 Carbon page](https://lowob.com/research/gemini-4-carbon/) has the details.

## What lowob would do

1. Pull your Carbon usage from before December 1 and reprice it at $4 and $20.
2. Route only the hardest tasks to Carbon. A gateway makes that a config change.
3. Test Ergo on one real, high-volume task and compare cost per finished task alongside cost per token.
4. Have counsel read the Ergo license before you self-host, as it's Amazon's own license.

## If you already know this

Google's cost-per-task comparisons and Amazon's benchmarks are their own claims. Bedrock adds IP indemnification for Ergo outputs, which matters more to enterprise buyers than the self-host option.

## Read next

- [What Is an LLM Gateway?](https://lowob.com/research/what-is-an-llm-gateway/)

## Go deeper

- [What Changed in AI Pricing: December 2026](https://lowob.com/research/ai-pricing-changes-december-2026/)
- [Open-Weight Models vs Open Source AI for Business](https://lowob.com/research/what-is-an-open-weight-model/)
- [Gemini review](https://lowob.com/cortex/tools/gemini/) on **lowob** CORTEX

## Sources

- [Google, Gemini 4 Carbon](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/)
- [Amazon Web Services, Amazon Ergo](https://aws.amazon.com/products/ergo/)

*Checked December 3, 2026. Written by **lowob** NEWSDESK.*
