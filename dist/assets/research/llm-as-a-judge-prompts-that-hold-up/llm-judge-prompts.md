# Five LLM-as-a-judge prompts, with a validation checklist

Source: lowob RESEARCH, https://lowob.com/research/llm-as-a-judge-prompts-that-hold-up/ (December 14, 2026). Free to use and adapt with credit.

Text in {braces} is filled by code for each case. Text in [square brackets] is written once by the person who owns the outcome.

## Prompt 1: pass/fail with a critique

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

**Validate it.** Run the judge on the held-back test labels and count three things: agreement with the expert, the share of the expert's passes the judge also passes, and the share of the expert's fails the judge also fails. Read every disagreement before changing the prompt; some will be the expert's rule, not the judge.

**Where it fails.** On vague rules ("is the reply helpful?"), and on rare failures. Husain's example: when 5% of outputs are bad, a judge that passes everything scores 95% agreement and catches nothing.

## Prompt 2: check against a reference answer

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

**Where it comes from.** OpenAI's guide lists reference-guided grading, scoring against a gold answer, as one of three judge formats. Zheng and colleagues name limited reasoning ability among the weaknesses of LLM judges; in **lowob**'s reading, a reference answer takes the reasoning out of the judge's hands and leaves it a comparison.

**Validate it.** Build the test labels from pairs an expert has marked correct and incorrect, and include near misses: the right answer with one wrong number, and a correct answer phrased nothing like the reference. Exact values such as amounts, dates and IDs are better checked by code than by any judge.

**Where it fails.** When several answers are right and the reference holds only one, and when the reference itself is incomplete. Both show up as correct answers marked INCORRECT.

## Prompt 3: groundedness, claim by claim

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

**Validate it.** Label at the claim level, not the answer level. Take 30 answers, have an expert mark each claim supported or not, and compare claim by claim. Plant known failures: an answer with one invented figure, and an answer that is true but appears nowhere in the source.

**Where it fails.** On long source texts, where the supporting sentence is easy to miss, and on claims that are implied but not stated. It also says nothing about whether the right documents were retrieved; that is a separate check.

## Prompt 4: pairwise comparison, run in both orders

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

**Validate it.** Have a person pick the winner on 50 pairs without seeing which system wrote which. Count agreement on the pairs where the judge was consistent across orders, and separately count how often the judge flipped. A high flip rate means the two answers are close or the criterion is loose.

**Where it fails.** In one order only, and when one answer is much longer. It also only ranks: two bad answers still produce a winner. [How to compare two AI models on your own tasks](https://lowob.com/research/how-to-compare-two-ai-models-on-your-own-tasks/) uses pass/fail per model for that reason.

## Prompt 5: a yes/no checklist

> You are filling in a review form for one reply. Answer each question separately. Do not let one answer influence another.
>
> Request: {input}
>
> Reply: {output}
>
> For each question, write one sentence of evidence quoted from the reply, then YES or NO.
>
> 1. [First criterion, written so that YES is good.]
>
> 2. [Second criterion.]
>
> 3. [Third criterion.]
>
> Last line: the answers in order, for example: 1 YES, 2 NO, 3 YES.

**Where it comes from.** G-Eval (Liu and colleagues, 2023) introduced judging with chain-of-thought reasoning and a form-filling format. The checklist keeps the form and swaps G-Eval's numeric scales for yes/no answers, in line with the OpenAI guidance above. G-Eval's best result, a Spearman correlation of 0.514 with human scores on summarization, is a reminder of how loosely graded scales track people.

**Validate it.** Measure agreement per question, not per form. A checklist that agrees 90% overall can hide one question at 60%. Anthropic's agent evaluation guide recommends grading each dimension with its own isolated judge, so a question that lags gets moved into its own Prompt 1.

**Where it fails.** When one strong impression colors every answer, and past about five questions. G-Eval's authors also flagged a possible bias in LLM judges toward LLM-generated text.

## Validation checklist (the same for all five)

- [ ] **Label.** One person who owns the outcome labels real outputs. Husain's guide suggests about 100 per failure type and notes that under 60 the confidence intervals are often too wide.
- [ ] **Split.** Use 10 to 20% as examples inside the prompt, and 40 to 45% each for a development set and a final test set, with 30 to 50 passes and 30 to 50 fails in each where possible (Husain).
- [ ] **Tune on the development set.** Read every disagreement. Expect the rules to move: Shankar and colleagues call this criteria drift, observing that "users need criteria to grade outputs, but grading outputs helps users define criteria."
- [ ] **Measure once on the test set.** Agreement, the share of true passes the judge passes, and the share of true fails it catches.
- [ ] **Check for bias.** Swap answer order for pairwise prompts, pad a few answers to test length bias, and use a judge from a different model family than the system being graded where possible.
- [ ] **Re-validate on any change** to the judge model, the prompt or the rule. Langfuse's documentation puts the standard plainly: "check that it scores cases the way your reviewers would."

## The three numbers to report

| Number | How it is counted |
|---|---|
| Agreement | Cases where judge and expert give the same verdict, divided by all cases |
| Good outputs passed | Expert passes that the judge also passes, divided by all expert passes |
| Bad outputs caught | Expert fails that the judge also fails, divided by all expert fails |

Judge model and version: ____________  Prompt version: ____________  Labeled by: ____________  Test set size: ____  Date validated: ____________
