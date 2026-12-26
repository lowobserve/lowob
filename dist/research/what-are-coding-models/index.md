# What Are Coding Models?

Source: https://lowob.com/research/what-are-coding-models/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: A coding model is a language model trained to write, read and debug code. History from Codex (2021) and SWE-bench (2023), plus current models and tools.

**A coding model is a language model trained or tuned to write, read, edit and debug software code, and often to work as an agent inside a codebase.** Coding is both a type of model and something general models get used for. OpenAI's Codex paper (July 7, 2021) described a GPT model fine-tuned on public code. Today some models are general ones with strong coding, such as Claude Opus 5.6, which Anthropic positions for long-running agentic coding, and others are specialists, such as Mistral's Codestral. Tools such as Claude Code and OpenAI Codex wrap a model with file access and commands.

**IN SHORT:** A coding model is an AI trained to write and fix computer programs. The model is the AI itself, and the tool is the product that gives it your files and a way to run them. Public coding scores help you shortlist, but your own repository decides.

## Key facts

| Field | Detail |
| --- | --- |
| Term | Coding model |
| Also called | Code model, code LLM, agentic coding model; "coding assistant model" is a loose name for something different, the tool (**lowob**'s list of the usual names) |
| Created by | Codex: Chen et al. (OpenAI), first posted July 7, 2021 ([arXiv:2107.03374](https://arxiv.org/abs/2107.03374)) |
| First released | July 7, 2021, for the Codex paper |
| State on December 23, 2026* | General models such as Claude Opus 5.6 and GPT-6.2 Sol, plus Codestral 25.08 at $0.30 in and $0.90 out per 1M tokens, which Mistral retires on December 31, 2026 ([groundcontrol AI prices](https://lowob.com/research/ground-control/prices/)). Tools: Claude Code $20 a month, OpenAI Codex $8 a month on ChatGPT Go, GitHub Copilot $10 a month on Pro (same page, December 15, 2026) |
| Anthropic's positioning of Opus 5.6 | For long-running agentic coding and knowledge work ([Anthropic docs](https://platform.claude.com/docs/en/about-claude/models/overview)) |
| OpenAI's positioning of GPT-6.2 Sol | Its everyday model, from coding to powering agents at scale ([OpenAI docs](https://developers.openai.com/api/docs/models)) |
| More tool prices | Devin $20 a month (Pro, one seat); Grok Build $8 a month (Plus, Grok models only) ([groundcontrol AI prices](https://lowob.com/research/ground-control/prices/), [Grok Build explained](https://lowob.com/research/spacex-xai-cursor-explained/)) |
| Related terms | SWE-bench, agentic coding, code completion, coding agent, context window, evals |

*Fast-changing row.

## How it came about

Coding models went from a paper, to a benchmark, to agents that work through a repository.

| Date | Milestone | Source |
| --- | --- | --- |
| July 7, 2021 | Chen et al. publish Evaluating Large Language Models Trained on Code, describing Codex | [Chen et al., arXiv:2107.03374](https://arxiv.org/abs/2107.03374) |
| October 10, 2023 | SWE-bench tests models on resolving real GitHub issues | [Jimenez et al., arXiv:2310.06770](https://arxiv.org/abs/2310.06770) |
| February 24, 2025 | Anthropic releases Claude 3.7 Sonnet with extended thinking and announces Claude Code | [Anthropic, Claude 3.7 Sonnet and Claude Code](https://www.anthropic.com/news/claude-3-7-sonnet) |
| December 2026 | Anthropic positions Opus 5.6 for long-running agentic coding; OpenAI positions GPT-6.2 Sol from coding to powering agents | [Anthropic docs](https://platform.claude.com/docs/en/about-claude/models/overview), [OpenAI docs](https://developers.openai.com/api/docs/models) |
| December 15, 2026 | groundcontrol lists Codestral as a coding model and several coding agents with monthly prices | [groundcontrol AI prices](https://lowob.com/research/ground-control/prices/) |

Where things stand today, coding is mostly agentic, which means the model works through files and commands in a loop.

## What is a coding model?

It's a model that predicts code well enough to be useful, whether it was built for code or is a general model that happens to be good at it. Don't confuse it with a coding tool such as Claude Code or GitHub Copilot, which wraps a model with files and commands. A benchmark score isn't a coding model either, since it's only a measurement.

## How is a coding model different from a general model?

Often it isn't, which is why the line is blurry, and coding is something general models get used for as much as it's a type of model. Claude Opus 5.6 and GPT-6.2 Sol are general models that their makers position for coding and agents. Codestral is the specialist example in **lowob**'s sources, listed on groundcontrol as a coding model. **lowob** hasn't tested any of these on code, so it doesn't say which one writes better.

## What is a coding agent?

A coding agent is a model working in a loop, where it reads code, edits files, runs tests and repeats until the task passes, with a person reviewing. Completion only suggests the next lines, but an agent plans, edits files and runs commands. For the loop itself, see [What Is an Agent Loop?](https://lowob.com/research/what-is-an-agent-loop/).

![Flow: a person gives a task, the model reads code and runs tests in a loop, a person reviews the change, then it is merged or rejected.](https://lowob.com/assets/research/visuals/what-are-coding-models-2.svg)

A coding agent loop

Text version of this visual

1. Trigger: Task: fix this bug
2. Agent: Model reads the code
3. Tool call: Runs tests and commands
4. Person approves: Person reviews the change
5. Output: Merged or rejected

Take a developer who asks an agent to fix a failing test. The agent reads the files, edits one, runs the tests and shows a change. The developer reads it and merges it, or rejects it.

## Where did coding models come from?

They go back to the Codex paper in 2021, which described a GPT language model fine-tuned on publicly available code from GitHub, as the table above shows. SWE-bench followed in 2023 as a way to test models on real issues. By December 2026 the main use is agentic, with makers positioning their models for long-running agentic coding or for everything from coding to agents at scale.

## Which models and tools are current?

Models and tools are two different lists, and the table below has a few examples of each. If you're deciding which model to try, **lowob**'s [best AI model for coding](https://lowob.com/research/best-ai-model-for-coding/) page has a shortlist with the evidence, and it starts with GPT-6.3 Astra and Claude Opus 5.6. For a current ranking, see [Artificial Analysis](https://artificialanalysis.ai/). **lowob** doesn't republish its scores and hasn't tested these models itself yet.

| Kind | Name | Listed price, December 2026 |
| --- | --- | --- |
| General model | Claude Opus 5.6 | $4 in / $20 out per 1M tokens |
| General model | GPT-6.3 Astra | $8 in / $40 out per 1M tokens |
| General model | GPT-6.2 Sol (gpt-6.2-sol) | $2 in / $10 out per 1M tokens |
| Specialist model | Codestral 25.08 (retires December 31, 2026) | $0.30 in / $0.90 out per 1M tokens |
| Tool | Claude Code | $20 a month |
| Tool | OpenAI Codex | $8 a month (ChatGPT Go) |
| Tool | GitHub Copilot | $10 a month (Pro) |
| Tool | Devin | $20 a month (Pro, one seat) |
| Tool | Grok Build | $8 a month (Plus, Grok models only) |

Model prices for Claude and OpenAI were confirmed December 23, 2026 ([Anthropic docs](https://platform.claude.com/docs/en/about-claude/models/overview), [OpenAI docs](https://developers.openai.com/api/docs/models)). Codestral and tool prices are from groundcontrol, December 15, 2026. Don't start new work on Codestral 25.08, because Mistral retires it on December 31, 2026 and names no replacement. **lowob**'s tool pages: [Claude Code](https://lowob.com/synapse/tools/claude-code/), [OpenAI Codex](https://lowob.com/synapse/tools/openai-codex/), [GitHub Copilot](https://lowob.com/synapse/tools/github-copilot/). For a tool comparison, see [Best AI coding tools 2026](https://lowob.com/research/best-ai-coding-tools-2026/) and [AI coding 2027](https://lowob.com/research/ai-coding-2027/).

## What does SWE-bench measure, and what does it miss?

SWE-bench measures whether a model can resolve real GitHub issues in software projects, according to the 2023 paper by Jimenez and colleagues, and it was introduced October 10, 2023. What it misses is your code, because it doesn't predict results on your repository. This page doesn't quote any model's SWE-bench score, and a public score is only good for building a shortlist anyway.

## What does it cost?

Per-token prices differ a lot, and so does the number of tokens a task uses. Here's an illustration with token counts that **lowob** made up. Say one fix reads 200,000 tokens of code and writes 20,000, which is an assumption and not a measurement.

| Model | Cost per fix | Cost for 20 fixes |
| --- | --- | --- |
| Codestral 25.08 ($0.30 in / $0.90 out) | $0.078 | $1.56 |
| GPT-6.2 Sol ($2 / $10) | $0.60 | $12.00 |
| Claude Opus 5.6 ($4 / $20) | $1.20 | $24.00 |
| GPT-6.3 Astra ($8 / $40) | $2.40 | $48.00 |

The specialist is cheaper per token than these general models, and that's all the table shows. Whether it fixes as many issues is a separate question, which the test below answers. A real agent can use many more tokens per fix once you count retries, so your own measured numbers matter more than this table.

## How do you test one on your own code?

Run each candidate on 20 closed issues from your own repository where you already know the fix, and count how many it gets right without edits.

1. Pick 20 closed issues with known fixes.
2. Run each model or tool on them with the same tests.
3. Count fixes that pass tests without edits.
4. Record the cost and time for each fix, along with the model ID and date.

## What lowob would do

1. Choose your 20 closed issues this week.
2. Figure out whether you're comparing models or tools, and hold everything else the same.
3. Run the set, count passes, and log cost and time.
4. If cost matters, put a cheaper model in the test. GPT-6.2 Sol is half the token price of Claude Opus 5.6. Codestral 25.08 is cheaper still, but it retires on December 31, 2026, so it's not one to build on.
5. Run it again in a quarter, because model IDs change quickly.

## Common questions

### What is a coding model?

A coding model is a language model trained or tuned to write, read and fix code.

### Is Codex a model or a tool?

The 2021 Codex was a model, described in a paper. Today's OpenAI Codex is a tool, which groundcontrol lists as a cloud and CLI coding agent.

### Are general models good at coding?

Their makers position them that way, but test them on your own tasks.

### What is SWE-bench?

It's a test of whether a model can resolve real GitHub issues, and it was introduced October 10, 2023.

### What is the difference between a coding model and a coding tool?

The model is the AI that predicts code. The tool is the product, such as an editor or command-line agent, that gives the model your files and a way to run commands.

### Should I pick a specialist coding model or a general one?

Test both on 20 of your closed issues. Codestral is far cheaper per token than the general models in the table above, but its 25.08 version retires on December 31, 2026, so check what Mistral offers in its place first. The results depend on your code.

In this series · AI terms

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Pick your 20 closed issues and run two models on them. If you'd like help reading the results or setting up the loop around the model, bring them to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-what-are-coding-models) Starts with a free one-hour consultation.

## Sources

- [Chen et al., Evaluating Large Language Models Trained on Code, arXiv:2107.03374](https://arxiv.org/abs/2107.03374)
- [Jimenez et al., SWE-bench, arXiv:2310.06770](https://arxiv.org/abs/2310.06770)
- [Anthropic, Claude 3.7 Sonnet and Claude Code](https://www.anthropic.com/news/claude-3-7-sonnet)
- [Anthropic docs, Models overview](https://platform.claude.com/docs/en/about-claude/models/overview)
- [OpenAI docs, Models](https://developers.openai.com/api/docs/models)
- [Claude pricing](https://claude.com/pricing) and [OpenAI API pricing](https://developers.openai.com/api/docs/pricing), with model prices confirmed December 23, 2026 in each maker's model docs
- [groundcontrol AI prices (**lowob**), checked December 14 to 15, 2026](https://lowob.com/research/ground-control/prices/)
- [AI model retirement calendar (**lowob**)](https://lowob.com/research/ai-model-retirement-calendar/), for the Codestral 25.08 date
- [Artificial Analysis](https://artificialanalysis.ai/)
- Related on **lowob**: [Best AI coding tools 2026](https://lowob.com/research/best-ai-coding-tools-2026/), [AI coding 2027](https://lowob.com/research/ai-coding-2027/), [What Is an Agent Loop?](https://lowob.com/research/what-is-an-agent-loop/), [Claude Code](https://lowob.com/synapse/tools/claude-code/), [OpenAI Codex](https://lowob.com/synapse/tools/openai-codex/), [GitHub Copilot](https://lowob.com/synapse/tools/github-copilot/)

Checked December 20, 2026, with the Claude and OpenAI models and prices rechecked December 23, 2026. Written by **lowob** RESEARCH.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Are Coding Models?. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/what-are-coding-models/](https://lowob.com/research/what-are-coding-models/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added GPT-6.3 Astra to the price tables and a link to lowob's coding model shortlist, and stopped calling GPT-6.2 Sol a flagship.
- December 23, 2026: Updated Claude Opus 5.5 to the current Opus 5.6 at the same price, and noted that Codestral 25.08 retires on December 31, 2026.
- December 20, 2026: First published.
