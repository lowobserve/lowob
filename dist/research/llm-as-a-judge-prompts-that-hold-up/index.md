# Five LLM-as-a-judge prompts that hold up, with validation

Source: https://lowob.com/research/llm-as-a-judge-prompts-that-hold-up/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-14
Updated: 2026-12-23
Function: Strategy

> Summary: Five LLM judge prompts to copy: pass/fail, reference check, groundedness, pairwise and checklist, with how to validate each one and where it fails.

**Five judge prompts cover most grading work: a pass/fail verdict with a critique, a check against a reference answer, a claim-by-claim groundedness check, a pairwise comparison run in both orders, and a yes/no checklist. Each one below is ready to copy, with the published technique it comes from, the steps that validate it against human labels, any agreement figure its sources report and the places it breaks.**

**IN SHORT:** A judge prompt is finished when you've measured it against an expert's labels, not when it reads well. Label about 100 real outputs per failure type, hold most of them back, and report three numbers, which are agreement, the share of good outputs the judge passes and the share of bad outputs it catches. A judge that passes everything can still show 95% agreement.

**Download:** [the five prompts and the validation checklist as a Markdown file](https://lowob.com/assets/research/llm-as-a-judge-prompts-that-hold-up/llm-judge-prompts.md). Free to use and adapt with credit.

[LLM-as-a-judge explained](https://lowob.com/research/llm-as-a-judge-explained/) covers what judges are and their known biases, and [judge cost and validation](https://lowob.com/research/llm-as-a-judge-cost-and-validation/) covers what the calls cost. This page is the working kit.

## Which prompt for which job?

| Prompt | Use it when | Technique from | Agreement its source reports | Where it fails |
| --- | --- | --- | --- | --- |
| 1. Pass/fail with critique | One rule decides whether an output is acceptable | Husain, 2024; OpenAI guide | Over 90% with one expert after three revisions, in one worked case (Husain) | Vague rules; rare failures, where agreement flatters the judge |
| 2. Reference check | An expert has written the right answer | OpenAI guide (reference-guided grading) | Not published as a general figure | Questions with several right answers; an incomplete reference |
| 3. Groundedness | The answer has to come from supplied documents | Es et al., 2023 (Ragas) | Not covered here | Long sources; answers that are true but unsupported |
| 4. Pairwise, both orders | Choosing between two models or two prompts | Zheng et al., 2023; Wang et al., 2023 | Over 80%, level with human-to-human agreement, on chat preferences (Zheng) | Position and length bias if run in one order only |
| 5. Yes/no checklist | Several separate criteria on one output | Liu et al., 2023 (G-Eval); Anthropic | Spearman correlation of 0.514 with people on summarization scores (G-Eval) | One strong impression leaking across every question |

The agreement figures were read on the sources on December 14, 2026. Each one comes from that source's own task and judge model, so none of them is a promise for your data.

## Prompt 1: pass/fail with a critique

This is the default, with one rule, one verdict and the reasoning first.

> You are grading one reply from a support assistant.
>
> The rule: [one rule in one sentence, written by the person who owns the outcome].
>
> Customer message: {input}
>
> Assistant reply: {output}
>
> First write a critique of two to four sentences. Say what the reply did and whether that meets the rule. Quote the words in the reply that decide it.
>
> Then give the verdict alone on the last line: PASS, FAIL or UNKNOWN. Use UNKNOWN only when the message and the reply do not contain enough to decide.
>
> Examples graded by our expert: [three to six real examples, each with the message, the reply, the expert's critique and the expert's verdict. Include at least two FAIL examples.]

**Where it comes from.** Husain's guide has one domain expert make a pass/fail call on each output and write a critique, then reuses those critiques as the examples in the judge prompt. OpenAI's evaluation guide says: "Use pairwise comparison or pass/fail for more reliability." The UNKNOWN option follows Anthropic's advice to give a model grader a way out when it lacks the information to decide.

**Validate it.** Run the judge on the test labels you held back and count three things, which are its agreement with the expert, the share of the expert's passes it also passes, and the share of the expert's fails it also fails. Read every disagreement before you change the prompt, because in some of them the problem will be the expert's rule and not the judge.

**Where it fails.** It struggles with vague rules ("is the reply helpful?") and with rare failures. In Husain's example, when 5% of outputs are bad, a judge that passes everything scores 95% agreement and catches nothing.

## Prompt 2: check against a reference answer

Use this for questions with a known right answer, such as a policy figure, a calculation or a required step.

> You are checking an answer against a reference answer written by an expert.
>
> Question: {input}
>
> Reference answer: {reference}
>
> Answer to check: {output}
>
> List each fact in the reference answer that the question requires. For each one, say whether the answer to check states it, contradicts it or leaves it out.
>
> Wording may differ from the reference. Facts may not. Give no credit for extra detail, length or a confident tone.
>
> Last line, one word: CORRECT if every required fact is stated and none is contradicted. Otherwise INCORRECT.

**Where it comes from.** OpenAI's guide lists reference-guided grading, which means scoring against a gold answer, as one of three judge formats. Zheng and colleagues name limited reasoning ability among the weaknesses of LLM judges, and in **lowob**'s reading a reference answer takes the reasoning out of the judge's hands and leaves it with a comparison.

**Validate it.** Build the test labels from pairs an expert has marked correct and incorrect, and include near misses, like the right answer with one wrong number, or a correct answer phrased nothing like the reference. For exact values such as amounts, dates and IDs, code is a better check than any judge.

**Where it fails.** It has trouble when several answers are right and the reference holds only one, and when the reference itself is incomplete. Both show up as correct answers marked INCORRECT.

## Prompt 3: groundedness, claim by claim

This one is for assistants that answer from retrieved documents, a help center or a policy file.

> You are checking whether an answer is supported by the source text. Use only the source text. Do not use outside knowledge, even where a claim is true.
>
> Source text: {context}
>
> Answer: {output}
>
> Step 1. List every factual claim in the answer, one per line.
>
> Step 2. After each claim write SUPPORTED and quote the sentence in the source text that supports it, or write UNSUPPORTED.
>
> Step 3. On the last line write: supported claims / total claims.
>
> A claim that goes beyond the source text is UNSUPPORTED, however reasonable it sounds.

**Where it comes from.** The Ragas paper (Es and colleagues, 2023) proposed scoring retrieval-augmented answers without human reference answers, and Ragas's documentation computes faithfulness the same way as this prompt: split the response into claims, check each against the retrieved context, and take the ratio. An answer passes when the ratio is 1.

**Validate it.** Label claim by claim instead of answer by answer. Take 30 answers, have an expert mark each claim supported or not, and compare them one claim at a time. Plant some known failures too, such as an answer with one invented figure, and an answer that's true but appears nowhere in the source.

**Where it fails.** Long source texts are a problem because the supporting sentence is easy to miss, and so are claims that are implied but not stated. It also says nothing about whether the right documents were retrieved, which is a separate check.

## Prompt 4: pairwise comparison, run in both orders

This is for choosing between two models or two prompts on the same inputs.

> Two assistants answered the same request. Decide which answer better meets the criterion.
>
> Criterion: [one criterion in one sentence].
>
> Request: {input}
>
> Answer 1: {first}
>
> Answer 2: {second}
>
> Compare the answers on the criterion only. Ignore length, formatting and tone unless the criterion names them.
>
> Write three sentences of reasoning. Then, alone on the last line: 1, 2 or TIE.

Run it twice per input, with the answers swapped. An answer wins only if it wins in both orders. Anything else is a tie and goes to a person.

**Where it comes from.** Zheng and colleagues studied pairwise judging and found strong judges reached "over 80% agreement" with human preferences, while documenting position, verbosity and self-enhancement biases. Wang and colleagues showed how large the position effect can be: by changing only the order of the answers, one model could be made to beat another on 66 of 80 queries. Their balanced position calibration, combining results across both orders, is the swap rule above.

**Validate it.** Have a person pick the winner on 50 pairs without seeing which system wrote which. Count agreement on the pairs where the judge was consistent across orders, and separately count how often it flipped. A high flip rate means the two answers are close or the criterion is loose.

**Where it fails.** It breaks if you run it in one order only, or when one answer is much longer. It also only ranks, so two bad answers still produce a winner, and that's why [How to compare two AI models on your own tasks](https://lowob.com/research/how-to-compare-two-ai-models-on-your-own-tasks/) uses pass/fail per model.

## Prompt 5: a yes/no checklist

Reach for this when replies have to meet several separate criteria at once.

> You are filling in a review form for one reply. Answer each question separately. Do not let one answer influence another.
>
> Request: {input}
>
> Reply: {output}
>
> For each question, write one sentence of evidence quoted from the reply, then YES or NO.
>
> 1. [First criterion, written so that YES is good.]
> 2. [Second criterion.]
> 3. [Third criterion.]
>
> Last line: the answers in order, for example: 1 YES, 2 NO, 3 YES.

**Where it comes from.** G-Eval (Liu and colleagues, 2023) introduced judging with chain-of-thought reasoning and a form-filling format. The checklist keeps the form and swaps G-Eval's numeric scales for yes/no answers, in line with the OpenAI guidance above. G-Eval's best result, a Spearman correlation of 0.514 with human scores on summarization, is a reminder of how loosely graded scales track people.

**Validate it.** Measure agreement per question, not per form. A checklist that agrees 90% overall can hide one question at 60%. Anthropic's agent evaluation guide recommends grading each dimension with its own isolated judge, so a question that lags gets moved into its own Prompt 1.

**Where it fails.** The trouble comes when one strong impression colors every answer, and **lowob**'s rule of thumb is to stop at about five questions. G-Eval's authors also flagged a possible bias in LLM judges toward LLM-generated text.

## How is any of them validated?

All five go through the same six steps.

1. **Label.** One person who owns the outcome labels real outputs. Husain's guide suggests about 100 per failure type and notes that under 60 the confidence intervals are often too wide.
2. **Split.** Use 10 to 20% as examples inside the prompt, and 40 to 45% each for a development set and a final test set, with 30 to 50 passes and 30 to 50 fails in each where possible (Husain). By **lowob**'s arithmetic, 30 of each in the test set takes about 135 to 150 labels in total, so treat 100 as the minimum.
3. **Tune on the development set.** Read every disagreement, and expect the rules to move. Shankar and colleagues call this criteria drift, observing that "users need criteria to grade outputs, but grading outputs helps users define criteria."
4. **Measure once on the test set.** Agreement, the share of true passes the judge passes, and the share of true fails it catches.
5. **Check for bias.** Swap the answer order for pairwise prompts, pad a few answers to test for length bias, and where possible use a judge from a different model family than the system you're grading.
6. **Re-validate on any change** to the judge model, the prompt or the rule. Langfuse's documentation puts the standard plainly: "check that it scores cases the way your reviewers would."

## Worked example: reading the three numbers

The numbers here are illustrative.

Say a team validates Prompt 1 on a test set of 80 replies that its support lead labeled, with 40 passes and 40 fails. The judge passes 37 of the 40 good replies and fails 33 of the 40 bad ones.

- Agreement: (37 + 33) ÷ 80 = 70 ÷ 80 = 87.5%.
- Good replies passed: 37 ÷ 40 = 92.5%.
- Bad replies caught: 33 ÷ 40 = 82.5%.

Now put that judge on 20,000 production replies a month, of which 5% (1,000) are bad:

- Bad replies caught: 1,000 × 82.5% = 825. Missed: 175.
- Good replies flagged in error: 19,000 × 7.5% = 1,425.
- Total flagged: 825 + 1,425 = 2,250, of which 825 ÷ 2,250 = 37% are real failures.

So in production, an 87.5% judge flags mostly good replies and still misses 175 bad ones. Whether that's acceptable depends on what a missed failure costs you and who reviews the flags, which is why the three numbers matter more than the headline one.

Those rates carry a margin too, because the test set is small. With only 40 bad replies in it, the 82.5% catch rate has a 95% interval of about plus or minus 12 points, so in a month the judge could be missing anywhere from about 60 bad replies to about 290. Labeling more good replies won't narrow that, so if missed failures are what worries you, spend the labeling time on finding more bad ones.

The judge calls are the cheap part. At [about $0.006 a call](https://lowob.com/research/llm-as-a-judge-cost-and-validation/) on Claude Sonnet 5.6 or 5.5, for a 2,000-token prompt and a 200-token verdict, all 20,000 replies come to about $120 a month. Someone still has to read the 2,250 flags, and at two minutes each that's 75 hours.

## Common questions

### What is the most reliable LLM-as-a-judge prompt format?

The most reliable default is a pass/fail verdict on one rule, with a written critique ahead of it. OpenAI's evaluation guide recommends pairwise comparison or pass/fail over numeric scales for reliability, and Hamel Husain's guide builds the judge from an expert's pass/fail labels and critiques.

### What agreement with human labels is good enough for a judge?

There's no universal threshold. Zheng and colleagues reported over 80% agreement for pairwise chat preferences in 2023, and Husain's worked case got past 90% after three prompt revisions. Report the true positive rate and true negative rate too, since agreement alone hides a judge that passes everything.

### How many labeled examples are needed to validate a judge?

Husain's guide suggests about 100 labeled examples per failure mode, and notes that below 60 the confidence intervals are often too wide. It splits them 10 to 20% for examples in the prompt and 40 to 45% each for development and final test.

### Can the judge be the same model as the system it grades?

It can be, but a different model is the safer choice. Anthropic's documentation describes it as general best practice to grade with a different model from the one that produced the output, and G-Eval's authors flagged a possible bias in LLM judges toward LLM-generated text.

## Next move

Pick the one prompt that matches the failure costing you the most today, have the person who owns that outcome label 100 outputs, and measure the three numbers before the judge scores anything in production. The [25-task support agent set](https://lowob.com/research/golden-dataset-for-a-support-agent/) marks which tasks need a judge.

Building the labeled set, wiring judges into tracing and setting the sampling rate is **lowob** SYNAPSE work. **lowob** SYNAPSE audit: starting from $1,000, set by scope on a free one-hour consultation.

[Book **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena](https://arxiv.org/abs/2306.05685), Zheng et al., arXiv, submitted June 9, 2023, read December 14, 2026. Academic study; the agreement figure is for chat preference pairs.
- [Large Language Models are not Fair Evaluators](https://arxiv.org/abs/2305.17926), Wang et al., arXiv, submitted May 29, 2023, read December 14, 2026. Academic study of position bias; source of the 66 of 80 result and balanced position calibration.
- [G-Eval: NLG Evaluation using GPT-4 with Better Human Alignment](https://arxiv.org/abs/2303.16634), Liu et al., arXiv, submitted March 29, 2023, read December 14, 2026. Academic study; source of chain-of-thought with form-filling and the 0.514 correlation.
- [Ragas: Automated Evaluation of Retrieval Augmented Generation](https://arxiv.org/abs/2309.15217), Es et al., arXiv, submitted September 26, 2023, read December 14, 2026. Academic paper.
- [Faithfulness](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/faithfulness/), Ragas documentation, read December 14, 2026. Open-source project documentation; source of the claim-ratio method.
- [Who Validates the Validators?](https://arxiv.org/abs/2404.12272), Shankar et al., arXiv, submitted April 18, 2024, read December 14, 2026. Academic study; source of criteria drift.
- [Using LLM-as-a-Judge For Evaluation: A Complete Guide](https://hamel.dev/blog/posts/llm-judge/), Hamel Husain, October 29, 2024, modified September 1, 2026, read December 14, 2026. Practitioner guide; source of the critique method, sample sizes, splits and the 95% example.
- [Evaluation best practices](https://developers.openai.com/api/docs/guides/evaluation-best-practices), OpenAI documentation, read December 14, 2026. Model vendor guidance.
- [Demystifying evals for AI agents](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents), Anthropic Engineering, January 9, 2026, read December 14, 2026. Model vendor's engineering guidance.
- [Define success criteria and build evaluations](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests), Anthropic documentation, read December 14, 2026. Model vendor documentation; source of the different-model practice.
- [LLM-as-a-Judge](https://langfuse.com/docs/evaluation/evaluation-methods/llm-as-a-judge), Langfuse documentation, read December 14, 2026. Vendor documentation.

The five prompts are **lowob**'s wording of published techniques; none is copied from a source. The worked example is illustrative.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Five LLM-as-a-judge prompts that hold up, with validation. **lowob**. Published December 14, 2026, updated December 23, 2026. [https://lowob.com/research/llm-as-a-judge-prompts-that-hold-up/](https://lowob.com/research/llm-as-a-judge-prompts-that-hold-up/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.
