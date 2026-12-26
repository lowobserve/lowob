# What Is a Knowledge Base for AI?

Source: https://lowob.com/research/what-is-a-knowledge-base-for-ai/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-24
Function: Strategy

> Summary: A knowledge base for AI is a curated set of company content an assistant can search and cite. What it is, what it needs, and how it differs from RAG.

**A knowledge base for AI is a curated, owned set of a company's content, such as policies, product facts and past answers, organized so that an AI assistant can search it and cite it.** The content is the knowledge base, while RAG, embeddings and search are the machinery that reads it. A good one has named owners, a review date on each page, one current version of each fact, and clear access rules. A pile of old documents is not a knowledge base.

**IN SHORT:** A knowledge base for AI is the checked, owned set of company content an assistant looks things up in. Who keeps each page true matters more than which software you use.

## Key facts

| Field | Value |
| --- | --- |
| Term | Knowledge base (for AI) |
| Also called | Company knowledge base, AI knowledge base, knowledge source, grounding data |
| Created by | No creator. The origin of the term "knowledge base" is not confirmed as of December 20, 2026 |
| First released | Not confirmed |
| Current version | Not versioned |
| Standard body | None |
| Key parts | Content, owners, review dates, access rules, a search method |
| Related terms | RAG, semantic search, embeddings, llms.txt, enterprise brain, knowledge graph, system of record |
| Checked | December 20, 2026 |

## What is a knowledge base for AI?

It's the content an assistant answers from. Say a support team lists its 60 most common questions and the one correct answer to each, with an owner and a review date. An AI assistant answers customers from that set and links the page, and when an answer is wrong, the owner fixes the page, so the fix reaches every future answer.

