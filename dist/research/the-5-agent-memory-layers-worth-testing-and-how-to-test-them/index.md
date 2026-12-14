# Mem0 vs Zep (and Letta, Cognee, Supermemory): The 5 Agent Memory Layers Worth Testing, and How to Test Them

Source: https://lowob.com/research/the-5-agent-memory-layers-worth-testing-and-how-to-test-them/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-10-19
Updated: 2026-12-08
Function: Strategy

> Summary: Mem0, Zep, Letta, Cognee and Supermemory compared on changing facts, independent test results and price, plus a two-week test plan.

<section id="answer">

**Zep is the better pick when facts change over time, because its graph engine marks old facts invalid instead of overwriting them; Mem0 is the faster, more widely adopted start.** Neither has independent proof that it beats a long context window on hard questions. Rank them by how they handle change, then test on your own data before you commit.

</section>

**IN SHORT:** This page ranks five memory layers: Zep, Mem0, Letta, Cognee and Supermemory. Every vendor publishes strong benchmark numbers, and every independent test found for this page shows a large gap on questions about facts that changed. Pick two, run the same 50 questions through each, and only keep one that beats your no-memory baseline.

## Key facts

| | |
|---|---|
| Top pick for changing facts | Zep (Graphiti engine, bi-temporal, Apache 2.0) |
| Most adopted | Mem0: 41,000+ GitHub stars and 13M+ Python downloads by October 2025; 68,100 stars by November 2026 |
| Zep hosted price | Free tier; Flex $125/month (50,000 credits); Flex Plus $375/month |
| Mem0 hosted price | Free plan; Custom plan (graph memory, on-prem, SSO) with no public price |
| Cheapest paid entry | Supermemory Pro $19/month; Letta Pro $20/month; Cognee Premium $99/month |
| Independent result on changed facts | Mem0 scored 2% on multi-hop conflict questions (MemoryAgentBench, July 2025) |
| Memory vs long context, accuracy | Mem0 57.7% vs 92.9% on LoCoMo in a March 2026 independent paper |
| Memory vs long context, cost | Memory cheaper after about 10 turns at a 100,000-token context (same paper) |
| Prices checked | November 28, 2026 |

## How the list was ranked

The ranking is weighted toward the one job memory layers find hardest: knowing that a fact has changed. Then independent evidence, then whether you can see and own what's stored, then whether the company will be around.

| Criterion | Weight | Why it matters |
|---|---|---|
| Handles change over time | 35% | Memory that can't mark a fact as superseded will blend old and new. |
| Independent evidence | 25% | Has anyone outside the vendor reproduced the claims, with a published harness? |
| Provenance and ownership | 20% | Can you see where a memory came from, export it, and self-host? |
| Adoption and backing | 20% | Funding, integrations, and whether it will still exist in two years. |

## Mem0 vs Zep: the head-to-head

Zep wins on change and provenance; Mem0 wins on adoption and the speed of getting started. That's the short version. Here's the long one, from each vendor's own pages and the papers listed in Sources.

| | **Zep** | **Mem0** |
|---|---|---|
| How it stores memory | Temporal knowledge graph (Graphiti) that tracks when a fact was true and when it was recorded | Extracted facts with entity linking; graph memory on the hosted Custom plan |
| What happens when a fact changes | The old fact is marked invalid and kept, so history survives | Facts are updated; the independent test below scored it 2% on multi-hop change questions |
| Open source | Graphiti, Apache 2.0, about 32,500 GitHub stars | Mem0, Apache 2.0, about 68,100 GitHub stars |
| Self-host | Graphiti on Neo4j, FalkorDB or Amazon Neptune; hosted Zep offers BYOC (bring your own cloud) on Enterprise | Self-hosted server via Docker; on-prem on the Custom plan |
| Hosted price | Free; Flex $125/month; Flex Plus $375/month; Enterprise custom | Free; Custom (no public price) |
| Compliance listed | SOC 2 Type II and HIPAA BAA on Enterprise | SOC 2 Type I, "HIPAA Ready" (plan not specified) |
| Vendor benchmark | 94.8% on DMR (deep memory retrieval) vs 93.4% for MemGPT; up to 18.5% better accuracy and 90% lower latency on LongMemEval vs baselines (January 2025 paper) | 92.5% LoCoMo, 94.4% LongMemEval for its April 2026 algorithm (self-reported) |
| Independent evidence | Not in MemoryAgentBench's results table | 2% on multi-hop conflict questions (July 2025); 57.7% LoCoMo vs 92.9% long context (March 2026) |
| Backing | Not disclosed on the pages checked | $24M ($3.9M seed and $20M Series A led by Basis Set), October 2025 |

