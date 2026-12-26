# What to log from an AI agent, and what to leave out

Source: https://lowob.com/research/what-to-log-from-an-ai-agent/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-14
Updated: 2026-12-23
Function: Strategy

> Summary: A 25-field list for AI agent logs: 11 to always keep, 2 as pseudonymous IDs, 7 masked or by reference and 5 never, with what vendor docs and the GDPR say.

**An AI agent's log needs 11 fields on every run that carry no customer content (IDs, versions, model, tokens, cost, timing, errors, tool names, scores and approvals), 2 identifiers kept as pseudonymous IDs, 7 content fields kept only masked or by reference, and 5 kinds of data kept out entirely: credentials, card numbers, government IDs, special-category data and raw headers. The split follows one rule: metadata answers most debugging questions, and content is where the privacy risk sits.**

**IN SHORT:** Log the shape of every run in full, but be sparing with its words. Mask content inside the application, before it's sent anywhere, and keep it for a shorter time than metadata. The observability vendors' own docs treat content capture as something you switch on deliberately, and the GDPR's minimization and storage rules point the same way.

**Download:** [the 25-field list as a CSV](https://lowob.com/assets/research/what-to-log-from-an-ai-agent/agent-log-fields.csv). Free to use and adapt with credit.

This list is a starting point for a team's own security lead, not a finished policy. It reports what vendor documentation and two EU regulations say, as read on the dates shown, and it is not legal advice.

## The field list

Verdicts: **Always** (every run, as is). **Pseudonymous** (an internal ID in place of a name or email). **Masked** (content with personal data replaced before it leaves the application). **By reference** (an ID and version pointing at the system that already holds the data). **Never**.

### Always: 11 fields with no customer content

| # | Field | Why it earns its place | Privacy reasoning |
| --- | --- | --- | --- |
| 1 | Run ID, and parent and child step IDs | Joins every step, score and complaint to one run | Random identifiers; nothing personal |
| 2 | Start and end time of each step | Latency, ordering, incident timelines | None alone |
| 3 | Agent, prompt and tool-set version | Ties a change in results to a change in the system | None |
| 4 | Provider, model name and exact version | Model changes are the most common silent cause of drift | None |
| 5 | Request settings (temperature, output limit) | Reproducing a run | None |
| 6 | Input, output and cached token counts, and cost | The bill, and runaway loops | None |
| 7 | Finish reason and error type | Truncation, refusals, timeouts | Error messages can echo input; log the type, not the message text |
| 8 | Tool name, duration and success or failure | Which step failed | The name only; arguments are field 16 |
| 9 | IDs and versions of retrieved documents | Shows what the answer was based on | IDs, not text |
| 10 | Scores and user feedback (thumbs, flags) | Quality over time | A free-text comment is content; treat it as field 14 |
| 11 | Human approval or override: who, when, what changed | The record that a person checked | Staff are people too: a role or staff ID, not a name, is enough |

### Pseudonymous: 2 identifiers

| # | Field | Why it earns its place | Privacy reasoning |
| --- | --- | --- | --- |
| 12 | User or account identifier | Finding one customer's runs; carrying out a deletion request | An internal ID, with the name and email left in the customer system. Still personal data where it can be linked back |
| 13 | Session or conversation ID | Reading a multi-turn exchange in order | As field 12 |

### Masked or by reference: 7 content fields

| # | Field | Verdict | Why it earns its place | Privacy reasoning |
| --- | --- | --- | --- | --- |
| 14 | User input text | Masked | The only way to see what was asked | The field most likely to hold personal data, typed freely |
| 15 | Model output text | Masked | The only way to see what was answered | Repeats what was in the input and the tools |
| 16 | Tool call arguments | Masked | Shows what the agent tried to do | Often a customer record in miniature: email, order, address |
| 17 | Tool results | By reference | Shows what the agent was told | The source system already holds the record; a second copy doubles what has to be secured and deleted |
| 18 | System prompt text | By reference | Needed to reproduce a run | The version in field 3 points to it; the text lives in version control |
| 19 | Retrieved document text | By reference | Needed to check groundedness | Field 9 points to it; copying documents into traces spreads them beyond their access controls |
| 20 | Attachments, images and audio | By reference | Rarely needed for debugging | Large, hard to mask, and often the most sensitive item in the run |

### Never: 5 kinds of data

| # | Data | Why it stays out |
| --- | --- | --- |
| 21 | API keys, access tokens, passwords, session cookies | A trace viewer is read by more people than a secrets manager |
| 22 | Full payment card numbers and security codes | Nothing in debugging an agent needs them |
| 23 | Government ID numbers | As 22 |
| 24 | Special-category data: health, biometrics, religion, political opinions and the rest of the GDPR's Article 9 list | Free text cannot be guaranteed clean, so the control is masking plus short retention, and the decision belongs to the security lead and counsel |
| 25 | Raw request headers and full IP addresses | Headers carry tokens; a coarse region answers most questions an IP would |

## What do the vendors' own docs say about redaction?

Read December 14, 2026; the OpenTelemetry page from a copy captured November 9, 2026.

| Source | What it says | Where masking runs |
| --- | --- | --- |
| OpenTelemetry GenAI conventions | The attributes for output messages and system instructions are marked Opt-In. Output messages are "likely to contain sensitive information including user/PII data" | Not captured unless switched on |
| Langfuse | Masking functions "redact sensitive information before trace data leaves your application", applied to inputs, outputs and metadata. Its examples mask card numbers, emails and phone numbers by pattern | In the application |
| LangSmith | Two environment variables hide all inputs and all outputs. An anonymizer applies patterns or a function to redact strings. All of it runs in the SDK before data is sent | In the application |
| Braintrust | Two routes: SDK masking before upload, "so what they remove never reaches Braintrust", or redaction at ingestion, after Braintrust receives the logs and before it stores them | In the application, or at the vendor |
| Datadog | Agent Observability can "Automatically scan and redact any sensitive data in your AI applications" | Not stated on the page read |

The column on the right is the one to read. If you mask in the application, the data never leaves, while redaction at the vendor means it was sent and then removed. Both reduce what's stored, but only the first reduces what's transmitted.

Pattern masking has a known limit: it catches what has a shape (card numbers, emails, phone numbers) and misses what doesn't (a name, a diagnosis, an address written as a sentence). That limit is the reason content also gets a short retention period.

## How long do the tools keep logs?

| Tool | Published retention by plan | Source and date |
| --- | --- | --- |
| Langfuse | Data access: Hobby 30 days, Core 90 days, Pro and Enterprise 3 years. A deleting retention policy, minimum 3 days, is on Pro and Enterprise | Langfuse pricing page via the **lowob** review; Langfuse docs, December 14, 2026 |
| LangSmith | Base traces 14 days; extended 180 days at extra cost | LangChain pricing page via the **lowob** review, December 14, 2026 |
| Braintrust | Starter 14 days, Pro 30 days, longer at $0.50 per GB a month; custom on Enterprise | Braintrust pricing page via the **lowob** review, December 14, 2026 |
| Arize AX | Free 15 days, Pro 30 days; custom on Enterprise | Arize pricing page via the **lowob** review, December 14, 2026 |
| Datadog | 15 days by default; 30, 60 and 90 days at higher per-span rates | Datadog pricing list, December 14, 2026 |
| Helicone | Hobby 7 days, Pro 1 month, Team 3 months | Helicone pricing page via the **lowob** review, December 14, 2026 |
| PostHog | Free 1 year, pay as you go 2 years | PostHog pricing page, December 14, 2026 |

One detail in Langfuse's docs is easy to miss. The plan's access window limits what you can view, but without a retention policy, Langfuse doesn't delete event data automatically. Where a policy is set, the docs say: "Deleted assets cannot be recovered." Audit logs and dataset items aren't covered by it, so a team that copies production runs into a test dataset has made a second copy with its own lifetime.

## What do the regulations say?

Two EU texts, quoted from the official sources.

**GDPR, Article 5.** Personal data is to be "adequate, relevant and limited to what is necessary" for the purposes it is processed for (data minimization), and kept in a form that identifies people for no longer than those purposes need (storage limitation). Article 9 sets out the special categories in row 24.

**EU AI Act, Articles 12, 19 and 26.** High-risk AI systems, as the Act defines them, have to allow automatic recording of events. Providers and deployers keep the logs under their control for a period appropriate to the system's purpose, "of at least six months", unless other EU or national law, in particular data protection law, provides otherwise. For the Annex III uses the duties apply from December 2, 2027, as set out in [EU AI Act logging requirements](https://lowob.com/research/eu-ai-act-logging-requirements/).

The two pull in different directions, one toward keeping less and one toward keeping a record, and the field list above is built to serve both: the metadata is the record, and the content is what gets minimized. Several default retention periods in the table above are shorter than six months. Whether a given agent is a high-risk system, and which period applies to it, is a question for the team's counsel.

## Worked example: one run, logged this way

> **The run is illustrative.** The customer, the values and the retention periods are invented.

A customer writes: "I was charged twice. My card ends 4242 and my email is pat@customer.example." The agent looks up the invoice and replies.

| Field | What is stored |
| --- | --- |
| Run ID | run_7f3a… |
| Time | 2026-12-14 10:02:11 to 10:02:19 (8 seconds) |
| Versions | agent 3.2, prompt 41, tools 7 |
| Model | Provider, model name and version string |
| Tokens and cost | 3,120 in, 410 out, $0.0103 |
| Finish and errors | stop; none |
| Tools | lookup_invoice, 1.2 seconds, success |
| Tool result | invoice ID and version only |
| Account | acct_58213 |
| Input, masked | "I was charged twice. My card ends [CARD] and my email is [EMAIL]." |
| Output, masked | "I can see two charges on the 3rd. One has been refunded and will appear in 5 to 7 business days." |
| Score | pass (judge, 10% sample) |

The cost line is 3,120 × $2 + 410 × $10 per million tokens = $0.00624 + $0.0041 = $0.01034, at Anthropic's list prices for Claude Sonnet 5.5, read December 14, 2026.

For a run like this, **lowob**'s starting point on retention is 30 days for masked content and 12 months for metadata. Thirty days covers a billing cycle of complaints, and twelve months lets you compare cost and quality year on year. Both figures are opinion, so the security lead should set them against the team's own obligations.

## Common questions

### Does an AI agent need to log the full prompt and response?

No, not in full by default. The OpenTelemetry GenAI conventions treat message content as opt-in, and note it is likely to contain sensitive information. **lowob**'s starting point is to log content only after masking it inside the application, and to keep it for a shorter period than the metadata.

### Where does masking happen: in the app or at the vendor?

It can happen in either place, and the two aren't the same. Langfuse and LangSmith document masking in the SDK before data is sent. Braintrust documents both, which means masking before upload, or redaction at ingestion after it receives the logs and before it stores them. Only the first keeps the data from leaving the application.

### How long are AI agent logs kept?

It depends on the plan. On list plans checked December 14, 2026, defaults range from 7 days on Helicone Hobby and 14 days on LangSmith and Braintrust Starter to 3 years on Langfuse Pro. For high-risk systems, the EU AI Act sets a floor of at least six months unless other EU or national law provides otherwise, and for the Annex III uses that applies from December 2, 2027. The GDPR limits how long identifiable data is kept.

### Is a user ID personal data in a log?

Under the GDPR a pseudonymous ID that can be linked back to a person is still personal data. It is still worth using in place of a name or email: it keeps the identity in one system and lets a deletion request be carried out by ID.

## Next move

Open one trace from last week and go down the 25 rows. Look for which fields are there, which are missing, and whether anything from rows 21 to 25, the ones to keep out, turns up in the input text. That one trace gives you plenty to take to the security lead.

Setting up tracing with masking in the application, retention by field and an export path is **lowob** SYNAPSE work. **lowob** SYNAPSE audit: starting from $1,000, set by scope on a free one-hour consultation.

[Book **lowob** SYNAPSE →](https://lowob.com/synapse/)

Starts with a free one-hour consultation.

## Sources

- [Masking of sensitive data](https://langfuse.com/docs/observability/features/masking), Langfuse documentation, read December 14, 2026. Vendor documentation.
- [Data retention](https://langfuse.com/docs/administration/data-retention), Langfuse documentation, read December 14, 2026. Vendor documentation; source of the access-window and deletion details.
- [Prevent logging of sensitive data in traces](https://docs.langchain.com/langsmith/mask-inputs-outputs), LangSmith documentation, read December 14, 2026. Vendor documentation.
- [Advanced tracing](https://docs.braintrust.dev/instrument/advanced-tracing), Braintrust documentation, redaction section, read December 14, 2026. Vendor documentation.
- [Agent Observability](https://docs.datadoghq.com/llm_observability/), Datadog documentation, read December 14, 2026. Vendor documentation.
- [Semantic conventions for generative AI spans](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/gen-ai-spans.md), OpenTelemetry, read December 14, 2026 from a copy of the page captured November 9, 2026. Open standard; the conventions are still in development.
- [Regulation (EU) 2016/679 (GDPR)](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32016R0679), Articles 5 and 9, EUR-Lex, read December 14, 2026. Primary legal text.
- [EU AI Act, Article 19](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-19), European Commission AI Act Service Desk, consolidated text as at July 27, 2026, read December 14, 2026. Primary legal text.
- [EU AI Act Logging Requirements: Articles 12, 19 and 26 Explained](https://lowob.com/research/eu-ai-act-logging-requirements/), **lowob** RESEARCH, November 16, 2026. Source of the Article 12 and 26 summaries and the December 2, 2027 date.
- [Datadog pricing list](https://www.datadoghq.com/pricing/list/) and [PostHog pricing](https://posthog.com/pricing), read December 14, 2026. Vendor pricing pages; source of those two retention rows.
- **lowob** SYNAPSE reviews of [Langfuse](https://lowob.com/synapse/tools/langfuse/), [LangSmith](https://lowob.com/synapse/tools/langsmith/), [Braintrust](https://lowob.com/synapse/tools/braintrust/), [Arize AX](https://lowob.com/synapse/tools/arize-ax/) and [Helicone](https://lowob.com/synapse/tools/helicone/), each checked on the vendor's pricing page on December 14, 2026. Source of the other retention rows.

The field list, the verdicts and the retention starting point are **lowob**'s. The worked example is invented.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What to log from an AI agent, and what to leave out. **lowob**. Published December 14, 2026, updated December 23, 2026. [https://lowob.com/research/what-to-log-from-an-ai-agent/](https://lowob.com/research/what-to-log-from-an-ai-agent/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.
