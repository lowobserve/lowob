# The Enterprise Brain in 2027: Buyers Start Paying for Context

Source: https://lowob.com/research/enterprise-context-layer-2027/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-29
Updated: 2026-12-24
Function: Strategy

> Summary: AI agents fail on missing context more than weak models. Why the context layer becomes a budget line in 2027, what Gartner predicts, and how to start one.

Why the context layer becomes its own budget line, what Gartner predicts and how to start one.

**IN SHORT:** An AI agent is only as good as what it knows about your business. Gartner now tells data leaders to build a "context layer" as core infrastructure, meaning a shared, governed record of what your data means and how your business works. In 2027, that layer becomes something companies buy and build on purpose, because agents without it give confident, wrong answers.

Go deeper: [Stage 1 to Stage 2: When to Move Your Company Brain to a Bigger Setup](https://lowob.com/research/company-brain/04-stage-1-to-stage-2/) (Chapter 4 of The Company Brain).

## The problem in one sentence

Ask two teams what "active customer" means and you'll often get two answers. A human analyst knows which one the CFO uses, but an AI agent doesn't, unless someone wrote it down in a place the agent can read.

That gap is a common reason AI projects stall. Gartner predicts that through 2026 organizations will abandon 60% of AI projects unsupported by AI-ready data ([Gartner](https://www.gartner.com/en/newsroom/press-releases/2025-02-26-lack-of-ai-ready-data-puts-ai-projects-at-risk)). In a survey Gartner cited in February 2025, 63% of organizations said they either don't have, or aren't sure they have, the right data management practices for AI ([Neo4j, citing Gartner](https://neo4j.com/?p=405183)).

Keep in mind that the 60% figure is a prediction about projects lacking AI-ready data and isn't a measure of all AI projects, so read it as a sign of direction.

## 1. What a context layer is, in plain words

A context layer is the part of your systems that tells an AI:

- **What things mean.** "Revenue" means recognized revenue, net of refunds, in USD. (This part is often called a semantic layer.)
- **How things relate.** This customer belongs to this account, which belongs to this region, owned by this person. (Often a knowledge graph.)
- **How and why decisions were made.** We gave this discount because of this policy, approved by this person. (Sometimes called a context graph or decision record.)
- **Who's allowed to see what.** Permissions that travel with the data.

An earlier piece argued that the enterprise brain is [a record, not a mind](https://lowob.com/research/company-brain/13-capturing-reasoning/), and the context layer is that record made usable by machines.

## 2. What the analysts now say

In 2026, Gartner moved from describing this to telling clients to build it:

- In May 2026, Gartner advised data and analytics leaders to "establish a context layer as a core component" of their infrastructure, saying agentic AI outcomes depend on context including semantic representations of data ([Gartner, May 11, 2026](https://www.gartner.com/en/newsroom/press-releases/2026-05-11-gartner-says-lack-of-semantics-causes-inaccurate-artificial-intelligence-agents-and-wasted-spending)).
- Gartner predicts 60% of agentic analytics projects relying solely on Model Context Protocol (MCP, a standard way for AI tools to connect to data sources) will fail because they lack a consistent semantic layer ([Gartner](https://www.gartner.com/en/articles/data-and-analytics-ai-success)).
- Gartner's 2026 data predictions say that by 2030 universal semantic layers will be treated as critical infrastructure, alongside data platforms and cybersecurity ([Gartner, March 2026](https://www.gartner.com/en/newsroom/press-releases/2026-03-11-gartner-announces-top-predictions-for-data-and-analytics-in-2026)).

**Why the MCP point matters:** MCP makes it easy to connect an agent to many systems, but being connected to them isn't the same as understanding them. An agent can read your CRM and your billing system and still not know which "customer" field to trust, and plumbing without meaning just gets you to wrong answers faster.

## 3. What practitioners report

A 2026 VentureBeat survey of enterprises running agents found that 57% traced at least one confident, wrong agent answer in six months to missing or inconsistent business context, and only 25% ran a governed semantic layer (one governed definition of the business that every AI reads from) ([VentureBeat](https://venturebeat.com/orchestration/wall-street-is-debating-the-ai-buildout-enterprises-just-answered-86-say-their-gpus-run-at-half-capacity-or-less)). The same survey found 66% let agents push to production on automated evaluations alone, or were working toward it, while only 5% fully trusted those evaluations.

Forrester describes "agentic sprawl" driven by governance gaps: agents built by different teams, on different definitions, with no shared record of what they did ([Forrester](https://forrester.com/blogs/the-state-of-agentic-ai-in-2026-companies-are-chasing-few-are-catching)).

**What it means:** most companies have more agents than they have context, and the fix is one shared source of meaning that all of those agents read from.

![Bar chart from a 2026 VentureBeat survey: 66% push agents to production on automated evaluations or are working toward it, 57% of enterprises traced at least one confident, wrong agent answer in six months to missing or inconsistent business context, 25% run a governed semantic layer, 5% fully trust automated evaluations.](https://lowob.com/assets/research/2027/enterprise-context-layer-2027-1.svg)

*Chart: **lowob** RESEARCH. Source: VentureBeat enterprise agent survey, 2026.*

## 4. Why 2027 is when it becomes a budget line

Three pressures land at once in 2027:

1. **Agents move from drafting to acting.** It doesn't cost much when an agent that drafts gets something wrong, but it does when the agent updates records or sends messages. Once agents act, you can't put off the context question.
2. **Audit and regulation.** The EU AI Act's high-risk obligations now apply from December 2, 2027 for stand-alone systems ([Orrick](https://www.orrick.com/de-DE/Insights/2026/05/EUs-Digital-Omnibus-on-AI-7-Key-Changes-You-Need-to-Know)). If you have to prove what a system knew and why it decided something, you need a decision record.
3. **Cost pressure.** Model prices are falling fast (see the [AI budgets piece](https://lowob.com/research/ai-budgets-2027/)), so buyers are looking for where the real cost and risk sit, and that's in the data and context work.

**lowob** is seeing more and more requests for proposals that name the context layer, the semantic layer or the enterprise brain directly. The shift is from "buy an AI tool" to "build the thing every AI tool reads from."

## 5. Build, buy, or both

There's no single product called "context layer" yet, so most companies put it together from these pieces:

| Piece | What it does | Typical owner |
| --- | --- | --- |
| Semantic layer | One definition of each metric and entity | Data team |
| Knowledge graph or entity store | How customers, accounts, products relate | Data or platform team |
| Decision log | What was decided, by whom, on what basis | Ops, finance, legal |
| Access controls | Who and what can see which data | Security |
| Connectors (often MCP) | How agents reach each source | Platform team |

**The lowob view:** buy the plumbing and keep ownership of the meaning. Connectors and storage are commodities, but the definitions, relationships and decision history belong to you, and they're the asset. Don't let a vendor's schema become your company's definition of a customer by default.

## 6. The plumbing is standardizing fast

Two standards matured in 2026, and together they explain why you can build a context layer now when you couldn't two years ago.

**MCP for connection.** Model Context Protocol, the open standard Anthropic released in November 2024 for connecting AI agents to tools and data, went from experiment to default in about 18 months. Its Tier 1 SDKs saw close to half a billion downloads a month by July 2026 ([Model Context Protocol blog](https://blog.modelcontextprotocol.io/posts/2026-07-28/)), and the protocol was donated to the Linux Foundation in December 2025, putting it on the same governance track as Kubernetes and PyTorch ([DEV Community](https://dev.to/akaranjkar08/mcp-hit-97m-downloads-what-developers-need-to-know-in-2026-1552)). Anthropic confirmed more than 10,000 active public MCP servers in December 2025 ([DreamFactory](https://www.dreamfactory.com/hub/mcp-server-statistics)). A July 2026 spec release made MCP servers stateless and added a formal deprecation policy with a 12-month minimum window, the kind of stability enterprises need ([CData](https://cdata.com/blog/2026-year-enterprise-ready-mcp-adoption)).

Enterprise production use is real but partial. The most reliable survey found for this piece, Stacklok's 2026 report, shows 41% of surveyed software organizations in limited or broad production with MCP servers ([Digital Applied](https://digitalapplied.com/blog/mcp-adoption-statistics-2026)). And security lags adoption: 38.7% of MCP servers analyzed operate without authentication ([DreamFactory](https://www.dreamfactory.com/hub/mcp-server-statistics)).

**OSI for meaning.** The Open Semantic Interchange (OSI) specification went live on January 27, 2026 under an Apache 2.0 license. It's a vendor-neutral format for writing down semantic definitions (data sets, metrics, dimensions, relationships and context) so they can be read the same way across tools and AI agents ([Snowflake](https://www.snowflake.com/en/blog/open-semantic-interchanges-specs-finalized/)). Snowflake, Salesforce, dbt Labs and others launched the initiative in September 2025; the working group has since added members including Databricks and AtScale, and the project has moved to the Apache Foundation as Apache Ossie (Incubating) ([Tableau](https://www.tableau.com/de-de/blog/ending-semantic-drift-unified-business-logic-foundation)). The spec supports AI context directly, letting teams embed synonyms ("sales" means "purchases") and usage instructions inside the definitions ([Tableau](https://www.tableau.com/fr-fr/blog/ending-semantic-drift-unified-business-logic-foundation)).

Think of MCP as the road and OSI as the dictionary. You need both, and for the first time both are open standards you can adopt without betting on a single vendor.

In practice, what OSI gives you is portability. For fifteen years a company's metric definitions lived inside whichever BI tool it bought first. With a portable semantic layer you can switch BI tools or add agents without rebuilding definitions, which lowers the risk of investing in the layer now.

![Four figures on the Model Context Protocol: 97 million SDK downloads a month and more than 10,000 public servers in December 2025, 41% of surveyed software organizations with it in limited or broad production in 2026, and 38.7% of servers analyzed running without authentication.](https://lowob.com/assets/research/2027/enterprise-context-layer-2027-2.svg)

*Chart: **lowob** RESEARCH. Source: DEV Community; DreamFactory; Digital Applied (citing Stacklok). The download and server counts date from December 2025.*

## 7. A maturity model you can use

Most companies aren't at zero. They're somewhere in the middle, and this is a simple way to work out where you are.

| Level | What it looks like | Typical symptom |
| --- | --- | --- |
| **0. Tribal** | Definitions live in people's heads and slide decks | Every meeting starts by arguing over numbers |
| **1. Documented** | A data dictionary exists but nothing enforces it | Dashboards disagree with each other |
| **2. Governed** | Key metrics defined once in a semantic layer, with owners | BI is consistent; AI still isn't wired to it |
| **3. Connected** | Agents read definitions and data through governed connectors | Agent answers match the dashboard |
| **4. Recorded** | Decisions and their reasons are logged and machine-readable | You can audit why an agent or person did something |

Most of the companies seen firsthand sit at level 1. Getting from 1 to 2 delivers most of the value for the least money, because it fixes things for people and machines at once.

## 8. Build vs buy: what the market is telling you

McKinsey's 2026 survey found nearly a third of organizations decided against buying at least one software product or feature because they could now build it in-house with agentic coding tools ([McKinsey](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai)). That moves the build-or-buy line for context work as well. A thin connector or a custom agent is cheaper to build than ever, but good definitions aren't, and they take organizational work that no tool does for you.

Gartner has a warning that fits here, which is that CIOs risk overfunding the visible AI budget items and neglecting the invisible foundations under them ([Gartner](https://www.gartner.com/en/documents/8234693)). The context layer is one of those foundations.

## 9. Three scenarios for 2027

| Scenario | What happens | Signs it's happening |
| --- | --- | --- |
| **Base case (lowob view)** | Context layer becomes a named budget line; OSI and MCP adoption grow; definitions work becomes the bottleneck | RFPs naming semantic or context layers; data governance roles rebranded around AI context |
| **Upside** | Vendors ship strong off-the-shelf context layers for common functions (sales, finance) | Packaged "context" products with OSI support from major platforms |
| **Downside** | Agent cancellations sour budgets before foundations get funded | Context work cut alongside failed pilots, repeating the cycle |

## Key dates to watch

| When | What | Why it matters |
| --- | --- | --- |
| Through 2027 | Apache Ossie releases and member growth | Whether OSI becomes the default definition format |
| Through 2027 | MCP spec updates under the Linux Foundation | Auth and enterprise features close the security gap |
| December 2, 2027 | EU AI Act high-risk obligations | Decision records become a compliance need |
| End of 2027 | Gartner's prediction that over 40% of agentic AI projects will be canceled ([Gartner](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027)) | The **lowob** view is that agent projects without context are the most exposed |

## The case against this view

It's fair to object that models keep getting better at inferring meaning from messy data, so maybe the context layer is a temporary crutch. If a model can read a CRM, a billing system and a Slack thread and work out which "customer" field the CFO trusts, the governed layer adds cost without much benefit. That's unlikely for regulated decisions, where you need a documented reason and a good guess won't pass. But for low-stakes questions, smarter models may make a heavy semantic layer unnecessary.

## Glossary

- **Context layer:** the shared, governed record of what data means, how things relate, how decisions were made and who can see what.
- **Semantic layer:** the part of the context layer that defines metrics and entities once, for every tool.
- **Knowledge graph:** a database of entities and the relationships between them.
- **MCP (Model Context Protocol):** an open standard for connecting AI agents to tools and data sources.
- **OSI / Apache Ossie:** an open, vendor-neutral format for writing semantic definitions so tools and agents read them the same way.
- **Decision log:** a record of what was decided, by whom and on what basis.

## The 2027 call

**The call:** in 2027, "context layer" or "semantic layer" appears as a named line in a majority of serious enterprise AI RFPs, and data and definitions become the most common reason given for pausing an agent rollout, well ahead of model quality.

**What would prove this wrong:** if model vendors ship agents that reliably infer business definitions from raw systems without a governed layer, and enterprises accept that in production. It would show up as falling demand for semantic layer tooling while agent deployments keep growing.

## What lowob would do

Start small, in one function. Commercial (sales, marketing, revenue) is a good place to start, because the definitions are contested and everyone can see what's at stake.

1. **Pick the 20 terms your leadership argues about.** Customer, pipeline, churn, qualified lead, revenue.
2. **Write one definition for each, with an owner.** Use plain words, plus the exact field and logic.
3. **Put the definitions where machines can read them.** A semantic layer in your warehouse or BI tool works for this, and a slide doesn't.
4. **Point one agent at it.** Then measure how often it was wrong before and after.
5. **Start a decision log for one process.** Discounts or approvals are good first candidates.

## Common questions

### What is a context layer for AI?

It's the shared record that tells AI systems what your data means, how things relate, how decisions were made, and who can see what. Gartner now advises data leaders to treat it as core infrastructure.

### What's the difference between a semantic layer and a context layer?

A semantic layer defines metrics and entities (what "revenue" means). A context layer is broader: it includes the semantic layer plus relationships, decision history and permissions.

### Isn't MCP enough to connect AI agents to company data?

MCP connects agents to data sources, but it doesn't tell them what the data means. Gartner predicts 60% of agentic analytics projects relying only on MCP will fail without a semantic layer.

### Why do AI agents give wrong answers about company data?

Usually because definitions conflict across systems and nothing tells the agent which to use. In one 2026 survey, 57% of enterprises traced at least one confident, wrong agent answer in six months to missing or inconsistent business context, and only 25% had a governed semantic layer.

### Where should a company start building an enterprise brain?

An enterprise brain starts with one function and the 20 terms people argue about most. Define them, give each an owner, put the definitions where machines can read them and test one agent against them.

### What is the Open Semantic Interchange (OSI)?

An open, vendor-neutral specification for writing semantic definitions (metrics, dimensions, relationships and context) so different tools and AI agents interpret them the same way. Version 0.1 went live in January 2026 under Apache 2.0, and the project has moved to the Apache Foundation as Apache Ossie (Incubating).

### How widely is MCP used?

Widely by developers: Tier 1 SDKs saw close to half a billion downloads a month as of July 2026, and there were more than 10,000 public servers in December 2025. In enterprises, about 41% of surveyed software organizations had MCP servers in limited or broad production in 2026.

### Is MCP secure?

Not by default. One analysis found 38.7% of MCP servers operate without authentication. Enterprises should run MCP through gateways with access control and logging.

### How long does it take to build a context layer?

A first useful version for one function (20 key terms, owners, a governed semantic layer, one agent) can take weeks, while the full enterprise record is a multi-year program.

### Who should own the context layer?

Shared ownership works best: the data team owns the platform, business leaders own the definitions, and security owns access. One person should be accountable for keeping definitions current.

groundcontrol · Issue 01 · The 2027 Outlook

Take this call into the room.

This piece is free. Subscribers also get its full-form edition, a ready-to-present deck, and the research package behind it: 16 sources and 2 charts, with the method and limits.

Free. One email a month, checked by hand. [See what's in the package →](https://lowob.com/research/ground-control/2027/) Your email is handled under the [Privacy policy](https://lowob.com/privacy/).

## Next move

Book 60 minutes with your sales, finance and data leads. Agree on one definition of "customer." If you can't do it in the hour, you've found your first context layer project.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Method and limits

Analyst predictions (Gartner) are forecasts, with no measurement behind them. Practitioner figures come from a VentureBeat survey and Forrester research with different samples. The observation about RFPs reflects requests seen directly and is not a market-wide count. Product categories here are evolving and vendors use the terms differently.

## References

1. Gartner, Lack of AI-ready data puts AI projects at risk. https://www.gartner.com/en/newsroom/press-releases/2025-02-26-lack-of-ai-ready-data-puts-ai-projects-at-risk
2. Gartner, Lack of semantics causes inaccurate AI agents and wasted spending (May 11, 2026). https://www.gartner.com/en/newsroom/press-releases/2026-05-11-gartner-says-lack-of-semantics-causes-inaccurate-artificial-intelligence-agents-and-wasted-spending
3. Gartner, Data is stepping out of AI's shadow. https://www.gartner.com/en/articles/data-and-analytics-ai-success
4. Gartner, Top predictions for data and analytics in 2026 (March 11, 2026). https://www.gartner.com/en/newsroom/press-releases/2026-03-11-gartner-announces-top-predictions-for-data-and-analytics-in-2026
5. VentureBeat, enterprise agent survey 2026. https://venturebeat.com/orchestration/wall-street-is-debating-the-ai-buildout-enterprises-just-answered-86-say-their-gpus-run-at-half-capacity-or-less
6. Forrester, The State of Agentic AI in 2026. https://forrester.com/blogs/the-state-of-agentic-ai-in-2026-companies-are-chasing-few-are-catching
7. Orrick, EU Digital Omnibus on AI: 7 key changes (May 2026). https://www.orrick.com/de-DE/Insights/2026/05/EUs-Digital-Omnibus-on-AI-7-Key-Changes-You-Need-to-Know
8. Neo4j, citing Gartner on AI-ready data. https://neo4j.com/?p=405183
9. DEV Community, MCP hit 97M downloads. https://dev.to/akaranjkar08/mcp-hit-97m-downloads-what-developers-need-to-know-in-2026-1552
10. DreamFactory, MCP server statistics 2026. https://www.dreamfactory.com/hub/mcp-server-statistics
11. CData, Why 2026 is the critical year for enterprise-ready MCP adoption. https://cdata.com/blog/2026-year-enterprise-ready-mcp-adoption
12. Digital Applied, MCP adoption statistics 2026 (citing Stacklok). https://digitalapplied.com/blog/mcp-adoption-statistics-2026
13. Snowflake, Open Semantic Interchange specification now live (January 27, 2026). https://www.snowflake.com/en/blog/open-semantic-interchanges-specs-finalized/
14. Tableau, Ending semantic drift (Apache Ossie). https://www.tableau.com/de-de/blog/ending-semantic-drift-unified-business-logic-foundation
15. McKinsey, The state of AI in 2026. https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai
16. Gartner, Avoid the AI budget trap (August 2026). https://www.gartner.com/en/documents/8234693

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). The Enterprise Brain in 2027: Buyers Start Paying for Context. **lowob**. Published November 29, 2026, updated December 24, 2026. [https://lowob.com/research/enterprise-context-layer-2027/](https://lowob.com/research/enterprise-context-layer-2027/)

BibTeX

```
@online{lowob2026enterprisecontextlayer20,
  author  = {{lowob RESEARCH}},
  title   = {The Enterprise Brain in 2027: Buyers Start Paying for Context},
  organization = {lowob},
  date    = {2026-11-29},
  urldate = {2026-12-21},
  url     = {https://lowob.com/research/enterprise-context-layer-2027/}
}
```

Using a chart? Each chart has its own link (for example [https://lowob.com/research/enterprise-context-layer-2027/#figure-1](https://lowob.com/research/enterprise-context-layer-2027/#figure-1)). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Corrected the January 2026 release of the open semantic specification to version 0.1.
- December 23, 2026: Softened how much of AI project stalling is down to context, stated Gartner's agentic AI cancellation prediction with its source and dated the protocol download counts.
- Nov 29, 2026: First published.
