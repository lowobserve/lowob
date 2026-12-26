# Mem0 vs Zep vs Supermemory: Agent Memory Compared for Coding and GTM Agents

Source: https://lowob.com/research/mem0-vs-zep-vs-supermemory/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-29
Updated: 2026-12-24
Function: Strategy

> Summary: Mem0, Zep and Supermemory compared on storage model, pricing, vendor-reported latency and cost per 1,000 memories, with a verdict for coding and GTM agents.

**Mem0, Zep and Supermemory all give AI agents long-term memory, and the one to pick depends on what your agent must remember.** Zep tracks entities whose facts change, like accounts and deals, while Supermemory remembers a user and searches their documents and code. Mem0 is an Apache-licensed layer for user and session facts that you can run yourself.

**IN SHORT:** All three store what an agent learns so it doesn't start from zero each session, but they're built differently. Zep is a graph of entities over time, Supermemory is user profiles plus managed retrieval, and Mem0 is a user, session and agent memory layer with graph features on its custom plan. The latency and accuracy numbers below are vendor-reported, apart from one set of coding results from a research paper.

This comparison comes from vendor documentation, public pricing and the vendors' own READMEs as of November 2026. The three haven't been run side by side for this page, and vendor benchmarks aren't presented as results here. If you want to run that test yourself, "The test harness to use" sets out how to do it.

## Key facts

|  |  |
| --- | --- |
| Mem0 license | Apache 2.0 (open-source repo) |
| Mem0 free plan | 10,000 adds and 1,000 retrievals in the first 30 days; then 50,000 adds and 10,000 retrievals a month on your own LLM key |
| Zep paid plans | Flex $125 a month (50,000 credits); Flex Plus $375 (200,000) |
| Zep credit unit | 1 credit per episode up to 350 bytes; retrieval and storage free |
| Graphiti (Zep) license | Apache 2.0 |
| Supermemory plans | Free, Pro $19, Max $100, Scale $399 a month, Enterprise custom |
| Supermemory memory rate | $5 per million tokens, plain text |
| Last checked | Supermemory December 14, 2026; Mem0 pricing December 23, 2026; Zep November 28, 2026 |

