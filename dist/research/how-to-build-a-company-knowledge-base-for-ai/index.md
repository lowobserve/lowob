# How to Build a Company Knowledge Base for AI

Source: https://lowob.com/research/how-to-build-a-company-knowledge-base-for-ai/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-16
Updated: 2026-12-23
Function: Strategy

> Summary: Build a company knowledge base for AI in seven steps: pick the questions, gather one authoritative copy, structure it, fix permissions, link decisions and test.

To build a company knowledge base for AI, choose one set of recurring questions, gather one authoritative copy of each source, remove duplicates and outdated versions, add owners, dates and metadata, fix permissions before rollout, and test answers against real questions before you widen the scope. Then link each policy to the decision record that explains it, because an assistant can retrieve a rule but can't tell why it changed unless someone recorded that.

In **lowob**'s model of the enterprise brain, which is a loop of store, wiring, record, reasoning and learning, a knowledge base is the store and part of the wiring. [The enterprise brain is a record, not a mind](https://lowob.com/research/company-brain/13-capturing-reasoning/) explains why you need the store but can't stop there. This guide is about building the store well, and where it has to connect to the record.

## What is a company knowledge base for AI?

It is a curated, permissioned set of authoritative documents that AI assistants and agents retrieve from to ground their answers. Unlike a file share, it has one current copy of each answer, an owner per source and usable metadata.