This page only defines the term. If you want the how-to, read [how to build a company knowledge base for AI](https://lowob.com/research/how-to-build-a-company-knowledge-base-for-ai/), and for the wider idea there's [enterprise brain vs knowledge base](https://lowob.com/research/enterprise-brain-vs-knowledge-base/).

![Collect content, name an owner for each page, add a review date, make it searchable, let the assistant answer and cite from it, and turn wrong answers into corrections at the source.](https://lowob.com/assets/research/visuals/what-is-a-knowledge-base-for-ai-2.svg)

A knowledge base only works if someone owns it

Text version of this visual

1. Source: Collect the content: Policies, product facts, past answers.
2. Person: Name an owner per page: Who corrects it.
3. Agent step: Add a review date: Stale pages come out.
4. Tool call: Make it searchable: Embeddings and keyword search.
5. Agent: The assistant answers and cites: From this content only.
6. Agent step: Wrong answers become fixes: Corrected at the source.

The loop at the end is the point. Wrong answers get fixed at the source, not patched in the chat.

## What does it contain?

It holds policies, product facts, past answers, and the pages people already write to help customers or staff. "Knowledge base" meant a help center or wiki long before AI, and in AI it's also a product label, for example a feature that stores files for retrieval. Here **lowob** uses the first sentence's meaning, which is the content and its upkeep and not a feature.

## What makes one good?

A good one comes down to four things, and none of them is software.

- **Named owners.** You want one person or role per page, and one editor for the whole set.
- **A review date.** Once a page is past its date, it comes out or gets checked.
- **One current version of each fact.** When pages conflict, the assistant can pick the wrong one.
- **Clear access rules.** Decide who may see what before the assistant can search it.

Freshness matters more than size, so start with the 50 to 100 questions people ask most across the company, or 20 to 50 if it's for one team. Here's a page template to copy:

```
Title: one question or topic
Answer: the current answer, in plain words
Owner: name or role
Last reviewed: date
Applies to: product or customer type
Do not use when: exceptions
Source: link to the policy or system of record
```

## How is it different from RAG, a wiki and a knowledge graph?

| Often confused with | The difference |
| --- | --- |
| RAG | The knowledge base is the content. RAG is a method for answering from it. You can run RAG over documents that aren't a managed knowledge base, but expect it to repeat whatever is stale or conflicting in them |
| A wiki | A wiki can be a knowledge base if its pages have owners and dates and conflicts are settled |
| A knowledge graph | A knowledge base holds documents and answers written for people. A knowledge graph stores facts as linked entities and relationships |
| A file dump | A pile of documents has no owners or dates, and a knowledge base does |

For the method that reads it, see [what is retrieval-augmented generation?](https://lowob.com/research/what-is-retrieval-augmented-generation/) and [what is semantic search?](https://lowob.com/research/what-is-semantic-search/) For the other structure, see [what is a knowledge graph?](https://lowob.com/research/what-is-a-knowledge-graph/) And where a fact has an official source, link to it, which is covered in [what is a system of record?](https://lowob.com/research/what-is-a-system-of-record/)

You may not need retrieval at the start. Take the 60 support questions above and say each answer runs to 150 words. That's 9,000 words, or about 12,000 tokens at OpenAI's rule of thumb of 75 words per 100 tokens. Anthropic said in September 2024 that a knowledge base under 200,000 tokens, about 500 pages, can sometimes go in the prompt whole ([how to build one](https://lowob.com/research/how-to-build-a-company-knowledge-base-for-ai/) has the source). So a first set that size fits with plenty of room, and you can spend the time on the answers. Search starts to make sense once the set outgrows the prompt, or once some people aren't allowed to see some of the pages.

## Where did the idea come from?

The term "knowledge base" is older than current AI, and this page doesn't date its origin. What can be dated is the method that made it practical for AI.

| Date | Milestone | Source |
| --- | --- | --- |
| May 22, 2020 | Lewis et al. publish the RAG paper, the method that lets a model answer from a document source | [arXiv](https://arxiv.org/abs/2005.11401) |
| Sep 3, 2024 | Jeremy Howard proposes llms.txt, a file that points AI tools to a site's key content | [Answer.AI, the original proposal](https://www.answer.ai/posts/2024-09-03-llmstxt) |

Right now teams build knowledge bases for AI from help docs, policies and past tickets. The hard part is ownership and freshness, because a stale page gives a stale answer.

## How do you keep it fresh and safe?

Give every page an owner and a review date, and put the review on someone's calendar. When an answer is wrong, correct it at the source. Decide access rules before the assistant searches anything, so it can't cite a page the person asking shouldn't see. You don't need new software to start, and a wiki you already have will do if the pages have owners and dates.

## What lowob would do

Pick your 60 most common questions and write one current answer for each, with an owner and a review date, using the template above. Then point an assistant at that set and nothing else, and check ten of its answers against the pages. Only add the next batch once those ten hold up. A small set that's right beats a large one you can't trust.

## Common questions

### What is a knowledge base for AI?

It's a curated, owned set of company content, such as policies, product facts and past answers, organized so an AI assistant can search it and cite it.

### What is the difference between a knowledge base and RAG?

The knowledge base is the content, and RAG is a method that retrieves from content and gives it to a model to write an answer. You can have a knowledge base without RAG.

### What makes a knowledge base good for AI?

It needs named owners, a review date on each page, one current version of every fact, clear access rules and plain wording. Freshness matters more than size.

### Is a knowledge base the same as a knowledge graph?

No. A knowledge base holds documents and answers written for people, while a knowledge graph stores facts as linked entities and relationships.

### How big should it be?

Start with the 50 to 100 questions people ask most across the company, or 20 to 50 if it's for one team.

### Who should own it?

A named owner per page, and one editor for the whole set.

### Can I use my wiki?

Yes, if pages have owners and dates and conflicts are resolved.

### Do I need new software?

Not to start. A wiki you already have will do if the pages have owners and dates.

In this series · AI terms

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Write down the ten questions your team answers most, put one owner's name next to each, and bring the list to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-what-is-a-knowledge-base-for-ai) Starts with a free one-hour consultation.

## Sources

- [Lewis et al., Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks](https://arxiv.org/abs/2005.11401), May 22, 2020, and [Answer.AI, the original llms.txt proposal](https://www.answer.ai/posts/2024-09-03-llmstxt), September 3, 2024
- Related on **lowob**: [What is llms.txt?](https://lowob.com/research/what-is-llms-txt/), [How to build a company knowledge base for AI](https://lowob.com/research/how-to-build-a-company-knowledge-base-for-ai/), [Enterprise brain vs knowledge base](https://lowob.com/research/enterprise-brain-vs-knowledge-base/)

Next move: book **lowob** SYNAPSE to connect your tools: [lowob.com/contact/?offer=synapse](https://lowob.com/contact/?offer=synapse).

*Checked December 20, 2026. By* ***lowob*** *RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is a Knowledge Base for AI?. **lowob**. Published December 20, 2026, updated December 24, 2026. [https://lowob.com/research/what-is-a-knowledge-base-for-ai/](https://lowob.com/research/what-is-a-knowledge-base-for-ai/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Added when a small knowledge base can skip retrieval, and separate starting sizes for a team and a company.
- December 20, 2026: First published.
