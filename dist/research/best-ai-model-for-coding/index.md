# The best AI model for coding, with the evidence for each pick

Source: https://lowob.com/research/best-ai-model-for-coding/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: GPT-6.3 Astra leads Arena's WebDev board, and Claude Opus 5.6 beats it in Anthropic's own test at half the price. Evidence, and what lowob hasn't tested.

**On the evidence so far, the two AI models to try first for coding are GPT-6.3 Astra and Claude Opus 5.6. Astra ranks first on Arena's WebDev leaderboard with 1,942 as of December 18, 2026. Opus 5.6 came out on December 21, scores above Astra on Terminal-Bench 4.1 in Anthropic's own results (73.0% against 67.3%), and costs half as much, at $4 in and $20 out per million tokens against $8 and $40.** **lowob** **hasn't run its own coding tests yet, so the best one for you is whichever costs less per accepted change on your own repository.**

**IN SHORT:** The best coding model is the one whose code passes your tests most often for the least money, and public rankings can only give you a shortlist for that. This page covers the model question, so if you're choosing a tool, see [best AI coding tools](https://lowob.com/research/best-ai-coding-tools-2026/).

## Key facts

| Fact | Value | Source, date |
| --- | --- | --- |
| #1 Arena WebDev | GPT-6.3 Astra (Max), 1,942 | [Arena WebDev](https://arena.ai/leaderboard/webdev), December 18, 2026 |
| #2 and #3 | Claude Opus 5.5 (Max) 1,819; Claude Fable 5.2 (xHigh) 1,818 | [Arena WebDev](https://arena.ai/leaderboard/webdev), December 18, 2026 |
| Top open coding claim | GLM-5.3 (maker claim). Z.ai has since released GLM-5.4, also with open weights | [Z.ai GLM-5 README](https://github.com/zai-org/GLM-5), read December 23, 2026 |
| Lowest list price among the Arena WebDev picks | DeepSeek V4.1 Flash, $0.30 / $1.20 at peak and $0.15 / $0.60 off-peak | [DeepSeek pricing](https://api-docs.deepseek.com/quick_start/pricing), December 23, 2026 |
| **lowob** test | Not yet tested | n/a |

## The shortlist, with evidence

Prices are per 1M tokens, input then output. "AR-W" is Arena WebDev.

| Pick | Model | Evidence | Price | Note |
| --- | --- | --- | --- | --- |
| Top score | GPT-6.3 Astra | #1 AR-W 1,942 (December 18); #1 Arena Text | $8 / $40 | Input price doubles above 272K tokens |
| Top agent-index score | Claude Fable 5.2 | #3 AR-W 1,818; #1 Arena Agent index | $8 / $40 | Top list-price tier; cost per task not yet tested by **lowob** |
| Best mid-price | Claude Opus 5.5 (5.6 arrived December 21) | #2 AR-W 1,819 | $4 / $20 | Half Fable's price, one point higher on AR-W |
| Mid-price alternative | Claude Sonnet 5.5 (5.6 arrived December 21) | #5 AR-W 1,771 | $2 / $10 | Half Opus 5.5's list price; not yet tested |
| Mid-price alternative | Gemini 4 Neon | #7 AR-W 1,759 | $3 / $15 | Maker says it's built for software engineering among other uses |
| Value | GPT-6.2 Sol | #10 AR-W 1,755 | $2 / $10 | Same list price as Sonnet 5.5; not yet tested |
| Open weights | GLM-5.3 | Maker says "the most capable open-weights model for coding" | $1.40 / $4.40 | Not on the boards **lowob** read; not yet tested |
| Open weights, cheap | DeepSeek V4.1 Flash (1214) | #18 AR-W; maker says stronger agent and long-horizon performance | $0.30 / $1.20 at peak | Half price off-peak |
| Code completion | Codestral (Mistral) | Maker lists it as a coding model | $0.30 / $0.90 | Version 25.08 was deprecated November 30, 2026 and retires December 31, 2026; don't start new work on it (Mistral names no replacement) |

You won't find independent SWE-bench Verified or Terminal-Bench 4.1 scores here, because **lowob** couldn't read either table on December 20 (one loads by script and the other was empty in the page text). For the full model list, see [every major AI model's strengths and weaknesses](https://lowob.com/research/ai-models-strengths-and-weaknesses-2027/).

Claude Opus 5.6 and Sonnet 5.6 came out on December 21, 2026 at the same prices as the 5.5 versions, after the WebDev scores above were read. Anthropic says Opus 5.6 scores 73.0% on Terminal-Bench 4.1, against 67.9% for Sonnet 5.6 and 67.3% for GPT-6.3 Astra ([Anthropic](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)). Those are the maker's own numbers, so take them as a reason to test and not as a result. By December 23, Arena's overview page listed Opus 5.6 second for WebDev.

![How coding model connects to the terms around it. The term coding model sits in the middle, linked to coding agent, coding tool, WebDev arena, SWE-bench, cost per accepted fix, context window.](https://lowob.com/assets/research/visuals/best-ai-model-for-coding-3.svg)

How coding model connects to the terms around it

Text version of this visual

- The term: coding model
- Related: coding agent
- Related: coding tool
- Related: WebDev arena
- Related: SWE-bench
- Related: cost per accepted fix
- Related: context window

## How it came about

These releases shaped the shortlist this autumn.

- **September 22, 2026:** Anthropic released Claude Opus 5.5 at $4/$20, with inline tool definitions and MCP tool-list pinning in beta ([Anthropic SDK changelog](https://raw.githubusercontent.com/anthropics/anthropic-sdk-python/main/CHANGELOG.md)).
- **September 28, 2026:** Claude Sonnet 5.5 followed at $2/$10 ([Anthropic SDK changelog](https://raw.githubusercontent.com/anthropics/anthropic-sdk-python/main/CHANGELOG.md)).
- **November 9, 2026:** Claude Fable 5.2 became Anthropic's top tier at $8/$40 ([Anthropic](https://www.anthropic.com/claude-fable-and-mythos-5-2)).
- **December 11, 2026:** OpenAI released GPT-6.3 Astra, now first on WebDev ([OpenAI](https://openai.com/index/introducing-gpt-6-3-astra/)).
- **December 14, 2026:** DeepSeek released V4.1 Flash 1214 with stronger agent and long-horizon performance ([DeepSeek updates](https://api-docs.deepseek.com/updates)).

## Why these and not others

Arena WebDev measures which web apps people prefer, and it rewards front ends that work and look good. It doesn't tell you how well a model fixes bugs in a large existing codebase. SWE-bench-style tests do that, and none could be read on December 20.

**lowob** doesn't quote Artificial Analysis scores here, because its terms bar republishing them, but you can see the current ranking on [Artificial Analysis](https://artificialanalysis.ai/leaderboards/models). Read any board as a hint about who to put on your shortlist.

## What it means for you

If you want an agent that edits a repository, shortlist GPT-6.3 Astra and Claude Opus 5.6, and add Sonnet 5.6 if cost matters most. Try Opus 5.6 before you pay for Fable 5.2, because on FrontierCode 2.0, a coding test, Anthropic's own launch pages give [Opus 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) 57.6% and [Fable 5.2](https://www.anthropic.com/claude-fable-and-mythos-5-2) 49.1% at the same effort setting, and Opus costs half as much. Fable is still first on Arena's agent index, so it's worth a trial if your jobs are long agent runs. Then run 30 real tickets through your shortlist, using the method in [how to compare two AI models on your own tasks](https://lowob.com/research/how-to-compare-two-ai-models-on-your-own-tasks/).

It makes sense to pick the tool first. Many tools let you switch models, and Claude Code, Codex and Grok Build are tools that run models and aren't models themselves.

Here's why cost per accepted fix is the number to watch. Take a job with 20,000 tokens in and 2,000 out, which at list price is $0.24 on Astra and $0.06 on Sonnet 5.6, before any thinking tokens. Say Astra fixes a failing test the first time and Sonnet needs three tries. On tokens alone Sonnet still wins, at $0.18 against $0.24. But if a developer at $60 an hour spends five minutes checking each try, the totals are $15.18 for Sonnet and $5.24 for Astra, so the pricier model costs about a third as much per accepted fix.

It works the other way too. If both models get it right the first time, those five minutes cost $5 either way and you're only choosing between $0.24 and $0.06, so the cheaper model is the better buy. That's why it makes sense to sort your tickets by difficulty before you test, and to send the easy ones to the mid-price model.

## What lowob will test, and hasn't yet

**lowob**'s library has some coding-like skills to test with: `page-speed-triage`, `write-schema-markup`, `spreadsheet-formula-helper` and `redirect-map-for-broken-urls`. The plan is to run each published prompt on GPT-6.3 Astra, Claude Opus 5.5, Claude Sonnet 5.5, Gemini 4 Neon, GPT-6.2 Sol and DeepSeek V4.1 Flash, three runs each, scored by each skill's own checks. That hasn't happened yet, and results will carry dates.

## Common mix-ups

- **Coding model vs coding tool.** Claude Code, Codex and Grok Build are tools; they run models.
- **WebDev rank vs SWE-bench.** WebDev rank reflects which built apps people prefer, while SWE-bench is about resolving real issues in a repository.

## What lowob would do

1. Pick five closed tickets with known fixes and tests.
2. Give each model the same repo snapshot and ticket text.
3. Count whether tests pass (yes or no), lines changed and minutes of review.
4. Work out cost per accepted fix, which is the token cost plus the review minutes at your team's hourly rate, divided by the fixes you accepted.
5. Keep the winner for 30 days, then rerun. Also re-check Codestral's version if you use it for completion.

Want a bake-off run on your own repository? [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse). It starts with a free one-hour consultation.

## Common questions

### What is the best AI model for coding?

On Arena's WebDev board (December 18, 2026) it's GPT-6.3 Astra, then Claude Opus 5.5 and Claude Fable 5.2. Claude Opus 5.6 came out three days later and scores above Astra on Terminal-Bench 4.1 in Anthropic's own results, so test those two side by side. **lowob** hasn't tested them on its own tasks yet.

### Is Claude better than GPT for coding?

It depends on the task. GPT-6.3 Astra leads on Arena's WebDev board (December 18, 2026), with Claude models at #2, #3 and #5, while Claude Fable 5.2 leads on Arena's agent index.

### What is the best open-source coding model?

Z.ai claims GLM-5.3 is the most capable open-weights coding model, and it has since released GLM-5.4. DeepSeek V4.1 Flash is the highest open model on WebDev among those **lowob** read (#18, December 18, 2026). **lowob** hasn't tested any of them.

### What is the cheapest good coding model?

Not yet tested by **lowob**. GPT-6.2 Sol and Claude Sonnet 5.5 both list at $2 / $10 and sit on Arena's WebDev board (December 18, 2026). DeepSeek V4.1 Flash lists lower, at $0.30 / $1.20 at peak.

### Is Claude Opus 5.5 worth it over Sonnet 5.5 for code?

Opus 5.5 ranks higher on WebDev (1,819 against 1,771) at twice the token price. What a task costs also depends on how many tokens each run uses, which **lowob** hasn't measured. If you're choosing today, compare Opus 5.6 and Sonnet 5.6 on your tickets, since they replaced the 5.5 versions on December 21, 2026 at the same prices.

### Can I code with an open-weight model?

Yes. GLM-5.3, DeepSeek V4.1 Flash and Qwen models are open-weight options. Check the license and test on your own repository.

In this series · AI models

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Pick five closed tickets you already know the right fix for, run them on one top model and one mid-price model this week, and write down the review minutes as well as the passes. If the result isn't clear, bring it to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-best-ai-model-for-coding) Starts with a free one-hour consultation.

## Sources

- [Arena WebDev leaderboard](https://arena.ai/leaderboard/webdev)
- [Artificial Analysis, current ranking](https://artificialanalysis.ai/leaderboards/models)
- [GLM-5 README, Z.ai](https://github.com/zai-org/GLM-5)
- [Anthropic SDK changelog](https://raw.githubusercontent.com/anthropics/anthropic-sdk-python/main/CHANGELOG.md)
- [OpenAI, GPT-6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra/)
- [DeepSeek updates](https://api-docs.deepseek.com/updates)
- [DeepSeek pricing](https://api-docs.deepseek.com/quick_start/pricing)
- [Claude Opus 5.6 and Sonnet 5.6, Anthropic](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)
- [groundcontrol prices, **lowob**](https://lowob.com/research/ground-control/prices/)

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). The best AI model for coding, with the evidence for each pick. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/best-ai-model-for-coding/](https://lowob.com/research/best-ai-model-for-coding/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Put Claude Opus 5.6 on the shortlist ahead of Fable 5.2 for coding, and added a worked example of cost per accepted fix that counts review time.
- December 23, 2026: Added Claude Opus 5.6, Sonnet 5.6 and GLM-5.4, and sourced DeepSeek's price to its own pricing page.
- December 20, 2026: First published.
