# Keep the Sources; Let the Summary Regenerate

Source: https://lowob.com/research/keep-the-sources-let-the-summary-regenerate/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-09-03
Updated: 2026-12-23
Function: Strategy

> Summary: A generated summary must never be the only surviving copy of a decision. Every summary is a lossy compression made by one model on one day.

A generated summary must never be the only surviving copy of a decision. Every one is a lossy compression made by one model on one day, and research shows what gets lost. A 2025 study found model summaries of scientific papers were nearly five times more likely than expert summaries to turn hedged findings into broad generalizations. So treat provenance as the asset and the summary as a view of it, which means keeping immutable sources, versioning every summary with the model and prompt that made it, and regenerating when models improve.

It's tempting to design around storing what's useful, so each interaction becomes a clean summary, tagged and embedded, while the raw notes, transcripts and documents get thrown out or left in some other system with a different retention policy. Within a year the summaries can be all that's left, without anyone having decided that on purpose. Some of it is built into the tools. Granola, the top pick in the review of [AI notetakers for decision capture](https://lowob.com/research/top-5-ai-notetakers-for-decision-capture/), deletes the audio after transcription on every plan, so the transcript is the closest thing to a source you have left to protect.

## Why that is dangerous

Every summary is a compression made with a particular model, prompt and set of assumptions, which keeps what that model judged important and drops the rest. What it dropped is often a hedge, a caveat, a minority view or the exact wording of a commitment, and those are precisely the things a later dispute turns on.

The evidence on what gets dropped is specific. Uwe Peters and Benjamin Chin-Yee had 10 large language models produce 4,900 summaries of scientific abstracts and articles, in tests run in early 2024 and March 2025, for a paper published in *Royal Society Open Science* in 2025. Model summaries were "nearly five times more likely to contain broad generalizations" than expert summaries of the same articles. Some models overgeneralized in 26% to 73% of cases, while Claude models did not differ significantly from the originals. Newer models tended to do worse than older ones, and prompting for accuracy roughly doubled the odds of a generalized conclusion.

The older problem is content that was never there. Maynez and colleagues reported at ACL 2020 that human annotators found "substantial amounts of hallucinated content in all model generated summaries" they evaluated. Models have improved since, but the failure hasn't disappeared, and Stanford researchers found retrieval-backed legal research tools still gave incorrect information in more than 17% of queries in 2024. The explainer on [AI hallucination](https://lowob.com/research/what-is-ai-hallucination/) covers the causes.

| What a summary tends to lose | Why a later review needs it |
| --- | --- |
| Hedges and qualifiers | "Likely in this segment" becomes "works" |
| Minority views and dissent | The objection that turned out right disappears |
| Exact wording of a commitment | Disputes turn on what was actually promised |
| Who said what | Accountability and a person to ask |
| What was left undecided | Open questions read as settled |

> When someone challenges a decision, you don't want to be left defending what a model once wrote about what happened.

## Summaries of summaries drift further

Summaries often get summarized again, so a meeting summary feeds a weekly digest, which feeds a quarterly review, and each step compresses the one before. Model training has a related, documented effect. Shumailov and colleagues showed in Nature in 2024 that models trained on model-generated data lose the rare, low-probability parts of the original distribution and produce a narrower range of output, which they called model collapse. A chain of summaries isn't model training, but the mechanism rhymes, since each pass keeps the typical and drops the unusual, and the unusual is often what mattered.

If a regulator, an auditor, a counterparty or a new owner challenges a decision eighteen months later and only the summaries were kept, there's nothing to go back to. And models change. A summary written in 2026 reflects a 2026 model's sense of what mattered, and in 2028 you'll likely have a better model with nothing for it to read.

## The rule

Keep immutable source snapshots, each with a retrieval timestamp, its origin, and who verified it if anyone did. Then treat every summary as a view you can regenerate from those sources, versioned with the model and prompt that produced it.

| Object | Mutable | Stored with it |
| --- | --- | --- |
| Source snapshot (transcript, email, document) | No | Timestamp, origin, verifier, retention basis |
| Summary | Replaced, never edited | Model, prompt version, date, links to sources |
| Decision record | Superseded, never edited | Links to the sources and summaries it relied on |
| Tombstone | No | What was deleted, when, why, under which obligation, dependants |

