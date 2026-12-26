# AI Decision Records: What to Log to Reconstruct a Decision, Mapped to the OCC, EU AI Act Articles 12 and 19, and NIST Measure 2.8

Source: https://lowob.com/research/ai-decision-records/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-09
Updated: 2026-12-23

> Summary: What an AI decision record must hold to rebuild a decision (inputs, outputs, sources, tool calls, approvals, overrides, versions), mapped to OCC, EU and NIST.

An AI decision record holds enough to rebuild one material decision: inputs, outputs, context, retrieved sources, tool calls, approvals, overrides and actions, plus the version of everything that produced it. The OCC framework, which guides bank examiners and isn't a rule, names **eight decision elements and eight change types**, while the EU AI Act sets the logging capability and a six-month floor without a field list for most systems.

**IN SHORT:** For most systems, only the OCC spells out the fields, and it offers them as things a bank may keep. EU Article 12 says what logs are for, Articles 19 and 26(6) say how long to keep them, and NIST Measure 2.8 asks that transparency and accountability risks be examined and documented. So if you build to the OCC list, the other three are easier to meet.

**What this means for 2027:** EU logging duties for Annex III systems such as credit scoring start on December 2, 2027. If you build a record to the OCC fields now, you have a good start on the EU purposes before that date, and you'll meet the six-month floor only if you also keep the logs that long.

This page is research, not legal advice, so check the source text and your counsel before you rely on it.

## Key facts

| Text | What it sets | Date |
| --- | --- | --- |
| OCC framework, Documentation & Auditability | Decision elements that may be recorded, version and change control, retention suited to the need | November 4, 2026 |
| EU AI Act Art. 12 | Automatic logging capability, traceability "appropriate to the intended purpose" | From December 2, 2027 for Annex III |
| EU AI Act Art. 19 and 26(6) | Providers and deployers keep logs at least six months | Same |
| NIST AI RMF Measure 2.8 | Transparency and accountability risks "are examined and documented" | January 26, 2023 |
| Checked | December 9, 2026 |  |

## What should an AI decision record hold?

