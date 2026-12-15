# Mem0 vs Zep vs Supermemory: Agent Memory Compared for Coding and GTM Agents

Source: https://lowob.com/research/mem0-vs-zep-vs-supermemory/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-11-29
Updated: 2026-12-14
Function: Strategy

> Summary: Mem0, Zep and Supermemory compared on storage model, pricing, vendor-reported latency and cost per 1,000 memories, with a verdict for coding and GTM agents.

<section id="answer">

**Mem0, Zep and Supermemory all give AI agents long-term memory: pick by what your agent must remember.** Zep tracks entities whose facts change, like accounts and deals. Supermemory remembers a user and searches their documents and code. Mem0 is an Apache-licensed layer for user and session facts you can run yourself.

</section>

**IN SHORT:** All three store what an agent learns so it doesn't start from zero each session. They differ in shape: Zep is a graph of entities over time, Supermemory is user profiles plus managed retrieval, and Mem0 is a user, session and agent memory layer with graph features on its custom plan. Every benchmark number below is vendor-reported.

This comparison is based on vendor documentation, public pricing and the vendors' own READMEs as of November 2026. These three have not been run side by side for this page, and vendor benchmarks are not presented as results here. "The test harness to use" sets out how to do it.

## Key facts

| | |
|---|---|
| Mem0 license | Apache 2.0 (open-source repo) |
| Mem0 free plan | 10,000 adds and 1,000 retrievals in the first 30 days; then 50,000 adds and 10,000 retrievals a month on your own LLM key |
| Zep paid plans | Flex $125 a month (50,000 credits); Flex Plus $375 (200,000) |
| Zep credit unit | 1 credit per episode up to 350 bytes; retrieval and storage free |
| Graphiti (Zep) license | Apache 2.0 |
| Supermemory plans | Free, Pro $19, Max $100, Scale $399 a month, Enterprise custom |
| Supermemory memory rate | $5 per million tokens, plain text |
| Last checked | Supermemory December 14, 2026; Mem0 and Zep November 28, 2026 |

