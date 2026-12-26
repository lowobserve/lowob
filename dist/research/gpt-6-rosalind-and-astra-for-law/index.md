# GPT-6 Rosalind and Astra for Law

Source: https://lowob.com/research/gpt-6-rosalind-and-astra-for-law/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: GPT-6 Rosalind costs $10 in and $50 out per 1M tokens, Astra for Law $8 and $40. Who can get access, which model ID to use and when promo prices end.

**GPT-6 Rosalind and Astra for Law are OpenAI's specialist configurations of its GPT-6 models: Rosalind for approved life-sciences organizations and Astra for Law for legal work.** On [OpenAI's pricing page](https://developers.openai.com/api/docs/pricing), gpt-6-rosalind costs $10 per million input tokens and $50 per million output tokens, and the newest legal model, gpt-6.3-astra-law, costs $8 and $40. Both prices are promotional. OpenAI commits to Rosalind's "at least through December 31, 2026" and to the 6.3 legal model's through March 31, 2027.

**IN SHORT:** OpenAI has set these models up for particular professions, one for life scientists and one for lawyers. Only approved organizations can use Rosalind, and Astra for Law opened to selected law firms first. Both prices are promotional, and OpenAI hasn't said what comes after.

## Key facts

| Fact | Detail |
| --- | --- |
| Rosalind price | $10 in / $50 out per 1M tokens up to 272K; $20 / $75 above; cached input $1 ([OpenAI pricing](https://developers.openai.com/api/docs/pricing)) |
| Astra for Law price | gpt-6.3-astra-law and gpt-6.2-astra-law: $8 in / $40 out per 1M tokens up to 272K, $16 / $60 above, cached input $0.40. The older gpt-6-astra-law is $10 / $50 ([OpenAI pricing](https://developers.openai.com/api/docs/pricing), read December 23, 2026) |
| Promotional pricing | GPT-6.3 Astra for Law through March 31, 2027. Rosalind and the 6 and 6.2 legal models "at least through December 31, 2026". The price after that is not stated ([OpenAI pricing](https://developers.openai.com/api/docs/pricing), [groundcontrol prices](https://lowob.com/research/ground-control/prices/)) |
| Model IDs | gpt-6-rosalind; gpt-6.3-astra-law, gpt-6.2-astra-law and gpt-6-astra-law. gpt-rosalind-research and gpt-rosalind-discovery are listed separately at $5 / $25 ([OpenAI pricing](https://developers.openai.com/api/docs/pricing), [OpenAI models page](https://developers.openai.com/api/docs/models)) |
| Rosalind access | Trusted access for approved life-sciences organizations ([OpenAI models page](https://developers.openai.com/api/docs/models)) |
| Astra for Law access | Opened to selected law firms in ChatGPT and Codex through a Trusted Access Program. OpenAI's launch page called API access "coming soon", and the pricing page now lists API prices ([OpenAI](https://openai.com/index/astra-for-law/)) |
| Release dates | Astra for Law: September 17, 2026 ([OpenAI](https://openai.com/index/astra-for-law/)). GPT-6 Rosalind: October 30, 2026, as reported by [i-SCOOP](https://www.i-scoop.eu/gpt-6-rosalind-trusted-access/). Context, output, modalities and cutoff not confirmed on OpenAI's pages as of December 20, 2026 |
| Where to run it | Astra for Law: ChatGPT and Codex for selected law firms, with API prices now listed. Rosalind: OpenAI API, as far as OpenAI's pages show |

## What are OpenAI's specialist GPT-6 models?

They're two professional versions of OpenAI's flagship line. GPT-6 Rosalind is for life-sciences work and is offered only to approved organizations. Astra for Law is a legal configuration of Astra. It launched on GPT-6 Astra, moved to GPT-6.2 Astra in November, and OpenAI says it now runs on [GPT-6.3 Astra](https://openai.com/index/astra-for-law/).

Why have specialist versions at all? Professional fields need tuned behavior and controlled access. With Rosalind the concern is biology that could be misused. [i-SCOOP reports](https://www.i-scoop.eu/gpt-6-rosalind-trusted-access/) that the model refuses fewer sensitive biology questions than OpenAI's general models, so OpenAI reviews each applicant's mission, use case and ability to control access. This page only describes that access as it stands, and if you're not approved, there's no sanctioned route in.

Say a law firm runs the same 20 contracts through gpt-6.3-astra-law and gpt-6.3-astra, then keeps whichever one's clause summaries need fewer corrections. Legal work needs a human lawyer's review; this page is general information, not legal advice.

Don't confuse it with GPT-6.3 Astra, which is the general flagship. The legal model also goes by the version it runs on, so gpt-6-astra-law, gpt-6.2-astra-law and gpt-6.3-astra-law are three separate IDs, and the oldest one costs more than the other two.

![OpenAI's specialist GPT-6 models, Rosalind and Astra for Law, sit beside GPT-6.3 Astra, the healthcare configurations and gpt-6-cyber. They come with trusted access, and with promotional prices that run to December 31, 2026 or March 31, 2027.](https://lowob.com/assets/research/visuals/gpt-6-rosalind-and-astra-for-law-4.svg)

OpenAI's specialist models sit beside GPT-6.3 Astra and need approval or promo-price watching

Text version of this visual

- The term: OpenAI GPT-6 specialist models: Rosalind and Astra for Law
- Related: GPT-6.3 Astra: general flagship
- Related: Healthcare configurations: sibling specialists
- Related: gpt-6-cyber (Daybreak): security specialist
- Related: Trusted access: approval required
- Related: Promotional pricing: to Dec 31, 2026 or Mar 31, 2027

## How did they come about?

OpenAI made both. Astra for Law came first, on September 17, 2026, built on GPT-6 Astra. GPT-6 Rosalind followed on October 30, according to [i-SCOOP](https://www.i-scoop.eu/gpt-6-rosalind-trusted-access/), and [OpenAI's Python SDK](https://raw.githubusercontent.com/openai/openai-python/main/CHANGELOG.md) added it on November 5. The legal model was then described as a GPT-6.2 Astra configuration in the [6.2 launch](https://openai.com/index/introducing-gpt-6-2-astra-sol/), which press dates to November 17, 2026.

| Date | Milestone | Source |
| --- | --- | --- |
| September 17, 2026 | Astra for Law launches on GPT-6 Astra, for selected law firms | [OpenAI](https://openai.com/index/astra-for-law/) |
| October 30, 2026 | GPT-6 Rosalind released, according to press | [i-SCOOP](https://www.i-scoop.eu/gpt-6-rosalind-trusted-access/) |
| November 17, 2026 (press date) | Astra for Law described as a GPT-6.2 Astra configuration | [OpenAI](https://openai.com/index/introducing-gpt-6-2-astra-sol/) |
| December 2026 | Pricing page lists gpt-6-rosalind, three Astra for Law versions and healthcare configurations on promotional pricing | [OpenAI pricing](https://developers.openai.com/api/docs/pricing) |
| December 31, 2026 and March 31, 2027 | Promotional price dates, the first for Rosalind and the 6 and 6.2 legal models, the second for GPT-6.3 Astra for Law | [OpenAI pricing](https://developers.openai.com/api/docs/pricing); [groundcontrol prices](https://lowob.com/research/ground-control/prices/) |

Right now both are on promotional pricing, and the names differ across OpenAI's own pages, so it's worth citing the IDs when you write to a vendor or a colleague.

## What do they cost, and when could that change?

Rosalind costs $10 per million input tokens and $50 per million output tokens. Astra for Law costs $8 and $40 on GPT-6.3 or 6.2, the same as GPT-6.3 Astra. Rosalind's price is promotional through at least December 31, 2026, and the 6.3 legal model's through March 31, 2027. After that, OpenAI hasn't said ([OpenAI pricing](https://developers.openai.com/api/docs/pricing), read December 23, 2026).

The table uses **lowob**'s standard task, which here means 20,000 input tokens and 2,000 output tokens at standard rates, with no caching and thinking tokens not counted. That's list-price arithmetic and not a measurement.

| Model | In / out per 1M | One standard task |
| --- | --- | --- |
| GPT-6 Rosalind | $10 / $50 | $0.30 |
| Astra for Law (6.3 or 6.2) | $8 / $40 | $0.24 |
| GPT-6.3 Astra | $8 / $40 | $0.24 |

![One standard task costs $0.30 on GPT-6 Rosalind and $0.24 on Astra for Law (6.3 or 6.2), the same as on GPT-6.3 Astra.](https://lowob.com/assets/research/visuals/gpt-6-rosalind-and-astra-for-law-3.svg)

One standard task costs $0.30 on Rosalind and $0.24 on Astra for Law

Text version of this visual

1. Basis: One task = 20,000 input + 2,000 output tokens, standard list price, no caching, thinking tokens excluded.
2. GPT-6 Rosalind: $0.3000 [highlighted]
3. Astra for Law (6.3 or 6.2): $0.2400 [highlighted]
4. GPT-6.3 Astra: $0.2400

A hundred of those tasks cost $30 on Rosalind and $24 on either Astra model. The general model costs the same as the legal one, so the only reason to pick the legal version is if your lawyers make fewer corrections to it. If your budget can't absorb an unstated post-promotion price, build in a margin now.

Rosalind costs more than GPT-6.3 Astra, so if your work isn't in life sciences, there's no price reason to want it.

## Which model IDs should you use?

OpenAI lists six IDs across the two families, three for law and three for life sciences. They aren't interchangeable, so check the one in your contract or code against OpenAI's pricing page.

- **gpt-6.3-astra-law** is the newest legal model, and gpt-6.2-astra-law is still listed at the same price. If your code says gpt-6-astra-law, you're on the oldest version at $10 / $50, so moving up a version cuts the rate by 20%.
- **gpt-6-rosalind** is on the pricing page, at $10 / $50.
- **gpt-rosalind-research** is on the models page, described as life-sciences reasoning for approved organizations. The pricing page lists it and gpt-rosalind-discovery at $5 / $25, half of gpt-6-rosalind, so treat them as different models and ask OpenAI which one your approval covers.

OpenAI also has healthcare configurations such as gpt-6.3-astra-healthcare, listed at Astra prices. They're separate products and this page doesn't cover them.

## What are they best and worst at?

**Strongest at**

- **Legal tasks (OpenAI's claim).** OpenAI's launch page says Astra for Law passed 54.0% of 200 US questions on the Vals AI Legal Research Bench at the highest effort, against 38.7% for GPT-6 Astra with web search alone ([OpenAI](https://openai.com/index/astra-for-law/)). That was the first version, on GPT-6 Astra.
- **Rosalind:** **lowob** hasn't tested it, didn't find an independent test and hasn't read an OpenAI benchmark for it.

**Weakest at**

- **Access.** Rosalind needs trusted-access approval, and Astra for Law started with selected law firms.
- **Price certainty.** Promotional pricing could change after December 31, 2026 for Rosalind and after March 31, 2027 for GPT-6.3 Astra for Law.

No independent leaderboard entries turned up for either model on Arena or Artificial Analysis in December 2026. **lowob**'s planned tests are **not yet run**: summarize-contract-key-terms, extract-numbers-from-a-report, fact-check-against-sources, research-brief-with-citations and write-an-sop. Every model gets the same protocol, which is the same input, the same skill text, default effort and three runs, with the median reported.

| Pick it when | Skip it when |
| --- | --- |
| You're an approved life-sciences organization (Rosalind) | You want general work: GPT-6.3 Astra costs less than Rosalind |
| You're doing legal drafting and review, after testing against GPT-6.3 Astra | Your budget can't absorb an unstated post-promotion price |

## Names and IDs at a glance

| Term | Also called | Created by | First released | Related terms |
| --- | --- | --- | --- | --- |
| GPT-6 Rosalind; Astra for Law | gpt-6-rosalind; gpt-6.3-astra-law, gpt-6.2-astra-law, gpt-6-astra-law | OpenAI | Rosalind: October 30, 2026 (press); Astra for Law: September 17, 2026 | GPT-6.3 Astra, healthcare configurations, gpt-6-cyber (Daybreak) |

## What lowob would do

1. If you're a life-sciences organization, check with OpenAI about trusted access before planning around Rosalind.
2. If you're a legal team, run 20 of your own contracts through both gpt-6.3-astra-law and gpt-6.3-astra, and count the corrections each needs.
3. Add a reminder to recheck [OpenAI's pricing page](https://developers.openai.com/api/docs/pricing) on January 2, 2027, and again on April 1 if you use the legal model.
4. Keep the model ID in a config setting, not in code.
5. Read OpenAI's data terms for the account you're using before you send any client or patient material.

## Common questions

### Does OpenAI have a cyber model too?

Yes. gpt-6-cyber (Daybreak) is listed at $20 / $100 for trusted access, and a newer gpt-6.2-cyber at $40 / $200, though this page doesn't cover them.

### Is GPT-6 Rosalind publicly available?

No. OpenAI lists it as trusted access for approved life-sciences organizations.

### What's the model ID for GPT-6 Astra for Law?

The newest is gpt-6.3-astra-law. OpenAI's pricing page also lists gpt-6.2-astra-law at the same $8 / $40 and the original gpt-6-astra-law at $10 / $50.

### Will these prices change?

They could. OpenAI says the promotional pricing lasts at least through December 31, 2026 for Rosalind and through March 31, 2027 for GPT-6.3 Astra for Law, and doesn't state what follows.

In this series · AI models

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Search your code and contracts for the exact model ID you're on. If it's gpt-6-astra-law, price a move to gpt-6.3-astra-law, and put January 2, 2027 in your calendar to check the prices again.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-gpt-6-rosalind-and-astra-for-law) Starts with a free one-hour consultation.

## Sources

- [OpenAI API pricing](https://developers.openai.com/api/docs/pricing)
- [OpenAI API models](https://developers.openai.com/api/docs/models)
- [OpenAI: Introducing GPT-6.2 Astra and Sol](https://openai.com/index/introducing-gpt-6-2-astra-sol/), [OpenAI: Astra for Law](https://openai.com/index/astra-for-law/), [OpenAI Python SDK changelog](https://raw.githubusercontent.com/openai/openai-python/main/CHANGELOG.md) and [i-SCOOP on GPT-6 Rosalind access](https://www.i-scoop.eu/gpt-6-rosalind-trusted-access/)
- [groundcontrol prices, checked December 14 to 15, 2026](https://lowob.com/research/ground-control/prices/)
- Related on **lowob**: [OpenAI tool profile](https://lowob.com/synapse/tools/openai/), [ChatGPT plans explained](https://lowob.com/research/chatgpt-plans-explained/), [model retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/)

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). GPT-6 Rosalind and Astra for Law. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/gpt-6-rosalind-and-astra-for-law/](https://lowob.com/research/gpt-6-rosalind-and-astra-for-law/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Corrected where Astra for Law runs and the number of model IDs, and added two dates to the timeline.
- December 23, 2026: Added GPT-6.3 Astra for Law and its March 31, 2027 promotional date, corrected the model IDs, and added release dates and OpenAI's legal benchmark figures.
- December 20, 2026: First published.
