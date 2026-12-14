---
id: "BD-07"
title: "LLM Evaluation Metrics: Which Predict Production Quality"
slug: "llm-evaluation-metrics"
author: "Chris Wells"
author_url: "https://lowob.com/about/#chris"
status: "ready-to-publish"
type: "new"
datePublished: "2026-12-13"
dateModified: "2026-12-13"
canonical_candidate: "https://lowob.com/research/llm-evaluation-metrics/"
primary_section: "Strategy"
search_query: "llm evaluation metrics"
secondary_queries: ["top automated evaluation platforms for llm reliability", "ai observability and evaluation platform", "best llm evaluation platform", "llm as a judge accuracy", "pass@k vs pass^k", "rag faithfulness metric", "how many test cases for llm eval"]
seo_title: "LLM Evaluation Metrics: Which Predict Production Quality"
meta_description: "No study found here ties LLM eval scores to production quality. What exact match, BLEU, judges, faithfulness and pass^k miss, and how many test cases to run."
aeo_question: "Which LLM evaluation metrics predict production quality?"
ai_summary: "No published study read for this page ties offline LLM eval scores to live production outcomes, so every metric is a proxy. The evidence that exists is agreement with human raters: a GPT-4 judge matched human preferences over 80% of the time in a 2023 study, G-Eval reached a Spearman correlation of 0.514 on summaries, and BLEU's correlation with humans ranged from about -0.43 to 0.90 on similar translation tasks. Use string checks for regressions, a judge validated on your own labels for quality, faithfulness for RAG, pass^k for agents, and report a confidence interval with every score."
social_description: "Which LLM eval metrics track real quality? The published evidence, metric by metric, plus why 100 test cases leave an 80% pass rate uncertain by almost 8 points."
visual_alt: "With 100 test cases, an 80% pass rate is only known to plus or minus 7.8 points. Illustrative bar chart of 95% interval half-widths: 50 cases 11.1 points, 100 cases 7.8, 200 cases 5.5, 400 cases 3.9, 1,000 cases 2.5."
robots: "index,follow"
language: "en-US"
reading_time: "12-minute read"
pillar: "Strategy"
charts: ["/assets/research/batch-d/llm-evaluation-metrics-1.svg", "/assets/research/batch-d/llm-evaluation-metrics-2.svg", "/assets/research/batch-d/llm-evaluation-metrics-3.svg"]
related_services: ["lowob SYNAPSE"]
cta_source: "batchd-bd-07"
---

# LLM evaluation metrics: which ones predict production quality

