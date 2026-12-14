---
id: "BD-12"
title: "How to Validate an LLM Under Model Risk Rules"
slug: "how-to-validate-an-llm-for-model-risk"
author: "Chris Wells"
author_url: "https://lowob.com/about/#chris"
status: "ready-to-publish"
type: "new"
datePublished: "2026-12-13"
dateModified: "2026-12-13"
canonical_candidate: "https://lowob.com/research/how-to-validate-an-llm-for-model-risk/"
primary_section: "Strategy"
search_query: "sr 11-7 to sr 26-2 model risk management ai"
secondary_queries: ["sr 26-2 generative ai model risk management", "sr 26-2 agentic ai", "ai model risk management vendors sr 11-7", "how to validate an llm", "llm validation model risk", "vendor llm validation bank"]
seo_title: "How to Validate an LLM Under Model Risk Rules"
meta_description: "SR 26-2 leaves generative AI out of scope, so banks validate vendor LLMs on their own terms. Conceptual soundness, outcomes analysis, monitoring and test sizes."
aeo_question: "How do you validate a vendor LLM under bank model risk rules?"
ai_summary: "SR 26-2, the Federal Reserve's April 17, 2026 model risk guidance, puts generative and agentic AI outside its scope and tells banks to set controls through their own risk management. Its vendor section still says model risk principles apply when a bank can't see a vendor's code or data. The OCC's November 4, 2026 framework for examiners names the tests for generative AI: adversarial testing, red teaming, hallucination testing and LLM-as-a-judge. In lowob's reading, a practical validation of a vendor LLM uses the three classic elements: conceptual soundness from vendor documentation and your own design choices, outcomes analysis on a labeled test set of a few hundred to a few thousand cases, and ongoing monitoring with a regression test on every vendor model change. Anthropic says it gives at least 60 days' notice before retiring a publicly released model, which bounds the time available to re-validate a replacement."
social_description: "SR 26-2 leaves generative AI out of scope. The validation work stays. How to assess a vendor LLM you can't see inside, how big the test set must be, and what to watch."
visual_alt: "Measuring a 5% error rate to plus or minus 1 point takes 1,825 test cases. Illustrative bar chart of test cases needed at 95% confidence: 385, 1,068 and 2,401 at a 50% error rate; 457 and 1,825 at a 5% rate."
robots: "index,follow"
language: "en-US"
reading_time: "12-minute read"
pillar: "Strategy"
charts: ["/assets/research/batch-d/how-to-validate-an-llm-for-model-risk-1.svg", "/assets/research/batch-d/how-to-validate-an-llm-for-model-risk-2.svg", "/assets/research/batch-d/how-to-validate-an-llm-for-model-risk-3.svg"]
related_services: ["lowob READ"]
cta_source: "batchd-bd-12"
---

# How to validate an LLM under model risk rules

