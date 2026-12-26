# The Top 100 AI Agent Infrastructure Tools for 2027

Source: https://lowob.com/research/top-100-ai-agent-infrastructure-2027/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-30
Updated: 2026-12-23
Function: Strategy

> Summary: 100 agent infrastructure tools for 2027 in 12 layers, from model APIs to MCP and evals, with prices, new owners and which two to set up first.

*Updated December 23, 2026 · Next review: March 2027*

**IN SHORT:** These are 100 tools you'd use to build, run and control AI agents in 2027, grouped into 12 layers from model APIs to data. Two numbers explain the year: MCP, the standard way to plug tools into agents, reached close to half a billion downloads a month across its main SDKs by July 2026, and Temporal, which keeps long agent tasks from failing, was valued at $12.55B. Pick one tool per layer, put a gateway and tracing in first, and favor tools you can leave.

If a tool has a new owner, its entry says so. Fourteen tools here changed owner in 2026 or had a sale announced, and most of them sit in gateways, evals and observability. Three of those sales had no confirmed close by December 13, 2026, which were Hugging Face, Anyscale and Guardrails AI. A fourth, OpenRouter, was reported closed but Stripe hadn't confirmed it. Promptfoo's [README](https://github.com/promptfoo/promptfoo) says it's now part of OpenAI, though neither side has given a completion date. The [2026 AI deal log](https://lowob.com/research/ai-deal-log-2026/) has the dates.

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| MCP SDKs see close to half a billion downloads a month | Jul 2026 | [MCP blog](https://blog.modelcontextprotocol.io/posts/2026-07-28/) |
| Temporal raised $550M at a $12.55B valuation, up from $5B in February | Sep 2026 | [Temporal](https://temporal.io/blog/temporal-raises-usd550m-series-e-at-usd12-55b-valuation-ai) |
| LangChain raised $300M | Nov 2026 | [SiliconANGLE](https://siliconangle.com/2026/11/12/ai-agent-tooling-provider-langchain-secures-300m-investment/) |
| Exa raised $250M at a $2.2B valuation for its search API for agents | May 2026 | [Exa](https://exa.ai/blog/announcing-series-c) |
| OpenAI shut down hosted Evals, Agent Builder and prompt objects on Nov 30, 2026 | Nov 2026 | [OpenAI](https://developers.openai.com/api/docs/deprecations.md) |
| Dynatrace completed its acquisition of Arize on Oct 1, 2026 | Oct 2026 | [Dynatrace](https://dynatrace.com/news/press-release/dynatrace-completes-acquisition-of-arize) |
| Palo Alto Networks completed its acquisition of Portkey | May 2026 | [Palo Alto Networks](https://www.paloaltonetworks.com/company/press/2026/palo-alto-networks-completes-acquisition-of-portkey-to-secure-ai-agents) |
| 18% of software engineering teams used AI evaluation platforms in 2025; Gartner projects 60% by 2028 | Feb 2026 | [Sayari, citing Gartner](https://sayari.com/blog/gartner-ai-tprm-category/) |

## How the list was chosen

A tool made the list if a team building agents in 2027 would reasonably shortlist it for one layer of the stack. Criteria:

1. **It does one job in the agent stack** (model access, routing, state, memory, retrieval, tools, testing, safety or data) and you can buy or download it today.
2. **Evidence of use**: published pricing, GitHub adoption, disclosed customers or a 2026 funding or acquisition event with a source.
3. **A mix of open source and managed**, because many buyers need both: open source for control, managed for speed.

**Excluded:** tools with no evidence of use in 2026, shut-down products (for example Humanloop, which closed in September 2025), consulting firms and pure model labs without a developer API. Many companies here also appear in the [Top 100 AI companies](https://lowob.com/research/top-100-ai-companies-2027/) list, including Mistral, DeepSeek, Baseten, Fireworks, Together, Modal, fal, Groq, Cerebras, Hugging Face, Anyscale, Glean, Supabase, Tavily, Perplexity and Databricks, but here they're only covered as building blocks.

**How to read the order:** entries are grouped by layer, roughly in the order you'd build, so you go from models, routing, frameworks, orchestration and memory through retrieval, search, browsers, tools, observability, guardrails and data. The numbers 1 to 100 are only there for reference and aren't a ranking.

**Checked:** November 29 to 30, 2026. Most entries carry one figure or status from a source seen during research. Where an entry shows no price, funding or owner, none was recorded, so check before you buy. Where a price comes from another **lowob** page, that page is linked and gives its own check date. The Brave and Daytona entries were checked again on December 23, 2026. Prices are list prices and change often.

**Not an endorsement, not paid:** nobody paid to be included, and inclusion is not a recommendation. **lowob** does not list companies it advises.

## What does the list look like?

*Chart: **lowob** RESEARCH. Source: [officechai](https://officechai.com/ai/most-valuable-ai-startups-nov-2026/) (Nov 2026); [Temporal](https://temporal.io/blog/temporal-raises-usd550m-series-e-at-usd12-55b-valuation-ai) (Sep 2026); [TechCrunch](https://techcrunch.com/2026/07/01/neocloud-together-ai-raises-800m-leaps-to-8-3b-valuation) (Jul 2026); [Exa](https://exa.ai/blog/announcing-series-c) (May 2026).*

![Horizontal bar chart of latest reported valuations: Baseten $30B, Fireworks AI $17.5B, fal $16B, Modal $15.75B, Temporal $12.55B, Supabase $10B, Together AI $8.3B, Exa $2.2B.](https://lowob.com/assets/research/top100/top-100-ai-agent-infrastructure-2027-1.svg)

Chart: **lowob** RESEARCH.

Temporal is the number to notice: its valuation went from $5B in February 2026 to $12.55B in September, because agents that run for minutes or hours need the same crash-proof plumbing as payment systems.

*Chart: **lowob** RESEARCH. Source: **lowob** RESEARCH count of this list.*

![Bar chart of entries per category: Model APIs 15, Gateways 6, Frameworks 10, Orchestration 6, Memory 6, Vector DBs 8, Search APIs 6, Browsers 6, MCP and payments 11, Observability 10, Guardrails 9, Semantic layers 7.](https://lowob.com/assets/research/top100/top-100-ai-agent-infrastructure-2027-2.svg)

Chart: **lowob** RESEARCH.

If most of these names are familiar, who owns each tool now is the part worth a look. Security, database, monitoring, payment and model companies spent 2026 buying gateways, observability and evals tools, or announcing that they would. Pick tools whose data you can export, because the owner of your tool may change again in 2027.

## Model APIs and inference

### 1. Anthropic Claude Platform

**Model API · Sonnet 5.6 at $2 input, $10 output per million tokens**

This is the API behind Claude. Haiku 5.5 lists at $0.10 input and $0.50 output per million tokens for prompts up to 100,000 tokens, which is cheap enough to be the default for routing and classification steps. Long-context and tool-heavy runs cost far more than the headline rate suggests, so price a whole task before you compare token rates. ([source](https://platform.claude.com/docs/en/about-claude/pricing))

### 2. OpenAI API

**Model API · Evals, Agent Builder and prompt objects shut down Nov 30, 2026**

This is the API behind the GPT models, and in 2026 OpenAI started pruning the tooling around it. Hosted Evals, Agent Builder and the prompts endpoint shut down on November 30, 2026, and self-serve fine-tuning closed to new jobs on December 15, 2026. Don't rest your agent's control plane on vendor features that can go away with six months' notice. ([source](https://developers.openai.com/api/docs/deprecations.md))

### 3. Google Gemini API and AI Studio

**Model API**

Developers get to Gemini models this way, with AI Studio for prototyping and Vertex AI for enterprise deployment. If you sell an agent that reads customers' Google Workspace data, Google will require its Workspace MCP servers or command-line tool from February 1, 2027 (entry 66). Free-tier and enterprise terms treat your data differently, so check which one you're on. ([source](https://blog.google/authors/logan-kilpatrick/))

### 4. Amazon Bedrock

**Managed model platform · Guardrails prompt-attack checks at $0.08 per 1,000 text units**

Bedrock is AWS's managed menu of models from Anthropic, Meta, Mistral and others, and the agents, knowledge bases and guardrails come on the same bill. Procurement likes it because everything stays inside an existing AWS agreement. Features differ by region and by model, so confirm both before you commit a design. ([source](https://aws.amazon.com/bedrock/pricing/))

### 5. Microsoft Foundry

**Managed model platform · one of four official routes for the Claude Agent SDK**

This is Microsoft's platform for deploying models and agents on Azure, and it suits teams whose identity, data and compliance already sit there. Anthropic lists it as one of the routes for the Claude Agent SDK, next to Bedrock and Google's agent platform. Microsoft's model mix is still shifting, so ask which model sits behind each service you buy. ([source](https://code.claude.com/docs/en/agent-sdk/overview))

### 6. Mistral AI

**Model API · $24B valuation**

Mistral is Europe's best-known model company, and it has open-weight and commercial models you can host yourself. If you're building agents, the reason to care is data residency, since some buyers will only approve EU-hosted inference. Licenses differ from model to model. ([source](https://officechai.com/ai/most-valuable-ai-startups-nov-2026/))

### 7. DeepSeek

**Open-weight models · $89B valuation**

DeepSeek is the Chinese lab whose low-cost open-weight models reset what people expect to pay for reasoning. Builders run its weights through third-party hosts to cut cost on bulk steps, but many enterprise buyers won't approve China-linked models for regulated data, whoever hosts them. ([source](https://officechai.com/ai/most-valuable-ai-startups-nov-2026/))

### 8. Baseten

**Inference platform · $30B valuation**

Baseten is the most valuable pure inference company on officechai's November 2026 list, and it hosts open and custom models in production. It's the call when you move off a closed API to your own fine-tuned model and want someone else to run the GPUs. ([source](https://officechai.com/ai/most-valuable-ai-startups-nov-2026/))

### 9. Fireworks AI

**Inference platform · $17.5B valuation**

Fireworks serves open models quickly, and its fine-tuning and function calling are aimed at agent workloads. Teams use it to cut latency on all the small calls an agent makes. Speed depends on model, region and batch size, so benchmark your own traffic before you believe anyone's chart. ([source](https://officechai.com/ai/most-valuable-ai-startups-nov-2026/))

### 10. Together AI

**Inference and training cloud · $8.3B valuation after an $800M raise**

Together is a neocloud that serves open models through an API and rents out GPU clusters for training, and it raised $800M in July 2026. It's handy when you want open models without owning hardware, but capacity and pricing tighten when demand spikes, so get committed capacity in writing. ([source](https://techcrunch.com/2026/07/01/neocloud-together-ai-raises-800m-leaps-to-8-3b-valuation))

### 11. Modal

**Serverless compute · $15.75B valuation**

Modal gives you serverless GPUs and containers that start in seconds, and it sits somewhere between a model API and a full cloud account. It's popular for agent tools, batch jobs and sandboxed code. You pay by the second, which is cheap for bursts and expensive for anything that's always on. ([source](https://officechai.com/ai/most-valuable-ai-startups-nov-2026/))

### 12. fal

**Generative media inference · $16B valuation**

fal runs fast inference for image, video and audio models, and it's on this list because more agents now produce media as well as text. Those models change monthly, so write quality tests for the output and let the model name change underneath them. ([source](https://officechai.com/ai/most-valuable-ai-startups-nov-2026/))

### 13. Groq

**Inference chips and cloud · NVIDIA licensing deal of about $20B**

Groq is known for very fast token generation on its own chips. In December 2025 NVIDIA licensed its technology and hired its leaders in a roughly $20B deal, which left Groq a separate company. With key staff now at NVIDIA, the roadmap is harder to read. ([source](https://www.tomshardware.com/tech-industry/semiconductors/nvidia-confirms-20-billion-groq-deal-to-bolster-ai-inference-dominance))

### 14. Cerebras

**Wafer-scale inference · $5.55B IPO, May 2026**

Cerebras does very fast inference on wafer-scale chips and sells it through its own cloud. Its $5.55B IPO in May 2026 was the biggest US listing of the year when it happened. It's worth a look where response time is the product (voice agents, say), as long as you can live with a narrower model choice than general hosts offer. ([source](https://dealroom.co/news/128936-cerebras-raises-5-55b-in-biggest-us-ipo-of-2026/))

### 15. Hugging Face

**Model hub and inference · NVIDIA to buy for about $12.9B**

Most open models and datasets live on Hugging Face, and it offers hosted inference endpoints too. NVIDIA confirmed on September 3, 2026 that it'll buy the company. The close is expected in the first half of 2027, and once it happens, watch whether hosting, pricing and access stay neutral across chip vendors. ([source](https://techcrunch.com/2026/09/03/nvidia-confirms-it-will-buy-hugging-face-for-12-9-billion/))

## Gateways and routing

### 16. OpenRouter

**Model router · 5.5% platform fee on Standard; Stripe agreed to buy (Aug 2026), close not confirmed by Stripe**

OpenRouter gives you one API key for hundreds of models from many providers, with routing and fallbacks. If you bring your own key, there's no platform fee on the first $25,000 of list-price inference a month, and it's 5% after that. Stripe agreed to buy it on August 19, 2026. Completion was reported on November 10, but Stripe hasn't confirmed it ([deal log](https://lowob.com/research/ai-deal-log-2026/)). On November 22, 2026 OpenRouter off-boarded three providers and pulled 125 endpoints from zero-data-retention eligibility after prompt leaks, which is a reminder that your data policy is only as good as the provider each request lands on. ([source](https://openrouter.ai/pricing))

### 17. LiteLLM

**Open-source gateway · MIT core, 100+ providers behind one endpoint**

LiteLLM is a proxy you host yourself, and it puts many providers behind one OpenAI-compatible endpoint, with keys, budgets and caching. If security wants model traffic inside your own network, it's a good place to start, but you'll own uptime, upgrades and logging. Pin a version you've verified and don't pull the latest build, because malicious LiteLLM releases went out twice in 2026, on March 24 and October 21 ([gateway comparison](https://lowob.com/research/best-llm-gateways/)). ([source](https://docs.litellm.ai/docs/simple_proxy))

### 18. Prisma AIRS AI Gateway (formerly Portkey)

**AI gateway · acquisition completed May 2026**

You get routing, guardrails and spend control across model providers. Palo Alto Networks completed the acquisition and folded Portkey into its Prisma AIRS AI Gateway, though the open-source gateway is still on GitHub. Expect the product to follow a security vendor's roadmap from here. ([source](https://www.paloaltonetworks.com/company/press/2026/palo-alto-networks-completes-acquisition-of-portkey-to-secure-ai-agents))

### 19. Cloudflare AI Gateway

**Managed gateway · core features free; 5% fee on Unified Billing credits**

Cloudflare puts logging, caching, rate limits and retries in front of your model APIs on its own network, and it's a quick way to stand up a first gateway. You can set the cache TTL anywhere from 60 seconds to one month, but it only matches exact repeats, and agent prompts vary too much for that to hit often. ([source](https://developers.cloudflare.com/ai-gateway/reference/pricing/))

### 20. Helicone

**Gateway and logging · maintenance mode since joining Mintlify (Mar 2026) · sold on to Experiential Labs (Dec 2026, reported)**

Helicone is an open-source proxy for logging and cost tracking that a lot of teams adopted early. It went into maintenance mode (security updates, new model support, fixes) after joining Mintlify on March 3, 2026. It was then sold on to Experiential Labs on December 6, 2026 (reported), and Dealroom reports that existing URLs, keys and SDKs keep working. If you're on it, keep it running while you plan a migration, but don't start a new project on it. ([source](https://helicone.ai/blog/joining-mintlify), [Dealroom](https://dealroom.co/news/179168-experiential-labs-acquires-llm-observability-startup-helicone/))

### 21. Kong AI Gateway

**API gateway with AI plugins**

Kong has added plugins to its API gateway for routing and governing model traffic. If your platform team already runs Kong for regular APIs, having one control point for both is appealing. The AI plugins are younger than the core gateway, though, so test them on your own traffic.

## Agent frameworks and SDKs

### 22. LangGraph and LangChain

**Agent framework · LangChain raised $300M (Nov 2026); LangGraph about 44.0k GitHub stars**

LangGraph is the graph-based framework for agents that need state, checkpoints and human approval steps. LangChain is the wider toolkit around it, with LangSmith for tracing, and the company raised $300M in November 2026. Pin versions and read the upgrade notes, because the abstractions move. ([source](https://siliconangle.com/2026/11/12/ai-agent-tooling-provider-langchain-secures-300m-investment/))

### 23. CrewAI

**Multi-agent framework · about 60.6k GitHub stars, MIT license**

CrewAI had more GitHub stars than LangGraph or the OpenAI Agents SDK when the three were checked in November 2026. It's a Python framework built for teams of role-based agents, with Flows for when you need a tighter pipeline. Default persistence is SQLite, so swap in a real database before production. ([source](https://github.com/crewAIInc/crewAI))

### 24. OpenAI Agents SDK

**Agent SDK · about 30.4k GitHub stars, MIT license**

This is OpenAI's lightweight SDK for agents, handoffs, guardrails and tracing, with MCP support, and it's a sensible place to start if most of your models are OpenAI's. With Agent Builder shut down in November 2026, the SDK is the supported path. Keep your logic in code you own. ([source](https://github.com/openai/openai-agents-python))

### 25. Claude Agent SDK

**Agent SDK · no license fee; Python and TypeScript**

The Claude Agent SDK puts the agent loop behind Claude Code inside your own app, with tools, file access, sessions and permissions. You pay API token rates plus any paid tools, and Anthropic suggests starting at 1 GiB RAM, 5 GiB disk and 1 CPU per agent. Read the license too, since it ships under Anthropic's Commercial Terms and isn't open source. ([source](https://code.claude.com/docs/en/agent-sdk/overview))

### 26. Google Agent Development Kit (ADK)

**Agent SDK**

ADK is Google's open-source kit for agents, built to pair with Gemini and Google Cloud's agent services. It's the obvious one to try if you're standardizing on Google Cloud. If portability matters to you, check how much of the tooling assumes Google-hosted services.

### 27. Microsoft Agent Framework

**Agent SDK · version 1.0 since April 3, 2026**

Microsoft's .NET and Python framework brings Semantic Kernel and AutoGen together, and it's where Azure and Microsoft 365 shops will end up. Version 1.0 lists connectors for OpenAI, Claude and Gemini models as well as Azure's own. The names and packages changed along the way, so check which one an older example uses. ([framework ranking](https://lowob.com/research/top-5-agent-frameworks-for-production-by-state-model-and-cloud/))

### 28. Pydantic AI

**Agent framework**

Pydantic AI comes from the team behind the Pydantic validation library, and it's built around typed inputs and outputs. Engineers who want agents to behave like ordinary, testable Python tend to like it, though it has fewer prebuilt integrations than the bigger frameworks.

### 29. Mastra

**TypeScript agent framework**

Mastra is a TypeScript framework for agents, workflows and retrieval, made for web teams that would rather not switch to Python. It's a young project, so check how often it ships releases and how often it breaks things.

### 30. LlamaIndex

**Retrieval and agent framework**

LlamaIndex is best known for connecting models to your documents (parsing, indexing, retrieval), and it's now stretched to agent workflows. Pick it when the hard part of your agent is reading messy files, and keep in mind that your parsing and chunking choices will move retrieval quality more than the framework will.

### 31. Vercel AI SDK

**TypeScript model SDK**

This is a TypeScript library for calling models, streaming responses and wiring tools into web apps, and it's used widely for chat and agent interfaces. It's a building block that won't run the agent for you, which leaves state and retries as your job.

## Orchestration and durable execution

### 32. Temporal

**Durable execution · $12.55B valuation after a $550M Series E (Sep 2026)**

Temporal keeps long-running workflows alive through crashes and retries, which is what multi-step agents need. It reports about 4,300 paying customers (up 139%), 1.9 trillion billable actions in August 2026, and OpenAI's use up 60-fold in under a year, and its valuation more than doubled from $5B in February. If your team is new to workflow code, expect a real learning curve. ([source](https://temporal.io/blog/temporal-raises-usd550m-series-e-at-usd12-55b-valuation-ai))

### 33. Inngest

**Durable functions · named as a smaller Temporal rival**

Inngest is for developers who want retries and step functions without running a workflow cluster, and it does that with event-driven durable functions. TNW lists it among Temporal's smaller rivals. ([source](https://thenextweb.com/news/temporal-550m-series-e-12-55bn-valuation-lightspeed))

### 34. Restate

**Durable execution · named as a smaller Temporal rival**

TNW names Restate as a Temporal rival too. It's a lightweight durable execution engine for services and agents, worth testing if you want durable steps with less to operate. The community is smaller, so check it supports your language. ([source](https://thenextweb.com/news/temporal-550m-series-e-12-55bn-valuation-lightspeed))

### 35. Trigger.dev

**Background jobs for TypeScript · named as a smaller Temporal rival**

Trigger.dev runs open-source background jobs and long-running tasks for TypeScript teams, and more and more of them are using it to run agent steps. Test the limits on run time and concurrency before you design around them. ([source](https://thenextweb.com/news/temporal-550m-series-e-12-55bn-valuation-lightspeed))

### 36. Anyscale (Ray)

**Distributed compute · Nscale agreed to acquire (Jul 2026)**

Anyscale is the company behind Ray, the open-source framework for spreading Python and AI jobs across many machines. Nscale, a cloud company that rents out AI computing power, agreed to acquire it on July 30, 2026, and no close had been found by December 13. Ray stays open source, and the managed service would move to Nscale. ([deal log](https://lowob.com/research/ai-deal-log-2026/))

### 37. Zapier Agents

**No-code agents · Pro from $33.33 a month (annual) for 1,500 activities**

These are agents for people who aren't engineers, built on Zapier's huge catalog of app connectors. If your operations team wants to test an idea before engineering gets involved, it's one of the quicker ways to do it. Pricing runs on activities, though, and a chatty agent burns through them fast.

## Memory and context

### 38. Mem0

**Agent memory · Apache 2.0 open source; free plan, paid rates not published**

Mem0 pulls out and stores facts about users and sessions, so an agent remembers across conversations. The free plan gives you 10,000 memory adds and 1,000 retrievals a month for the first 30 days, then 50,000 and 10,000 if you bring your own model key. Extracted memories can be wrong, so let users see and delete them. The [memory tools comparison](https://lowob.com/research/mem0-vs-zep-vs-supermemory/) has the detail. ([source](https://mem0.ai/pricing))

### 39. Zep and Graphiti

**Temporal knowledge graph memory · Flex from $125 a month for 50,000 credits**

Zep stores memory as a graph that tracks how facts change over time, and its engine, Graphiti, is Apache 2.0. You're billed one credit per episode up to 350 bytes, while retrieval and storage are free. Graph memory is powerful, but it's harder to debug than plain text. ([source](https://www.getzep.com/pricing))

### 40. Supermemory

**Memory API · plans from free to $399 a month**

Supermemory has Free, Pro ($19), Max ($100) and Scale ($399) monthly plans, plus $5 per million tokens for plain-text memory. It's simple to add to a chat product, but it's newer than Mem0 and Zep, so run your own retrieval tests first. ([source](https://supermemory.ai/pricing))

### 41. Letta

**Stateful agent platform**

Letta grew out of the MemGPT research project, and its agents manage their own long-term memory, which appeals if you want memory designed in from day one. Pro is $20 a month, but adding teammates needs a Teams Pro plan with no published price ([memory tools to test](https://lowob.com/research/the-5-agent-memory-layers-worth-testing-and-how-to-test-them/)).

### 42. Glean

**Enterprise search and context · $7.2B valuation (Series F)**

Glean indexes your company apps so agents and employees can search across them with permissions intact, and it now pitches a context graph on top. For many enterprises it's the shortest route to giving agents company knowledge, as long as it connects to the systems you actually use. ([source](https://www.glean.com/blog/glean-series-f-announcement))

### 43. Neo4j

**Graph database · context graphs built on knowledge graphs**

Neo4j is the best-known graph database, and it's now pitched as the base layer for agent context graphs that link people, accounts, decisions and time. Reach for it when relationships matter more than text similarity, and decide up front who owns the schema. The [context graph explainer](https://lowob.com/research/what-is-a-context-graph/) covers the idea. ([source](https://neo4j.com/blog/agentic-ai/context-graph-vs-knowledge-graph/))

## Vector databases and retrieval

### 44. Pinecone

**Managed vector database · $20-a-month Builder plan (May 2026)**

Pinecone is the best-known managed vector database. It runs the servers, and you send it data and queries. There's a free Starter plan, Builder at a flat $20 a month and Standard with a $50 monthly minimum, then usage. It's simple to start with, but the bill follows usage above that minimum, so estimate your reads and storage first. ([source](https://www.pinecone.io/pricing/))

### 45. Qdrant

**Open-source vector database · $50M Series B (Mar 2026)**

Qdrant is open source and written in Rust, and there's a managed cloud. It raised a $50M Series B on March 12, 2026, and by June it had passed 250 million downloads and had about 32,400 GitHub stars. Self-hosting stays cheap right up until you need high availability. ([source](https://www.actian.com/blog/developer/state-of-vector-databases-q2-2026/))

### 46. Weaviate

**Open-source vector database · Flex cloud plan $45 a month**

Weaviate has hybrid keyword and vector search built in. Its cloud swapped the $25 plan for a $45 Flex plan in October 2025, which is an 80% increase, so model your bill at the scale you expect to reach. ([source](https://www.actian.com/blog/developer/state-of-vector-databases-q2-2026/))

### 47. Milvus (Zilliz)

**Open-source vector database · 44,000+ GitHub stars**

Milvus is the most-starred open-source vector database and it's built for very large collections, with Zilliz selling the managed version. If you run it, patch CVE-2026-26190 (CVSS 9.8). The fix is in 2.5.27+ and 2.6.10+. ([source](https://www.actian.com/blog/developer/state-of-vector-databases-q2-2026/))

### 48. Chroma

**Open-source embedding store · 28,000+ GitHub stars**

Chroma is the easy local vector store that a lot of agent tutorials start with, and it's fine for prototypes and small apps. Check its cloud at your scale before you commit. ([source](https://www.actian.com/blog/developer/state-of-vector-databases-q2-2026/))

### 49. LanceDB

**Embedded vector database · $30M Series A (Jun 2025)**

LanceDB is embedded and file-based, built on the Lance columnar format, and it's good with multimodal data. It raised a $30M Series A in June 2025. Embedded means it runs inside your own app, so it suits a single service better than many teams sharing one database. ([source](https://www.actian.com/blog/developer/state-of-vector-databases-q2-2026/))

### 50. Supabase (Postgres and pgvector)

**Postgres platform · $10B valuation (Jun 2026)**

Supabase is hosted Postgres with pgvector, which lets your vectors sit next to your app data. If you already pay for Postgres with memory to spare, it's probably the cheapest sensible choice under a few million documents. If you'd be buying a server just for this, it may not be. At 1 million vectors (1,536 dimensions) and 1 million queries a month, a new Supabase server lists at about $426 a month against $109 to $122 on Pinecone Standard, in **lowob**'s [cost comparison](https://lowob.com/synapse/compare/pinecone-vs-qdrant-vs-pgvector/). Tune your indexes before you blame the database. ([source](https://techcrunch.com/2026/06/05/supabase-doubles-valuation-to-10b-in-8-months/))

### 51. Oracle Database 26ai

**Database with vector search · on-premises release Jan 2026**

Oracle built vector search into its database and released it for on-premises Linux in January 2026. Plenty of regulated firms keep core data in Oracle and would rather not copy it out, and the licensing bill usually settles this one before the feature list does. ([source](https://www.actian.com/blog/developer/state-of-vector-databases-q2-2026/))

## Search and web data for agents

Search is one layer where you can compare list prices directly. For 1,000 searches, Perplexity's Fast Search and Parallel's two faster modes cost $1, Brave costs $5 and Exa costs $4 to $7, so an agent that runs 50,000 searches a month costs $50 at the low end and $350 at the top. What comes back differs, though. Exa and Perplexity include page text in that price, while Brave leaves the extraction to you, so add that work before you call it cheaper than Exa. The arithmetic for Exa, Firecrawl and Perplexity is in this [side-by-side comparison](https://lowob.com/synapse/compare/exa-vs-firecrawl-vs-perplexity-api/).

### 52. Exa

**Search API for agents · $2.2B valuation after a $250M Series C (May 2026)**

Exa is a search engine built for AI agents to query. The company reports over 400,000 developers, 5,000+ companies on its API, sub-200ms latency and crawlers tracking 500 billion+ URLs, and it counts Cursor, Cognition and HubSpot among its customers. Coverage still varies by niche, so run your own queries. ([source](https://exa.ai/blog/announcing-series-c))

### 53. Parallel Web Systems

**Web research API · $100M Series B at $2B, led by Sequoia (Apr 2026)**

Parag Agrawal's company sells search and multi-step research APIs to agents. Search costs $1 per 1,000 requests in its two faster modes and $5 in the two deeper ones, with response times from about 200 milliseconds to 3 seconds by Parallel's own figures. Sacra lists longer research tasks at $5 to $25 per 1,000. The company raised a [$100M Series B at a $2B valuation](https://dealroom.co/news/128111-ex-twitter-ceo-parag-agrawals-parallel-raises-100m-at-2b-valuation/) in April 2026. ([source](https://parallel.ai/products/search), [Sacra](https://sacra.com/research/parallel))

### 54. Tavily (Nebius)

**Search API for agents · acquired by Nebius (closed Feb 19, 2026)**

Tavily is a search API that shows up in a lot of agent frameworks. Nebius, a cloud company built for AI computing, now owns it after a deal of about $189.4M plus an earnout, so expect pricing and priorities to tilt toward Nebius customers. ([deal log](https://lowob.com/research/ai-deal-log-2026/))

### 55. Firecrawl

**Web scraping API**

Firecrawl turns websites into clean text or structured data a model can read, so it turns up in most agents that research or monitor sites. Respect site terms and robots rules. Scraping disputes are a growing legal risk. ([source](https://signalcensus.pages.dev/articles/browser-agents-2026-300m-race))

### 56. Brave Search API

**Independent web index · 40+ billion pages; $5 per 1,000 requests**

Brave is one of the few independent web indexes you can query by API, and it's often the raw search source under an agent. It hands back results and leaves extraction and ranking for your use case to you. ([source](https://brave.com/search/api/))

### 57. Perplexity API

**Answer engine API · $21B company valuation**

Perplexity's API returns cited answers in one call, with sub-500ms latency according to [Sacra](https://sacra.com/research/parallel). The trade-off is that you inherit Perplexity's source choices, so log the citations for audit. ([source](https://officechai.com/ai/most-valuable-ai-startups-nov-2026/))

## Browsers and sandboxes

### 58. Browserbase

**Cloud browsers for agents · $300M valuation at its $40M Series B (Jun 2025)**

Browserbase runs real browsers in the cloud that agents can use to click, log in and extract data, and the open-source Stagehand framework sits on top (reported at 5.78M npm downloads in August 2026). It joined Cloudflare's signed-agents program in 2025. ([source](https://www.taskade.com/blog/history-of-browserbase.md))

### 59. Browser Use

**Open-source browser agent · $17M seed (Mar 2025)**

Browser Use is an open-source library that lets models drive a browser, backed by a Felicis-led seed, and it's a quick way to prototype a web task. Browser agents are slow and break when sites change, so budget for retries and human review. ([source](https://signalcensus.pages.dev/articles/browser-agents-2026-300m-race))

### 60. Skyvern

**Browser workflow automation · $2.7M seed**

Skyvern uses vision models to fill in forms and finish browser workflows on sites it hasn't seen before. It's a small company, so read the support terms before it touches a critical process. ([source](https://signalcensus.pages.dev/articles/browser-agents-2026-300m-race))

### 61. E2B

**Code sandboxes for agents**

E2B gives agents secure cloud sandboxes to run the code they write, and these are now a standard part of coding and data-analysis agents. Check the session length limits.

### 62. Daytona

**Agent sandboxes · $60M Series B at a $1B valuation (Oct 2026)**

Daytona makes fast-starting development environments, which it has repositioned as sandboxes for AI agents. It announced a $60M Series B led by FirstMark at a $1B valuation in October 2026. It also moved development to a private codebase in June 2026, so if you want an open-source sandbox, look at E2B (entry 61) instead. ([source](https://tech.eu/2026/10/20/daytona-hits-1b-valuation-with-60m-series-b-for-ai-agent-cloud/), [sandbox tools](https://lowob.com/synapse/stack/agent-tools-browsing-and-sandboxes/))

### 63. Steel

**Open-source browser API**

Steel is an open-source headless browser API for agents, and cheaper than a fully managed browser cloud if you can run it yourself.

## MCP, tool access and agent payments

### 64. Model Context Protocol (MCP)

**Open standard · close to half a billion SDK downloads a month (Jul 2026)**

MCP is the standard way to plug tools and data into agents, and it's been governed by the Agentic AI Foundation at the Linux Foundation since December 9, 2025. ChatGPT, Claude, Grok Build ([called Cursor](https://lowob.com/research/spacex-xai-cursor-explained/) until November 30, 2026), Gemini, Microsoft Copilot and VS Code all act as clients. The July 28, 2026 version dropped the session handshake, which makes servers easier to scale, and it started a year-long phase-out of the older HTTP+SSE connection. Ask whether a server supports the July 2026 version before you build on it. Every MCP server you connect is a new attack surface, so review its permissions the way you would an API key. There's more in [MCP vs A2A](https://lowob.com/research/mcp-vs-a2a/). ([source](https://blog.modelcontextprotocol.io/posts/2026-07-28/), [governance](https://blog.modelcontextprotocol.io/posts/2025-12-09-mcp-joins-agentic-ai-foundation/))

### 65. Agentic AI Foundation (AAIF)

**Standards body · founded by Anthropic, Block and OpenAI**

The foundation is the Linux Foundation project that holds MCP, Block's goose agent and OpenAI's AGENTS.md, and A2A, the standard for agents talking to other agents, [joined on August 17, 2026](https://lowob.com/research/mcp-vs-a2a/). Google, Microsoft, AWS, Cloudflare and Bloomberg are supporters. Follow it to see spec changes before they reach your tools, though vendors will ship extensions faster than any foundation moves. ([source](https://linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation))

### 66. Google Workspace MCP servers

**9 GA servers; external agents must use MCP or the Workspace CLI from Feb 1, 2027**

Google has official MCP servers for Gmail, Drive, Docs, Sheets, Slides, Calendar, Chat, Tasks and People. The February rule covers agents from outside your organization, and ones you build for your own staff are [exempt](https://developers.google.com/workspace/tools-safety). The Standard Tier is free up to 5,000 requests a day per project per product. From April 1, 2027, Gmail, Calendar and Drive MCP bill on the Scaled Tier from the first request, so budget for that now. ([source](https://developers.google.com/workspace/guides/configure-mcp-servers))

### 67. Notion MCP

**Hosted MCP server · legacy SSE endpoint retires Feb 23, 2027**

Notion's server lets agents read and write Notion pages and databases, which makes it common in internal knowledge agents. The legacy SSE endpoint retires on February 23, 2027, so move before then. ([source](https://developers.notion.com/guides/mcp/get-started-with-mcp.md))

### 68. Composio

**Tool integration platform**

Composio handles OAuth and gives agents prebuilt, authenticated connectors to hundreds of apps, which can save weeks of integration work. It's free for up to 3 members and 10,000 tool calls a month ([review](https://lowob.com/synapse/tools/composio/)). In return, a third party holds your users' app tokens, so review its security before you sign.

### 69. Arcade

**Agent tool auth**

Arcade's angle is authorization, where agents act on a specific user's behalf instead of through one shared service account. That starts to matter the first time an agent sends an email or edits a record. The free plan covers 2,000 tool calls a month, and Team is $25 a month plus $0.01 a call ([credential vaults compared](https://lowob.com/research/credential-vaults-for-ai-agents-compared/)).

### 70. Smithery

**MCP server registry · acquired by Arcade (Aug 5, 2026)**

Smithery is a public directory of MCP servers, owned by Arcade (entry 69), and it's good for finding what exists. Its hosted proxy and managed identity shut down in October 2026, so you'll need somewhere else to run a server you find there ([sandbox and tool list](https://lowob.com/synapse/stack/agent-tools-browsing-and-sandboxes/)). Anyone can publish, so vet a server before it sees real data. ([deal log](https://lowob.com/research/ai-deal-log-2026/))

### 71. Dune MCP

**Onchain data MCP · 100+ indexed blockchains (Mar 2026)**

Dune MCP launched on March 3, 2026, and it lets agents query Dune's onchain datasets over MCP. None of the providers checked published latency. If you're building crypto or fintech agents, start with the [onchain data APIs for agents](https://lowob.com/research/onchain-data-apis-for-ai-agents/). ([source](https://dune.com/blog/dune-mcp))

### 72. Allium MCP

**Onchain data MCP · "150+ chains"**

Of the five onchain data providers checked, Allium claims the widest chain coverage, all exposed through MCP. That claim is the vendor's own, so test the chains you need. ([source](https://docs.allium.so/ai/mcp/overview))

### 73. x402

**Agent payment protocol · x402 Foundation live Jul 14, 2026 with 40 members**

With x402 you pay per request over HTTP, often in stablecoins, and it's now run by a foundation under the Linux Foundation. Coinbase's facilitator charges nothing for the first 1,000 transactions a month, then $0.001 each. Card networks are pushing rival schemes, and [agent payment protocols](https://lowob.com/research/what-are-agent-payment-protocols/) compares them. ([source](https://www.linuxfoundation.org/press/linux-foundation-announces-operational-launch-of-x402-foundation-to-standardize-internet-native-payments-for-ai-agents-and-applications))

### 74. Machine Payments Protocol (MPP)

**Agent payment protocol · Stripe and Tempo, Mar 18, 2026**

Stripe built this protocol for machines paying machines with Tempo, the payments blockchain it helped incubate, and it's the newest of the six main agent payment protocols. Stripe also agreed to buy OpenRouter in August 2026. If that deal is complete, payments and model routing sit under one roof. ([source](https://stripe.com/blog/machine-payments-protocol))

## Observability and evals

### 75. Langfuse (ClickHouse)

**LLM observability · Core plan $29 a month; MIT-licensed core**

Langfuse does open-source tracing, prompt management and evals, and ClickHouse acquired it on January 16, 2026. The core stays MIT licensed and self-hostable, and the $29 Core plan has the lowest paid fee of the five tools compared in the pricing page linked here, though the roadmap now lives inside a database company. Prices are in [LLM observability pricing](https://lowob.com/research/llm-observability-pricing-compared/). ([source](https://langfuse.com/pricing))

### 76. LangSmith

**Tracing and evals · base traces kept 14 days**

LangSmith is LangChain's observability and evaluation product, and it's tightly tied to LangGraph. Extra traces cost $5 per 1,000. Fourteen days of base retention is short, so if you need audit trails, pay for extended retention. ([source](https://www.langchain.com/pricing))

### 77. Arize AX and Phoenix (Dynatrace)

**Observability and evals · Dynatrace completed acquisition Oct 1, 2026**

Arize's commercial AX platform and source-available Phoenix now belong to Dynatrace after a deal of about $915M, and both stay supported. If you're already a Dynatrace customer, it's an easy fit. Budget carefully, since at 600,000 runs a month Arize AX Pro was the priciest list option in **lowob**'s [cost calculator](https://lowob.com/research/llm-observability-cost-calculator/), at $4,816 on 10 spans a run. Phoenix has no license fee if you host it yourself. ([source](https://dynatrace.com/news/press-release/dynatrace-completes-acquisition-of-arize))

### 78. Braintrust

**Evals platform**

AI product teams use Braintrust to score prompts and models before release. After 2026's acquisitions it's one of the few large independents left in evals. Starter is free and Pro is $249 a month ([pricing compared](https://lowob.com/research/llm-observability-pricing-compared/)).

### 79. Weights & Biases Weave (CoreWeave)

**Tracing and evals · owned by CoreWeave**

W&B's toolkit for tracing and evaluating LLM apps is the natural add if you already track training runs in W&B, with Pro from $60 a month ([top observability platforms](https://lowob.com/research/top-5-llm-observability-and-evaluation-platforms/)). A compute vendor owns it now, which may shape priorities.

### 80. Splunk Agent Observability (formerly Galileo)

**Evals and guardrails · Cisco completed acquisition May 2026**

Galileo's evaluation and runtime protection for LLM apps now sits inside Splunk. It makes sense if your security and observability already run on Splunk, but expect the product-line integration to take a while. ([source](https://www.cisco.com/site/us/en/about/corporate-development/acquisitions/galileo/index.html))

### 81. Traceloop and OpenLLMetry (ServiceNow)

**OpenTelemetry instrumentation · acquired by ServiceNow, completed by May 5, 2026**

OpenLLMetry instruments LLM calls with OpenTelemetry, a shared open format for monitoring data, so AI traces go to whatever backend you already use. Traceloop says it will stay open source under ServiceNow. Expect the commercial features to follow ServiceNow's roadmap. ([source](https://www.traceloop.com/blog/traceloop-is-joining-servicenow))

### 82. Promptfoo (OpenAI)

**Open-source evals and red teaming · Now part of OpenAI, per its README (deal announced Mar 9, 2026, no completion date given)**

Promptfoo is a command-line tool for testing prompts and red-teaming apps, and OpenAI now recommends it as the path off hosted Evals, which shut down on November 30, 2026. Its [README](https://github.com/promptfoo/promptfoo), read December 23, 2026, says it's now part of OpenAI, so a model vendor owns your eval tool and it's worth keeping the tests portable. See [OpenAI Evals alternatives](https://lowob.com/research/openai-evals-alternatives/). ([source](https://openai.com/blog/openai-to-acquire-promptfoo))

### 83. Datadog LLM Observability

**APM add-on · now called Agent Observability**

Datadog traces LLM calls inside the monitoring tool many engineering teams already pay for, which makes it the easy path for them. Pro is $160 a month on annual terms with 100,000 LLM spans, and only calls to a model count, so an agent that makes a lot of tool calls costs less here than its full trace suggests. The bill still climbs with volume, at $3.50 for each extra 10,000 ([pricing compared](https://lowob.com/research/llm-observability-pricing-compared/)).

### 84. OpenTelemetry GenAI conventions

**Open standard · first standalone release v0.1.0 (Nov 2026)**

This is the shared naming scheme for AI traces (gen_ai.*). It's now in its own repository, with a v0.1.0 release commit dated November 21, 2026. Every signal is still at Development status, so expect renames and don't hard-code attribute names in dashboards. ([source](https://raw.githubusercontent.com/open-telemetry/semantic-conventions-genai/main/CHANGELOG.md))

## Guardrails and AI security

### 85. Lakera (Check Point AI Guardrails)

**Prompt-injection defense · 95.2% on Lakera's own PINT benchmark**

Lakera is a filter for prompt injection and data leaks, now sold as Check Point AI Guardrails. Its top published score comes from PINT, a 4,314-input benchmark that Lakera runs itself, and the score dates from May 2025, so test it against attacks on your own app. [LLM guardrails tools](https://lowob.com/research/llm-guardrails-tools/) compares the field. ([source](https://github.com/lakeraai/pint-benchmark))

### 86. NVIDIA NeMo Guardrails

**Open-source guardrails toolkit**

NeMo Guardrails is a toolkit for scripting what a model may and may not do, with input and output checks. The rules live in code you control, but they need upkeep as your app changes. ([source](https://github.com/NVIDIA/NeMo-Guardrails))

### 87. Guardrails AI

**Open-source output validation · Harvey deal reported Sep 2026, close not confirmed**

Guardrails AI is a Python library and hub of validators that check model output for format and content, and it's most useful for structured outputs such as JSON. Each validator adds latency to every call. Harvey, a legal AI company, was reported to be buying it in September 2026, so watch the roadmap if you're not in legal ([deal log](https://lowob.com/research/ai-deal-log-2026/)). ([source](https://github.com/guardrails-ai/guardrails))

### 88. Llama Prompt Guard 2

**Open classifier · 92.4 ms (86M) or 19.3 ms (22M) per check on an A100**

These are Meta's small open models for flagging prompt injections and jailbreaks, and they're the only option checked with published latency (measured on 512-token inputs). The 86M model scored 78.8% on Lakera's PINT benchmark, against 95.2% for Lakera itself. Classifiers miss new attack styles, so pair them with tight permissions. ([source](https://huggingface.co/meta-llama/Llama-Prompt-Guard-2-86M))

### 89. Amazon Bedrock Guardrails

**Managed guardrails · $0.08 per 1,000 text units for prompt-attack checks**

You get content filters, PII masking and prompt-attack checks for Bedrock models, and you can also call them for outside models through the checks API. Per-check pricing adds up on a high-volume agent. ([source](https://aws.amazon.com/bedrock/pricing/))

### 90. Google Model Armor

**Managed guardrails · 2M tokens free a month, then $0.10 per million**

Model Armor is Google Cloud's service for screening prompts and responses, and it's priced per token. Billing sits inside Security Command Center, so bring your security team in early. ([source](https://cloud.google.com/security-command-center/pricing))

### 91. Azure AI Content Safety (Prompt Shields)

**Managed guardrails · 5,000 free text records a month**

Azure-hosted apps get jailbreak and injection detection from Microsoft here. The free tier is small, so price your production volume before launch. ([source](https://azure.microsoft.com/en-us/pricing/details/cognitive-services/content-safety/))

### 92. Cisco AI Defense and aibom

**AI security · open-source AIBOM generator (Apache 2.0)**

Cisco has an AI security line, and also a free tool that builds an AI bill of materials, which lists the models, datasets and tools your system uses. An AIBOM only helps if someone keeps it current. See [AI BOM tools](https://lowob.com/research/ai-bom-tools/). ([source](https://pypi.org/p/cisco-aibom/))

### 93. Snyk AIBOM

**Developer security · AIBOM command in the Snyk CLI**

Snyk's command adds AI components to the dependency scanning your engineers probably already run. Every vendor, Snyk included, is still catching up on agent tools and MCP servers. ([source](https://docs.snyk.io/developer-tools/snyk-cli/commands/aibom))

## Data and semantic layers

### 94. dbt Semantic Layer

**Metrics layer · Starter $100 per user a month, 5,000 queried metrics; merged with Fivetran Jun 1, 2026**

You define your metrics once in MetricFlow (Apache 2.0) and serve them to BI tools and agents, and there's an official MCP server. Any agent that answers revenue questions needs this or something like it, and the definitions are only as good as the people who own them. dbt Labs and Fivetran, which moves data between systems, are now one company ([deal log](https://lowob.com/research/ai-deal-log-2026/)). [Semantic layer tools compared](https://lowob.com/research/semantic-layer-tools-compared/) has the alternatives. ([source](https://www.getdbt.com/pricing))

### 95. Cube

**Semantic layer · Starter $40 per developer a month plus compute**

Cube is open-core, with APIs and an MCP server, and it's the cheapest published paid semantic layer found. Compute is billed on top. Agents can run a lot of queries, so estimate that volume first. ([source](https://cube.dev/pricing))

### 96. AtScale

**Semantic layer · open-sourced its SML modeling language**

AtScale is an enterprise semantic layer with an open modeling language and MCP support. It's aimed at large BI estates and has no published pricing. ([source](https://www.businesswire.com/news/home/20240910415282/en/AtScale-Announces-the-Open-Source-Release-of-SML-A-Standard-Semantic-Modeling-Language))

### 97. Snowflake (semantic views and managed MCP)

**Data cloud · Snowflake-managed MCP server**

Semantic views and a Snowflake-managed MCP server let agents query governed data where it already lives. Every agent query burns warehouse credits, so set budgets. ([source](https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-agents-mcp))

### 98. Databricks

**Data and AI platform · $188B valuation (Jul 2026)**

Databricks is a lakehouse platform with metric views, model serving and agent tooling in one place. That's the appeal and also the risk, since it's easy to lock in every layer at once. ([source](https://techcrunch.com/2026/07/17/databricks-hits-188b-valuation-extending-its-run-as-ais-favorite-second-act/))

### 99. Looker (Google Cloud)

**BI semantic model · Looker-managed MCP server**

Looker's LookML model is one of the oldest semantic layers, and Google now exposes it to agents through a managed MCP server. It works best if your metrics already live in LookML. ([source](https://docs.cloud.google.com/looker/docs/mcp))

### 100. ClickHouse

**Analytical database · acquired Langfuse (Jan 2026)**

ClickHouse, the fast open-source analytical database, bought Langfuse and raised $400M at a $15B valuation alongside the deal, which means it now covers agent traces and the analytics behind them. Having one vendor for both is convenient until you want to replace one half. ([source](https://clickhouse.com/blog/clickhouse-acquires-langfuse-open-source-llm-observability))

## What lowob would do

1. **Draw your stack on one page.** Give each layer above its own line, with one tool per line. Any empty line is a gap, and any double entry is waste.
2. **Put a gateway and tracing in first.** Before you pick frameworks, route every model call through one gateway (LiteLLM, Cloudflare, OpenRouter) and send traces to one place (Langfuse, LangSmith or OpenTelemetry). You'll need the cost and failure data for every later choice.
3. **Make state durable before you make agents smarter.** If a task runs longer than a minute, use Temporal or a similar engine so a crash doesn't lose the work.
4. **Treat every MCP server like an API key.** List what each one can read and write, and remove write access you don't need.
5. **Write an exit note for each paid tool.** One paragraph on how you'd export data and what you'd switch to is enough. 2026 showed how fast owners can change.

## Common questions

**What is AI agent infrastructure?**
It is the software around a model that lets an agent work in production: model access, routing, memory, retrieval, tool connections, durable state, monitoring, testing and safety filters. The model writes the answer; the infrastructure makes it reliable, affordable and auditable.

**What is the most important agent infrastructure tool for 2027?** For most teams, durable execution and tracing matter more than the framework. Temporal, which keeps long tasks from failing, went from a $5B to a $12.55B valuation in 2026, a sign buyers are paying for reliability.

**Is MCP the standard for agent tools?**
Yes, in practice. MCP had over 97 million monthly SDK downloads when it moved to the Agentic AI Foundation in December 2025, and close to half a billion by July 2026, and it is supported by ChatGPT, Claude, Gemini, Grok Build (formerly Cursor) and Microsoft Copilot.

**Which agent framework should I use?** Use the one that matches your language and model vendor, then keep business logic outside it. In November 2026 CrewAI had about 60.6k GitHub stars, LangGraph about 44.0k and the OpenAI Agents SDK about 30.4k. All three are MIT licensed. The [agent SDK comparison](https://lowob.com/research/agent-sdks-compared/) goes deeper.

**Do I need a vector database for an AI agent?**
Often not a separate one. If you have fewer than a few million documents, Postgres with pgvector usually works. Move to Pinecone, Qdrant, Weaviate or Milvus when scale, latency or hybrid search needs justify another system.

**Which LLM observability tools were acquired in 2026?** Five sales closed: ClickHouse bought Langfuse (January), Mintlify bought Helicone (March, then sold on to Experiential Labs in December, reported), ServiceNow completed Traceloop (by May 5), Cisco completed Galileo (May) and Dynatrace completed Arize (October). OpenAI announced Promptfoo in March, and Promptfoo's README now says it's part of OpenAI, though neither side has given a completion date. CoreWeave already owned Weights & Biases.

**How much does agent infrastructure cost?** Most layers have a free or low entry tier: Langfuse Core is $29 a month, Cube Starter $40 per developer plus compute, Pinecone Builder $20 and Cloudflare AI Gateway's core features are free. A first setup of Cloudflare's gateway, Langfuse Core and Pinecone Builder comes to $49 a month before model tokens. The big costs are those tokens and, at scale, observability and guardrail checks billed per call.

**Is this list ranked?**
No. Entries are grouped by layer and numbered for reference. A tool's number says nothing about its quality.

## Next move

Pick the layer where your current agent fails most often (usually state, tools or monitoring), shortlist two tools from that section, and run both on one real workflow for a week. If you'd like help choosing and connecting them, [**lowob** SYNAPSE](https://lowob.com/synapse/) starts with an audit from $1,000, followed by an 8-week build.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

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
- [Glean Series F announcement (Glean)](https://www.glean.com/blog/glean-series-f-announcement)
- [Context graph vs knowledge graph (Neo4j)](https://neo4j.com/blog/agentic-ai/context-graph-vs-knowledge-graph/)
- [Pinecone pricing](https://www.pinecone.io/pricing/)
- [State of vector databases, Q2 2026 (Actian, a competing vendor)](https://www.actian.com/blog/developer/state-of-vector-databases-q2-2026/)
- [Supabase doubles valuation to $10B in 8 months (TechCrunch, Jun 2026)](https://techcrunch.com/2026/06/05/supabase-doubles-valuation-to-10b-in-8-months/)
- [Exa: Announcing our Series C (May 2026)](https://exa.ai/blog/announcing-series-c)
- [Parallel Web Systems (Sacra)](https://sacra.com/research/parallel)
- [Parallel: Search API modes and prices](https://parallel.ai/products/search)
- [Brave: Search API](https://brave.com/search/api/)
- [Parallel raises $100M at a $2B valuation (Dealroom, Apr 2026)](https://dealroom.co/news/128111-ex-twitter-ceo-parag-agrawals-parallel-raises-100m-at-2b-valuation/)
- [Daytona raises $60M Series B at a $1B valuation (Tech.eu, Oct 2026)](https://tech.eu/2026/10/20/daytona-hits-1b-valuation-with-60m-series-b-for-ai-agent-cloud/)
- [Browser agents: the $300M race (Signal Census)](https://signalcensus.pages.dev/articles/browser-agents-2026-300m-race)
- [History of Browserbase, 2023 to 2026 (Taskade)](https://www.taskade.com/blog/history-of-browserbase.md)
- [MCP joins the Agentic AI Foundation (MCP blog, Dec 2025)](https://blog.modelcontextprotocol.io/posts/2025-12-09-mcp-joins-agentic-ai-foundation/)
- [MCP 2026-07-28 release (MCP blog, Jul 2026)](https://blog.modelcontextprotocol.io/posts/2026-07-28/)
- [Linux Foundation announces the formation of the Agentic AI Foundation](https://linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation)
- [Google Workspace: configure MCP servers](https://developers.google.com/workspace/guides/configure-mcp-servers)
- [Google Workspace: which agents must use MCP or the CLI](https://developers.google.com/workspace/tools-safety)
- [Notion: get started with MCP](https://developers.notion.com/guides/mcp/get-started-with-mcp.md)
- [Dune blog: Dune MCP (Mar 2026)](https://dune.com/blog/dune-mcp)
- [Allium Docs: MCP overview](https://docs.allium.so/ai/mcp/overview)
- [Linux Foundation: operational launch of the x402 Foundation (Jul 2026)](https://www.linuxfoundation.org/press/linux-foundation-announces-operational-launch-of-x402-foundation-to-standardize-internet-native-payments-for-ai-agents-and-applications)
- [Stripe: Introducing the Machine Payments Protocol (Mar 2026)](https://stripe.com/blog/machine-payments-protocol)
- [Langfuse pricing](https://langfuse.com/pricing)
- [LangSmith pricing](https://www.langchain.com/pricing)
- [Dynatrace completes acquisition of Arize (Oct 2026)](https://dynatrace.com/news/press-release/dynatrace-completes-acquisition-of-arize)
- [Cisco: Galileo acquisition](https://www.cisco.com/site/us/en/about/corporate-development/acquisitions/galileo/index.html)
- [Traceloop is joining ServiceNow (Traceloop)](https://www.traceloop.com/blog/traceloop-is-joining-servicenow)
- [ServiceNow, May 5, 2026: Traceloop purchase completed](https://newsroom.servicenow.com/press-releases/details/2026/ServiceNow-expands-AI-Control-Tower-to-discover-observe-govern-secure-and-measure-AI-deployed-across-any-system-in-the-enterprise/default.aspx)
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
- [**lowob**: 2026 AI deal log](https://lowob.com/research/ai-deal-log-2026/)

[Download the full dataset (CSV)](https://lowob.com/data/top100/top-100-ai-agent-infrastructure-2027.csv)

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). The Top 100 AI Agent Infrastructure Tools for 2027. **lowob**. Published November 30, 2026, updated December 23, 2026. [https://lowob.com/research/top-100-ai-agent-infrastructure-2027/](https://lowob.com/research/top-100-ai-agent-infrastructure-2027/)

BibTeX

```
@online{lowob2026top100aiagentinfrastruct,
  author  = {{lowob RESEARCH}},
  title   = {The Top 100 AI Agent Infrastructure Tools for 2027},
  organization = {lowob},
  date    = {2026-11-30},
  urldate = {2026-12-13},
  url     = {https://lowob.com/research/top-100-ai-agent-infrastructure-2027/}
}
```

Using a chart? Each chart has its own link (for example [https://lowob.com/research/top-100-ai-agent-infrastructure-2027/#figure-1](https://lowob.com/research/top-100-ai-agent-infrastructure-2027/#figure-1)). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected when pgvector is the cheapest option, Smithery's hosting and Phoenix's license, added LiteLLM's two compromised releases, and added a search price comparison and prices for several more tools.
- December 23, 2026: Updated Promptfoo, whose README says it's now part of OpenAI, so three sales here have no confirmed close.
- December 23, 2026: Updated Brave's index to 40+ billion pages, confirmed Daytona's $60M round at a $1B valuation, and replaced the sources for Brave, Daytona and Galileo.
- Dec 13, 2026: Helicone (#20): added that it was sold on to Experiential Labs on December 6, 2026 (reported by Dealroom).
- Nov 30, 2026: First published.
- **Next review, Mar 2027:** recheck the NVIDIA and Hugging Face, Stripe and OpenRouter, and Nscale and Anyscale deals; Google Workspace MCP billing from Apr 1, 2027; every entry marked "not rechecked" in the dataset.