That makes three things easy. You can regenerate the summaries when the model improves, open the sources when a decision is challenged, and, when two summaries disagree, check whether they came from different sources or different models. [Supersede, never overwrite](https://lowob.com/research/supersede-never-overwrite/) sets out the same principle, that a changed view is a new record and not an edit.

## The one hard case: deletion

Immutability runs into obligations to delete, such as privacy requests, retention limits and the end of a client relationship. Under Article 17 of the GDPR, a controller must erase personal data "without undue delay" where one of the listed grounds applies, though the duty doesn't apply where processing is needed for a legal obligation or for legal claims. Those exceptions are for lawyers to apply, case by case, and a system shouldn't assume them.

Handle this out in the open. Deleting a source should leave a tombstone that says what was deleted, when, why, under which obligation, and which summaries and decisions depended on it. Those dependent records then get marked as resting on removed evidence, which is honest, auditable, and much better than a summary that silently outlives its source. If a summary or record repeats the deleted personal data, that copy may need erasing too, so ask counsel. The explainer on [zero data retention](https://lowob.com/research/what-is-zero-data-retention/) covers the vendor side of retention.

## The economics

Storing text is cheap, but reconstructing why a decision was made a year and a half ago, from people who've moved on and a summary nobody trusts, isn't. In **lowob**'s view, keeping sources is usually the cheaper side of that trade. If you're sitting on a heavy pile of documents or a lot of audio, price the storage, access control and legal review before you assume so. Where regulation applies, keeping records isn't optional anyway, since the EU AI Act requires deployers of high-risk systems to keep automatically generated logs for at least six months once those obligations apply.

## In practice

Store raw sources immutably with timestamp, origin and verifier, and version every summary with the model and prompt that produced it, linked to its sources. When you change models, regenerate the summaries and compare old with new for drift, paying particular attention to dropped qualifiers.

Work with legal and compliance to design deletion as tombstones that flag dependent records.

**What would prove this wrong:** evidence that stores holding only summaries resolve later disputes and reviews as reliably as ones backed by sources. If compression loses nothing that matters, keeping sources is just overhead.

## What lowob would do

- **Check what your summaries drop.** Read a few against their transcripts and look for missing caveats, since model summaries of scientific papers were nearly five times more likely than expert ones to overgeneralize, though results varied a lot by model.
- **Keep sources immutable.** Every snapshot gets a timestamp, origin and verifier.
- **Version every summary.** Record the model, prompt and links to sources, and regenerate when models change.
- **Delete with a tombstone.** Flag every summary and decision that rested on the source you removed.

## Common questions

### Should I keep raw meeting transcripts if I have AI summaries?

Yes, where the law allows. A summary keeps what one model judged important and drops the rest, which is often the caveat or exact wording a later dispute depends on. So keep immutable sources and treat summaries as views you can regenerate.

### Do AI summaries leave out important details?

Often, yes. A 2025 study of 4,900 summaries from 10 models found they were nearly five times more likely than expert summaries to turn qualified findings into broad generalizations, and asking for accuracy made it worse. The texts were scientific papers and results varied by model, with Claude models not differing significantly from the originals, so check your own notetaker against a few transcripts.

### How do you reconcile keeping sources with data deletion obligations?

Have every deleted source leave a tombstone recording what was deleted, when, why and under which obligation, and mark the summaries and decisions that depended on it as resting on removed evidence.

### What should be stored alongside an AI-generated summary?

Store the model and prompt version that produced it, the date, and links to the source snapshots it was made from.

## Sources and notes

- [Peters and Chin-Yee, Generalization Bias in Large Language Model Summarization of Scientific Research](https://arxiv.org/pdf/2504.00025), 2025. Academic paper (penultimate draft for *Royal Society Open Science*); the texts were scientific, so read across to business records with care.
- [Maynez et al., On Faithfulness and Factuality in Abstractive Summarization](https://aclanthology.org/2020.acl-main.173), ACL 2020. Academic paper; models tested predate current LLMs.
- [Shumailov et al., AI models collapse when trained on recursively generated data](https://ideas.repec.org/a/nat/nature/v631y2024i8022d10.1038_s41586-024-07566-y.html), *Nature* 631, July 2024. Academic paper on model training; applied here by analogy.
- [Stanford HAI, AI on Trial: Legal Models Hallucinate in 1 out of 6 (or More) Benchmarking Queries](https://hai.stanford.edu/news/ai-trial-legal-models-hallucinate-1-out-6-or-more-benchmarking-queries), May 2024. Academic study of commercial legal tools; products have changed since.
- [UK legislation.gov.uk, GDPR Article 17: Right to erasure](https://www.legislation.gov.uk/eur/2016/679/article/17/adopted/data.htm), text as adopted 2016. Official text; national implementation and later amendments apply.
- [EU AI Act Service Desk, Article 26](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-26), consolidated text as of July 27, 2026. Official Commission resource; high-risk systems only.
- The object table and tombstone design are **lowob**'s working method; take legal advice on retention.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Keep the Sources; Let the Summary Regenerate. **lowob**. Published September 3, 2026, updated December 23, 2026. [https://lowob.com/research/keep-the-sources-let-the-summary-regenerate/](https://lowob.com/research/keep-the-sources-let-the-summary-regenerate/)

BibTeX

```
@online{lowob2026keepthesourcesletthesumm,
  author  = {{lowob RESEARCH}},
  title   = {Keep the Sources; Let the Summary Regenerate},
  organization = {lowob},
  date    = {2026-09-03},
  urldate = {2026-09-03},
  url     = {https://lowob.com/research/keep-the-sources-let-the-summary-regenerate/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected what the notetaker review shows about sources, using how Granola handles audio.
- Sep 3, 2026: First published.

## Next move

Find out where the transcripts behind last quarter's three biggest decisions live now, and what retention policy they're under. If only the summaries survive, change the notetaker's retention settings this week and start versioning summaries with the model and prompt.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
