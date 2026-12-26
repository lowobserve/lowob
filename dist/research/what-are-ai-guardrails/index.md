# What Are AI Guardrails?

Source: https://lowob.com/research/what-are-ai-guardrails/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-07-09
Updated: 2026-12-23
Function: Strategy

> Summary: AI guardrails are checks around a model that screen inputs, outputs and actions against rules. Main types, what they catch and miss, and where to start.

AI guardrails are controls placed around a language model that check its inputs, its outputs and the actions it takes against a set of rules. They can block harmful content, keep an assistant on topic, mask personal data, flag answers that sources don't support and limit which tools an agent may call. Guardrails reduce risk but don't remove it, and the strongest ones are design choices, like narrow permissions and having a person approve anything that leaves the company.

## What AI guardrails mean

A model already has some refusals and safety behavior from its own training. Guardrails are separate from that. They're software checks that sit in front of, behind or alongside the model and apply rules your business sets.

NVIDIA's NeMo Guardrails documentation gives a useful map of where the checks can sit. Input rails check and clean user messages before they reach the model, and retrieval rails screen retrieved material so only trusted context gets passed in. Dialog rails keep multi-turn conversations on track, while execution rails govern tool and function calls, including what goes in and what comes out. Output rails review replies and can filter, rewrite or block them.

Amazon Bedrock Guardrails describes the checks by what type they are instead of where they sit. Content filters cover categories such as hate, violence, misconduct and prompt attacks, denied topics block subjects you define and word filters block specific terms. Sensitive information filters block or mask personal data. Contextual grounding checks flag responses the source material doesn't support, and automated reasoning checks validate responses against logical rules.

| Guardrails are | Guardrails are not |
| --- | --- |
| Rules applied to inputs, outputs and actions | A guarantee of safe or correct output |
| Configurable by the business, per use case | The same as the model's built-in safety training |
| A layer you can test and log | A substitute for narrow permissions |
| Useful against known failure types | Reliable against every new attack |

## Why guardrails matter for a commercial team

The risks are cataloged now. OWASP's 2025 Top 10 for LLM applications lists, in order: prompt injection, sensitive information disclosure, supply chain, data and model poisoning, improper output handling, excessive agency, system prompt leakage, vector and embedding weaknesses, misinformation and unbounded consumption. Several of these map to a type of guardrail. Input rails address injection, sensitive information filters address disclosure and grounding checks address misinformation.

If you're on a revenue team, the practical failures are pretty specific. A support assistant quotes a discount it was never authorized to offer, a proposal assistant pastes one client's details into another's draft, or an inbound email carries hidden instructions telling an agent to forward the pipeline report. A content filter doesn't do much about the first two. What helps there is limiting which sources and records the assistant can use, so it works from the approved price list and can't open the other client's file. For the third, block the tool call that sends.

NIST's July 2024 generative AI profile treats guardrails as something you keep maintaining. Its suggested actions include regularly reviewing security and safety guardrails, especially when a system is used in new circumstances, and regularly evaluating how vulnerable safety measures are to being circumvented. It also recommends AI red-teaming.

In **lowob**'s view, filters are the outer layer, and the inner layer is the autonomy dial: answer, draft, act with approval, act and report, act alone. A guardrail that blocks bad output after the fact is useful, but if an agent can only draft and never send, you don't need that guardrail to be perfect.

## Where to start with guardrails

| Layer | What it checks | Commercial example | Typical product category |
| --- | --- | --- | --- |
| Permissions | What the agent can reach and do | Read-only CRM access; draft-only email | Identity and access management |
| Input | Messages and documents before the model | Strip hidden instructions from inbound email | Prompt attack filters |
| Retrieval | Which sources may be used | Only approved case studies and current price list | Retrieval rails, access-controlled stores |
| Execution | Tool calls and their arguments | Block any "send" or "delete" call | Execution rails, tool allow-lists |
| Output | The reply before a person sees it | Mask personal data; flag ungrounded claims | Content filters, grounding checks |
| Human approval | The final decision to send | Named reviewer for every client-facing message | Workflow approval step |

