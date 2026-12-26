# The Best AI Agent Memory Tools for 2027

Source: https://lowob.com/synapse/stack/agent-memory/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-08
Updated: 2026-12-24

> Summary: Compare 7 agent memory tools for 2027, from Mem0 to Zep. See which are open source, which run locally and how to pick a memory layer for your own agent.

Start with Mem0, **lowob**'s top pick, which is free for 50,000 adds and 10,000 retrievals a month with your own model key. If the facts your agent stores change often, go with Zep, which is free for 10,000 credits a month and then $125 a month. Prices were checked December 13 and 14, 2026.

**7 tools compared.** They all give an agent long-term memory for facts, preferences and what happened last time. **lowob** picks Mem0 as the top pick and Zep as the top pick for changing facts.

## lowob picks

- [**Mem0**](https://lowob.com/synapse/tools/mem0/) (top pick). Long-term memory with minimal code. [Read the review](https://lowob.com/synapse/tools/mem0/).
- [**Zep**](https://lowob.com/synapse/tools/zep/) (top pick for changing facts). Tracks how facts change over time. [Read the review](https://lowob.com/synapse/tools/zep/).

## How to choose

- Decide first whether the memory has to track facts that change. Zep and its open-source sibling Graphiti keep a temporal knowledge graph, while Mem0 is the general-purpose layer that takes the least code.
- Where the data lives narrows the list quickly. Cognee can run locally, Graphiti and LangMem are listed as open source with no hosted free tier, and Supermemory is a hosted API built for fast setup, with a free local version too.
- If you already build on LangGraph, check LangMem before anything else, since it's the native fit. Letta suits a different design, one where the agent edits its own memory over long periods.
- Ask how you get your memories out. Export in an open format matters more here than in most categories, because the stored memory is the asset and you can replace the tool around it.

**What to check:** In the first week, store a fact, change it, and ask the agent about it a day later to see which version comes back and whether you can read and delete what was stored.

**Who can skip it:** If your agent handles single sessions and a plain file or the conversation history already covers what it has to recall, hold off.

**What it costs to run:** The same workload prices very differently on these tools, so work out yours first. Take an agent that stores 40,000 short messages a month, at about 300 bytes or 75 tokens each, and looks something up 8,000 times. That fits inside [Mem0's](https://lowob.com/synapse/tools/mem0/) free limits if each message is one add, though you pay for the model behind your own key. On [Zep](https://lowob.com/synapse/tools/zep/) each message is one credit and lookups are free, so 40,000 credits puts you on Flex at $125. On [Supermemory](https://lowob.com/synapse/tools/supermemory/) it's 3 million tokens at $5 per million, or $15, which fits Pro at $19 a month. So Zep is worth paying for when you need the history of a fact that changes, and hard to justify if you only store preferences. Supermemory counts tokens its own way, so test a small batch first. The [full comparison of the three](https://lowob.com/research/mem0-vs-zep-vs-supermemory/) goes further into how they store things. Supermemory's price was checked December 14, 2026.

## All 7 agent memory tools

| Tool | What it is | Best for |
| --- | --- | --- |
| **[Mem0](https://lowob.com/synapse/tools/mem0/)** Free tier, Open source  [mem0.ai](https://mem0.ai) | General-purpose memory layer | Adding long-term memory to agents with minimal code. Large community. |
| **[Zep](https://lowob.com/synapse/tools/zep/)** Free tier  [getzep.com](https://getzep.com) | Temporal knowledge-graph memory | Memory that tracks how facts change over time. Temporal knowledge graph. |
| **Graphiti** Open source  [github.com/getzep/graphiti](https://github.com/getzep/graphiti) | Zep's open-source temporal graph | Building your own temporal knowledge graph. Open source. |
| **Letta** Free tier, Open source  [letta.com](https://letta.com) | Agents with self-editing memory (MemGPT) | Agents that manage their own memory over long periods. Research roots in MemGPT. |
| **Cognee** Free tier, Open source  [cognee.ai](https://cognee.ai) | Graph-first memory that can run locally | Graph-first memory you can run locally. Privacy-friendly. |
| **[Supermemory](https://lowob.com/synapse/tools/supermemory/)** Free tier  [supermemory.ai](https://supermemory.ai) | Memory and RAG API with MCP | A quick memory and retrieval API with MCP support. Fast setup. |
| **LangMem** Open source  [langchain-ai.github.io/langmem](https://langchain-ai.github.io/langmem) | Memory for LangGraph agents | Adding memory to LangGraph agents. Native fit. |

## More of the 2027 stack

Also in data, memory and context: [warehouses, pipelines and CDPs](https://lowob.com/synapse/stack/warehouses-pipelines-and-cdps/), [semantic and context layer](https://lowob.com/synapse/stack/semantic-and-context-layer/), [vector and search databases](https://lowob.com/synapse/stack/vector-and-search-databases/), [parsing, crawling and web data](https://lowob.com/synapse/stack/parsing-crawling-and-web-data/), [enterprise search and brain products](https://lowob.com/synapse/stack/enterprise-search-and-brain-products/). Or answer ten questions in the [stack builder](https://lowob.com/synapse/builder/).

Every pick here also has a card in the [groundcontrol directory](https://lowob.com/research/ground-control/directory/#gc-synapse-tools), alongside every vendor, event and funding listing **lowob** tracks. Know a tool **lowob** should review? [Suggest it for review](mailto:chris@lowob.com?subject=Tool%20review%3A%20AI%20Agent%20Memory%20Tools). Reviews are editorial. Prices are checked on the vendor's own page and dated.

## Common questions

**Where should I start with agent memory?** Write down the five things your agent keeps forgetting, then add one memory layer to one agent and test against that list. Mem0 is the low-code place to begin, and Zep is the better first try if your facts change often.

**Which agent memory tools have a free tier?** Mem0, Zep, Letta, Cognee and Supermemory all have a free tier.

**Which agent memory tools are open source?** The open source ones are Mem0, Graphiti, Letta, Cognee and LangMem. Supermemory's main repository is MIT-licensed too, but it doesn't state a license for the hosted memory engine.

**How does lowob choose its picks?** **lowob** looks for a named owner, full export in an open format, respect for your permissions, a log of what the tool did, support for open standards such as MCP, and a cost you can cap. The reviews don't score each test one by one, so check the ones you depend on before you buy. [How **lowob** reviews tools](https://lowob.com/how-we-review/).

Want help choosing and connecting these? [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse&source=stack-agent-memory). It starts with a free one-hour consultation.

**lowob** SYNAPSE · free tool

### Build your 2027 stack.

Ten questions, a starting stack and a 30-day plan, with the tools **lowob** picks for each job. Free, and nothing you type leaves your browser unless you send it to **lowob**.

[Build my stack →](https://lowob.com/synapse/builder/?source=stack-box)