![Key numbers: 10,000 10,000 adds and 1,000 retrievals in the first 30 days; then 50,000 adds and 10,000 retrievals a month on your; $125 Flex $125 a month (50,000 credits); Flex Plus $375 (200,000); $19, M Free, Pro $19, Max $100, Scale $399 a month, Enterprise custom; $5 $5 per million tokens, plain text](https://lowob.com/assets/research/visuals/mem0-vs-zep-vs-supermemory-at-a-glance.svg)

*Chart: **lowob** RESEARCH. Source: the key facts in this piece.* [Link to this chart](#figure-1)

## What does each tool actually store?

**Zep stores a temporal knowledge graph.** Its open-source engine, Graphiti, builds graphs of entities and the facts linking them, with explicit bi-temporal tracking: each fact has a validity window, and when it changes the old fact is marked invalid and kept. Retrieval combines semantic embeddings, BM25 keyword search and graph traversal. Graphiti runs on Neo4j, FalkorDB or Amazon Neptune; Kuzu support is deprecated.

**Mem0 stores memory at three levels: user, session and agent state**, with entity linking across memories. Its pricing page reserves graph memory (entity linking) for the custom plan. The README doesn't name a storage model, so this page doesn't guess one.

**Supermemory extracts facts, entities and relationships** from what you send, updates them automatically, and builds a per-user profile. It also offers managed retrieval it calls SuperRAG (chunking, indexing and search over documents) and connectors for Google Drive, Gmail, Notion, S3, Slack, GitHub and a web crawler. Read the full [Supermemory review](https://lowob.com/synapse/tools/supermemory/), alongside the reviews of [Mem0](https://lowob.com/synapse/tools/mem0/) and [Zep](https://lowob.com/synapse/tools/zep/). Tenants are separated with a container tag.

For the background on why storage shape matters, see the guide to [vector databases vs knowledge graphs](https://lowob.com/research/vector-database-vs-knowledge-graph/).

## How do they compare head to head?

| | Mem0 | Zep | Supermemory |
|---|---|---|---|
| **Core model** | User, session and agent memory; entity linking | Temporal knowledge graph (Graphiti) | Facts, entities, relationships; user profiles; managed RAG |
| **Graph** | Graph memory on Custom plan only | Native; bi-temporal | Relationships extracted; no graph engine named |
| **Retrieval** | Not specified on pages reviewed | Semantic, BM25 and graph traversal | Search, profiles, SuperRAG |
| **Open source** | Apache 2.0 repo | Graphiti Apache 2.0; Zep service is managed | Main repository MIT; MCP server and plugins open source, per Supermemory; license for the hosted memory engine: Not published |
| **Self-host** | Open-source SDK; on-prem on Custom plan | Bring your own cloud on Enterprise only | Free local version up to 10,000 documents; own cloud on Scale and up |
| **Connectors** | Not listed | Context MCP Server seats per plan | Drive, Gmail (Max), Notion, Slack, GitHub, S3 and web crawler (both Scale) |
| **Pricing** | Free; Custom by quote | Free, $125, $375, Enterprise | Free, $19, $100, $399, Enterprise |
| **Compliance** | SSO and audit logs on Custom | SOC 2 Type II; HIPAA BAA on Enterprise only | Says SOC 2, HIPAA and GDPR on all plans; HIPAA BAA listed on Scale |

## What do latency and cost per 1,000 memories look like?

Latency figures are the vendors' own. Treat them as a ceiling on what to expect. Nobody measured them.

| | Vendor-reported latency | What it measures |
|---|---|---|
| Mem0 | 0.88 seconds p50 on LoCoMo; 1.09 seconds on LongMemEval | Managed platform, per the README |
| Zep | Under 200 ms retrieval at scale | Managed Zep, per the Graphiti README |
| Supermemory | Search 187 ms server-side, 356 ms end to end | Production traffic, per its pricing page |

Mem0 also reports accuracy of 92.5 on LoCoMo and 94.4 on LongMemEval for its managed platform, and says open-source users should expect directionally similar but not identical results. Supermemory cites a February 2026 coding benchmark paper, SWE Context Bench, and says it performed best overall there. The paper's abstract doesn't name any product, so treat that as Supermemory's claim. None of these numbers come from an independent head-to-head test.

**Cost per 1,000 memories (illustrative).** Illustrative assumptions: each memory is one chat message of about 300 bytes, or roughly 75 tokens.

| | Math | Cost to write 1,000 memories |
|---|---|---|
| Zep | 1 credit each (under 350 bytes); Flex overage $25 per 10,000 credits | About $2.50; reads are free |
| Supermemory | 75,000 tokens at $5 per million | About $0.38, plus $5 per million searches |
| Mem0 | Free plan covers 10,000 adds in the first 30 days; usage past the limits is billed with a cap you set, but rates aren't published | Not published |

Two catches. Supermemory bills in its own "SM tokens," which may not equal model tokens, so check your own count. And Supermemory's own page notes that in its 20 million token example, an agent keeping its own files cost $28 in model calls versus $100 for Supermemory, without counting engineering time. Cheap storage isn't the same as good recall.

## Graph or vector: which does your agent need?

Use a graph when the facts are about named things that change. "Acme's champion moved from VP Sales to CRO in March" is a graph fact: two entities, one relationship, a date. A vector store will find text that sounds like it; a temporal graph knows which version is current.

Use vector retrieval when the question is "find me the passage that's like this one," which is most document search and most code search.

| Your agent remembers | Better fit |
|---|---|
| Preferences and facts about one user | Mem0 or Supermemory profiles |
| Accounts, contacts, deals, org changes | Zep |
| A codebase, docs and tickets | Supermemory (GitHub connector, SuperRAG) |
| Conversation history across sessions | Any of the three |
| What was true at a past date | Zep |

New to the idea? Start with [what agent memory is](https://lowob.com/research/what-is-agent-memory/).

## Verdict

| Use case | Pick | Why |
|---|---|---|
| **Coding agents** | Supermemory | GitHub connector, MIT-licensed MCP server, free local version; vendor-reported coding benchmark |
| **GTM and sales agents** | Zep | Entities and relationships with validity windows fit accounts and deals that change |
| **Consumer or support assistants remembering users** | Mem0 | User, session and agent levels; Apache 2.0 code you can run; free start |
| **Regulated data** | Zep or Supermemory | Both publish SOC 2 and offer a HIPAA BAA, on Zep Enterprise or Supermemory Scale |
| **Lowest cost to start** | Supermemory or Mem0 | Free tiers; Supermemory Pro at $19 a month |

**lowob scores (5 points):** one point each for (1) a storage model that matches a clear use case, (2) a public price, (3) a self-host or open-source exit, (4) published compliance, and (5) documented connectors or MCP access. **Zep 5/5**, **Supermemory 5/5**, **Mem0 3/5** (it loses the price point because paid rates are by quote, and the connectors point because none are listed on the pages reviewed).

## The test harness to use

This hasn't been run yet. This is the harness to build so you can run it on your own data:

1. **Seed:** 500 real messages from one workflow (a sales thread history, or a repo's issues and pull requests), with 20 facts you know change over time.
2. **Questions:** 50 questions with known answers: 20 current-state, 15 historical ("what was true in June?"), 15 cross-entity.
3. **Measure:** accuracy per question type, p50 and p95 retrieval latency from your own region, and the bill for writing and reading.
4. **Stress:** update 10 facts and rerun; count stale answers.
5. **Decide:** the tool that answers historical questions correctly at an acceptable latency wins for GTM; the one that answers code questions wins for coding.

The wider guide to [the five agent memory layers worth testing](https://lowob.com/research/the-5-agent-memory-layers-worth-testing-and-how-to-test-them/) covers more options.

## What **lowob** would do

1. Write down the three questions your agent fails today because it forgot something.
2. Classify each: user fact, document passage or changing entity.
3. Start a free account with the matching tool this week: Supermemory for code and documents, Zep for entities, Mem0 for user facts.
4. Load one week of real data and run the 50-question harness above.
5. Price it at your expected monthly volume before you wire it into production.

## Common questions

### What is the difference between Mem0, Zep and Supermemory?

Mem0 is a memory layer organized around users, sessions and agents, with graph memory on its custom plan. Zep builds a temporal knowledge graph that tracks how facts change. Supermemory extracts facts and builds user profiles, and adds managed retrieval and connectors to Gmail, Drive, Notion and GitHub.

### Which agent memory is best for coding agents?

Supermemory, if you want something running this week: it has a GitHub connector, an MIT-licensed MCP server and vendor-reported results on a coding benchmark. Test it against your own repository before trusting the benchmark.

### Which is best for sales and GTM agents?

Zep, because accounts, contacts and deals change over time and Zep's graph keeps old facts as invalidated rather than deleted. You can ask what was true last quarter as well as what's true now.

### Is Mem0 open source?

Yes. The Mem0 repository is Apache 2.0. Mem0 says its managed platform's benchmark scores include optimizations that aren't in the open-source SDK, so expect similar direction but not identical numbers.

### How much does Zep cost?

Free with 10,000 credits a month, Flex at $125 a month with 50,000 credits, Flex Plus at $375 with 200,000, and custom Enterprise. A credit covers an episode of up to 350 bytes; retrieval and storage are free.

### Is graph memory better than vector memory?

For facts about entities that change, usually yes, because a graph stores relationships and when they held. For finding similar passages in documents, plain vector search is simpler and cheaper. Many teams need both.

### Can I self-host these tools?

Mem0's open-source code is Apache 2.0. Zep's Graphiti graph framework is Apache 2.0, and Zep itself runs in your cloud only on Enterprise. Supermemory's main repository is MIT-licensed and it has a free local version up to 10,000 documents; a license for its hosted memory engine is not published.

### Are the vendor benchmarks for these tools reliable?

Treat them as marketing until you test. Mem0's scores are for its managed platform, Zep's latency claim has no benchmark behind it in the README, and Supermemory's coding result is its own reading of a paper that doesn't name products in its abstract.

In the **groundcontrol** directory

[Mem0](https://lowob.com/research/ground-control/directory/#mem0), [Supermemory](https://lowob.com/research/ground-control/directory/#supermemory), [Zep](https://lowob.com/research/ground-control/directory/#zep)

## Next move

Pick the one question your agent most often gets wrong, and test it on the matching tool's free tier this week. Read [what agent memory is](https://lowob.com/research/what-is-agent-memory/) first if the terms are new, and [vector databases vs knowledge graphs](https://lowob.com/research/vector-database-vs-knowledge-graph/) if you're deciding on storage.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)

[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [Mem0 pricing](https://mem0.ai/pricing)
- [Mem0 on GitHub](https://github.com/mem0ai/mem0)
- [Zep pricing](https://www.getzep.com/pricing)
- [Graphiti on GitHub (Zep)](https://github.com/getzep/graphiti)
- [Supermemory pricing](https://supermemory.ai/pricing)
- [Zhu et al.: SWE Context Bench, arXiv 2602.08316 (Feb 2026)](https://arxiv.org/abs/2602.08316)

*Supermemory checked December 14, 2026; Mem0 and Zep November 28, 2026. Written by Chris Wells, **lowob**.*

## Changelog

- Nov 29, 2026: First published.
- Dec 14, 2026: Supermemory connectors and license details corrected against its pricing page and repository.
