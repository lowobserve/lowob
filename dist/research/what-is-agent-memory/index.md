# What Is Agent Memory?

Source: https://lowob.com/research/what-is-agent-memory/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-07-22
Updated: 2026-12-24
Function: Strategy

> Summary: Agent memory is what lets an AI agent carry facts, past interactions and rules from one task or session to the next. The four types, their limits and a test.

Agent memory is the mechanism that lets an AI agent carry information from one step, task or session to the next, such as facts about customers, what happened in earlier conversations, and the rules for doing a job. Short-term memory lasts for one conversation and is now built into most platforms. Long-term memory persists across sessions, and that's where products differ. It's useful, but it isn't the same as a company's record of decisions, and it can go wrong when facts have changed.

## What agent memory means

A language model has no memory between calls, so everything it knows about the current task has to be placed in front of it each time. Agent memory is the software that decides what to keep, where to store it and what to bring back.

A widely cited framework is CoALA (Cognitive Architectures for Language Agents), from Princeton researchers Sumers, Yao, Narasimhan and Griffiths, published in Transactions on Machine Learning Research in 2024. It borrows four categories from cognitive science.

| Type | What it holds | Commercial example | Main risk |
| --- | --- | --- | --- |
| Working | The active task: inputs, retrieved material, goals | The account brief being drafted now | Overloaded context, slow and costly |
| Episodic | Past interactions and actions | Last quarter's emails with this buyer | Old episodes treated as current |
| Semantic | Facts about the world and the company | "This client renews in March" | Facts that changed but were not updated |
| Procedural | Rules and instructions for a task | "Discounts above 10% need finance approval" | Rules edited silently, with no history |

LangChain's documentation for its LangGraph framework uses a simpler split. Short-term memory is thread-scoped and remembers interactions within a single conversation, while long-term memory is stored in namespaces and recalled across any thread. It also describes two ways of writing memories. You can write them in the "hot path", during the response, which adds latency, or in the background as a separate task, which raises the question of when to run it.

## Why it matters for a commercial team

Memory is now a product category. On September 9, 2026 [CMSWire reported](https://www.cmswire.com/customer-experience/writer-launches-enterprise-brain-to-unify-ai-agent-context/) that WRITER's team-level Agent Memory, which retains decisions and preferences across sessions, was generally available, and specialist memory layers sell the same capability to teams building their own agents.

The evidence on long-term recall is weaker than the marketing. LongMemEval, a 500-question benchmark published in 2024 and presented at ICLR 2025, tests five abilities: information extraction, multi-session reasoning, temporal reasoning, knowledge updates and abstention. Its authors found an accuracy drop of about 30% for commercial chat assistants and long-context models across sustained interactions. If you're on a sales team, knowledge updates are the one that matters most, because prices, contacts, owners and terms change constantly.

That's why memory and the decision record should stay separate. Memory helps an agent pick up where it left off, and the record says what the company decided, why, and what has since superseded it. If an agent's memory says one discount ceiling and the record says another, the record should win, and the conflict should be flagged to a person.

## How to evaluate a memory layer

**lowob** hasn't found independent testing that shows any memory layer improving agents on long tasks, and in the clearest independent test it did find, no memory tool reliably handled facts that change. The scores are in the [comparison of five memory layers](https://lowob.com/research/the-5-agent-memory-layers-worth-testing-and-how-to-test-them/). So treat vendor benchmark scores as claims. You'll learn more from a short test on your own data.

1. Write 50 questions from your own commercial history: 20 lookups, 20 "how did this change?" questions, and 10 that assume something you have since reversed.
2. Run the same agent and model with no memory layer, then with each candidate.
3. Score correctness, and separately score how often the agent corrects the false premise.
4. Ask each vendor for its benchmark harness. The score alone proves little.

Check two more things alongside the score. Can every memory be traced to a source and exported? And are old facts marked as superseded, with a date, and not just overwritten? For a mid-size team, a plain database with status fields, validity dates and supersession links is often enough.

## What lowob would do

- **Use what's built in for short-term memory.** Most platforms provide it within a conversation.
- **Be careful with long-term memory.** The LongMemEval benchmark found accuracy dropped about 30% over sustained interactions, and changed facts are one of the five things it tests.
- **Memory is not the record.** When they disagree, the decision record wins and a person is told.
- **Test before buying.** Run fifty questions from your own history against a no-memory baseline.

## Common questions

### What is memory in AI agents?

Memory in AI agents is the mechanism that stores information from earlier steps or sessions and brings the relevant parts back into the model's context, so an agent can continue work without being told everything again.

### What is the difference between short-term and long-term agent memory?

Short-term memory lasts for one conversation or thread, while long-term memory persists across sessions and has to be deliberately written, stored and retrieved.

### What are episodic, semantic and procedural memory in AI agents?

Episodic memory holds past interactions, semantic memory holds facts, and procedural memory holds the rules and instructions for doing a task. The split comes from the CoALA framework.

### Do we need a separate memory layer for our AI agents?

Not always. Platform-native memory covers single conversations, and for long-term facts you should first test a candidate against a no-memory baseline on your own data. A well-structured database is often enough.

## Sources and notes

- [Sumers, Yao, Narasimhan and Griffiths, Cognitive Architectures for Language Agents](https://arxiv.org/pdf/2309.02427), TMLR, 2024. Academic framework.
- [Wu et al., LongMemEval: Benchmarking Chat Assistants on Long-Term Interactive Memory](https://arxiv.org/abs/2410.10813v2), October 2024, revised March 2025. Academic benchmark; not an enterprise product test.
- [LangChain documentation, Memory overview](https://docs.langchain.com/oss/python/concepts/memory). Vendor documentation.
- [CMSWire, WRITER launches Enterprise Brain to unify AI agent context](https://www.cmswire.com/customer-experience/writer-launches-enterprise-brain-to-unify-ai-agent-context/), September 2026. Vendor announcement, reported.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is Agent Memory?. **lowob**. Published July 22, 2026, updated December 24, 2026. [https://lowob.com/research/what-is-agent-memory/](https://lowob.com/research/what-is-agent-memory/)

BibTeX

```
@online{lowob2026whatisagentmemory,
  author  = {{lowob RESEARCH}},
  title   = {What Is Agent Memory?},
  organization = {lowob},
  date    = {2026-07-22},
  urldate = {2026-07-22},
  url     = {https://lowob.com/research/what-is-agent-memory/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Added and linked the independent test result on facts that change.
- December 23, 2026: Dated the WRITER Agent Memory launch to September 9, 2026 and limited the benchmark claim to LongMemEval.
- Jul 22, 2026: First published.

## Next move

Write ten "how did this change?" questions about your largest accounts, such as who owns the relationship now and what the current price is, and ask your assistant. Where it gets them wrong, you've found the places memory needs a record behind it.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
