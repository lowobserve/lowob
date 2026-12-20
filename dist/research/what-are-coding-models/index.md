# What Are Coding Models?

Source: https://lowob.com/research/what-are-coding-models/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: A coding model is a language model trained to write, read and debug code. History from Codex (2021) and SWE-bench (2023), plus current models and tools.

<section id="answer">

**A coding model is a language model trained or tuned to write, read, edit and debug software code, and often to work as an agent inside a codebase.** Coding is both a model type and a use of general models. OpenAI's Codex paper (July 7, 2021) described a GPT model fine-tuned on public code. Today some models are general with strong coding, such as Claude Opus 5.5, which Anthropic positions for long-running agentic coding, while others are specialist, such as Mistral's Codestral. Tools such as Claude Code and OpenAI Codex wrap a model with file access and commands.

</section>

**IN SHORT:** A coding model is an AI trained to write and fix computer programs. The model is the AI. The tool is the product that gives it your files and a way to run them. Public coding scores help you shortlist, but your own repository decides.

## Key facts

| Field | Detail |
|---|---|
| Term | Coding model |
| Also called | Code model, code LLM, agentic coding model; "coding assistant model" is a loose name for something different, the tool (**lowob**'s list of the usual names) |
| Created by | Codex: Chen et al. (OpenAI), first posted July 7, 2021 ([arXiv:2107.03374](https://arxiv.org/abs/2107.03374)) |
| First released | July 7, 2021, for the Codex paper |
| State on December 20, 2026* | General models such as Claude Opus 5.5 and GPT-6.2 Sol, plus Codestral at $0.30 in and $0.90 out per 1M tokens ([groundcontrol AI prices](https://lowob.com/research/ground-control/prices/)). Tools: Claude Code $20 a month, OpenAI Codex $8, GitHub Copilot $10 (same page, December 15, 2026) |
| Anthropic's positioning of Opus 5.5 | For long-running agentic coding and knowledge work ([Anthropic docs](https://platform.claude.com/docs/en/about-claude/models/overview)) |
| OpenAI's positioning of GPT-6.2 Sol | Its everyday model, from coding to powering agents at scale ([OpenAI docs](https://developers.openai.com/api/docs/models)) |
| More tool prices | Devin $20 per seat; Grok Build $8 ([groundcontrol AI prices](https://lowob.com/research/ground-control/prices/)) |
| Related terms | SWE-bench, agentic coding, code completion, coding agent, context window, evals |

*Fast-changing row.

## How it came about

Coding models went from a paper, to a benchmark, to agents that work through a repository.

| Date | Milestone | Source |
|---|---|---|
| July 7, 2021 | Chen et al. publish Evaluating Large Language Models Trained on Code, describing Codex | [Chen et al., arXiv:2107.03374](https://arxiv.org/abs/2107.03374) |
| October 10, 2023 | SWE-bench tests models on resolving real GitHub issues | [Jimenez et al., arXiv:2310.06770](https://arxiv.org/abs/2310.06770) |
| February 24, 2025 | Anthropic releases Claude 3.7 Sonnet with extended thinking (**lowob** verified the post date, not the Claude Code launch details) | [Anthropic, Claude 3.7 Sonnet and Claude Code](https://www.anthropic.com/news/claude-3-7-sonnet) |
| December 2026 | Anthropic positions Opus 5.5 for long-running agentic coding; OpenAI positions GPT-6.2 Sol from coding to powering agents | [Anthropic docs](https://platform.claude.com/docs/en/about-claude/models/overview), [OpenAI docs](https://developers.openai.com/api/docs/models) |
| December 15, 2026 | groundcontrol lists Codestral as a coding model and several coding agents with monthly prices | [groundcontrol AI prices](https://lowob.com/research/ground-control/prices/) |

Claude Code's launch date is not confirmed as of December 20, 2026. Where it stands today: coding is now mostly agentic, with the model working through files and commands in a loop.

## What is a coding model?

It's a model that predicts code well enough to be useful. It may be built for code or may be a general model that happens to be good at it. Don't confuse it with a coding tool such as Claude Code or GitHub Copilot, which wraps a model with files and commands. And a benchmark score isn't a coding model either; it's a measurement.

## How is a coding model different from a general model?

Often it isn't, which is why the line is blurry. Coding is a use of general models as much as a model type. Claude Opus 5.5 and GPT-6.2 Sol are general models that their makers position for coding and agents. Codestral is the specialist example in **lowob**'s sources, listed on groundcontrol as a coding model. None of these has been tested on code, so no claim is made about which writes better.

## What is a coding agent?

A coding agent is a model working in a loop: it reads code, edits files, runs tests and repeats until the task passes, with a person reviewing. Completion suggests the next lines; an agent plans, edits files and runs commands. For the loop itself, see [What Is an Agent Loop?](https://lowob.com/research/what-is-an-agent-loop/).

Visual: A coding agent loop

1. Trigger: Task: fix this bug
2. Agent: Model reads the code
3. Tool call: Runs tests and commands
4. Person approves: Person reviews the change
5. Output: Merged or rejected
Take a developer who asks an agent to fix a failing test. The agent reads the files, edits one, runs the tests and shows a change. The developer reads it and merges it, or rejects it.

## Where did coding models come from?

From the Codex paper in 2021, which described a GPT language model fine-tuned on publicly available code from GitHub, as the table above shows. SWE-bench followed in 2023 as a way to test models on real issues. By December 2026 the main use is agentic, as makers position their flagships for long-running agentic coding or for everything from coding to agents at scale.

## Which models and tools are current?

Models and tools are different lists. For a current ranking of models, see [Artificial Analysis](https://artificialanalysis.ai/); **lowob** doesn't republish its scores, and **lowob** has not yet tested these models itself.

| Kind | Name | Listed price, December 2026 |
|---|---|---|
| General model | Claude Opus 5.5 | $4 in / $20 out per 1M tokens |
| General model | GPT-6.2 Sol (gpt-6.2-sol) | $2 in / $10 out per 1M tokens |
| Specialist model | Codestral | $0.30 in / $0.90 out per 1M tokens |
| Tool | Claude Code | $20 a month |
| Tool | OpenAI Codex | $8 |
| Tool | GitHub Copilot | $10 |
| Tool | Devin | $20 per seat |
| Tool | Grok Build | $8 |

Model prices for Claude and OpenAI were confirmed December 20, 2026 ([claude.com/pricing](https://claude.com/pricing), [OpenAI pricing](https://developers.openai.com/api/docs/pricing)). Codestral and tool prices are from groundcontrol, December 15, 2026. **lowob**'s tool pages: [Claude Code](https://lowob.com/synapse/tools/claude-code/), [OpenAI Codex](https://lowob.com/synapse/tools/openai-codex/), [GitHub Copilot](https://lowob.com/synapse/tools/github-copilot/). For a tool comparison, see [Best AI coding tools 2026](https://lowob.com/research/best-ai-coding-tools-2026/) and [AI coding 2027](https://lowob.com/research/ai-coding-2027/).

## What does SWE-bench measure, and what does it miss?

SWE-bench measures whether a model can resolve real GitHub issues in software projects, per the 2023 paper by Jimenez and colleagues. It was introduced October 10, 2023. It doesn't predict results on your repository. **lowob** hasn't read or quoted any current model's coding score. Treat a public score as a way to build a shortlist.

## What does it cost?

Per-token prices differ a lot, and so does the tokens a task uses. Here's an illustration with token counts **lowob** made up: say one fix reads 200,000 tokens of code and writes 20,000. That's an assumption, not a measurement.

| Model | Cost per fix | Cost for 20 fixes |
|---|---|---|
| Codestral ($0.30 in / $0.90 out) | $0.078 | $1.56 |
| GPT-6.2 Sol ($2 / $10) | $0.60 | $12.00 |
| Claude Opus 5.5 ($4 / $20) | $1.20 | $24.00 |

The specialist is cheaper per token than these flagships, which is all the table shows. Whether it fixes as many issues is a separate question, and the test below answers it. Real agents use many more tokens per fix, with retries, so your own measured numbers matter more than this table.

## How do you test one on your own code?

Pick closed issues where you already know the fix.

1. Pick 20 closed issues with known fixes.
2. Run each model or tool on them with the same tests.
3. Count fixes that pass tests without edits.
4. Record cost and time per fix, and the model ID and date.

## What we'd do

1. Choose the 20 closed issues this week.
2. Decide what you're comparing, models or tools, and hold everything else the same.
3. Run the set, count passes, and log cost and time.
4. Compare a specialist and a general model if cost matters, since the table shows a big gap in token price.
5. Re-run in a quarter. Model IDs change quickly.

## Common questions

### What is a coding model?

A language model trained or tuned to write, read and fix code.

### Is Codex a model or a tool?

The 2021 Codex was a model, described in a paper. OpenAI Codex today is listed on groundcontrol as a cloud and CLI coding agent.

### Are general models good at coding?

Makers position them that way. Test on your own tasks.

### What is SWE-bench?

A test of resolving real GitHub issues, introduced October 10, 2023.

### What is the difference between a coding model and a coding tool?

The model is the AI that predicts code. The tool is the product, such as an editor or command-line agent, that gives the model your files and a way to run commands.

### Should I pick a specialist coding model or a general one?

Test both on 20 of your closed issues. Codestral is far cheaper per token than the flagships in the table above, while general flagships may do better on long tasks. Results depend on your code.

## Sources

- [Chen et al., Evaluating Large Language Models Trained on Code, arXiv:2107.03374](https://arxiv.org/abs/2107.03374)
- [Jimenez et al., SWE-bench, arXiv:2310.06770](https://arxiv.org/abs/2310.06770)
- [Anthropic, Claude 3.7 Sonnet and Claude Code](https://www.anthropic.com/news/claude-3-7-sonnet)
- [Anthropic docs, Models overview](https://platform.claude.com/docs/en/about-claude/models/overview)
- [OpenAI docs, Models](https://developers.openai.com/api/docs/models)
- [Claude pricing](https://claude.com/pricing) and [OpenAI API pricing](https://developers.openai.com/api/docs/pricing), confirmed December 20, 2026
- [groundcontrol AI prices (**lowob**), checked December 14 to 15, 2026](https://lowob.com/research/ground-control/prices/)
- [Artificial Analysis](https://artificialanalysis.ai/)
- Related on **lowob**: [Best AI coding tools 2026](https://lowob.com/research/best-ai-coding-tools-2026/), [AI coding 2027](https://lowob.com/research/ai-coding-2027/), [What Is an Agent Loop?](https://lowob.com/research/what-is-an-agent-loop/), [Claude Code](https://lowob.com/synapse/tools/claude-code/), [OpenAI Codex](https://lowob.com/synapse/tools/openai-codex/), [GitHub Copilot](https://lowob.com/synapse/tools/github-copilot/)

*Checked December 20, 2026. By the **lowob** RESEARCH.*

## Changelog

- December 20, 2026: First published.

## Related research

- [Best AI Coding Tools for 2027: Eight Compared by Price, Fit and Limits](https://lowob.com/research/best-ai-coding-tools-2026/)
- [Software in 2027: When Everyone Can Build](https://lowob.com/research/ai-coding-2027/)
- [What Is an Agent Loop?](https://lowob.com/research/what-is-an-agent-loop/)
- [Claude Code Review (2027)](https://lowob.com/synapse/tools/claude-code/)
- [OpenAI Codex Review (2027)](https://lowob.com/synapse/tools/openai-codex/)
- [GitHub Copilot Review (2027)](https://lowob.com/synapse/tools/github-copilot/)
