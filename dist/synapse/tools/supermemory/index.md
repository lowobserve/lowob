# Supermemory Review (2027)

Source: https://lowob.com/synapse/tools/supermemory/
Publisher: lowob (https://lowob.com)
Published: 2026-12-14 · Updated: 2026-12-14

> Summary: Memory and retrieval for agents in one API, with public prices.

**Verdict:** Supermemory is the quickest way to give a coding or document agent memory and retrieval behind one API, at public prices. Teams tracking facts about accounts that change should test Zep, and every buyer should rerun the vendor's benchmarks on their own data.

**lowob take:** It's the quickest start for agents that work over code and documents, and the plan prices are public. Plans aren't priced by seat, so a team of 20 pays by usage.

## Key facts

| | |
|---|---|
| Category | [Agent memory and retrieval API](https://lowob.com/synapse/stack/agent-memory/) |
| **lowob** verdict | Not a pick for agent memory overall; pick for coding agents in the head-to-head |
| Best for | Coding and document agents that need user memory and retrieval in one API. |
| Pricing | Free: $5 of usage a month; Pro $19, Max $100, Scale $399 a month; Enterprise custom. Checked Dec 14, 2026. |
| What sets the bill | SM tokens written and searches run; there is no seat price |
| Watch out for | Bills in its own "SM tokens," and its latency and benchmark figures are vendor-reported. |
| Notes | Free tier, Open-source repository (MIT), Free local version |
| Website | [supermemory.ai](https://supermemory.ai) |
| Last reviewed | Dec 14, 2026 |

## Supermemory pricing in 2027

Prices below come from [Supermemory's pricing page](https://supermemory.ai/pricing), checked December 14, 2026. Prices exclude tax unless noted.

| Plan | Price | Billing | What it includes |
|---|---|---|---|
| Free | $0 | Not stated | $5 of usage a month (about 1M memory tokens, or 5M SuperRAG text tokens, or 1M searches); plugins for coding tools |
| Pro | $19 per month | Not stated | $20 of usage a month |
| Max | $100 per month | Not stated | $130 of usage a month; Gmail connector |
| Scale | $399 per month | Not stated | $600 of usage a month; S3 and web crawler connectors; your own cloud or a dedicated instance; HIPAA BAA |
| Enterprise | Custom | Contract | Unlimited usage, custom integrations, SSO, air-gapped deployments, DPA |

Usage rates, the same on every plan: plain-text memory $5 per million SM tokens; rich-content memory $10 per million; SuperRAG text $1 per million; SuperRAG rich content (images, PDFs, audio, video) $2 per million; search and traversal $5 per million searches; operations $100 per million.

**Free option:** Free: $5 of usage a month. The local version is also free for up to 10,000 stored documents.

**Worked cost (15 million memory tokens and 2 million searches a month):** Writing 15 million plain-text memory tokens a month ($75) and running 2 million searches ($10) is $85 of usage. If usage past the included credit bills at the listed rates, Pro comes to about $84 ($19 plus $65 over its $20 credit) and Max to $100, so Max only pays off once usage passes about $101 a month.

**Minimum:** None stated beyond the plan price.

**Costs to watch:** SM tokens may not equal your model's tokens, so measure your own count; rich content costs twice plain text; operations at $100 per million; connectors are gated by plan (Gmail on Max, S3 and the crawler on Scale); a HIPAA BAA is named only on Scale.

**Who it fits:** Fits developers who want memory, user profiles and document retrieval behind one API with a free local fallback; teams tracking facts about accounts that change should test Zep.

**Before signing, ask** for a renewal cap, the SM-token definition and the overage rate, in writing.

## What Supermemory is

Supermemory calls itself "a frontier lab building memory and continual learning systems for agents." In practice it does three jobs. It extracts facts, entities and relationships from what you send and keeps a profile per user, with hard boundaries between users. It runs managed retrieval it calls SuperRAG, which syncs sources into one searchable index. And it connects to tools: the home page shows Google Drive, Notion, S3, Slack, GitHub and a web crawler, and plugins cover Claude Code, Cursor, Codex and other coding tools, with an MCP server for Claude Desktop and ChatGPT.

The main GitHub repository is MIT-licensed and says the MCP server and plugins are open source; it doesn't state a license for the hosted memory engine. A local build runs from a single command or binary, can work offline with a local model, and stores data on your machine. Supermemory's own measurements put search at 187 ms server-side and 356 ms end to end; treat those as a ceiling on expectations until you measure from your own region.

## Where it sits in **lowob**'s picks

It isn't one of the two agent memory picks: [Mem0](https://lowob.com/synapse/tools/mem0/) is the top pick and [Zep](https://lowob.com/synapse/tools/zep/) the top pick for changing facts. In the [Mem0 vs Zep vs Supermemory comparison](https://lowob.com/research/mem0-vs-zep-vs-supermemory/) it scores 5 out of 5 and is the pick for coding agents, for its GitHub connector, MIT-licensed MCP server and free local version. What keeps it off the overall list is evidence: its strongest claims are its own measurements and its own reading of a coding benchmark.

## Alternatives to Supermemory

- [Mem0](https://lowob.com/synapse/tools/mem0/): top pick for agent memory. Developers who want agent memory with minimal code.
- [Zep](https://lowob.com/synapse/tools/zep/): top pick for changing facts. Agents that work with facts that change over time, such as accounts, roles and preferences.
- Graphiti: Best for building your own temporal knowledge graph. Open source.
- Letta: Best for agents that manage their own memory over long periods. Research roots in MemGPT.
- Cognee: Best for graph-first memory you can run locally. Privacy-friendly.
- LangMem: Best for adding memory to LangGraph agents. Native fit.

See every option in [agent memory](https://lowob.com/synapse/stack/agent-memory/).

## Where **lowob** RESEARCH covers Supermemory

- [Mem0 vs Zep vs Supermemory: Agent Memory Compared for Coding and GTM Agents](https://lowob.com/research/mem0-vs-zep-vs-supermemory/)
- [Mem0 vs Zep (and Letta, Cognee, Supermemory): The 5 Agent Memory Layers Worth Testing, and How to Test Them](https://lowob.com/research/the-5-agent-memory-layers-worth-testing-and-how-to-test-them/)
- [The Top 100 AI Agent Infrastructure Tools for 2027](https://lowob.com/research/top-100-ai-agent-infrastructure-2027/)
- [**lowob** Top Picks for 2027: Data, Memory and Context Tools for AI Agents](https://lowob.com/research/lowob-top-picks-2027-data-and-memory/)
- [What Is Agent Memory?](https://lowob.com/research/what-is-agent-memory/)

## Common questions

**How much does Supermemory cost?** Free is $0 with $5 of usage a month. Pro is $19 a month with $20 of usage, Max $100 with $130, Scale $399 with $600, and Enterprise is custom. Plain-text memory costs $5 per million SM tokens and search $5 per million searches. Checked December 14, 2026.

**Can you self-host Supermemory?** Yes, in two ways. A free local version runs on your own machine for up to 10,000 stored documents. Running it in your own cloud or on a dedicated instance starts on the $399 Scale plan, and Enterprise adds air-gapped deployments.

**Is Supermemory open source?** Its main GitHub repository is MIT-licensed, and it says the MCP server and plugins are open source. The repository doesn't state a license for the hosted memory engine.

**Does Supermemory sign a HIPAA BAA?** The pricing page says SOC 2, HIPAA and GDPR apply on every plan, but it names a HIPAA BAA only on the Scale plan. Ask for the BAA in writing before sending health data.

**Supermemory, Mem0 or Zep?** Supermemory for agents that need to remember a user and search their documents or code. Mem0 for user and session facts with the least code. Zep for facts about accounts and people that change over time.

**Are Supermemory's latency and benchmark claims independent?** No. The 187 ms search figure comes from Supermemory's own production measurements, and its coding-benchmark result is its own reading of the paper. Test on your own data.

## Sources

- [Supermemory: pricing](https://supermemory.ai/pricing), checked December 14, 2026
- [Supermemory: home page](https://supermemory.ai/), checked December 14, 2026
- [Supermemory on GitHub](https://github.com/supermemoryai/supermemory), checked December 14, 2026
- [**lowob** RESEARCH: Mem0 vs Zep vs Supermemory](https://lowob.com/research/mem0-vs-zep-vs-supermemory/)

Reviews are editorial. Prices are checked on the vendor's own page and dated. [How **lowob** reviews tools](https://lowob.com/how-we-review/). Supermemory also has a card in the [groundcontrol by **lowob** BETA directory](https://lowob.com/research/ground-control/directory/#supermemory). [Suggest a tool for review](https://lowob.com/contact/?offer=review&category=Supermemory&source=synapse-review). Renewing soon? Run it through the [renewal checker](https://lowob.com/synapse/renewal-checker/).

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-supermemory) Starting from $1,000, set by scope on a free one-hour consultation.
