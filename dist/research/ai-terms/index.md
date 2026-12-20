# AI terms: plain-English definitions for AI, APIs and models

Source: https://lowob.com/research/ai-terms/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-20

> Summary: 93 AI terms defined in plain English, from API and MCP to embeddings, RAG and model tiers, each with an example and a link to the full explainer.

**This glossary defines 93 AI terms in one or two plain sentences each, with a real example and the term it is most often confused with, and links every term to its full explainer.** It covers APIs and integrations, MCP, data and retrieval, how models work and differ, and how each idea came about. Each definition is the same sentence you will find at the top of its own page.

**IN SHORT:** Look the word up in the A to Z list below. Each entry is short enough to read in half a minute, and the link under it goes to the longer page with dates, sources and worked examples. The model guides at the end cover each current model and how to choose between them.

## AI terms, A to Z

- [A](https://lowob.com#letter-a)
- [B](https://lowob.com#letter-b)
- [C](https://lowob.com#letter-c)
- [D](https://lowob.com#letter-d)
- [E](https://lowob.com#letter-e)
- [F](https://lowob.com#letter-f)
- [G](https://lowob.com#letter-g)
- [I](https://lowob.com#letter-i)
- [J](https://lowob.com#letter-j)
- [K](https://lowob.com#letter-k)
- [L](https://lowob.com#letter-l)
- [M](https://lowob.com#letter-m)
- [O](https://lowob.com#letter-o)
- [P](https://lowob.com#letter-p)
- [R](https://lowob.com#letter-r)
- [S](https://lowob.com#letter-s)
- [T](https://lowob.com#letter-t)
- [V](https://lowob.com#letter-v)
- [W](https://lowob.com#letter-w)
- [Z](https://lowob.com#letter-z)

### A

Active parametersActive parameters are the part of a mixture-of-experts model's weights that actually run for each token; total parameters count everything stored. Example: Qwen4-35B-A3B stores 35 billion parameters but activates about 3 billion per token, so it runs faster and cheaper than its size suggests. Not to be confused with total parameters, which set how much memory the model needs. Full pieces: /research/open-weight-leaders-compared/ (new) and /research/how-the-transformer-changed-everything/ (new).

[Read the full explainer: The open-weight model leaders, compared](https://lowob.com/research/open-weight-leaders-compared/)

Agent CardAn Agent Card is a JSON document, defined by the Agent2Agent (A2A) protocol, in which an AI agent describes itself: its identity, the URL of its endpoint, what it can do, and how to authenticate to it. Example: a visa-check agent publishes its card at /.well-known/agent-card.json. Not to be confused with a model card, which documents a model, or with MCP, which connects apps to tools. Full piece: /research/what-is-an-agent-card/

[Read the full explainer: What Is an Agent Card?](https://lowob.com/research/what-is-an-agent-card/)

Agentic AI Foundation (AAIF)The Agentic AI Foundation is a directed fund under the Linux Foundation, formed December 9, 2025, that hosts open agent projects, starting with MCP, Block's goose and OpenAI's AGENTS.md. It was co-founded by Anthropic, Block and OpenAI. Example: MCP's trademark and infrastructure sit with AAIF while its maintainers set technical direction. Not to be confused with a standards body like the IETF; projects keep their own technical governance. Full piece: /research/how-mcp-came-about/ (new).

[Read the full explainer: How the Model Context Protocol came about, and how it spread](https://lowob.com/research/how-mcp-came-about/)

Agent modelAn agent model is the AI model that plans and calls tools inside an agent; the best one finishes multi-step tasks reliably and stops when it should. On Arena's Agent Arena Index (December 20, 2026), Claude Fable 5.2 leads, followed by GPT-6.3 Astra and Claude Opus 5.5. Example: the model that drafts replies in an inbox agent. Not to be confused with an agent framework, the code that runs the loop. Full piece: /research/best-ai-model-for-agents-and-tool-use/ (new).

[Read the full explainer: The best AI model for agents and tool use](https://lowob.com/research/best-ai-model-for-agents-and-tool-use/)

AI agentAn AI agent is software that uses a language model to decide its own next steps toward a goal, calling tools and acting on the results, rather than only replying to messages. Agents became practical after function calling (June 13, 2023) and shared tool standards such as MCP (November 25, 2024). Example: finding a free calendar slot and drafting the invite for you to send. Not to be confused with a chatbot, which only converses, or a workflow, which follows fixed steps. Full history: /research/from-chatbots-to-agents-timeline/ (new).

[Read the full explainer: From chatbots to agents: a dated timeline](https://lowob.com/research/from-chatbots-to-agents-timeline/)

AI benchmarkAn AI benchmark is a fixed set of tasks with a scoring rule, used to compare how well different models perform. Example: MMLU, a test of multitask accuracy across 57 subjects, proposed by Hendrycks and colleagues in 2020. Not to be confused with an eval, which is a test you design on your own tasks, or with a leaderboard, which ranks models using benchmark scores. A high score shows skill on that test, not on your work. Full piece: /research/what-is-an-ai-benchmark/.

[Read the full explainer: What Is an AI Benchmark, and Why Do Scores Mislead?](https://lowob.com/research/what-is-an-ai-benchmark/)

AI creditAn AI credit is a vendor's own prepaid currency: each AI action deducts a set number of credits. In December 2026 one credit lists at $0.005 at Salesforce and $0.010 at HubSpot, but burn rates differ, so compare cost per finished task. Example: an agent answer costing 20 credits. Not to be confused with a token, the unit of text a model processes. Full piece: /research/ai-credits-explained/.

[Read the full explainer: How AI pricing evolved: from per-seat to tokens to credits](https://lowob.com/research/how-ai-pricing-evolved/)

AI hallucinationAI hallucination is when a language model produces a statement that sounds plausible but is false, such as an invented figure, policy or citation. NIST calls it confabulation. Example: an assistant cites a court case that does not exist. Not to be confused with bias, which is a systematic skew, or with an outdated answer, which was true before the model's knowledge cutoff. Grounding in sources reduces it but does not remove it. Full piece: /research/what-is-ai-hallucination/.

[Read the full explainer: What Is AI Hallucination?](https://lowob.com/research/what-is-ai-hallucination/)

AI model comparisonAn AI model comparison is a side-by-side record of what each model does well, where it falls short, what it costs and where it runs, with each claim tied to dated evidence. **lowob**'s separates maker claims, named independent leaderboards with read dates, and its own tests. Example: GPT-6.3 Astra leads Arena's WebDev board while Claude Fable 5.2 leads Artificial Analysis's index (December 2026). Not to be confused with a plan comparison, which compares apps and seats. Full piece: /research/ai-models-strengths-and-weaknesses-2027/ (new).

[Read the full explainer: Every major AI model's strengths and weaknesses, going into 2027](https://lowob.com/research/ai-models-strengths-and-weaknesses-2027/)

AI pricing modelsAI pricing is the set of units vendors use to charge for AI: seats (per user), tokens (per unit of text processed), credits (a vendor's own prepaid currency) and outcomes (per finished result). Token pricing dates to OpenAI's API in June 2020, the $20 assistant seat to February 2023, and credits and per-outcome fees spread in 2025 and 2026. Example: a seat fee plus credits for agent actions. Not to be confused with the price of a model, which is only one input to the bill. Full history: /research/how-ai-pricing-evolved/ (new).

[Read the full explainer: How AI pricing evolved: from per-seat to tokens to credits](https://lowob.com/research/how-ai-pricing-evolved/)

APIAn API (application programming interface) is a defined set of rules that lets one piece of software ask another piece of software for data or to do something. Example: a travel app sends a request to a weather service's API and gets back today's forecast as JSON. Not to be confused with an SDK, which is ready-made code that calls an API for you, or with MCP, which is a layer on top of an API that AI apps can discover and use. Full piece: /research/what-is-an-api/

[Read the full explainer: What Is an API?](https://lowob.com/research/what-is-an-api/)

Also: [A short history of APIs, from code libraries to the web to AI agents](https://lowob.com/research/history-of-apis/)

API gatewayAn API gateway is a server that sits in front of one or more APIs as a single entry point, receiving every request and handling sign-in, rate limits, routing and logging before passing it on. Example: ten internal services share one gateway that checks each caller's key. Not to be confused with a reverse proxy, which only forwards traffic, or an iPaaS, which builds workflows between apps. An LLM gateway is a specialized form. Full piece: /research/what-is-an-api-gateway/

[Read the full explainer: What Is an API Gateway?](https://lowob.com/research/what-is-an-api-gateway/)

API keyAn API key is a secret string that a service gives you so it can recognize which application or account is calling its API. Example: you paste a transcription service's key into your notetaker app once, and the app sends it with every request. Not to be confused with an OAuth token, which is issued after a person approves specific access and expires quickly, or with a software license key. Full piece: /research/what-is-an-api-key/

[Read the full explainer: What Is an API Key?](https://lowob.com/research/what-is-an-api-key/)

AppAn app, in AI products, is a third-party service made available inside an assistant, often with its own interface; in MCP, an MCP App is an interactive user interface that a server delivers to the host. Example: a server returns a small form that the assistant displays so you can pick a date. Not to be confused with a phone app you install, or with an MCP server, which supplies tools without any screen. Full piece: /research/plugins-vs-extensions-vs-apps/

[Read the full explainer: Plugins vs Extensions vs Apps: What Each Word Means in AI](https://lowob.com/research/plugins-vs-extensions-vs-apps/)

### B

Batch processing (AI)Batch processing for AI is a way of sending many model requests at once, to be completed later within a set window, in return for a lower price. Anthropic and OpenAI both list a 50 percent discount and a 24-hour window. Example: tagging 10,000 old support tickets overnight. Not to be confused with streaming, which returns one live answer piece by piece, or with prompt caching, which discounts repeated input in live requests. Full piece: /research/what-is-batch-processing-for-ai/.

[Read the full explainer: What Is Batch Processing for AI?](https://lowob.com/research/what-is-batch-processing-for-ai/)

Browser automationBrowser automation is the use of software to control a web browser, so that it opens pages, clicks, types and reads content the way a person would. Example: a script signs in to a supplier portal every Monday and downloads the price list. Not to be confused with web scraping, which is collecting data, or with a computer use agent, which uses a model to decide what to click. Full piece: /research/what-is-browser-automation/

[Read the full explainer: What Is Browser Automation?](https://lowob.com/research/what-is-browser-automation/)

### C

CLIA CLI (command-line interface) is a way to use software by typing text commands into a terminal instead of clicking buttons. Example: typing git status prints a list of changed files, and a script can run the same command every hour. Not to be confused with a GUI, which uses windows and buttons, or with the shell, which is the program that reads the commands you type. Local MCP servers are also command-line programs that an AI app starts and talks to. Full piece: /research/what-is-a-cli/

[Read the full explainer: What Is a CLI?](https://lowob.com/research/what-is-a-cli/)

Closed modelA closed model is an AI model whose weights are not published, so it can be used only through its maker's API or a host's service. Example: you call Claude Sonnet 5.5 through an API and never see its weights. Not to be confused with a private model, which is any model kept inside one company; a closed model can still be offered to everyone. Full piece: /research/what-is-an-open-weight-model/#open-weight-vs-closed.

[Read the full explainer: Open-Weight vs Closed Models: What You Gain and What You Run](https://lowob.com/research/what-is-an-open-weight-model/)

Coding modelA coding model is a language model trained or tuned to write, read, edit and debug software code, and often to work as an agent inside a codebase. Example: Mistral's Codestral, or a general model such as Claude Opus 5.5 that Anthropic positions for long-running agentic coding. Not to be confused with a coding tool such as Claude Code or GitHub Copilot, which wraps a model with files and commands, or with a benchmark score. Full piece: /research/what-are-coding-models/.

[Read the full explainer: What Are Coding Models?](https://lowob.com/research/what-are-coding-models/)

Also: [The best AI model for coding, with the evidence for each pick](https://lowob.com/research/best-ai-model-for-coding/)

ConnectionA connection is one saved, signed-in instance of a connector for a particular account, so the same connector can have a different connection for each person or workspace. Example: you and a colleague each sign in to the CRM connector, creating two connections with different access. Not to be confused with the connector itself, which is the reusable plug, or with a network connection between two computers. Full piece: /research/connectors-vs-integrations-vs-connections/

[Read the full explainer: Connectors vs Integrations vs Connections: What Each Word Means](https://lowob.com/research/connectors-vs-integrations-vs-connections/)

ConnectorA connector is a packaged integration that a platform provides so it can reach one specific system, such as a CRM, a mailbox or a shared drive. Example: the connector that lets an AI assistant search your drive. Not to be confused with a connection, which is one account's signed-in copy of a connector, or with an MCP server, the program a custom connector often points at. Full piece: /research/connectors-vs-integrations-vs-connections/

[Read the full explainer: Connectors vs Integrations vs Connections: What Each Word Means](https://lowob.com/research/connectors-vs-integrations-vs-connections/)

Context windowA context window is all the text a language model can consider in a single request, including the response it is writing, measured in tokens. It is the model's working memory for that request. Windows grew from about 2,000 tokens around 2020 to 1 million with Gemini 1.5 in February 2024, which is typical for frontier models in December 2026. Example: a 200,000-token window holds roughly a 500-page book. Not to be confused with memory, which persists across sessions. Full pieces: /research/what-is-a-context-window/ and /research/history-of-the-context-window/ (new).

[Read the full explainer: A history of the context window: how models went from pages to libraries](https://lowob.com/research/history-of-the-context-window/)

Cost per accepted resultCost per accepted result is the total spent to get one usable output from an AI model: token costs for every attempt plus the cost of human fixes, divided by the outputs accepted. Example: a $0.0007 model that fails 40% of the time can cost more per accepted ticket tag than a $0.014 model that fails 5%. Not to be confused with price per token, the vendor's list rate. Full pieces: /research/cheapest-ai-model-per-task/ (new) and /research/a-cheaper-ai-model-is-not-always-the-cheaper-choice/.

[Read the full explainer: The cheapest AI model per task, worked out at list prices](https://lowob.com/research/cheapest-ai-model-per-task/)

Cost per taskCost per task is what one finished job costs on a given model, counting all input and output tokens, retries and tool calls, rather than the price per million tokens. Example: on Artificial Analysis in December 2026, Claude Sonnet 5.5 and Claude Opus 5.5 cost about the same per task despite a twofold token price gap. Not to be confused with price per token. Full pieces: /research/ai-models-strengths-and-weaknesses-2027/ (new) and /research/a-cheaper-ai-model-is-not-always-the-cheaper-choice/.

[Read the full explainer: Every major AI model's strengths and weaknesses, going into 2027](https://lowob.com/research/ai-models-strengths-and-weaknesses-2027/)

### D

Data lakeA data lake is a storage system that holds raw data of any kind, structured or not, in its original form until it is needed. Example: years of website logs, call recordings and exports saved as files. Not to be confused with a data warehouse, which holds modeled tables, or with a lakehouse, which adds table management on top. James Dixon of Pentaho coined the term on October 14, 2010. Full piece: /research/data-warehouse-vs-data-lake-vs-lakehouse/

[Read the full explainer: Data Warehouse vs Data Lake vs Lakehouse](https://lowob.com/research/data-warehouse-vs-data-lake-vs-lakehouse/)

Data residency (AI)Data residency for AI tools is the ability to control the geographic location where your prompts, files, conversation history and outputs are stored, and where the model processes them. Example: Anthropic's API lets you set inference_geo to **lowob** so the model runs only in US-based infrastructure. Not to be confused with data sovereignty, which is about legal control, or zero data retention, which is about not keeping data. Storage and inference are separate settings. Full piece: /research/what-is-data-residency-for-ai/.

[Read the full explainer: What Is Data Residency for AI Tools?](https://lowob.com/research/what-is-data-residency-for-ai/)

Data warehouseA data warehouse is a system that stores cleaned, modeled data from many sources so that it can be used for reporting and analysis. Example: sales, billing and support tables brought together for weekly reports. Not to be confused with a database that runs a live application, or with a data lake, which keeps raw files in their original form. The term goes back to 1988. Full piece: /research/data-warehouse-vs-data-lake-vs-lakehouse/

[Read the full explainer: Data Warehouse vs Data Lake vs Lakehouse](https://lowob.com/research/data-warehouse-vs-data-lake-vs-lakehouse/)

DistillationDistillation is a training method in which a smaller student model learns to imitate the outputs of a larger teacher model. It was described by Hinton, Vinyals and Dean in a paper first posted Mar 9, 2015. Example: a large model writes thousands of labeled examples and a small model trains on them. Not to be confused with fine-tuning, which trains on human or any examples, or with quantization, which shrinks the numbers inside one model. Full piece: /research/what-is-distillation/.

[Read the full explainer: What Is Distillation in AI?](https://lowob.com/research/what-is-distillation/)

### E

ELTELT (extract, load, transform) is a variant of ETL in which raw data is loaded into the warehouse first and reshaped there. Example: a pipeline copies raw orders into the warehouse, and analysts shape them with queries afterward. Not to be confused with ETL, where the reshaping happens before loading, or with reverse ETL, which sends modeled data from the warehouse to other tools. Cloud warehouses made ELT common. Full piece: /research/what-is-reverse-etl/

[Read the full explainer: ETL vs Reverse ETL: What Each Does](https://lowob.com/research/what-is-reverse-etl/)

EmbeddingAn embedding is a list of numbers that represents the meaning of a piece of text, an image or other data, so that items with similar meaning end up close together and software can compare them. Example: 'refund policy' and 'how do I get my money back' become nearby vectors. Not to be confused with a token, which is a piece of text a model reads, or with a vector database, which stores and searches embeddings. Full piece: /research/what-are-embeddings/

[Read the full explainer: What Are Embeddings?](https://lowob.com/research/what-are-embeddings/)

Embedding modelAn embedding model is a model that turns text, images or other data into a list of numbers, called an embedding, so that items with similar meaning sit close together. Example: Google's Gemini Embedding 2. Software compares the lists to find related content without exact word matches. Not to be confused with a chat model, which outputs text, or with a vector database, which stores and searches the embeddings. They measure similarity, not truth. Full piece: /research/what-are-embeddings/.

[Read the full explainer: What Are Embeddings?](https://lowob.com/research/what-are-embeddings/)

EndpointAn endpoint is the specific URL where an API accepts requests, such as https://api.example.com/v1/contacts. Example: one weather API has an endpoint for forecasts and another for alerts. Not to be confused with an endpoint in IT security, meaning a laptop or phone being protected, or with the API itself, which is the whole set of endpoints and the rules for using them. A remote MCP server uses a single endpoint for all its messages. Full piece: /research/what-is-an-endpoint/

[Read the full explainer: What Is an Endpoint?](https://lowob.com/research/what-is-an-endpoint/)

ETLETL (extract, transform, load) is a process that copies data out of operational systems, reshapes it, and loads it into a data warehouse for analysis. Example: nightly copies of CRM, billing and product data into one warehouse. Not to be confused with ELT, which loads raw data first and reshapes it inside the warehouse, or with reverse ETL, which moves results back out to business tools. Full piece: /research/what-is-reverse-etl/

[Read the full explainer: ETL vs Reverse ETL: What Each Does](https://lowob.com/research/what-is-reverse-etl/)

Extended thinkingExtended thinking is Anthropic's name for letting a Claude model reason in steps before answering. It launched with Claude 3.7 Sonnet on Feb 24, 2025, with a developer-set limit on thinking tokens. Anthropic's current docs describe adaptive thinking, where the model decides how much to think. Example: a model working through a multi-step planning task. Not to be confused with a longer context window. Full piece: /research/reasoning-effort-and-extended-thinking/.

[Read the full explainer: Reasoning Effort and Extended Thinking: The Dial Behind Slower, Better Answers](https://lowob.com/research/reasoning-effort-and-extended-thinking/)

ExtensionAn extension is an add-on for a host product, such as a browser or code editor, and in MCP it is an optional feature that goes beyond the core protocol. Example: MCP's tasks feature became an official extension in the 2026-07-28 revision. Not to be confused with a plugin, which many products use for the same idea, or with a file extension such as .pdf. Full piece: /research/plugins-vs-extensions-vs-apps/

[Read the full explainer: Plugins vs Extensions vs Apps: What Each Word Means in AI](https://lowob.com/research/plugins-vs-extensions-vs-apps/)

### F

Frontier modelA frontier model is one of the most capable general-purpose AI models available at a given time, at or near the state of the art. Researchers use it for models with potentially dangerous capabilities; the EU AI Act uses a 10^25 FLOPs training-compute presumption for a related term; buyers use it for a maker's top tier. Example: Claude Fable 5.2 and GPT-6.3 Astra, both listed at $8 per million input tokens on Dec 15, 2026. Not to be confused with a flagship, which is one maker's top model. Full piece: /research/what-is-a-frontier-model/.

[Read the full explainer: What Is a Frontier Model? Three Definitions Compared](https://lowob.com/research/what-is-a-frontier-model/)

### G

GraphQLGraphQL is a query language and runtime for APIs in which the client sends one query describing exactly the data it wants and the server returns data in that shape. Example: one query asks for a product's name, price and three latest reviews and gets only those fields back. Not to be confused with a database query language such as SQL; GraphQL is a contract between an app and an API server. Full piece: /research/rest-vs-graphql-vs-grpc/

[Read the full explainer: REST vs GraphQL vs gRPC: How the Three API Styles Differ](https://lowob.com/research/rest-vs-graphql-vs-grpc/)

GroundingGrounding is connecting a model's answer to a trusted source, such as retrieved documents or a live web search, so the answer can be checked against that source. Example: an assistant that quotes your refund policy and links to it. Not to be confused with retrieval-augmented generation, which is one method of grounding, or with symbol grounding, a different idea from philosophy of mind. Grounding reduces hallucination but does not remove it. Full piece: /research/what-is-grounding-in-ai/.

[Read the full explainer: What Is Grounding in AI?](https://lowob.com/research/what-is-grounding-in-ai/)

gRPCgRPC is an open-source framework for calling functions on a remote server as if they were local, using Protocol Buffers for messages and HTTP/2 for transport. Example: one internal service calls GetProductPage on another service and receives a compact binary reply in a fraction of the time a text format would take. Not to be confused with JSON-RPC, the plain-JSON function-call format that MCP uses, or with REST, which exposes resources at addresses instead of named functions. Full piece: /research/rest-vs-graphql-vs-grpc/

[Read the full explainer: REST vs GraphQL vs gRPC: How the Three API Styles Differ](https://lowob.com/research/rest-vs-graphql-vs-grpc/)

### I

Image modelAn image model is an AI model that generates or edits pictures from a text prompt or from other images, most often using a method called diffusion. Example: OpenAI's gpt-image-2.6 family or Google's Nano Banana models. Not to be confused with an image editor, which is software, or with a multimodal model, which handles several data types. Image models are usually priced per image, not per token. Full piece: /research/what-are-image-models/.

[Read the full explainer: What Are Image Models?](https://lowob.com/research/what-are-image-models/)

InferenceInference is the process of running a trained AI model on new input to produce an output, as opposed to training, which creates the model. For a language model it means reading the prompt, then writing the answer one token at a time. Example: asking an assistant to summarize a contract. Not to be confused with training or fine-tuning, which change the model, or with reasoning, which a model may do during inference. Full piece: /research/what-is-ai-inference/.

[Read the full explainer: What Is AI Inference?](https://lowob.com/research/what-is-ai-inference/)

IntegrationAn integration is any working link between two software systems that lets data or actions move from one to the other. Example: new orders in a shop appear as deals in a CRM. Not to be confused with a connector, which is the packaged plug one platform ships for one system, or with iPaaS, which is a platform for building many integrations. Full piece: /research/connectors-vs-integrations-vs-connections/

[Read the full explainer: Connectors vs Integrations vs Connections: What Each Word Means](https://lowob.com/research/connectors-vs-integrations-vs-connections/)

iPaaSiPaaS (integration platform as a service) is a cloud service for building, running and monitoring automated connections between applications, without installing or managing integration software yourself. Example: a form entry triggers a workflow that adds a lead to your CRM and sends a welcome email. Not to be confused with ETL, which moves large amounts of data into a warehouse, or with RPA, which operates a screen like a person. Zapier, Make and n8n are common examples. Full piece: /research/what-is-ipaas/

[Read the full explainer: What Is iPaaS?](https://lowob.com/research/what-is-ipaas/)

### J

JSONJSON (JavaScript Object Notation) is a lightweight, text-based, language-independent data interchange format, standardized as RFC 8259. Example: {"name": "Ada", "email": "ada@example.com"} is a JSON document a web form might send. Not to be confused with JSON Schema, which describes what such a document must contain, or with JSON-RPC, a message convention that carries JSON between programs, as MCP does. Full piece: /research/what-is-json-and-json-schema/

[Read the full explainer: What Is JSON and JSON Schema?](https://lowob.com/research/what-is-json-and-json-schema/)

JSON SchemaJSON Schema is a vocabulary for describing the structure of a JSON document, listing its fields, types and required values, so that software can check whether a document matches. Example: a schema that says name and email are required text fields. Not to be confused with a database schema, which describes tables, or with JSON itself, which is the data being described. MCP tool inputs use JSON Schema 2020-12 by default. Full piece: /research/what-is-json-and-json-schema/

[Read the full explainer: What Is JSON and JSON Schema?](https://lowob.com/research/what-is-json-and-json-schema/)

### K

Knowledge base (for AI)A knowledge base for AI is a curated, owned set of a company's content, such as policies, product facts and past answers, organized so that an AI assistant can search it and cite it. Example: the 60 most common support questions, each with one current answer, an owner and a review date. Not to be confused with RAG, which is a method that reads it, or a knowledge graph, which stores linked facts. Full piece: /research/what-is-a-knowledge-base-for-ai/

[Read the full explainer: What Is a Knowledge Base for AI?](https://lowob.com/research/what-is-a-knowledge-base-for-ai/)

Knowledge cutoffA knowledge cutoff is the date after which a language model has no reliable knowledge of the world, because its training data stops there. Example: Anthropic lists a reliable knowledge cutoff of Jun 2026 for its four current models. Not to be confused with the model's release date, which comes later, or with its context window, which is how much it can read per request. Anthropic also separates a reliable knowledge cutoff from a training data cutoff. Full piece: /research/what-is-a-knowledge-cutoff/.

[Read the full explainer: What Is a Knowledge Cutoff? Dates for Current Models](https://lowob.com/research/what-is-a-knowledge-cutoff/)

### L

LakehouseA lakehouse is a data platform that puts warehouse-style management, such as tables, transactions and SQL, directly on the cheap file storage of a data lake. Example: analysts run SQL on files in object storage with the same access rules as a warehouse. Not to be confused with a lake alone, which is storage only. Databricks researchers proposed the term in a paper at CIDR in January 2021. Full piece: /research/data-warehouse-vs-data-lake-vs-lakehouse/

[Read the full explainer: Data Warehouse vs Data Lake vs Lakehouse](https://lowob.com/research/data-warehouse-vs-data-lake-vs-lakehouse/)

LatencyLatency is the total time an AI model takes to turn a prompt into a finished output. It includes reading the prompt, any thinking, and writing the answer. Example: a summary that takes 12 seconds from request to last word. Not to be confused with time to first token, which is only the wait for the first word, or with throughput, which counts how many requests a system handles at once. Full piece: /research/latency-and-time-to-first-token/.

[Read the full explainer: Latency and Time to First Token: Why AI Feels Slow](https://lowob.com/research/latency-and-time-to-first-token/)

### M

MCP authorizationMCP sign-in is the OAuth 2.1-based authorization flow that lets an MCP client get a user's permission to use a protected HTTP MCP server, then send a bearer token with each request. Example: you click Connect on a CRM server, approve read access in your browser, and the assistant receives a limited token. Not to be confused with an API key, which identifies an app, or with single sign-on, which proves who you are. Authorization is optional in the spec. Full piece: /research/how-mcp-sign-in-works/

[Read the full explainer: How MCP Sign-In Works](https://lowob.com/research/how-mcp-sign-in-works/)

MCP clientAn MCP client is a connector inside a host application that maintains one connection to one MCP server. Example: when you connect a CRM to your assistant app, the app creates a client that talks to the CRM's server. Not to be confused with a client in the business sense, meaning a customer, or with the host, which is the whole AI app that can run many clients. Full piece: /research/mcp-servers-clients-and-hosts/

[Read the full explainer: MCP Servers, Clients and Hosts: Who Does What](https://lowob.com/research/mcp-servers-clients-and-hosts/)

MCP hostAn MCP host is an LLM application, such as an AI assistant or a code editor, that initiates connections to MCP servers and creates one client for each. Example: an AI assistant app that you connect to your CRM. Not to be confused with a web host that stores websites, or with an MCP client, which is the connector inside the host. Many vendors call the whole app the client. Full piece: /research/mcp-servers-clients-and-hosts/

[Read the full explainer: MCP Servers, Clients and Hosts: Who Does What](https://lowob.com/research/mcp-servers-clients-and-hosts/)

MCP promptAn MCP prompt is a reusable prompt template that an MCP server offers for a user to pick, with arguments the user can fill in. Example: a Prepare a renewal brief prompt that you choose from a menu and complete with an account name. Not to be confused with the text you type into a chat box, or with a system prompt, which is written by the app's developer and hidden from the user. Full piece: /research/mcp-tools-resources-and-prompts/

[Read the full explainer: MCP Tools, Resources and Prompts: What a Server Offers](https://lowob.com/research/mcp-tools-resources-and-prompts/)

MCP registryAn MCP registry is a catalog that lists MCP servers and records where each one lives and how to install or reach it. Example: the official MCP Registry stores a server.json record for each public server, with a reverse-DNS name such as io.github.user/server. Not to be confused with a package registry like npm, which stores the code itself, or with a vendor's directory of connectors. The official registry was still in preview on December 20, 2026. Full piece: /research/what-is-an-mcp-registry/

[Read the full explainer: What Is an MCP Registry?](https://lowob.com/research/what-is-an-mcp-registry/)

MCP resourceAn MCP resource is a piece of data, such as a file or a database schema, that an MCP server exposes at a URI to give a language model context. Example: a server offers the schema of a deals table so the model knows the field names. Not to be confused with a tool, which is an action the model chooses to take, or with a cloud resource such as a virtual machine. Full piece: /research/mcp-tools-resources-and-prompts/

[Read the full explainer: MCP Tools, Resources and Prompts: What a Server Offers](https://lowob.com/research/mcp-tools-resources-and-prompts/)

MCP serverAn MCP server is a program or service that provides context and capabilities to MCP clients by exposing tools, resources and prompts. Example: a CRM vendor's MCP server offers a find-account tool to any compatible assistant. Not to be confused with a web server that serves pages to browsers, or with the system it wraps; an MCP server is usually a thin layer over that system's API. Full piece: /research/mcp-servers-clients-and-hosts/

[Read the full explainer: MCP Servers, Clients and Hosts: Who Does What](https://lowob.com/research/mcp-servers-clients-and-hosts/)

MCP toolAn MCP tool is a function that an MCP server exposes so that a language model can call it, identified by a unique name and described by a JSON Schema for its inputs. Example: a CRM server offers a find_account tool. Not to be confused with function calling, which is how the model asks for the call, or with a built-in vendor tool such as web search, which the vendor runs itself. Full piece: /research/mcp-tools-resources-and-prompts/

[Read the full explainer: MCP Tools, Resources and Prompts: What a Server Offers](https://lowob.com/research/mcp-tools-resources-and-prompts/)

Mixture of expertsA mixture of experts (MoE) is a neural network design in which many specialist sub-networks, called experts, sit inside one model and a small gating network activates only a few of them for each token. Example: gpt-oss-120b has 117 billion total parameters and 5.1 billion active per token. Not to be confused with model routing, which picks a whole model for each request, or with an ensemble, which runs several full models. Full piece: /research/what-is-a-mixture-of-experts/.

[Read the full explainer: What Is a Mixture of Experts?](https://lowob.com/research/what-is-a-mixture-of-experts/)

Model Context Protocol (MCP)The Model Context Protocol (MCP) is an open standard that lets AI applications connect to external tools and data through one common interface. Anthropic announced it on November 25, 2024, and it has been governed under the Linux Foundation's Agentic AI Foundation since December 9, 2025. Example: a CRM publishes one MCP server, and any compatible assistant can search its deals. Not to be confused with an API: the API is the system's own interface, and MCP is a layer on top that AI apps can discover and use. Full piece: /research/what-is-the-model-context-protocol/

[Read the full explainer: What Is the Model Context Protocol (MCP)?](https://lowob.com/research/what-is-the-model-context-protocol/)

Also: [How the Model Context Protocol came about, and how it spread](https://lowob.com/research/how-mcp-came-about/)

Model familyA model family is a maker's set of related AI models sold under one brand and generation, such as Claude 5.5 or GPT-6. Family members share a design and training approach but differ in size, speed and price. Example: OpenAI's GPT-6 family has four models named Astra, Sol, Terra and Luna. Not to be confused with a product: ChatGPT and Claude are products that run models from a family. Full piece: /research/model-families-and-tiers/.

[Read the full explainer: Model Families and Tiers: What Flagship, Mid and Small Mean](https://lowob.com/research/model-families-and-tiers/)

Model hostA model host is a company that serves AI models to customers from its own infrastructure and bills for use. Example: Amazon Bedrock, Google's Vertex AI Model Garden and Microsoft Foundry each serve models from several makers. Not to be confused with an LLM gateway, which only forwards calls to providers and adds control, or with a model maker, which trained the model. Your contract is with the host. Full piece: /research/model-makers-vs-model-hosts/.

[Read the full explainer: Model Makers vs Model Hosts: Bedrock, Vertex and Azure](https://lowob.com/research/model-makers-vs-model-hosts/)

Model makerA model maker is the company that trains an AI model. Example: Anthropic trains Claude; Mistral AI trains Mistral models. Many makers also host their own models through their own API. Not to be confused with a model host, which serves models to customers and may not have trained them, or with a model marketplace, which is only a catalog. Terms and retirement dates can differ between a maker's API and a host. Full piece: /research/model-makers-vs-model-hosts/.

[Read the full explainer: Model Makers vs Model Hosts: Bedrock, Vertex and Azure](https://lowob.com/research/model-makers-vs-model-hosts/)

Model marketplaceA model marketplace is a catalog where you can find, compare and get access to AI models from many makers in one place, often with one account or one bill. Example: the Hugging Face Hub for open models, or Google's Model Garden for partner models. Not to be confused with a business software marketplace such as a cloud vendor's app store, or with an LLM gateway, which controls your calls rather than listing models. Full piece: /research/what-is-a-model-marketplace/.

[Read the full explainer: What Is a Model Marketplace?](https://lowob.com/research/what-is-a-model-marketplace/)

Model releaseA model release is the point at which an AI maker makes a model available, in preview, generally (GA) or to approved organizations, usually with a dated model ID. **lowob**'s timeline lists 119 major releases from ChatGPT (November 30, 2022) to December 2026, each linked to the maker's record. Example: GPT-6.3 Astra, added to OpenAI's SDK on December 11, 2026. Not to be confused with a snapshot update, which revises an existing model under a new dated ID. Full piece: /research/ai-model-release-timeline/ (new).

[Read the full explainer: Every major AI model release since 2022, dated and sourced](https://lowob.com/research/ai-model-release-timeline/)

Model safeguardsModel safeguards are the training methods, tests and access controls that a model maker uses to stop a model from producing or assisting with harmful output. Examples: Constitutional AI training, published capability thresholds such as Anthropic's AI Safety Levels, and gated access for riskier models. Not to be confused with guardrails, which you add around a model in your own application, or with a model card, which documents limits rather than enforcing them. Full piece: /research/what-are-model-safeguards/.

[Read the full explainer: What Are Model Safeguards?](https://lowob.com/research/what-are-model-safeguards/)

Model snapshotA model snapshot is a specific, fixed release of an AI model identified by its own version string. Pinning a snapshot means results should not change when the maker ships an update. Example: calling claude-sonnet-5-5 rather than a nickname. Not to be confused with an alias, which points to whichever snapshot the maker currently recommends, or with a model tier such as Sonnet, which is a size class. Check each maker's policy on whether IDs ever move. Full piece: /research/model-versions-and-snapshots/.

[Read the full explainer: Model Versions and Snapshots: How to Pin an AI Model](https://lowob.com/research/model-versions-and-snapshots/)

Also: [Every major AI model release since 2022, dated and sourced](https://lowob.com/research/ai-model-release-timeline/)

Model tierA model tier is a model's rank inside a family by capability, speed and price: usually flagship, mid and small. Example: on Dec 15, 2026, Claude Haiku 5.5 cost $0.10 per million input tokens and Claude Fable 5.2 cost $8. Not to be confused with a model version, which is a release number such as 5.5, or with a pricing plan tier such as a seat plan. Full piece: /research/model-families-and-tiers/.

[Read the full explainer: Model Families and Tiers: What Flagship, Mid and Small Mean](https://lowob.com/research/model-families-and-tiers/)

Also: [Claude vs GPT vs Gemini in the API, tier by tier](https://lowob.com/research/claude-vs-gpt-vs-gemini-api/)

Model-to-skill matchingModel-to-skill matching is choosing, for each repeatable AI task, the cheapest model tier that does it acceptably, and stepping up only when the task fails its checks. **lowob** maps its 60 skills to budget, mid, premium or private tiers. Example: expense categorizing starts on a budget model; research briefs start mid-tier. Not to be confused with model routing, which picks a model per request automatically. Full piece: /research/which-ai-model-for-which-skill/ (new).

[Read the full explainer: Which AI model to use for which skill](https://lowob.com/research/which-ai-model-for-which-skill/)

Model versionA model version is a numbered release within a model family, such as Claude Sonnet 5.5 or GPT-6.2 Sol. Newer versions usually change quality, length, behavior and sometimes price. Example: Gemini 3.8 Flash replaced Gemini 3.6 Flash as Google's most intelligent Flash model in its docs. Not to be confused with a tier, which is the size class, or with a snapshot, which is one fixed build of a version. Full piece: /research/model-versions-and-snapshots/.

[Read the full explainer: Model Versions and Snapshots: How to Pin an AI Model](https://lowob.com/research/model-versions-and-snapshots/)

Multimodal modelA multimodal model is an AI model that can take in, produce or do both with more than one type of data, such as text, images, audio and video. Each type is called a modality. Example: a model that reads a photographed error screen and a typed question together. Not to be confused with a multilingual model, which handles many languages, or with a pipeline that chains separate speech, text and image models. Full piece: /research/what-is-multimodal-ai/.

[Read the full explainer: What Is Multimodal AI?](https://lowob.com/research/what-is-multimodal-ai/)

### O

OAuthOAuth is an open standard that lets a user give one application limited access to their account on another service, without sharing their password. Example: a scheduling app asks to view your calendar events, you click Allow, and it receives a token that can only do that. Not to be confused with an API key, which identifies an app and rarely expires, or with OpenID Connect, which adds the user's identity. Full piece: /research/what-is-oauth/

[Read the full explainer: What Is OAuth?](https://lowob.com/research/what-is-oauth/)

Also: [How OAuth came to be, and why AI agents now depend on it](https://lowob.com/research/how-oauth-came-to-be/)

Open-weight modelAn open-weight model is an AI model whose trained parameters, called weights, are published so that anyone permitted by the license can download, run and modify it on their own hardware. Example: OpenAI's gpt-oss, released Aug 5, 2025 under Apache 2.0. Not to be confused with open source AI, which under the Open Source Initiative's definition also requires training code and detailed data information, or with a closed model, which stays on the maker's servers. Full piece: /research/what-is-an-open-weight-model/.

[Read the full explainer: Open-Weight vs Closed Models: What You Gain and What You Run](https://lowob.com/research/what-is-an-open-weight-model/)

Also: [Open-weight models: how we got here](https://lowob.com/research/open-weight-models-how-we-got-here/)

### P

PluginA plugin is an add-on, usually built by a third party, that plugs into a host product to give it new features or let it reach other services. Example: ChatGPT plugins, announced on March 23, 2023, let the assistant call outside services. Not to be confused with a connector, which is a packaged link to one system, or with an MCP extension, which is an optional protocol feature. Full piece: /research/plugins-vs-extensions-vs-apps/

[Read the full explainer: Plugins vs Extensions vs Apps: What Each Word Means in AI](https://lowob.com/research/plugins-vs-extensions-vs-apps/)

### R

Rate limitA rate limit is a cap on how many requests a caller may send to an API in a set period, enforced by the service and signaled with an HTTP 429 "Too Many Requests" status. Example: a CRM allows 100 calls a minute per key and answers 429 when an assistant goes faster. Not to be confused with a quota, which is a total allowance over a longer period such as a month, or with a token limit, which counts text size rather than calls. Full piece: /research/what-is-a-rate-limit/

[Read the full explainer: What Is a Rate Limit?](https://lowob.com/research/what-is-a-rate-limit/)

Realtime voice modelA realtime voice model is an AI model that listens to speech and replies with speech fast enough to hold a live conversation. Example: OpenAI's gpt-realtime-2.1 or Google's Gemini 3.8 Live. Some systems chain speech-to-text, a language model and text-to-speech instead. Not to be confused with a voice agent, which is the product that answers calls, or with voice cloning, which copies a person's voice. Delay is the key measure. Full piece: /research/what-are-voice-and-realtime-models/.

[Read the full explainer: What Are Voice and Realtime Models?](https://lowob.com/research/what-are-voice-and-realtime-models/)

Reasoning effortReasoning effort is a setting that tells a reasoning model how much thinking to do before it answers, trading answer quality against speed and cost. Anthropic's levels are max, xhigh, high, medium and low. Example: low effort for sorting emails, high for debugging a long formula. Not to be confused with temperature, which sets how random word choices are, or with a thinking budget, an older fixed token limit. Full piece: /research/reasoning-effort-and-extended-thinking/.

[Read the full explainer: Reasoning Effort and Extended Thinking: The Dial Behind Slower, Better Answers](https://lowob.com/research/reasoning-effort-and-extended-thinking/)

Research modelA research model is the AI model you use to find, read and reason over sources and report what they say with citations. For the current ranking, see Artificial Analysis. Example: pulling every revenue figure from a report with page numbers. Not to be confused with a search engine, which finds pages but doesn't reason over them. Full piece: /research/best-ai-model-for-research-and-analysis/ (new).

[Read the full explainer: The best AI model for research and analysis](https://lowob.com/research/best-ai-model-for-research-and-analysis/)

RESTREST (Representational State Transfer) is an architectural style for networked software, defined by Roy Fielding in his 2000 doctoral dissertation, in which a server exposes resources at addresses and clients act on them through a small, uniform set of operations. Example: GET /customers/123 returns customer 123. Not to be confused with any API that uses HTTP; many such APIs follow only part of the style. Full piece: /research/rest-vs-graphql-vs-grpc/

[Read the full explainer: REST vs GraphQL vs gRPC: How the Three API Styles Differ](https://lowob.com/research/rest-vs-graphql-vs-grpc/)

Also: [How REST and webhooks became the way apps talk to each other](https://lowob.com/research/how-webhooks-and-rest-took-over/)

Retrieval-augmented generation (RAG)Retrieval-augmented generation (RAG) is a method in which a system first retrieves relevant content from a chosen source and then gives it to a language model, so the answer is written from that content instead of from memory alone. Example: an assistant finds the leave policy in the HR handbook and answers from it, with a link. Not to be confused with fine-tuning, which changes the model, or plain search, which returns documents without writing an answer. Full piece: /research/what-is-retrieval-augmented-generation/

[Read the full explainer: What Is Retrieval-Augmented Generation (RAG)?](https://lowob.com/research/what-is-retrieval-augmented-generation/)

Reverse ETLReverse ETL is the process of copying modeled data from a data warehouse back into the operational tools a team uses, such as the CRM, the marketing platform or the support desk. Example: a churn score computed in the warehouse appears as a field on each CRM account. Not to be confused with ETL, which loads data into the warehouse, or with a customer data platform, which stores and unifies customer data itself. Full piece: /research/what-is-reverse-etl/

[Read the full explainer: ETL vs Reverse ETL: What Each Does](https://lowob.com/research/what-is-reverse-etl/)

### S

SandboxA sandbox is an isolated environment in which software can run or be tested with strictly limited access to the rest of a system, so that mistakes or attacks do not spread. Example: an AI assistant runs code it wrote inside a temporary container that holds only your uploaded file. Not to be confused with an API sandbox, a fake copy of a service for testing, or a regulatory sandbox, a supervised program for testing financial products. Full piece: /research/what-is-a-sandbox/

[Read the full explainer: What Is a Sandbox (in AI and Software)?](https://lowob.com/research/what-is-a-sandbox/)

SDKAn SDK (software development kit) is a bundle of code, tools and documentation that lets developers build software for a particular platform or service. Example: you install a mail service's SDK and call one function, send(), instead of writing the web request yourself. Not to be confused with an API, which is the service's set of rules, or with a framework, which calls your code rather than being called by it. Full piece: /research/what-is-an-sdk/

[Read the full explainer: What Is an SDK?](https://lowob.com/research/what-is-an-sdk/)

Self-hosted AISelf-hosted AI means running an AI model on hardware you control, so prompts and data never go to the model maker. It requires an open-weight model, such as Qwen, DeepSeek, GLM or gpt-oss, and the skills to run and update it. Example: a clinic running a small open model on its own server for intake forms. Not to be confused with using a closed model through your own cloud account, which runs on the provider's hardware under its terms. Full piece: /research/best-ai-models-for-privacy-and-self-hosting/ (new).

[Read the full explainer: The best AI models for privacy and self-hosting](https://lowob.com/research/best-ai-models-for-privacy-and-self-hosting/)

Semantic searchSemantic search is a way of searching that finds results by meaning instead of by exact matching words, usually by comparing embeddings of the query and the content. Example: a search for 'money back' returns the page titled 'Refund policy'. Not to be confused with keyword search, which needs matching words, or with the semantic web, which is about linked structured data. Most business tools combine both methods as hybrid search. Full piece: /research/what-is-semantic-search/

[Read the full explainer: What Is Semantic Search?](https://lowob.com/research/what-is-semantic-search/)

StreamingStreaming is sending a response in small pieces as it is produced, instead of waiting until the whole response is ready. Example: an AI assistant's long summary starts appearing after about a second and grows as it is written. Not to be confused with video or music streaming, which plays media as it downloads, or with a data stream such as an event pipeline between company systems. MCP's Streamable HTTP transport can reply with a stream. Full piece: /research/what-is-streaming/

[Read the full explainer: What Is Streaming (in AI and APIs)?](https://lowob.com/research/what-is-streaming/)

Structured outputStructured output is a model feature that makes an AI response follow a fixed format, usually a JSON schema the developer supplies, so software can read it without guessing. Example: an AI reads a sales email and returns exactly three fields: company, deal size and next step. Not to be confused with JSON mode, which guarantees valid JSON but not a particular shape, or with correct output; the format is fixed but the values can still be wrong. Full piece: /research/what-is-structured-output/

[Read the full explainer: What Is Structured Output in AI?](https://lowob.com/research/what-is-structured-output/)

### T

TemperatureTemperature is a setting that controls how random a language model's choices of the next token are: low values make output more predictable and high values make it more varied. Example: a low setting for pulling dates from contracts, a higher one for brainstorming names. Not to be confused with reasoning effort, which controls how much a model thinks, or with accuracy: temperature changes variety, not truth. Makers may restrict it on some models. Full piece: /research/what-is-temperature-in-ai/.

[Read the full explainer: What Is Temperature in AI?](https://lowob.com/research/what-is-temperature-in-ai/)

Time to first token (TTFT)Time to first token is the time between sending a prompt to an AI model and receiving the first token of its answer. Example: a chat assistant that shows its first word after half a second. Not to be confused with total latency, which is the wait for the whole answer, or with tokens per second, which is how fast text arrives once it starts. Anthropic's documentation uses the same definition. Full piece: /research/latency-and-time-to-first-token/.

[Read the full explainer: Latency and Time to First Token: Why AI Feels Slow](https://lowob.com/research/latency-and-time-to-first-token/)

TransformerThe transformer is a neural network design, introduced by Google researchers in June 2017, that processes a whole sequence at once and uses attention to weigh how much each word should influence every other word. Because it trains in parallel, it scaled to the large language models in use today. Example: attention is how a model works out what "it" refers to in a sentence. Not to be confused with an LLM, which is a model built with the transformer design. Full history: /research/how-the-transformer-changed-everything/ (new).

[Read the full explainer: How the transformer changed everything, from 2017 to now](https://lowob.com/research/how-the-transformer-changed-everything/)

### V

Video modelA video model is an AI model that generates or edits video clips from text, images or other video. Example: Google lists Gemini Omni Flash as a video model, and Veo is sold inside Google Flow. Many build on diffusion in a compressed latent space, as OpenAI described in a Feb 15, 2024 technical report. Not to be confused with a video editor, which cuts existing footage, or with an avatar tool, which animates a presenter from a script. Full piece: /research/what-are-video-models/.

[Read the full explainer: What Are Video Models?](https://lowob.com/research/what-are-video-models/)

### W

WebhookA webhook is an HTTP request that one system sends automatically to a URL you provide when a specific event happens, so you learn about the event without asking. Example: when Shopify tells your email tool that someone just bought something, that is a webhook. Not to be confused with an API call, where you ask for the data yourself, or with polling, where your system asks on a timer. Full piece: /research/what-is-a-webhook/

[Read the full explainer: What Is a Webhook?](https://lowob.com/research/what-is-a-webhook/)

Also: [How REST and webhooks became the way apps talk to each other](https://lowob.com/research/how-webhooks-and-rest-took-over/)

Writing modelA writing model is the AI model you use to draft or edit text; the best one for you is the one whose drafts need the fewest edits to match your voice and facts. On Arena's Creative Writing ranking (December 17, 2026), Gemini 4 Carbon leads, ahead of GPT-6.3 Astra and Claude Fable 5.2. Example: drafting a newsletter from notes. Not to be confused with a writing app, which wraps a model in templates. Full piece: /research/best-ai-model-for-writing/ (new).

[Read the full explainer: The best AI model for writing, and how to check it on your own copy](https://lowob.com/research/best-ai-model-for-writing/)

### Z

Zero data retention (ZDR)Zero data retention (ZDR) is an arrangement in which an AI provider processes a request and stores nothing from it at rest afterward, including prompts and responses. Example: a support bot sends customer messages to a model under ZDR, and the provider keeps no copy. Not to be confused with a no-training promise, which is weaker, or with data never leaving your network. Stateful features such as stored files are often excluded. Full piece: /research/what-is-zero-data-retention/

[Read the full explainer: What Is Zero Data Retention (ZDR)?](https://lowob.com/research/what-is-zero-data-retention/)

## How the ideas came about

Histories with dated milestones, each with its source.

- [A history of the context window: how models went from pages to libraries](https://lowob.com/research/history-of-the-context-window/): How context windows grew from short early limits to 1 million tokens and a 10 million peak, with dated maker records, and why bigger isn't always better.
- [A short history of APIs, from code libraries to the web to AI agents](https://lowob.com/research/history-of-apis/): How APIs went from shared code libraries to web services, REST, OpenAPI and MCP. A dated, sourced timeline, checked December 20, 2026.
- [Every major AI model release since 2022, dated and sourced](https://lowob.com/research/ai-model-release-timeline/): 119 dated releases from ChatGPT (Nov 2022) to GPT-6.3 Astra, Claude Fable 5.2 and Gemini 4 Neon, each linked to the maker's record. Updated Dec 20, 2026.
- [From chatbots to agents: a dated timeline](https://lowob.com/research/from-chatbots-to-agents-timeline/): How AI went from scripted chatbots to agents that use tools: ELIZA, ChatGPT, function calling, computer use, MCP and A2A, each sourced. Checked Dec 2026.
- [How MCP Sign-In Works](https://lowob.com/research/how-mcp-sign-in-works/): MCP sign-in uses an OAuth 2.1-based flow for remote servers. Step by step, the RFCs it relies on, dated changes since 2025, and what is still draft.
- [How OAuth came to be, and why AI agents now depend on it](https://lowob.com/research/how-oauth-came-to-be/): OAuth started as a 2007 community spec so apps could act for you without your password. Its RFCs, OAuth 2.1, and why MCP depends on it. Checked Dec 2026.
- [How REST and webhooks became the way apps talk to each other](https://lowob.com/research/how-webhooks-and-rest-took-over/): REST came from a 2000 dissertation; webhooks from a 2007 blog post. How both became the default way apps talk, with primary sources. Checked Dec 2026.
- [How the Model Context Protocol came about, and how it spread](https://lowob.com/research/how-mcp-came-about/): Who created MCP, why, and how it spread: every spec revision from 2024-11-05 to 2026-07-28 and the Linux Foundation move. Sourced.
- [How the transformer changed everything, from 2017 to now](https://lowob.com/research/how-the-transformer-changed-everything/): From "Attention Is All You Need" (June 2017) to GPT, BERT, scaling laws, ChatGPT, reasoning models and 2026 hybrid designs. Dated, with sources.
- [Open-weight models: how we got here](https://lowob.com/research/open-weight-models-how-we-got-here/): From GPT-2's staged release to Llama, Mistral, DeepSeek, Qwen, gpt-oss and 2026's trillion-parameter models. Licenses and dates from the makers' own repos.

## Every term and concept page

62 pages.

- [A history of the context window: how models went from pages to libraries](https://lowob.com/research/history-of-the-context-window/): How context windows grew from short early limits to 1 million tokens and a 10 million peak, with dated maker records, and why bigger isn't always better.
- [A short history of APIs, from code libraries to the web to AI agents](https://lowob.com/research/history-of-apis/): How APIs went from shared code libraries to web services, REST, OpenAPI and MCP. A dated, sourced timeline, checked December 20, 2026.
- [Connectors vs Integrations vs Connections: What Each Word Means](https://lowob.com/research/connectors-vs-integrations-vs-connections/): Integration, connector and connection are used loosely. A clear definition of each, how Anthropic, OpenAI, Microsoft and automation tools use the words.
- [Data Warehouse vs Data Lake vs Lakehouse](https://lowob.com/research/data-warehouse-vs-data-lake-vs-lakehouse/): A warehouse stores modeled data, a lake stores raw files of any kind, and a lakehouse combines both. Dated history and when each fits.
- [ETL vs Reverse ETL: What Each Does](https://lowob.com/research/what-is-reverse-etl/): ETL loads data into a warehouse; reverse ETL sends modeled data back to the tools teams use. Plain definitions, dated history and when each fits.
- [From chatbots to agents: a dated timeline](https://lowob.com/research/from-chatbots-to-agents-timeline/): How AI went from scripted chatbots to agents that use tools: ELIZA, ChatGPT, function calling, computer use, MCP and A2A, each sourced. Checked Dec 2026.
- [How MCP Sign-In Works](https://lowob.com/research/how-mcp-sign-in-works/): MCP sign-in uses an OAuth 2.1-based flow for remote servers. Step by step, the RFCs it relies on, dated changes since 2025, and what is still draft.
- [How OAuth came to be, and why AI agents now depend on it](https://lowob.com/research/how-oauth-came-to-be/): OAuth started as a 2007 community spec so apps could act for you without your password. Its RFCs, OAuth 2.1, and why MCP depends on it. Checked Dec 2026.
- [How REST and webhooks became the way apps talk to each other](https://lowob.com/research/how-webhooks-and-rest-took-over/): REST came from a 2000 dissertation; webhooks from a 2007 blog post. How both became the default way apps talk, with primary sources. Checked Dec 2026.
- [How the Model Context Protocol came about, and how it spread](https://lowob.com/research/how-mcp-came-about/): Who created MCP, why, and how it spread: every spec revision from 2024-11-05 to 2026-07-28 and the Linux Foundation move. Sourced.
- [How the transformer changed everything, from 2017 to now](https://lowob.com/research/how-the-transformer-changed-everything/): From "Attention Is All You Need" (June 2017) to GPT, BERT, scaling laws, ChatGPT, reasoning models and 2026 hybrid designs. Dated, with sources.
- [Latency and Time to First Token: Why AI Feels Slow](https://lowob.com/research/latency-and-time-to-first-token/): Time to first token is the wait before an AI answer starts; latency is the full wait. Learn what drives each and how to cut them, with maker sources.
- [MCP Servers, Clients and Hosts: Who Does What](https://lowob.com/research/mcp-servers-clients-and-hosts/): In MCP, the host is the AI app, the client is the connector inside it, and the server provides tools and data. Dated history and the spec definitions.
- [MCP Tools, Resources and Prompts: What a Server Offers](https://lowob.com/research/mcp-tools-resources-and-prompts/): An MCP server offers tools the model can call, resources the app can read, and prompts the user can pick. Spec definitions and a dated history.
- [Model Families and Tiers: What Flagship, Mid and Small Mean](https://lowob.com/research/model-families-and-tiers/): A model tier ranks AI models in a family by capability, speed and price. Flagship, mid and small tiers at three makers, with Dec 2026 prices.
- [Model Makers vs Model Hosts: Bedrock, Vertex and Azure](https://lowob.com/research/model-makers-vs-model-hosts/): A model maker trains a model; a model host serves it. See how Amazon Bedrock, Google Vertex AI and Microsoft Foundry differ from the makers' own APIs.
- [Model Versions and Snapshots: How to Pin an AI Model](https://lowob.com/research/model-versions-and-snapshots/): A model snapshot is a fixed release with its own ID; an alias points to the latest. How to pin versions and avoid silent changes, with Dec 2026 IDs.
- [Open-Weight vs Closed Models: What You Gain and What You Run](https://lowob.com/research/what-is-an-open-weight-model/): Open-weight models publish their weights; closed models are API-only. Compare control, cost, data and risk, with dated sources and current examples.
- [Plugins vs Extensions vs Apps: What Each Word Means in AI](https://lowob.com/research/plugins-vs-extensions-vs-apps/): Plugin, extension and app mean different things in ChatGPT, Claude, MCP and browsers. Plain definitions, dated history from 2023, and what to check.
- [Reasoning Effort and Extended Thinking: The Dial Behind Slower, Better Answers](https://lowob.com/research/reasoning-effort-and-extended-thinking/): Reasoning effort tells a reasoning model how much to think before answering. Extended and adaptive thinking and the effort levels, per Dec 2026 docs.
- [REST vs GraphQL vs gRPC: How the Three API Styles Differ](https://lowob.com/research/rest-vs-graphql-vs-grpc/): REST, GraphQL and gRPC are three ways to design an API. Definitions, dated history, a decision tree, and where MCP and A2A fit.
- [What Are Coding Models?](https://lowob.com/research/what-are-coding-models/): A coding model is a language model trained to write, read and debug code. History from Codex (2021) and SWE-bench (2023), plus current models and tools.
- [What Are Embeddings?](https://lowob.com/research/what-are-embeddings/): An embedding is a list of numbers that represents the meaning of text so that similar items sit close together. Dated history from word2vec to today.
- [What Are Image Models?](https://lowob.com/research/what-are-image-models/): An image model generates or edits pictures from text, usually with diffusion. History from GANs (2014) to latent diffusion (2021), plus current names.
- [What Are Model Safeguards?](https://lowob.com/research/what-are-model-safeguards/): Model safeguards are the training, testing and access controls a maker uses to limit harm. History from Constitutional AI (2022) to the EU AI Act.
- [What Are Video Models?](https://lowob.com/research/what-are-video-models/): A video model generates or edits clips from text, images or video. How patches and latent space work, with OpenAI's 2024 report and current tools.
- [What Are Voice and Realtime Models?](https://lowob.com/research/what-are-voice-and-realtime-models/): A realtime voice model listens and speaks fast enough for live conversation. Speech-to-speech vs pipelines, with current OpenAI and Google model names.
- [What Is a CLI?](https://lowob.com/research/what-is-a-cli/): A CLI lets you control software by typing commands. Short history from the 1960s, a plain example, and why AI agents and MCP servers use the command line.
- [What Is a Frontier Model? Three Definitions Compared](https://lowob.com/research/what-is-a-frontier-model/): A frontier model is among the most capable AI models at a given time. Compare the research, EU AI Act and market definitions, with dated sources.
- [What Is a Knowledge Base for AI?](https://lowob.com/research/what-is-a-knowledge-base-for-ai/): A knowledge base for AI is a curated set of company content an assistant can search and cite. What it is, what it needs, and how it differs from RAG.
- [What Is a Knowledge Cutoff? Dates for Current Models](https://lowob.com/research/what-is-a-knowledge-cutoff/): A knowledge cutoff is the date after which a model has no reliable knowledge. Dec 2026 cutoffs for Claude and GPT-6 models and how makers define it.
- [What Is a Mixture of Experts?](https://lowob.com/research/what-is-a-mixture-of-experts/): A mixture of experts model activates only a few specialist sub-networks per token. Learn total vs active parameters, history from 2017 and gpt-oss figures.
- [What Is a Model Marketplace?](https://lowob.com/research/what-is-a-model-marketplace/): A model marketplace is a catalog to find and access AI models from many makers. Compare hubs, cloud catalogs and routers, with Dec 2026 facts.
- [What Is a Rate Limit?](https://lowob.com/research/what-is-a-rate-limit/): A rate limit caps how often you can call an API. What a 429 error means, how to retry, the IETF header draft, and why AI agents hit limits.
- [What Is a Sandbox (in AI and Software)?](https://lowob.com/research/what-is-a-sandbox/): A sandbox is an isolated place to run code or test safely. What it means for AI agents, how it differs from an API test sandbox, and its history.
- [What Is a Webhook?](https://lowob.com/research/what-is-a-webhook/): A webhook is a message a service sends to your URL when something happens. Dated history from 2007, a plain example and how AI agents use them.
- [What Is AI Hallucination?](https://lowob.com/research/what-is-ai-hallucination/): An AI hallucination is a fluent but false statement from a language model. Dated history from 2022, why it happens, and what reduces it.
- [What Is AI Inference?](https://lowob.com/research/what-is-ai-inference/): AI inference is running a trained model to get an output. How it differs from training, the prefill and decode steps, and why it drives per-token bills.
- [What Is an Agent Card?](https://lowob.com/research/what-is-an-agent-card/): An Agent Card is a JSON file in which an A2A agent describes itself: identity, endpoint, skills and sign-in. Definition, dated history and where it lives.
- [What Is an AI Benchmark, and Why Do Scores Mislead?](https://lowob.com/research/what-is-an-ai-benchmark/): An AI benchmark is a fixed test used to compare models. Learn the history from MMLU to SWE-bench, and six reasons a score may not predict your results.
- [What Is an API Gateway?](https://lowob.com/research/what-is-an-api-gateway/): An API gateway is a single front door for API requests that handles sign-in, limits and routing. Dated history from 2014 to MCP and LLM gateways.
- [What Is an API Key?](https://lowob.com/research/what-is-an-api-key/): An API key is a secret string that tells a service which app is calling. How it differs from OAuth, how to store it, and how MCP handles credentials.
- [What Is an API?](https://lowob.com/research/what-is-an-api/): An API is a set of rules that lets one program ask another for data or actions. Dated history, a plain example, and how AI tools use APIs.
- [What Is an Endpoint?](https://lowob.com/research/what-is-an-endpoint/): An endpoint is the URL where an API accepts requests. Plain examples, a dated history from URIs to OpenAPI, and the single endpoint MCP uses.
- [What Is an MCP Registry?](https://lowob.com/research/what-is-an-mcp-registry/): An MCP registry is a catalog of MCP servers. How the official registry works, what it holds and does not, and its dated history since 2025.
- [What Is an SDK?](https://lowob.com/research/what-is-an-sdk/): An SDK is a bundle of code and tools that makes it easier to build with a service. How it differs from an API, with dated examples from AI.
- [What Is Batch Processing for AI?](https://lowob.com/research/what-is-batch-processing-for-ai/): AI batch processing sends many requests to a model API to finish later at about half price. Anthropic and OpenAI limits and a worked cost example.
- [What Is Browser Automation?](https://lowob.com/research/what-is-browser-automation/): Browser automation is software that drives a web browser to click, type and read pages. Dated history from Selenium (2004) to AI browser agents.
- [What Is Data Residency for AI Tools?](https://lowob.com/research/what-is-data-residency-for-ai/): Data residency for AI is control over where prompts and files are stored and where the model runs. Storage vs inference, with Anthropic's settings.
- [What Is Distillation in AI?](https://lowob.com/research/what-is-distillation/): Distillation trains a small student model to copy a larger teacher. History from Hinton's 2015 paper and how it differs from fine-tuning.
- [What Is Grounding in AI?](https://lowob.com/research/what-is-grounding-in-ai/): Grounding ties a model's answer to a trusted source, such as retrieved documents or live search. History from the 2020 RAG paper and how makers sell it.
- [What Is iPaaS?](https://lowob.com/research/what-is-ipaas/): iPaaS is a cloud service that connects your apps with automated workflows. What it includes, how it differs from ETL and RPA, and how it works with MCP.
- [What Is JSON and JSON Schema?](https://lowob.com/research/what-is-json-and-json-schema/): JSON is the text format APIs use to exchange data; JSON Schema describes what a document must contain. Dated history and how MCP and AI tools use both.
- [What Is Multimodal AI?](https://lowob.com/research/what-is-multimodal-ai/): Multimodal AI handles more than one type of data, such as text, images, audio and video. Plain definition, dated history and Dec 2026 examples.
- [What Is OAuth?](https://lowob.com/research/what-is-oauth/): OAuth lets you give an app limited access to your account without sharing your password. Dated history from RFC 6749 to the OAuth 2.1 draft.
- [What Is Retrieval-Augmented Generation (RAG)?](https://lowob.com/research/what-is-retrieval-augmented-generation/): RAG retrieves relevant content and gives it to a model before it answers. Dated history from the 2020 Lewis et al. paper, and what RAG does not fix.
- [What Is Semantic Search?](https://lowob.com/research/what-is-semantic-search/): Semantic search finds results by meaning, not exact words, usually with embeddings. Plain definition, history and how it differs from keyword search.
- [What Is Streaming (in AI and APIs)?](https://lowob.com/research/what-is-streaming/): Streaming sends a response in pieces as it is produced. How AI answers stream word by word, what Server-Sent Events are, and how MCP and A2A stream.
- [What Is Structured Output in AI?](https://lowob.com/research/what-is-structured-output/): Structured output makes an AI answer follow a JSON schema so software can read it. Dated history from function calling in 2023 to MCP structured results.
- [What Is Temperature in AI?](https://lowob.com/research/what-is-temperature-in-ai/): Temperature is a setting that controls how random a language model's word choices are. Learn what low and high values do and what it does not fix.
- [What Is Zero Data Retention (ZDR)?](https://lowob.com/research/what-is-zero-data-retention/): Zero data retention means an AI provider processes your request and keeps nothing at rest afterward. Definition, limits and dated vendor terms.
- [Which Embedding Model Do You Need?](https://lowob.com/research/what-are-embedding-models/): How to choose an embedding model: test candidates on your own documents, read MTEB as a shortlist, and plan for the cost of switching later.

## Model guides and comparisons

38 pages, from single models to side-by-side comparisons.

- [Amazon Nova 2 Lite](https://lowob.com/research/amazon-nova-2-lite/): Amazon Nova 2 Lite is AWS's 1M-context reasoning model on Bedrock, at about $0.30 in and $2.50 out per 1M tokens (AWS price list via third party). History.
- [Claude Fable 5.2](https://lowob.com/research/claude-fable-5-2/): Claude Fable 5.2 is Anthropic's top general-access model: $8 in, $40 out per 1M tokens, 1M context. Dated history, evidence and when to pick it.
- [Claude Haiku 5.5](https://lowob.com/research/claude-haiku-5-5/): Claude Haiku 5.5, released Oct 7, 2026: from $0.10 in, $0.50 out per 1M tokens, higher on prompts over 100K tokens. 1M context. Evidence and fit.
- [Claude Opus 5.5](https://lowob.com/research/claude-opus-5-5/): Claude Opus 5.5, released Sept 22, 2026: $4 in, $20 out per 1M tokens, 1M context, Anthropic's recommended default. Dated facts and evidence.
- [Claude Sonnet 5.5](https://lowob.com/research/claude-sonnet-5-5/): Claude Sonnet 5.5, released Sept 28, 2026: $2 in, $10 out per 1M tokens, 1M context, 30%+ faster output than Sonnet 5. Evidence and when to use it.
- [Claude vs GPT vs Gemini in the API, tier by tier](https://lowob.com/research/claude-vs-gpt-vs-gemini-api/): Anthropic, OpenAI and Google API models compared tier by tier: prices, context, batch and cache discounts, clouds, agent features and ranks. Dec 2026.
- [Cohere Command A Plus and Command A](https://lowob.com/research/cohere-command-a/): Cohere's Command A Plus (05-2026, 128K context, 64K output) and Command A (256K context) are its enterprise models. Specs, hosts and unconfirmed prices.
- [DeepSeek V4 Pro and DeepSeek Flash](https://lowob.com/research/deepseek-v4/): DeepSeek V4 Pro ($1.32 in, $3.96 out at peak; half off-peak) and DeepSeek Flash (V4.1) offer 1M context and 384K output. Open weights and history.
- [Every major AI model release since 2022, dated and sourced](https://lowob.com/research/ai-model-release-timeline/): 119 dated releases from ChatGPT (Nov 2022) to GPT-6.3 Astra, Claude Fable 5.2 and Gemini 4 Neon, each linked to the maker's record. Updated Dec 20, 2026.
- [Every major AI model's strengths and weaknesses, going into 2027](https://lowob.com/research/ai-models-strengths-and-weaknesses-2027/): One row per model: best at, weakest at, price band, context, open weights and hosts, with leaderboard evidence dated December 2026. Vendor-neutral.
- [Gemini 3.5 Flash-Lite and 3.1 Flash-Lite](https://lowob.com/research/gemini-flash-lite/): Gemini 3.5 Flash-Lite ($0.30 in, $2.50 out) and 3.1 Flash-Lite ($0.25 / $1.50) are Google's cheapest Gemini models. 3.1 may shut down from May 7, 2027.
- [Gemini 3.8 Flash and 3.6 Flash](https://lowob.com/research/gemini-3-8-flash-and-3-6-flash/): Gemini 3.8 Flash (Sept 2, 2026) and 3.6 Flash (July 21) cost $0.75 in, $3.75 out per 1M tokens until Dec 31, 2026, then double.
- [Gemini 4 Carbon](https://lowob.com/research/gemini-4-carbon/): Gemini 4 Carbon is Google's top Gemini 4 model (GA Nov 10, 2026): $4 in, $20 out per 1M tokens, 1M context. Gemini 4 Argon now routes to it.
- [Gemini 4 Hydrogen](https://lowob.com/research/gemini-4-hydrogen/): Gemini 4 Hydrogen (Nov 12, 2026) is Google's fast everyday Gemini 4 model: $1.50 in, $7.50 out per 1M tokens, free tier, 1M context.
- [Gemini 4 Neon](https://lowob.com/research/gemini-4-neon/): Gemini 4 Neon (Nov 18, 2026) is Google's fast frontier model: $3 in, $15 out per 1M tokens, $0.15 cached, 1M context. Dated facts and evidence.
- [GLM-5.4, GLM-5.3 and GLM-5.3-Flash](https://lowob.com/research/glm-5/): Z.ai's GLM-5 series: GLM-5.4 and 5.3 at $1.40 in, $4.40 out per 1M tokens; 5.3-Flash at $0.15 / $0.50. Open weights for 5.3 (744B-A40B).
- [GPT Image 2.6 (Sunburst and Flare)](https://lowob.com/research/gpt-image-2-6/): OpenAI's gpt-image-2.6-sunburst (detail) and -flare (fast) image models: $8 per 1M image input tokens, $30 output. What they do and cost.
- [GPT-6 Luna](https://lowob.com/research/gpt-6-luna/): GPT-6 Luna is OpenAI's cheapest current model (Sept 22, 2026): $0.10 in, $0.50 out per 1M tokens, 1.05M context. Dated facts and fit.
- [GPT-6 Rosalind and GPT-6.2 Astra for Law](https://lowob.com/research/gpt-6-rosalind-and-astra-for-law/): OpenAI's specialist GPT-6 models: Rosalind for life sciences ($10 in, $50 out) and Astra for Law ($8 / $40). Names, access and price dates.
- [GPT-6.1 Terra](https://lowob.com/research/gpt-6-1-terra/): GPT-6.1 Terra is OpenAI's fast model for visual reasoning and computer use: $1 in, $5 out per 1M tokens, 1.05M context. Dated facts and fit.
- [GPT-6.2 Sol](https://lowob.com/research/gpt-6-2-sol/): GPT-6.2 Sol is OpenAI's everyday model (Nov 17, 2026): $2 in, $10 out per 1M tokens, 1.05M context. History, evidence, when to use it.
- [GPT-6.3 Astra](https://lowob.com/research/gpt-6-3-astra/): GPT-6.3 Astra is OpenAI's flagship model (Dec 2026): $8 in, $40 out per 1M tokens, 1.05M context, native audio and video input. Dated facts.
- [Grok 4.7](https://lowob.com/research/grok-4-7/): Grok 4.7 (Sept 21, 2026) is the flagship Grok model: $2 in, $6 out per 1M tokens, 500K context. Made by SpaceX Super Intelligence (formerly xAI).
- [Kimi K3 and Kimi K3.1 Pro](https://lowob.com/research/kimi-k3/): Moonshot AI's Kimi K3 is a 2.8T-parameter open-weight model with 1M context. K3.1 Pro followed in late 2026. Specs, license, unconfirmed prices.
- [Meta Muse models: Wonder and Spark](https://lowob.com/research/meta-muse/): Meta's Muse models: Muse Wonder ($4 in, $20 out per 1M tokens) and Muse Spark 1.3 ($1.25 / $4.25; $0.10 / $0.20 in Contributor mode). History and terms.
- [Microsoft MAI-Thinking-1](https://lowob.com/research/microsoft-mai-thinking-1/): MAI-Thinking-1 is Microsoft AI's own reasoning model (Aug 12, 2026): about 1T parameters, 35B active, 256K context, public preview on Microsoft Foundry.
- [Mistral Large 4 and Mistral Small 4](https://lowob.com/research/mistral-large-4-and-small-4/): Mistral Large 4 (v26.10, 1M context, $0.70 in, $2.10 out) and Small 4 (Apache 2.0, $0.15 / $0.60) are open-weight models. History and fit.
- [Open-weight models: how we got here](https://lowob.com/research/open-weight-models-how-we-got-here/): From GPT-2's staged release to Llama, Mistral, DeepSeek, Qwen, gpt-oss and 2026's trillion-parameter models. Licenses and dates from the makers' own repos.
- [Qwen4-Max](https://lowob.com/research/qwen4-max/): Qwen4-Max (Nov 16, 2026) is Alibaba's 2.4T-parameter flagship: $1.50 in, $4.50 out per 1M tokens, 1M context. Qwen3.8-Max, 3.7-Max and Plus compared.
- [The best AI model for agents and tool use](https://lowob.com/research/best-ai-model-for-agents-and-tool-use/): Which AI models run agents best as of December 2026: Arena's Agent Arena Index, list prices, maker agent features (MCP, computer use) and **lowob** tests.
- [The best AI model for coding, with the evidence for each pick](https://lowob.com/research/best-ai-model-for-coding/): Which AI model codes best in December 2026, by Arena WebDev ranks and maker claims, with list prices and what **lowob** hasn't tested.
- [The best AI model for research and analysis](https://lowob.com/research/best-ai-model-for-research-and-analysis/): Which AI models reason, read long documents and analyze data best as of December 2026, with Arena positions, list prices and **lowob**'s test plan.
- [The best AI model for writing, and how to check it on your own copy](https://lowob.com/research/best-ai-model-for-writing/): Which AI model writes best as of December 2026, by Arena creative-writing votes and maker claims, with **lowob**'s writing skills and a 3-draft test.
- [The best AI models for privacy and self-hosting](https://lowob.com/research/best-ai-models-for-privacy-and-self-hosting/): Open-weight models you can run yourself and closed models you can run in your own cloud account, with licenses and sizes, as of December 2026.
- [The cheapest AI model per task, worked out at list prices](https://lowob.com/research/cheapest-ai-model-per-task/): What one AI task costs at December 2026 list prices across 25 model rows, plus batch, cache and off-peak discounts, and why the cheapest token loses.
- [The open-weight model leaders, compared](https://lowob.com/research/open-weight-leaders-compared/): Kimi K3, Qwen, DeepSeek V4, GLM-5.3, Mistral and gpt-oss compared: size, license, context, scores and API price, from makers' own repos. Dec 2026.
- [Which AI model to use for which skill](https://lowob.com/research/which-ai-model-for-which-skill/): For each of **lowob**'s 60 free AI skills, which model tier to start on and when to step up, with the evidence for each pick and what **lowob** has not tested yet.
- [Which AI providers give the most notice before retiring a model?](https://lowob.com/research/which-ai-providers-give-the-most-notice-before-retiring-a-model/): **lowob** compared announce and shutdown dates for 19 AI model retirements to see which provider gives the most notice. Medians, minimums and policies, Dec 2026.

## Common questions

### What is an AI term glossary?

A short list of AI words with plain-English definitions. This one gives each term a one or two sentence definition, an example, a "not to be confused with" line and a link to a longer page.

### How current are the definitions?

They were checked on December 20, 2026. Facts that change, such as model versions and prices, are dated on the page that covers them.

### Where are the model guides?

At the end of this page. They cover each current model and compare models for coding, writing, research, agents and cost.

### Can I quote a definition?

Yes. Quote it with credit to **lowob** RESEARCH and a link to the page.

## Sources

Each entry links to the page that carries its sources. Definitions checked December 20, 2026.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a definition, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). AI terms: plain-English definitions for AI, APIs and models. **lowob**. Published December 20, 2026, updated December 20, 2026. [https://lowob.com/research/ai-terms/](https://lowob.com/research/ai-terms/)

Changelog
December 20, 2026: First published.

## Related research

- [lowob AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/)

- [The AI Dictionary: Plain-English Definitions for 60 Terms (2027)](https://lowob.com/research/dictionary/)

- [What Is an AI Agent, and Where Does It Fit in the Brain?](https://lowob.com/research/what-is-an-ai-agent/)