**If you already know this:** the benchmark numbers don't line up across vendors. Mem0's own 2026 page lists Zep at 94.7% on LoCoMo as Zep's self-reported score, and says another comparison put Zep at 75.1% on the same benchmark. Mem0 is a competitor, so treat that as a competitor's framing. The point stands either way: these are different models, judges and setups, and you can't compare one vendor's number to another's.

For a fuller three-way comparison with Supermemory, see the [Mem0 vs Zep vs Supermemory](https://lowob.com/research/mem0-vs-zep-vs-supermemory/) page.

## The 5 memory layers, ranked

### 1. Zep (Graphiti)

**Best for: agents whose facts change, where you need to know what was true when.** Zep is built on Graphiti, an open-source framework for temporal context graphs. Its GitHub page describes explicit bi-temporal tracking with automatic invalidation: a contradicted fact is marked as no longer valid, not deleted, so you keep the history and its link to the source. That's the right design for the question every agent eventually gets: "what changed?"

The catch: its strongest numbers are its own. The January 2025 Zep paper reports 94.8% on DMR against 93.4% for MemGPT, and up to an 18.5% accuracy gain with 90% lower latency on LongMemEval. No independent harness was found that tests Zep on changed facts. Hosted pricing starts with a free tier, then Flex at $125 a month for 50,000 credits ($25 per extra 10,000) and Flex Plus at $375 a month for 200,000 credits. Credits roll over 30 and 60 days respectively. SOC 2 Type II and HIPAA BAAs are listed on Enterprise.

### 2. Mem0

**Best for: getting memory into a product this week.** Mem0 is the most adopted option. By October 2025 it reported more than 41,000 GitHub stars, over 13 million Python downloads, API calls rising from 35 million in Q1 2025 to 186 million in Q3, and the exclusive memory slot in AWS's Agent SDK (all per TechCrunch). Its GitHub repo now shows about 68,100 stars. The open-source library is Apache 2.0 and there's a self-hosted server.

It has the widest gap between vendor and independent results of anything on this list. Mem0 reports 92.5% on LoCoMo and 94.4% on LongMemEval for its April 2026 algorithm, at about 7,000 tokens per retrieval. In MemoryAgentBench (UC San Diego, July 2025), it scored 2% on multi-hop questions about facts that had changed. In a March 2026 independent paper, it scored 57.7% on LoCoMo and 49.0% on LongMemEval, against 92.9% and 82.4% for a long-context model. That paper predates the April algorithm update, so rerun it yourself. Hosted pricing is now two plans: Free (10,000 adds and 1,000 retrievals a month for 30 days, then higher limits with your own model key) and Custom, which holds graph memory, on-prem and SSO.

### 3. Letta

**Best for: teams that want to inspect and edit agent state directly.** Letta is the company behind MemGPT, which started as a UC Berkeley research project. It raised a $10 million seed at a $70 million post-money valuation, led by Felicis, in September 2024. The code is Apache 2.0, about 25,400 stars, with active development moved to its letta-code repository. Free covers up to 3 stateful agents; Pro is $20 a month with $20 of model credits and up to 20 agents. It's smaller and earlier than Zep or Mem0, and MemGPT landed in the same low range as every other method on MemoryAgentBench's multi-hop conflict test.

### 4. Cognee

**Best for: graph-plus-vector memory over company documents, run on your own stack.** Cognee raised a $7.5 million seed led by Pebblebed on February 19, 2026, and says it runs live in more than 70 companies, with pipeline runs growing from about 2,000 to over a million during 2025. Its Standard plan is $0 a month with 100 million tokens included, then $0.10 per million. Premium is $99 a month. Note what sits where: bi-temporal memory and conflict resolution are listed on Enterprise (BYOC, price on request) and missing from the lower plans. Early, and its figures are its own.

### 5. Supermemory

**Best for: prototypes and small apps that need memory behind one API.** Supermemory raised a $2.6 million seed in October 2025, led by Susa Ventures, Browder Capital and SF1.vc, with angels including Google's Jeff Dean and Cloudflare's CTO. Pricing is the clearest on this list: Free with $5 of credits, Pro $19 a month with $20 of credits, Max $100, Scale $399 (which adds SOC 2, HIPAA BAA and a self-hosted option). The smallest backing here, and no independent results turned up in this review.

## What does the independent evidence say?

No memory layer has shown, in an independent test, that it reliably handles facts that change. MemoryAgentBench (Hu, Wang and McAuley, July 2025) tests four abilities: accurate retrieval, test-time learning, long-range understanding and conflict resolution. On the multi-hop conflict test, Mem0 scored 2.0 and every other method scored between 1.0 and 7.0. The authors call conflict resolution a significant challenge for all existing methods.

The March 2026 paper from Bricks Technology adds the cost side. Long context was more accurate on all three benchmarks it ran. But memory got cheaper as conversations grew: at a 100,000-token context, Mem0 became cheaper after about 10 turns, and at 20 turns it was about 26% cheaper per user ($0.0700 vs $0.0947). The authors are careful to say this covers one flat extraction approach and shouldn't be read as a verdict on all memory systems. That's the right way to read it.

## Left out, and why

**Platform-native memory.** Google's and Microsoft's agent platforms ship memory inside their own stack. If you're all-in on one of them, start there. They are left out here because you can't test them as a separable layer or take the memory with you.

**A plain database with discipline.** A table with a status, valid-from and valid-to dates, and a "superseded by" link does most of what a temporal graph does for structured facts. If your facts are things like owner, price, renewal date and stage, this may be all you need, and you own it. See [Your CRM Is the Company's Memory](https://lowob.com/research/company-brain/12-clean-data/).

## How do you test a memory layer in two weeks?

Build the test from your own history, not a public benchmark, and include a no-memory floor and a full-context ceiling.

![A two-week memory layer test: 50 questions from your own history (20 lookups, 20 how-did-this-change, 10 reversed premise) run through three setups on the same model: no memory, each candidate layer, and full history in context. Score correctness and whether false premises get corrected.](https://lowob.com/research/the-5-agent-memory-layers-worth-testing-and-how-to-test-them/lowob-memory-test.svg)

1. **Write 50 questions** from real conversations or records: 20 lookups ("what did we agree on pricing?"), 20 change questions ("how did the renewal terms change since March?") and 10 with a reversed premise ("since they canceled, what's next?" when they didn't).
2. **Run three setups on the same model:** no memory layer, each candidate, and full history in the context window.
3. **Score four things:** correct answer, whether a false premise was corrected, tokens used and latency.
4. **Keep a layer only if** it beats no memory on the change questions and costs less than full context at your real conversation length.
5. **Ask each vendor for its benchmark harness,** the code and prompts behind its published score, and run it on your setup.

## What **lowob** would do

1. Write down your three hardest "what changed?" questions this week. If you can't, you may not need a memory layer yet.
2. Shortlist two: Zep if facts change often and provenance matters, Mem0 if speed to first version matters most.
3. Stand up both on free tiers or self-hosted, with the same model.
4. Run the 50-question test above in week two.
5. Price the winner at your real volume, and check where features like graph memory or conflict resolution sit on the price list before you sign.

## Common questions

### Is Mem0 or Zep better?

For facts that change over time, Zep. Its Graphiti engine marks old facts as invalid instead of overwriting them. For the fastest start and the widest adoption, Mem0. Neither has independent proof that it beats a long context window on hard questions, so test both on your own data.

### Is Zep open source?

Its engine is. Graphiti, the temporal knowledge graph under Zep, is Apache 2.0 on GitHub and runs on Neo4j, FalkorDB or Amazon Neptune. The hosted Zep service is paid above a free tier, starting at $125 a month.

### How much does Mem0 cost?

The hosted Free plan includes 10,000 adds and 1,000 retrievals a month for the first 30 days, then more with your own model key. Graph memory, on-prem and SSO sit in a Custom plan with no public price. The open-source library is free under Apache 2.0.

### What is an agent memory layer?

A service that stores what an agent learns across sessions and hands the relevant pieces back when it needs them. It sits between your agent and your model so the agent doesn't start from zero every conversation.

### Do memory layers beat just putting everything in the context window?

Not on accuracy, in the independent tests found for this page. A March 2026 paper had Mem0 at 57.7% on LoCoMo against 92.9% for a long-context model, though memory got cheaper after about 10 turns at a 100,000-token context.

### Why are vendor benchmark scores so different from independent ones?

Different models, judges and setups. Mem0 reports 92.5% on LoCoMo for its April 2026 algorithm; an independent paper got 57.7% on an earlier setup. Ask vendors for the harness. The score alone proves little.

### Which agent memory layer is cheapest to try?

Cognee's Standard plan is $0 with 100 million tokens included, Supermemory Pro is $19 a month and Letta Pro is $20. Mem0 and Graphiti are free to self-host if you run the infrastructure.

### How long does a fair memory layer test take?

About two weeks. Build 50 questions from your own history, run them with no memory, with each candidate and with full history in context, on the same model, and score correctness and whether false premises get corrected.

On the calendar · **groundcontrol**

- Nov 30, 2026 [AWS re:Invent](https://lowob.com/research/ground-control/events/#aws-re-invent) Event

[See every date →](https://lowob.com/research/ground-control/)

## Next move

Write your 20 "how did this change?" questions this week, then read the [Mem0 vs Zep vs Supermemory](https://lowob.com/research/mem0-vs-zep-vs-supermemory/) comparison to pick the two you'll test. New to the idea? Start with [what agent memory is](https://lowob.com/research/what-is-agent-memory/).

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)

[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

LISTED HERE, OR SHOULD BE?

## Tell **lowob** what is new.

Building a product or service that belongs here? Running a raise, a program or a deadline founders should know about? Changed your pricing, terms or dates? Send a brief and it will be reviewed for the next update. Every claim is checked at the source, and listings are never paid for.

## In the news

- October 9, 2026 · Futurum Group [Google folds enterprise AI into a single Gemini agent](https://lowob.com/news/#2026-10-09-google-folds-enterprise-ai-into-a-single-gemini-agent) Suite vendors are bundling memory and context into the agent. The open question is whether your decisions stay readable outside it.

Tracked on the [**lowob** NEWSDESK](https://lowob.com/news/).

## Sources

- [Hu, Wang and McAuley: MemoryAgentBench (arXiv 2507.05257, July 2025)](https://arxiv.org/html/2507.05257v1)
- [Pollertlam and Kornsuwannawit: Beyond the Context Window (arXiv 2603.04814, March 2026)](https://arxiv.org/html/2603.04814)
- [Rasmussen et al.: Zep, a temporal knowledge graph architecture for agent memory (arXiv 2501.13956, January 2025)](https://arxiv.org/abs/2501.13956)
- [Zep: pricing](https://getzep.com/pricing)
- [Graphiti on GitHub](https://github.com/getzep/graphiti)
- [Mem0: pricing](https://mem0.ai/pricing)
- [Mem0 on GitHub](https://github.com/mem0ai/mem0)
- [Mem0: AI memory benchmarks in 2026 (vendor page, updated September 22, 2026)](https://mem0.ai/blog/ai-memory-benchmarks-in-2026)
- [TechCrunch: Mem0 raises $24M (October 28, 2025)](https://techcrunch.com/2025/10/28/mem0-raises-24m-from-yc-peak-xv-and-basis-set-to-build-the-memory-layer-for-ai-apps)
- [TechCrunch: Letta comes out of stealth (September 23, 2024)](https://techcrunch.com/2024/09/23/letta-one-of-uc-berkeleys-most-anticipated-ai-startups-has-just-come-out-of-stealth)
- [Letta: pricing](https://docs.letta.com/pricing)
- [Letta on GitHub](https://github.com/letta-ai/letta)
- [Cognee: $7.5M seed (February 19, 2026)](https://www.cognee.ai/cognee-raises-seven-million-five-hundred-thousand-dollars-seed)
- [Cognee: pricing](https://www.cognee.ai/pricing)
- [TechCrunch: Supermemory backing (October 6, 2025)](https://techcrunch.com/2025/10/06/a-19-year-old-nabs-backing-from-google-execs-for-his-ai-memory-startup-supermemory/)
- [Supermemory: pricing](https://supermemory.ai/pricing.md)

*Last checked November 28, 2026. Written by Chris Wells, **lowob**.*

## Changelog

- Nov 28, 2026: Added a Mem0 vs Zep head-to-head table, current prices for all five (Mem0 now Free and Custom only; Cognee and Supermemory plans), Mem0's April 2026 self-reported scores, a March 2026 independent paper on memory vs long context, GitHub licenses and stars, a test diagram, and eight FAQs. Removed two figures that couldn't be traced to a source.
- Oct 19, 2026: Published.
