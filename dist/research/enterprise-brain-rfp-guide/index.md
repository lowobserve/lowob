# How to Write an RFP for an Enterprise Brain or Context Layer

Source: https://lowob.com/research/enterprise-brain-rfp-guide/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-11-29
Updated: 2026-12-08
Function: Strategy

> Summary: Most context-layer RFPs ask about features. Ask about permissions, provenance and conflicting sources instead. 30 questions and a scoring rubric.

<section id="answer">

**An RFP for an enterprise brain or context layer should test five things: permissions, provenance, conflicting sources, integration with your systems of record, and total cost.** Feature lists matter less than whether the answers are traceable and safe.

</section>

**IN SHORT:** RFPs for context layers, enterprise search and company brains are getting more common. Most ask what the product does. The better question is what happens when it's wrong: who could see what, where an answer came from, and what wins when two sources disagree.

## Key facts

| | |
|---|---|
| Areas to test | Permissions, provenance, conflicts, integration, cost |
| Questions below | 30 |
| Pilot before platform | One workflow, real users, 6 to 8 weeks |
| Scoring | Weighted rubric, permissions and provenance highest |

![Key numbers: Permissions, provenance, conflicts, integration, cost; 30; One workflow, real users, 6 to 8 weeks; Weighted rubric, permissions and provenance highest](https://lowob.com/assets/research/visuals/enterprise-brain-rfp-guide-at-a-glance.svg)

*Chart: **lowob** RESEARCH. Source: the key facts in this piece.* [Link to this chart](#figure-1)

## RFP structure

1. **Context.** The workflow you're starting with, its users and the decisions it supports.
2. **Sources.** Systems of record in scope, their volumes and who owns them.
3. **Requirements.** The 30 questions below.
4. **Pilot design.** Scope, success measures, timeline.
5. **Commercials.** Pricing model, three-year cost, exit terms.
6. **Evaluation.** The rubric, published to vendors.

## The questions

### Permissions (7)

1. How do source permissions carry through to retrieved passages and generated answers?
2. How quickly does a permission change in the source take effect?
3. How do you handle documents shared by link?
4. Can an answer combine sources a user can see with ones they can't?
5. What do admins see that users don't, and is it logged?
6. How do you test permission enforcement, and can we run those tests?
7. What happened in your last permission-related incident?

### Provenance (6)

8. Does every answer cite the exact sources and passages used?
9. Can a user open the source at the cited location?
10. Do you store which version of a source an answer used?
11. Can we export a record of an answer with its sources for audit?
12. How do you show confidence or uncertainty?
13. How do you treat sources that have been superseded?

### Conflicts and quality (6)

14. When two sources disagree, what decides which wins?
15. Can we set source precedence (system of record over a slide deck)?
16. How are stale documents detected and down-weighted?
17. How do you evaluate answer quality, and can we see results on our data?
18. How do users flag a wrong answer, and what happens next?
19. How do you prevent prompt injection from content inside our documents?

### Integration (6)

20. Which of our systems have native connectors, and which need building?
21. Do you support MCP for agents to query the layer?
22. Can our own agents write decisions or outcomes back?
23. Where is data stored, and can we choose the region?
24. What's indexed, what's fetched live, and what's retained?
25. What does an exit look like: what do we get back, in what format?

### Cost and operation (5)

26. What's the pricing unit: seats, queries, documents, credits?
27. What's the three-year cost at our volumes, including overages?
28. Which model providers do you use, and how do you handle their retirements?
29. Who on our side needs to maintain it, and how many hours a month?
30. Which reference customer runs the workflow we're piloting?

## Scoring rubric

| Area | Weight | Pass bar |
|---|---|---|
| Permissions | 30% | Demonstrated on your test cases |
| Provenance | 25% | Every answer cites passage and version |
| Conflicts and quality | 20% | Source precedence configurable; eval on your data |
| Integration | 15% | Your top 3 systems native; MCP access |
| Cost and operation | 10% | Three-year cost within budget at 2x volume |

## Common questions

### What's an enterprise brain?

A permission-aware layer of company knowledge, decisions and context that people and AI agents draw on. It's built from records you already have. Nobody needs to buy a separate mind.

### Should we start with a platform or a pilot?

A pilot on one workflow with real users. An RFP for a whole-company platform before a pilot usually buys features nobody uses.

### Who should be on the evaluation team?

The workflow owner, security, data, a frontline user and someone who can judge cost over three years.

### What's the biggest red flag in a response?

Vague answers on permissions. If a vendor can't show how a user who can't see a document also can't see an answer built from it, stop there.

In this series · Enterprise brain

- [What Is an Enterprise Brain?](https://lowob.com/research/company-brain/01-what-a-company-brain-is/) Definition hub
- [The Enterprise Brain Is a Record](https://lowob.com/research/company-brain/13-capturing-reasoning/) Argument: record, not mind
- [Enterprise Brain vs Knowledge Base: What Is the Difference?](https://lowob.com/research/enterprise-brain-vs-knowledge-base/) Comparison
- [The RFP Nobody Can Answer Yet](https://lowob.com/research/the-rfp-nobody-can-answer-yet/) Analysis of current RFPs
- [Why the Brain Starts at the Commercial Line](https://lowob.com/research/company-brain/16-relationship-intelligence/) Where to start

## Next move

Before you send an RFP, write five questions only your company's records can answer, and the right answers. Make every vendor's pilot answer them. For the wider argument, read [the enterprise brain is a record, not a mind](https://lowob.com/research/company-brain/13-capturing-reasoning/).

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)

[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [lowob: The enterprise brain is a record, not a mind](https://lowob.com/research/company-brain/13-capturing-reasoning/)
- [lowob: The RFP nobody can answer yet](https://lowob.com/research/the-rfp-nobody-can-answer-yet/)

*Last checked November 28, 2026. Written by Chris Wells, **lowob**.*

## Changelog

- Nov 29, 2026: First published.
