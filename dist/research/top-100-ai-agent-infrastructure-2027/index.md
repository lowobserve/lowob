# The Top 100 AI Agent Infrastructure Tools for 2027

Source: https://lowob.com/research/top-100-ai-agent-infrastructure-2027/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-11-30
Updated: 2026-12-13
Function: Strategy

> Summary: 100 agent infrastructure tools for 2027 in 12 layers, from model APIs to MCP and evals. Temporal hit $12.55B; MCP passed 97M monthly SDK downloads.

*Updated December 13, 2026 · Next review: March 2027*

<section id="answer">

**IN SHORT:** These are 100 tools you'd use to build, run and control AI agents in 2027, grouped into 12 layers from model APIs to guardrails. Two numbers explain the year: MCP, the standard way to plug tools into agents, passed 97 million monthly SDK downloads, and Temporal, which keeps long agent tasks from failing, was valued at $12.55B. Pick one tool per layer, and favor ones you can leave.

</section>

*If you already know this:* skip to the ownership notes. At least 10 tools here changed owner, or were agreed to be bought, in 2026. Most of them sit in gateways, evals and observability.

## Key facts

| Fact | As of | Source |
|---|---|---|
| MCP has over 97 million monthly SDK downloads and about 10,000 active servers | Dec 2025 | [MCP blog](https://blog.modelcontextprotocol.io/posts/2025-12-09-mcp-joins-agentic-ai-foundation/) |
| Temporal raised $550M at a $12.55B valuation, up from $5B in February | Sep 2026 | [Temporal](https://temporal.io/blog/temporal-raises-usd550m-series-e-at-usd12-55b-valuation-ai) |
| LangChain raised $300M | Nov 2026 | [SiliconANGLE](https://siliconangle.com/2026/11/12/ai-agent-tooling-provider-langchain-secures-300m-investment/) |
| Exa raised $250M at a $2.2B valuation for its search API for agents | May 2026 | [Exa](https://exa.ai/blog/announcing-series-c) |
| OpenAI shut down hosted Evals, Agent Builder and prompt objects on Nov 30, 2026 | Nov 2026 | [OpenAI](https://developers.openai.com/api/docs/deprecations.md) |
| Dynatrace completed its acquisition of Arize on Oct 1, 2026 | Oct 2026 | [Dynatrace](https://dynatrace.com/news/press-release/dynatrace-completes-acquisition-of-arize) |
| Palo Alto Networks completed its acquisition of Portkey | May 2026 | [Palo Alto Networks](https://www.paloaltonetworks.com/company/press/2026/palo-alto-networks-completes-acquisition-of-portkey-to-secure-ai-agents) |
| Only 18% of organizations use AI evaluation tools; Gartner projects 60% by 2028 | Feb 2026 | [Sayari, citing Gartner](https://sayari.com/blog/gartner-ai-tprm-category/) |

## How the list was chosen

A tool made the list if a team building agents in 2027 would reasonably shortlist it for one layer of the stack. Criteria:

1. **It does one job in the agent stack** (model access, routing, state, memory, retrieval, tools, testing, safety or data) and you can buy or download it today.
2. **Evidence of use**: published pricing, GitHub adoption, disclosed customers or a 2026 funding or acquisition event with a source.
3. **A mix of open source and managed**, because many buyers need both: open source for control, managed for speed.

**Excluded:** tools with no evidence of use in 2026, shut-down products (for example Humanloop, which closed in September 2025), consulting firms and pure model labs without a developer API. Sixteen companies here also have a full company review (valuation, backers, business) in the [Top 100 AI companies](https://lowob.com/research/top-100-ai-companies-2027/) list: Mistral, DeepSeek, Baseten, Fireworks, Together, Modal, fal, Groq, Cerebras, Hugging Face, Anyscale, Glean, Supabase, Tavily, Perplexity and Databricks. This list covers them only as building blocks.

**How to read the order:** entries are grouped by layer, roughly in the order you would build: models, routing, frameworks, orchestration, memory, retrieval, search, browsers, tools, observability, guardrails, data. Numbers 1 to 100 are for reference only. They are not a ranking.

**Checked:** November 29 to 30, 2026. Most entries carry one figure or status from a source seen during research. The 21 tools marked "not rechecked" in the dataset get a description of what they do and nothing more: their 2026 pricing and funding were not confirmed, so check both before you buy. Prices are list prices and change often.

**Not an endorsement, not paid:** nobody paid to be included, and inclusion is not a recommendation. **lowob** does not list companies it advises.

## What does the list look like?

*Chart: **lowob** RESEARCH. Source: [officechai](https://officechai.com/ai/most-valuable-ai-startups-nov-2026/) (Nov 2026); [Temporal](https://temporal.io/blog/temporal-raises-usd550m-series-e-at-usd12-55b-valuation-ai) (Sep 2026); [TechCrunch](https://techcrunch.com/2026/07/01/neocloud-together-ai-raises-800m-leaps-to-8-3b-valuation) (Jul 2026); [Exa](https://exa.ai/blog/announcing-series-c) (May 2026).*

![Horizontal bar chart of latest reported valuations: Baseten $30B, Fireworks AI $17.5B, fal $16B, Modal $15.75B, Temporal $12.55B, Supabase $10B, Together AI $8.3B, Exa $2.2B.](https://lowob.com/assets/research/top100/top-100-ai-agent-infrastructure-2027-1.svg)

Chart: **lowob** RESEARCH. [Link to this chart](#figure-1)

Temporal is the number to notice: its valuation went from $5B in February 2026 to $12.55B in September, because agents that run for minutes or hours need the same crash-proof plumbing as payment systems.

*Chart: **lowob** RESEARCH. Source: **lowob** RESEARCH count of this list.*

![Bar chart of entries per category: Model APIs 15, Gateways 6, Frameworks 10, Orchestration 6, Memory 6, Vector DBs 8, Search APIs 6, Browsers 6, MCP and payments 11, Observability 10, Guardrails 9, Semantic layers 7.](https://lowob.com/assets/research/top100/top-100-ai-agent-infrastructure-2027-2.svg)

Chart: **lowob** RESEARCH. [Link to this chart](#figure-2)

If you already know this: the useful column in the dataset is ownership. Gateways, observability and evals were bought in 2026 by security, database, monitoring and model companies. Pick tools whose data you can export, because the owner of your tool may change again in 2027.

## Model APIs and inference

### 1. Anthropic Claude Platform

**Model API · Sonnet 5.5 at $2 input, $10 output per million tokens**

The API behind Claude, and the model most agent builders on this list test against. Haiku 5.5 lists at $0.10 input and $0.50 output per million tokens for prompts up to 100,000 tokens, cheap enough to be the default for routing and classification steps. Long-context and tool-heavy runs cost far more than the headline rate suggests, so price a whole task before you compare token rates. ([source](https://platform.claude.com/docs/en/about-claude/pricing))

### 2. OpenAI API

**Model API · Evals, Agent Builder and prompt objects shut down Nov 30, 2026**

Still the default model vendor in most buyer comparisons, and in 2026 it started pruning its own tooling. Hosted Evals, Agent Builder and the prompts endpoint shut down on November 30, 2026, and no new self-serve fine-tuning jobs start from December 15, 2026. An agent's control plane shouldn't rest on vendor features that can go away with six months' notice. ([source](https://developers.openai.com/api/docs/deprecations.md))

### 3. Google Gemini API and AI Studio

**Model API**

Google's developer route to Gemini models: AI Studio for prototyping, Vertex AI for enterprise deployment. If your agent lives next to Google Workspace data, Google now pushes you toward its own Workspace MCP servers (entry 66). Free-tier and enterprise terms treat your data differently, so check which one you're on. ([source](https://blog.google/authors/logan-kilpatrick/))

### 4. Amazon Bedrock

**Managed model platform · Guardrails prompt-attack checks at $0.08 per 1,000 text units**

AWS's managed menu of models from Anthropic, Meta, Mistral and others, with agents, knowledge bases and guardrails on one bill. Procurement likes it because everything stays inside an existing AWS agreement. Features differ by region and by model, so confirm both before you commit a design. ([source](https://aws.amazon.com/bedrock/pricing/))

### 5. Microsoft Foundry

**Managed model platform · one of four official routes for the Claude Agent SDK**

Microsoft's platform for deploying models and agents on Azure. Anthropic lists it as one of the routes for the Claude Agent SDK, next to Bedrock and Google's agent platform, and it suits teams whose identity, data and compliance already sit in Azure. Microsoft's model mix is still shifting; ask which model sits behind each service you buy. ([source](https://code.claude.com/docs/en/agent-sdk/overview))

### 6. Mistral AI

**Model API · $24B valuation**

Europe's best-known model company, with open-weight and commercial models you can host yourself. For agent builders the reason to care is data residency: some buyers will only approve EU-hosted inference. Licenses differ by model. ([source](https://officechai.com/ai/most-valuable-ai-startups-nov-2026/))

### 7. DeepSeek

**Open-weight models · $89B valuation**

The Chinese lab whose low-cost open-weight models reset what people expect to pay for reasoning. Builders run its weights through third-party hosts to cut cost on bulk steps, though many enterprise buyers won't approve China-linked models for regulated data, whoever hosts them. ([source](https://officechai.com/ai/most-valuable-ai-startups-nov-2026/))

### 8. Baseten

**Inference platform · $30B valuation**

The most valuable pure inference company on officechai's November 2026 list. Baseten hosts open and custom models in production, so it's the call when you move off a closed API to your own fine-tuned model and want someone else to run the GPUs. The valuation runs well ahead of any revenue it has disclosed. ([source](https://officechai.com/ai/most-valuable-ai-startups-nov-2026/))

### 9. Fireworks AI

**Inference platform · $17.5B valuation**

Fast serving for open models, with fine-tuning and function calling aimed at agent workloads. Teams use it to cut latency on the many small calls an agent makes. Speed depends on model, region and batch size, so benchmark your own traffic before you believe anyone's chart. ([source](https://officechai.com/ai/most-valuable-ai-startups-nov-2026/))

### 10. Together AI

**Inference and training cloud · $8.3B valuation after an $800M raise**

A neocloud that serves open models through an API and rents GPU clusters for training. It raised $800M in July 2026. Handy when you want open models without owning hardware, but capacity and pricing tighten when demand spikes. Get committed capacity in writing. ([source](https://techcrunch.com/2026/07/01/neocloud-together-ai-raises-800m-leaps-to-8-3b-valuation))

### 11. Modal

**Serverless compute · $15.75B valuation**

Serverless GPUs and containers that start in seconds, popular for agent tools, batch jobs and sandboxed code, and somewhere between a model API and a full cloud account. Per-second billing is cheap for bursts and expensive for anything always on. ([source](https://officechai.com/ai/most-valuable-ai-startups-nov-2026/))

### 12. fal

**Generative media inference · $16B valuation**

Fast inference for image, video and audio models. More agents now produce media as well as text, which is why fal is on this list. Media models change monthly; write quality tests for the output and let the model name change underneath them. ([source](https://officechai.com/ai/most-valuable-ai-startups-nov-2026/))

### 13. Groq

**Inference chips and cloud · NVIDIA licensing deal of about $20B**

Known for very fast token generation on its own chips. In December 2025 NVIDIA licensed Groq's technology and hired its leaders in a roughly $20B deal that left Groq a separate company. With key staff now at NVIDIA, the roadmap is harder to read. ([source](https://www.tomshardware.com/tech-industry/semiconductors/nvidia-confirms-20-billion-groq-deal-to-bolster-ai-inference-dominance))

### 14. Cerebras

**Wafer-scale inference · $5.55B IPO, May 2026**

Very fast inference on wafer-scale chips, sold through its own cloud. The $5.55B IPO in May 2026 was the biggest US listing of the year when it happened. Worth a look where response time is the product (voice agents, say), as long as you can live with a narrower model choice than general hosts offer. ([source](https://dealroom.co/news/128936-cerebras-raises-5-55b-in-biggest-us-ipo-of-2026/))

### 15. Hugging Face

**Model hub and inference · NVIDIA to buy for about $12.9B**

Where most open models and datasets live, plus hosted inference endpoints. NVIDIA confirmed on September 3, 2026 that it will buy the company. The thing to watch is whether hosting, pricing and access stay neutral across chip vendors once the deal closes. ([source](https://techcrunch.com/2026/09/03/nvidia-confirms-it-will-buy-hugging-face-for-12-9-billion/))

## Gateways and routing

### 16. OpenRouter

**Model router · 5.5% platform fee on Standard; Stripe agreed to buy (Aug 2026)**

One API key for hundreds of models from many providers, with routing and fallbacks. Bring-your-own-key traffic pays no platform fee on the first $25,000 of list-price inference a month, then 5%. On November 22, 2026 OpenRouter off-boarded three providers and pulled 125 endpoints from zero-data-retention eligibility after prompt leaks, a reminder that your data policy is only as good as the provider each request lands on. ([source](https://openrouter.ai/pricing))

### 17. LiteLLM

**Open-source gateway · MIT license, 100+ providers behind one endpoint**

A self-hosted proxy that puts many providers behind one OpenAI-compatible endpoint, with keys, budgets and caching. If security wants model traffic inside your own network, start here. You'll own uptime, upgrades and logging. ([source](https://docs.litellm.ai/docs/simple_proxy))

### 18. Prisma AIRS AI Gateway (formerly Portkey)

**AI gateway · acquisition completed May 2026**

Routing, guardrails and spend control across model providers. Palo Alto Networks completed the acquisition and folded Portkey into its Prisma AIRS AI Gateway; the open-source gateway is still on GitHub. Expect the product to follow a security vendor's roadmap from here. ([source](https://www.paloaltonetworks.com/company/press/2026/palo-alto-networks-completes-acquisition-of-portkey-to-secure-ai-agents))

### 19. Cloudflare AI Gateway

**Managed gateway · core features free; 5% fee on Unified Billing credits**

Logging, caching, rate limits and retries in front of model APIs, on Cloudflare's network, and a quick way to stand up a first gateway. Cache TTL runs from 60 seconds to one month, but matching is exact-match only, and agent prompts vary too much for that to hit often. ([source](https://developers.cloudflare.com/ai-gateway/reference/pricing/))

### 20. Helicone

**Gateway and logging · maintenance mode since joining Mintlify (Mar 2026) · sold on to Experiential Labs (Dec 2026, reported)**

An open-source proxy for logging and cost tracking that a lot of teams adopted early. After joining Mintlify on March 3, 2026 it went into maintenance mode (security updates, new model support, fixes). It was then sold on to Experiential Labs on December 6, 2026 (reported), and Dealroom reports that existing URLs, keys and SDKs keep working. Keep it running while you plan a migration. Don't start a new project on it. ([source](https://helicone.ai/blog/joining-mintlify), [Dealroom](https://dealroom.co/news/179168-experiential-labs-acquires-llm-observability-startup-helicone/))

### 21. Kong AI Gateway

**API gateway with AI plugins**

Kong's API gateway with plugins for routing and governing model traffic. If your platform team already runs Kong for regular APIs, one control point for both is appealing. The AI plugins are younger than the core gateway, so test them on your own traffic.

## Agent frameworks and SDKs

### 22. LangGraph and LangChain

**Agent framework · LangChain raised $300M (Nov 2026); LangGraph about 44.0k GitHub stars**

LangGraph is the graph-based framework for agents that need state, checkpoints and human approval steps. LangChain is the wider toolkit around it, with LangSmith for tracing, and the $300M raise makes it the best-funded independent framework company. Pin versions and read the upgrade notes, because the abstractions move. ([source](https://siliconangle.com/2026/11/12/ai-agent-tooling-provider-langchain-secures-300m-investment/))

### 23. CrewAI

**Multi-agent framework · about 60.6k GitHub stars, MIT license**

The most-starred framework checked in November 2026: Python, built for teams of role-based agents, with Flows when you need a tighter pipeline. Default persistence is SQLite. Swap in a real database before production. ([source](https://github.com/crewAIInc/crewAI))

### 24. OpenAI Agents SDK

**Agent SDK · about 30.4k GitHub stars, MIT license**

OpenAI's lightweight SDK for agents, handoffs, guardrails and tracing, with MCP support, and a sensible start if most of your models are OpenAI's. With Agent Builder shut down in November 2026, the SDK is the supported path. Keep your logic in code you own. ([source](https://github.com/openai/openai-agents-python))

### 25. Claude Agent SDK

**Agent SDK · no license fee; Python and TypeScript**

Puts the agent loop behind Claude Code inside your own app: tools, file access, sessions and permissions. You pay API token rates plus any paid tools. Anthropic suggests starting at 1 GiB RAM, 5 GiB disk and 1 CPU per agent. Read the license, too: it ships under Anthropic's Commercial Terms and isn't open source. ([source](https://code.claude.com/docs/en/agent-sdk/overview))

### 26. Google Agent Development Kit (ADK)

**Agent SDK**

Google's open-source kit for agents, built to pair with Gemini and Google Cloud's agent services. If you're standardizing on Google Cloud it's the obvious one to try. If portability matters, check how much of the tooling assumes Google-hosted services.

### 27. Microsoft Agent Framework

**Agent SDK**

Microsoft's .NET and Python framework for agents, positioned as the successor to its earlier agent libraries, and where Azure and Microsoft 365 shops will end up. The naming and packaging have changed more than once, so confirm the current package before you start.

### 28. Pydantic AI

**Agent framework**

From the team behind the Pydantic validation library, and built around typed inputs and outputs. Engineers who want agents to behave like ordinary, testable Python tend to like it. It has fewer prebuilt integrations than the bigger frameworks.

### 29. Mastra

**TypeScript agent framework**

A TypeScript framework for agents, workflows and retrieval, for web teams that would rather not switch to Python. Young project; check the release cadence and how often it breaks things.

### 30. LlamaIndex

**Retrieval and agent framework**

Best known for connecting models to your documents (parsing, indexing, retrieval), now stretched to agent workflows. Pick it when the hard part of your agent is reading messy files. Your parsing and chunking choices will move retrieval quality more than the framework will.

### 31. Vercel AI SDK

**TypeScript model SDK**

A TypeScript library for calling models, streaming responses and wiring tools into web apps, used widely for chat and agent interfaces. It's a building block and won't run the agent for you; state and retries are your job.

## Orchestration and durable execution

### 32. Temporal

**Durable execution · $12.55B valuation after a $550M Series E (Sep 2026)**

Keeps long-running workflows alive through crashes and retries, which is what multi-step agents need. Temporal reports about 4,300 paying customers (up 139%), 1.9 trillion billable actions in August 2026, and OpenAI's use up 60-fold in under a year. The valuation more than doubled from $5B in February. Teams new to workflow code should expect a real learning curve. ([source](https://temporal.io/blog/temporal-raises-usd550m-series-e-at-usd12-55b-valuation-ai))

### 33. Inngest

**Durable functions · named as a smaller Temporal rival**

Event-driven durable functions, for developers who want retries and step functions without running a workflow cluster. TNW lists it among Temporal's smaller rivals. ([source](https://thenextweb.com/news/temporal-550m-series-e-12-55bn-valuation-lightspeed))

### 34. Restate

**Durable execution · named as a smaller Temporal rival**

TNW names Restate as a Temporal rival too. It's a lightweight durable execution engine for services and agents, worth testing if you want durable steps with less to operate. The community is smaller, so check it supports your language. ([source](https://thenextweb.com/news/temporal-550m-series-e-12-55bn-valuation-lightspeed))

### 35. Trigger.dev

**Background jobs for TypeScript · named as a smaller Temporal rival**

Open-source background jobs and long-running tasks for TypeScript teams, used more and more to run agent steps. Test the limits on run time and concurrency before you design around them. ([source](https://thenextweb.com/news/temporal-550m-series-e-12-55bn-valuation-lightspeed))

### 36. Anyscale (Ray)

**Distributed compute · Nscale agreed to acquire (Jul 2026)**

The company behind Ray, the open-source framework for spreading Python and AI jobs across many machines. Nscale agreed to acquire it on July 30, 2026. Ray stays open source, and the managed service now belongs to a neocloud.

### 37. Zapier Agents

**No-code agents · Pro from $33.33 a month (annual) for 1,500 activities**

Agents for non-engineers, built on Zapier's huge catalog of app connectors. For an operations team that wants to test an idea before engineering gets involved, nothing is quicker. Pricing runs on activities, and a chatty agent burns through them fast.

## Memory and context

### 38. Mem0

**Agent memory · Apache 2.0 open source; free plan with 1,000 retrievals a month**

Extracts and stores facts about users and sessions so an agent remembers across conversations. Besides the 1,000 free retrievals a month, the free plan gives 10,000 add requests in the first 30 days. Extracted memories can be wrong, so let users see and delete them. The [memory tools comparison](https://lowob.com/research/mem0-vs-zep-vs-supermemory/) has the detail. ([source](https://mem0.ai/pricing))

### 39. Zep and Graphiti

**Temporal knowledge graph memory · Flex from $125 a month for 50,000 credits**

Zep stores memory as a graph that tracks how facts change over time, and its engine, Graphiti, is Apache 2.0. Billing is one credit per episode up to 350 bytes; retrieval and storage are free. Graph memory is powerful and harder to debug than plain text. ([source](https://www.getzep.com/pricing))

### 40. Supermemory

**Memory API · plans from free to $399 a month**

Free, Pro ($19), Max ($100) and Scale ($399) monthly plans, plus $5 per million tokens for plain-text memory. Simple to add to a chat product. It's newer than Mem0 and Zep, so run your own retrieval tests first. ([source](https://supermemory.ai/pricing))

### 41. Letta

**Stateful agent platform**

Letta grew out of the MemGPT research project, and its agents manage their own long-term memory, which appeals if you want memory designed in from day one.

### 42. Glean

**Enterprise search and context · $7.2B valuation (Series F)**

Indexes company apps so agents and employees can search across them with permissions intact, and now pitches a context graph on top. For many enterprises it's the shortest route to giving agents company knowledge, provided it connects to the systems you actually use. ([source](https://www.glean.com/blog/glean-series-f-announcement?=undefined))

### 43. Neo4j

**Graph database · context graphs built on knowledge graphs**

The best-known graph database, now pitched as the base layer for agent context graphs that link people, accounts, decisions and time. Reach for it when relationships matter more than text similarity, and decide up front who owns the schema. The [context graph explainer](https://lowob.com/research/what-is-a-context-graph/) covers the idea. ([source](https://neo4j.com/blog/agentic-ai/context-graph-vs-knowledge-graph/))

## Vector databases and retrieval

### 44. Pinecone

**Managed vector database · $20-a-month Builder tier (May 2026)**

The best-known managed vector database claims 9,000 customers and launched Nexus and a $20 Builder tier in 2026. Reported revenue fell from $27M in 2024 to $14M in 2025, and a 2025 report that it explored a sale is unconfirmed. Those revenue figures come from a competitor's blog; treat them as reported and unaudited. ([source](https://www.actian.com/blog/developer/state-of-vector-databases-q2-2026/))

### 45. Qdrant

**Open-source vector database · $50M Series B (Mar 2026)**

Open source and written in Rust, with a managed cloud. Qdrant raised a $50M Series B on March 12, 2026, passed 250 million downloads and had about 32,400 GitHub stars by June. Self-hosting stays cheap right up until you need high availability. ([source](https://www.actian.com/blog/developer/state-of-vector-databases-q2-2026/))

### 46. Weaviate

**Open-source vector database · Flex cloud plan $45 a month**

Hybrid keyword and vector search comes built in. In October 2025 Weaviate's cloud swapped its $25 plan for a $45 Flex plan, an 80% increase, so model your bill at the scale you expect to reach. ([source](https://www.actian.com/blog/developer/state-of-vector-databases-q2-2026/))

### 47. Milvus (Zilliz)

**Open-source vector database · 44,000+ GitHub stars**

The most-starred open-source vector database, built for very large collections, with Zilliz selling the managed version. If you run it, patch CVE-2026-26190 (CVSS 9.8); the fix is in 2.5.27+ and 2.6.10+. ([source](https://www.actian.com/blog/developer/state-of-vector-databases-q2-2026/))

### 48. Chroma

**Open-source embedding store · 28,000+ GitHub stars**

The easy local vector store that a lot of agent tutorials start with, and fine for prototypes and small apps. Its developer mindshare fell from 15.6% to 13.4% year over year in the available figures. Check its cloud at your scale before committing. ([source](https://www.actian.com/blog/developer/state-of-vector-databases-q2-2026/))

### 49. LanceDB

**Embedded vector database · mindshare up from 6.7% to 9.6%**

Embedded and file-based, built on the Lance columnar format, and good with multimodal data. It raised a $30M Series A in June 2025 and gained mindshare through 2026. Whether an embedded database suits you depends on your architecture. ([source](https://www.actian.com/blog/developer/state-of-vector-databases-q2-2026/))

### 50. Supabase (Postgres and pgvector)

**Postgres platform · $10B valuation (Jun 2026)**

Hosted Postgres with pgvector, so your vectors sit next to your app data. For most agents under a few million documents, this is probably the cheapest sensible choice. Tune your indexes before you blame the database. ([source](https://techcrunch.com/2026/06/05/supabase-doubles-valuation-to-10b-in-8-months/))

### 51. Oracle Database 26ai

**Database with vector search · on-premises release Jan 2026**

Oracle's database with built-in vector search, released for on-premises Linux in January 2026. Plenty of regulated firms keep core data in Oracle and would rather not copy it out. The licensing bill usually settles this one before the feature list does. ([source](https://www.actian.com/blog/developer/state-of-vector-databases-q2-2026/))

## Search and web data for agents

### 52. Exa

**Search API for agents · $2.2B valuation after a $250M Series C (May 2026)**

A search engine built for AI agents to query. Exa reports over 400,000 developers, 5,000+ companies on its API, sub-200ms latency and crawlers tracking 500 billion+ URLs, with Cursor, Cognition and HubSpot among its customers. Coverage still varies by niche, so run your own queries. ([source](https://exa.ai/blog/announcing-series-c))

### 53. Parallel Web Systems

**Web research API · $100M Series A (Nov 2025), $740M post-money**

Parag Agrawal's company sells search and multi-step research APIs to agents. Sacra lists Search at $5 per 1,000 requests and Task runs at $5 to $25 per 1,000. The same Sacra page shows a $2B 2026 valuation with no explanation, so treat it as unconfirmed. ([source](https://sacra.com/research/parallel))

### 54. Tavily (Nebius)

**Search API for agents · acquired by Nebius**

A search API that shows up in a lot of agent frameworks, now owned by the neocloud Nebius, so expect pricing and priorities to tilt toward Nebius customers.

### 55. Firecrawl

**Web scraping API**

Turns websites into clean text or structured data a model can read, so it turns up in most agents that research or monitor sites. Respect site terms and robots rules. Scraping disputes are a growing legal risk. ([source](https://signalcensus.pages.dev/articles/browser-agents-2026-300m-race))

### 56. Brave Search API

**Independent web index · about 30 billion pages; $5 per 1,000 requests**

One of the few independent web indexes you can query by API, often the raw search source under an agent. It hands back results and leaves extraction and ranking for your use case to you. ([source](https://sacra.com/research/parallel))

### 57. Perplexity API

**Answer engine API · $21B company valuation**

Returns cited answers in one call, with sub-500ms latency per Sacra. The trade is that you inherit Perplexity's source choices, so log the citations for audit. ([source](https://officechai.com/ai/most-valuable-ai-startups-nov-2026/))

## Browsers and sandboxes

### 58. Browserbase

**Cloud browsers for agents · $300M valuation at its $40M Series B (Jun 2025)**

Real browsers in the cloud that agents can use to click, log in and extract data, with the open-source Stagehand framework on top (reported at 5.78M npm downloads in August 2026). It joined Cloudflare's signed-agents program in 2025. The available 2026 platform figures came from a third-party history rather than Browserbase itself. ([source](https://www.taskade.com/blog/history-of-browserbase.md))

### 59. Browser Use

**Open-source browser agent · $17M seed (Mar 2025)**

An open-source library that lets models drive a browser, backed by a Felicis-led seed, and a quick way to prototype a web task. Browser agents are slow and break when sites change; budget for retries and human review. ([source](https://signalcensus.pages.dev/articles/browser-agents-2026-300m-race))

### 60. Skyvern

**Browser workflow automation · $2.7M seed**

Uses vision models to fill in forms and finish browser workflows on sites it hasn't seen before. Small company. Read the support terms before it touches a critical process. ([source](https://signalcensus.pages.dev/articles/browser-agents-2026-300m-race))

### 61. E2B

**Code sandboxes for agents**

Secure cloud sandboxes where agents run the code they write, now a standard part of coding and data-analysis agents. Check the session length limits.

### 62. Daytona

**Agent sandboxes**

Fast-starting development environments, repositioned as sandboxes for AI agents. A search-result headline reported a $60M Series B at a $1B valuation; the article itself couldn't be opened, so treat that figure as unconfirmed.

### 63. Steel

**Open-source browser API**

Steel is an open-source headless browser API for agents, and cheaper than a fully managed browser cloud if you can run it yourself.

## MCP, tool access and agent payments

### 64. Model Context Protocol (MCP)

**Open standard · 97M+ monthly SDK downloads and about 10,000 active servers**

The standard way to plug tools and data into agents, governed since December 9, 2025 by the Agentic AI Foundation at the Linux Foundation. ChatGPT, Claude, Grok Build (formerly Cursor), Gemini, Microsoft Copilot and VS Code all act as clients. Every MCP server you connect is a new attack surface; review its permissions the way you would an API key. More in [MCP vs A2A](https://lowob.com/research/mcp-vs-a2a/). ([source](https://blog.modelcontextprotocol.io/posts/2025-12-09-mcp-joins-agentic-ai-foundation/))

### 65. Agentic AI Foundation (AAIF)

**Standards body · founded by Anthropic, Block and OpenAI**

The Linux Foundation project that holds MCP, Block's goose agent and OpenAI's AGENTS.md, with Google, Microsoft, AWS, Cloudflare and Bloomberg as supporters. Follow it for spec changes before they reach your tools. Vendors will ship extensions faster than any foundation moves. ([source](https://linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation))

### 66. Google Workspace MCP servers

**9 GA servers; agents must use them for Workspace data from Feb 1, 2027**

Official MCP servers for Gmail, Drive, Docs, Sheets, Slides, Calendar, Chat, Tasks and People. The Standard Tier is free up to 5,000 requests a day per project per product. From April 1, 2027, though, Gmail, Calendar and Drive MCP bill on the Scaled Tier from the first request, so budget for that now. ([source](https://developers.google.com/workspace/guides/configure-mcp-servers))

### 67. Notion MCP

**Hosted MCP server · legacy SSE endpoint retires Feb 23, 2027**

Lets agents read and write Notion pages and databases, which makes it common in internal knowledge agents. The legacy SSE endpoint retires on February 23, 2027; move before then. ([source](https://developers.notion.com/guides/mcp/get-started-with-mcp.md))

### 68. Composio

**Tool integration platform**

Handles OAuth and gives agents prebuilt, authenticated connectors to hundreds of apps, which can save weeks of integration work. In return a third party holds your users' app tokens. Review its security before you sign.

### 69. Arcade

**Agent tool auth**

Arcade's angle is authorization: agents act on a specific user's behalf instead of through one shared service account. That starts to matter the first time an agent sends an email or edits a record.

### 70. Smithery

**MCP server registry**

A public directory and hosting layer for MCP servers, good for finding what exists. Anyone can publish, so vet a server before it sees real data.

### 71. Dune MCP

**Onchain data MCP · 100+ indexed blockchains (Mar 2026)**

Launched March 3, 2026, it lets agents query Dune's onchain datasets over MCP. None of the providers checked published latency. If you're building crypto or fintech agents, start with the [onchain data APIs for agents](https://lowob.com/research/onchain-data-apis-for-ai-agents/). ([source](https://dune.com/blog/dune-mcp))

### 72. Allium MCP

**Onchain data MCP · "150+ chains"**

Of the five onchain data providers checked, Allium claims the widest chain coverage, all exposed through MCP. That claim is the vendor's own, so test the chains you need. ([source](https://docs.allium.so/ai/mcp/overview))

### 73. x402

**Agent payment protocol · x402 Foundation live Jul 14, 2026 with 40 members**

Pay-per-request over HTTP, often in stablecoins, now run by a foundation under the Linux Foundation. Coinbase's facilitator charges nothing for the first 1,000 transactions a month, then $0.001 each. Card networks are pushing rival schemes; [agent payment protocols](https://lowob.com/research/what-are-agent-payment-protocols/) compares them. ([source](https://www.linuxfoundation.org/press/linux-foundation-announces-operational-launch-of-x402-foundation-to-standardize-internet-native-payments-for-ai-agents-and-applications))

### 74. Machine Payments Protocol (MPP)

**Agent payment protocol · Stripe and Tempo, Mar 18, 2026**

Stripe's protocol for machines paying machines, built with its Tempo chain, and the newest of the six main agent payment protocols. Stripe also agreed to buy OpenRouter in 2026. Expect payments and model routing to end up under one roof. ([source](https://stripe.com/blog/machine-payments-protocol))

## Observability and evals

### 75. Langfuse (ClickHouse)

**LLM observability · Core plan $29 a month; MIT-licensed core**

Open-source tracing, prompt management and evals, acquired by ClickHouse on January 16, 2026. The core stays MIT licensed and self-hostable, and its paid plan is the cheapest in these comparisons. The roadmap now lives inside a database company. Prices are in [LLM observability pricing](https://lowob.com/research/llm-observability-pricing-compared/). ([source](https://langfuse.com/pricing))

### 76. LangSmith

**Tracing and evals · base traces kept 14 days**

LangChain's observability and evaluation product, tightly tied to LangGraph. Overage was reported at $5.00 per 1,000 traces in July 2026. Fourteen days of base retention is short; if you need audit trails, pay for extended retention. ([source](https://www.langchain.com/pricing))

### 77. Arize AX and Phoenix (Dynatrace)

**Observability and evals · Dynatrace completed acquisition Oct 1, 2026**

Arize's commercial AX platform and open-source Phoenix now belong to Dynatrace after a deal of about $915M, and both stay supported. Dynatrace customers get an easy fit. Budget carefully: at 600,000 runs a month, Arize AX Pro was the priciest list option in the worked example. ([source](https://dynatrace.com/news/press-release/dynatrace-completes-acquisition-of-arize))

### 78. Braintrust

**Evals platform**

AI product teams use Braintrust to score prompts and models before release. After 2026's acquisitions it's one of the few large independents left in evals.

### 79. Weights & Biases Weave (CoreWeave)

**Tracing and evals · owned by CoreWeave**

W&B's toolkit for tracing and evaluating LLM apps, and the natural add if you already track training runs in W&B. A compute vendor owns it now, which may shape priorities.

### 80. Splunk Agent Observability (formerly Galileo)

**Evals and guardrails · Cisco completed acquisition May 2026**

Evaluation and runtime protection for LLM apps, now inside Splunk. It makes sense if security and observability already run on Splunk; expect the product-line integration to take a while. ([source](https://www.splunk.com/de_de/form/gartner-market-guide-for-ai.html))

### 81. Traceloop and OpenLLMetry (ServiceNow)

**OpenTelemetry instrumentation · acquired by ServiceNow, Mar 2026**

OpenLLMetry instruments LLM calls with OpenTelemetry, so AI traces go to whatever backend you already use, and it stays Apache 2.0 after ServiceNow bought Traceloop. The commercial features follow ServiceNow's roadmap. ([source](https://www.traceloop.com/blog/traceloop-is-joining-servicenow))

### 82. Promptfoo (OpenAI)

**Open-source evals and red teaming · OpenAI announced acquisition Mar 9, 2026**

A command-line tool for testing prompts and red-teaming apps. OpenAI now recommends it as the path off hosted Evals, which shut down on November 30, 2026. A model vendor owns your eval tool in that case, so keep the tests portable. See [OpenAI Evals alternatives](https://lowob.com/research/openai-evals-alternatives/). ([source](https://openai.com/blog/openai-to-acquire-promptfoo))

### 83. Datadog LLM Observability

**APM add-on**

Traces LLM calls inside the monitoring tool many engineering teams already pay for, which makes it the easy path for them. Bills are usage-based and climb with trace volume.

### 84. OpenTelemetry GenAI conventions

**Open standard · first standalone release v0.1.0 (Nov 2026)**

The shared naming scheme for AI traces (gen_ai.\*), now in its own repository, with a v0.1.0 release commit dated November 21, 2026. Every signal is still at Development status. Expect renames, and don't hard-code attribute names in dashboards. For scale: Gartner says only 18% of organizations use AI evaluation tools today and projects 60% by 2028. ([source](https://raw.githubusercontent.com/open-telemetry/semantic-conventions-genai/main/CHANGELOG.md))

## Guardrails and AI security

### 85. Lakera (Check Point AI Guardrails)

**Prompt-injection defense · 95.2% on Lakera's own PINT benchmark**

A prompt-injection and data-leak filter, now sold as Check Point AI Guardrails. Its top published score comes from PINT, a 4,314-input benchmark Lakera runs itself, so test it against attacks on your own app. [LLM guardrails tools](https://lowob.com/research/llm-guardrails-tools/) compares the field. ([source](https://github.com/lakeraai/pint-benchmark))

### 86. NVIDIA NeMo Guardrails

**Open-source guardrails toolkit**

A toolkit for scripting what a model may and may not do, with input and output checks. The rules live in code you control, and they need upkeep as your app changes. ([source](https://github.com/NVIDIA/NeMo-Guardrails))

### 87. Guardrails AI

**Open-source output validation**

A Python library and hub of validators that check model output for format and content. Most useful for structured outputs such as JSON. Each validator adds latency to every call. ([source](https://github.com/guardrails-ai/guardrails))

### 88. Llama Prompt Guard 2

**Open classifier · 92.4 ms (86M) or 19.3 ms (22M) per check on an A100**

Meta's small open models for flagging prompt injections and jailbreaks, and the only option checked with published latency (measured on 512-token inputs). Classifiers miss new attack styles, so pair them with tight permissions. ([source](https://huggingface.co/meta-llama/Llama-Prompt-Guard-2-86M))

### 89. Amazon Bedrock Guardrails

**Managed guardrails · $0.08 per 1,000 text units for prompt-attack checks**

Content filters, PII masking and prompt-attack checks for Bedrock models, also callable for outside models through its checks API. Per-check pricing adds up on a high-volume agent. ([source](https://aws.amazon.com/bedrock/pricing/))

### 90. Google Model Armor

**Managed guardrails · 2M tokens free a month, then $0.10 per million**

Google Cloud's service for screening prompts and responses, priced per token. Billing sits inside Security Command Center, so bring your security team in early. ([source](https://cloud.google.com/security-command-center/pricing))

### 91. Azure AI Content Safety (Prompt Shields)

**Managed guardrails · 5,000 free text records a month**

Microsoft's jailbreak and injection detection for Azure-hosted apps. The free tier is small; price production volume before launch. ([source](https://azure.microsoft.com/en-us/pricing/details/cognitive-services/content-safety/))

### 92. Cisco AI Defense and aibom

**AI security · open-source AIBOM generator (Apache 2.0)**

Cisco's AI security line, plus a free tool that builds an AI bill of materials listing the models, datasets and tools your system uses. An AIBOM only helps if someone keeps it current. See [AI BOM tools](https://lowob.com/research/ai-bom-tools/). ([source](https://pypi.org/p/cisco-aibom/))

### 93. Snyk AIBOM

**Developer security · AIBOM command in the Snyk CLI**

Adds AI components to the dependency scanning your engineers probably already run. Every vendor, Snyk included, is still catching up on agent tools and MCP servers. ([source](https://docs.snyk.io/developer-tools/snyk-cli/commands/aibom))

## Data and semantic layers

### 94. dbt Semantic Layer

**Metrics layer · Starter $100 per user a month, 5,000 queried metrics**

Define metrics once in MetricFlow (Apache 2.0) and serve them to BI tools and agents, with an official MCP server. Any agent that answers revenue questions needs this or something like it, and the definitions are only as good as the people who own them. [Semantic layer tools compared](https://lowob.com/research/semantic-layer-tools-compared/) has the alternatives. ([source](https://www.getdbt.com/pricing))

### 95. Cube

**Semantic layer · Starter $40 per developer a month plus compute**

Open-core, with APIs and an MCP server, and the cheapest published paid semantic layer found. Compute is billed on top. Agents can run a lot of queries, so estimate that volume first. ([source](https://cube.dev/pricing))

### 96. AtScale

**Semantic layer · open-sourced its SML modeling language**

An enterprise semantic layer with an open modeling language and MCP support, aimed at large BI estates, with no published pricing. ([source](https://www.businesswire.com/news/home/20240910415282/en/AtScale-Announces-the-Open-Source-Release-of-SML-A-Standard-Semantic-Modeling-Language))

### 97. Snowflake (semantic views and managed MCP)

**Data cloud · Snowflake-managed MCP server**

Semantic views and a Snowflake-managed MCP server let agents query governed data where it already lives. Every agent query burns warehouse credits. Set budgets. ([source](https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-agents-mcp))

### 98. Databricks

**Data and AI platform · $188B valuation (Jul 2026)**

Lakehouse platform with metric views, model serving and agent tooling in one place. That's the appeal and the risk: it's easy to lock in every layer at once. ([source](https://techcrunch.com/2026/07/17/databricks-hits-188b-valuation-extending-its-run-as-ais-favorite-second-act/))

### 99. Looker (Google Cloud)

**BI semantic model · Looker-managed MCP server**

Looker's LookML model is one of the oldest semantic layers, and Google now exposes it to agents through a managed MCP server. Works best if your metrics already live in LookML. ([source](https://docs.cloud.google.com/looker/docs/mcp))

### 100. ClickHouse

**Analytical database · acquired Langfuse (Jan 2026)**

The fast open-source analytical database bought Langfuse and raised $400M at a $15B valuation alongside the deal, so it now covers agent traces and the analytics behind them. One vendor for both is convenient until you want to replace one half. ([source](https://clickhouse.com/blog/clickhouse-acquires-langfuse-open-source-llm-observability))

## What **lowob** would do

1. **Draw your stack on one page.** One line per layer above, one tool per line. Empty lines are your gaps; double entries are your waste.
2. **Put a gateway and tracing in first.** Before you pick frameworks, route every model call through one gateway (LiteLLM, Cloudflare, OpenRouter) and send traces to one place (Langfuse, LangSmith or OpenTelemetry). You'll need the cost and failure data for every later choice.
3. **Make state durable before you make agents smarter.** If a task runs longer than a minute, use Temporal or a similar engine so a crash doesn't lose the work.
4. **Treat every MCP server like an API key.** List what each one can read and write, and remove write access you don't need.
5. **Write an exit note for each paid tool.** One paragraph: how you'd export data and what you'd switch to. 2026 showed that owners change fast.

## Common questions

**What is AI agent infrastructure?** It is the software around a model that lets an agent work in production: model access, routing, memory, retrieval, tool connections, durable state, monitoring, testing and safety filters. The model writes the answer; the infrastructure makes it reliable, affordable and auditable.

**What is the most important agent infrastructure tool for 2027?** For most teams, durable execution and tracing matter more than the framework. Temporal's valuation rising from $5B to $12.55B in 2026 reflects how many agent projects failed because they were unreliable. Model quality was rarely the problem.

**Is MCP the standard for agent tools?** Yes, in practice. MCP had over 97 million monthly SDK downloads and about 10,000 active servers when it moved to the Agentic AI Foundation in December 2025, and it is supported by ChatGPT, Claude, Gemini, Grok Build (formerly Cursor) and Microsoft Copilot.

**Which agent framework should I use?** Use the one that matches your language and model vendor, then keep business logic outside it. In November 2026 CrewAI had about 60.6k GitHub stars, LangGraph about 44.0k and the OpenAI Agents SDK about 30.4k; all three are MIT licensed. The [agent SDK comparison](https://lowob.com/research/agent-sdks-compared/) goes deeper.

**Do I need a vector database for an AI agent?** Often not a separate one. If you have fewer than a few million documents, Postgres with pgvector usually works. Move to Pinecone, Qdrant, Weaviate or Milvus when scale, latency or hybrid search needs justify another system.

**Which LLM observability tools were acquired in 2026?** ClickHouse bought Langfuse (January), Mintlify bought Helicone (March; sold on to Experiential Labs in December, reported), ServiceNow bought Traceloop (March), OpenAI announced Promptfoo (March), Cisco completed Galileo (May) and Dynatrace completed Arize (October). CoreWeave already owned Weights & Biases.

**How much does agent infrastructure cost?** Most layers have a free or low entry tier: Langfuse Core is $29 a month, Cube Starter $40 per developer, Pinecone Builder $20 and Cloudflare AI Gateway's core features are free. The big costs are model tokens and, at scale, observability and guardrail checks billed per call.

**Is this list ranked?** No. Entries are grouped by layer and numbered for reference. A tool's number says nothing about its quality.

## Next move

Pick the layer where your current agent fails most often (usually state, tools or monitoring), shortlist two tools from that section, and run both on one real workflow for a week.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)

[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [Claude Platform docs: Pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- [OpenAI API deprecations](https://developers.openai.com/api/docs/deprecations.md)
- [Logan Kilpatrick, Google AI Studio and the Gemini API (Google blog)](https://blog.google/authors/logan-kilpatrick/)
- [AWS: Amazon Bedrock pricing](https://aws.amazon.com/bedrock/pricing/)
- [Claude Code docs: Agent SDK overview](https://code.claude.com/docs/en/agent-sdk/overview)
- [Most valuable AI startups, Nov 2026 (officechai)](https://officechai.com/ai/most-valuable-ai-startups-nov-2026/)
- [Neocloud Together AI raises $800M, leaps to $8.3B valuation (TechCrunch, Jul 2026)](https://techcrunch.com/2026/07/01/neocloud-together-ai-raises-800m-leaps-to-8-3b-valuation)
- [NVIDIA confirms $20 billion Groq deal (Tom's Hardware, Dec 2025)](https://www.tomshardware.com/tech-industry/semiconductors/nvidia-confirms-20-billion-groq-deal-to-bolster-ai-inference-dominance)
- [Cerebras raises $5.55B in biggest US IPO of 2026 (Dealroom)](https://dealroom.co/news/128936-cerebras-raises-5-55b-in-biggest-us-ipo-of-2026/)
- [NVIDIA confirms it will buy Hugging Face for $12.9 billion (TechCrunch, Sep 2026)](https://techcrunch.com/2026/09/03/nvidia-confirms-it-will-buy-hugging-face-for-12-9-billion/)
- [OpenRouter pricing](https://openrouter.ai/pricing)
- [LiteLLM docs: AI Gateway (proxy)](https://docs.litellm.ai/docs/simple_proxy)
- [Palo Alto Networks completes acquisition of Portkey (May 2026)](https://www.paloaltonetworks.com/company/press/2026/palo-alto-networks-completes-acquisition-of-portkey-to-secure-ai-agents)
- [Cloudflare AI Gateway: Pricing](https://developers.cloudflare.com/ai-gateway/reference/pricing/)
- [Helicone joins Mintlify (Mar 3, 2026)](https://helicone.ai/blog/joining-mintlify)
- [Experiential Labs acquires LLM observability startup Helicone (Dealroom, Dec 6, 2026)](https://dealroom.co/news/179168-experiential-labs-acquires-llm-observability-startup-helicone/)
- [AI agent tooling provider LangChain secures $300M investment (SiliconANGLE, Nov 2026)](https://siliconangle.com/2026/11/12/ai-agent-tooling-provider-langchain-secures-300m-investment/)
- [CrewAI on GitHub](https://github.com/crewAIInc/crewAI)
- [OpenAI Agents SDK on GitHub](https://github.com/openai/openai-agents-python)
- [Temporal raises $550M at a $12.55B valuation (Temporal, Sep 2026)](https://temporal.io/blog/temporal-raises-usd550m-series-e-at-usd12-55b-valuation-ai)
- [Temporal raises $550m at $12.55bn to keep AI agents from failing (TNW, Sep 2026)](https://thenextweb.com/news/temporal-550m-series-e-12-55bn-valuation-lightspeed)
- [Mem0 pricing](https://mem0.ai/pricing)
- [Zep pricing](https://www.getzep.com/pricing)
- [Supermemory pricing](https://supermemory.ai/pricing)
- [Glean Series F announcement (Glean)](https://www.glean.com/blog/glean-series-f-announcement?=undefined)
- [Context graph vs knowledge graph (Neo4j)](https://neo4j.com/blog/agentic-ai/context-graph-vs-knowledge-graph/)
- [State of vector databases, Q2 2026 (Actian, a competing vendor)](https://www.actian.com/blog/developer/state-of-vector-databases-q2-2026/)
- [Supabase doubles valuation to $10B in 8 months (TechCrunch, Jun 2026)](https://techcrunch.com/2026/06/05/supabase-doubles-valuation-to-10b-in-8-months/)
- [Exa: Announcing our Series C (May 2026)](https://exa.ai/blog/announcing-series-c)
- [Parallel Web Systems (Sacra)](https://sacra.com/research/parallel)
- [Browser agents: the $300M race (Signal Census)](https://signalcensus.pages.dev/articles/browser-agents-2026-300m-race)
- [History of Browserbase, 2023 to 2026 (Taskade)](https://www.taskade.com/blog/history-of-browserbase.md)
- [MCP joins the Agentic AI Foundation (MCP blog, Dec 2025)](https://blog.modelcontextprotocol.io/posts/2025-12-09-mcp-joins-agentic-ai-foundation/)
- [Linux Foundation announces the formation of the Agentic AI Foundation](https://linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation)
- [Google Workspace: configure MCP servers](https://developers.google.com/workspace/guides/configure-mcp-servers)
- [Notion: get started with MCP](https://developers.notion.com/guides/mcp/get-started-with-mcp.md)
- [Dune blog: Dune MCP (Mar 2026)](https://dune.com/blog/dune-mcp)
- [Allium Docs: MCP overview](https://docs.allium.so/ai/mcp/overview)
- [Linux Foundation: operational launch of the x402 Foundation (Jul 2026)](https://www.linuxfoundation.org/press/linux-foundation-announces-operational-launch-of-x402-foundation-to-standardize-internet-native-payments-for-ai-agents-and-applications)
- [Stripe: Introducing the Machine Payments Protocol (Mar 2026)](https://stripe.com/blog/machine-payments-protocol)
- [Langfuse pricing](https://langfuse.com/pricing)
- [LangSmith pricing](https://www.langchain.com/pricing)
- [Dynatrace completes acquisition of Arize (Oct 2026)](https://dynatrace.com/news/press-release/dynatrace-completes-acquisition-of-arize)
- [Splunk: Gartner Market Guide for AI evaluation and observability](https://www.splunk.com/de_de/form/gartner-market-guide-for-ai.html)
- [Traceloop is joining ServiceNow (Traceloop)](https://www.traceloop.com/blog/traceloop-is-joining-servicenow)
- [OpenAI to acquire Promptfoo (OpenAI)](https://openai.com/blog/openai-to-acquire-promptfoo)
- [OpenTelemetry semantic-conventions-genai CHANGELOG](https://raw.githubusercontent.com/open-telemetry/semantic-conventions-genai/main/CHANGELOG.md)
- [Lakera: PINT benchmark](https://github.com/lakeraai/pint-benchmark)
- [NVIDIA: NeMo Guardrails on GitHub](https://github.com/NVIDIA/NeMo-Guardrails)
- [Guardrails AI on GitHub](https://github.com/guardrails-ai/guardrails)
- [Meta: Llama Prompt Guard 2 86M model card](https://huggingface.co/meta-llama/Llama-Prompt-Guard-2-86M)
- [Google Cloud: Security Command Center and Model Armor pricing](https://cloud.google.com/security-command-center/pricing)
- [Microsoft Azure: AI Content Safety pricing](https://azure.microsoft.com/en-us/pricing/details/cognitive-services/content-safety/)
- [PyPI: cisco-aibom](https://pypi.org/p/cisco-aibom/)
- [Snyk docs: snyk aibom](https://docs.snyk.io/developer-tools/snyk-cli/commands/aibom)
- [dbt pricing](https://www.getdbt.com/pricing)
- [Cube pricing](https://cube.dev/pricing)
- [AtScale open-sources SML (Business Wire, Sep 2024)](https://www.businesswire.com/news/home/20240910415282/en/AtScale-Announces-the-Open-Source-Release-of-SML-A-Standard-Semantic-Modeling-Language)
- [Snowflake docs: Snowflake-managed MCP server](https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-agents-mcp)
- [Databricks hits $188B valuation (TechCrunch, Jul 2026)](https://techcrunch.com/2026/07/17/databricks-hits-188b-valuation-extending-its-run-as-ais-favorite-second-act/)
- [Google Cloud docs: Looker-managed MCP server](https://docs.cloud.google.com/looker/docs/mcp)
- [ClickHouse acquires Langfuse (Jan 2026)](https://clickhouse.com/blog/clickhouse-acquires-langfuse-open-source-llm-observability)
- [Sayari, citing Gartner on AI evaluation tool adoption](https://sayari.com/blog/gartner-ai-tprm-category/)

[Download the full dataset (CSV)](https://lowob.com/data/top100/top-100-ai-agent-infrastructure-2027.csv)

## Changelog

- Dec 13, 2026: Helicone (#20): added that it was sold on to Experiential Labs on December 6, 2026 (reported by Dealroom).
- Nov 30, 2026: First published.
- **Next review, Mar 2027:** recheck the NVIDIA and Hugging Face, Stripe and OpenRouter, and Nscale and Anyscale deals; Google Workspace MCP billing from Apr 1, 2027; every entry marked "not rechecked".
