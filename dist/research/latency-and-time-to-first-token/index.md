# Latency and Time to First Token: Why AI Feels Slow

Source: https://lowob.com/research/latency-and-time-to-first-token/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: Time to first token is the wait before an AI answer starts; latency is the full wait. Learn what drives each and how to cut them, with maker sources.

<section id="answer">

**Time to first token (TTFT) is the time between sending a prompt to an AI model and receiving the first token of its answer, and latency is the total time from prompt to finished output.** TTFT is what you feel as the wait before anything appears. Total latency adds the time it takes to write the whole answer. A smaller model tier, lower reasoning effort, shorter outputs, streaming and prompt caching all cut the wait.

</section>

**IN SHORT:** Latency is how long you wait for an AI answer. Time to first token is how long until the first word shows up. If the answer streams in, TTFT is the number people notice.

## Key facts

| Fact | Detail |
|---|---|
| TTFT, as Anthropic defines it | The time to generate the first token of the response, measured from when the prompt was sent ([Anthropic docs, Reduce latency](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-latency)) |
| Levers Anthropic lists | Model choice, shorter prompts and outputs, and streaming ([Anthropic docs, Reduce latency](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-latency)) |
| Speed setting in Anthropic's guide | Haiku 5.5 with `output_config` effort set to low ([Anthropic docs, Reduce latency](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-latency)) |
| Small tier positioning | Haiku 5.5 is positioned for high-volume, latency-sensitive tasks ([Anthropic docs, Models overview](https://platform.claude.com/docs/en/about-claude/models/overview)) |
| Small tier price | Haiku 5.5 is $0.10 input / $0.50 output per million tokens for prompts up to 100K tokens ([Claude pricing](https://claude.com/pricing)) |
| Why reasoning models wait longer | OpenAI's o1 post says performance improves with more time spent thinking ([OpenAI, Learning to reason with LLMs](https://openai.com/index/learning-to-reason-with-llms/)) |
| Maker target for a "good" TTFT | None published on the pages **lowob** read on December 20, 2026 |

Visual: TTFT is the wait you notice; total latency is the wait you finish

- The term: Latency and time to first token (TTFT)
- Related: TTFT: wait for the first token
- Related: Total latency: wait for the whole answer
- Related: Tokens per second: speed once output starts
- Related: Streaming: shows output as it is written
- Related: Prompt caching: shortens input processing
- Related: Reasoning effort: more thinking, longer wait
- Related: Model tier: smaller is faster

## What is latency in AI?

Latency is the full wait for an answer, from the moment you send a prompt to the moment the last word lands. It covers three stretches of time: the model reading your prompt, any thinking it does before answering, and the writing of the answer itself.

Quillmoor, an example company, asks a model for a one-page summary of a contract and gets it 12 seconds later. That 12 seconds is the latency. It says nothing yet about how the wait felt.

## What is time to first token?

TTFT is the wait before the first piece of the answer arrives. A token is a small chunk of text, often a word or part of one (see [what a token is](https://lowob.com/research/what-is-a-token-in-ai/)). Anthropic's documentation defines TTFT as the time to generate the first token of the response, counted from when the prompt was sent.

It matters because of what people do with a screen. A chat assistant that answers in 20 seconds feels broken. One that shows its first word in half a second and finishes in 20 feels fast, because streaming (showing the answer as it is written) makes the wait feel short. Streaming doesn't change the total time. It changes when you first see something.

## How is TTFT different from tokens per second?

Tokens per second is the speed after output starts. TTFT is the wait before it starts. They measure different parts of the same request, so a model can be quick to begin and slow to finish, or the reverse.

Two more terms get mixed up with these. Latency is for one request, while throughput is how many requests or tokens a system handles per second. That's a capacity question, not a wait question.

Visual: Where the time goes in one request

1. Trigger: Prompt sent
2. Agent step: Prompt processed: Longer input, longer wait. Caching shortens this.
3. Agent step: Thinking (optional): Reasoning models add time here.
4. Output: First token appears: This is TTFT.
5. Output: Last token appears: This is total latency.

## What makes an AI model slow?

Four things add time, in the order a request meets them:

1. **A long prompt.** The model has to process all of it before it can start answering. Longer input, longer wait.
2. **Thinking.** Reasoning models write intermediate steps before the answer. OpenAI's o1 post says quality rises with more time spent thinking, and that time is added to your wait.
3. **A big model.** A larger tier is usually slower. Usually isn't always, so measure it.
4. **A long answer.** Every extra token of output is more time before the last word.

Researchers have also attacked the serving side. A November 30, 2022 paper on speculative decoding targets the serial cost of producing tokens one at a time, and a September 12, 2023 paper on PagedAttention improves how serving systems use memory and handle load. Those are things the maker does for you. The four above are things you control.

## How do model tier and reasoning effort change speed?

Smaller tiers and lower effort both shorten the wait. Anthropic positions Haiku 5.5 for high-volume, latency-sensitive tasks, and its latency guide shows Haiku 5.5 with effort set to low as the speed setup.

Effort is a dial for how much a reasoning model thinks before it answers, and **lowob** covers it in [reasoning effort and extended thinking](https://lowob.com/research/reasoning-effort-and-extended-thinking/). The short version: more thinking means a longer wait and more thinking tokens to pay for, so set it per task.

Cost and speed don't always move together. The small tier is cheaper per token ($0.10 in and $0.50 out for Haiku 5.5, against $4 and $20 for Opus 5.5, both per million tokens), and it's positioned for speed. Raising effort on any tier adds time and cost at once.

## What helps: caching, streaming, shorter outputs?

Five levers, from easiest to most work:

- **Stream the answer.** The total time is the same, but the first words show up sooner. For anything a person reads live, turn it on first.
- **Cut the output.** Ask for what you need, not a full essay. Anthropic's guide lists shorter outputs as a lever.
- **Shorten the prompt.** Trim instructions and pasted material that the task doesn't need.
- **Cache repeated input.** If every request starts with the same long instructions, [prompt caching](https://lowob.com/research/what-is-prompt-caching/) shortens the input processing.
- **Pick the smaller tier, or lower the effort.** Test it first. A smaller model that gets the task wrong faster is not a win.

## What is a good TTFT?

It depends on the job, and no maker **lowob** read publishes a target. A voice agent needs a very short wait, because silence on a phone call feels like a dropped line. A report generator can take much longer, because nobody is watching it. Anyone quoting a universal "good" number is guessing.

## How do you measure it?

Log two timestamps per request: when you sent the prompt, and when the first token arrived. Add a third for the last token. Then report the median and the slowest 5 percent, not the average. An average hides the slow requests, and those are the ones your users remember. Write the model ID and the date next to every number, because both change. For why, see [model versions and snapshots](https://lowob.com/research/model-versions-and-snapshots/).

For ongoing monitoring in production, see [what LLM observability is](https://lowob.com/research/what-is-llm-observability/).

## How it came about

No single person created the term. It comes from serving and streaming systems, and **lowob** hasn't verified when it was first used. These are the dated milestones that could be confirmed.

| Date | Milestone | Source |
|---|---|---|
| Nov 30, 2022 | A speculative decoding paper targets the serial cost of decoding tokens. | [Leviathan et al., arXiv:2211.17192](https://arxiv.org/abs/2211.17192) |
| Sep 12, 2023 | PagedAttention improves serving throughput and memory use for language models. | [Kwon et al., arXiv:2309.06180](https://arxiv.org/abs/2309.06180) |
| Sep 12, 2024 | OpenAI's o1 post says performance rises with more time spent thinking, which makes waits longer for reasoning models. | [OpenAI, Learning to reason with LLMs](https://openai.com/index/learning-to-reason-with-llms/) |
| Dec 2026 | Anthropic's latency guide lists model choice, shorter prompts and outputs, and streaming as levers. | [Anthropic docs, Reduce latency](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-latency) |

Speed now has several dials: tier, effort, output length, caching and streaming. Reasoning models trade a longer wait for quality, so set effort per task.

## What we'd do

A 10-minute test you can run this week:

1. Pick 20 real prompts from your own work.
2. For each model and effort setting you're considering, log time to first token and time to last token.
3. Report the median and the slowest 5 percent.
4. Write the model ID and the date next to every number.
5. Turn on streaming for anything a person reads live, then pick the cheapest setting that passes both the speed and the quality check.

**lowob** would start with streaming and a lower effort setting before switching models. They cost nothing to try, and they don't change which model you've already tested for quality.

## Common questions

### What is time to first token?

It is how long you wait before the first piece of the answer arrives.

### What is a good TTFT?

It depends on the use. A voice agent needs a very short wait, and a report generator can wait. No maker target was published on the pages **lowob** read.

### Does a bigger model have higher latency?

Usually, yes, but measure it. Tier is a rough guide, and your prompt and settings matter.

### Does streaming reduce latency?

It doesn't change the total time, but it shows output sooner, which improves perceived speed.

### Is tokens per second the same as TTFT?

No. Tokens per second is the speed after output starts. TTFT is the wait before it starts.

## Sources

- [Anthropic docs, Reduce latency](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-latency)
- [Anthropic docs, Models overview](https://platform.claude.com/docs/en/about-claude/models/overview)
- [Claude pricing](https://claude.com/pricing)
- [OpenAI, Learning to reason with LLMs](https://openai.com/index/learning-to-reason-with-llms/)
- [Leviathan et al., Fast Inference from Transformers via Speculative Decoding, arXiv:2211.17192](https://arxiv.org/abs/2211.17192)
- [Kwon et al., PagedAttention (vLLM), arXiv:2309.06180](https://arxiv.org/abs/2309.06180)

*Checked December 20, 2026. By the **lowob** RESEARCH.*

## Changelog

- December 20, 2026: First published.

## Related research

- [What Is Prompt Caching?](https://lowob.com/research/what-is-prompt-caching/)
- [What Is LLM Observability?](https://lowob.com/research/what-is-llm-observability/)
- [What Is a Reasoning Model?](https://lowob.com/research/what-is-a-reasoning-model/)
- [What Is a Token in AI, and Why Does It Drive Cost?](https://lowob.com/research/what-is-a-token-in-ai/)
