# What Is Prompt Injection?

Source: https://lowob.com/research/what-is-prompt-injection/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-05-20
Updated: 2026-12-23
Function: Distribution

> Summary: Prompt injection hides instructions in text an AI model reads, so it obeys an attacker instead of its owner. How it works and how to limit the damage.

Prompt injection is an attack in which instructions hidden in text an AI model reads cause it to do what the attacker wants instead of what its owner intended. It ranks first in OWASP's 2025 list of risks for LLM applications. Language models don't reliably separate instructions from data, so there's no known patch that removes it, and what you can do is contain it by limiting what an agent can reach and do.

## What prompt injection means

OWASP defines a prompt injection vulnerability as one where input alters a model's behavior or output in unintended ways. The input doesn't need to be visible to a person, only parseable by the model. OWASP treats jailbreaking as one form of prompt injection, where the attacker's input makes the model ignore its safety rules altogether.

There are two forms. **Direct injection** is typed by the user, either deliberately or by accident. **Indirect injection** reaches the model through content it takes in, such as a web page it summarizes, a PDF in a shared drive or an inbound email. Kai Greshake and colleagues described the indirect form in a February 2023 paper, arguing that LLM-integrated applications "blur the line between data and instructions".

| Prompt injection is | Prompt injection is not |
| --- | --- |
| Untrusted text steering what a model does | A bug in one vendor's model that a patch will close |
| A problem for any system that reads outside content | Limited to chatbots typed into by attackers |
| Contained by limiting tools, permissions and outbound actions | Solved by a filter or a stronger system prompt alone |

## Why it matters for a commercial team

Commercial agents are exposed by design, since a sales or account agent reads prospect websites, inbound email, call transcripts and shared documents, all written by people outside your company. OWASP's examples include a web page carrying hidden instructions that leak a conversation, and a CV with split instructions that push an AI screener towards a positive recommendation.

If you want to know when the risk gets serious, the clearest test is Simon Willison's "lethal trifecta", published in June 2025. An agent is exposed when it combines three things, which are access to private data, exposure to untrusted content and the ability to communicate externally. A pipeline agent that reads CRM notes, opens inbound email and can send replies has all three. Willison notes that guardrail products claiming to stop 95% of attacks would earn "a failing grade" in ordinary web security.

The NCSC makes the same point from the government side. Its December 2025 post argues that prompt injection isn't like SQL injection, which parameterized queries fixed. A language model is an "inherently confusable deputy", so the aim is to make attacks less likely and less damaging, rather than to get rid of them.

> So assume an agent can be tricked, and work out what a tricked one would be able to do.

## How to contain it

OWASP is candid that "it is unclear if there are fool-proof methods of prevention". Its mitigations and the NCSC's come down to much the same short list, and a business owner can check it without reading code.

| Control | What to ask the team | Source |
| --- | --- | --- |
| Least privilege | Does the agent hold only the access its task needs, through its own credentials? | OWASP LLM01, NCSC |
| Deterministic checks | Are high-risk decisions enforced in code or downstream systems, outside the model? | NCSC |
| Separate untrusted content | Is outside text marked as data before the model sees it? | OWASP LLM01 |
| Human approval | Does a named person approve anything sent, paid or deleted? | OWASP LLM01 |
| Logging | Are inputs, outputs and tool calls recorded so an incident can be traced? | NCSC |
| Adversarial testing | Has anyone tried to break it with hostile documents and emails? | OWASP LLM01 |

For a commercial team, the most effective single move is to break the trifecta at the outbound step. If an agent can draft but can't send, a successful injection just leaves a bad draft in a queue. Data can still leak through web requests, images or links in a draft, so block those too. That's the logic behind **lowob**'s rule that nothing sends without a person, and behind keeping first agents at autonomy level 1 (draft) or 2 (act with approval).

## What lowob would do

- **Assume it'll happen.** Prompt injection comes from how language models read, so don't count on a vendor patch to remove it.
- **Watch for the trifecta.** When one agent has private data, untrusted content and a way to communicate externally, treat that as the danger signal.
- **Contain by design.** Least privilege and checks outside the model do more for you than better prompts.
- **Gate the outbound step.** With a person approving sends, a successful injection turns into a draft you can throw away, as long as the draft can't load links or images or make web requests of its own.

## Common questions

### What is a prompt injection attack in simple terms?

It's when someone hides instructions in text an AI system reads, such as an email or web page, and the AI follows those instructions instead of its owner's.

### What is the difference between direct and indirect prompt injection?

Direct injection comes from what a user types into the model, while indirect injection arrives inside outside content the model processes, such as a document, website or inbound message.

### Can prompt injection be prevented completely?

Not with any method known today. OWASP says it's unclear whether a fool-proof way to prevent it exists, and the UK NCSC says these attacks may never be fully mitigated. What you can realistically do is limit what a manipulated model can reach and do.

### How do you protect an AI agent from prompt injection?

Give it the minimum permissions its task needs, enforce important rules outside the model, log its tool calls and require human approval before anything is sent, paid or deleted.

## Sources and notes

- [OWASP Gen AI Security Project, LLM01:2025 Prompt Injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/), 2025. Community standard; mitigations are recommendations, with no guarantees.
- [UK National Cyber Security Centre, Prompt injection is not SQL injection (it may be worse)](https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection), December 8, 2025. Government guidance blog, aligned to ETSI TS 104 223.
- [Greshake et al., Not what you've signed up for: Compromising Real-World LLM-Integrated Applications with Indirect Prompt Injection](https://arxiv.org/abs/2302.12173v2), arXiv, February 2023. Academic preprint; examples predate current agent tools.
- [Simon Willison, The lethal trifecta for AI agents](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/), June 16, 2025. Practitioner analysis by an independent developer.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is Prompt Injection?. **lowob**. Published May 20, 2026, updated December 23, 2026. [https://lowob.com/research/what-is-prompt-injection/](https://lowob.com/research/what-is-prompt-injection/)

BibTeX

```
@online{lowob2026whatispromptinjection,
  author  = {{lowob RESEARCH}},
  title   = {What Is Prompt Injection?},
  organization = {lowob},
  date    = {2026-05-20},
  urldate = {2026-05-20},
  url     = {https://lowob.com/research/what-is-prompt-injection/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected how OWASP relates jailbreaking to prompt injection, and what OWASP and the NCSC say about preventing it.
- May 20, 2026: First published.

## Next move

List every agent or AI feature you run that reads outside content, and for each one mark whether it also touches private data and can send externally. Any with all three needs an approval step this week.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