*By [Chris Wells](https://lowob.com/about/#chris) · Published December 13, 2026 · Updated December 13, 2026 · 12-minute read · Strategy*

<section id="answer">

**The research for this page found no published study showing that any LLM evaluation metric predicts production quality directly. What the research shows is agreement with human raters, and it varies a lot by metric: a GPT-4 judge matched human preferences over 80% of the time in a 2023 study, while BLEU's correlation with human ratings swung from about -0.43 to 0.90 on similar translation tasks. Use string checks for regressions, a judge you've checked against your own labels for open-ended quality, faithfulness for RAG answers and repeated-trial success for agents, and put cost, latency and a confidence interval next to every score.**

</section>

**IN SHORT:** Each metric family misses something specific. String checks miss correct answers phrased differently. BLEU says little about a single output. Judges carry position and length bias. Faithfulness can't tell when the source document is wrong, and a single pass rate hides how often an agent fails on the next try. The number of test cases matters as much as the metric: at 100 cases, an 80% pass rate is only known to about plus or minus 7.8 points. If you're new to evals, start with [what AI evals are](/research/what-are-ai-evals/), then come back here to choose what to score.

## Key facts

| Fact | Detail |
|---|---|
| Metric families | Metric-based (exact match, string match, ROUGE and BLEU, function call accuracy, executable evals such as text-to-SQL), human, and LLM-as-judge (pairwise, single-answer, reference-guided) ([OpenAI](https://developers.openai.com/api/docs/guides/evaluation-best-practices), checked December 13, 2026) |
| BLEU validity | Review of 284 correlations from 34 papers; about -0.43 to 0.90 on similar WMT tasks; one study tested real task outcomes, with low or negative results ([Computational Linguistics](https://direct.mit.edu/coli/article/44/3/393/1598/A-Structured-Review-of-the-Validity-of-BLEU)) |
| GPT-4 as judge | Over 80% agreement with human preferences, the same level as humans agree with each other ([Zheng et al., 2023](https://arxiv.org/abs/2306.05685)) |
| G-Eval | Spearman 0.514 with human judgments on summarization ([Liu et al., 2023](https://arxiv.org/abs/2303.16634)) |
| Ragas Faithfulness | Supported claims divided by total claims, scored 0 to 1 ([Ragas](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/faithfulness/), checked December 13, 2026) |
| Codex on HumanEval | 28.8% of problems solved; 70.2% with 100 samples per problem ([Chen et al., 2021](https://arxiv.org/abs/2107.03374)) |
| τ-bench agents | Under 50% of tasks solved; pass^8 below 25% in retail ([Yao et al., 2024](https://arxiv.org/abs/2406.12045)) |
| Error bars | 95% interval = score ± 1.96 × standard error; clustered standard errors can be over three times the naive ones ([Anthropic](https://www.anthropic.com/research/statistical-approach-to-model-evals), checked December 13, 2026) |

## What is an LLM evaluation metric?

An LLM evaluation metric is a rule that turns a model's output into a score you can compare across prompts, models and releases. The rule can be a string comparison, a formula, a person's rating or another model's verdict. What it can't be is a guarantee: each one is a proxy for the thing you care about, which is whether the output did its job for a real user.

[OpenAI's evaluation best practices guide](https://developers.openai.com/api/docs/guides/evaluation-best-practices) sorts evals into three groups. Metric-based evals include exact match, string match, ROUGE and BLEU, function call accuracy and executable evals such as text-to-SQL. Human evals use people. LLM-as-judge evals use a model, either comparing two answers (pairwise), scoring one answer alone (single-answer) or scoring against a reference answer (reference-guided). The guide says metric-based evals suit regression testing but may miss nuance.

The same guide lists the mistakes it sees most: overly generic metrics such as perplexity or BLEU on its own, test sets that don't look like production traffic, "vibe-based" evals and ignoring human feedback. It also says to log everything during development so real cases can become eval cases, and to run evals on every change.

Now the uncomfortable part. The title asks which metrics predict production quality, and the honest answer is that the research for this page found no published study correlating offline eval scores with live production outcomes such as user satisfaction or resolution rates for LLM apps. The evidence that exists measures agreement with human raters, which is one step removed. The [BLEU review](https://direct.mit.edu/coli/article/44/3/393/1598/A-Structured-Review-of-the-Validity-of-BLEU) found just one study that tested BLEU against real task outcomes, and that one came out low or negative.

| Family | Examples | Fits | What it misses | Published figure in the sources read |
|---|---|---|---|---|
| Exact and string match | Exact match, string match, function call accuracy | Labels, IDs, extracted fields, tool calls | Correct answers worded differently | None cited in the sources read |
| Executable | Text-to-SQL, code tests | Queries and code | Anything the tests don't check | Codex: 28.8% vs 70.2% with 100 samples |
| Overlap | BLEU, ROUGE-L | System-level translation comparisons | Meaning and facts in a single output | BLEU: about -0.43 to 0.90 on similar tasks |
| Judge and rubric | Pairwise, single-answer, G-Eval | Open-ended quality | Position, length and self-preference bias | Over 80% agreement; Spearman 0.514 |
| Groundedness | Ragas Faithfulness, HHEM-2.1-Open | RAG answers | Whether the source itself is right | None cited in the sources read |
| Task success | pass@k, pass^k | Code and agents | Cost of getting there | τ-bench: under 50% of tasks |
| Cost and latency | Cost per run, response time | Trade-offs between variants | Quality itself | No standard eval metric found |

## When are exact match and string checks enough?

They're enough when there is one right answer and you can write it down. **Exact match** means the output equals the expected answer character for character. **String match** is looser: the output contains, starts with or matches a pattern. **Function call accuracy** checks that a model picked the right tool and passed valid arguments.

These fit classification labels, extracted fields such as an invoice number, routing decisions and tool calls. An **executable eval** goes one step further: for text-to-SQL, you run the generated query and check what it returns. Each gives the same answer every time you run it, and OpenAI's guide names metric-based evals as the fit for regression testing.

They're not for summaries, emails, support replies or anything else where two different wordings can both be right. A string check will fail a correct answer that says "Nov. 3" instead of "November 3," and it will pass a confident answer that contains the right keyword in the wrong sentence. Executable evals have their own blind spot: a query can run and return rows and still answer a slightly different question than the user asked, and no test catches what nobody wrote a test for.

The **lowob** view: put string and executable checks in every eval set first, for every field that has a right answer, and spend judge calls only on what's left.

## Do BLEU and ROUGE predict quality?

BLEU mostly doesn't, outside system-level translation comparisons, and the sources read for this page include no equivalent review for ROUGE. **BLEU** scores how many word sequences in an output overlap with one or more reference texts, and was built for machine translation. **ROUGE** is a similar overlap family used for summaries; ROUGE-L looks at the longest shared sequence of words.

The best evidence on BLEU is "A Structured Review of the Validity of BLEU," published in [Computational Linguistics](https://direct.mit.edu/coli/article/44/3/393/1598/A-Structured-Review-of-the-Validity-of-BLEU). It pooled 284 correlations between BLEU and human judgments from 34 papers. At the system level in machine translation, where you compare one translation system against another across many sentences, correlations were mostly medium or high, so the review treats BLEU as useful there as a diagnostic. At the level of individual texts, correlations were low. For other kinds of language generation they were poor, and the review says the evidence does not support using BLEU to judge individual texts. Even on similar WMT translation tasks, correlations ran from about -0.43 to 0.90.

![BLEU's human correlation spans -0.43 to 0.90 on similar WMT tasks. Chart of published agreement with humans: BLEU on similar WMT tasks -0.43 to 0.90, G-Eval with GPT-4 Spearman 0.514 on summaries, and a GPT-4 judge over 80% agreement with human preferences.](/assets/research/batch-d/llm-evaluation-metrics-3.svg)
*Chart: **lowob** RESEARCH. Source: A Structured Review of the Validity of BLEU (Computational Linguistics); Liu et al., 2023; Zheng et al., 2023*

A correlation from -0.43 to 0.90 on similar tasks means you can't know in advance which end your task sits on. OpenAI's guide lists "BLEU alone" as an anti-pattern. Its own illustrative target for a summarization eval does use ROUGE-L, at 0.40 or above on 1,000 held-out pairs, but pairs it with a G-Eval coherence score of at least 80%. Those are OpenAI's examples and should be read as such, since the guide doesn't present them as benchmarks.

Who BLEU and ROUGE are for: teams comparing translation or summarization systems over a large set, as a cheap early warning. They're not for scoring one support reply or one sales email, and they're not a quality bar on their own.

## How reliable are rubric scores and LLM-as-judge metrics?

Reasonably close to human ratings in the published studies, with known biases you have to test for. An **LLM-as-judge** metric asks one model to grade another's output, usually against a **rubric**, a written list of what a good answer contains.

The study most often cited is Zheng et al., ["Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena"](https://arxiv.org/abs/2306.05685) (June 2023, revised December 2023). It found a GPT-4 judge reached over 80% agreement with human preferences, the same level at which humans agree with each other. It also named the biases: **position bias** (favoring the answer shown first), **verbosity bias** (favoring longer answers), **self-enhancement bias** (favoring answers from the judge's own model) and limited reasoning ability.

[G-Eval](https://arxiv.org/abs/2303.16634) (Liu et al., March 2023) used GPT-4 with step-by-step reasoning and a form to fill in, and reached a **Spearman correlation** of 0.514 with human judgments on summarization, beating earlier methods. Spearman measures how well two rankings agree, from -1 (opposite order) to 1 (same order), so 0.514 beat the earlier methods in that study and is still a long way from a human stand-in. The authors also flag a possible bias toward text written by LLMs.

OpenAI's guide gives the working rules: watch for position and verbosity bias, prefer pairwise comparisons or pass/fail over fine-grained scores, control for length, and ask the judge for its reasoning before its score. It says to scale a judge only once it consistently agrees with human labels.

Both studies date from 2023 and used GPT-4. Your judge, your rubric and your domain differ, so the 80% figure tells you a judge can work, and says nothing about whether yours does. The tests to run are covered in [LLM-as-a-judge explained](/research/llm-as-a-judge-explained/), and the cost of judge calls and the validation file in [what judge calls cost and how to validate a judge](/research/llm-as-a-judge-cost-and-validation/).

## How do you measure groundedness in RAG answers?

Break the answer into claims and check each one against the retrieved context. **Groundedness**, which Ragas calls **faithfulness**, asks whether an answer sticks to the documents a [retrieval-augmented generation (RAG)](/research/what-is-retrieval-augmented-generation/) system pulled in.

[Ragas defines Faithfulness](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/faithfulness/) as the number of claims in the response supported by the retrieved context, divided by the total number of claims, scored from 0 to 1. The response is split into claims and each claim is checked against the context. In Ragas's own example, one of two claims is supported, so the score is 0.5. Ragas also offers a version that swaps the LLM check for Vectara's HHEM-2.1-Open, a T5-based classifier trained to spot hallucinations. Related Ragas metrics cover the retrieval step and the answer's fit: Context Precision, Context Recall, Context Entities Recall, Noise Sensitivity and Response Relevancy. The Ragas page says its legacy API is slated for deprecation in version 0.4 and removal in 1.0 (checked December 13, 2026), so pin your version.

For targets, OpenAI's guide gives an illustrative Q&A example: context recall of at least 0.85 and context precision above 0.7. Treat those as OpenAI's examples, since no published study shows they mark good production quality.

What faithfulness misses follows from the definition. It measures consistency with the retrieved context, so an answer that faithfully repeats an out-of-date price list scores 1. It also can't tell you the retriever skipped the one document that mattered; that's what the context metrics are for. Score faithfulness and retrieval separately, and keep a few cases where the right answer is "the documents don't say." For how invented facts arise in the first place, see [what AI hallucination is](/research/what-is-ai-hallucination/).

## How should you score agents: task success, pass@k or pass^k?

Score the final outcome, and score it over repeated tries. **Task success** means the agent left the system in the state you wanted: refund issued, record updated, ticket closed. **pass@k** is the chance that at least one of k tries succeeds. **pass^k** is the chance that all k tries succeed.

The two come from different settings. In code generation, Chen et al. ([2021](https://arxiv.org/abs/2107.03374)) reported that Codex solved 28.8% of HumanEval problems, and 70.2% when it drew 100 samples per problem. That kind of repeated sampling is the idea behind pass@k, and it makes sense when a person or a test suite picks the one good answer. For agents, Yao et al. introduced pass^k in [τ-bench](https://arxiv.org/abs/2406.12045) (June 2024) to measure reliability over repeated trials. State-of-the-art function-calling agents such as gpt-4o succeeded on under 50% of tasks, and pass^8 was below 25% in the retail domain.

The gap between the two numbers gets wide fast. This illustrative example assumes a 60% chance of success on each try and independent tries.

| Tries (k) | pass@k = 1 − 0.4^k | pass^k = 0.6^k |
|---|---|---|
| 1 | 60.0% | 60.0% |
| 2 | 1 − 0.16 = 84.0% | 0.36 = 36.0% |
| 4 | 1 − 0.0256 = 97.4% | 0.1296 = 13.0% |
| 8 | 1 − 0.00066 = 99.9% | 0.0168 = 1.7% |

![At 60% per try, all eight tries succeed only 1.7% of the time. Illustrative grouped bar chart of pass@k and pass^k at k of 1, 2, 4 and 8 for a 60% per-try success rate: pass@k rises to 99.9% while pass^k falls to 1.7%.](/assets/research/batch-d/llm-evaluation-metrics-2.svg)
*Chart: **lowob** RESEARCH. Source: **lowob** worked example, illustrative; pass^k as introduced in Yao et al., τ-bench (2024)*

The same agent looks nearly perfect on one number and unusable on the other. For an agent that acts without a person choosing among attempts, pass^k is the number to report. Nobody picks the best of several tries: each customer gets whichever try comes out, and pass^k shows how often the agent gets the same task right every time. pass@k fits a coding assistant where a developer reviews several drafts. How to build the task set and graders is in [how to evaluate an AI agent](/research/how-to-evaluate-an-ai-agent/), and a worked set of business tasks is in [agent evaluation with twenty real commercial tasks](/research/agent-evaluation-with-twenty-real-commercial-tasks/).

## Why do cost and latency belong in the scorecard?

Because a quality score on its own rewards spending. If a variant wins by sampling more, calling a bigger model or looping longer, the quality metric goes up and nothing on the scorecard shows what that cost.

The Codex numbers show the mechanism. Going from 28.8% to 70.2% took 100 samples per problem, which means roughly 100 times the generation of a single answer, plus the work of picking the winner. Agent retries and judge calls work the same way: each one is real tokens. None of the primary sources read for this page defines a standard latency metric for LLM evals, so there's no official definition to cite here. Measure the time a user actually waits for the whole task, and record cost per run from the same traces you score.

Report three columns side by side for every variant: the quality metric, cost per run and time to complete. [How to track the cost of each AI agent run](/research/ai-agent-cost-per-run/) covers the cost side, including retries and tool fees. Teams running a single low-volume internal prompt can skip this; it matters once volume makes a few cents per call add up.

## How many test cases do you need?

Enough that the score's uncertainty is smaller than the change you want to detect. That usually means more cases than teams expect, and a confidence interval reported with every score.

Anthropic's research note ["A statistical approach to model evaluations"](https://www.anthropic.com/research/statistical-approach-to-model-evals) (November 19, 2024, with the paper "Adding Error Bars to Evals," arXiv 2411.00640) recommends reporting the **standard error of the mean** with each score, so a 95% **confidence interval** is the score plus or minus 1.96 times the standard error. It adds four practices:

- **Cluster** standard errors when questions share a source, such as several questions about the same document. On popular evals, clustered standard errors can be over three times the naive ones.
- **Resample** answers to the same question to cut the noise that comes from the model's own randomness.
- **Compare models with paired differences**, question by question, since question scores correlate between 0.3 and 0.7 across frontier models.
- **Use power analysis** to choose the number of questions before running the eval.

For a pass/fail metric, the arithmetic looks like this. The illustrative example uses an 80% pass rate and assumes independent cases, with half-width = 1.96 × √(0.8 × 0.2 ÷ n).

| Test cases (n) | Standard error | 95% interval | Arithmetic |
|---|---|---|---|
| 50 | 0.0566 | ±11.1 points | √(0.16 ÷ 50) = 0.0566; × 1.96 = 0.111 |
| 100 | 0.0400 | ±7.8 points | √(0.16 ÷ 100) = 0.040; × 1.96 = 0.078 |
| 200 | 0.0283 | ±5.5 points | √(0.16 ÷ 200) = 0.0283; × 1.96 = 0.055 |
| 400 | 0.0200 | ±3.9 points | √(0.16 ÷ 400) = 0.020; × 1.96 = 0.039 |
| 1,000 | 0.0126 | ±2.5 points | √(0.16 ÷ 1,000) = 0.0126; × 1.96 = 0.025 |

![With 100 test cases, an 80% pass rate is only known to plus or minus 7.8 points. Illustrative bars of 95% interval half-widths: 50 cases 11.1 points, 100 cases 7.8, 200 cases 5.5, 400 cases 3.9, 1,000 cases 2.5.](/assets/research/batch-d/llm-evaluation-metrics-1.svg)
*Chart: **lowob** RESEARCH. Source: **lowob** worked example, illustrative; method from Anthropic, A statistical approach to model evaluations (2024)*

At 100 cases, an 80% score means somewhere from about 72% to 88%. A prompt change that moves the score five points sits well inside that range. If your cases cluster and the standard error comes out three times the naive figure, the 100-case half-width becomes about ±23 points (7.8 × 3 = 23.4). For comparing two variants, Anthropic's note recommends paired differences on the same questions over comparing two separate scores.

Small sets still have a job. A few dozen hand-picked cases catch obvious breakage and are where every eval set starts; [how to evaluate an AI agent](/research/how-to-evaluate-an-ai-agent/) covers starting sizes. They're not enough to rank two good variants against each other, and a dashboard that shows a score without its interval invites exactly that mistake.

## Which metrics should a production team track?

A short scorecard, layered by cost, with every row tied to a decision. The table is **lowob**'s synthesis of the sources above.

| Layer | Metric | Grader | When to run | Who it's not for |
|---|---|---|---|---|
| Hard checks | Exact match, function call accuracy, executable tests | Code | Every change, every case | Nobody; always worth it |
| Open-ended quality | Pass/fail or pairwise judge on a rubric | LLM judge, checked against human labels | Every release; a sample of live traffic | Teams without labeled examples to validate against |
| RAG | Faithfulness plus context recall and precision | LLM or classifier | Every release | Apps with no retrieval step |
| Agents | Task success and pass^k | Code on the final state | Every release, several tries per task | Single-call apps |
| Reliability of the number | 95% interval, clustered where needed | Arithmetic | Every reported score | Nobody |
| Trade-offs | Cost per run, time to complete | Traces | Every variant compared | One low-volume internal prompt |
| Reality check | Human review of a sample | People | Monthly, or after any judge change | Nobody |

The platforms that run these checks are compared in [LLM evaluation platforms compared](/research/llm-evaluation-platforms-compared/), and teams leaving OpenAI's own tooling can start with [OpenAI Evals alternatives](/research/openai-evals-alternatives/). The full tool list sits in the [observability and evals stack](/synapse/stack/observability-and-evals/), and [prompt management tools: versioning, rollback and lock-in](/research/prompt-management-tools/) covers tying each score to the prompt version that produced it.

## What **lowob** would do

1. Write the one production outcome you care about for each task, such as "ticket resolved without reopening," before choosing any metric.
2. Cover every field with a single right answer using string or executable checks, and keep BLEU and ROUGE out of release gates.
3. Label 100 real cases by hand, run the judge on them, and record agreement before letting the judge score live traffic.
4. Report pass^k for agents, with at least three tries per task, and an interval next to every score.
5. Put cost per run and time to complete beside quality for every variant, and once a quarter compare eval scores with the outcome from step 1 to see whether they move together.

## Common questions

### What are LLM evaluation metrics?
Rules that turn a model's output into a comparable score. OpenAI's guide groups them as metric-based (exact match, string match, BLEU and ROUGE, function call accuracy, executable tests), human, and LLM-as-judge.

### Which LLM evaluation metric best predicts production quality?
None, on the evidence found. The research for this page found no study tying offline eval scores to live LLM app outcomes. A judge validated against your own human labels is the closest proxy for open-ended quality, and task success on the final state is the closest for agents.

### Is BLEU a good metric for LLMs?
Not for single outputs. A review of 284 BLEU correlations found them mostly medium or high only for system-level machine translation, low for individual texts and poor for other generation tasks.

### How accurate is LLM-as-a-judge?
In Zheng et al. (2023), a GPT-4 judge agreed with human preferences over 80% of the time, about the rate at which humans agree with each other. It showed position, verbosity and self-enhancement bias, so measure agreement on your own labeled cases.

### What is faithfulness in RAG evaluation?
The share of claims in an answer that the retrieved context supports, scored 0 to 1. In Ragas, one supported claim out of two scores 0.5. It doesn't check whether the source itself is correct.

### What is the difference between pass@k and pass^k?
pass@k is the chance at least one of k tries succeeds; pass^k is the chance all k succeed. At 60% per try with independent tries, pass@8 is 99.9% and pass^8 is 1.7%.

### How many test cases do you need for an LLM eval?
Enough that the confidence interval is narrower than the change you care about. In an illustrative pass/fail eval at 80%, 100 independent cases give about ±7.8 points and 1,000 give about ±2.5.

### Should you report error bars on eval scores?
Yes. Anthropic's 2024 note recommends a standard error with every score, clustered when questions share a source, since clustered errors can be over three times the naive ones.

### What is the best LLM evaluation platform?
It depends on how you want scores billed and whether you need to self-host. Five platforms are compared on those terms in [LLM evaluation platforms compared](/research/llm-evaluation-platforms-compared/).

### What does an AI observability and evaluation platform do?
It records traces of your model calls and runs scores on them, offline on test sets and online on live traffic. See [what LLM observability is](/research/what-is-llm-observability/) and the [top LLM observability and evaluation platforms](/research/top-5-llm-observability-and-evaluation-platforms/).

## Next move

Take your current eval set, count the cases and put a 95% interval on this week's score. If the interval is wider than the last change you shipped on, add cases before trusting the next comparison. New to the method? Start with [what AI evals are](/research/what-are-ai-evals/).

[Book **lowob** SYNAPSE](/contact/?offer=synapse&source=batchd-bd-07) to wire evals, traces and cost per run into one scorecard. Mapping the rest of your stack? Try the free [stack builder](/synapse/stack/).

Building a tool that belongs here? [Suggest it for review](/contact/?offer=review&source=batchd-bd-07).

## Related research

- [What are AI evals?](/research/what-are-ai-evals/)
- [How to evaluate an AI agent](/research/how-to-evaluate-an-ai-agent/)
- [LLM-as-a-judge explained](/research/llm-as-a-judge-explained/)
- [LLM-as-a-judge: what judge calls cost and how to validate a judge](/research/llm-as-a-judge-cost-and-validation/)
- [LLM evaluation platforms compared](/research/llm-evaluation-platforms-compared/)
- [How to track the cost of each AI agent run](/research/ai-agent-cost-per-run/)

## Sources

- [OpenAI: Evaluation best practices](https://developers.openai.com/api/docs/guides/evaluation-best-practices) (checked December 13, 2026)
- [A Structured Review of the Validity of BLEU, Computational Linguistics, vol. 44, issue 3](https://direct.mit.edu/coli/article/44/3/393/1598/A-Structured-Review-of-the-Validity-of-BLEU)
- [Zheng et al., Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena, arXiv 2306.05685](https://arxiv.org/abs/2306.05685)
- [Liu et al., G-Eval, arXiv 2303.16634](https://arxiv.org/abs/2303.16634)
- [Ragas: Faithfulness](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/faithfulness/) (checked December 13, 2026)
- [Chen et al., Evaluating Large Language Models Trained on Code, arXiv 2107.03374](https://arxiv.org/abs/2107.03374)
- [Yao et al., τ-bench, arXiv 2406.12045](https://arxiv.org/abs/2406.12045)
- [Anthropic: A statistical approach to model evaluations](https://www.anthropic.com/research/statistical-approach-to-model-evals) (checked December 13, 2026; paper: Adding Error Bars to Evals, arXiv 2411.00640)

## Changelog

- December 13, 2026: First published.

*Last checked December 13, 2026. Written by Chris Wells, **lowob**.*