Start from the inside. Scope permissions first, because they limit the damage whatever the model does, and then add an approval step for anything client-facing. After that, add filters for the failures you've actually seen in testing. Turning on every category a product offers is overkill.

Cost usually isn't the reason to skip a filter. In [**lowob**'s guardrails comparison](https://lowob.com/research/llm-guardrails-tools/), screening a million requests a month came to $160 for prompt attacks alone on Amazon Bedrock, $450 for content filters on both the prompt and the answer ($210 through Bedrock's InvokeGuardrailChecks rate), and about $75 for both on Google Model Armor, at unit prices checked December 14, 2026. The bigger cost is people, since every false alarm needs someone to look at it. So a good rule is to turn on a filter when you can name the failure it catches and the person who reads its log. If you can't name both, tighten what the agent is allowed to do instead.

The common mistakes are relying on the model's own refusals, switching on a vendor's default filters without testing them on real traffic, and running guardrails without logging what they blocked. AWS's documentation recommends benchmarking configurations with its built-in test tools. If there's no record of what a guardrail caught, you can't tune it or audit it.

## What lowob would do

- **Permissions come first.** If an agent can't send, you aren't relying on a perfect filter.
- **Test on real traffic.** Default settings rarely match your failure cases.
- **Log what they catch.** You can't tune or audit guardrails that aren't logged.

## Common questions

### What are guardrails in AI?

Guardrails in AI are controls around a language model that check inputs, outputs and tool actions against rules, for example by blocking a topic, masking personal data or stopping an unapproved action.

### What is the difference between AI guardrails and AI governance?

AI governance sets the policy, ownership and accountability for how AI is used, and guardrails are the technical controls that enforce parts of that policy in a running system.

### Can guardrails stop prompt injection?

They can catch some attempts, but not all of them. OWASP ranks prompt injection as the top LLM risk, and narrow permissions and human approval limit the damage when a filter misses one.

### What tools provide AI guardrails?

Options include cloud services such as Amazon Bedrock Guardrails and Google Model Armor, open-source libraries such as NVIDIA NeMo Guardrails, and checks built into AI platforms and agent frameworks.

## Sources and notes

- [NVIDIA, NeMo Guardrails: rail types](https://docs.nvidia.com/nemo/guardrails/about-nemo-guardrails-library/rail-types.md), accessed November 2026. Vendor documentation for an open-source library.
- [AWS, Detect and filter harmful content by using Amazon Bedrock Guardrails](https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html), accessed November 2026. Vendor documentation; no published catch rates.
- [OWASP, Top 10 for LLM Applications 2025](https://genai.owasp.org/llm-top-10/), November 2024. Community security project.
- [NIST, AI 600-1: Generative Artificial Intelligence Profile](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf), July 2024. US standards body guidance.
- The autonomy dial and inside-out ordering are **lowob**'s working method.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Are AI Guardrails?. **lowob**. Published July 9, 2026, updated December 23, 2026. [https://lowob.com/research/what-are-ai-guardrails/](https://lowob.com/research/what-are-ai-guardrails/)

BibTeX

```
@online{lowob2026whatareaiguardrails,
  author  = {{lowob RESEARCH}},
  title   = {What Are AI Guardrails?},
  organization = {lowob},
  date    = {2026-07-09},
  urldate = {2026-07-09},
  url     = {https://lowob.com/research/what-are-ai-guardrails/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added the lower Bedrock rate for content filters and corrected which controls stop a wrong discount or a leaked client detail.
- December 23, 2026: Added what screening a million requests costs and a rule for when to turn a filter on.
- Jul 9, 2026: First published.

## Next move

List the tools that each AI assistant or agent on your team can call, and then remove any send, delete or bulk-update action that doesn't have a named person approving it.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
