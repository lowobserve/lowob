# The AI Evidence File: What an AI Vendor Should Have Ready Before Selling to a Bank

Source: https://lowob.com/research/ai-evidence-file-for-bank-vendors/
Publisher: lowob (https://lowob.com)
Published: 2026-12-09 · Updated: 2026-12-09

> Summary: Six documents an AI vendor should prepare before a bank's vendor review, built from SR 26-2 and the OCC's November 2026 AI framework, with what each must show.

**An AI vendor selling to US banks should have six documents ready: a product sheet for the bank's inventory, a test pack, monitoring reports, records and a change log, contract and incident terms, and a stop-and-recover plan.** They map to what SR 26-2 and OCC Bulletin 2026-54 tell banks and examiners to look for in third-party models and AI.

**IN SHORT:** Banks stay accountable for the AI they buy, so their reviewers will ask the vendor to show its work. SR 26-2 accepts that a bank may never see a vendor's code or data and asks for validation, an understanding of conceptual soundness, and ongoing outcome analysis instead. The OCC framework adds agent scope, incident vocabulary, notice of model changes and contract terms on liability. A vendor that hands over the file up front shortens the review.

**What this means for 2027:** Bank vendor reviews will start asking AI-specific questions drawn from the OCC framework. Vendors that keep one evidence file per product, updated with each model change, will spend less time on questionnaires and more time on the sale.

## Key facts

| Finding | Detail | Date and source |
| --- | --- | --- |
| Vendor models under SR 26-2 | A bank may not receive the vendor's code, data or methodology; validation by internal or outside parties is still expected | April 17, 2026, SR 26-2 attachment |
| What replaces access | Understanding of the vendor model, including conceptual soundness, plus ongoing monitoring and outcome analysis | SR 26-2 attachment |
| Customized vendor models | Adjustments documented, justified and evaluated in validation | SR 26-2 attachment |
| Generative and agentic AI | Outside SR 26-2; covered by the OCC examiner framework for national banks | SR 26-2 footnote 3; OCC Bulletin 2026-54, November 4, 2026 |
| OCC vendor look-fors | Agent scope and limits, incident vocabulary and timelines, liability terms, notice of model changes | OCC framework, Assurance pillar |
| Who stays accountable | The bank, even when the vendor runs the model | OCC framework |

## Why do banks ask vendors for evidence?

Because the bank can't hand off the risk. The OCC framework says accountability stays with the bank when a provider runs the AI, and SR 26-2 treats vendor models the same way it treats internal ones, with one concession: the bank may not get the vendor's code, data or methodology. In place of that access, the guidance points to an understanding of how the model works, validation by the bank or an outside party, and monitoring of outcomes once it's live.

That puts the burden on the vendor to supply something reviewable. A security questionnaire covers part of it; our [50-question template](https://lowob.com/research/ai-vendor-security-questionnaire/) handles data, access and infrastructure. The evidence file covers the model risk side.

## What goes in the evidence file?

The six items follow the evidence list in the [AI model risk crosswalk](https://lowob.com/research/ai-model-risk-crosswalk/#evidence-file), rewritten for the vendor who has to produce them.

| Document | What to put in it | Where the bank's question comes from |
| --- | --- | --- |
| 1. Product sheet for the bank's inventory | Intended use, users, data it touches, actions it can take, where it must stop and escalate, and a suggested OCC tier with your reasoning | OCC: defined scope, tool use, data use and escalation limits for provider agents |
| 2. Test pack | Method, results of repeated runs, red team summary, hallucination measurement, how any LLM-as-a-judge was validated, and consent for an outside validator | SR 26-2: validation by internal or outside parties; OCC: testing |
| 3. Monitoring reports | The metrics the bank receives, how often, and support for outcome analysis against the bank's own results | SR 26-2: ongoing monitoring and outcome analysis; OCC: production sampling |
| 4. Records and change log | What you log (inputs, outputs, retrieved sources, tool calls, approvals, overrides), how long you keep it, and version history for models, prompts, providers and tools | OCC: documentation sufficient to reconstruct material decisions |
| 5. Incident and contract terms | Incident categories (hallucination, misfire, drift, manipulation), notification timelines, liability, indemnification and caps, and notice before new AI features or model changes | OCC: third-party and vendor risk |
| 6. Stop and recover plan | How the bank pauses the system, circuit breakers and rate limits, least-privilege permissions, rollback, data correction and a fallback process | OCC: operational resilience |

Item 1 is the cheapest to write and the easiest to overlook. A bank has to tier your product before it can decide how hard to review it. If you suggest a tier and explain it, you shape that first decision.

For item 4, a machine-readable component list helps. The [AI BOM generator](https://lowob.com/research/ai-bom-generator/) writes one in CycloneDX 1.6, and our [field reference](https://lowob.com/research/cyclonedx-ml-bom-fields/) explains what each model card field holds.

## Worked example: a complaint triage assistant

Say a vendor sells an assistant that reads customer complaints, suggests a category and drafts a reply that bank staff approve. Under the OCC's illustrative tiers that's decision support with a mandatory human in the loop, so Tier 3 if the data is limited and the output reversible. The file can stay short:

* **Product sheet:** one page. It drafts and categorizes; it can't send, refund or change an account.
* **Test pack:** accuracy on a labeled sample of complaints, run several times, plus results on hostile inputs.
* **Monitoring:** a monthly report of how often staff changed the category or rewrote the reply.
* **Records:** every draft, the approver and the final text, with the prompt version that produced it.
* **Terms:** notice before any model change, and a named incident category for a misrouted complaint.
* **Stop plan:** a switch that sends complaints back to the manual queue.

Add one capability, sending replies without approval, and the same product moves toward Tier 2. Then the bank will ask for reviewer workload data, override logs and a tested kill switch. Write the file for the tier you sell at, and say what would move you up.

## What we'd do

Build the six documents once, for your most common deployment, and attach them to every bank opportunity before the questionnaire arrives. Update the change log and test pack with every model or prompt change; re-validation after changes is on the OCC framework's list of what examiners look for. Run your own answers through our [AI vendor questionnaire](https://lowob.com/research/ai-vendor-questionnaire/) to find the gaps first. If you also hold a SOC 2 report, our guide to [SOC 2 for AI vendors](https://lowob.com/research/soc-2-for-ai-vendors/) covers how the two fit together.

Want this worked for your own numbers? [Book **lowob** READ →](https://lowob.com/contact/?offer=read&topic=ai-evidence-file&source=ai-evidence-file-for-bank-vendors)

## Common questions

### Does SR 26-2 apply to AI vendors?

Not directly. SR 26-2 is guidance for banks, and it puts generative and agentic AI out of scope. Vendors feel it through banks' vendor reviews, which apply its third-party model principles and, at national banks, the OCC's AI examiner framework.

### Do banks need a vendor's source code?

No. SR 26-2 acknowledges that banks may not receive a vendor's code, data or methodology. It expects an understanding of the model's conceptual soundness, validation by internal or outside parties, and ongoing monitoring and outcome analysis.

### What incidents should an AI vendor report to a bank?

The OCC framework names hallucination, misfire, drift and manipulation as an incident vocabulary, with agreed notification timelines. Put the categories and timelines in the contract.

### What tier should an AI vendor suggest?

Use the OCC's four illustrative tiers: consequence, reversibility, autonomy and oversight decide it. Suggest one in your product sheet, explain the reasoning, and say what change would move the product up a tier.

## Sources

* [Federal Reserve: SR 26-2 attachment](https://www.federalreserve.gov/supervisionreg/srletters/SR2602a1.pdf)
* [Federal Reserve: SR 26-2](https://www.federalreserve.gov/supervisionreg/srletters/sr2602.htm)
* [OCC: Bulletin 2026-54, Super Intelligence: Supervisory Framework](https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-54.html)
* [OCC: Super Intelligence Supervisory Framework (document)](https://www.occ.gov/news-issuances/news-releases/2026/nr-occ-2026-97a.pdf)
* [lowob RESEARCH: AI model risk crosswalk, Q1 2027](https://lowob.com/research/ai-model-risk-crosswalk/)
* [lowob RESEARCH: AI vendor security questionnaire template](https://lowob.com/research/ai-vendor-security-questionnaire/)

Using a chart or the data? Credit "Source: **lowob** RESEARCH" and link to this page.

Changelog

* 9 Dec 2026: Published.
