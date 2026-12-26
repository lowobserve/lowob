# What Is Synthetic Data?

Source: https://lowob.com/research/what-is-synthetic-data/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-01
Updated: 2026-12-23
Function: Strategy

> Summary: Synthetic data is artificial data generated to mirror the patterns of real data. Where it helps, where it can still expose people, where it misleads.

Synthetic data is artificial data produced by an algorithm so that it reproduces the statistical patterns of a real dataset without copying its records. People use it to test systems, to train models where real data is scarce or sensitive, and to share data more safely. It isn't automatically anonymous, though, and it's only as good as the real data and the method behind it.

## What synthetic data means

A generator learns the patterns of a real dataset, meaning its distributions, correlations and typical combinations of values, and then produces new records that follow those patterns. If the synthetic data is good, analysis run on it should give results close to analysis on the original. Partially synthetic data only replaces sensitive fields, while fully synthetic data replaces every field.

Large language models have added a second kind. Teams now use a model to write example emails, call transcripts or customer questions, either to test a system or to train another model. These are synthetic too, but they mostly mirror what the generating model has learned. If you prompt it with your own records, details from them can carry through, so check that output for personal data as well.

| Synthetic data is | Synthetic data is not |
| --- | --- |
| Generated records that follow real patterns | Real records with names removed |
| Useful where real data is scarce or restricted | Anonymous by default |
| As accurate as the source and the method allow | A source of facts about real customers |

## Where it helps

The ICO notes that synthetic data "can be a useful tool for training AI models in environments where you are not able to access large datasets", and treats it as one of several privacy-enhancing technologies. If you're on a commercial team, three uses are practical.

| Use | Example (illustrative) | Main caution |
| --- | --- | --- |
| Testing an agent before it touches live systems | A sandbox CRM filled with synthetic accounts and deals, to test a pipeline clerk's updates | Edge cases in real data may be missing |
| Training and demos | Synthetic call transcripts for onboarding or for a vendor demo | Generated text can sound plausible and be wrong |
| Sharing data with a partner or vendor | A synthetic version of a customer list for a scoping exercise | May still be personal data if records can be inferred |

Regulation now points to it as well. Article 4a of the EU AI Act, which the Digital Omnibus added, allows special categories of personal data to be processed for bias detection and correction only where that "cannot be effectively fulfilled by processing other data, including synthetic or anonymized data".

## Where it fails

### It can still identify people

As the ICO puts it, generating synthetic data from a customer database "may involve processing personal information", and the output may still be personal data. The ICO says the answer "depends on whether the personal information on which you model the synthetic data can be inferred from the synthetic data itself". The weak point is outliers, since a customer with an unusual profile can be reproduced closely enough to be recognized. The ICO suggests suppressing outliers or combining synthesis with differential privacy, and notes a trade-off, which is that the more useful the data is, the more likely it is to reveal someone. For some tasks, such as fraud detection that depends on outliers, there may be no acceptable balance.

### It can degrade models

Shumailov and colleagues, writing in Nature in July 2024, trained successive generations of models on data produced by the previous generation. The first thing to vanish was the tails of the original distribution (the rare cases), and the damage was lasting. They saw the effect in large language models and in simpler model types. The authors suggest that genuine human-generated data will become more valuable as generated text spreads.

For a business, the lesson is narrower than the headline. Using synthetic data to test or supplement is useful. But if it slowly replaces the real record and nobody checks it against outcomes, you lose exactly the unusual cases that matter most in selling, like the odd deal, the unexpected objection, or the client that behaves unlike the segment.

## How to use it safely

| Step | Why |
| --- | --- |
| Label synthetic data at source | So it never mixes with real records in the CRM or warehouse |
| Treat generation from personal data as processing | It needs a lawful basis and may need a DPIA (data protection impact assessment) |
| Check for re-identification on outliers | They are the most exposed records |
| Validate results on real data before acting | Synthetic patterns can differ from reality |
| Keep it out of training loops by default | Recursive use degrades quality |

**What to put in a test sandbox (illustrative).** Say you're filling a sandbox CRM with 50 accounts to try out an agent. Let the generator write about 40 ordinary ones and add the other 10 by hand, because unusual cases are what generated data can miss. Good ones to include are the same company entered twice under slightly different names, a deal whose close date has already passed, an account with no owner, a contact who's left, and a note that contradicts the field next to it. Write down what the agent should do with each of the 10 before you run it. If it handles the 40 and trips on the 10, you've found that out before it touched a live account. And if it passes all 50, it still needs a trial on real data with someone checking.

## The lowob view

Use synthetic data to test with, and keep it out of the record your team makes decisions from. It's a good way to try connectors, permissions and agents before they touch live accounts, which suits the narrow first agent **lowob** recommends (see [The First AI Agent Should Be Boring](https://lowob.com/research/the-first-ai-agent-should-be-boring/)). But it should never stand in for real decisions and outcomes, because an agent or a team can only learn from what actually happened, and that can't be generated.

## What lowob would do

- **Not automatically anonymous.** The ICO says it may be personal data if the source can be inferred.
- **Good for testing.** With a synthetic sandbox, you can trial an agent without live client data.
- **Bad as a replacement for reality.** Recursive training on generated data loses the rare cases first.
- **Label it.** Synthetic records must never mix with the real commercial record.

## Common questions

### What is synthetic data in simple terms?

It's artificial data that an algorithm generates to follow the same statistical patterns as real data, without copying the real records.

### Is synthetic data personal data under GDPR?

It can be. The ICO says it depends on whether the original personal information can be inferred from the synthetic data.

### What is model collapse?

It's the degradation you see when models are trained repeatedly on data generated by earlier models, and rare features of the original data disappear first.

### What is synthetic data used for in business?

Testing systems and agents, training models where real data is scarce or restricted, demonstrations, and sharing data with partners more safely.

## Sources and notes

- [ICO, Synthetic data](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-sharing/privacy-enhancing-technologies/what-pets-are-there/synthetic-data), September 10, 2025. UK regulator guidance; under review after the Data (Use and Access) Act 2025.
- [Shumailov et al., AI models collapse when trained on recursively generated data, Nature 631, 755 to 759](https://ideas.repec.org/a/nat/nature/v631y2024i8022d10.1038_s41586-024-07566-y.html), July 2024. Peer-reviewed research; bibliographic record, DOI 10.1038/s41586-024-07566-y.
- [European Commission AI Act Service Desk, Article 4a](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-4a), consolidated text as at July 27, 2026. Primary legal text; new article added by the Digital Omnibus.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is Synthetic Data?. **lowob**. Published November 1, 2026, updated December 23, 2026. [https://lowob.com/research/what-is-synthetic-data/](https://lowob.com/research/what-is-synthetic-data/)

BibTeX

```
@online{lowob2026whatissyntheticdata,
  author  = {{lowob RESEARCH}},
  title   = {What Is Synthetic Data?},
  organization = {lowob},
  date    = {2026-11-01},
  urldate = {2026-11-01},
  url     = {https://lowob.com/research/what-is-synthetic-data/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added an example of what to put in a synthetic test sandbox.
- December 23, 2026: Noted that model-written examples can carry personal data if the prompt includes real records.
- Nov 1, 2026: First published.

## Next move

Before your next agent pilot, build a sandbox with 50 synthetic accounts and include about 10 deliberately odd cases. Run the agent there first, and label every synthetic record so it can't leak into the live CRM.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
