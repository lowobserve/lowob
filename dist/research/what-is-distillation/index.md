# What Is Distillation in AI?

Source: https://lowob.com/research/what-is-distillation/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: Distillation trains a small student model to copy a larger teacher. History from Hinton's 2015 paper and how it differs from fine-tuning.

**Distillation is a training method in which a smaller student model learns to imitate the outputs of a larger teacher model.** Hinton, Vinyals and Dean (March 9, 2015) showed that the knowledge in an ensemble of models could be compressed into a single model. Today the word covers any case where a smaller model is trained on a larger model's answers or probabilities. The result is cheaper and faster, and usually a little weaker than the teacher. A maker's terms of use may limit using its outputs to train other models.

**IN SHORT:** A big AI teaches a small AI to answer the way it does, so the small one is cheap and fast. It's a standard technique and one way to build a small model tier. Whether a given model was distilled is rarely stated, so don't assume.

## Key facts

| Fact | Detail |
| --- | --- |
| Original paper | Distilling the Knowledge in a Neural Network, by Hinton, Vinyals and Dean (Google), first posted March 9, 2015 ([arXiv:1503.02531](https://arxiv.org/abs/1503.02531)) |
| Aim | Compress the knowledge in an ensemble into a single model ([arXiv:1503.02531](https://arxiv.org/abs/1503.02531)) |
| Small tier input price | Haiku 5.5 is $0.10 per million input tokens for prompts up to 100K tokens ([Claude pricing](https://claude.com/pricing)); GPT-6 Luna is $0.10 ([OpenAI pricing](https://developers.openai.com/api/docs/pricing)) |
| Flagship input price | Fable 5.2 and GPT-6.3 Astra are $8 per million input tokens ([Claude pricing](https://claude.com/pricing), [OpenAI pricing](https://developers.openai.com/api/docs/pricing)) |
| What a small tier is for | Anthropic positions Haiku 5.5 for high-volume, latency-sensitive tasks ([Anthropic docs, Models overview](https://platform.claude.com/docs/en/about-claude/models/overview)) |
| Is Haiku 5.5 distilled? | Not stated on the pages **lowob** read on December 20, 2026 |

![Term map: distillation in the center, linked to teacher, student, small language model, fine-tuning, synthetic data, quantization and terms of use.](https://lowob.com/assets/research/visuals/what-is-distillation-1.svg)

Distillation moves a big model's behavior into a small one

Text version of this visual

- The term: Distillation (model distillation)
- Related: Teacher model: large, accurate
- Related: Student model: small, fast
- Related: Small language model: a typical result
- Related: Fine-tuning: trains on examples, not a teacher
- Related: Synthetic data: teacher outputs as training data
- Related: Quantization: shrinks numbers, not knowledge
- Related: Terms of use: may limit training on outputs

## What is distillation?

It's a way to get most of a big model's behavior into a small one. You run prompts through the large model (the teacher), save its answers, and train the small model (the student) on them. The student isn't copying the teacher's internals, it's learning to produce similar outputs.

You'll also see it called knowledge distillation or teacher-student training.

## Who invented it, and when?

Geoffrey Hinton, Oriol Vinyals and Jeff Dean, in a paper first posted March 9, 2015, titled Distilling the Knowledge in a Neural Network. The idea there was to compress an ensemble (a group of models whose answers are combined) into a single model. The word has since stretched to cover training a small language model on a big one's outputs.

## What is a teacher and what is a student?

The teacher is the large, accurate, slow model. The student is the small, fast one that learns from it.

![Flow: prompts go to a teacher model, answers are saved, a student model trains on them and becomes a cheaper imitation.](https://lowob.com/assets/research/visuals/what-is-distillation-2.svg)

A teacher model trains a student model

Text version of this visual

1. Input: Many prompts
2. Agent: Teacher model answers: Large, slow, accurate.
3. Data: Answers saved as training data
4. Agent step: Student model trains on them: Small, fast.
5. Output: Cheaper model that imitates the teacher

A maker wants a fast, cheap model for sorting emails. It has its large model write thousands of correct sorted examples, then trains a small model on them. The small model sorts nearly as well at a fraction of the cost. "Nearly" is the honest word: a student is usually a little weaker.

## How is distillation different from fine-tuning?

The difference is where the training examples come from. Fine-tuning trains a model on examples you supply, while distillation trains a smaller model on a teacher's outputs, and the two can be combined. It also gets mixed up with two other things.

- **Quantization** stores the same model with lower-precision numbers. Distillation trains a different, smaller model.
- **Copying a competitor's model** can use the same method, but training on another maker's outputs may breach its terms.

For the nearest neighbor, see [what fine-tuning is](https://lowob.com/research/what-is-fine-tuning/).

## Why do makers distill models?

They do it to get most of a large model's quality with less cost and delay, which is the appeal of small tiers and on-device models in general. The price gap shows why it matters, since small tiers start at $0.10 per million input tokens (Haiku 5.5, GPT-6 Luna) while the flagships **lowob** checked are $8 (Fable 5.2, GPT-6.3 Astra), which is 80 times as much. That doesn't prove the small tiers are distilled, and the pages **lowob** read don't say.

## Can I distill someone else's model?

Check the terms first, because the answer may be no if your model competes with the maker's. [Anthropic's commercial terms](https://www.anthropic.com/legal/commercial-terms), for one, bar customers from using its services to build a competing product, including to train competing AI models, unless Anthropic approves it. If the terms do allow it, record the teacher's model ID and date, and keep a held-out test set the student never saw.

General information, not legal advice. Have a lawyer read the terms if a product depends on it.

## What are the limits?

The student is usually a little weaker than the teacher, and that can matter more on your tasks than on average, so test it on your own work. The other limits are the terms of use covered above and not knowing which current models were distilled, since makers rarely say.

## Where does distillation show up in tiers?

Most likely in small tiers and open models, though it's hard to confirm. The maker rarely says which of its models were distilled, or from what, so treat a small tier as a separate model to test and not as a shrunken copy of a bigger one. See [what a small language model is](https://lowob.com/research/what-is-a-small-language-model/), [what a reasoning model is](https://lowob.com/research/what-is-a-reasoning-model/) and [what an open-weight model is](https://lowob.com/research/what-is-an-open-weight-model/).

## How it came about

| Date | Milestone | Source |
| --- | --- | --- |
| Mar 9, 2015 | Hinton, Vinyals and Dean show how to compress the knowledge in an ensemble into a single model. | [arXiv:1503.02531](https://arxiv.org/abs/1503.02531) |
| Dec 2026 | Small tiers priced from $0.10 per million input tokens sit well under flagships at $8. Whether they are distilled is not stated on the pages **lowob** read. | [Claude pricing](https://claude.com/pricing), [OpenAI pricing](https://developers.openai.com/api/docs/pricing) |

## What lowob would do

Before you train any model on another model's outputs:

1. Read the teacher's terms of use for limits on training other models.
2. Keep a held-out test set the student never saw.
3. Record the teacher's model ID and the date.

If you're buying a small tier, don't worry about whether it's distilled, and test it instead. Quillmoor, an example company, runs the same 30 support tickets through a small and a large model, and compares accuracy and cost per ticket.

## Common questions

### What is distillation in AI?

Training a smaller model to imitate a larger one.

### Is a distilled model as good as the original?

It's usually a little weaker, but much cheaper and faster, so test it on your own tasks.

### Is Claude Haiku 5.5 a distilled model?

The pages **lowob** read don't say, so **lowob** treats it as unconfirmed.

### Is distillation allowed?

As a technique, yes. Using another maker's outputs to train a model may be limited by its terms.

### Why distill a model?

To get most of a large model's quality at lower cost and delay.

In this series · AI terms

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Take 30 real examples of a job you run on a large model, put them through a small tier as well, and compare accuracy and cost. If you're not sure which job to start with, bring it to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-what-is-distillation) Starts with a free one-hour consultation.

## Sources

- [Hinton, Vinyals, Dean, Distilling the Knowledge in a Neural Network, arXiv:1503.02531](https://arxiv.org/abs/1503.02531)
- [Claude pricing](https://claude.com/pricing)
- [OpenAI API pricing](https://developers.openai.com/api/docs/pricing)
- [Anthropic docs, Models overview](https://platform.claude.com/docs/en/about-claude/models/overview)

[Anthropic, Commercial Terms of Service](https://www.anthropic.com/legal/commercial-terms), section D.4, effective June 17, 2025, read December 23, 2026

*Checked December 20, 2026. By* ***lowob*** *RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is Distillation in AI?. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/what-is-distillation/](https://lowob.com/research/what-is-distillation/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Linked Anthropic's commercial terms with the exception they allow, and removed the claim that small tiers are mainly made by distillation.
- December 20, 2026: First published.
