# What Is Prompt Injection?

Source: https://lowob.com/research/what-is-prompt-injection/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-15
Updated: 2026-12-08
Function: Distribution

> Summary: Prompt injection hides instructions in text an AI model reads, so it obeys an attacker instead of its owner. How it works and how to limit the damage.

*[The Build Order](https://lowob.com/research/#the-build-order) · Agents*

<section id="answer">

Prompt injection is an attack in which instructions hidden in text an AI model reads cause it to do what the attacker wants instead of what its owner intended. It ranks first in OWASP's 2025 list of risks for LLM applications. Because language models do not reliably separate instructions from data, it cannot be patched away; it has to be contained by limiting what an agent can reach and do.

</section>

## What prompt injection means

OWASP defines a prompt injection vulnerability as one where input alters a model's behavior or output in unintended ways. The input does not need to be visible to a person, only parseable by the model. OWASP separates it from jailbreaking, which aims to make the model abandon its safety rules altogether.

There are two forms. **Direct injection** is typed by the user, deliberately or by accident. **Indirect injection** reaches the model through content it ingests: a web page it summarizes, a PDF in a shared drive, an inbound email. Kai Greshake and colleagues described the indirect form in a February 2023 paper, arguing that LLM-integrated applications "blur the line between data and instructions".

| Prompt injection is | Prompt injection is not |
|---|---|
| Untrusted text steering what a model does | A bug in one vendor's model that a patch will close |
| A problem for any system that reads outside content | Limited to chatbots typed into by attackers |
| Contained by limiting tools, permissions and outbound actions | Solved by a filter or a stronger system prompt alone |

## Why it matters for a commercial team

Commercial agents are exposed by design. A sales or account agent reads prospect websites, inbound email, call transcripts and shared documents, all written by people outside the company. OWASP's examples include a web page carrying hidden instructions that leak a conversation, and a CV with split instructions that push an AI screener towards a positive recommendation.

Simon Willison's "lethal trifecta", published in June 2025, is the clearest test for when the risk becomes serious. An agent is exposed when it combines three things: access to private data, exposure to untrusted content, and the ability to communicate externally. A pipeline agent that reads CRM notes, opens inbound email and can send replies has all three. Willison notes that guardrail products claiming to stop 95% of attacks would earn "a failing grade" in ordinary web security.

The NCSC makes the same point from the government side. Its December 2025 post argues that prompt injection is not like SQL injection, which parameterized queries fixed. A language model is an "inherently confusable deputy", so the aim is to reduce the likelihood and the impact of attacks rather than to eliminate them.

> The question is not whether an agent can be tricked. It is what a tricked agent is able to do.

## How to contain it

OWASP is candid that "it is unclear if there are fool-proof methods of prevention". Its mitigations, and the NCSC's, converge on a short list that a business owner can check without reading code.

| Control | What to ask the team | Source |
|---|---|---|
| Least privilege | Does the agent hold only the access its task needs, through its own credentials? | OWASP LLM01, NCSC |
| Deterministic checks | Are high-risk decisions enforced in code or downstream systems, outside the model? | NCSC |
| Separate untrusted content | Is outside text marked as data before the model sees it? | OWASP LLM01 |
| Human approval | Does a named person approve anything sent, paid or deleted? | OWASP LLM01 |
| Logging | Are inputs, outputs and tool calls recorded so an incident can be traced? | NCSC |
| Adversarial testing | Has anyone tried to break it with hostile documents and emails? | OWASP LLM01 |

The most effective single move for a commercial team is to break the trifecta at the outbound step. If an agent drafts but cannot send, a successful injection produces a bad draft in a queue. Nothing leaks to a stranger's inbox. That is the logic behind **lowob**'s rule that nothing sends without a person, and behind keeping first agents at autonomy level 1 (draft) or 2 (act with approval).

## What **lowob** would do

- **Assume it will happen.** Prompt injection is a property of how language models read. No vendor patch will remove it.
- **Watch for the trifecta.** Private data, untrusted content and external communication in one agent is the danger signal.
- **Contain by design.** Least privilege and checks outside the model do more than better prompts.
- **Gate the outbound step.** A person approving sends turns a breach into a returned draft.

## Common questions

### What is a prompt injection attack in simple terms?

It is when someone hides instructions in text an AI system reads, such as an email or web page, and the AI follows those instructions instead of its owner's.

### What is the difference between direct and indirect prompt injection?

Direct injection comes from what a user types into the model. Indirect injection arrives inside outside content the model processes, such as a document, website or inbound message.

### Can prompt injection be prevented completely?

Not with current models, according to both OWASP and the UK NCSC. The realistic goal is to limit what a manipulated model can reach and do.

### How do you protect an AI agent from prompt injection?

Give it the minimum permissions its task needs, enforce important rules outside the model, log its tool calls and require human approval before anything is sent, paid or deleted.

## Sources and notes

- [OWASP Gen AI Security Project, LLM01:2025 Prompt Injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/), 2025. Community standard; mitigations are recommendations, with no guarantees.
- [UK National Cyber Security Centre, Prompt injection is not SQL injection (it may be worse)](https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection), December 8, 2025. Government guidance blog, aligned to ETSI TS 104 223.
- [Greshake et al., Not what you've signed up for: Compromising Real-World LLM-Integrated Applications with Indirect Prompt Injection](https://arxiv.org/abs/2302.12173v2), arXiv, February 2023. Academic preprint; examples predate current agent tools.
- [Simon Willison, The lethal trifecta for AI agents](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/), June 16, 2025. Practitioner analysis by an independent developer.

## Changelog

- November 15, 2026: First published.

## Related research

- [Gateway 1: Nothing Sends Without a Person](https://lowob.com/research/nothing-sends-without-a-person/)
- [What Is an AI Agent, and Where Does It Fit in the Brain?](https://lowob.com/research/what-is-an-ai-agent/)
- [The First AI Agent Should Be Boring](https://lowob.com/research/the-first-ai-agent-should-be-boring/)
- [Top 5 AI Governance and Audit-Trail Tools](https://lowob.com/research/top-5-ai-governance-and-audit-trail-tools/)
- [What Is the NIST AI Risk Management Framework?](https://lowob.com/research/what-is-the-nist-ai-risk-management-framework/)

## Next move

List every agent or AI feature you run that reads outside content. For each, mark whether it also touches private data and can send externally; any with all three needs an approval step this week.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)

[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
