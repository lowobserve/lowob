# lowob Top Picks for 2027: Data, Memory and Context Tools for AI Agents

Source: https://lowob.com/research/lowob-top-picks-2027-data-and-memory/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-01
Updated: 2026-12-23
Function: Strategy

> Summary: The 2027 picks for the data under an AI agent: database, semantic layer, vector search, agent memory, parsing and enterprise search, priced December 13, 2026.

**If you're sorting out data, memory and context for AI agents in 2027, own your definitions and rent the infrastructure. Write one meaning for customer, deal and pipeline that every tool reads, using the dbt Semantic Layer if your models live in dbt or Cube if you build apps, and Atlan if you need governance at scale. Put your data and vectors in Supabase with pgvector before you reach for a specialist database. When agents have to track facts that change, add Zep, and for general user memory, Mem0 is the quickest to get going. Firecrawl or Docling will get web pages and documents in cleanly, and Glean is the one when you need search across every app.**

**IN SHORT:** Whether your agents give the same answer twice comes down to the data layer. Most teams need a database, a place where definitions live and a way to get documents in, and then later on, memory that survives between sessions. Prices below were checked on December 13, 2026. Five of the eleven picks publish a paid price, two are free open source and four publish no paid price at all. Agent memory is the one to hold off on, because the [agent memory layers review](https://lowob.com/research/the-5-agent-memory-layers-worth-testing-and-how-to-test-them/) suggests starting with a plain text file and only trialing Zep or Mem0 when that stops being enough.

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| Gartner: by 2027, organizations that prioritize semantics in AI-ready data will increase agentic AI accuracy by up to 80% and cut costs by up to 60% | May 11, 2026 | [Gartner](https://www.gartner.com/en/newsroom/press-releases/2026-05-11-gartner-says-lack-of-semantics-causes-inaccurate-artificial-intelligence-agents-and-wasted-spending) |
| Glean reached $300 million in annual recurring revenue, 15 months after reaching $100 million | May 28, 2026 | [Glean](https://glean.com/press/glean-surpasses-300m-arr-unrivaled-enterprise-context-fuels-ai-adoption) |
| Supabase Pro starts at $25 a month per organization; the free plan pauses projects after a week of inactivity | Dec 13, 2026 | [Supabase](https://supabase.com/pricing) |
| Zep Flex is $125 a month for 50,000 credits; the free plan includes 10,000 credits | Dec 13, 2026 | [Zep](https://www.getzep.com/pricing/) |
| Mem0's pricing page shows only a free plan and a custom plan; its earlier paid self-serve tiers are gone | Dec 13, 2026 | [Mem0](https://mem0.ai/pricing) |
| Atlan and Glean publish no seat price | Dec 13, 2026 | [Glean docs](https://docs.glean.com/glean-core-suite-pricing) |

## How the picks are made

The bar for a data or memory tool is the stack audit test from [The 2027 Stack Audit](https://lowob.com/research/the-2027-stack-audit/). Someone has to own it by name, everything needs to export in an open format, and it has to respect your permissions and log what it did. It should also accept open standards such as MCP so you can swap it later, and you should be able to cap what it costs. A tool that fails on export or exit doesn't make the list.

Export matters most at this layer, since the definitions, memories and documents you put into these tools are the hardest part of the stack to rebuild. That's why the exit test in the table at the end asks one thing of each tool, which is whether you can take the data out in a form another tool can read.

Each pick also has to agree with the deeper **lowob** page on its category: the [agent memory layers review](https://lowob.com/research/the-5-agent-memory-layers-worth-testing-and-how-to-test-them/), the [enterprise context platforms ranking](https://lowob.com/research/the-5-enterprise-context-platforms-ranked-for-regulated-firms/), the [vector databases comparison](https://lowob.com/research/vector-databases-compared/) and the [semantic layer tools comparison](https://lowob.com/research/semantic-layer-tools-compared/). Prices come from vendor pages on December 13, 2026.

## Why does this layer matter?

Agents that read inconsistent data will give you inconsistent answers. Gartner said so directly in May 2026, warning that agents built without semantics will be inaccurate and waste money, and its analyst Rita Sallam said that "context with semantic coherence will become a cost-control and trust strategy" ([Gartner](https://www.gartner.com/en/newsroom/press-releases/2026-05-11-gartner-says-lack-of-semantics-causes-inaccurate-artificial-intelligence-agents-and-wasted-spending)). If three teams give you three numbers for last quarter's pipeline, every agent reading your systems will too.

## What changed in 2026

- **May 11:** Gartner predicted that by 2027, organizations that prioritize semantics in AI-ready data will raise agentic AI accuracy by up to 80% and cut costs by up to 60% ([Gartner](https://www.gartner.com/en/newsroom/press-releases/2026-05-11-gartner-says-lack-of-semantics-causes-inaccurate-artificial-intelligence-agents-and-wasted-spending)).
- **May 28:** Glean announced $300 million in annual recurring revenue, 15 months after $100 million, and said more than 85% of its customers use it across five or more departments ([Glean](https://glean.com/press/glean-surpasses-300m-arr-unrivaled-enterprise-context-fuels-ai-adoption)). The usage figures are Glean's own.
- **June 5:** Supabase raised a $500 million Series F at a $10 billion pre-money valuation, led by GIC, and claims nearly 10 million developers, according to [TechCrunch](https://techcrunch.com/2026/06/05/supabase-doubles-valuation-to-10b-in-8-months/).
- **By December 13:** Mem0's pricing page listed only Free and Custom plans, with usage billing past the free limits at rates it doesn't publish ([Mem0](https://mem0.ai/pricing)). Qdrant's paid tier is usage-based with no rates on its page ([Qdrant](https://qdrant.tech/pricing/)).

What this means for a budget is that you can price Supabase, dbt, Cube, Zep and Firecrawl from their own pages, while Qdrant, Mem0, Atlan and Glean need a calculator, an account or a sales call before you know the number.

## Where should agent data live first?

Put it in a Postgres database you control, and the top pick for that is Supabase.

[**Supabase**](https://lowob.com/synapse/tools/supabase/) (top pick). It gives you Postgres with auth, storage and vector search in one managed service, and it's the **lowob** default memory store once a shared sheet stops being enough. The free plan covers 2 projects, a 500 MB database and 50,000 monthly active users, but pauses projects after a week of inactivity. Pro starts at $25 a month per organization with $10 of compute credits, and Team starts at $599 ([Supabase](https://supabase.com/pricing)). Compute above the smallest size, egress and point-in-time recovery cost extra, so price your real database size before you compare. The plan fee is per organization, so team size doesn't change it, but every extra project adds its own compute, from $10 a month ([review](https://lowob.com/synapse/tools/supabase/)).

## Which semantic layer should hold your definitions?

Go with dbt if your models already live in dbt, Cube if you build apps or want an open-source core, and Atlan if you need a governed glossary across a large estate. That split matches the [semantic layer tools comparison](https://lowob.com/research/semantic-layer-tools-compared/), and if the term is new to you, [What is a semantic layer?](https://lowob.com/research/what-is-a-semantic-layer/) explains it.

[**dbt Semantic Layer**](https://lowob.com/synapse/tools/dbt/) (top pick if your models live in dbt). You get version-controlled transformations and one shared metrics layer. The Semantic Layer starts on Starter, at $100 per seat a month for up to five developer seats, and the free one-seat Developer plan leaves it out. Enterprise is custom ([dbt](https://www.getdbt.com/pricing)), and a team with more than five developers is on Enterprise pricing.

[**Cube**](https://lowob.com/synapse/tools/cube/) (top pick for apps and an open-source core). You define metrics once and serve them to BI tools, apps and agents. Free covers 1,000 requests a day. Starter is $40 per developer a month and Premium $80, with cheaper Explorer ($40) and Viewer ($20) seats on Premium. Dedicated deployments bill hourly on top, at $0.60 an hour on Starter ([Cube](https://cube.dev/pricing)).

[**Atlan**](https://lowob.com/synapse/tools/atlan/) (enterprise pick). It holds your glossary, metadata and lineage in a form agents can read. There's no published price, and every quote is negotiated.

## Do you need a vector database?

Usually not on day one, because pgvector inside Postgres covers most teams, and Qdrant is the pick when you outgrow it. The [vector databases comparison](https://lowob.com/research/vector-databases-compared/) puts the line at about 10 million vectors, to be confirmed by tests on your own data.

[**pgvector**](https://lowob.com/synapse/tools/pgvector/) (top pick). It's a free, open-source Postgres extension, so your vectors sit next to your app data and what you pay for is the Postgres hosting ([pgvector](https://github.com/pgvector/pgvector)).

The extension is free but the memory it needs isn't, so do that sum first. **lowob**'s [Pinecone, Qdrant and pgvector comparison](https://lowob.com/synapse/compare/pinecone-vs-qdrant-vs-pgvector/) prices 1 million vectors at 1,536 dimensions with 1 million queries a month (checked December 14, 2026). On a new Supabase server that's about $426 a month, because Supabase's own sizing puts it on a $410 instance, while Pinecone Standard lists at about $109 to $122. So pgvector is the cheap option when the vectors fit in Postgres memory you're already paying for. If you'd be buying a bigger server only to hold them, price Pinecone too, or store the vectors at half precision, which roughly halves the space they take.

[**Qdrant**](https://lowob.com/synapse/tools/qdrant/) (open-source pick). It does fast vector search and, per the comparison, is strongest at heavy filtering and self-hosting. Its free cloud tier is a single node with 0.5 vCPU, 1 GB of RAM and 4 GB of disk, and the open-source version is free to self-host. The paid Standard tier is usage-based, with no rates on the page ([Qdrant](https://qdrant.tech/pricing/)).

Pinecone was also considered, and it's the most hands-off option in the comparison. Its price was checked on December 14, 2026 and is unchanged, with a free Starter, Builder at $20 a month and Standard from a $50 monthly minimum ([review](https://lowob.com/synapse/tools/pinecone/)).

## Which agent memory layer should you test?

Test Zep if facts change and you need to know what was true when, or Mem0 if you need memory in a product this week. Try both on your own data before you commit, because the clearest independent test in the [memory layers review](https://lowob.com/research/the-5-agent-memory-layers-worth-testing-and-how-to-test-them/) had Mem0 at 2% and Zep at 3% on its hardest questions about changed facts, against 28% for a model that read the whole history. If your conversations are short, send the whole history and skip the memory tool for now.

[**Zep**](https://lowob.com/synapse/tools/zep/) (top pick for facts that change). It's built on Graphiti, an open-source temporal graph that, per the review, marks a contradicted fact as no longer valid instead of deleting it, so you keep the history. The free plan has 10,000 credits a month, Flex is $125 a month for 50,000 credits and Flex Plus is $375 for 200,000, while Enterprise adds SOC 2, a HIPAA agreement and SSO ([Zep](https://www.getzep.com/pricing/)). Episodes over 350 bytes cost extra credits.

[**Mem0**](https://lowob.com/synapse/tools/mem0/) (top pick for a quick start). It suits general user preferences and history, and its Apache 2.0 open-source library had about 68,100 GitHub stars in November 2026, per the review. Hosted Free gives 10,000 adds and 1,000 retrievals a month for 30 days on Mem0's models, then 50,000 adds and 10,000 retrievals with your own model key. Above that, usage bills against a monthly cap you set, at rates Mem0 doesn't publish ([Mem0](https://mem0.ai/pricing)). For the head-to-head, see [Mem0 vs Zep vs Supermemory](https://lowob.com/research/mem0-vs-zep-vs-supermemory/).

## How do you get documents and web pages in cleanly?

Use Firecrawl for the web, and Docling for files you'd rather keep on your own machines.

[**Firecrawl**](https://lowob.com/synapse/tools/firecrawl/) (top pick). It turns websites into clean data for agents and retrieval. Free gives 1,000 credits a month, Hobby is $16 a month on annual billing or $19 monthly for 15,000 credits, and Standard is $83 or $99 for 100,000 ([Firecrawl](https://www.firecrawl.dev/pricing)). You aren't charged for pages that return 401, 403 or 429, but 404 and 500 pages cost a credit.

[**Docling**](https://lowob.com/synapse/tools/docling/) (open-source pick). This is free, MIT-licensed document conversion that started at IBM Research and is now hosted by LF AI & Data, with an API server you can host yourself ([Docling](https://github.com/DS4SD/docling)). Your cost is your own compute, and individual models inside it carry their own licenses.

## Which enterprise search tool fits?

Glean, if you run more than one productivity suite. If you've standardized on one, start with the suite's own layer.

[**Glean**](https://lowob.com/synapse/tools/glean/) (top pick). It runs search and agents across your company apps while respecting each person's permissions. It ranks first in the [enterprise context platforms ranking](https://lowob.com/research/the-5-enterprise-context-platforms-ranked-for-regulated-firms/) on evidence of use, with $300 million in annual recurring revenue by May 28, 2026 ([Glean](https://glean.com/press/glean-surpasses-300m-arr-unrivaled-enterprise-context-fuels-ai-adoption)). Glean licenses per user per month but publishes no dollar seat price, and Model Hub features bill at the model provider's API rates on top ([Glean docs](https://docs.glean.com/glean-core-suite-pricing)). Keep your definitions and tests outside it, as files you can move.

Also considered were Microsoft Work IQ for firms standardized on Microsoft 365 and Google Gemini Enterprise for Google Workspace, which rank second and third in the context platforms ranking. Gemini Enterprise is the one with a public seat price, at $30 a month billed yearly ([review](https://lowob.com/synapse/tools/gemini-enterprise/), checked December 23, 2026).

![Entry paid plans run $19 to $125 a month; four picks publish none. Bar chart of the lowest published paid plan on December 13, 2026: Firecrawl $19, Supabase $25 per org, Cube $40 per developer, dbt $100 per seat, Zep $125; pgvector and Docling free; Qdrant, Mem0, Atlan and Glean publish no paid price.](https://lowob.com/assets/research/batch-e/lowob-top-picks-2027-data-and-memory-1.svg)

*Chart:* ***lowob*** *RESEARCH. Source: vendor pricing pages and GitHub, checked December 13, 2026*

The thing to take from that chart is that the units differ. Supabase charges per organization, Cube per developer, dbt per seat and Zep a flat fee for credits. A five-developer team on dbt Starter pays $500 a month (5 × $100), while the same team on Cube Starter pays $200 (5 × $40) before deployment hours, and you can't compare either figure to Supabase's $25 until you add compute.

## At a glance

| Pick | Best for | Price, checked Dec 13, 2026 | Exit test | In depth |
| --- | --- | --- | --- | --- |
| Supabase | The database and memory store | Free; Pro from $25 a month per org | Standard Postgres dump restores elsewhere | [SYNAPSE review](https://lowob.com/synapse/tools/supabase/) |
| dbt Semantic Layer | Teams whose models live in dbt | Starter $100 per seat (not on free plan) | Keep definitions in your own repo | [SYNAPSE review](https://lowob.com/synapse/tools/dbt/) |
| Cube | Apps and an open-source core | Free; Starter $40 per developer | Export metric definitions and load them elsewhere | [SYNAPSE review](https://lowob.com/synapse/tools/cube/) |
| Atlan | Governance at scale | Not published | Glossary and lineage export | [SYNAPSE review](https://lowob.com/synapse/tools/atlan/) |
| pgvector | Vectors next to app data | Free, open source, plus the Postgres it runs on | Nothing to leave | [SYNAPSE review](https://lowob.com/synapse/tools/pgvector/) |
| Qdrant | Heavy filtering, self-hosting | Free tier; paid rates not published | Self-host the open-source version | [SYNAPSE review](https://lowob.com/synapse/tools/qdrant/) |
| Zep | Facts that change over time | Free; Flex $125 a month | Export the graph and read it outside Zep | [SYNAPSE review](https://lowob.com/synapse/tools/zep/) |
| Mem0 | Memory in a product this week | Free tier; paid plan not published | Run the open-source library yourself | [SYNAPSE review](https://lowob.com/synapse/tools/mem0/) |
| Firecrawl | Clean web data | Free; Hobby $16 to $19 a month | Keep your own copy of every page you scrape | [SYNAPSE review](https://lowob.com/synapse/tools/firecrawl/) |
| Docling | Local document conversion | Free, MIT license | Nothing to leave | [SYNAPSE review](https://lowob.com/synapse/tools/docling/) |
| Glean | Search across many suites | Not published | Definitions and tests kept outside it | [SYNAPSE review](https://lowob.com/synapse/tools/glean/) |

## How to choose in ten minutes

1. Write down your five most disputed metrics and who defines each one today. If nobody does, fix that before you buy anything.
2. Check where your models live. If it's dbt, trial the dbt Semantic Layer, and if you're building an app, trial Cube.
3. Count your vectors, and remember that one long document becomes many of them once it's split up. Under about 10 million, Postgres with pgvector will usually do. If you have more, or you filter heavily, test Qdrant.
4. Write out your three hardest "what changed?" questions. If your agents need to answer them across sessions, test Zep and Mem0 on the same 50 questions, and if they don't, skip memory for now.
5. Count your productivity suites. With one, start with its built-in layer, and with two or more, put Glean on the shortlist.

## What lowob would do

1. Write a one-page glossary: customer, contact, deal, pipeline, outcome.
2. Start memory in shared files and a simple database, and export weekly.
3. Move to Supabase with pgvector when you need row-level privacy or the data outgrows a page.
4. Add agent memory only when agents need to remember across sessions, and only after a test against a no-memory baseline.
5. Version every definition, and supersede the old ones instead of overwriting them.

Reviews are editorial. If **lowob** ever works with a vendor named here, the pick will say so. Prices are as published on December 13, 2026 and change often; check before you buy.

## Common questions

### What is the best tool for building a semantic layer?

It's the dbt Semantic Layer if your data models already live in dbt, and Cube if you build apps or want an open-source core. Atlan suits large firms that need a governed glossary and lineage on top.

### Do we need a vector database?

Usually not on day one, since pgvector inside Postgres covers most teams. Only test a dedicated database such as Qdrant when recall, latency or filtering fail on your own data.

### Mem0 or Zep?

Pick Zep when it matters how facts change over time, because it marks old facts invalid instead of overwriting them, and Mem0 for the quickest general-purpose start. Test both on your own questions first.

### How much does Zep cost?

The free plan includes 10,000 credits a month. Flex is $125 a month for 50,000 credits and Flex Plus $375 for 200,000, as listed on December 13, 2026.

### How much does Mem0 cost?

The hosted Free plan gives 10,000 adds and 1,000 retrievals a month for 30 days, then more with your own model key. Paid usage past that is billed against a cap you set, at rates Mem0 doesn't publish. The open-source library is free.

### What is a context layer?

It's the shared set of definitions, memory and permissions that every tool and agent reads, so they answer from the same facts.

### Is there a Glean alternative?

If you only run Microsoft 365 there's Microsoft's Work IQ, and if you only run Google Workspace there's Gemini Enterprise. Gemini Enterprise has a public price, at $30 a seat a month billed yearly (checked December 23, 2026), and Glean doesn't. Both rank behind Glean in the context platforms ranking on evidence of use.

### How much does Supabase cost?

It's free for 2 projects, though they pause after a week of inactivity. Pro starts at $25 a month per organization with $10 of compute credits, and Team at $599, before compute, egress and backup add-ons.

## Next move

List where your five most disputed numbers live today in the free [stack builder](https://lowob.com/synapse/stack/), then [book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse&source=batche-tp-data-and-memory) to connect your tools, data and agents to one set of definitions. For the method, read [Building the Stack in 2027](https://lowob.com/research/building-the-stack-2027/).

[book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=batche-tp-data-and-memory)

## Sources

- [Gartner: Lack of semantics causes inaccurate AI agents and wasted spending (May 11, 2026)](https://www.gartner.com/en/newsroom/press-releases/2026-05-11-gartner-says-lack-of-semantics-causes-inaccurate-artificial-intelligence-agents-and-wasted-spending)
- [Glean: Glean surpasses $300M ARR (May 28, 2026)](https://glean.com/press/glean-surpasses-300m-arr-unrivaled-enterprise-context-fuels-ai-adoption)
- [Glean docs: Core suite pricing](https://docs.glean.com/glean-core-suite-pricing)
- [TechCrunch: Supabase doubles valuation to $10B (June 5, 2026)](https://techcrunch.com/2026/06/05/supabase-doubles-valuation-to-10b-in-8-months/)
- [Supabase: Pricing](https://supabase.com/pricing)
- [dbt: Pricing](https://www.getdbt.com/pricing)
- [Cube: Pricing](https://cube.dev/pricing)
- [pgvector on GitHub](https://github.com/pgvector/pgvector)
- [Qdrant: Pricing](https://qdrant.tech/pricing/)
- [Zep: Pricing](https://www.getzep.com/pricing/)
- [Mem0: Pricing](https://mem0.ai/pricing)
- [Firecrawl: Pricing](https://www.firecrawl.dev/pricing)
- [Docling on GitHub](https://github.com/DS4SD/docling)

*Last checked December 13, 2026. Written by* ***lowob** RESEARCH**.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). **lowob** Top Picks for 2027: Data, Memory and Context Tools for AI Agents. **lowob**. Published December 1, 2026, updated December 23, 2026. [https://lowob.com/research/lowob-top-picks-2027-data-and-memory/](https://lowob.com/research/lowob-top-picks-2027-data-and-memory/)

BibTeX

```
@online{lowob2026lowobtoppicks2027dataandmemory,
  author  = {{lowob RESEARCH}},
  title   = {lowob Top Picks for 2027: Data, Memory and Context Tools for AI Agents},
  year    = {2026},
  publisher = {lowob RESEARCH},
  url     = {https://lowob.com/research/lowob-top-picks-2027-data-and-memory/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected how the agent memory review is described, and added what pgvector costs to host at 1 million vectors next to Pinecone, plus Gemini Enterprise's public price.
- December 23, 2026: Changed the point at which to test a dedicated vector database to about 10 million vectors, to match the lowob comparison.
- December 13, 2026: Rebuilt on the top picks template. Added key facts, prices checked December 13 on vendor pages, an at-a-glance table with price, exit test and in-depth links, a chart and ten-minute steps. Agent memory pick changed from Mem0 to Zep, to agree with the agent memory layers review. Semantic layer picks now split by situation (dbt if your models live in dbt, Cube for apps), to match the semantic layer comparison. Added Glean's alternatives from the context platforms ranking and noted that Mem0 and Qdrant no longer publish paid rates.
- December 8, 2026: Facts rechecked.
- December 1, 2026: First published.
