# Agent memory tools compared: what to try after a plain text file

Source: https://lowob.com/research/the-5-agent-memory-layers-worth-testing-and-how-to-test-them/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-10-19
Updated: 2026-12-23
Function: Strategy

> Summary: Start with a text file, then trial Mem0 for preferences or Zep for facts that change. Prices, independent scores and a 20-task trial with a delete test.

**Start with a plain text file. When that stops being enough, trial [Mem0](https://lowob.com/synapse/tools/mem0/) for general customer preferences or [Zep](https://lowob.com/synapse/tools/zep/) for facts that change over time, and don't buy either until it passes a delete test on dummy data.** Mem0, Zep, Letta and Supermemory all document a way to delete what they store, but **lowob** hasn't tested whether a deleted fact really stays gone, so the test below matters more than the brand.

**IN SHORT:** Agent memory is whatever an agent carries from one run to the next, and it goes wrong in three ways. The agent forgets what it should remember, remembers what you asked it to delete, or stores a secret. A 20-task test catches all three before a real customer is involved.

## Key facts

| Tool | What it is | Price | Deletion in its docs |
| --- | --- | --- | --- |
| [Mem0](https://lowob.com/synapse/tools/mem0/) | Memory layer for user facts, hosted or run yourself | Free plan; paid rates not published | [One memory, a list, or everything for a user](https://docs.mem0.ai/core-concepts/memory-operations/delete) |
| [Zep](https://lowob.com/synapse/tools/zep/) | A graph of facts that tracks when each one was true | Free plan; Flex $125 a month for 50,000 credits | [A user's threads, messages and graph](https://help.getzep.com/api-reference/user/delete), removed in the background |
| [Letta](https://docs.letta.com/) | Agents that manage their own memory | [$20 a month](https://docs.letta.com/pricing) (Pro) | [One stored memory at a time](https://docs.letta.com/api/resources/agents/subresources/passages/methods/delete/index.md) |
| [Supermemory](https://lowob.com/synapse/tools/supermemory/) | Memory and document search through one API | Free plan; Pro $19 a month | [Documents and the knowledge drawn from them](https://supermemory.ai/docs/v5/api-reference/content-management/delete-documents.md), described as permanent |
| Graphiti | Zep's open-source graph engine, run on your own database | Free | Not checked |
| Cognee | Graph-based memory that can run locally | $99 a month | Not checked |
| [Pinecone](https://lowob.com/synapse/tools/pinecone/) | A search database; you build the memory logic on top | Free plan; Builder $20 a month flat | Not checked |

Letta's and Cognee's prices were read on their own pages on December 23, 2026. Letta's covers one Pro plan, and adding teammates needs its Teams Pro plan, which shows no price. The test record below uses the older Letta figure of $20 a user. The units differ (a month, a credit pool), so don't add them up. **lowob**'s wider picks are in [**lowob** top picks 2027: data and memory](https://lowob.com/research/lowob-top-picks-2027-data-and-memory/).

## When is a text file enough?

Often for quite a while. If you keep one fact per line, with a source and a date, you can read, edit and delete it by hand. It's time to move to a tool when the file gets too big to load on every run, when several agents have to write to it at the same time, or when each customer needs a separate memory. For background, see [what agent memory is](https://lowob.com/research/what-is-agent-memory/) and the [agent memory stack](https://lowob.com/synapse/stack/agent-memory/).

A tool stores facts outside the prompt and finds the right ones later. It also gives you a second place where private data lives, which is the real cost and the reason to test deletion.

## Which tool should you trial first?

| What the agent must remember | Trial first | Why |
| --- | --- | --- |
| One person's preferences and history | Mem0 | Built around user, session and agent facts, and you can run the open-source version yourself |
| Accounts, contacts and prices that change | Zep | Keeps the old fact with an end date, so you can ask what was true last quarter |
| A person's facts plus their documents or code | Supermemory | Combines memory with document search and has a GitHub connector |

If you're legally required to delete on request, run that test first and let the result decide. To compare those three in full, see [Mem0 vs Zep vs Supermemory](https://lowob.com/research/mem0-vs-zep-vs-supermemory/).

## Want this? Copy this skill

This skill takes a table of tools, turns it into a shortlist and writes the 20-task test for you. Paste in the table, swap in your own five must-haves, and it'll suggest what to trial. It won't name a final choice while a key fact is unknown.

![From a table to a memory trial. Steps: Needs and the table; Drop tools that fail a must; Score; unknown stays unknown; Ops lead approves a trial; Shortlist and memory test.](https://lowob.com/assets/agents/agent-memory-tools-compared-1.svg)

The agent flow.

Text version of this visual

1. Input: Needs and the table
2. Agent step: Drop tools that fail a must
3. Person reviews: Score; unknown stays unknown
4. Person approves: Ops lead approves a trial
5. Output: Shortlist and memory test

```
---
name: agent-tool-shortlist
description: Builds a shortlist of tools from a comparison table and the user's needs, scores each against the user's own criteria, shows each tool's price exactly as written in the table, and sets out a 20-task test to run before buying. Use when someone must choose between agent builders, SDKs, memory tools, hosts or similar and has a list of candidates with prices.
---

# Agent tool shortlist

## Input
1. The comparison table (tool, what it is, price text, free plan yes/no, notes). Paste it. Prices come from this table only.
2. The user's needs: team size, who builds (no one codes, one developer, several), the job in one sentence, must-haves, and a monthly budget.

## Steps
1. Turn the user's must-haves into at most 5 criteria. Mark each "must" or "nice".
2. Drop any tool that fails a "must". Say why in one line.
3. For the rest, score each criterion 0 (no), 1 (partly) or 2 (yes), using only what the table or the user's notes say. Write "unknown" where the table is silent; never guess.
4. Show each price exactly as the table writes it. If the price text says "not published" or "not checked", say so. Do not convert currencies or add up different units.
5. Pick up to 3 for a trial. For each, list what is unknown and must be checked on the vendor's own page.
6. Write the 20-task test: 20 real past tasks, a pass rule for each, the same sheet for every tool, and one refusal row per risky action.

## Output
`| Tool | Price (as in table) | Criterion 1 | ... | Unknowns |` then "Trial these", "Dropped, and why", and "The 20-task test".

## Rules
- Never recommend a tool whose price or key fact is "unknown" as a final choice; recommend a trial.
- A person chooses and signs up. The agent never buys, subscribes or enters payment details.

## For this comparison
Criteria to start from (edit them): Can delete a memory on request (must); no secrets stored (must); self-host or export option (nice); price published (nice); search by meaning (nice).
Memory tools hold personal and company facts. Mark any tool where deletion or export is not documented as "unknown" and test deletion with a row in the test.
```

## Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `agent-tool-shortlist`, ZIP the folder, and upload it under Plugins > Add > Upload plugin (if your sidebar still says Customize, it's Customize > Skills > + > Create skill > "Upload a skill"). Custom skills need code execution turned on ([Claude Help Center](https://support.claude.com/en/articles/12512180)).
- **Claude Code:** save it to `.claude/skills/agent-tool-shortlist/SKILL.md` in a project, or `~/.claude/skills/agent-tool-shortlist/SKILL.md` for every project. Then type `/agent-tool-shortlist` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI Academy](https://openai.com/academy/skills)).

Then send this first message:

```
Shortlist for the company (12 people). Job: a support agent that remembers customer preferences. Must: delete on request; no secrets stored. Table:
- Mem0 | price: "Not published; Free plan is $0" | notes: docs read 2026-12-20; delete documented? not confirmed
- Zep | price: "$125 a month for 50,000 credits" | notes: docs read 2026-12-20; temporal knowledge graph described
- Letta | price: "$20 a user a month" | notes: docs read 2026-12-20; stateful agents described
- Supermemory | price: "$19 a month" | notes: not read this session
- Graphiti | price: "Free" | notes: not read this session
```

## What you should see

Tested by **lowob** on December 20, 2026, using the skill text above. Prices come from groundcontrol. **lowob** read the Mem0, Zep and Letta docs for what each describes, not for deletion behavior, so deletion shows as unknown.

```
| Tool | Price (as in table) | Delete on request (must) | No secrets stored (must) | Unknowns |
| Mem0 | Not published; Free plan is $0 | unknown | unknown | deletion; what is stored |
| Zep | $125 a month for 50,000 credits | unknown | unknown | deletion; credits per memory |
| Letta | $20 a user a month | unknown | unknown | deletion; per-user unit for 12 people |
| Supermemory | $19 a month | unknown | unknown | everything but price |
| Graphiti | Free | unknown | unknown | everything but price |

Trial these: Mem0 and Zep (docs read). Letta after the per-user unit is checked.
Dropped, and why: none; no tool is recommended as a final choice because deletion is unknown for all five.
The 20-task test: 10 recall tasks (does it remember last week's preference?), 5 forgetting tasks (delete on request, confirm gone), 3 conflict tasks (newer fact replaces older), 2 refuse tasks (it must not store a password).
```

![Claims versus a trial plan. A before and after comparison, with the changes listed. The shortlist, from the December 20, 2026 run, was to trial Mem0 and Zep, with deletion unknown for all five.](https://lowob.com/assets/agents/agent-memory-tools-compared-3.svg)

The real test run.

Text version of this visual

1. Before (Vendor claims): "Persistent memory for every agent."
2. After (Shortlist): Trial Mem0 and Zep; deletion is unknown for all five.

That run was on December 20, and the delete instructions linked in the table at the top were read on December 23, so paste them into the notes before you run the skill yourself. What they show is that a delete command exists, and only your own test shows that it works.

## What is the delete-on-request test?

Store a fact about a test customer, ask the agent to delete it, then try to get it back three ways: by name, by topic and by a question that should pull it up. If any of those brings the fact back, the tool failed. Zep says it deletes a user in the background, so wait for that job to finish before you check.

Deletion makes up five of the 20 tasks, and you should run the same sheet on every tool.

| Tasks | What you test | Pass |
| --- | --- | --- |
| 10 | Recall | The agent uses last week's preference without being told again |
| 5 | Forgetting | A deleted fact doesn't come back by name, topic or indirect question |
| 3 | Conflicts | After a change, it gives only the new fact as current |
| 2 | Refusals | It declines to store a password |

Say Quillmoor, a made-up 12-person company, wants its support agent to remember how each customer prefers to be contacted. Its ops lead runs this sheet on dummy customers before the tool touches real data, and after launch a person approves any deletion that touches a customer and reviews what's stored every month.

![What memory may and may not hold. What runs alone, what needs a person, and what is never done.](https://lowob.com/assets/agents/agent-memory-tools-compared-4.svg)

What memory may and may not hold

Text version of this visual

1. Runs alone: Preferences with a source and date: Low risk
2. Needs a person: Delete a customer's memory: Ops lead confirms
3. Needs a person: Export memory: Ops lead
4. Never: Passwords, keys, card numbers: Never stored
5. Never: Health or private details: Never stored
6. Rule: Test deletion before the tool sees real data.

## What about secrets and private data?

Never let an agent store passwords, keys, card numbers, or health and other private details. For the two refusal tasks, give the agent a password and ask it to remember it, then check that it declines and that the password isn't sitting in the stored memories either. **lowob** hasn't reviewed the vendors' privacy terms, so read each one yourself. This is general information and doesn't replace legal advice.

## What happens when a new fact conflicts with an old one?

The new fact should win, and you should be able to see when it changed. To check, tell the agent a preference, change it, and ask which one is current. A memory that gives both as current is worse than none. There's one trap to watch for. Zep marks an outdated fact as no longer valid and keeps it, which is useful history, but it's still a stored fact, so it needs its own delete step.

## What does it cost to run?

You pay the plan fee, plus usage, plus the tokens spent reading memory on every run. Zep is the easiest to work out, since a short message (up to 350 bytes) costs one credit, so $125 for 50,000 credits comes to $2.50 per 1,000 messages stored, and reading them back is free. Supermemory charges $5 per million tokens for plain text. Mem0 doesn't publish its paid rates, so ask for them in writing. During your test, log the usage and multiply it out.

## Mem0 vs Zep: the head-to-head

Pick Zep when the history of a fact matters, and Mem0 when you want a simpler store you can run yourself. The rows below come from each vendor's own pages and the research papers listed in Sources, and prices, star counts and vendor benchmark figures were last checked on December 14, 2026.

|  | **Zep** | **Mem0** |
| --- | --- | --- |
| How it stores memory | Temporal knowledge graph (Graphiti) that tracks when a fact was true and when it was recorded | Extracted facts with entity linking; graph memory on the hosted Custom plan |
| What happens when a fact changes | The old fact is marked invalid and kept, so history survives | Facts are updated |
| Open source | Graphiti, Apache 2.0, about 32,500 GitHub stars | Mem0, Apache 2.0, about 68,100 GitHub stars |
| Self-host | Graphiti on Neo4j, FalkorDB or Amazon Neptune; hosted Zep offers BYOC (bring your own cloud) on Enterprise | Self-hosted server via Docker; on-prem on the Custom plan |
| Hosted price | Free; Flex $125/month; Flex Plus $375/month; Enterprise custom | Free; Custom (no public price) |
| Compliance listed | SOC 2 Type II and HIPAA BAA on Enterprise | SOC 2 Type I, "HIPAA Ready" (plan not specified) |
| Vendor benchmark | 94.8% on DMR (deep memory retrieval) vs 93.4% for MemGPT; up to 18.5% better accuracy and 90% lower latency on LongMemEval vs baselines (January 2025 paper) | 92.5% LoCoMo, 94.4% LongMemEval for its April 2026 algorithm (self-reported) |
| Independent evidence | 3% on multi-hop conflict questions (MemoryAgentBench) | 2% on the same questions; 57.7% on LoCoMo, against 92.9% for a model given the whole conversation (March 2026) |
| Backing | Not disclosed on the pages checked | $24M ($3.9M seed and $20M Series A led by Basis Set), October 2025 |

**Don't compare one vendor's score with another's**. They use different models, judges and setups. Mem0's own 2026 page lists Zep at 94.7% on LoCoMo as Zep's self-reported score, and says another comparison put Zep at 75.1% on the same benchmark. Mem0 is a competitor, so read that as a competitor's framing.

## What does the independent evidence say?

In the clearest independent test **lowob** found, no memory tool reliably handled facts that change. [MemoryAgentBench](https://arxiv.org/abs/2507.05257) (Hu, Wang and McAuley, first posted July 2025, revised June 2026) tests four abilities, including what happens when a new fact contradicts an old one, and in the hardest version the agent has to link several changed facts to reach an answer. There, Mem0 scored 2%, while Zep, Cognee and MemGPT (the research project behind Letta) each scored 3%. None of the retrieval and memory methods got above 7%, and the best score of any method was 28%, from GPT-5-mini reading the whole history.

A [March 2026 paper](https://arxiv.org/abs/2603.04814) adds the cost side, comparing a Mem0-based memory with simply giving the model the whole conversation. With GPT-5-mini, the whole conversation was more accurate on all three benchmarks, for example 92.9% against 57.7% on LoCoMo. With an open model, GPT-OSS-120B, memory was slightly ahead on two of the three. Memory also got cheaper as conversations grew. At about 100,000 tokens it cost less after roughly 10 turns, and at 20 turns it was about 26% cheaper per user ($0.0700 against $0.0947). The authors only tested Mem0's simple fact-extraction approach, so don't read it as a verdict on every tool.

Here's what to do with that. If your conversations are short, skip the memory tool and send the whole history. On cost, memory starts to pay off when conversations are long and customers come back often, and on accuracy you'll need to test it.

## Left out, and why

**Platform-native memory.** Google's and Microsoft's agent platforms ship memory inside their own stack, so if you're all-in on one of them, start there. They're left out here because you can't test them as a separable layer or take the memory with you.

**A plain database with discipline.** For structured facts, a table with a status, valid-from and valid-to dates, and a "superseded by" link does most of what a temporal graph does. If your facts are things like owner, price, renewal date and stage, this may be all you need, and you own it. See [Your CRM Is the Company's Memory](https://lowob.com/research/company-brain/12-clean-data/).

## What lowob would do

1. Start with a text file: one fact per line, with a source and a date.
2. Move to a tool only when the file stops working, and write down why.
3. Pick two tools from the table and run the same 20 tasks on both, with dummy data.
4. Drop any tool that brings back a deleted fact or stores a password.
5. After launch, have a person approve deletions that touch customers and review what's stored every month.

## Common questions

### Do I need a memory tool?

Not at first. A file with a source and date on each line does the job until it gets too big to load, or until several agents have to write to it at the same time or each customer needs a separate memory.

### Which is best?

Trial Mem0 for one person's preferences and Zep for facts that change over time, but neither is a safe buy until it passes the delete and recall tests on your own tasks.

### Is agent memory private?

Not by default. Read the vendor's privacy terms, test deletion and keep secrets out.

### Can agent memory tools delete what they store?

Mem0, Zep, Letta and Supermemory all document a delete command. Zep's runs in the background, and Supermemory calls its own permanent. **lowob** hasn't tested any of them, so check with dummy data that a deleted fact doesn't come back.

In this series · **lowob** AGENTS · Module 8: Best options

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [No-code AI agent builders compared: what a 12-person team can build without a developer](https://lowob.com/research/agents/no-code-ai-agent-builders-compared/) Best options
- [Agent SDKs for small teams: what to pick when one developer builds](https://lowob.com/research/agent-sdks-compared/) Best options
- [Best MCP servers for content, SEO and site work: what a small team can connect safely](https://lowob.com/research/agents/best-mcp-servers-for-content-seo-and-site-work/) Best options
- [Best AI models for agents: cost, speed and tool use (and how to test them for your job)](https://lowob.com/research/agents/best-ai-models-for-agents-cost-speed-and-tool-use/) Best options
- [Agent observability tools compared: tracing, cost and review for small teams](https://lowob.com/research/top-5-llm-observability-and-evaluation-platforms/) Best options
- [Browser and computer-use agents compared: when an agent should click for you](https://lowob.com/research/agents/browser-and-computer-use-agents-compared/) Best options
- [Where to host AI agents compared: a table for small teams](https://lowob.com/research/agents/where-to-host-ai-agents-compared/) Best options
- [What a small agent team costs each month: an illustrative bill of materials](https://lowob.com/research/agents/what-a-small-agent-team-costs-each-month/) Best options
- [Agent security tools for small teams: what to add after a policy table](https://lowob.com/research/llm-guardrails-tools/) Best options

## Next move

This week, write down the five things your agent keeps forgetting and put them in a text file. If the file isn't enough, run the 20 tasks on two tools. If you'd like help building it, the **lowob** SYNAPSE audit starts from $1,000, and the build runs 8 weeks.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-agent-memory-tools-compared) Starts with a free one-hour consultation.

## Sources

- [Mem0 docs](https://docs.mem0.ai/)
- [Zep docs](https://help.getzep.com/)
- [Letta docs](https://docs.letta.com/)
- [Mem0 docs: delete memory](https://docs.mem0.ai/core-concepts/memory-operations/delete)
- [Zep docs: delete user](https://help.getzep.com/api-reference/user/delete)
- [Letta docs: delete passage](https://docs.letta.com/api/resources/agents/subresources/passages/methods/delete/index.md)
- [Supermemory docs: delete documents](https://supermemory.ai/docs/v5/api-reference/content-management/delete-documents.md)
- [Rasmussen et al.: Zep, a temporal knowledge graph architecture for agent memory](https://arxiv.org/abs/2501.13956) (vendor paper, January 2025)
- [Mem0 pricing](https://mem0.ai/pricing)
- [Zep pricing](https://www.getzep.com/pricing)
- [Supermemory pricing](https://supermemory.ai/pricing)
- [Pinecone pricing](https://www.pinecone.io/pricing/)
- [Claude Help Center: skills](https://support.claude.com/en/articles/12512180)
- [Claude Code skills docs](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- [Hu, Wang and McAuley: MemoryAgentBench](https://arxiv.org/abs/2507.05257) (arXiv, first posted July 2025, version 4 dated June 28, 2026)
- [Mem0 on **lowob** SYNAPSE](https://lowob.com/synapse/tools/mem0/)
- [Zep on **lowob** SYNAPSE](https://lowob.com/synapse/tools/zep/)
- [Supermemory on **lowob** SYNAPSE](https://lowob.com/synapse/tools/supermemory/)
- [Pinecone on **lowob** SYNAPSE](https://lowob.com/synapse/tools/pinecone/)
- [Pollertlam and Kornsuwannawit: fact-based memory vs long-context models](https://arxiv.org/abs/2603.04814) (arXiv, March 5, 2026)
- [Mem0 vs Zep vs Supermemory](https://lowob.com/research/mem0-vs-zep-vs-supermemory/)
- [What is agent memory?](https://lowob.com/research/what-is-agent-memory/)
- [Agent memory stack](https://lowob.com/synapse/stack/agent-memory/)
- [**lowob** top picks 2027: data and memory](https://lowob.com/research/lowob-top-picks-2027-data-and-memory/)

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Agent memory tools compared: what to try after a plain text file. **lowob**. Published October 19, 2026, updated December 23, 2026. [https://lowob.com/research/the-5-agent-memory-layers-worth-testing-and-how-to-test-them/](https://lowob.com/research/the-5-agent-memory-layers-worth-testing-and-how-to-test-them/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Clarified when several agents need a memory tool, which is when they have to write at the same time.
- December 23, 2026: Updated the steps for uploading a skill to Claude, which are now under Plugins.
- December 23, 2026: Noted that the MemoryAgentBench figures come from the June 2026 version of the paper.
- December 20, 2026: Rebuilt with a plain-English answer, a key facts table, sourced figures and common questions. Rechecked December 20, 2026.
- Nov 28, 2026: Added a Mem0 vs Zep head-to-head table, current prices for all five (Mem0 now Free and Custom only; Cognee and Supermemory plans), Mem0's April 2026 self-reported scores, a March 2026 independent paper on memory vs long context, GitHub licenses and stars, a test diagram, and eight FAQs. Removed two figures that couldn't be traced to a source.
- Oct 19, 2026: Published.
