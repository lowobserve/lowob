# Supermemory Review (2027)

Source: https://lowob.com/synapse/tools/supermemory/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-14
Updated: 2026-12-24

> Summary: Supermemory review for 2027: Free, Pro $19, Max $100, Scale $399 a month, $5 per million memory tokens, connectors, a free local version and who it fits.

Supermemory gives your agents memory and retrieval in one API. The free plan includes $5 of usage a month, and paid plans are $19, $100 and $399 a month, checked December 14, 2026.

**Verdict:** Supermemory is a quick way to give a coding or document agent memory and retrieval behind one API, at public prices. If your team is tracking facts about accounts that change, test Zep, and whoever you are, rerun the vendor's benchmarks on your own data before buying.

**lowob take:** If your agents work over code and documents, this is a quick way to start, and the plan prices are public. Check your team size first, though. Pro and Max come with 3 team seats, and you only get more on Scale at $399 a month or on Enterprise. So if 20 people all need access, budget $399 a month even if your usage would fit a $19 plan.

## Key facts

| Category | [Agent memory and retrieval API](https://lowob.com/synapse/stack/agent-memory/) |
| --- | --- |
| **lowob** verdict | Not a pick for agent memory overall; pick for coding agents in the head-to-head |
| Best for | Coding and document agents that need user memory and retrieval in one API. |
| Pricing | Free: $5 of usage a month; Pro $19, Max $100, Scale $399 a month; Enterprise custom. Checked Dec 14, 2026. |
| What sets the bill | Team size, then usage. Pro and Max include 3 team seats and Scale is unlimited. Usage is SM tokens (Supermemory's own unit) written and searches run |
| Watch out for | Bills in its own "SM tokens," and its latency figures are vendor-reported. |
| Notes | Free tier, Open-source repository (MIT), Free local version |
| Website | [supermemory.ai](https://supermemory.ai) |
| Last reviewed | Dec 14, 2026 |

## Supermemory pricing in 2027

These prices come from [Supermemory's pricing page](https://supermemory.ai/pricing), checked December 14, 2026, and don't include tax unless noted.

| Plan | Price | Billing | What it includes |
| --- | --- | --- | --- |
| Free | $0 | Not stated | $5 of usage a month (about 1M memory tokens, or 5M SuperRAG text tokens, or 1M searches); plugins for coding tools; team seats not stated |
| Pro | $19 per month | Not stated | $20 of usage a month; 3 team seats |
| Max | $100 per month | Not stated | $130 of usage a month; everything in Pro, including its 3 team seats; Gmail connector |
| Scale | $399 per month | Not stated | $600 of usage a month; unlimited team seats; S3 and web crawler connectors; your own cloud or a dedicated instance; HIPAA BAA (the contract US health data needs) |
| Enterprise | Custom | Contract | Unlimited usage, custom integrations, SSO, air-gapped deployments, DPA |

Every plan pays the same usage rates. Plain-text memory is $5 per million SM tokens and rich-content memory is $10 per million. SuperRAG text is $1 per million, and SuperRAG rich content (images, PDFs, audio, video) is $2 per million. Search and traversal cost $5 per million searches, and operations cost $100 per million.

**Free option:** Free gives you $5 of usage a month, and the local version is also free for up to 10,000 stored documents.

**Worked cost (15 million memory tokens and 2 million searches a month):** Say you write 15 million plain-text memory tokens a month ($75) and run 2 million searches ($10), for $85 of usage. If top-ups bill at the listed rates, Pro comes to about $84 ($19 plus $65 over its $20 credit) and Max to $100, so Max only pays off once usage passes about $101 a month.

**For a team of 20:** That same $85 of usage costs $399, since 20 people need the unlimited seats on Scale, and you'd be well inside its $600. If only 3 people need to log in and everyone else reaches the memory through an app you build, ask Supermemory whether Pro covers you. Going on usage alone, Scale beats Max once you're past about $429 a month, where Max costs $100 plus $299 over its $130 credit, the same as Scale's $399.

**Going over:** You need a credit balance to cover usage. You can buy more credits, which never expire, or let a paid plan top itself up within a purchase limit you set. Supermemory says that limit isn't a cap on your total invoice.

**Costs to watch:** An SM token may not equal one of your model's tokens, so measure your own count. Rich content costs twice as much as plain text, and operations are $100 per million. Some connectors depend on your plan (Gmail on Max, S3 and the crawler on Scale), and Scale is the only plan where a HIPAA BAA is named.

**Who it fits:** It fits developers who want memory, user profiles and document retrieval behind one API, with a free local version to fall back on. If your team tracks facts about accounts that change, test Zep.

**Before signing, ask** them to write down the SM-token definition, the top-up rate, what counts as a team seat and a renewal cap.

## What Supermemory is

Supermemory calls itself "a frontier lab building memory and continual learning systems for agents." In practice it does three jobs. It pulls facts, entities and relationships out of what you send and keeps a profile for each user, with hard boundaries between users. It runs managed retrieval, which it calls SuperRAG, that syncs your sources into one searchable index. And it connects to your tools. The home page shows Google Drive, Notion, S3, Slack, GitHub and a web crawler, and there are plugins for Claude Code, Cursor, Codex and other coding tools, plus an MCP server for Claude Desktop and ChatGPT.

The main GitHub repository is MIT-licensed and says the MCP server and plugins are open source, but it doesn't state a license for the hosted memory engine. You can run a local build from a single command or binary, and it can work offline with a local model and keeps the data on your machine. Supermemory's own measurements put search at 187 ms server-side and 356 ms end to end, so treat those as a best case until you've measured from your own region.

## Where it sits in lowob's picks

It isn't one of the two agent memory picks, where [Mem0](https://lowob.com/synapse/tools/mem0/) is the top pick and [Zep](https://lowob.com/synapse/tools/zep/) is the top pick for changing facts. In the [Mem0 vs Zep vs Supermemory comparison](https://lowob.com/research/mem0-vs-zep-vs-supermemory/) it scores 5 out of 5, the same as Zep. That's one point each for a clear use case, a public price, a self-host or open-source exit, published compliance, and documented connectors or MCP access. It's also the pick for coding agents there, thanks to its GitHub connector, MIT-licensed MCP server and free local version. What keeps it off the overall list is how little of the evidence comes from outside. Its latency figures are its own, and while a February 2026 research paper did put it first on a coding benchmark, it was only about a point ahead of the next tool and Zep wasn't included.

## Alternatives to Supermemory

- [**Mem0**](https://lowob.com/synapse/tools/mem0/): The top pick for agent memory, for developers who want to add it with minimal code.
- [**Zep**](https://lowob.com/synapse/tools/zep/): The top pick for changing facts. It suits agents working with things that change over time, such as accounts, roles and preferences.
- Graphiti: Best if you want to build your own temporal knowledge graph, and it's open source.
- Letta: Best for agents that manage their own memory over long periods, with research roots in MemGPT.
- Cognee: Best for graph-first memory that you can run locally, which is good for privacy.
- LangMem: Best for adding memory to LangGraph agents, where it fits natively.

See every option in [agent memory](https://lowob.com/synapse/stack/agent-memory/).

## Where lowob RESEARCH covers Supermemory

- [Mem0 vs Zep vs Supermemory: Agent Memory Compared for Coding and GTM Agents](https://lowob.com/research/mem0-vs-zep-vs-supermemory/)
- [Mem0 vs Zep (and Letta, Cognee, Supermemory): The 5 Agent Memory Layers Worth Testing, and How to Test Them](https://lowob.com/research/the-5-agent-memory-layers-worth-testing-and-how-to-test-them/)
- [The Top 100 AI Agent Infrastructure Tools for 2027](https://lowob.com/research/top-100-ai-agent-infrastructure-2027/)
- [**lowob** Top Picks for 2027: Data, Memory and Context Tools for AI Agents](https://lowob.com/research/lowob-top-picks-2027-data-and-memory/)
- [What Is Agent Memory?](https://lowob.com/research/what-is-agent-memory/)

## Common questions

**How much does Supermemory cost?** Free is $0 with $5 of usage a month. Pro is $19 a month with $20 of usage, Max is $100 with $130, Scale is $399 with $600 and Enterprise is custom. You get 3 team seats on Pro and Max and unlimited seats on Scale. Plain-text memory costs $5 per million SM tokens and search costs $5 per million searches. Checked December 14, 2026.

**Can you self-host Supermemory?** Yes, in two ways. There's a free local version that runs on your own machine for up to 10,000 stored documents. To run it in your own cloud or on a dedicated instance you need at least the $399 Scale plan, and Enterprise adds air-gapped deployments.

**Is Supermemory open source?** Its main GitHub repository is MIT-licensed, and it says the MCP server and plugins are open source. The repository doesn't state a license for the hosted memory engine.

**Does Supermemory sign a HIPAA BAA?** The pricing page says SOC 2, HIPAA and GDPR apply on every plan, but it names a HIPAA BAA only on the Scale plan. Ask for the BAA in writing before sending health data.

**Supermemory, Mem0 or Zep?** Pick Supermemory if your agents need to remember a user and search their documents or code. Mem0 is the one for user and session facts with the least code, and Zep is for facts about accounts and people that change over time.

**Are Supermemory's latency and benchmark claims independent?** Only partly. The 187 ms search figure comes from Supermemory's own production measurements. Its coding result does match the [research paper](https://arxiv.org/abs/2602.08316) it cites, where it solved 30.30% of the tasks, against 29.20% for the next tool and 24.24% for Mem0, though Zep wasn't in the test. It's one benchmark, so test on your own data.

Reviews are editorial. Prices are checked on the vendor's own page and dated. [How **lowob** reviews tools](https://lowob.com/how-we-review/). Supermemory also has a card in the [groundcontrol by **lowob** BETA directory](https://lowob.com/research/ground-control/directory/#supermemory). [Suggest a tool for review](mailto:chris@lowob.com?subject=Tool%20review%3A%20Supermemory). Renewing soon? Run it through the [renewal checker](https://lowob.com/synapse/renewal-checker/).

Want Supermemory connected to the rest of the stack? [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-supermemory) Starting from $1,000, set by scope on a free one-hour consultation.

## Sources

- [Supermemory: pricing](https://supermemory.ai/pricing), checked December 14, 2026
- [Supermemory: home page](https://supermemory.ai/), checked December 14, 2026
- [Supermemory on GitHub](https://github.com/supermemoryai/supermemory), checked December 14, 2026
- [**lowob** RESEARCH: Mem0 vs Zep vs Supermemory](https://lowob.com/research/mem0-vs-zep-vs-supermemory/)

**lowob** SYNAPSE · free tool

### Build your 2027 stack.

Ten questions, a starting stack and a 30-day plan, with the tools **lowob** picks for each job. Free, and nothing you type leaves your browser unless you send it to **lowob**.

[Build my stack →](https://lowob.com/synapse/stack/)
