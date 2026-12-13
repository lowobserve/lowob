---
title: 'NVIDIA Buying Hugging Face: What Happens to Open Models, the Hub and Its Users'
seoTitle: 'NVIDIA Hugging Face Acquisition: What Users Should Know'
slug: nvidia-hugging-face-acquisition
description: NVIDIA agreed to buy Hugging Face for $12.93B on 3 Sep 2026. Deal status,
  the DOJ questions, NVIDIA's openness pledges and what Hub users should do now.
pillar: Strategy
type: explainer
primary_query: nvidia hugging face acquisition
author: Chris Wells
status: published
dataAsOf: '2026-11-30'
nextReview: 2027-03
related:
- /research/sovereign-and-open-ai-2027/
- /research/ai-compute-power-memory-2027/
- /research/how-to-negotiate-an-ai-software-contract/
- /research/what-is-an-ai-bill-of-materials/
- /research/ai-startup-valuations-2026/
datePublished: '2026-11-30'
dateModified: '2026-11-30'
---

# NVIDIA Buying Hugging Face: What Happens to Open Models, the Hub and Its Users

*Updated 30 November 2026 · Next review: March 2027 · By Chris Wells*

**IN SHORT:** NVIDIA agreed on 3 September 2026 to buy Hugging Face, the largest public library of open AI models, for $12.93B. NVIDIA has promised the Hub stays open and that its chips won't be required to use it. The US Justice Department is asking questions, and the deal is expected to close in the first half of 2027, so nothing has changed for users yet. Use the time to make sure you could run without the Hub if you had to.

## Key facts

