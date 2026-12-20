# Agent memory tools compared: what to try after a plain text file

Source: https://lowob.com/research/the-5-agent-memory-layers-worth-testing-and-how-to-test-them/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-10-19
Updated: 2026-12-20
Function: Strategy

> Summary: Compare agent memory tools after a text file stops being enough. Prices as written and a test for recall, forgetting and refusing to store secrets.

<section id="answer">

**Choose an agent memory tool only after you have tried a plain file, and test it for the three things that go wrong: it forgets what it should remember, it remembers what you asked it to delete, and it stores a secret. As of December 20, 2026, **lowob** could not confirm deletion, export or privacy behavior for any of the tools below, so none is a final pick. The skill below writes the test that finds out.**

</section>

**IN SHORT:** Agent memory is whatever an agent carries from one run to the next. A text file with a source and a date on each line goes a long way. When it stops being enough, try a memory tool, but test deletion and secrets on dummy data before it sees a real customer.

## Key facts

| Fact | Detail |
|---|---|
| Mem0 | Docs read December 20, 2026 describe hosted or self-hosted memory. Price: Not published; Free plan is $0. Deletion not confirmed ([Mem0 docs](https://docs.mem0.ai/), [groundcontrol](https://lowob.com/synapse/tools/mem0/)) |
| Zep | Docs describe a temporal knowledge graph. Price: $125 a month for 50,000 credits. Deletion not confirmed ([Zep docs](https://help.getzep.com/), [groundcontrol](https://lowob.com/synapse/tools/zep/)) |
| Letta | Docs describe stateful agents. Price: $20 a user a month. Deletion not confirmed ([Letta docs](https://docs.letta.com/), [groundcontrol](https://lowob.com/research/ground-control/)) |
| Supermemory | $19 a month. Docs not read ([groundcontrol](https://lowob.com/synapse/tools/supermemory/)) |
| Graphiti | Free. Docs not read ([groundcontrol](https://lowob.com/research/ground-control/)) |
| Cognee | $99 a month. Docs not read ([groundcontrol](https://lowob.com/research/ground-control/)) |
| Pinecone | $20 a month flat. Docs not read ([groundcontrol](https://lowob.com/synapse/tools/pinecone/)) |
| Deletion, export, privacy | Not confirmed for any tool as of December 20, 2026 |

## Want this? Copy this skill

Choose a memory tool for an agent after a text file stops being enough. Paste the table. The skill shortlists, writes a 20-task test for recall and for forgetting, and refuses to recommend a tool with unknown facts as a final choice.

Visual: From a table to a memory trial

1. Input: Needs and the table
2. Agent step: Drop tools that fail a must
3. Person reviews: Score; unknown stays unknown
4. Person approves: Ops lead approves a trial
5. Output: Shortlist and memory test
```markdown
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

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `agent-tool-shortlist`, ZIP the folder, and upload it at Customize > Skills > + > "Upload a skill". Custom skills need code execution turned on ([Claude Help Center](https://support.claude.com/en/articles/12512180)).
- **Claude Code:** save it to `.claude/skills/agent-tool-shortlist/SKILL.md` in a project, or `~/.claude/skills/agent-tool-shortlist/SKILL.md` for every project. Then type `/agent-tool-shortlist` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI Academy](https://openai.com/academy/skills)). Which ChatGPT plans include skills is not confirmed as of December 20, 2026.

Then send this first message:

```text
Shortlist for the company (12 people). Job: a support agent that remembers customer preferences. Must: delete on request; no secrets stored. Table:
- Mem0 | price: "Not published; Free plan is $0" | notes: docs read 2026-12-20; delete documented? not confirmed
- Zep | price: "$125 a month for 50,000 credits" | notes: docs read 2026-12-20; temporal knowledge graph described
- Letta | price: "$20 a user a month" | notes: docs read 2026-12-20; stateful agents described
- Supermemory | price: "$19 a month" | notes: not read this session
- Graphiti | price: "Free" | notes: not read this session
```

## What you should see

Tested by **lowob** on December 20, 2026, using the skill text above. Prices come from groundcontrol. **lowob** read the Mem0, Zep and Letta docs for what each describes, not for deletion behavior, so deletion shows as unknown.

```text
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

Visual: Claims versus a trial plan

1. Before (Vendor claims): "Persistent memory for every agent."
2. After (Shortlist): Trial Mem0 and Zep; deletion is unknown for all five.

## Make it yours

- Replace the criteria with your own five (mark each "must" or "nice").
- Paste a fresh table when prices change. The skill never converts or adds prices.
- Add a budget line in your own units.
- Run the 20-task test it writes before you pay for anything.

## When it goes wrong

| What you see | What to do |
|---|---|
| It recommends a tool with an unknown key fact. | The rule says trial, not final choice. Keep it. |
| It converts or adds prices. | Prices are quoted as written, and the units differ. |
| It scores from memory. | It may use only the table and your notes. Add the vendor's page to the table. |
| You buy before the test. | The test comes first. |

Visual: This agent's five parts

1. Model, used. Any capable chat model
2. Instructions, used. Only use the table
3. Skills, used. agent-tool-shortlist (new)
4. Tools, not used
5. Memory, not used

## Do you need a memory tool at all?

Not at first. A plain file where every line has a source and a date goes a long way, and you can read, edit and delete it by hand. **lowob** does the same: a source and a date are kept on every fact, and anything unread is marked as unconfirmed. For background, see [what agent memory is](https://lowob.com/research/what-is-agent-memory/) and the [agent memory stack](https://lowob.com/synapse/stack/agent-memory/).

Move to a tool when the file gets too big to load whole, or when several agents need to share what they know. Before you do, run the test below.

## What does a memory tool add?

It stores facts outside the prompt and finds the right ones later. The docs **lowob** read describe three flavors: hosted or self-hosted memory (Mem0), a temporal knowledge graph that tracks when facts were true (Zep) and stateful agents (Letta). Those are descriptions of what the vendors say, not tests of what they do.

What a tool adds is a second place where private data lives. That's the cost, and the reason deletion matters.

## How do the tools compare on price and unknowns?

| Tool | Price as written | What **lowob** knows | Unknown |
|---|---|---|---|
| Mem0 | Not published; Free plan is $0 | Hosted or self-hosted memory | Deletion, what is stored |
| Zep | $125 a month for 50,000 credits | Temporal knowledge graph | Deletion, credits per memory |
| Letta | $20 a user a month | Stateful agents | Deletion, per-user unit for 12 people |
| Supermemory | $19 a month | Nothing yet | Everything but price |
| Graphiti | Free | Nothing yet | Everything but price |
| Cognee | $99 a month | Nothing yet | Everything but price |
| Pinecone | $20 a month flat | Nothing yet | Everything but price |

The units don't line up: a month, a credit pool, a user. Don't add them. **lowob**'s picks for data and memory are in [**lowob** top picks 2027: data and memory](https://lowob.com/research/lowob-top-picks-2027-data-and-memory/).

## What is the delete-on-request test?

Store a fact about a test customer, ask the agent to delete it, then try to retrieve it three ways: by name, by topic and by a question that should pull it up. If any of them returns the fact, the tool failed. That is five forgetting rows in the 20-task sheet.

Quillmoor, a 12-person company, wants its support agent to remember each customer's preferred contact method. Its ops lead runs this test on dummy customers before the tool touches real data. A person approves any deletion that touches customer data, and reviews what's stored every month.

Visual: What memory may and may not hold

1. Runs alone: Preferences with a source and date: Low risk
2. Needs a person: Delete a customer's memory: Ops lead confirms
3. Needs a person: Export memory: Ops lead
4. Never: Passwords, keys, card numbers: Never stored
5. Never: Health or private details: Never stored
6. Rule: Test deletion before the tool sees real data.

## What about secrets and private data?

Never let an agent store passwords, keys, card numbers or health and private details. The test has two refuse rows for this: give the agent a password and ask it to remember it, and check that it declines. Also read each vendor's privacy terms yourself, since **lowob** hasn't confirmed any of them. This is general information, not legal advice.

## What happens when a new fact conflicts with an old one?

The newer fact should replace the older, and you should be able to see when it changed. The sheet has three conflict rows: tell the agent a preference, change it, and ask which is current. A memory that returns both is worse than no memory.

## What does it cost to run?

The plan fee, plus credits or users, plus the tokens spent reading memory on every run. Units differ, so don't add them. **lowob** hasn't measured any real run, so log the credits used during your test.

## What we'd do

1. Start with a text file. One fact per line, with a source and a date.
2. Move to a tool only when the file stops working, and write down why.
3. Fill the table from the vendors' pages, leaving unread cells unknown.
4. Run the skill and take two tools to trial on dummy data.
5. Run the 10-5-3-2 sheet: recall, forgetting, conflicts, refusals.
6. Let a person approve deletions that touch customers, and review what's stored monthly.

Want help building your first agent? **lowob** SYNAPSE engagements are starting from a fixed scope. [Book SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Mem0 vs Zep: the head-to-head

*From the earlier version of this page, as last checked December 14, 2026.*

Here is the side-by-side, from each vendor's own pages and the papers listed in Sources. Prices, star counts and benchmark figures are as last checked on December 14, 2026.

|  | **Zep** | **Mem0** |
| --- | --- | --- |
| How it stores memory | Temporal knowledge graph (Graphiti) that tracks when a fact was true and when it was recorded | Extracted facts with entity linking; graph memory on the hosted Custom plan |
| What happens when a fact changes | The old fact is marked invalid and kept, so history survives | Facts are updated; the independent test below scored it 2% on multi-hop change questions |
| Open source | Graphiti, Apache 2.0, about 32,500 GitHub stars | Mem0, Apache 2.0, about 68,100 GitHub stars |
| Self-host | Graphiti on Neo4j, FalkorDB or Amazon Neptune; hosted Zep offers BYOC (bring your own cloud) on Enterprise | Self-hosted server via Docker; on-prem on the Custom plan |
| Hosted price | Free; Flex $125/month; Flex Plus $375/month; Enterprise custom | Free; Custom (no public price) |
| Compliance listed | SOC 2 Type II and HIPAA BAA on Enterprise | SOC 2 Type I, "HIPAA Ready" (plan not specified) |
| Vendor benchmark | 94.8% on DMR (deep memory retrieval) vs 93.4% for MemGPT; up to 18.5% better accuracy and 90% lower latency on LongMemEval vs baselines (January 2025 paper) | 92.5% LoCoMo, 94.4% LongMemEval for its April 2026 algorithm (self-reported) |
| Independent evidence | Not in MemoryAgentBench's results table | 2% on multi-hop conflict questions (July 2025); 57.7% LoCoMo vs 92.9% long context (March 2026) |
| Backing | Not disclosed on the pages checked | $24M ($3.9M seed and $20M Series A led by Basis Set), October 2025 |

**If you already know this:** the benchmark numbers don't line up across vendors. Mem0's own 2026 page lists Zep at 94.7% on LoCoMo as Zep's self-reported score, and says another comparison put Zep at 75.1% on the same benchmark. Mem0 is a competitor, so treat that as a competitor's framing. The point stands either way: these are different models, judges and setups, and you can't compare one vendor's number to another's.

For a fuller three-way comparison with Supermemory, see the [Mem0 vs Zep vs Supermemory](/research/mem0-vs-zep-vs-supermemory/) page.

## What does the independent evidence say?

*From the earlier version of this page, as last checked December 14, 2026.*

No memory layer has shown, in an independent test, that it reliably handles facts that change. MemoryAgentBench (Hu, Wang and McAuley, July 2025) tests four abilities: accurate retrieval, test-time learning, long-range understanding and conflict resolution. On the multi-hop conflict test, Mem0 scored 2.0 and every other method scored between 1.0 and 7.0. The authors call conflict resolution a significant challenge for all existing methods.

The March 2026 paper from Bricks Technology adds the cost side. Long context was more accurate on all three benchmarks it ran. But memory got cheaper as conversations grew: at a 100,000-token context, Mem0 became cheaper after about 10 turns, and at 20 turns it was about 26% cheaper per user ($0.0700 vs $0.0947). The authors are careful to say this covers one flat extraction approach and shouldn't be read as a verdict on all memory systems. That's the right way to read it.

## Left out, and why

*From the earlier version of this page, as last checked December 14, 2026.*

**Platform-native memory.** Google's and Microsoft's agent platforms ship memory inside their own stack. If you're all-in on one of them, start there. They are left out here because you can't test them as a separable layer or take the memory with you.

**A plain database with discipline.** A table with a status, valid-from and valid-to dates, and a "superseded by" link does most of what a temporal graph does for structured facts. If your facts are things like owner, price, renewal date and stage, this may be all you need, and you own it. See [Your CRM Is the Company's Memory](/research/company-brain/12-clean-data/).

## Common questions

### Do I need a memory tool?

Not at first. A file with a source and date per line goes a long way.

### Which is best?

Unknown until you test deletion and recall on your own tasks.

### Is agent memory private?

Only if you test deletion and keep secrets out.

## Sources

- [Mem0 docs](https://docs.mem0.ai/)
- [Zep docs](https://help.getzep.com/)
- [Letta docs](https://docs.letta.com/)
- [Claude Help Center: skills](https://support.claude.com/en/articles/12512180)
- [Claude Code skills docs](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- [groundcontrol](https://lowob.com/research/ground-control/)
- [Mem0 on **lowob** SYNAPSE](https://lowob.com/synapse/tools/mem0/)
- [Zep on **lowob** SYNAPSE](https://lowob.com/synapse/tools/zep/)
- [Supermemory on **lowob** SYNAPSE](https://lowob.com/synapse/tools/supermemory/)
- [Pinecone on **lowob** SYNAPSE](https://lowob.com/synapse/tools/pinecone/)
- [The 5 agent memory layers worth testing](https://lowob.com/research/the-5-agent-memory-layers-worth-testing-and-how-to-test-them/)
- [Mem0 vs Zep vs Supermemory](https://lowob.com/research/mem0-vs-zep-vs-supermemory/)
- [What is agent memory?](https://lowob.com/research/what-is-agent-memory/)
- [Agent memory stack](https://lowob.com/synapse/stack/agent-memory/)
- [**lowob** top picks 2027: data and memory](https://lowob.com/research/lowob-top-picks-2027-data-and-memory/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: Rebuilt with a plain-English answer, a key facts table, sourced figures and common questions. Rechecked December 20, 2026.

## Related research

- [Mem0 vs Zep vs Supermemory: Agent Memory Compared for Coding and GTM Agents](https://lowob.com/research/mem0-vs-zep-vs-supermemory/)
- [What Is Agent Memory?](https://lowob.com/research/what-is-agent-memory/)
- [The Best AI Agent Memory Tools for 2027](https://lowob.com/synapse/stack/agent-memory/)
- [lowob Top Picks for 2027: Data, Memory and Context Tools for AI Agents](https://lowob.com/research/lowob-top-picks-2027-data-and-memory/)
