# Gemini 4 Carbon Doubled in Price on December 1. Amazon's Ergo Launched at $1 In and $3 Out

Source: https://lowob.com/news/gemini-carbon-price-doubles-amazon-ergo/
Publisher: lowob (https://lowob.com)
Published: 2026-12-03

> Summary: Google's strongest model now costs twice what it did last week, while Amazon's new open-weight model costs a fraction of either. The gap between the top.

**IN SHORT:** Google's strongest model now costs twice what it did last week, while Amazon's new open-weight model costs a fraction of either. The gap between the top tier and good enough is widening, and routing work between them is where the savings are.

![Steps: Pull last week's Carbon usage and reprice it at $4 and $20 today.; Route only the hardest tasks to Carbon.; Test Ergo on one real, high-volume task and compare cost per finished task alongside cost per token.; Have counsel read the Ergo license before you self-host; it's Amazon's own license.](https://lowob.com/assets/news/visuals/gemini-carbon-price-doubles-amazon-ergo-at-a-glance.svg)

*Chart: **lowob** RESEARCH. Source: the steps in this piece.* [Link to this chart](#figure-1)

## What happened

Gemini 4 Carbon, the model Google pitches for its hardest reasoning and long agent tasks, launched at an introductory $2 per million input tokens and $10 per million output tokens (a token is roughly three quarters of a word). Google's own post says that price ran through November 30. From December 1 it's $4 in and $20 out. Google also says Carbon uses more tokens than Gemini 4 Argon on complex work, because it reasons and checks itself longer.

On December 1 Amazon released Ergo, its first in-house open-weight model (one whose weights you can download and run yourself). It's built for coding and agent work, reads about 1 million tokens of context and writes up to 128,000. On Amazon Bedrock it costs $1 in, $3 out and $0.03 per million cached input tokens. Weights are on Hugging Face under the Amazon Ergo Open Weight License.

## Why it matters

If you moved traffic to Carbon at launch, the same workload now costs double, and a model that uses more tokens per task multiplies the price change. Meanwhile, a capable model at $1 and $3 resets what cheap enough means for high-volume agent loops. Your margin depends on sending each task to the cheapest model that does it well.

## What **lowob** would do

1. Pull last week's Carbon usage and reprice it at $4 and $20 today.
2. Route only the hardest tasks to Carbon. A gateway makes that a config change.
3. Test Ergo on one real, high-volume task and compare cost per finished task alongside cost per token.
4. Have counsel read the Ergo license before you self-host; it's Amazon's own license.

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

*Checked December 3, 2026. Written by Chris Wells for **lowob** NEWSDESK.*

[All News](https://lowob.com/news/)

## Content List

1. [What happened](#what-happened)
2. [Why it matters](#why-it-matters)
3. [What **lowob** would do](#what-wed-do)
4. [If you already know this](#if-you-already-know-this)
5. [Read next](#read-next)
6. [Sources](#sources)
