# What Is a Large Language Model (LLM)?

Source: https://lowob.com/research/what-is-a-large-language-model/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-08-31
Updated: 2026-12-24
Function: Strategy

> Summary: A large language model is AI trained on vast text to predict the next token, so it can write, summarize and answer. How it works, what it costs, where it fails.

A large language model (LLM) is a neural network trained on very large amounts of text to predict the next token, which lets it write, summarize, classify and answer questions in plain language. Most current LLMs use the Transformer architecture, first published in 2017. An LLM is the reasoning engine inside assistants and agents, but the product needs much more around it. The model knows what it was trained on and what you put in front of it, and nothing more.

## What a large language model means

An LLM is a statistical model of language. During training it reads a very large body of text and adjusts billions of internal numbers, called parameters, so that it gets better at predicting the next piece of text. The "large" refers to both the training data and the parameter count.

The design that made this practical is the Transformer. The 2017 paper that introduced it proposed an architecture "based solely on attention mechanisms", which dropped the recurrent designs that came before. Attention lets the model weigh every part of the input against every other part, and that suits long passages of text.

The commercial turning point came with scale. In May 2020, OpenAI's GPT-3 paper showed that a 175-billion-parameter model could handle new tasks from a few examples written into the prompt, with no retraining, and it did translation, question answering and three-digit arithmetic this way. That finding is why instructions and examples in a prompt matter so much today.

| An LLM is | An LLM is not |
| --- | --- |
| A model that predicts likely text from its input | A database that looks facts up |
| The reasoning component inside an assistant or agent | The assistant, agent or product itself |
| Fixed at its training date unless given new context | Aware of your CRM, inbox or files by default |
| Probabilistic, so outputs vary from run to run | A guarantee that an answer is true |

## How it works, and why it matters for a commercial team

Text goes in and gets split into tokens. The model works out the probability of each possible next token, picks one, adds it to the text and repeats, and a 75-word paragraph in English takes about 100 of these steps. Pricing follows the same unit, and providers charge per million tokens read and written.

In practice that means three things. An LLM doesn't check sources unless it's connected to them, through retrieval or a protocol such as MCP. It can also produce fluent text that's wrong, which NIST's July 2024 generative AI profile calls confabulation. And the same prompt can give different answers, so you have to measure quality over many runs, and one run proves little.

If you're on a revenue or operations team, the useful tasks are bounded ones, like summarizing a call, drafting an account brief, classifying inbound inquiries, or producing a first-pass answer to a questionnaire for a person to check. The model does the language work, while the data, the permissions and the decision stay with the business.

Cost is moving in the buyer's favor. Stanford's 2025 AI Index reports that querying a model at GPT-3.5's level (64.8% on the MMLU benchmark) fell from $20 to $0.07 per million tokens between November 2022 and October 2024, which is a more than 280-fold drop. It also found inference prices falling between 9 and 900 times a year, depending on the task.

Here's what that means for a real job. A 40-minute sales call is about 6,000 words, which is roughly 8,000 tokens at OpenAI's rule of thumb of 75 words per 100 tokens, and a 300-word summary is about 400 more. At December 2026 list prices, 1,000 of those summaries cost about $1 on GPT-6 Luna, $20 on GPT-6.2 Sol and $80 on GPT-6.3 Astra. Models that reason before they answer write extra tokens, so your bill will run higher. Even so, for a job like this the time someone spends checking the summaries will probably cost more than the model does, so pick the one that needs the fewest corrections. The prices are in [what AI inference costs](https://lowob.com/research/what-is-ai-inference-cost/).

In **lowob**'s model of the enterprise brain, the LLM sits in the reasoning stage of the loop, which runs store, wiring, record, reasoning, learning. It's the part most likely to be swapped as prices fall and models improve, and that's the argument for renting the model and owning the record of what was decided and why.

## How to choose and use one

Most commercial teams won't train a model. What you're choosing is which hosted model to use, through which product, for which task.

| Criterion | What to check | Why it matters |
| --- | --- | --- |
| Task fit | Run 20 to 50 real examples from your own work | Public benchmarks rarely match your documents |
| Context window | How much text fits in one request | Limits how much account history it can read at once |
| Price | Input and output price per million tokens | Output usually costs several times more than input |
| Data terms | Whether your inputs are retained or used for training | Determines what you can safely send |
| Access route | Chat seat, API or a tool that embeds a model | Affects logging, permissions and cost control |

The common mistakes are predictable. Teams treat the model as a source of facts when it should be reading facts they supply. They pick a model from a leaderboard instead of from their own test set, or they let it send client-facing text without review. A better model won't fix these, so supply the data, write a small evaluation, and keep a person between the draft and the send.

## What lowob would do

- **An LLM predicts text.** It's fluent by design, and it's only accurate when it's given the right context.
- **The model is the replaceable part.** The price of GPT-3.5-level performance fell more than 280-fold between November 2022 and October 2024, so plan to switch.
- **Test on your own work.** Twenty real examples can tell you more about your task than a public benchmark.
- **Keep a person before the send.** Fluent and wrong is the default failure.

## Common questions

### What is a large language model in simple terms?

It's an AI system trained on a very large amount of text to predict the next word or word fragment. That one skill lets it draft, summarize, translate and answer questions.

### How is an LLM different from ChatGPT or Claude?

ChatGPT and Claude are products. Each one runs one or more LLMs and adds an interface, memory, tools, safety controls and account management around them.

### Do large language models know my company's data?

Not by default. A model knows its training data up to a cut-off date, and it only sees your data when that's supplied in the prompt, through retrieval or through connected tools.

### Why do LLMs make things up?

They generate likely text, and nothing verifies it. NIST calls this confabulation. Grounding answers in supplied sources and reviewing outputs reduces the risk, but it doesn't remove it.

## Sources and notes

- [Vaswani et al., Attention Is All You Need](https://arxiv.org/abs/1706.03762), June 2017. Original Transformer paper; academic preprint.
- [Brown et al., Language Models are Few-Shot Learners](https://arxiv.org/abs/2005.14165), May 2020. OpenAI's GPT-3 paper; authors' own results.
- [Stanford HAI, AI Index 2025: State of AI in 10 Charts](https://hai.stanford.edu/news/ai-index-2025-state-of-ai-in-10-charts), April 2025. Independent academic index; prices are list prices at a fixed benchmark level.
- [NIST, AI 600-1: Generative Artificial Intelligence Profile](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf), July 2024. US standards body guidance.
- [OpenAI, What are tokens and how to count them](https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them), accessed November 2026. Vendor help article; ratios are approximate and for English.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is a Large Language Model (LLM)?. **lowob**. Published August 31, 2026, updated December 24, 2026. [https://lowob.com/research/what-is-a-large-language-model/](https://lowob.com/research/what-is-a-large-language-model/)

BibTeX

```
@online{lowob2026whatisalargelanguagemode,
  author  = {{lowob RESEARCH}},
  title   = {What Is a Large Language Model (LLM)?},
  organization = {lowob},
  date    = {2026-08-31},
  urldate = {2026-08-31},
  url     = {https://lowob.com/research/what-is-a-large-language-model/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Added what 1,000 call summaries cost on three current models.
- December 23, 2026: Gave the same dates for the 280-fold price drop in both places and said what it measures.
- Aug 31, 2026: First published.

## Next move

Pick one recurring writing task, such as call summaries, and collect 20 past examples along with the outputs you'd have accepted. Then run them through the model your team already pays for and score the results.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
