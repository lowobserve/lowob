# What Is Prompt Engineering?

Source: https://lowob.com/research/what-is-prompt-engineering/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-09-21
Updated: 2026-12-23
Function: Strategy

> Summary: Prompt engineering is writing and testing the instructions, examples and format an AI model works from. What works, where it stops, and how to test a prompt.

Prompt engineering is the practice of writing, structuring and testing the instructions an AI model works from, so that its output is accurate, consistent and in the format a team needs. It covers the role, the task, the examples, the order of material and the output format. Small changes to wording and formatting can move results a long way, which means a prompt is only as good as the tests you run against it. It's one part of context engineering, which decides everything else the model sees.

## What prompt engineering means

A prompt is everything written to the model for a task, meaning the standing instructions in the [system prompt](https://lowob.com/research/what-is-a-system-prompt/), the request, any examples and the answer format. Prompt engineering is the work of making that text reliable, and it's closer to writing a procedure for a new hire than to finding magic words. Anthropic's documentation suggests thinking of the model as "a brilliant but new employee who lacks context on your norms and workflows". Its test is simple: show the prompt to a colleague with little context on the task. If they'd be confused, the model will be too.

Schulhoff and colleagues' Prompt Report, first posted in June 2024, cataloged 58 text-based prompting techniques. You don't need most of them, and the handful below is a good place to start.

| Technique | What it does | Commercial example |
| --- | --- | --- |
| Role | Sets who the model is acting as | "You draft renewal summaries for account managers" |
| Task and reason | States the job and why each rule exists | "Under 150 words, because it is read on a phone before the call" |
| Examples | Shows three to five worked input and output pairs | Three past call notes, each with the summary it should produce |
| Tagged structure | Separates instructions, context and input | Contract in one tagged block, notes in another, instructions last |
| Long material first | Puts documents above the question | Contract text, then "List the renewal terms" |
| Step-by-step reasoning | Asks the model to work through a problem before answering | Check a proposed discount against each pricing rule in turn |
| Output format | Specifies fields or a schema | Account, risk level and next step as fixed fields; see [structured output](https://lowob.com/research/what-is-structured-output/) |

## Why it matters for a commercial team

Prompts are more fragile than they look. Sclar and colleagues left the content of few-shot prompts alone and changed only the formatting, such as separators, spacing and casing, and on LLaMA-2-13B accuracy varied by up to 76 points across formats. The sensitivity persisted with larger models, more examples and instruction tuning, and the best format for one model only weakly predicted the best format for another.

So a prompt that worked last quarter may behave differently after the provider updates the model, and one you copy between tools may not transfer. OpenAI's guidance is to pin production applications to specific model snapshots and to build tests that "measure prompt behavior so you can monitor performance as you iterate".

The type of model matters as well. OpenAI's guide says [reasoning models](https://lowob.com/research/what-is-a-reasoning-model/) do better with high-level goals, while standard models "benefit from more explicit instructions".

Prompt engineering also has limits. Anthropic notes that a better prompt isn't the best fix for every failing test, since latency and cost are often improved more easily by choosing a different model. Wrong facts are usually a context problem, where the model was never shown the right record. That's the territory of [context engineering](https://lowob.com/research/what-is-context-engineering/), and the comparison of [prompt engineering and context engineering](https://lowob.com/research/prompt-engineering-vs-context-engineering/) sets out where one stops and the other starts. Rules that must hold, such as discount limits, belong in code and permissions, because a model may ignore wording.

In **lowob**'s model of the enterprise brain, the prompt sits with the parts a firm owns. So you rent the model, and you own the instructions, the examples and the precedents they draw on.

## How to start: treat a prompt like a procedure

1. Write the success criteria first. For a renewal summary, that could be that it names the renewal date, flags open issues, stays under 150 words and invents no figures.
2. Collect 20 to 30 real cases with known good outputs, which become your test set. The explainer on [AI evals](https://lowob.com/research/what-are-ai-evals/) covers the method.
3. Draft the prompt with a role, the task, the reasons behind each rule and three to five examples.
4. Run the test set, score it and change one thing at a time.
5. Version the prompt with a named owner, and rerun the tests whenever the prompt or the model changes.

There are two common mistakes to watch for. The first is telling the model only what to avoid. Anthropic advises saying what to do instead, so "write in short paragraphs" works better than "no bullet points". The other is one long prompt that covers every case, which is harder to test than one prompt per task, chained where needed.

## What lowob would do

- **A prompt is a procedure.** Write it for a capable new hire who has no context.
- **Formatting alone moves results.** Test across real cases, because one run proves little.
- **Pin the model and retest.** Model updates change how a prompt behaves.
- **Prompts do not enforce rules.** Permissions and limits live in code.

## Common questions

### What is prompt engineering in simple terms?

In simple terms, prompt engineering is writing and testing the instructions you give an AI model so that it does a task reliably. Those instructions cover the role, the task, a few examples and the format of the answer.

### Is prompt engineering still relevant with newer AI models?

Yes, though the emphasis has shifted. Newer and reasoning models need fewer tricks, but they still need clear tasks, examples and tests, and providers still advise retesting when models change.

### What is the difference between prompt engineering and context engineering?

Prompt engineering covers how the instructions are written. Context engineering covers everything the model sees, including retrieved records, tool results and conversation history.

### Do I need to hire a prompt engineer?

Most firms of 20 to 500 people don't need a dedicated role. What they need is a named owner for each production prompt, a test set and the habit of versioning every change.

## Sources and notes

- [Anthropic, Prompt engineering overview](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview), accessed November 2026. Vendor documentation.
- [Anthropic, Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices), accessed November 2026. Vendor documentation.
- [OpenAI, Prompt engineering guide](https://developers.openai.com/api/docs/guides/prompt-engineering), accessed November 2026. Vendor documentation; advice is written for OpenAI's models.
- [Sclar, Choi, Tsvetkov and Suhr, Quantifying Language Models' Sensitivity to Spurious Features in Prompt Design](https://arxiv.org/abs/2310.11324v2), October 2023, revised July 2024. Academic study of open-source models; effect sizes vary by model and task.
- [Schulhoff et al., The Prompt Report: A Systematic Survey of Prompting Techniques](https://arxiv.org/abs/2406.06608v6), June 2024, revised February 2025. Academic survey; a taxonomy, with no ranking of what works best.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is Prompt Engineering?. **lowob**. Published September 21, 2026, updated December 23, 2026. [https://lowob.com/research/what-is-prompt-engineering/](https://lowob.com/research/what-is-prompt-engineering/)

BibTeX

```
@online{lowob2026whatispromptengineering,
  author  = {{lowob RESEARCH}},
  title   = {What Is Prompt Engineering?},
  organization = {lowob},
  date    = {2026-09-21},
  urldate = {2026-09-21},
  url     = {https://lowob.com/research/what-is-prompt-engineering/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected the update date, because this page already cited sources newer than the old one.
- Sep 21, 2026: First published.

## Next move

Pick one prompt your team uses every week, write four success criteria for it and run it against ten real past cases. That's short of the 20 to 30 you want in a full test set, but it's enough to show you the worst failure. Fix that one first, and record the change with its owner and date.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
