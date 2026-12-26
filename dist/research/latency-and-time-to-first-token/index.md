# Latency and Time to First Token: Why AI Feels Slow

Source: https://lowob.com/research/latency-and-time-to-first-token/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: Time to first token is the wait before an AI answer starts; latency is the full wait. Learn what drives each and how to cut them, with maker sources.

**Time to first token (TTFT) is the time between sending a prompt to an AI model and receiving the first token of its answer, and latency is the total time from prompt to finished output.** TTFT is what you feel as the wait before anything appears. Total latency adds the time it takes to write the whole answer. A smaller model tier, lower reasoning effort, shorter outputs, streaming and prompt caching all cut the wait.

**IN SHORT:** Latency is how long you wait for an AI answer, and time to first token is how long it takes for the first word to show up. If the answer streams in, TTFT is the number people notice.

## Key facts

| Fact | Detail |
| --- | --- |
| TTFT, as Anthropic defines it | The time to generate the first token of the response, measured from when the prompt was sent ([Anthropic docs, Reduce latency](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-latency)) |
| Levers Anthropic lists | Model choice, shorter prompts and outputs, and streaming ([Anthropic docs, Reduce latency](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-latency)) |
| Speed setting in Anthropic's guide | Haiku 5.5 with `output_config` effort set to low ([Anthropic docs, Reduce latency](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-latency)) |
| Small tier positioning | Haiku 5.5 is positioned for high-volume, latency-sensitive tasks ([Anthropic docs, Models overview](https://platform.claude.com/docs/en/about-claude/models/overview)) |
| Small tier price | Haiku 5.5 is $0.10 input / $0.50 output per million tokens for prompts up to 100K tokens ([Claude pricing](https://claude.com/pricing)) |
| Why reasoning models wait longer | OpenAI's o1 post says performance improves with more time spent thinking ([OpenAI, Learning to reason with LLMs](https://openai.com/index/learning-to-reason-with-llms/)) |
| Maker target for a "good" TTFT | None published on the pages **lowob** read on December 20, 2026 |

![Term map: latency and TTFT in the center, linked to tokens per second, streaming, prompt caching, reasoning effort and model tier.](https://lowob.com/assets/research/visuals/latency-and-time-to-first-token-1.svg)

TTFT is the wait you notice; total latency is the wait you finish

Text version of this visual

- The term: Latency and time to first token (TTFT)
- Related: TTFT: wait for the first token
- Related: Total latency: wait for the whole answer
- Related: Tokens per second: speed once output starts
- Related: Streaming: shows output as it is written
- Related: Prompt caching: shortens input processing
- Related: Reasoning effort: more thinking, longer wait
- Related: Model tier: smaller is faster

## What is latency in AI?

Latency is the full wait for an answer, from the moment you send a prompt to the moment the last word lands. That covers the model reading your prompt, any thinking it does before answering, and writing out the answer itself.

Say Quillmoor, an example company, asks a model for a one-page summary of a contract and gets it 12 seconds later. Those 12 seconds are the latency, though they don't tell you anything yet about how the wait felt.

## What is time to first token?

TTFT is the wait before the first piece of the answer arrives. A token is a small chunk of text, often a word or part of one (see [what a token is](https://lowob.com/research/what-is-a-token-in-ai/)). Anthropic's documentation defines TTFT as the time to generate the first token of the response, counted from when the prompt was sent.

It matters because of what people do while they're looking at a screen. A chat assistant that takes 20 seconds to answer feels broken, but one that shows its first word in half a second and finishes in 20 feels fast, since streaming (showing the answer as it's written) makes the wait feel short. The total time stays the same with streaming, and what changes is when you first see something.

## How is TTFT different from tokens per second?

Tokens per second is how fast the output comes once it's started, while TTFT is the wait before it starts. They measure different parts of the same request, so a model can be quick to begin and slow to finish, or the reverse.

Two more terms get mixed up with these. Latency is about one request, and throughput is how many requests or tokens a system handles per second, which is a question of capacity rather than waiting.

You can put the two together with a bit of arithmetic, since total latency is roughly TTFT plus the output tokens divided by tokens per second. Say Quillmoor's 12-second summary is 600 tokens long, with a 2-second wait for the first word and then 60 tokens a second for the other 10 seconds (made-up numbers, just to show the math). Asking for a summary half as long brings the total down to 7 seconds, while cutting TTFT in half only gets it to 11. So if a person is watching the answer stream in, work on TTFT first, and if another system needs the finished answer before it can do anything, cut the output first.

![Timeline flow from prompt sent to first token (TTFT) and last token (total latency), with processing and optional thinking in between.](https://lowob.com/assets/research/visuals/latency-and-time-to-first-token-2.svg)

Where the time goes in one request

Text version of this visual

1. Trigger: Prompt sent
2. Agent step: Prompt processed: Longer input, longer wait. Caching shortens this.
3. Agent step: Thinking (optional): Reasoning models add time here.
4. Output: First token appears: This is TTFT.
5. Output: Last token appears: This is total latency.

## What makes an AI model slow?

Here are four things that add time, in the order a request runs into them:

1. **A long prompt.** The model has to process all of it before it can start answering, so longer input means a longer wait.
2. **Thinking.** Reasoning models write out intermediate steps before the answer. OpenAI's o1 post says quality rises with more time spent thinking, and you wait through that time too.
3. **A big model.** A larger tier is usually slower, but not always, so measure it.
4. **A long answer.** Every extra token of output pushes the last word further out.

Researchers have also worked on the serving side. A November 30, 2022 paper on speculative decoding targets the serial cost of producing tokens one at a time, and a September 12, 2023 paper on PagedAttention improves how serving systems use memory and handle load. Whoever runs the model takes care of those, and the four above are the ones you control.

## How do model tier and reasoning effort change speed?

Smaller tiers and lower effort both shorten the wait. Anthropic positions Haiku 5.5 for high-volume, latency-sensitive tasks, and its latency guide shows Haiku 5.5 with effort set to low as the setup for speed.

Effort is a dial for how much a reasoning model thinks before it answers, and **lowob** covers it in [reasoning effort and extended thinking](https://lowob.com/research/reasoning-effort-and-extended-thinking/). The short version is that more thinking means a longer wait and more thinking tokens to pay for, so set it per task.

Cost and speed often move together. The small tier is cheaper per token and positioned for speed, with Haiku 5.5 at $0.10 in and $0.50 out for prompts up to 100K tokens, against $4 and $20 for Opus 5.6, all per million tokens. Past 100K tokens Haiku 5.5 goes up to $0.50 and $2.50. Raising effort on any tier adds time and cost at once.

## What helps: caching, streaming, shorter outputs?

Here are five levers, going from the easiest to the most work:

- **Stream the answer.** The total time doesn't change, but the first words show up sooner, so for anything a person reads live, turn this on first.
- **Cut the output.** Ask for what you need instead of a full essay. Anthropic's guide lists shorter outputs as a lever.
- **Shorten the prompt.** Trim any instructions and pasted material the task doesn't need.
- **Cache repeated input.** If every request starts with the same long instructions, [prompt caching](https://lowob.com/research/what-is-prompt-caching/) shortens the input processing.
- **Pick the smaller tier, or lower the effort.** Test it first, because getting the task wrong faster doesn't help you.

## What is a good TTFT?

It depends on the job, and none of the makers **lowob** read publishes a target. A voice agent needs a very short wait, because silence on a phone call feels like the line dropped, while a report generator can take much longer since nobody's watching it. If someone quotes you a universal "good" number, ask which job it was measured on.

## How do you measure it?

For each request, log when you sent the prompt and when the first token arrived, plus a third timestamp for the last token. Then report the median and the slowest 5 percent instead of the average, since an average hides the slow requests and those are the ones your users remember. Write the model ID and the date next to every number, because the model behind a name can change and so can its speed. [Model versions and snapshots](https://lowob.com/research/model-versions-and-snapshots/) explains why.

For ongoing monitoring in production, see [what LLM observability is](https://lowob.com/research/what-is-llm-observability/).

## How it came about

No single person came up with the term. It comes from serving and streaming systems, and **lowob** hasn't verified when it was first used, so these are the dated milestones it could confirm.

| Date | Milestone | Source |
| --- | --- | --- |
| Nov 30, 2022 | A speculative decoding paper targets the serial cost of decoding tokens. | [Leviathan et al., arXiv:2211.17192](https://arxiv.org/abs/2211.17192) |
| Sep 12, 2023 | PagedAttention improves serving throughput and memory use for language models. | [Kwon et al., arXiv:2309.06180](https://arxiv.org/abs/2309.06180) |
| Sep 12, 2024 | OpenAI's o1 post says performance rises with more time spent thinking, which makes waits longer for reasoning models. | [OpenAI, Learning to reason with LLMs](https://openai.com/index/learning-to-reason-with-llms/) |
| Dec 2026 | Anthropic's latency guide lists model choice, shorter prompts and outputs, and streaming as levers. | [Anthropic docs, Reduce latency](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-latency) |

You now have several dials for speed, which are tier, effort, output length, caching and streaming. With reasoning models you trade a longer wait for quality, so set effort per task.

## What lowob would do

Here's a 10-minute test you can run this week:

1. Pick 20 real prompts from your own work.
2. For each model and effort setting you're considering, log time to first token and time to last token.
3. Report the median and the slowest 5 percent.
4. Write the model ID and the date next to every number.
5. Turn on streaming for anything a person reads live, then pick the cheapest setting that passes both the speed and the quality check.

**lowob** would try streaming and a lower effort setting before switching models. Neither one needs a new model, and streaming only changes how the answer is delivered. Lowering effort can change the answer itself, though, so rerun your quality check on the same 20 prompts before you keep it.

## Common questions

### What is time to first token?

Time to first token is how long you wait before the first piece of the answer arrives.

### What is a good TTFT?

It depends on what you're using it for. A voice agent needs a very short wait, and a report generator can wait. There was no maker target published on the pages **lowob** read.

### Does a bigger model have higher latency?

Usually, yes, but measure it. Tier is only a rough guide, and your prompt and settings matter too.

### Does streaming reduce latency?

Streaming doesn't change the total time, but it shows output sooner, so it feels faster.

### Is tokens per second the same as TTFT?

No. Tokens per second is the speed after output starts, and TTFT is the wait before it does.

In this series · AI terms

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Run the 20-prompt test above on the one AI task your team waits on most, and bring the median and the slowest 5 percent to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-latency-and-time-to-first-token) Starts with a free one-hour consultation.

## Sources

- [Anthropic docs, Reduce latency](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-latency)
- [Anthropic docs, Models overview](https://platform.claude.com/docs/en/about-claude/models/overview)
- [Claude pricing](https://claude.com/pricing)
- [OpenAI, Learning to reason with LLMs](https://openai.com/index/learning-to-reason-with-llms/)
- [Leviathan et al., Fast Inference from Transformers via Speculative Decoding, arXiv:2211.17192](https://arxiv.org/abs/2211.17192)
- [Kwon et al., PagedAttention (vLLM), arXiv:2309.06180](https://arxiv.org/abs/2309.06180)

*Checked December 20, 2026. By* ***lowob*** *RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Latency and Time to First Token: Why AI Feels Slow. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/latency-and-time-to-first-token/](https://lowob.com/research/latency-and-time-to-first-token/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added a worked example that splits one answer's wait into time to first token and writing time.
- December 23, 2026: Added Haiku 5.5's higher price for prompts over 100,000 tokens and a reminder to recheck quality after lowering effort.
- December 20, 2026: First published.
