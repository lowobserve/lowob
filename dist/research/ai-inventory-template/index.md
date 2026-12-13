# AI Inventory Template: The Fields an AI Register Needs, Mapped to NIST Govern 1.6, the OCC and SR 26-2

Source: https://lowob.com/research/ai-inventory-template/
Publisher: lowob (https://lowob.com)
Published: 2026-12-09 · Updated: 2026-12-09

> Summary: A 13-field AI inventory template mapped to NIST AI RMF Govern 1.6, OCC Defined Purpose and SR 26-2 model inventory, with a filled example and a free CSV.

An AI inventory needs, at minimum, the **7 fields the OCC names** (use case, owner, provider, permissions, deployment status, monitoring and fail-over), plus purpose limits, tier and change history. Our template has 13 fields, each mapped to the OCC framework, SR 26-2 and the NIST AI RMF.

**IN SHORT:** NIST Govern 1.6 asks for a mechanism to inventory AI systems; SR 26-2 asks for enough information to understand model risk, one model at a time and in aggregate. Only the OCC lists fields. Use its list as the core, add the purpose limits, and update the entry whenever a field changes.

**What this means for 2027:** Every other AI governance task starts from the register: tiering, vendor review, monitoring, incident scope. Firms that build it first in 2027 can answer the rest from it.

This page is research, not legal advice. Check the source text and your counsel before you rely on it.

## Key facts

| Text | What it says about an inventory | Date |
| --- | --- | --- |
| NIST AI RMF Govern 1.6 | "Mechanisms are in place to inventory AI systems and are resourced according to organizational risk priorities" | January 26, 2023 |
| OCC framework, Defined Purpose and Permitted Use | Inventory fields: use case, owner, provider, permissions, deployment status, monitoring, fail-over; updated when these change | November 4, 2026 |
| SR 26-2, Section VI | An effective inventory has "sufficient information to understand model risks" at the individual and aggregate levels, for models in development or in use | April 17, 2026 |
| Checked | December 9, 2026 |  |

## Which fields does an AI register need?

These 13. Seven are the OCC's named inventory fields; the others come from its Defined Purpose and Risk Classification components, which ask what a system may do, who may call it, and when it must stop.

| Field | What to record | OCC Bulletin 2026-54 | SR 26-2 | NIST AI RMF |
| --- | --- | --- | --- | --- |
| **ID and name** | Unique ID, plain name, business line |  |  | Govern 1.6 |
| **Use case and purpose** | What it is designed to do and not do | Inventory field: use case; Defined Purpose | Purpose sets materiality | Map 1.1 |
| **Owner** | Accountable owner and approver, with dates | Inventory field: owner |  | Govern 2.1 |
| **Provider** | Vendor, foundation models and sub-providers | Inventory field: provider | Vendor products, Section VII | Govern 6.1 |
| **Who may invoke it** | Users, teams, systems or agents allowed to call it | Defined Purpose |  | Map 1.1 |
| **Permissions** | Data, systems and actions it may access, in testable terms | Inventory field: permissions |  |  |
| **Autonomy and escalation** | Actions it may take alone vs those needing review, approval or escalation | Defined Purpose |  | Govern 3.2; Map 3.5 |
| **Review and suspension triggers** | When a person must review or the system must stop | Defined Purpose |  | Manage 2.4 |
| **Risk tier** | Tier and the seven factors behind it | Risk Classification | Materiality | Map function |
| **Deployment status** | In development, pilot, production, retired | Inventory field: deployment status | Models under development or in use | Govern 1.6 |
| **Monitoring** | Metrics, thresholds, last review date | Inventory field: monitoring | Ongoing monitoring | Measure 2.4 |
| **Fail-over** | Fallback process and who runs it | Inventory field: fail-over arrangements |  |  |
| **Last change** | Latest model, prompt or permission change and its approval | Documentation: version and change control | Documentation |  |

[Download the template as CSV](https://lowob.com/research/ai-inventory-template/data/ai-inventory-template.csv). Free to use with a link back.

## What makes an entry useful?

Testable permissions. The OCC says permissions should be stated "in testable terms" rather than as general descriptions of capability. "Can read the CRM" fails that test. "Can read account name, balance and last five transactions; cannot write" passes, and a tester can try to break it. The same goes for escalation: write down which actions need review, approval, abstention or escalation, because activity outside the approved purpose may be a control failure even when the output looks fine.

## Why the aggregate view matters

SR 26-2 wants the inventory to support risk management "at the individual and aggregate levels." For AI that means questions a single entry can't answer: how many uses depend on one foundation model provider, how many Tier 1 or Tier 2 uses share one fallback team, and which agents hold write access to the same system. Keep the provider and permissions fields structured, not free text, so you can count.

## A filled entry

| Field | Example (illustrative) |
| --- | --- |
| ID and name | AI-014, credit memo summarizer, commercial lending |
| Use case and purpose | Summarizes borrower documents for a credit memo; does not recommend approval or pricing |
| Owner | Head of commercial credit; approved by AI committee |
| Provider | Vendor X, built on a third-party foundation model |
| Permissions | Read uploaded borrower documents; no write access; no external calls |
| Autonomy and escalation | Drafts only; analyst approves every summary |
| Risk tier | Tier 3 (the OCC's own example for this use) |
| Deployment status | Production |
| Monitoring | Monthly sample of 20 summaries against source documents |
| Fail-over | Analysts summarize by hand |
| Last change | Prompt v7, tested and approved; date recorded |

## What we'd do

Start with the 7 OCC fields for every AI use, including tools staff signed up for themselves, then add the rest for Tier 1 and Tier 2 first. Pull the provider list into a vendor review using our [vendor due diligence questions](https://lowob.com/research/ai-vendor-due-diligence-questions-banks/). The [AI governance framework template](https://lowob.com/research/ai-governance-framework-template/) shows where the register sits, and the [AI model risk crosswalk](https://lowob.com/research/ai-model-risk-crosswalk/) maps the inventory control across four frameworks.

Want this worked for your own numbers? [Book **lowob** READ →](https://lowob.com/contact/?offer=read&topic=model-risk-readiness&source=ai-inventory-template)

## Common questions

### What should an AI inventory include?

At minimum the OCC's inventory fields: use case, owner, provider, permissions, deployment status, monitoring and fail-over. Our template adds purpose limits, who may invoke the system, escalation rules, review triggers, risk tier and the last change, for 13 fields.

### What is NIST AI RMF Govern 1.6?

The subcategory that says mechanisms are in place to inventory AI systems and are resourced according to organizational risk priorities.

### Does SR 26-2 require a model inventory?

SR 26-2 sets no enforceable standards, but it describes an effective inventory as one with sufficient information to understand model risks at the individual and aggregate levels, covering models in development and in use.

### Should an AI inventory include tools employees use on their own?

Yes, if they touch firm or customer data. An inventory that misses them cannot support the aggregate view SR 26-2 describes, and the OCC asks for permissions and data access per use case.

## Sources

* [NIST: AI RMF Core](https://airc.nist.gov/airmf-resources/airmf/5-sec-core/)
* [OCC: Super Intelligence Supervisory Framework (document)](https://www.occ.gov/news-issuances/news-releases/2026/nr-occ-2026-97a.pdf)
* [OCC: Bulletin 2026-54, Super Intelligence: Supervisory Framework](https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-54.html)
* [Federal Reserve: SR 26-2, Revised Guidance on Model Risk Management](https://www.federalreserve.gov/supervisionreg/srletters/sr2602.htm)
* [Federal Reserve: SR 26-2 attachment](https://www.federalreserve.gov/supervisionreg/srletters/SR2602a1.pdf)
* [lowob RESEARCH: AI governance framework template](https://lowob.com/research/ai-governance-framework-template/)
* [lowob RESEARCH: AI model risk crosswalk](https://lowob.com/research/ai-model-risk-crosswalk/)

Using a chart or the data? Credit "Source: **lowob** RESEARCH" and link to this page.

Changelog

* 9 Dec 2026: Published.
