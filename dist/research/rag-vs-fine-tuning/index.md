# RAG vs Fine-Tuning: Which One Your Use Case Needs

Source: https://lowob.com/research/rag-vs-fine-tuning/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-10-06
Updated: 2026-12-23
Function: Strategy

> Summary: RAG gives a model your documents at answer time; fine-tuning retrains it to behave differently. Use RAG for knowledge, fine-tuning for consistent behavior.

Retrieval-augmented generation (RAG) gives a model relevant passages from your own documents at the moment it answers. Fine-tuning further trains the model on your examples so that it behaves differently every time. So RAG is the tool for knowledge, meaning facts, prices, policies and anything that changes, while fine-tuning is the tool for behavior, like format, tone and consistency on a narrow, repeated task. Most commercial use cases need RAG first, and many never need fine-tuning at all.

## What the two terms mean

RAG is a retrieval step placed in front of the model. When a question comes in, a search system finds the most relevant passages in an approved set of documents, and those passages go into the prompt alongside the question. The model answers from what it was handed and can point to the source. The explainer on [retrieval-augmented generation](https://lowob.com/research/what-is-retrieval-augmented-generation/) covers the mechanics.

Fine-tuning is further training. You give the model hundreds or thousands of example inputs with the outputs you want, and the training run adjusts its weights. OpenAI's documentation, as **lowob** read it in November 2026, listed supervised fine-tuning, which learns from examples of correct responses, and direct preference optimization, which learns from pairs of better and worse responses. The result is a new model version that behaves differently without being told to in every prompt.

OpenAI's guide to optimizing accuracy puts the difference most cleanly. It says you optimize context when the model lacks knowledge, because it is out of date or the information is proprietary, and you optimize the model when results are inconsistent, the formatting is wrong, or the tone and reasoning drift. The guide also notes that the two "stack" rather than compete.

| Dimension | RAG | Fine-tuning |
| --- | --- | --- |
| What it changes | What the model reads at answer time | How the model behaves, through its weights |
| Best for | Facts, policies, prices, account history | Format, tone, a narrow task done the same way each time |
| Keeping it current | Re-index the changed document | Run a new training job |
| Showing its source | Can cite the passage it used | Cannot point to where a learned fact came from |
| Access control | Retrieval can filter by the user's permissions | What the model learned is available to every user of that model |
| Typical failure | Retrieves the wrong or a stale passage | States an outdated fact with full confidence |
| Place in the brain loop | Wiring | Reasoning |

## What the evidence says

The research points in one direction on knowledge. Ovadia, Brief, Mishaeli and Elisha compared unsupervised fine-tuning with RAG on knowledge-intensive tasks across several subjects. Fine-tuning gave some improvement, but RAG "consistently outperforms it, both for existing knowledge encountered during training and entirely new knowledge."

The agriculture study by Balaguer and colleagues is the strongest case for using both. Testing Llama 2 13B, GPT-3.5 and GPT-4, they reported that fine-tuning raised accuracy by over 6 percentage points and RAG added about 5 more. Farming is a domain with stable knowledge and a large, curated question set, though, and few commercial teams have either.

Vendor guidance adds the practical case for fine-tuning: more consistent formatting, shorter prompts that save tokens at scale, and the option to train "a smaller, cheaper, faster model" for one task. You can't do that through OpenAI's self-serve API anymore, though. It closed to organizations new to fine-tuning on May 7, 2026 and shut on December 15, 2026, and existing tuned models only run until their base models are retired ([OpenAI](https://developers.openai.com/api/docs/deprecations)). The technique is still available elsewhere, such as on open-weight models, so check that your provider offers it before you plan a project around it.

## Which to choose

If the answer depends on facts in your documents or systems, use retrieval. If it's only the shape of the output that's wrong, try better prompts and examples first, and then consider fine-tuning.

| Use case | Start with | Why |
| --- | --- | --- |
| Answer questions from the policy library or product documentation | RAG | Knowledge that changes, and answers need a citation |
| Brief a seller before a call from CRM, email and tickets | RAG with [permission-aware retrieval](https://lowob.com/research/what-is-permission-aware-retrieval/) | Different users may see different records |
| Draft proposals in the house structure | Prompt and template | A good template usually fixes format without training |
| Classify thousands of inbound emails into a fixed taxonomy | Fine-tune a smaller model where your provider still offers it, if prompting is too slow or costly | Narrow, stable, high volume |
| Answer with current prices, discounts or terms | RAG from the system of record | Never put a price list in model weights |
| Match the firm's written tone across all outputs | Prompt with examples; fine-tune only if inconsistency persists | Behavior over knowledge |

Before anyone commissions a fine-tuning project, it's worth running through a short checklist:

- **Is the gap knowledge or behavior?** If the model gives wrong facts, fine-tuning is the wrong tool.
- **Has prompting been tried properly?** OpenAI notes that prompt engineering "may be all you need".
- **Is there a labeled set of good examples?** Fine-tuning learns from them, so without a solid set there is nothing to train on.
- **Will the facts change within a year?** If so, they belong in retrieval, where an update is a re-index.
- **Is there an evaluation set?** Both approaches need one, and the [long context vs RAG](https://lowob.com/research/long-context-vs-rag/) choice depends on it too.

## The lowob view

The enterprise brain is a loop made up of store, wiring, record, reasoning and learning. RAG sits in the wiring, where it connects the reasoning layer to the store at the moment of the question and can respect who's asking, while fine-tuning changes the reasoning layer itself. Both are legitimate, but neither is where a firm's knowledge should live.

Commercial facts like who owns an account, what was agreed, and which discount was approved and why can change from week to week. Those belong in the store and in the decision record, with an owner and a date, where they can be superseded rather than overwritten, whereas a fine-tuned model holds a frozen snapshot that nobody can audit line by line. The learning stage writes outcomes back to the record, so the next retrieval improves without retraining.

Rent the model and the retrieval tooling, but own the documents, the record and the evaluation set. As argued in [Why AI Memory Fails When the Data Is There](https://lowob.com/research/retrieval-is-not-the-bottleneck/), the harder problem is usually what the record contains, more than how the model reads it.

## What lowob would do

- **Knowledge goes to retrieval.** Facts that change belong in documents and records the model reads at answer time.
- **Behavior goes to prompts first.** Fine-tune only when a narrow task stays inconsistent after good prompting.
- **The evidence favors RAG for facts.** In the Ovadia study it beat fine-tuning on both existing and new knowledge, while the agriculture study found that each one helped.
- **Neither is the record.** Decisions, owners and outcomes need a home that both approaches can read.

## Common questions

### What is the difference between RAG and fine-tuning?

RAG retrieves relevant passages from your documents and gives them to the model when it answers, while fine-tuning retrains the model on examples so it behaves differently without being told each time.

### Is RAG better than fine-tuning?

For adding knowledge, the Ovadia study found RAG more effective. Fine-tuning can help when you want consistent format or tone, or have a narrow repeated task, and you can combine the two.

### Can you use RAG and fine-tuning together?

Yes. OpenAI describes the two as stacking, and a 2024 agriculture study found accuracy gains from each that added up.

## Sources and notes

- [OpenAI, Optimizing LLM accuracy](https://developers.openai.com/api/docs/guides/optimizing-llm-accuracy), accessed November 2026. Vendor guidance; source of the two-axis framing.
- [OpenAI, Model optimization](https://developers.openai.com/api/docs/guides/model-optimization), accessed November 2026. Vendor documentation; platform availability is subject to change and the page gives no fixed dates.
- [Ovadia, Brief, Mishaeli and Elisha, Fine-Tuning or Retrieval? Comparing Knowledge Injection in LLMs](https://arxiv.org/abs/2312.05934), arXiv, December 2023, revised January 2024. Academic preprint; tests unsupervised fine-tuning only.
- [Balaguer et al., RAG vs Fine-tuning: Pipelines, Tradeoffs, and a Case Study on Agriculture](https://arxiv.org/abs/2401.08406), arXiv, January 2024. Preprint; results are for one domain and the authors' own evaluation method.
- The decision table, checklist and brain-loop placement are **lowob**'s working method.

[OpenAI, Deprecations](https://developers.openai.com/api/docs/deprecations), read December 23, 2026. Vendor documentation and the source of the fine-tuning shutdown dates.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). RAG vs Fine-Tuning: Which One Your Use Case Needs. **lowob**. Published October 6, 2026, updated December 23, 2026. [https://lowob.com/research/rag-vs-fine-tuning/](https://lowob.com/research/rag-vs-fine-tuning/)

BibTeX

```
@online{lowob2026ragvsfinetuning,
  author  = {{lowob RESEARCH}},
  title   = {RAG vs Fine-Tuning: Which One Your Use Case Needs},
  organization = {lowob},
  date    = {2026-10-06},
  urldate = {2026-12-08},
  url     = {https://lowob.com/research/rag-vs-fine-tuning/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Sourced the dates OpenAI's self-serve fine-tuning closed and named the studies behind each claim.
- Oct 6, 2026: First published.

## Next move

Take the AI use case your team most wants and write one line for it that says whether the model is missing knowledge or getting the behavior wrong. If it's knowledge, list the documents and records it should read, and who owns each one.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
