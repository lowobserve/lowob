# FINRA and AI Going Into 2027: What Broker-Dealers Must Record and Supervise

Source: https://lowob.com/research/finra-ai-guidance-2026/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-16
Updated: 2026-12-23
Function: Strategy

> Summary: FINRA has no AI-only rule. Its supervision and records rules apply, usually for three or six years, and its 2027 report adds practices for AI agents.

FINRA has no rule just for AI. You have to supervise AI like any other tool (Rule 3110) and keep the records its rules and the SEC's already require, usually for three or six years (Rule 4511 and SEA Rule 17a-4). What's new is the detail: [FINRA's 2027 oversight report](https://www.finra.org/rules-guidance/guidance/reports/2027-finra-annual-regulatory-oversight-report/ai), published December 7, 2026, says firms using AI agents should keep activity records detailed enough to reconstruct what the agent did.

If you're a broker-dealer, the question with any AI tool is what FINRA expects you to keep, and who must check it. The answer comes from rules written long before generative AI, read through FINRA's recent reports and notices. For how FINRA compares with US bank, UK and EU regulators, see [Regulators Want the Chain of Decisions](https://lowob.com/research/regulators-want-the-chain-not-the-model/).

This page draws on FINRA and SEC texts and on law-firm summaries, each labeled. It is not legal advice.

## What does FINRA say about AI going into 2027?

FINRA says the old rules still apply, and it lists extra practices for firms using agents. The 2027 report says 25% of firms now use generative AI, double the share a year earlier, and that many are starting to deploy agents. It creates no new requirements, though FINRA says it's still weighing whether more rules or guidance are needed.

An AI agent is software that carries out tasks for you with little human input. The report names the risks: decisions nobody can explain, scope creep (the agent does more than it was allowed to), misuse of data, one made-up answer feeding the next, and actions that are hard to audit.

It then lists what good firms do with agents:

- **Limit access.** Start with very little, and keep agents away from trading, payment and account-change systems.
- **Set approval points.** Decide what the agent may do alone and what needs a person to say yes.
- **Keep detailed activity records**, so you can reconstruct what happened.
- **Have an off switch.** Write down when an agent gets suspended and who can do it.
- **Expand in phases**, based on how the agent has performed so far.

FINRA calls these effective practices. They aren't requirements, but they show what an examiner is likely to ask about.

## Which FINRA and SEC rules apply to AI tools?

Supervision, communications and books-and-records rules apply, because they are technology-neutral. Regulatory Notice 24-09 states that FINRA's rules apply to AI "just as they apply when member firms use any other technology or tool."

| Rule | What it requires | What it means for an AI tool | Retention |
| --- | --- | --- | --- |
| FINRA Rule 3110 (Supervision) | "A reasonably designed supervisory system tailored to its business" | Written procedures covering AI use, review points and escalation | Per the records it produces |
| FINRA Rule 2210 (Communications) | Content standards for communications with the public | Apply to AI-drafted communications as to human ones | Per SEA Rule 17a-4(b)(4) |
| FINRA Rule 4511 (Books and records) | Make and preserve records required by FINRA and Exchange Act rules | Records created by or about AI use fall within it where a rule requires them | At least six years where no other period applies |
| SEA Rule 17a-4(a) | Core records | AI involvement does not change the record class | At least six years, first two easily accessible |
| SEA Rule 17a-4(b)(4) | Communications "relating to its business as such" | AI-drafted emails, chats and messages sent or received | At least three years |
| SEA Rule 17a-4(f) | Electronic storage standards | Logs and records held in a time-stamped audit-trail system or non-rewriteable storage | Applies for the full period |

## What must broker-dealers record when they use AI?

At a minimum, broker-dealers need to record whatever any rule already requires, plus evidence that supervision worked. FINRA's reports go further. The 2026 report names prompt and output logs and the model version used, and the 2027 report adds knowing where a tool stores its prompts and responses, and deciding which of them you must keep.

Three record types matter most:

- **Communications.** An AI-drafted message sent to a customer is a communication like any other. SEA Rule 17a-4(b)(4) covers originals received and copies sent that relate to the firm's "business as such."
- **Supervisory evidence.** Rule 3110 requires a supervisory system. For AI, the evidence is who reviewed an output, what they saw and what they did. Notice 26-14 would add a duty to keep evidence that supervisory procedures were implemented and provide it on request.
- **Agent activity.** For each action, log the request, the tool the agent called, what it did, and who approved it. That's **lowob**'s reading of what it takes to meet the 2027 report's aim of reconstructing an agent's actions.

One question is still open: which AI chats count as business communications. In Regulatory Notice 25-07 of April 14, 2025, FINRA asked firms about the recordkeeping challenges of AI-generated communications, naming chatbot messages and transcripts, and noted that "business as such" is not defined in the rule. Until that's settled, the [AI audit trail checklist](https://lowob.com/research/ai-audit-trail-checklist/) sets out the fields that cover all three record types.

## How long must AI records be kept?

AI records usually have to be kept for three or six years, depending on the record type. Rule 4511(b) sets "at least six years" for FINRA records with no specified period. SEA Rule 17a-4(a) sets six years for core records, the first two in an easily accessible place, while Rule 17a-4(b) sets three years for communications.

**A worked example.** Say an agent drafts an email, a supervisor edits it and it goes to a customer. The sent email is a business communication, so you keep it for at least three years under Rule 17a-4(b)(4). The supervisor's edit and approval are your evidence of supervision under Rule 3110, and the log of what the agent did lets you reconstruct it later. Where a FINRA rule requires those last two and gives no period, Rule 4511(b)'s six years applies. **lowob**'s suggestion is to store all three together and keep the set for six years, because an email without its approval, or an approval without its email, doesn't show an examiner much. Confirm the period for each one with your compliance team first.

Format matters as much as duration. Under Rule 17a-4(f)(2), an electronic recordkeeping system must either keep a complete, time-stamped audit trail of modifications and deletions, with the identity of the person acting, or keep records "exclusively in a non-rewriteable, non-erasable format." It must also be able to download records and their audit trails in human-readable and usable electronic formats. A prompt log in an editable application table meets neither test.

## How should firms supervise AI agents?

Firms should decide in advance what the agent may touch, where a person approves and who can stop it, and then log everything it does. The 2027 report is most specific on access, saying an agent shouldn't be able to reach trading, payment or account-change systems. It also asks for human review matched to the risk, above all where AI does work a principal would otherwise have to review.

Testing comes before launch. Debevoise & Plimpton's December 15, 2026 summary of the report picks out three habits: test the tool on questions with known answers, write down the results and why you went ahead, and approve each use as well as each tool. It also suggests timing how fast you can suspend an agent before you give it real freedom. For the approval step, [What is an approval gate?](https://lowob.com/research/what-is-an-approval-gate/) shows where the reviewer's action is captured.

## What is changing in FINRA's rules?

Two proposals bear on AI. Regulatory Notice 26-14, published on July 9, 2026 with comments due by September 11, 2026, proposes replacing Rule 2210's principal pre-use approval of retail communications with risk-based supervisory standards. FINRA says that "applying the principal pre-use approval requirement to AI-generated retail communications can be challenging", and that generative AI tools may form part of a supervisory system "provided they are vetted, tested and monitored."

The notice also states that "members are responsible for their communications, regardless of whether they are generated by a human or AI technology." Notice 25-07, the 2025 request for comment on modernizing workplace rules, asked about recordkeeping for AI-generated communications. As of December 23, 2026, FINRA's pages for both notices showed no final rule or rule filing from either.

## What lowob would do

- **Start with the old rules.** For each AI tool, write down which supervision, communications and recordkeeping rules its output falls under.
- **Give agents a short leash.** Keep them away from trading, payments and account changes, and name a person who can switch each one off.
- **Keep prompts, outputs and versions.** Find out where each vendor stores them, and for how long, before you sign.
- **Store records properly.** SEA Rule 17a-4(f) requires an audit-trailed or non-rewriteable system for electronic records.

## Common questions

### Does FINRA have rules specifically for AI?

No. FINRA states that its rules are technology neutral and continue to apply when firms use generative AI. Supervision under Rule 3110, communications under Rule 2210 and books and records under Rule 4511 all apply. Its 2027 oversight report, published December 7, 2026, and Regulatory Notice 24-09 explain how it reads those rules for AI tools and agents.

### What does FINRA's 2027 report say about AI agents?

FINRA's report flags decisions nobody can explain, agents going beyond their scope, data misuse, errors that build on each other and weak audit trails. It says effective firms start agents with very limited access, keep them out of trading, payment and account-change systems, require approval for set actions, keep detailed activity records, have shutdown procedures and expand in phases.

### Do AI-generated communications need to be retained by broker-dealers?

Yes, where they relate to the firm's business. SEA Rule 17a-4(b)(4) requires originals of communications received and copies of communications sent relating to the firm's business as such to be kept for at least three years. FINRA states that firms are responsible for communications whether a human or AI technology generated them.

### How long must broker-dealers keep AI logs?

Broker-dealers usually keep AI logs for at least three or six years, depending on what the log records. Records required by FINRA rules with no specified period are kept for at least six years under Rule 4511. Core records under SEA Rule 17a-4(a) are kept six years and communications three years. Electronic records must sit in an audit-trailed or non-rewriteable system under Rule 17a-4(f).

## Sources and notes

- [FINRA, 2026 Annual Regulatory Oversight Report: GenAI](https://www.finra.org/rules-guidance/guidance/reports/2026-finra-annual-regulatory-oversight-report/gen-ai), December 2025. Primary; the earlier report, source for prompt and output logs and model versions.
- [FINRA, 2027 Annual Regulatory Oversight Report: Artificial Intelligence](https://www.finra.org/rules-guidance/guidance/reports/2027-finra-annual-regulatory-oversight-report/ai), December 7, 2026. Primary; effective practices, without new requirements.
- [Debevoise & Plimpton, FINRA's 2027 AI Guidance: Key Takeaways](https://www.debevoise.com/insights/publications/2026/12/finras-2027-ai-guidance-key-takeaways-on-ai-test), December 15, 2026. Law-firm summary; not legal advice.
- [FINRA, Regulatory Notice 24-09](https://www.finra.org/rules-guidance/notices/24-09), June 27, 2024. Primary; technology neutrality, Rules 3110 and 2210.
- [FINRA, Regulatory Notice 26-14](https://www.finra.org/rules-guidance/notices/26-14), July 9, 2026. Primary; a proposal and request for comment, still short of a final rule.
- [FINRA, Regulatory Notice 25-07](https://www.finra.org/rules-guidance/notices/25-07), April 14, 2025. Primary; request for comment, including AI-generated communications.
- [FINRA, Rule 4511: General Requirements](https://www.finra.org/finramanual/rules/r4511). Primary rule text.
- [Legal Information Institute, 17 CFR 240.17a-4](https://www.law.cornell.edu/cfr/text/17/240.17a-4). Reproduction of the SEC regulation.
- [Debevoise & Plimpton, FINRA's 2026 Regulatory Oversight Report: continued focus on generative AI](https://www.debevoise.com/insights/publications/2025/12/finras-2026-regulatory-oversight-report-continued), December 12, 2025. Law-firm summary of the earlier report; not legal advice.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). FINRA and AI Going Into 2027: What Broker-Dealers Must Record and Supervise. **lowob**. Published November 16, 2026, updated December 23, 2026. [https://lowob.com/research/finra-ai-guidance-2026/](https://lowob.com/research/finra-ai-guidance-2026/)

BibTeX

```
@online{lowob2026finraaiguidance2026,
  author  = {{lowob RESEARCH}},
  title   = {FINRA and AI Going Into 2027: What Broker-Dealers Must Record and Supervise},
  organization = {lowob},
  date    = {2026-11-16},
  urldate = {2026-11-16},
  url     = {https://lowob.com/research/finra-ai-guidance-2026/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added a worked example of which records one AI-drafted email creates and how long each is kept.
- December 23, 2026: Rechecked the status of Regulatory Notices 26-14 and 25-07 as of December 23, 2026.
- Nov 16, 2026: First published.

## Next move

Pick one AI tool that drafts customer communications and confirm three things this week: the sent version is captured under Rule 17a-4(b)(4), the reviewer's action is logged, and the store is audit-trailed or write-once. If you sell AI to broker-dealers and want your sales material to answer these questions before a buyer asks, [**lowob** READ](https://lowob.com/contact/?offer=read) is a two to three week audit from $2,000, after a free one-hour call.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