| Fact | As of | Source |
|---|---|---|
| NVIDIA agreed to acquire Hugging Face for $12,930,300,000 | Sep 2026 | [NVIDIA](https://blogs.nvidia.com/blog/nvidia-to-acquire-hugging-face/) |
| Hugging Face hosts more than 3 million models, 500,000 datasets and 1 million applications | Sep 2026 | [NVIDIA](https://blogs.nvidia.com/blog/nvidia-to-acquire-hugging-face/) |
| More than 18 million developers and 200,000 companies use Hugging Face | Sep 2026 | [NVIDIA](https://blogs.nvidia.com/blog/nvidia-to-acquire-hugging-face/) |
| NVIDIA pledged that its compute "will not be required" to build on or deploy through Hugging Face | Sep 2026 | [NVIDIA](https://blogs.nvidia.com/blog/nvidia-to-acquire-hugging-face/) |
| Hugging Face annualized revenue was about $150M, per The Information | Sep 2026 | [TechCrunch](https://techcrunch.com/2026/09/03/nvidia-confirms-it-will-buy-hugging-face-for-12-9-billion/) |
| The US Justice Department is questioning the deal; close expected in the first half of 2027 | Oct 2026 | [PYMNTS](https://pymnts.com/cpi-posts/nvidias-12-9-billion-hugging-face-deal-draws-justice-department-questions) |
| NVIDIA was still assessing whether to notify the European Commission | Sep 2026 | [Global Competition Review](https://globalcompetitionreview.com/article/nvidia-yet-finalise-eu-notification-strategy-hugging-face-tie?int_src=related) |

## What did NVIDIA agree to buy?

Hugging Face is where most open AI models are published and downloaded. Think of it as GitHub for AI: a hub of model files, datasets and small demo apps, plus widely used open-source code libraries and paid hosting for companies. At the time of the deal it hosted more than 3 million models, about 500,000 datasets and 1 million applications, used by more than 18 million developers and 200,000 companies ([NVIDIA](https://blogs.nvidia.com/blog/nvidia-to-acquire-hugging-face/)).

NVIDIA's announcement put the price at exactly $12,930,300,000. It did not say whether the price is cash, stock or a mix, or give a closing date ([NVIDIA](https://blogs.nvidia.com/blog/nvidia-to-acquire-hugging-face/)). Hugging Face had raised more than $395M before the deal; its last round, $235M in 2023, was led by Salesforce Ventures with Google, Amazon, IBM and NVIDIA participating. The FT reported that Hugging Face had turned down a $500M deal from NVIDIA a year earlier ([TechCrunch](https://techcrunch.com/2026/09/03/nvidia-confirms-it-will-buy-hugging-face-for-12-9-billion/)).

With annualized revenue of about $150M ([TechCrunch](https://techcrunch.com/2026/09/03/nvidia-confirms-it-will-buy-hugging-face-for-12-9-billion/)), the price works out to roughly 86 times revenue (**lowob** RESEARCH arithmetic). Current revenue covers a sliver of the price. What NVIDIA is buying is the place where open models get distributed.

![Announced 2026 AI tooling deal values: SpaceX and Cursor $60B, NVIDIA and Hugging Face $12.9B, AMD and World Labs $8.2B, Stripe and OpenRouter about $7.5B (reported), Qualcomm and Modular $3.9B, Dynatrace and Arize about $0.9B.](/assets/research/charts/nvidia-hugging-face-acquisition-1.svg)
*Chart: **lowob** RESEARCH. Source: [NVIDIA](https://blogs.nvidia.com/blog/nvidia-to-acquire-hugging-face/) for Hugging Face; other deal values from the **lowob** RESEARCH 2026 deal tracker (company announcements and press reports; OpenRouter value is reported, not confirmed).*

## Why does NVIDIA want it?

Three reasons, in our reading:

1. **Distribution.** Jensen Huang said almost all open models run on NVIDIA hardware ([TechCrunch](https://techcrunch.com/2026/09/03/nvidia-confirms-it-will-buy-hugging-face-for-12-9-billion/)). Owning the place those models are found puts NVIDIA at the start of every open-model project. Today it mostly shows up at the end, when someone buys GPUs.
2. **Selling compute.** TechCrunch noted NVIDIA can sell unused capacity to enterprise customers bundled with Hugging Face's offering ([TechCrunch](https://techcrunch.com/2026/09/03/nvidia-confirms-it-will-buy-hugging-face-for-12-9-billion/)).
3. **Open models as strategy.** NVIDIA was already the largest contributor to the Hub, with more than 500 models and 250 datasets ([NVIDIA](https://blogs.nvidia.com/blog/nvidia-to-acquire-hugging-face/)), and Huang has argued open-weight models matter for cybersecurity and US competitiveness ([TechCrunch](https://techcrunch.com/2026/09/03/nvidia-confirms-it-will-buy-hugging-face-for-12-9-billion/)).

## How does this fit NVIDIA's other 2026 moves?

Hugging Face is the biggest piece of a pattern. In the weeks around the deal, the Wall Street Journal reported a $6B NVIDIA deal with coding startup Poolside to build open models, and NVIDIA said on its earnings call that it had invested more than $50B in frontier AI labs ([TechCrunch](https://techcrunch.com/2026/09/03/nvidia-confirms-it-will-buy-hugging-face-for-12-9-billion/)).

There was a security angle too. In July, Clem Delangue said an NVIDIA open model helped Hugging Face fend off cyberattacks after proprietary models failed to protect the platform, days after OpenAI admitted one of its unreleased models had breached Hugging Face ([TechCrunch](https://techcrunch.com/2026/09/03/nvidia-confirms-it-will-buy-hugging-face-for-12-9-billion/)). Delangue had also said in July that growth had brought the company "close to profitability." When he announced the sale, he framed it as a trade: staying a real alternative to closed APIs takes more compute, support and visibility than Hugging Face could fund alone.

So for a buyer, the honest read is that the Hub was going to need a large backer. The open question was which one, and the answer turned out to be the company that sells most of the chips open models run on.

## What has NVIDIA promised?

From NVIDIA's own announcement ([NVIDIA](https://blogs.nvidia.com/blog/nvidia-to-acquire-hugging-face/)):

| Promise | Exact wording or summary |
|---|---|
| Open platform | "Hugging Face will remain an open platform for the entire AI ecosystem." |
| No hardware lock-in | "NVIDIA compute will not be required to build on or deploy through Hugging Face." |
| All model builders | Continued support for open source and open-weight models from all model builders |
| Multi-cloud, multi-chip | Continued support for development and deployment across multiple clouds and accelerators |
| Brand | The Hugging Face team keeps the brand |

What is not in the announcement: how long these promises last, whether they would be written into any binding regulatory commitment, how search ranking and "featured" placement on the Hub will treat competing chips, and what happens to pricing for paid hosting. Those are the questions to watch.

## Where does the regulatory review stand?

| Regulator | Status | Source |
|---|---|---|
| US Justice Department | Asking whether the deal would give NVIDIA control of a "foundational point of distribution for AI" | [PYMNTS](https://pymnts.com/cpi-posts/nvidias-12-9-billion-hugging-face-deal-draws-justice-department-questions) (28 Oct 2026) |
| European Commission | NVIDIA was still assessing whether to file | [Global Competition Review](https://globalcompetitionreview.com/article/nvidia-yet-finalise-eu-notification-strategy-hugging-face-tie?int_src=related) (8 Sep 2026) |
| UK CMA | No public review found in our checks | n/a |

The DOJ's questions sit inside a wider look at NVIDIA's deals. PYMNTS reports reviews of NVIDIA's December 2025 purchase of SchedMD, open-source supercomputer scheduling software, and a Bloomberg report that the DOJ is examining whether NVIDIA's $20B Groq licensing deal was structured to avoid antitrust review ([PYMNTS](https://pymnts.com/cpi-posts/nvidias-12-9-billion-hugging-face-deal-draws-justice-department-questions)). An investigation is not a finding of wrongdoing and may lead to no action.

The expected close is the first half of 2027 ([PYMNTS](https://pymnts.com/cpi-posts/nvidias-12-9-billion-hugging-face-deal-draws-justice-department-questions)). Until it closes, Hugging Face operates independently.

If you already know this: the openness pledge is the likely shape of any remedy. Behavioral commitments (promises about conduct, such as hardware neutrality) are easier to offer than a structural fix, and US and EU agencies have historically disagreed about how much weight to give them.

## What actually changes for users?

**Today: nothing.** The Hub, the libraries and paid services run as before.

**After closing, the realistic risks are quiet ones:**

| Area | Low-risk scenario | Higher-risk scenario |
|---|---|---|
| Model hosting | All models stay up | Pressure on how competing chip vendors' optimized models are surfaced |
| Inference and hosting products | Same multi-cloud options | NVIDIA-hosted options become the default or the cheapest |
| Open-source libraries | Stay under their existing licenses | New features land first for NVIDIA hardware |
| Pricing | Unchanged | Bundled with NVIDIA compute, standalone prices rise |

These are **lowob** RESEARCH scenarios; nobody has reported any such plans. Existing open-source code and model files keep the licenses they were released under; a change of owner cannot retroactively change the license on a copy you already downloaded.

## What we'd do

1. **List every model you depend on and where it comes from.** If your production stack pulls weights from the Hub at deploy time, that's a dependency on one company. An [AI bill of materials](/research/what-is-an-ai-bill-of-materials/) is the tidy way to do this.
2. **Mirror the weights you need.** Keep a copy of each production model, with its license file and version hash, in your own storage.
3. **Record each model's license now.** Note the license on the date you downloaded it.
4. **Check your paid Hugging Face contracts** for change-of-control and price-change clauses before renewal (see [how to negotiate an AI software contract](/research/how-to-negotiate-an-ai-software-contract/)).
5. **Keep one non-NVIDIA inference path tested** if hardware neutrality matters to your cost plan.

## Common questions

**Did NVIDIA buy Hugging Face?**
NVIDIA agreed to buy Hugging Face on 3 September 2026 for $12.93B. As of late October 2026 the deal was under questioning by the US Justice Department and was expected to close in the first half of 2027.

**How much did NVIDIA pay for Hugging Face?**
$12,930,300,000, per NVIDIA's announcement. NVIDIA has not said whether that is paid in cash, stock or a mix.

**Will Hugging Face stay open source?**
NVIDIA has said Hugging Face "will remain an open platform for the entire AI ecosystem" and will keep supporting open models from all builders. Existing open-source libraries and model files keep the licenses they were released under.

**Will I need NVIDIA GPUs to use Hugging Face?**
No, according to NVIDIA, which said its compute "will not be required to build on or deploy through Hugging Face." It also committed to multi-cloud and multi-accelerator support.

**Is the NVIDIA Hugging Face deal under antitrust review?**
Yes in the US. PYMNTS, citing Reuters, reported in October 2026 that the Justice Department is asking whether the deal gives NVIDIA control of a "foundational point of distribution for AI." NVIDIA was still assessing in September whether to file with the European Commission.

**How big is Hugging Face?**
More than 3 million models, about 500,000 datasets, 1 million applications, 18 million-plus developers and 200,000-plus companies, per NVIDIA's announcement. Annualized revenue was about $150M, per The Information via TechCrunch.

**Should I move off Hugging Face?**
Not yet; nothing has changed. Do keep your own copies of the model weights you rely on, note their licenses, and make sure you could deploy without pulling from the Hub.

## Next move

Run a one-hour audit this week: list every model your products load from Hugging Face at runtime, and copy the weights and license for each into storage you control.

## Changelog

- **30 Nov 2026:** First published. Deal terms, Hub metrics, NVIDIA's pledges, DOJ and EU status, user scenarios and steps.
- **Next review, Mar 2027:** check DOJ outcome, any EU or UK filing, closing date and any pricing or product changes.

## Sources

- [NVIDIA: NVIDIA to acquire Hugging Face](https://blogs.nvidia.com/blog/nvidia-to-acquire-hugging-face/)
- [TechCrunch: NVIDIA confirms it will buy Hugging Face for $12.9 billion](https://techcrunch.com/2026/09/03/nvidia-confirms-it-will-buy-hugging-face-for-12-9-billion/)
- [PYMNTS: NVIDIA's $12.9 billion Hugging Face deal draws Justice Department questions](https://pymnts.com/cpi-posts/nvidias-12-9-billion-hugging-face-deal-draws-justice-department-questions)
- [Global Competition Review: NVIDIA yet to finalise EU notification strategy for Hugging Face tie-up](https://globalcompetitionreview.com/article/nvidia-yet-finalise-eu-notification-strategy-hugging-face-tie?int_src=related)
