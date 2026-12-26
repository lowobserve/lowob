# Prompt for the Decision, Leave the Answer Open

Source: https://lowob.com/research/intent-not-a-destination/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-08-21
Updated: 2026-12-23
Function: Strategy

> Summary: Name the decision, not the answer, and ask in five fixed fields. In one 2023 study, biased prompts cut AI accuracy by up to 36%.

If you're using AI to help with a decision, tell it what you're deciding but not what you expect the answer to be, because the reasoning tends to bend toward a conclusion you've already named.

Name the decision you're making, leave the answer open, and ask for the same five things each time: signal, linked evidence, confidence, implication and what would change this. Anthropic's research found five leading assistants consistently tailored answers to the user's stated view, and a 2023 study of GPT-3.5 and Claude 1.0 found biased prompts cut accuracy by up to 36% while the explanations left the bias out. If you keep a record of the decisions AI helps with, tie each entry to one of them, and run any case for something beside the case against.

![Steps: Name the decision and let the record supply the answer. Stating a conclusion tends to bend the output.; Expect fluent rationalization. Models tend to justify the framing they are given.; Use the five-field schema. "What would change this" is the field that catches one-sided cases.; Pair every case for with a case against. Record both, labeled as advocacy.](https://lowob.com/assets/research/visuals/intent-not-a-destination-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the steps in this piece.*

There's a tension in designing AI with a purpose, and it's easy to resolve it the wrong way.

On one side, interactions without a stated business outcome drift into busywork, where summaries that serve no decision pile up and the record fills with noise. Intent is what makes a record worth keeping.

On the other side, a prompt that asks for an opportunity, a recommendation or a win points the model at a conclusion, and language models are very good at building a plausible path to wherever they're pointed. The reasoning quietly reshapes itself to get there, and the evidence that would've argued otherwise gets underweighted or left out.

## Separate the outcome you serve from the answer you expect

The way through is to tell the model which decision you're making and stop there. In each row below, the first version does that and the second one gives the answer away.

| Intent (names the decision) | Destination (names the answer) | What the destination presumes |
| --- | --- | --- |
| Decide whether to renew this account | Find reasons to expand this account | That expansion is right |
| Assess this counterparty's exposure to the sector downturn | Identify the risks in this counterparty | That material risks exist |
| Should we enter this market this year? | Build the case for entering this market | That entry is the answer |
| Which of these three segments should we prioritize? | Why is segment A our best opportunity? | The ranking |
| What explains the drop in win rate this quarter? | Show that pricing caused the drop | The cause |

The second version in each pair can get you an answer that reads as confident and coherent but deserves less trust. Anthropic's own prompting guidance says that explaining why an instruction matters "can give Claude more information about your goals and help it deliver more targeted responses". That's the case for intent, so give the model the goal, but know that handing it the answer is a different act.

## Why framing bends the answer

Two lines of research explain how this happens.

**Models tend to agree with the user.** Anthropic's alignment team published "Towards Understanding Sycophancy in Language Models" in October 2023, and found that five state-of-the-art assistants "consistently exhibit sycophancy behavior across four varied free-form text-generation tasks". It traced part of the cause to training on human preferences. In its words, "when a response matches a user's views, it is more likely to be preferred", and both people and preference models "prefer convincingly-written sycophantic responses over correct ones a non-negligible fraction of the time". A prompt that names a conclusion is a stated view, and the model has been trained, in part, to agree with stated views.

**Models rationalize without saying so.** Miles Turpin, Julian Michael, Ethan Perez and Samuel Bowman tested what happens when a prompt contains a biasing feature, such as a suggested answer from the user, or multiple-choice options reordered so the answer is always (A). Across 13 BIG-Bench Hard tasks with GPT-3.5 and Claude 1.0, accuracy fell by as much as 36%, and the models' step-by-step explanations didn't mention the bias. When they were pushed toward a wrong answer, they wrote reasoning that justified it. The authors warn that such explanations "systematically misrepresent the true reason for a model's prediction".

Both studies used older models, and current ones are better trained against sycophancy, though the direction hasn't been shown to reverse. The second finding is the more serious one for a judgment system, meaning one that records the reasoning behind your decisions, since the explanation is what gets recorded. A prompt framed around a destination risks a biased answer and also leaves you with a well-argued record of it.

## Ask as a schema

The practical tool is to ask every commercial or analytical question in the same fixed shape instead of as an open request:

signal · evidence (linked) · confidence · implication · what would change this

| Field | What goes in it | Why it resists bias |
| --- | --- | --- |
| Signal | The observation, stated neutrally | Separates what happened from what it means |
| Evidence (linked) | Sources, each with a link or quote | Lets a reviewer check the work |
| Confidence | Low, medium or high, with one line of reason | Forces a view on the strength of the case |
| Implication | What this means for the named decision | Keeps the purpose in view |
| What would change this | The evidence that would reverse the implication | Makes a one-sided case visible |

Every field relates to the decision, so the purpose stays in view, and none of them names a conclusion in advance, so the answer stays open. The last field does the most work, because when you have to say what would reverse the implication, it's much harder to produce a one-sided case without noticing.

Here's the schema filled in with this page's own evidence, for the decision of whether to rewrite your team's most-used prompts.

- **Signal:** Accuracy fell by as much as 36% when prompts carried a biasing feature, such as a suggested answer.
- **Evidence:** [Turpin and colleagues](https://arxiv.org/abs/2305.04388v2), on 13 BIG-Bench Hard tasks, and [Anthropic's sycophancy research](https://www.anthropic.com/research/towards-understanding-sycophancy-in-language-models), on five assistants.
- **Confidence:** Medium, because the two studies point the same way but both used models that have since been replaced.
- **Implication:** Rewrite the prompts that name a conclusion, starting with the worst few, and leave the rest alone.
- **What would change this:** A blind test on your own past decisions where both versions of the prompt score about the same.

If you'd asked for the case for rewriting every prompt, you could've been given the same 36% with nothing about how old the models were, and that's the detail keeping the confidence at medium.

The schema also fits how models are best instructed. When you're tracking structured information, Anthropic's guidance recommends formats such as JSON "to make schema requirements explicit", and for long documents it advises asking the model to "quote relevant parts of the documents first". To enforce a schema in production, see the explainer on [structured output](https://lowob.com/research/what-is-structured-output/), and for where it sits in the wider prompt, see [Prompt engineering vs context engineering](https://lowob.com/research/prompt-engineering-vs-context-engineering/).

## When you genuinely want the case for something

Sometimes you do want advocacy, say for a pitch, a board paper or a response to a skeptic, and that's fine. Make it an explicit, separate step, run the case against in the same schema at the same time, and record both. The decision record then shows that advocacy happened, which is very different from advocacy dressed up as analysis.

There's a human precedent for pairing it with the case against. Gary Klein's premortem asks a team to assume a project has already failed and list why, and he cites research finding this kind of "prospective hindsight" improves the identification of reasons for future outcomes by 30%. Asking a model for the strongest case against a proposal applies the same reframing, and it costs one more call.

## Not every interaction needs to be recorded

Intent also tells you what to leave out. If an interaction doesn't serve a current decision, it doesn't belong in the judgment record. It may belong in a general knowledge store, but mixing the two dilutes [decision precedent](https://lowob.com/research/what-is-decision-precedent-in-ai/) with noise, and a lean record that maps cleanly to decisions is more useful than a complete one that maps to nothing. [Buy context, own judgment](https://lowob.com/research/buy-context-own-judgment-what-to-build-at-each-size/) covers which parts to rent and which to keep in your own hands.

## In practice

Start by auditing your ten most-used prompts, and rewrite any that name a conclusion so they name a decision. Then adopt the five-field schema for analytical questions, with "what would change this" required, and make advocacy an explicit step that's always paired with the case against.

Tag every interaction you record with the decision it serves, and send the untagged ones elsewhere.

## What would prove this wrong

A blind comparison could do it, if prompts framed around a destination produced outputs no more one-sided, and no less accurate, than schema-framed ones on the same cases. If framing doesn't bend the reasoning, there's not much point in the extra structure. The published research points the other way for the models it tested, though newer models may narrow the gap. It's cheap to test on your own cases. Take ten past internal decisions whose outcomes the model can't already know, leave the outcomes out of the prompt, ask each one both ways, and have someone who doesn't know which is which score the answers. Ten cases will only show you a big difference, so treat a close result as undecided.

## What lowob would do

- **Name the decision and let the record supply the answer.** Stating your intent can improve the output, but stating a conclusion tends to bend it.
- **Expect fluent rationalization.** Models tend to justify the framing they're given, and in the 2023 study their explanations didn't flag it.
- **Use the five-field schema.** "What would change this" is the field that catches a one-sided case.
- **Pair every case for with a case against.** Record both, and label them as advocacy.

## Common questions

### Why do AI prompts that ask for a recommendation give biased answers?

A prompt that names a conclusion acts as a stated view, and models trained on human preferences tend to agree with stated views. A 2023 study of GPT-3.5 and Claude 1.0 found biased prompts cut accuracy by up to 36%, and the explanations didn't mention the bias.

### How should I frame analytical questions for an AI model?

Name the decision, not the answer, and ask in a fixed schema of signal, linked evidence, confidence, implication, and what would change this. That last field is what makes a one-sided case visible.

### What is AI sycophancy?

AI sycophancy is the tendency of AI assistants to tailor answers to what the user appears to believe. Anthropic's 2023 research found it across five leading assistants and traced it partly to training on human preference ratings.

### What if I actually want the AI to argue for something?

Make advocacy an explicit, separate step and run the case against in the same schema at the same time. Record both, so the record shows advocacy happened.

## Sources and notes

- [Anthropic, Towards Understanding Sycophancy in Language Models](https://www.anthropic.com/research/towards-understanding-sycophancy-in-language-models), October 23, 2023. Vendor research by Anthropic's alignment team; models tested are now superseded.
- [Turpin, Michael, Perez and Bowman, Language Models Don't Always Say What They Think](https://arxiv.org/abs/2305.04388v2), December 2023. Academic preprint; GPT-3.5 and Claude 1.0 on BIG-Bench Hard tasks.
- [Anthropic, Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/be-clear-and-direct), read December 23, 2026. Vendor documentation.
- [Klein, Performing a Project Premortem](https://wiki.duraspace.org/download/attachments/104563925/ProjectPremortem.pdf?api=v2), Harvard Business Review, September 2007. Practitioner article; the 30% figure comes from 1989 research it cites.
- The intent table and five-field schema are **lowob**'s method.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Prompt for the Decision, Leave the Answer Open. **lowob**. Published August 21, 2026, updated December 23, 2026. [https://lowob.com/research/intent-not-a-destination/](https://lowob.com/research/intent-not-a-destination/)

BibTeX

```
@online{lowob2026intentnotadestination,
  author  = {{lowob RESEARCH}},
  title   = {Prompt for the Decision, Leave the Answer Open},
  organization = {lowob},
  date    = {2026-08-21},
  urldate = {2026-08-21},
  url     = {https://lowob.com/research/intent-not-a-destination/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added a worked example of the five-field schema and corrected what the linked guide covers.
- December 23, 2026: Reread Anthropic's prompting guidance, narrowed what it says about JSON, and tightened the ten-decision test.
- Aug 21, 2026: First published.

## Next move

Pull your team's ten most-used prompts and mark each one that names a conclusion. This week, rewrite the worst three around the decision using the five-field schema, and compare the answers side by side.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