![Mem0's free plan covers 10,000 adds and 1,000 retrievals in the first 30 days, and Zep's paid plans start at $125 a month. Supermemory's paid plans start at $19 a month for Pro, with memory at $5 per million tokens.](https://lowob.com/assets/research/visuals/mem0-vs-zep-vs-supermemory-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the key facts in this piece.*

## What does each tool actually store?

**Zep stores a temporal knowledge graph.** Its open-source engine, Graphiti, builds graphs of entities and the facts linking them, with explicit bi-temporal tracking. That means each fact has a validity window, and when it changes the old fact is marked invalid and kept. Retrieval combines semantic embeddings, BM25 keyword search and graph traversal. Graphiti runs on Neo4j, FalkorDB or Amazon Neptune, and Kuzu support is deprecated.

**Mem0 stores memory at three levels: user, session and agent state.** The README lists entity linking across memories, while the pricing page puts graph memory, which it also calls entity linking, on the custom plan only. If you want it on the managed platform, go by the pricing page. The README doesn't name a storage model, and this page doesn't guess at one.

**Supermemory extracts facts, entities and relationships** from what you send, updates them automatically, and builds a per-user profile. It also offers managed retrieval it calls SuperRAG, which covers chunking, indexing and search over documents, and connectors for Google Drive, Gmail, Notion, S3, Slack, GitHub and a web crawler. Tenants are separated with a container tag. There are full reviews of all three if you want more detail: [Supermemory review](https://lowob.com/synapse/tools/supermemory/), [Mem0](https://lowob.com/synapse/tools/mem0/) and [Zep](https://lowob.com/synapse/tools/zep/).

The guide to [vector databases vs knowledge graphs](https://lowob.com/research/vector-database-vs-knowledge-graph/) has the background on why the way memory is stored matters.

## How do they compare head to head?

|  | Mem0 | Zep | Supermemory |
| --- | --- | --- | --- |
| **Core model** | User, session and agent memory; entity linking | Temporal knowledge graph (Graphiti) | Facts, entities, relationships; user profiles; managed RAG |
| **Graph** | Graph memory on Custom plan only | Native; bi-temporal | Relationships extracted; no graph engine named |
| **Retrieval** | Not specified on pages reviewed | Semantic, BM25 and graph traversal | Search, profiles, SuperRAG |
| **Open source** | Apache 2.0 repo | Graphiti Apache 2.0; Zep service is managed | Main repository (including the MCP server) and plugins MIT; SDKs Apache 2.0; memory engine not open source, per Supermemory |
| **Self-host** | Open-source SDK; on-prem on Custom plan | Bring your own cloud on Enterprise only | Free local version up to 10,000 documents; own cloud on Scale and up |
| **Connectors** | Hosted MCP server, with no data connectors listed on the pages read | Context MCP Server seats per plan | Drive, Gmail (Max), Notion, Slack, GitHub, S3 and web crawler (both Scale) |
| **Pricing** | Free, with usage past the limits billed up to a monthly cap you set; Custom by quote | Free, $125, $375, Enterprise | Free, $19, $100, $399, Enterprise |
| **Compliance** | SOC 2 Type I, HIPAA Ready and GDPR Ready badges; SSO and audit logs on Custom | SOC 2 Type II; HIPAA BAA on Enterprise only | Says SOC 2, HIPAA and GDPR on all plans; HIPAA BAA listed on Scale |

## What do latency and cost per 1,000 memories look like?

The latency figures below are the vendors' own, and they haven't been checked independently for this page, so treat them as a best case.

|  | Vendor-reported latency | What it measures |
| --- | --- | --- |
| Mem0 | 0.88 seconds p50 on LoCoMo; 1.09 seconds on LongMemEval | Managed platform, per the README |
| Zep | Under 200 ms retrieval at scale | Managed Zep, per the Graphiti README |
| Supermemory | Search 187 ms server-side, 356 ms end to end | Production traffic, per its pricing page |

Mem0 also reports accuracy of 92.5 on LoCoMo and 94.4 on LongMemEval for its managed platform, and says open-source users should expect directionally similar but not identical results. Supermemory cites a February 2026 coding benchmark paper, [SWE Context Bench](https://arxiv.org/abs/2602.08316), and says it performed best overall there. The paper backs that up. Supermemory resolved 30.30% of the tasks, just ahead of a tool called OpenViking at 29.20%, with Mem0 at 24.24%. Zep isn't in the paper, so there's still no head-to-head test here that covers all three.

**Cost per 1,000 memories (illustrative).** The assumption is that each memory is one chat message of about 300 bytes, or roughly 75 tokens.

|  | Math | Cost to write 1,000 memories |
| --- | --- | --- |
| Zep | 1 credit each (under 350 bytes); Flex overage $25 per 10,000 credits | About $2.50; reads are free |
| Supermemory | 75,000 tokens at $5 per million | About $0.38, plus $5 per million searches |
| Mem0 | Free plan covers 10,000 adds in the first 30 days; usage past the limits is billed with a cap you set, but rates aren't published | Not published |

There are three things to check before you go by those prices. Supermemory bills in its own "SM tokens," which may not equal model tokens, so do your own count. Its own page also notes that in its 20 million token example, an agent keeping its own files cost $28 in model calls versus $100 for Supermemory, without counting engineering time. And a low storage price doesn't tell you how good the recall is.

## Graph or vector: which does your agent need?

Use a graph when the facts are about named things that change. "Acme's champion moved from VP Sales to CRO in March" is a graph fact, with two entities, one relationship and a date. A vector store will find text that sounds like it, but a temporal graph knows which version is current.

Use vector retrieval when what you're asking is "find me the passage that's like this one," which covers most document search and most code search.

| Your agent remembers | Better fit |
| --- | --- |
| Preferences and facts about one user | Mem0 or Supermemory profiles |
| Accounts, contacts, deals, org changes | Zep |
| A codebase, docs and tickets | Supermemory (GitHub connector, SuperRAG) |
| Conversation history across sessions | Any of the three |
| What was true at a past date | Zep |

If the whole idea is new to you, read [what agent memory is](https://lowob.com/research/what-is-agent-memory/) before you pick one.

## Verdict

| Use case | Pick | Why |
| --- | --- | --- |
| **Coding agents** | Supermemory | GitHub connector, open-source MCP server, free local version; best overall in a February 2026 coding benchmark paper that didn't include Zep |
| **GTM and sales agents** | Zep | Entities and relationships with validity windows fit accounts and deals that change |
| **Consumer or support assistants remembering users** | Mem0 | User, session and agent levels; Apache 2.0 code you can run; free start |
| **Regulated data** | Zep or Supermemory | Both publish SOC 2 and offer a HIPAA BAA, on Zep Enterprise or Supermemory Scale |
| **Lowest cost to start** | Supermemory or Mem0 | All three have a free tier, but the first paid step is $19 a month on Supermemory Pro against $125 on Zep Flex, and Mem0 bills usage past its free limits up to a cap you set |

**lowob scores (5 points):** each tool gets one point for (1) a storage model that matches a clear use case, (2) a public price, (3) a self-host or open-source exit, (4) published compliance, and (5) documented connectors or MCP access. That comes out at **Zep 5/5**, **Supermemory 5/5** and **Mem0 4/5**. Mem0 loses the price point because paid rates are by quote. It gets the last point for its [hosted MCP server](https://docs.mem0.ai/platform/mem0-mcp).

## The test harness to use

**lowob** hasn't run this yet. It's the harness to build if you want to compare the three on your own data:

1. **Seed:** Load 500 real messages from one workflow (a sales thread history, or a repo's issues and pull requests), including 20 facts you already know change over time.
2. **Questions:** Write 50 questions with known answers, split into 20 current-state, 15 historical ("what was true in June?") and 15 cross-entity.
3. **Measure:** Track accuracy per question type, p50 and p95 retrieval latency from your own region, and the bill for writing and reading.
4. **Stress:** Update 10 facts, rerun the questions and count the stale answers.
5. **Decide:** For GTM, go with the tool that answers historical questions correctly at an acceptable latency. For coding, go with the one that answers code questions.

If none of these three fits, the wider guide to [the five agent memory layers worth testing](https://lowob.com/research/the-5-agent-memory-layers-worth-testing-and-how-to-test-them/) covers more options.

## What lowob would do

1. Write down three questions your agent gets wrong today because it forgot something.
2. Work out what each one needs, which will be a user fact, a document passage or a changing entity.
3. Start a free account with the matching tool this week: Supermemory for code and documents, Zep for entities, Mem0 for user facts.
4. Load one week of real data and run the 50-question harness above.
5. Price it at your expected monthly volume before you wire it into production.

## Common questions

### What is the difference between Mem0, Zep and Supermemory?

The main difference is what each one is organized around. Mem0 is a memory layer built on users, sessions and agents, with graph memory on its custom plan. Zep builds a temporal knowledge graph that tracks how facts change. Supermemory extracts facts and builds user profiles, and adds managed retrieval and connectors to Gmail, Drive, Notion and GitHub.

### Which agent memory is best for coding agents?

Supermemory is the pick for coding agents if you want something running this week. It has a GitHub connector, an open-source MCP server and the best overall result in a [February 2026 coding benchmark paper](https://arxiv.org/abs/2602.08316). It only finished about a point ahead of the next tool and Zep wasn't included, so test it against your own repository first.

### Which is best for sales and GTM agents?

Zep fits sales and GTM agents best, because accounts, contacts and deals change over time and Zep's graph keeps old facts as invalidated rather than deleted. You can ask what was true last quarter as well as what's true now.

### Is Mem0 open source?

Yes, the Mem0 repository is open source under Apache 2.0. Mem0 says its managed platform's benchmark scores include optimizations that aren't in the open-source SDK, so if you run it yourself, expect similar direction but not identical numbers.

### How much does Zep cost?

Zep is free with 10,000 credits a month, then Flex is $125 a month with 50,000 credits, Flex Plus is $375 with 200,000, and Enterprise is custom. A credit covers an episode of up to 350 bytes, and retrieval and storage are free.

### Is graph memory better than vector memory?

For facts about entities that change, usually yes, because a graph stores relationships and when they held. Plain vector search is simpler and cheaper when you just need to find similar passages in documents, and many teams need both.

### Can I self-host these tools?

Yes, though how much you can run yourself differs. Mem0's open-source code is Apache 2.0. Zep's Graphiti graph framework is Apache 2.0 too, but Zep itself runs in your cloud only on Enterprise. Supermemory's main repository is MIT-licensed, MCP server included, and it has a free local version up to 10,000 documents, but the memory engine itself isn't open source.

### Are the vendor benchmarks for these tools reliable?

Treat them as marketing until you've tested the tools yourself. Mem0's scores are for its managed platform, and Zep's latency claim has no benchmark behind it in the README. Supermemory's coding result has the most behind it, because the paper it cites does put it first overall, but that's one benchmark and Zep isn't in it.

In the **groundcontrol** directory

[Mem0](https://lowob.com/research/ground-control/directory/#mem0), [Supermemory](https://lowob.com/research/ground-control/directory/#supermemory), [Zep](https://lowob.com/research/ground-control/directory/#zep)

## Next move

Pick the one question your agent most often gets wrong, and test it on the matching tool's free tier this week. Two pages are worth reading before you do: [what agent memory is](https://lowob.com/research/what-is-agent-memory/) if the terms are new, and [vector databases vs knowledge graphs](https://lowob.com/research/vector-database-vs-knowledge-graph/) if you're deciding on storage.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [Mem0 pricing](https://mem0.ai/pricing)
- [Mem0 on GitHub](https://github.com/mem0ai/mem0)
- [Zep pricing](https://www.getzep.com/pricing)
- [Graphiti on GitHub (Zep)](https://github.com/getzep/graphiti)
- [Supermemory pricing](https://supermemory.ai/pricing)
- [Zhu et al.: SWE Context Bench, arXiv 2602.08316 (Feb 2026)](https://arxiv.org/abs/2602.08316)

[Mem0 docs: Mem0 MCP](https://docs.mem0.ai/platform/mem0-mcp)

Supermemory checked December 14, 2026; Mem0 pricing December 23, 2026; Zep November 28, 2026. Written by **lowob** RESEARCH.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Mem0 vs Zep vs Supermemory: Agent Memory Compared for Coding and GTM Agents. **lowob**. Published November 29, 2026, updated December 24, 2026. [https://lowob.com/research/mem0-vs-zep-vs-supermemory/](https://lowob.com/research/mem0-vs-zep-vs-supermemory/)

BibTeX

```
@online{lowob2026mem0vszepvssupermemory,
  author  = {{lowob RESEARCH}},
  title   = {Mem0 vs Zep vs Supermemory: Agent Memory Compared for Coding and GTM Agents},
  organization = {lowob},
  date    = {2026-11-29},
  urldate = {2026-11-28},
  url     = {https://lowob.com/research/mem0-vs-zep-vs-supermemory/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Corrected Supermemory's licenses: its MCP server is MIT-licensed and its memory engine isn't open source.
- December 23, 2026: Corrected the reason given for the lowest-cost picks, since Zep also has a free tier, and matched the wording on Supermemory's MCP server license to the comparison table.
- December 23, 2026: Raised Mem0's score from 3/5 to 4/5 because it documents a hosted MCP server, added its compliance badges, and added the results from the coding benchmark paper Supermemory cites.
- Nov 29, 2026: First published.
- Dec 14, 2026: Supermemory connectors and license details corrected against its pricing page and repository.
