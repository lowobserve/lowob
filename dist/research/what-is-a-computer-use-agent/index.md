# What Is a Computer-Use Agent?

Source: https://lowob.com/research/what-is-a-computer-use-agent/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-09-26
Updated: 2026-12-23
Function: Strategy

> Summary: A computer-use agent is AI that operates software through screenshots, clicks and keystrokes. Where it helps, how reliable it is, and the controls it needs.

A computer-use agent is an AI agent that works software the way you do: it looks at a screenshot, then clicks, types and scrolls. Use one only when a system has no API or connector (a direct way for software to talk to software), because it's slower, less reliable and easier to trick than an agent that works through one. The best models now score above the human figure on short test tasks, but they still fail most long ones. In OSWorld 2.0, published in June 2026, the best model fully finished 20.6% of jobs that take a person about 1.6 hours. So give it a separate machine and minimal access, and have a person confirm anything with real consequences.

## What a computer-use agent means

Most agents act through [function calls](https://lowob.com/research/what-is-function-calling/), which are structured requests to an API, a database or an [MCP](https://lowob.com/research/what-is-the-model-context-protocol/) server. A computer-use agent acts through the screen. Microsoft's documentation describes the loop in three stages, where Perception captures a screenshot, Reasoning judges the current state against the goal, and Action clicks, types or scrolls. It goes round until the task is done or needs a person.

Anthropic's documentation is explicit that the model never touches the machine. The application receives the model's requests, translates them into actions in its own computing environment, captures screenshots and returns them. The available actions include taking a screenshot, zooming, clicking, dragging, scrolling, typing and pressing keys.

|  | API-based agent | Computer-use agent | RPA robot |
| --- | --- | --- | --- |
| How it acts | Structured calls to APIs and tools | Clicks and keystrokes chosen from screenshots | Scripted clicks and keystrokes |
| Needs an API | Yes | No | No |
| When a screen changes | Not affected | Often copes, by reading the new screen | Usually breaks |
| Speed | Fast | Slow | Fast |
| Predictability | High | Low to medium | High |
| Main risk | Excessive permissions | Instructions hidden on screen; wrong clicks | Silent failure after a layout change |

## Why it matters for a commercial team

What makes them appealing is how far they can reach. Many commercial teams still depend on systems with no usable API, such as a partner portal or an old quoting tool, and Microsoft describes computer use as "especially useful in scenarios where APIs aren't available". Unlike [robotic process automation](https://lowob.com/research/what-is-robotic-process-automation/), it can cope with a button that has moved.

Computer-use agents are good at short tasks now and still weak at long ones. The usual test is OSWorld, which gives an agent tasks in real operating systems and applications. The first version had 369 of them, OSWorld-Verified is a later revision, and OSWorld 2.0 has 108 longer jobs.

| Test and agent | Date | Agent result | Human result |
| --- | --- | --- | --- |
| OSWorld, best model at launch | April 2024 | 12.24% | 72.36% |
| OSWorld, OpenAI's Computer-Using Agent | January 2025 | 38.1% (OpenAI's figure) | 72.4% |
| OSWorld-Verified, GPT-5.4 | March 2026 | 75.0% ([OpenAI's figure](https://openai.com/index/introducing-gpt-5-4/)) | 72.4% |
| OSWorld 2.0, Claude Opus 4.8 | June 2026 | 20.6% fully finished; 54.8% with partial credit | About 1.6 hours a job (median) |

Read the last row before you plan a project. The OSWorld 2.0 authors found that agents lose track of constraints, miss information that arrives partway through, guess when they should ask, and skip checking their work. Those are the habits that hurt in a long commercial task.

Newer models score higher. Anthropic reports 81.8% on OSWorld 2.1 for [Claude Opus 5.5](https://lowob.com/research/claude-opus-5-5/), released in September 2026. That's the maker's own number on a different version of the test, so don't set it beside the 20.6%. No public benchmark uses your own screens, which is why a pilot matters.

The providers' own lists of limitations say much the same. Anthropic warns that the model "might make mistakes or hallucinate when outputting specific coordinates", that reliability may be lower in niche applications, and that it may be too slow compared with a person. Microsoft notes its tool can struggle with dropdowns, date pickers and custom widgets, and "might repeat actions or get stuck". In OpenAI's own examples, one text-editing task succeeded 4 times in 10.

It's expensive in tokens too. Anthropic's pricing page, accessed November 16, 2026, lists about 4,520 tokens of overhead for its computer-use toolset definition, and that's before any screenshots are added.

**Where the products stand.** Anthropic's current computer-use toolset needs no beta header, the extra setting its older versions still require. It runs on Claude Fable 5.2, Opus 5.6, Sonnet 5.6 and Haiku 5.5, among others.

Microsoft offers computer use inside Copilot Studio, on a Windows machine you set up. [Its documentation](https://learn.microsoft.com/en-us/microsoft-copilot-studio/computer-use), updated December 4, 2026, lists OpenAI's Computer-Using Agent, GPT-6 Sol and Claude Sonnet 4.5 as generally available there, and Claude Sonnet 4.6 and Opus 4.6 as experimental. Each step uses 5 Copilot Credits on a standard model and 15 on a premium one, so a four-step run costs 20 or 60 credits.

Security is the bigger issue. A computer-use agent reads everything on screen, including text that other people put there. Anthropic's documentation states that instructions on webpages or in images "might override your instructions". It now scans screenshots with classifiers for [prompt injection](https://lowob.com/research/what-is-prompt-injection/), but says its other precautions remain important. Microsoft warns that pauses for clarification "might not trigger in every situation where a person would want a pause", and that they should not be relied on as a fail-safe.

This is why **lowob** gives computer use little [autonomy](https://lowob.com/research/what-is-an-ai-autonomy-level/), on a scale where 0 answers, 1 drafts and 2 acts only with a person's approval. Reading a portal and drafting what it found is level 0 or 1. Submitting an order, a form or a message has consequences, so it sits at level 2 at most, with a named person approving each one. The makers draw similar lines. OpenAI's agent asked for confirmation before submitting orders or sending email and declined banking transactions. Anthropic advises confirmation before financial transactions or agreeing to terms of service.

## How to pilot one safely

| Control | What it means in practice |
| --- | --- |
| Isolated machine | A dedicated virtual machine or container, never a person's own laptop |
| Least-privilege account | Its own login, read-only where possible; see [agent identity](https://lowob.com/research/what-is-agent-identity/) |
| No credentials in reach | Anthropic advises against giving the model login details |
| Domain allowlist | Only the sites the task needs. In Copilot Studio this is off until you turn it on |
| Approval before submit | A person confirms every form, order or message at an [approval gate](https://lowob.com/research/what-is-an-approval-gate/) |
| Logs and screenshots kept | Every action reviewable after the run |
| API first | If an API or connector exists, use it instead |

Start with a read-only task, such as collecting order status from a partner portal into a draft summary.

## What lowob would do

- **Look for an API or connector first.** If one exists, use it. It's faster, cheaper to run and easier to control.
- **Start with one short, read-only job.** Short tasks are where these agents score well, and reading can't send anything by mistake.
- **Treat everything on the screen as untrusted.** A web page or an image can carry instructions aimed at the agent.
- **Isolate it and gate its actions.** Give it a separate machine and its own login, and have a named person approve every submission.

## Common questions

### What is the difference between a computer-use agent and RPA?

RPA follows a recorded script and breaks when a screen changes. A computer-use agent decides each step from a screenshot, which means it adapts to changes but is slower and less predictable.

### How accurate are computer-use agents?

It depends on the length of the task. OpenAI reported 75.0% on OSWorld-Verified for GPT-5.4 in March 2026, above the 72.4% human baseline. On OSWorld 2.0, with jobs that take a person about 1.6 hours, the best model in the June 2026 paper fully finished 20.6%. Test on your own tasks.

### Is it safe to let an AI agent use my computer?

Not on the computer you work on. Providers advise a dedicated virtual machine with minimal privileges, no stored credentials, a list of allowed sites and human confirmation for consequential actions.

### When should I use computer use instead of an API?

Only when no API or connector exists and the task can't wait for one. Where there is an API, it's faster, uses fewer tokens and is easier to control.

## Sources and notes

- [Xie et al., OSWorld: Benchmarking Multimodal Agents for Open-Ended Tasks in Real Computer Environments](https://arxiv.org/abs/2404.07972), April 2024. Academic benchmark; scores reflect models available at publication.
- [OpenAI, Computer-Using Agent](https://openai.com/index/computer-using-agent/), January 23, 2025. Vendor-reported benchmark results.
- [Anthropic, Computer use tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool), accessed November 2026. Vendor documentation. The current toolset needs no beta header; the two older versions are labeled beta.
- [Microsoft, FAQ for computer use in Copilot Studio](https://learn.microsoft.com/en-us/microsoft-copilot-studio/faqs-computer-use), accessed November 2026. Vendor documentation.
- [Anthropic, Pricing (Claude API documentation)](https://platform.claude.com/docs/en/about-claude/pricing), accessed November 16, 2026. Vendor list prices and token overheads; change often.
- [Yuan et al., OSWorld 2.0: Benchmarking Computer Use Agents on Long-Horizon Real-World Tasks](https://arxiv.org/abs/2606.29537), June 2026. Academic benchmark of 108 jobs.
- [OpenAI: Introducing GPT-5.4](https://openai.com/index/introducing-gpt-5-4/), March 2026. The maker's own OSWorld-Verified score, beside a human figure of 72.4%.
- [Microsoft, Computer use in Copilot Studio](https://learn.microsoft.com/en-us/microsoft-copilot-studio/computer-use), updated December 4, 2026. Vendor documentation; model list and credit rates.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is a Computer-Use Agent?. **lowob**. Published September 26, 2026, updated December 23, 2026. [https://lowob.com/research/what-is-a-computer-use-agent/](https://lowob.com/research/what-is-a-computer-use-agent/)

BibTeX

```
@online{lowob2026whatisacomputeruseagent,
  author  = {{lowob RESEARCH}},
  title   = {What Is a Computer-Use Agent?},
  organization = {lowob},
  date    = {2026-09-26},
  urldate = {2026-09-26},
  url     = {https://lowob.com/research/what-is-a-computer-use-agent/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected the update date, because this page already cited sources newer than the old one.
- Sep 26, 2026: First published.

## Next move

List the systems your commercial team uses that have no API or connector. For the one used most, run a computer-use agent read-only on a separate virtual machine for a week, and compare its summaries with a person's.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
