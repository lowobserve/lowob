# What Is Excessive Agency in AI?

Source: https://lowob.com/research/what-is-excessive-agency/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-07-18
Updated: 2026-12-23
Function: Distribution

> Summary: Excessive agency means an AI system has more tools, permissions or autonomy than its task needs, so one error can do real damage. How to scope it.

Excessive agency is the risk that an AI system holds more tools, permissions or freedom to act than its task needs, so that a hallucination or a manipulated input turns into a damaging action. OWASP lists it as LLM06 in its 2025 Top 10 for LLM applications and as LLM03 in the 2026 edition. It's what can turn a prompt injection into a breach rather than a bad answer. The way to limit it is to scope what the agent can reach, because even a smarter model will sometimes be wrong.

## What excessive agency means

OWASP describes excessive agency as "the vulnerability that enables damaging actions to be performed" in response to unexpected, ambiguous or manipulated model output, whatever caused it. Common triggers are a hallucination, a direct or indirect prompt injection, or a compromised plug-in or peer agent. The model is going to be wrong sometimes, and how much agency it has decides what being wrong costs you.

OWASP breaks it into three root causes.

| Root cause | What it looks like | OWASP example |
| --- | --- | --- |
| Excessive functionality | The agent has tools it does not need | A document reader whose extension can also modify and delete |
| Excessive permissions | A tool has broader access than its task | A read-only lookup connected with an account that can update and delete |
| Excessive autonomy | High-impact actions run without verification | A deletion feature that runs without asking the user |

## Why it matters for a commercial team

OWASP's own attack scenario is a commercial one. An assistant reads a user's email so it can summarize it, but the mail plug-in it uses can also send. An attacker emails in hidden instructions, and the model searches the inbox for sensitive information and forwards it. OWASP gives three ways to avoid it, which are a read-only extension, a read-only OAuth scope, and requiring the user to review and send every draft.

The same pattern is easy to reproduce in sales and account work. A CRM connector that an admin installs can inherit that admin's rights, an email integration approved for reading may also be able to send, and a shared service account can let one agent see every user's files, which is OWASP's own example of excessive permissions. You often can't see any of this from the agent's interface. OWASP traces it to the functions, permissions and autonomy the system was given, whatever is making the model misbehave.

OWASP also published a separate list for AI agents in December 2025, and it takes the concern further. It includes ASI02, tool misuse and exploitation, and ASI03, identity and privilege abuse, where agents reuse or escalate inherited credentials. Its guiding principle is "least agency": granting agents only the minimum autonomy required to perform safe, bounded tasks. The NCSC adds a related rule: an LLM's privileges should drop to those of the party whose information it is processing.

> An agent's agency comes from what it can touch, and giving it a narrower job doesn't limit that.

## How to scope an agent

**lowob** treats autonomy as a dial with five settings: 0 answer, 1 draft, 2 act with approval, 3 act and report, 4 act alone. Excessive agency is any gap between where the dial sits on paper and what the agent's tools and credentials actually allow. OWASP's mitigations map onto a short seven-point review.

| Check | Pass condition |
| --- | --- |
| Tool inventory | Every tool is needed for the current task; unused or abandoned ones are removed |
| Narrow tools | Purpose-built functions rather than open shell, URL-fetch or "do anything" tools |
| Permissions | Downstream systems grant the least access, enforced by those systems |
| User context | The agent acts as a specific user with narrow scopes, never through a shared admin account |
| Approval | A person approves high-impact actions such as sending, paying or deleting |
| Complete mediation | Authorization is checked in the downstream system, outside the model |
| Monitoring | Tool calls are logged and rate-limited, to contain damage if the rest fails |

A practical test is to read the agent's job description out loud and then list what its credentials allow. Say the job is "summarize inbound requests" but the credentials allow sending, editing contacts and exporting the CRM. That difference is your exposure, so close it before you raise the dial.

## What lowob would do

- **Assume the model will err.** How much agency it has decides whether an error is a bad answer or a bad action.
- **Check three things.** Look at functions, permissions and autonomy, each against the task as written.
- **Enforce outside the model.** Permissions belong in the systems the agent calls, because a prompt can't enforce them.
- **Raise the dial on evidence.** Grant more agency task by task, after a record of low errors.

## Common questions

### What is excessive agency in OWASP's Top 10 for LLMs?

It is risk LLM06 in the 2025 list and LLM03 in the 2026 edition: an AI system given more functionality, permissions or autonomy than it needs, so faulty or manipulated output leads to harmful actions.

### What is the difference between excessive agency and prompt injection?

Prompt injection is one way a model gets manipulated, and excessive agency is what lets that manipulation do damage. If an injected agent only has read-only tools, it can do far less harm.

### What is the principle of least agency?

A principle in OWASP's Top 10 for Agentic Applications: give agents only the minimum autonomy needed to perform safe, bounded tasks.

### How do you prevent excessive agency in AI agents?

Remove unneeded tools, narrow each tool's functions, grant least-privilege access in downstream systems, act in the user's context and require human approval for high-impact actions.

## Sources and notes

- [OWASP Gen AI Security Project, LLM06:2025 Excessive Agency](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/), 2025. Community standard; the source of the root causes, mitigations and email scenario above.
- [TechRepublic, OWASP drops first AI agent risk list](https://www.techrepublic.com/article/news-owasp-ai-agent-risk-list/), December 19, 2025. Press summary of the OWASP Top 10 for Agentic Applications, including the least-agency principle.
- [UK National Cyber Security Centre, Prompt injection is not SQL injection (it may be worse)](https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection), December 8, 2025. Government guidance on reducing LLM privileges and relying on deterministic safeguards.
- The autonomy dial and scoping review are **lowob**'s working method.

[Cloud Security Alliance, OWASP Top 10 for LLM Applications 2026: what changed](https://cloudsecurityalliance.org/articles/the-owasp-top-10-for-llm-applications-2026-what-changed-and-why-it-matters), October 21, 2026. Source of the 2026 numbering.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is Excessive Agency in AI?. **lowob**. Published July 18, 2026, updated December 23, 2026. [https://lowob.com/research/what-is-excessive-agency/](https://lowob.com/research/what-is-excessive-agency/)

BibTeX

```
@online{lowob2026whatisexcessiveagency,
  author  = {{lowob RESEARCH}},
  title   = {What Is Excessive Agency in AI?},
  organization = {lowob},
  date    = {2026-07-18},
  urldate = {2026-07-18},
  url     = {https://lowob.com/research/what-is-excessive-agency/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added the 2026 OWASP numbering and brought the description of root causes in line with OWASP's wording.
- Jul 18, 2026: First published.

## Next move

Pick the AI integration you use most and compare the scopes it was granted with the job it actually does. Remove any write, send or delete permission it hasn't needed in the last month.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
