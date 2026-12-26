# How to Write an RFP for an Enterprise Brain or Context Layer

Source: https://lowob.com/research/enterprise-brain-rfp-guide/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-29
Updated: 2026-12-23
Function: Strategy

> Summary: Most context-layer RFPs ask about features. Ask about permissions, provenance and conflicting sources instead. 30 questions and a scoring rubric.

**An RFP for an enterprise brain or context layer should test five things: permissions, provenance, conflicting sources, integration with your systems of record, and total cost.** Whether the answers are traceable and safe matters more than the feature list.

**IN SHORT:** RFPs for context layers, enterprise search and company brains often ask what the product does. It's better to ask what happens when it's wrong, which comes down to who could see what, where an answer came from, and what wins when two sources disagree.

## Key facts

|  |  |
| --- | --- |
| Areas to test | Permissions, provenance, conflicts, integration, cost |
| Questions below | 30 |
| Pilot before platform | One workflow, real users, 6 to 8 weeks |
| Scoring | Weighted rubric, permissions and provenance highest |

![Key facts: five areas to test (permissions, provenance, conflicts, integration, cost), 30 questions, a pilot on one workflow with real users for 6 to 8 weeks, and a weighted rubric with permissions and provenance highest](https://lowob.com/assets/research/visuals/enterprise-brain-rfp-guide-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the key facts in this piece.*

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
| --- | --- | --- |
| Permissions | 30% | Demonstrated on your test cases |
| Provenance | 25% | Every answer cites passage and version |
| Conflicts and quality | 20% | Source precedence configurable; eval on your data |
| Integration | 15% | Your top 3 systems native; MCP access |
| Cost and operation | 10% | Three-year cost within budget at 2x volume |

Here's how the weights play out on two made-up vendors, each scored from 0 to 10 in every area.

**Vendor A** has the better connectors and price: 5 on permissions, 5 on provenance, 7 on conflicts, 10 on integration and 10 on cost. A straight average gives it 7.4, but the weighted score is 6.7.

**Vendor B** is stronger on control: 9 on permissions, 8 on provenance, 7 on conflicts, 5 on integration and 5 on cost. Its straight average is only 6.8, and the weighted score is 7.4.

So the weights flip the result. Treat the permissions pass bar as a gate as well, and leave out any vendor that can't demonstrate it on your test cases, whatever it scores elsewhere. If your first workflow only uses documents everyone in the company can already see, permissions matter less, and it's fair to move some of that weight to integration before you publish the rubric.

## Common questions

### What's an enterprise brain?

It's a loop of store, wiring, decision record, reasoning and learning that people and AI agents draw on. A lot of it comes from records you already have, and the decision record is the part you write yourself.

### Should we start with a platform or a pilot?

Start with a pilot on one workflow with real users. If you send out an RFP for a whole-company platform before you've run one, there's a good chance you'll end up buying features nobody uses.

### Who should be on the evaluation team?

The workflow owner, security, data, a frontline user and someone who can judge cost over three years.

### What's the biggest red flag in a response?

Vague answers on permissions. If a vendor can't show you how a user who isn't allowed to see a document also can't see an answer built from it, stop there.

In this series · Enterprise brain

- [What Is a Company Brain?](https://lowob.com/research/company-brain/01-what-a-company-brain-is/) Definition hub
- [How Do You Record Why?](https://lowob.com/research/company-brain/13-capturing-reasoning/) Decision log template
- [Enterprise Brain vs Knowledge Base: What Is the Difference?](https://lowob.com/research/enterprise-brain-vs-knowledge-base/) Comparison
- [The RFP Nobody Can Answer Yet](https://lowob.com/research/the-rfp-nobody-can-answer-yet/) Analysis of current RFPs
- [Relationship Intelligence: When to Reach Out](https://lowob.com/research/company-brain/16-relationship-intelligence/) First thing to build

## Next move

Before you send an RFP, write down five questions that only your company's records can answer, along with the right answers, and make every vendor's pilot answer them. If the reasons behind your decisions aren't written down anywhere yet, start with [the decision log template](https://lowob.com/research/company-brain/13-capturing-reasoning/).

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [**lowob**: How do you record why a decision was made?](https://lowob.com/research/company-brain/13-capturing-reasoning/)
- [**lowob**: The RFP nobody can answer yet](https://lowob.com/research/the-rfp-nobody-can-answer-yet/)

The 30 questions, the weights, the pass bars and the 6 to 8 week pilot are **lowob**'s own working method. They aren't taken from an outside standard, so adjust them to your workflow. Last checked November 28, 2026. Written by **lowob** RESEARCH.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). How to Write an RFP for an Enterprise Brain or Context Layer. **lowob**. Published November 29, 2026, updated December 23, 2026. [https://lowob.com/research/enterprise-brain-rfp-guide/](https://lowob.com/research/enterprise-brain-rfp-guide/)

BibTeX

```
@online{lowob2026enterprisebrainrfpguide,
  author  = {{lowob RESEARCH}},
  title   = {How to Write an RFP for an Enterprise Brain or Context Layer},
  organization = {lowob},
  date    = {2026-11-29},
  urldate = {2026-11-29},
  url     = {https://lowob.com/research/enterprise-brain-rfp-guide/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Said that the questions and weights are lowob's own method, and added a worked scoring example.
- Nov 29, 2026: First published.
