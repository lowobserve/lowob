# Zep Review (2027)

Source: https://lowob.com/synapse/tools/zep/
Publisher: lowob (https://lowob.com)
Published: 2026-12-08 · Updated: 2026-12-14

> Summary: Zep is an agent memory service built on a temporal knowledge graph that costs $125 a month for 50,000 credits on Flex and $375 for 200,000 on Flex Plus, with a free tier of 10,000 credits, on prices checked December 13, 2026.

**Verdict:** Use it if agents work with facts that change, such as accounts, roles and preferences, and must know which version is current; skip the self-serve plans if SOC 2, SSO or a HIPAA BAA is required, since those are Enterprise only. It is **lowob**'s top pick for memory of changing facts.

**lowob take:** Zep charges for what is written, not what is read: one credit per episode up to 350 bytes, with retrieval and storage free. That makes cost easy to forecast from message volume and size. Long messages are the trap, because a 2,000-byte episode costs 6 credits.

## Key facts

|   |   |
| --- | --- |
| Category | Agent memory for changing facts |
| **lowob** verdict | Top pick for changing facts |
| Best for | Agents that work with facts that change over time, such as accounts, roles and preferences. |
| Not for | Teams that need SOC 2, SSO or a HIPAA BAA without an Enterprise contract. |
| Pricing | Free: 10,000 credits a month, 2 projects. Flex $125 a month for 50,000 credits; Flex Plus $375 for 200,000; Enterprise custom. Checked Dec 13, 2026. |
| The bill is set by | Credits: 1 per episode written up to 350 bytes, plus 1 per further 350 bytes. Retrieval and storage are free. |
| Ownership | Zep Software, Inc. No parent company or change of control is stated on its pricing page. |
| Watch out for | Graph memory needs good entity extraction to stay accurate. |
| Website | [www.getzep.com](https://www.getzep.com) |
| Last reviewed | Dec 14, 2026 |

## Zep pricing in 2027

Prices come from [Zep's pricing page](https://www.getzep.com/pricing/), checked December 13, 2026, and exclude tax. Annual billing is labeled as saving 17%; annual prices are Not published.

| Plan | Price | Unit that sets the bill | What it includes |
| --- | --- | --- | --- |
| Free | $0 | credits a month | 10,000 credits a month, 2 projects, no rollover, lower-priority processing |
| Flex | $125 a month | credits a month | 50,000 credits, 5 projects, 600 requests a minute; $25 per extra 10,000 credits; 30-day rollover |
| Flex Plus | $375 a month | credits a month | 200,000 credits, 10 projects, 1,000 requests a minute, webhooks and analytics; $75 per extra 40,000 credits; 60-day rollover |
| Enterprise | Custom | contract | SOC 2 Type II, HIPAA BAA, SSO and SCIM, deployment in the customer's own cloud |

**Free option:** 10,000 credits a month on 2 projects, with no rollover.

**Worked cost:** An agent storing 100,000 episodes a month at about 700 bytes each uses 2 credits per episode, or 200,000 credits: exactly Flex Plus at $375 a month. On Flex the same load is $125 plus 150,000 extra credits at $25 per 10,000, or $500, so the larger plan is cheaper.

**Costs to watch:** Auto top-up triggers at 20% of the balance: 10,000 credits for $25 on Flex, 40,000 for $75 on Flex Plus.

## Watch-outs from Zep's own terms

* Episodes over 350 bytes cost an extra credit for each further 350 bytes or part of it.
* Credits roll over for 30 days on Flex and 60 on Flex Plus; free-plan credits do not roll over.
* SOC 2 Type II, a HIPAA BAA, SSO and SCIM are listed only under Enterprise.
* Free-plan rate limits vary with service load, and episodes are processed at lower priority.
* Agent Skills are free on every plan only until January 4, 2027.

The [renewal checker](https://lowob.com/synapse/renewal-checker/) turns these into questions to settle in writing before signing.

## What Zep is

Zep is an agent memory service built on a temporal knowledge graph. Its open-source engine, Graphiti, records when facts became true and marks old facts invalid when they change.

In **lowob**'s stack map it sits under [agent memory](https://lowob.com/synapse/stack/agent-memory/), part of the reasoning layer. Long-term memory for agents: facts, preferences and what happened last time.

## Where it sits in **lowob**'s picks

It's the top pick for changing facts in [**lowob** top picks for 2027: data, memory and context](https://lowob.com/research/lowob-top-picks-2027-data-and-memory/).

## Alternatives to Zep

* [**Mem0**](https://lowob.com/synapse/tools/mem0/): top pick for agent memory. Developers who want agent memory with minimal code.
* [**Supermemory**](https://lowob.com/synapse/tools/supermemory/): Best for a quick memory and retrieval API with MCP support. Fast setup.

Also in the category, without a **lowob** review yet: Graphiti, Letta, Cognee and LangMem.

See every option in [agent memory](https://lowob.com/synapse/stack/agent-memory/).

## Where **lowob** RESEARCH covers Zep

* [Mem0 vs Zep vs Supermemory: Agent Memory Compared for Coding and GTM Agents](https://lowob.com/research/mem0-vs-zep-vs-supermemory/)
* [Mem0 vs Zep (and Letta, Cognee, Supermemory): The 5 Agent Memory Layers Worth Testing, and How to Test Them](https://lowob.com/research/the-5-agent-memory-layers-worth-testing-and-how-to-test-them/)
* [The directory.](https://lowob.com/research/ground-control/directory/)
* [What Is a Context Graph? Definition, Diagram and How It Differs From a Knowledge Graph](https://lowob.com/research/what-is-a-context-graph/)
* [The Top 100 AI Agent Infrastructure Tools for 2027](https://lowob.com/research/top-100-ai-agent-infrastructure-2027/)

## Common questions

**How much does Zep cost?** Free includes 10,000 credits a month. Flex is $125 a month for 50,000 credits and Flex Plus $375 for 200,000. Enterprise is custom. Prices were checked December 13, 2026.

**What is a Zep credit?** One credit covers one episode written to memory, up to 350 bytes, with one more credit for each further 350 bytes. Retrieval, storage, users and threads use no credits.

**How is Zep different from other agent memory tools?** It is built on a temporal knowledge graph. Its open-source engine, Graphiti, records when facts became true and marks old facts invalid when they change.

**Zep or Mem0?** Zep is the pick for agents that work with facts that change over time. Mem0 is the pick for developers who want agent memory with minimal code.

This tool also has a card in the [groundcontrol directory](https://lowob.com/research/ground-control/directory/#pick-zep-synapse). Reviews are editorial. Prices are checked on the vendor's own page and dated. [How **lowob** reviews tools](https://lowob.com/how-we-review/). Know a tool **lowob** should review? [Suggest it for review](https://lowob.com/contact/?offer=review&category=Zep&source=synapse-review).

Connecting Zep to the rest of the stack is **lowob** SYNAPSE work. The SYNAPSE audit is starting from $1,000, set by scope on a free one-hour consultation. [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-zep)

## Sources

* [Zep's pricing page](https://www.getzep.com/pricing/), checked December 13, 2026
* [**lowob** top picks for 2027: data, memory and context](https://lowob.com/research/lowob-top-picks-2027-data-and-memory/)