*By [Chris Wells](https://lowob.com/about/#chris) · Published December 13, 2026 · Updated December 13, 2026 · 12-minute read · Strategy*

<section id="answer">

**To validate a large language model (LLM) you buy from a vendor, use the three classic validation elements on the parts you can see: conceptual soundness from the vendor's documentation and your own design choices, outcomes analysis on a labeled test set of your real cases, and ongoing monitoring that reruns that test set whenever the vendor changes the model. In the US, SR 26-2 puts generative and agentic AI outside its scope and tells banks to set controls through their own risk management, and the OCC's November 2026 framework for examiners is the reference that names tests for these systems.**

</section>

**IN SHORT:** The 2026 model risk guidance moved the LLM question from "what does the guidance require" to "what does your own policy require." In **lowob**'s view, the workable answer is the same three-part validation banks already know, adapted for a model whose weights, training data and code they'll never see. The new parts are a test set big enough to measure an error rate honestly, and a re-validation that fits inside a vendor's retirement notice, which at Anthropic is at least 60 days. For the wider frame, start at [what is model risk management](/research/what-is-model-risk-management/); for how SR 11-7 became SR 26-2, read [SR 11-7 vs SR 26-2](/research/sr-26-2-vs-sr-11-7/) and [What is SR 26-2](/research/what-is-sr-26-2/).

This page is general information about published supervisory documents. It isn't legal or compliance advice.

## Key facts

| Fact | Detail |
|---|---|
| SR 26-2 scope | Footnote 3 puts generative and agentic AI models outside scope; banks should still set controls through their own risk management and governance ([Federal Reserve, SR 26-2 guidance](https://www.federalreserve.gov/supervisionreg/srletters/SR2602a1.pdf)) |
| Vendor models in SR 26-2 | Banks may not get the vendor's code, data or methodology, but model risk principles still apply ([Federal Reserve](https://www.federalreserve.gov/supervisionreg/srletters/SR2602a1.pdf)) |
| Validation timing | No fixed frequency; generally before first use ([Federal Reserve](https://www.federalreserve.gov/supervisionreg/srletters/SR2602a1.pdf)) |
| OCC framework status | OCC Bulletin 2026-54, November 4, 2026, an examiner resource that "does not establish supervisory expectations for banks" ([OCC](https://occ.gov/news-issuances/bulletins/2026/bulletin-2026-54.html)) |
| Tests the OCC names | Adversarial testing, red teaming, hallucination testing and LLM-as-a-judge ([OCC framework](https://occ.gov/news-issuances/news-releases/2026/nr-occ-2026-97a.pdf)) |
| NIST generative AI profile | NIST AI 600-1, published July 26, 2024, lists 12 risks ([NIST](https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence)) |
| Vendor retirement notice | Anthropic gives "at least 60 days' notice" before retiring a publicly released model, checked December 13, 2026 ([Anthropic](https://platform.claude.com/docs/en/about-claude/model-deprecations)) |
| UK regression testing | 48% of UK firms always run regression tests on high-materiality vendor updates; 25% usually do ([Bank of England and FCA](https://www.bankofengland.co.uk/report/2026/artificial-intelligence-in-uk-financial-services-2026)) |

## Which model risk rules apply to an LLM you buy from a vendor?

In the US, the 2026 model risk guidance doesn't cover it. SR 26-2, the Federal Reserve's "Revised Guidance on Model Risk Management" dated April 17, 2026, says in footnote 3 that generative and agentic AI models are novel and changing fast, so they're outside its scope. The same footnote says banks should still use their own risk management and governance to set controls for tools the guidance doesn't cover. The principles do apply to traditional statistical models and to AI that is neither generative nor agentic ([Federal Reserve, SR 26-2 guidance](https://www.federalreserve.gov/supervisionreg/srletters/SR2602a1.pdf)).

The OCC's own copy of the guidance, Bulletin 2026-13, carries the same exclusion and says the agencies plan "to issue in the near future a request for information" on model risk management with attention to generative and agentic AI ([OCC](https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-13.html)). A search on December 13, 2026 found no such request issued.

That leaves two documents doing the work. The first is the OCC's "Super Intelligence: Supervisory Framework," published with Bulletin 2026-54 on November 4, 2026. The bulletin calls it an examiner resource that "does not establish supervisory expectations for banks" ([OCC](https://occ.gov/news-issuances/bulletins/2026/bulletin-2026-54.html)). Its first footnote says Bulletin 2026-13's principles apply to non-generative, non-agentic models, and that the framework is more applicable to generative and agentic systems ([OCC framework](https://occ.gov/news-issuances/news-releases/2026/nr-occ-2026-97a.pdf)). The framework's text uses "SI," from its title. The second is your bank's own model risk policy, which may still follow the SR 11-7 structure. The [SR 11-7 checklist for AI and LLM models](/research/sr-11-7-checklist-for-ai-models/) turns that structure into checks, and [OCC Bulletin 2026-54 explained](/research/occ-bulletin-2026-54-explained/) covers the framework in full.

| Step on this page | Document it comes from | What that document is |
|---|---|---|
| Decide whether the LLM is in your MRM scope | SR 26-2 footnote 3 | Guidance; generative AI excluded |
| Validate a vendor model you can't see inside | SR 26-2 section VII | Guidance; principles apply despite limited transparency |
| Conceptual soundness, outcomes analysis, ongoing monitoring | SR 26-2 (2026), SR 11-7 (2011) | The three elements in both texts |
| Red teaming, hallucination tests, LLM-as-a-judge | OCC framework, November 2026 | Examiner resource, no expectations set |
| Risk list and test actions for generative AI | NIST AI 600-1 | NIST profile of the AI Risk Management Framework |
| Vendor change and exit | OCC framework; vendor deprecation pages | Examiner resource; vendor terms |

**lowob**'s view: treat the LLM as in scope of your own policy and write down why. A footnote that excludes a model from guidance doesn't stop an examiner from asking how you got comfortable with it.

## What does "validation" mean for a system you can't see inside?

Validation means collecting evidence that the system does what you said it would, for the use you put it to. The OCC framework's lexicon defines validation as confirming, through objective evidence, that requirements are met, and says validation assesses whether a system operates as designed ([OCC framework](https://occ.gov/news-issuances/news-releases/2026/nr-occ-2026-97a.pdf)). Neither definition requires you to see the weights.

SR 26-2's vendor section is direct about the gap. Banks may not get a vendor's code, data or methodology, but model risk principles still apply. Banks should understand the vendor model's conceptual soundness, design, development data and performance, and ongoing monitoring and outcomes analysis should confirm the model stays fit for purpose. Customizations should be documented, justified and evaluated ([Federal Reserve](https://www.federalreserve.gov/supervisionreg/srletters/SR2602a1.pdf)). The FDIC's examination module, dated October 2025 and built on the 2011 guidance, gives the older practice for vendor models: get developmental evidence from the vendor on components, design and intended use, document your own customization, data and assumptions, and validate your own use with sensitivity analysis and benchmarking ([FDIC](https://www.fdic.gov/risk-management-manual-examination-policies/rc-mrm.pdf)).

For an LLM, that splits the work in two. The vendor supplies evidence about the model. You produce evidence about your system: the prompt, the documents it retrieves, the tools it can call, and the outputs your staff or customers see. In **lowob**'s view, most of the validation effort belongs on the second part, because that's the part you built.

The UK numbers show how hard this is in practice. In the Bank of England and FCA's 2026 survey, applying model risk management principles to third-party models was the challenge named most often.

![54% of UK firms surveyed cite applying MRM to third-party models. Bar chart of AI governance challenges UK firms named in 2026: third-party models 54%, third-party systems 49%, validation, drift and change control 42% each.](/assets/research/batch-d/how-to-validate-an-llm-for-model-risk-3.svg)
*Chart: **lowob** RESEARCH. Source: [Bank of England and FCA, Artificial intelligence in UK financial services 2026](https://www.bankofengland.co.uk/report/2026/artificial-intelligence-in-uk-financial-services-2026)*

Independent validation, ongoing monitoring and drift detection, and change control and versioning were each named by 42%. UK rules differ from US guidance, and [PRA SS1/23 and AI models](/research/pra-ss1-23-ai-models/) covers them, but the problem the survey describes is the one this page addresses.

## Conceptual soundness: what can you assess without the weights?

You can assess whether the design fits the task. The 2011 letter described conceptual soundness as including review of documentation and empirical evidence. The 2026 guidance covers design, assumptions, data and developmental testing, and includes benchmarking to other models ([Federal Reserve](https://www.federalreserve.gov/supervisionreg/srletters/SR2602a1.pdf); [SR 11-7 letter](https://www.federalreserve.gov/supervisionreg/srletters/sr1107.pdf)). For a vendor LLM, **lowob** reads that as four pieces of evidence.

1. **Vendor documentation.** The model card or system card, published evaluation results and stated limits. A [model card](/research/what-is-a-model-card/) is a vendor's document describing what a model is for, how it was tested and where it fails. Check the stated limits against your use. A model whose card warns about arithmetic is a poor fit for a fee calculation without a tool.
2. **Your design choices.** The system prompt, retrieval sources, which tools the model may call, temperature and output format. Each is an assumption, and each should be written down with a reason.
3. **Fit between task and model.** A summarization task can tolerate some loss. A task that quotes a rate, a date or a policy term back to a customer can't, and needs citation checks.
4. **A benchmark.** Run the same cases through a second model or a simple baseline, such as a keyword rule or the current manual process. If the LLM doesn't beat the baseline on your cases, the design question answers itself.

NIST AI 600-1, the generative AI profile of NIST's AI Risk Management Framework, adds a test for vendor claims: evaluate capability claims with empirically validated methods (MS-2.3-002) ([NIST AI 600-1](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf)). On **lowob**'s reading, that makes a vendor's benchmark score a starting point to check on your own data, since it describes the vendor's test set.

Its list of 12 risks is a useful prompt for the assumptions section: CBRN information or capabilities; confabulation; dangerous, violent or hateful content; data privacy; environmental impacts; harmful bias or homogenization; human-AI configuration; information integrity; information security; intellectual property; obscene, degrading and/or abusive content; and value chain and component integration. Confabulation is the profile's term for what many teams call hallucination. In **lowob**'s reading, confabulation, data privacy, information security, harmful bias and value chain risk carry most of the weight for a typical bank use case.

## Outcomes analysis: how many samples do you need?

Enough to measure the error rate to a margin you can defend. Outcomes analysis compares a model's outputs with what actually happened or what the right answer was. SR 11-7 described back-testing as comparing actual outcomes with forecasts over a period not used in development ([FRBSF copy of SR 11-7](https://www.frbsf.org/wp-content/uploads/2011-0525.pdf)). An LLM rarely forecasts anything, so the equivalent is a labeled test set: real cases from your own workflow, each with the correct answer or a reviewer's judgment, scored against the model's output.

The size of that set follows a standard formula for estimating a proportion, here the error rate, at 95% confidence:

**n = 1.96² × p(1 - p) ÷ E²**, where p is the error rate you expect and E is the margin of error you want.

![Measuring a 5% error rate to ±1 point takes 1,825 test cases. Illustrative bar chart of test cases needed at 95% confidence: 385, 1,068 and 2,401 at a 50% error rate for margins of 5, 3 and 2 points; 457 and 1,825 at 5% for 2 and 1 points.](/assets/research/batch-d/how-to-validate-an-llm-for-model-risk-1.svg)
*Chart: **lowob** RESEARCH. Source: standard sample-size formula; **lowob** worked example*

| Assumed error rate | Margin | Arithmetic | Cases (rounded up) |
|---|---|---|---|
| 50% (worst case) | ±5 points | 3.8416 × 0.25 ÷ 0.0025 = 384.2 | 385 |
| 50% | ±3 points | 3.8416 × 0.25 ÷ 0.0009 = 1,067.1 | 1,068 |
| 50% | ±2 points | 3.8416 × 0.25 ÷ 0.0004 = 2,401.0 | 2,401 |
| 5% | ±2 points | 3.8416 × 0.0475 ÷ 0.0004 = 456.2 | 457 |
| 5% | ±1 point | 3.8416 × 0.0475 ÷ 0.0001 = 1,824.8 | 1,825 |

Use 50% when you have no idea what the error rate is; it gives the largest set. Halving the margin roughly quadruples the cases, which is why ±1 point at 5% needs 1,825 where ±2 points needs 457.

**Worked example (illustrative).** A complaint-classification assistant is scored on 400 labeled cases and gets 20 wrong. The error rate is 20 ÷ 400 = 5%. The margin is 1.96 × √(0.05 × 0.95 ÷ 400) = 1.96 × 0.0109 = about 0.021, so the honest statement is "5%, plus or minus about 2.1 points," or roughly 2.9% to 7.1%. If your threshold is "under 5%," 400 cases can't show you've met it.

Zero errors needs a different rule. If a set of n cases shows no errors, the approximate 95% upper bound on the error rate is 3 ÷ n, often called the rule of three. A clean run on 300 cases supports "under about 1%," and no better. Both formulas are standard statistics; no regulator sets these numbers, and the normal approximation behind the table gets weak at very low error rates.

Score more than right and wrong. The OCC framework names hallucination testing ([OCC framework](https://occ.gov/news-issuances/news-releases/2026/nr-occ-2026-97a.pdf)), and NIST AI 600-1 says to verify sources and citations in outputs during pre-deployment measurement (MS-2.5-003). For a retrieval system, **lowob** would run a citation check on every test case. If people grade the outputs, [LLM evaluation platforms compared](/research/llm-evaluation-platforms-compared/) covers the tools; if a model grades them, the testing section below covers it.

## Ongoing monitoring: what do you watch in production?

The inputs, a sample of outputs, and the model version. The OCC framework lists accuracy, drift, behavioral consistency, vendor and model changes, and feedback loops under performance monitoring. It says escalation may trigger re-validation, reduced autonomy or suspension ([OCC framework](https://occ.gov/news-issuances/news-releases/2026/nr-occ-2026-97a.pdf)). On drift, it says adaptive models, retraining, prompt changes and vendor updates can change behavior, and that input drift monitoring may catch degradation early.

**lowob** would put five signals on the dashboard for a vendor LLM:

| Signal | What it catches | Re-validation trigger (example) |
|---|---|---|
| Input mix | New kinds of requests the test set never covered | A new cluster of requests above an agreed share |
| Output quality sample | Slow decline in accuracy or tone | Sampled error rate above the validated rate plus its margin |
| Override and escalation rates | Staff quietly correcting the model | A sustained rise from the validated baseline |
| Model version string | A vendor change you didn't make | Any change |
| Regression test result | Behavior change after any update | Score below the validated threshold |

Pin the model version where the vendor allows it, and log the version on every call. A regression test is the original labeled test set, rerun unchanged after any change to the model, the prompt or the retrieval sources. In the UK survey, 48% of firms said they always run regression testing on high-materiality vendor updates and a further 25% usually do ([Bank of England and FCA](https://www.bankofengland.co.uk/report/2026/artificial-intelligence-in-uk-financial-services-2026)). That leaves 27% who answered neither always nor usually (100 minus 48 minus 25, assuming both shares use the same base).

The UK's SS1/23 lists benchmarking, sensitivity testing, override analysis and parallel outcomes analysis as monitoring tools, and says firms must monitor vendor models against their own outcomes ([PRA SS1/23](https://www.bankofengland.co.uk/-/media/boe/files/prudential-regulation/supervisory-statement/2026/liaf0126app5.pdf)). It doesn't apply to US banks, but it's a clear list. For thresholds and methods, [how to detect model drift](/research/what-is-model-drift/#how-do-you-detect-model-drift) covers input and output drift in more depth.

## What happens when the vendor changes or retires the model?

You re-validate, and the vendor sets the deadline. Anthropic's deprecation page says it gives "at least 60 days' notice" before retiring a publicly released model. Deprecated means the model still works but is no longer recommended and has a retirement date. Retired means requests fail ([Anthropic](https://platform.claude.com/docs/en/about-claude/model-deprecations), checked December 13, 2026).

![Claude Opus 4.5 retires January 22, 2027, 60 days after deprecation. Bar chart of days from deprecation to retirement for five Anthropic models in 2026 and 2027: 60, 62, 61, 61 and 60 days.](/assets/research/batch-d/how-to-validate-an-llm-for-model-risk-2.svg)
*Chart: **lowob** RESEARCH. Source: [Anthropic model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations), checked December 13, 2026; days computed by **lowob***

| Model | Deprecated | Retired or retiring | Days |
|---|---|---|---|
| claude-3-haiku-20240307 | February 19, 2026 | April 20, 2026 | 60 |
| claude-opus-4-20250514 | April 14, 2026 | June 15, 2026 | 62 |
| claude-opus-4-1-20250805 | June 5, 2026 | August 5, 2026 | 61 |
| claude-sonnet-4-5-20250929 | September 30, 2026 | November 30, 2026 | 61 |
| claude-opus-4-5-20251101 | November 23, 2026 | January 22, 2027 | 60 |

Compare that with the review cycle in the 2011 letter. SR 11-7 asked for a periodic review of each model "at least annually but more frequently if warranted" ([SR 11-7 letter](https://www.federalreserve.gov/supervisionreg/srletters/sr1107.pdf)). SR 26-2 sets no fixed frequency and ties timing to purpose, methodology, how often the model changes and data limits ([Federal Reserve](https://www.federalreserve.gov/supervisionreg/srletters/SR2602a1.pdf)). In **lowob**'s view, a vendor LLM changes more often than an annual calendar assumes. If the replacement can't be tested, approved and switched inside about 60 days, the choice becomes running a retired model, which you can't, or running an unvalidated one.

The OCC framework's third-party section covers provider visibility, incident definitions, liability, and change and exit. It says contracts may address liability, indemnification, caps and notice of new features, that opaque third-party models increase uncertainty, and that accountability "generally remains with the bank" ([OCC framework](https://occ.gov/news-issuances/news-releases/2026/nr-occ-2026-97a.pdf)). NIST AI 600-1 points the same way: write contracts and service-level agreements that cover provenance and security (GV-6.1-004), and assess suppliers by use case (GV-6.1-005).

For the switching mechanics, see the [model retirement playbook](/research/model-retirement-playbook/) and [How to migrate off a deprecated AI model](/research/how-to-migrate-off-a-deprecated-ai-model/). The validation point is narrower: keep the test set, the thresholds and the approval route ready so a replacement goes through the same file in days.

## Which tests do supervisors name for generative AI?

The OCC framework names four. It says "Testing is central to managing risk from the use of SI," and covers design, pre-deployment and production testing, including adversarial testing, red teaming, hallucination testing and LLM-as-a-judge ([OCC framework](https://occ.gov/news-issuances/news-releases/2026/nr-occ-2026-97a.pdf)). The framework's own status still applies: it's an examiner resource that sets no expectations for banks.

- **Adversarial testing and red teaming.** Deliberate attempts to make the system misbehave: reveal data, ignore its instructions, take an action it shouldn't. NIST AI 600-1 says to red-team for prompt injection and data poisoning (MS-2.7-007). Prompt injection is text in a user message or a retrieved document that tries to override the system's instructions. In **lowob**'s view, for any LLM that reads customer emails or external documents, this test matters as much as accuracy.
- **Hallucination testing.** Checks that outputs are supported by the source material. A citation check against retrieved documents is the simplest version.
- **LLM-as-a-judge.** A second model grades outputs against a rubric. It's a model too, so it needs its own validation against human labels. [LLM-as-a-judge cost and validation](/research/llm-as-a-judge-cost-and-validation/) covers how to price and validate one.

A test without a pass mark agreed in advance proves little. NIST AI 600-1 has two governance actions on this. It says to set minimum performance or assurance thresholds as part of deployment approval (GV-1.3-002), and to share pre-deployment test results with those who approve release (MS-2.3-003).

## What goes in the validation file?

Everything an independent reviewer would need to repeat your conclusion. The OCC framework's documentation section covers decision traceability, version and change control, and retention, and says records may support reconstruction of material outputs or actions ([OCC framework](https://occ.gov/news-issuances/news-releases/2026/nr-occ-2026-97a.pdf)).

| Section of the file | What it holds | Where the step comes from |
|---|---|---|
| Scope decision | Whether the LLM is in your MRM policy, and why, citing SR 26-2 footnote 3 | SR 26-2 |
| Use and limits | Intended use, users, what it must not be used for | FDIC module; SR 11-7 letter (inappropriate use) |
| Vendor evidence | Model card or system card, vendor evaluations, version string | SR 26-2 section VII; FDIC module |
| Your design | System prompt and its version, retrieval sources, tools allowed, settings | SR 26-2 (customizations) |
| Benchmark | Results against a second model or baseline | SR 26-2 (benchmarking to other models) |
| Outcomes analysis | Test set, labels and who labeled them, error rate with margin | SR 26-2; SR 11-7 |
| Red-team and hallucination results | Attacks tried, findings, fixes | OCC framework; NIST AI 600-1 |
| Thresholds and approval | Minimum thresholds and who approved release | NIST AI 600-1 |
| Monitoring plan | Signals, thresholds, re-validation triggers, owner | OCC framework; SR 26-2 |
| Change and exit | Vendor notice terms, retirement plan, contract terms | OCC framework; NIST AI 600-1 |

The source column is a record of where each step comes from. None of those documents prescribes this exact file. [How to document an AI model for regulators](/research/how-to-document-an-ai-model-for-regulators/) covers the document itself, and [the AI evidence file for bank vendors](/research/ai-evidence-file-for-bank-vendors/) covers what to ask the vendor to have ready.

## How does the tier change the depth of validation?

In **lowob**'s reading, the higher the consequences of failure, the more evidence you need. The OCC framework classifies use cases on potential consequences, transfer of agency and the degree of human oversight, rather than on technical sophistication, and says control intensity can rise with the consequences of failure ([OCC Bulletin 2026-54](https://occ.gov/news-issuances/bulletins/2026/bulletin-2026-54.html)). It doesn't prescribe validation depth per tier. The framework's illustrative tiers are on [OCC risk tiers](/research/occ-ai-risk-tiers/), and the oversight terms are on [human-in-the-loop vs human-on-the-loop](/research/occ-human-in-the-loop-human-on-the-loop/).

The table below is **lowob**'s illustration of how depth could scale. It isn't drawn from any regulator.

| Consequence level (**lowob** illustration) | Example | Test set (from the table above) | Red teaming | Re-validation |
|---|---|---|---|---|
| High: acts or decides with little human review | Model takes an action on a customer account | 1,825 cases or more, targeting ±1 point | Full, including prompt injection | Every vendor or prompt change, before release |
| Moderate: human reviews every output | Drafts a summary an analyst signs off | About 457, targeting ±2 points at 5% | Focused on data leakage | Every vendor change; sampled monthly |
| Low: internal productivity, no customer effect | Rewrites internal notes | About 385 at the worst-case rate, or a smaller spot check | Basic | On version change |

The cost difference between rows is mostly labeling time. At 1,825 cases, and assuming a reviewer spends two minutes per case, labeling takes about 61 hours (1,825 × 2 ÷ 60 = 60.8), which is why the high row should be reserved for use cases that earn it. In this illustration, moving a use case up a tier is itself a re-validation trigger.

## What **lowob** would do

1. Write a one-page scope memo for each LLM use case: in or out of your MRM policy, and why, citing SR 26-2 footnote 3.
2. Collect the vendor's model card, evaluations and version string, and record your own prompt, retrieval sources and tools as versioned assumptions.
3. Build a labeled test set from real cases, sized from the table for the margin you need, and set the pass threshold before you run it.
4. Run a benchmark, a red-team pass for prompt injection, and a citation check alongside the accuracy test.
5. Pin the model version, rerun the test set on every change, and keep the approval route ready so a retirement notice of about 60 days is enough time.

## Common questions

### Does SR 26-2 apply to generative AI?
No. Footnote 3 of the April 17, 2026 guidance puts generative and agentic AI models outside its scope and tells banks to set controls through their own risk management and governance. Other AI models, such as non-generative machine learning, remain in scope.

### Does SR 26-2 cover agentic AI?
No. The same footnote excludes agentic AI. The OCC's November 2026 framework says it's more applicable to generative and agentic systems, though it's an examiner resource that sets no expectations for banks.

### Is SR 11-7 still the standard for AI model risk?
SR 26-2 superseded it on April 17, 2026. Policies built on it may still follow its structure, and its three validation elements carry into SR 26-2. See [SR 11-7 vs SR 26-2](/research/sr-26-2-vs-sr-11-7/).

### How do you validate a vendor LLM under SR 11-7 or SR 26-2?
Assess conceptual soundness from vendor documentation and your own design choices, run outcomes analysis on a labeled test set of your cases, and monitor in production with a regression test on every model change. SR 26-2's vendor section says principles apply even without the vendor's code or data.

### What is conceptual soundness for an LLM?
Evidence that the design fits the task: the vendor's stated limits, your prompt and retrieval choices, the match between task and model, and a benchmark against a second model or simple baseline.

### How many test cases do you need to validate an LLM?
It depends on the margin you need. At 95% confidence, a 5% error rate needs 457 cases for ±2 points and 1,825 for ±1 point. With no prior estimate, 385 cases give ±5 points. These are illustrative, from a standard formula.

### How often should an LLM be revalidated?
SR 26-2 sets no fixed frequency. For a vendor LLM, **lowob** ties re-validation to events: any model version change, prompt or retrieval change, or tier change. Anthropic says it gives at least 60 days' notice before retiring a publicly released model.

### What does the OCC say about testing generative AI?
Its framework says "Testing is central to managing risk from the use of SI" and names adversarial testing, red teaming, hallucination testing and LLM-as-a-judge across design, pre-deployment and production testing.

### What is NIST AI 600-1?
NIST's Generative Artificial Intelligence Profile of its AI Risk Management Framework, published July 26, 2024. It lists 12 generative AI risks and suggested actions, such as setting minimum performance thresholds for deployment approval.

### What should you ask an LLM vendor for?
The model or system card, evaluation results, version and deprecation terms, incident definitions, and contract terms on liability and notice of new features. The [AI evidence file for bank vendors](/research/ai-evidence-file-for-bank-vendors/) lists more.

## Next move

Pick one LLM use case in production and check whether its file has a test set sized for a stated margin and a re-validation plan that fits inside 60 days. If either is missing, that's the first gap to close. For the guidance background, see [what is model risk management](/research/what-is-model-risk-management/) and [SR 11-7 vs SR 26-2](/research/sr-26-2-vs-sr-11-7/).

[Book **lowob** READ](/contact/?offer=read&source=batchd-bd-12) for a one-hour look at how your model risk policy handles vendor LLMs and where the validation file is thin.

The dates these rules hang on, from the EU AI Act to Colorado, are tracked, with calendar files to download, on the [groundcontrol by **lowob** BETA regulatory dates](/research/ground-control/regulation/) page.

## Related research

- [SR 11-7 vs SR 26-2: what changed in model risk guidance](/research/sr-26-2-vs-sr-11-7/)
- [What is SR 26-2?](/research/what-is-sr-26-2/)
- [SR 11-7 checklist for AI and LLM models (after SR 26-2)](/research/sr-11-7-checklist-for-ai-models/)
- [PRA SS1/23 and AI models](/research/pra-ss1-23-ai-models/)
- [AI credit decisions: explainability and adverse action](/research/ai-explainability-adverse-action/)
- [LLM-as-a-judge cost and validation](/research/llm-as-a-judge-cost-and-validation/)
- [how to detect model drift](/research/what-is-model-drift/#how-do-you-detect-model-drift)
- [Model retirement playbook](/research/model-retirement-playbook/)
- [OCC risk tiers](/research/occ-ai-risk-tiers/)

## Sources

- [Federal Reserve: SR 26-2, Revised Guidance on Model Risk Management (letter)](https://www.federalreserve.gov/supervisionreg/srletters/sr2602.htm)
- [Federal Reserve: SR 26-2 attachment, Revised Guidance on Model Risk Management](https://www.federalreserve.gov/supervisionreg/srletters/SR2602a1.pdf)
- [Federal Reserve: SR 11-7 letter (2011, superseded)](https://www.federalreserve.gov/supervisionreg/srletters/sr1107.pdf)
- [Federal Reserve Bank of San Francisco: copy of SR 11-7](https://www.frbsf.org/wp-content/uploads/2011-0525.pdf)
- [OCC: Bulletin 2026-13, Model Risk Management: Revised Guidance](https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-13.html)
- [OCC: Bulletin 2026-54, Super Intelligence: Supervisory Framework](https://occ.gov/news-issuances/bulletins/2026/bulletin-2026-54.html)
- [OCC: Super Intelligence: Supervisory Framework (PDF)](https://occ.gov/news-issuances/news-releases/2026/nr-occ-2026-97a.pdf)
- [FDIC: Model Risk Management, Core Analysis Procedures (October 2025)](https://www.fdic.gov/risk-management-manual-examination-policies/rc-mrm.pdf)
- [NIST: AI 600-1, Generative Artificial Intelligence Profile (publication page)](https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence)
- [NIST: AI 600-1 (PDF)](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf)
- [Anthropic: Model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations)
- [Bank of England and FCA: Artificial intelligence in UK financial services, 2026](https://www.bankofengland.co.uk/report/2026/artificial-intelligence-in-uk-financial-services-2026)
- [PRA: SS1/23, Model risk management principles for banks (April 2026 version)](https://www.bankofengland.co.uk/-/media/boe/files/prudential-regulation/supervisory-statement/2026/liaf0126app5.pdf)

## Changelog

- December 13, 2026: First published.

*Last checked December 13, 2026. Written by Chris Wells, **lowob**.*