An [enterprise brain](https://lowob.com/research/enterprise-brain-vs-knowledge-base/) is wider: it also records what was decided, why, by whom and whether it worked.

## How do you build a company knowledge base for AI?

You build it in seven steps, and each one has a test that tells you when it's done.

| Step | What to do | Done when |
| --- | --- | --- |
| 1. Pick the questions | List 20 to 50 real questions one team asks every week | Each question has a named person who can judge a good answer |
| 2. Gather the sources | Find the document that answers each question, and its owner | Every question maps to at least one source with an owner |
| 3. Keep one authoritative copy | Archive duplicates and outdated versions; turn on versioning | A search for each topic returns one current document |
| 4. Structure for retrieval | Summary first, consistent headings, metadata such as product, segment, owner and review date | A reader can tell the topic, owner and date in the first lines |
| 5. Fix permissions first | Review who can see what before connecting an assistant | Restricted material is invisible to unauthorized users in ordinary search |
| 6. Link the decisions | Point each policy to the decision record that set it | Each policy shows what it replaced, when and why |
| 7. Test with real questions | Run the step 1 questions; score answers; fix the sources and leave the prompts alone | An agreed share of answers is correct, current and cited |

Do steps 3 and 5 before you connect any assistant, because an assistant amplifies whatever disorder is already in the store.

## Which questions should a knowledge base answer first?

Start with the questions a team asks every week, where the answers are documented and only change now and then. On the commercial line, that means pricing rules, approved product claims, discount policy and partner terms.

If you start narrow, the test stays honest, and 20 questions with a named judge will give you a measurable pass rate within days. [Where Judgment Arrives First](https://lowob.com/research/where-judgment-arrives-first/) goes into why commercial decisions make the best first scope, since they come up every week and you can see how they turned out within a quarter.

## How do you prepare documents so AI can use them?

Keep one current copy, put a summary first, use consistent headings and add metadata.

Microsoft gets specific about this in its guidance for Employee Self-Service agents, updated November 3, 2026. "A concise summary helps large language models (LLMs) quickly understand the main topic, purpose, and intended audience." "Consistent use of header styles (H1, H2, and so on) reduces confusion for both AI and human readers." It calls metadata "a proven best practice for improving both the accuracy and completeness of LLM responses." It also recommends versioning so "only the latest approved version is visible," and archiving duplicates so "only one authoritative copy exists."

How retrieval is designed matters as much as the documents themselves. Anthropic reported on September 19, 2024 that adding a short explanatory context to the front of each chunk before indexing, which it calls contextual retrieval, cut how often the right passage was missing from the top 20 results by 49% when combined with keyword search, and by 67% with reranking, in its own evaluations. The same post noted that if your knowledge base is under 200,000 tokens, about 500 pages, you may not need retrieval at all, since the whole thing can go in the prompt.

Anthropic's September 29, 2025 context engineering guidance gives another reason to keep things lean. The advice is to aim for "the smallest possible set of high-signal tokens," because recall degrades as context fills.

## How do you keep permissions intact?

Start by fixing access in your source systems, which is where the assistant inherits it from. Microsoft describes Copilot as "grounding responses in the data users already have permission to access."

That design moves the risk. A folder someone overshared by mistake used to be hard to find, and an assistant will now find it on request. Microsoft's deployment guidance for Copilot with SharePoint Advanced Management, published November 11, 2026, starts with identifying high-risk sites and files and remediating oversharing before rollout. The [permission-aware retrieval explainer](https://lowob.com/research/what-is-permission-aware-retrieval/) covers how the access check works, and [The permission problem](https://lowob.com/research/the-permission-problem-when-commercial-context-leaks/) deals with commercial material in particular.

## How do you keep the knowledge base current?

Give every source an owner and a review date, and let day-to-day use drive the improvements.

The Consortium for Service Innovation's Knowledge-Centered Service (KCS) v6 guide improves knowledge "based on demand and usage with the concept 'reuse is review.'" Its techniques include "Search Early Search Often" and "Flag It or Fix It": whoever finds an article wrong either corrects it or flags it.

You can edit an article to keep it current, but you shouldn't do that to a decision. When a pricing rule changes, the article gets updated and a new [decision record](https://lowob.com/research/what-is-a-decision-record/) supersedes the old one, with the reason and the trigger. [Supersede, never overwrite](https://lowob.com/research/supersede-never-overwrite/) sets out the rule.

## How do you test a knowledge base for AI?

Run the step 1 questions and score each answer on whether it's correct, current and cited. When something fails, fix it in the sources, and don't lean on prompt tweaks, which only hide the failure.

Be careful about reading too much into small changes in the score. With 20 questions, each one is worth 5 points of your pass rate, so going from 80% to 85% is a single answer. With 50 questions each one is worth 2 points, which is a good reason to add more once the first 20 are working.

Include questions whose answer changed recently, questions where sources conflict and at least one the knowledge base should decline. The MemTrace benchmark, posted to arXiv on June 15, 2026, found memory systems failed mostly through "evidence use, not retrieval," so a test that only checks whether the right document was found will miss the commonest failure. Gartner's February 26, 2025 release, based on a July 2024 survey of 1,203 data management leaders, treats AI-ready data as an ongoing practice, so test on a schedule, well beyond launch.

## What lowob would do

- **Start with real questions.** Get between 20 and 50 of them, with a named judge, before you index anything.
- **One authoritative copy.** Turn versioning on, archive the duplicates and put an owner and a review date on every source.
- **Permissions before rollout.** Every sharing mistake you have gets inherited by the assistant.
- **Link policies to decisions.** Edit the article when something changes, but supersede the decision record.

## Common questions

### How do I build a knowledge base for AI?

Choose 20 to 50 recurring questions from one team, find the source that answers each and its owner, keep one current copy with versioning, add a summary, headings and metadata, fix permissions, and test answers against the questions. Link each policy to the decision record that set it, so the assistant can explain changes as well as state rules.

### What is the best format for documents in an AI knowledge base?

The best format is a document that starts with a short summary, uses consistent headings, carries metadata such as owner, product and review date, and exists as one authoritative copy. Microsoft's November 2026 guidance for SharePoint recommends exactly these, and advises keeping tables simple. Microsoft also notes its agent can't read content in list-based accordion web parts, so check that your page elements are readable.

### Do I need RAG for a company knowledge base?

Not always. Anthropic noted in September 2024 that a knowledge base under 200,000 tokens, about 500 pages, can sometimes be placed in the prompt whole, with prompt caching to reduce cost. Larger collections need retrieval, and techniques such as adding context to each chunk and reranking results reduced retrieval failures substantially on Anthropic's tests.

### How do you stop an AI assistant from exposing confidential documents?

Fix access in the source systems before connecting it. Assistants such as Microsoft 365 Copilot answer from data the user already has permission to see, so a folder overshared by mistake becomes visible on request. Review high-risk sites and files, remove broad sharing, label sensitive material, and check that restricted content stays invisible to unauthorized users.

### How often should an AI knowledge base be updated?

Update the content continuously, and test it on a schedule. Give every source an owner and a review date, apply expiry policies and follow the KCS principle that reuse is review, meaning whoever finds an article wrong fixes it or flags it. Then re-run your test questions monthly, and after any policy change, to catch answers that have gone stale.

## Sources and notes

- [Microsoft Learn, Optimizing SharePoint content for Employee Self-Service agents](https://learn.microsoft.com/microsoft-365/copilot/employee-self-service/optimization-sharepoint), updated November 3, 2026. Vendor documentation for Microsoft products.
- [Microsoft Learn, Get ready for Microsoft 365 Copilot and agents with SharePoint Advanced Management](https://learn.microsoft.com/sharepoint/sharepoint-copilot-best-practices), published November 11, 2026. Vendor deployment guidance.
- [Anthropic, Introducing Contextual Retrieval](https://anthropic.com/research/contextual-retrieval), September 19, 2024. Vendor engineering post; results from the authors' own evaluations.
- [Anthropic, Effective context engineering for AI agents](https://anthropic.com/engineering/effective-context-engineering-for-ai-agents), September 29, 2025. Vendor engineering guidance.
- [Consortium for Service Innovation, KCS v6 Practices Guide, Section 2: The KCS Practices](https://library.serviceinnovation.org/KCS/KCS_v6/KCS_v6_Practices_Guide/030), first published February 2018, modified March 2026. Practitioner standard.
- [Gartner, Lack of AI-Ready Data Puts AI Projects at Risk](https://www.gartner.com/en/newsroom/press-releases/2025-02-26-lack-of-ai-ready-data-puts-ai-projects-at-risk), February 26, 2025. Analyst survey and forecast.
- [Long et al., MemTrace: Probing What Final Accuracy Misses in Long-Term Memory](https://arxiv.org/abs/2606.17328), arXiv, June 15, 2026. Research preprint.
- The seven-step checklist, the question-first scope and the test design are **lowob**'s working method.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). How to Build a Company Knowledge Base for AI. **lowob**. Published November 16, 2026, updated December 23, 2026. [https://lowob.com/research/how-to-build-a-company-knowledge-base-for-ai/](https://lowob.com/research/how-to-build-a-company-knowledge-base-for-ai/)

BibTeX

```
@online{lowob2026howtobuildacompanyknowle,
  author  = {{lowob RESEARCH}},
  title   = {How to Build a Company Knowledge Base for AI},
  organization = {lowob},
  date    = {2026-11-16},
  urldate = {2026-11-16},
  url     = {https://lowob.com/research/how-to-build-a-company-knowledge-base-for-ai/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added how much one answer moves the pass rate when you test with 20 or 50 questions.
- Nov 16, 2026: First published.

## Next move

Ask one team for the 20 questions they answer every week, and find the single current document that answers each one. Wherever there's no document, or more than one, you've found your first fixes.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