It should hold the eight things the OCC lists: inputs, outputs, context, retrieved sources, tool calls, approvals, overrides and actions. The [OCC framework](https://www.occ.gov/news-issuances/news-releases/2026/nr-occ-2026-97a.pdf) says they "may provide evidence needed to reconstruct a material decision or event," and that records can help with that even when the model can't give a rule-based reason. It puts nearly all of this as things a bank may do, so treat the list as a guide and not as a legal minimum. The table maps each element to the other texts.

![Statistic chart: the OCC framework names 8 decision elements and 8 change types under version control; the EU AI Act sets 6 months minimum log retention; the OCC and NIST set no retention period. Source: OCC, EU AI Act, NIST.](https://lowob.com/research/ai-decision-records/chart-decision-records.svg)

| Element | OCC framework | EU AI Act Art. 12 and 19 | NIST Measure 2.8 |
| --- | --- | --- | --- |
| Inputs | Yes: inputs and context | Implied by traceability purposes | Documented accountability |
| Outputs | Yes | Implied | Documented accountability |
| Retrieved sources | Yes | Implied | Transparency |
| Tool calls | Yes | Implied | Transparency |
| Approvals | Yes | Not named | Accountability |
| Overrides | Yes, with authority and reasons | Not named | Accountability |
| Actions taken | Yes | Implied | Accountability |
| Version and change history | Yes: models, prompts, fine-tuning, data, configuration, providers, tools, permissions | Not named | Transparency |
| Retention | Risk-based; legal, supervisory, audit, remediation and operational needs | At least six months (Art. 19 and 26(6)), unless other law says otherwise | Not set |

"Implied" means the element serves an Article 12(2) purpose (spotting risk situations, post-market monitoring, or the deployer's monitoring under Article 26(5)) without being listed. Article 12(3) lists minimum log contents only for remote biometric identification systems, as the [EU AI Act logging explainer](https://lowob.com/research/eu-ai-act-logging-requirements/) sets out. NIST Measure 2.8 is a duty to examine and document; the mapping to transparency or accountability is **lowob**'s own.

## Why does version control belong in the record?

Because the same input can produce a different decision next month. The OCC says changes to models, prompts, fine-tuning, data, configuration, providers, tools and permissions may be logged and linked to testing and approval evidence, and **lowob** would do it every time. Each decision record should carry the version IDs that were in force at the time, and the change log explains what those IDs meant. If you're missing either one, you end up rebuilding the decision on today's prompt.

## How long should records be kept?

Often longer than six months. The EU floor is six months, unless Union or national law provides otherwise, and financial institutions keep logs within their financial services documentation. The OCC text gives no period. It says records may be kept for as long as legal, supervisory, audit, customer-remediation and operational needs call for, while protecting sensitive information, and that prompts and outputs may warrant risk-based retention. Customer remediation is a good test to run. If an error surfaces in month nine, can you still find everyone it touched?

If more than one rule covers you, set the clock by the longest one. The EU floor is six months, but a US broker-dealer starts from FINRA Rule 4511, which defaults to six years, and SEA Rule 17a-4, which sets six years for core records and three for communications. So a firm under both that deletes its logs at six months has met the EU floor and is still years short on any log that counts as one of those records. The [AI audit trail checklist](https://lowob.com/research/ai-audit-trail-checklist/) has the rule behind each field.

## How much is enough?

It should be proportionate to the use, and the OCC warns against scaling documentation in a way that pushes a bank toward a less suitable system only because it's easier to document. Its [illustrative risk tiers](https://lowob.com/research/occ-ai-risk-tiers/) run from Tier 1, critical, to Tier 4, low, and they don't say what to record at each one. **lowob**'s reading is that a Tier 4 internal productivity tool may need only the inventory entry and change log, while a Tier 1 payment agent needs every element on every run.

## Worked example

Here's an illustrative case. An agent recommends releasing a fraud hold, and an analyst approves. The record shows the case ID, the account data passed in by reference, the two policy documents retrieved with their versions, the tool call that checked recent transactions, the recommendation, the analyst's approval at 14:02 after 90 seconds, and the release. When the policy changes six weeks later, the record still shows which version the agent read. The OCC lists fraud-hold release among its Tier 1 examples, so this is a case for keeping every element.

## What lowob would do

Pick one decision from three months ago and try to rebuild it from records alone. Wherever you get stuck, that's your missing field. The [AI audit trail checklist](https://lowob.com/research/ai-audit-trail-checklist/) turns this into a 14-field build list, and the [AI model risk crosswalk](https://lowob.com/research/ai-model-risk-crosswalk/) places decision records alongside the other 11 controls.

Want this worked for your own numbers? [Book **lowob** READ →](https://lowob.com/contact/?offer=read&topic=model-risk-readiness&source=ai-decision-records)

## Common questions

### What is an AI decision record?

It's a record of one AI-assisted decision that lets someone else rebuild it, holding the inputs, outputs, retrieved sources, tool calls, approvals, overrides, actions, and the versions of the model, prompt and tools in force at the time.

### Does the EU AI Act say what AI logs must contain?

For most high-risk systems, no. Article 12 requires automatic logging that ensures traceability appropriate to the intended purpose. Article 12(3) lists minimum contents only for remote biometric identification systems.

### How long must AI decision logs be kept?

Under EU AI Act Articles 19 and 26(6), it's at least six months for high-risk systems unless other law sets a different period. The OCC framework sets no period, though it says records may be kept for as long as legal, audit and remediation needs call for.

### What is NIST AI RMF Measure 2.8?

The subcategory that says risks associated with transparency and accountability, as identified in the Map function, are examined and documented.

## Sources

- [OCC: Super Intelligence Supervisory Framework (document)](https://www.occ.gov/news-issuances/news-releases/2026/nr-occ-2026-97a.pdf)
- [OCC: Bulletin 2026-54, Super Intelligence: Supervisory Framework](https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-54.html)
- [EU AI Act, Chapter III: High-risk AI systems](https://artificialintelligenceact.eu/chapter/3/)
- [EU AI Act, Article 26: Obligations of deployers of high-risk AI systems](https://artificialintelligenceact.eu/article/26/)
- [NIST: AI RMF Core](https://airc.nist.gov/airmf-resources/airmf/5-sec-core/)
- [**lowob** RESEARCH: EU AI Act logging requirements](https://lowob.com/research/eu-ai-act-logging-requirements/)
- [**lowob** RESEARCH: AI audit trail checklist](https://lowob.com/research/ai-audit-trail-checklist/)
- [**lowob** RESEARCH: AI model risk crosswalk](https://lowob.com/research/ai-model-risk-crosswalk/)

Using a chart or the data? Credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added how FINRA and SEC record periods compare with the EU's six-month floor.
- December 23, 2026: Corrected a misquoted line from the OCC framework, and made clear that the OCC's record list is guidance and not a requirement.
- Dec 9, 2026: Published.
