# AI Model Risk at Banks Under $30 Billion: What SR 26-2 and the OCC Expect of Smaller Banks

Source: https://lowob.com/research/ai-model-risk-small-banks/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-09

> Summary: SR 26-2 is most relevant above $30 billion in assets, but smaller banks still answer for model and AI risk. What the OCC tailors, and what to keep on file.

**SR 26-2 says it is most relevant to banking organizations with over $30 billion in total assets, and it sets no enforceable standards.** A smaller bank isn't exempt: the guidance may still apply where model risk exposure is significant, and since November 4, 2026, OCC examiners can use the agency's AI framework on community banks, scaled to what each use could break.

**IN SHORT:** Below $30 billion, the agencies expect model risk practices that fit the bank, which is different from a smaller copy of a large bank's program, and the OCC has said community banks don't need annual model validation. Generative AI and agents sit outside SR 26-2 altogether, so for those the reference is the examiner framework in OCC Bulletin 2026-54, which scales by consequence, autonomy and human oversight.

**What this means for 2027:** If you're a community bank, be ready for an examiner to ask for a list of your AI uses with a tier for each. In **lowob**'s reading, a short register, a written tier and a full evidence file for the one or two riskiest uses will cover a lot of what the OCC framework looks for.

## Key facts

| Finding | Detail | Date and source |
| --- | --- | --- |
| Who SR 26-2 is for | "Most relevant" to banking organizations with over $30 billion in total assets; may be relevant at $30 billion or less where model risk exposure is significant | April 17, 2026, SR 26-2 attachment |
| Force | No enforceable standards or prescriptive requirements; supervisory action can still follow unsafe or unsound practices | SR 26-2 attachment, footnote 1 |
| Generative and agentic AI | Out of scope of SR 26-2 | SR 26-2 attachment, footnote 3 |
| OCC note for community banks | The guidance applies to all community banks, subject to its limits; no annual validation requirement | OCC Bulletin 2026-13, April 17, 2026 |
| Validation frequency | Community banks can tailor it; no negative supervisory feedback solely for a frequency or scope the bank reasonably set | OCC Bulletin 2025-26, October 6, 2025 |
| AI examiner framework | Examiners may use it for community banks' AI use, scaled to size, complexity and risk profile | OCC Bulletin 2026-54, November 4, 2026 |

## Does SR 26-2 apply to a bank under $30 billion?

Partly. The attachment to SR 26-2 says the guidance is "expected to be most relevant to banking organizations with over $30 billion in total assets," and that leaving smaller banks out is consistent with supervision fitted to size. Then it adds an exception, which is that it may also be relevant to banks with $30 billion or less that have significant model risk exposure.

So size alone doesn't settle it, since a $6 billion bank that builds its own credit models can carry more model risk than a bank twice its size running a core provider's defaults.

Two limits narrow the scope further. SR 26-2 defines a model as a complex quantitative method that applies statistical, economic or financial theories, which leaves out simple spreadsheet arithmetic and deterministic rule-based processes. And footnote 3 puts generative and agentic AI outside the guidance entirely. For OCC-supervised banks, Bulletin 2026-13 says the guidance applies to all community banks "subject to the limitations discussed in the guidance," and it repeats that the OCC doesn't require community banks to validate models every year.

## What does the OCC's AI framework change for a community bank?

Bulletin 2026-54, the OCC's "Super Intelligence: Supervisory Framework," says examiners may use it to supervise community banks' use of SI, the OCC's term for AI. Examiners tailor the review to the bank's size, complexity and risk profile, "proportionate to the nature, consequences, autonomy, and complexity" of each use case. The framework doesn't set any expectations for banks, but it does list what an examiner will look at.

It has four illustrative tiers, and they rank uses by consequence, transfer of agency and human oversight, not by how advanced the technology is:

- **Tier 1, Critical:** takes direct action, low or no reversibility, high financial or customer impact, autonomous or partly autonomous.
- **Tier 2, High:** direct action or high-weight decision support, a human on the loop, moderate to high impact.
- **Tier 3, Moderate:** decision support with a mandatory human in the loop, limited data sensitivity, reversible.
- **Tier 4, Low:** no customer or financial data, no direct action, fully human-controlled.

Under these definitions, drafting tools, summaries and internal search usually fit tiers 3 and 4, and tiers 1 and 2 begin where an agent can move money or change an account without a person approving each step. If you want a quick read on one use, the [AI use case risk tier tool](https://lowob.com/research/ai-use-case-risk-tier/) gives an illustrative tier from six questions.

![Twelve AI controls checked against two documents. OCC Bulletin 2026-54 addresses all 12 and SR 26-2 addresses 8, leaving out four: named accountability, human oversight, data governance, and kill switch with incident response, which counts as one control.](https://lowob.com/research/ai-model-risk-small-banks/chart-gaps.svg)

SR 26-2 addresses eight of the twelve controls. The four it leaves out (named accountability, human oversight, data governance, and a kill switch with incident response, which counts as one control) are, in **lowob**'s view, where an AI product differs most from a scoring model. All twelve are mapped in the [AI model risk crosswalk](https://lowob.com/research/ai-model-risk-crosswalk/).

## What should a smaller bank still do?

1. **Keep one register.** Put every model and AI use on it, with owner, purpose, vendor and tier. The guidance asks for an inventory with enough information to understand model risk.
2. **Set materiality for each traditional model.** Purpose and exposure decide it. For models a bank considers immaterial, the guidance says management may consist of identifying them and monitoring performance, and testing for less material models may be more limited.
3. **Tier each generative AI or agent use** with the OCC's four tiers, and write down why.
4. **Get evidence from vendors.** SR 26-2 accepts that a bank may not receive a vendor's code, data or methodology, and points to validation by internal or outside parties plus ongoing monitoring and outcome analysis. For AI vendors the OCC adds defined scope, incident notice and notice of model changes, and the [AI vendor questionnaire](https://lowob.com/research/ai-vendor-questionnaire/) turns that into questions you can send.
5. **Know how to stop it.** Any use that acts on its own needs a tested way to pause it and a fallback process.
6. **Set validation frequency by risk, in writing.** Bulletin 2025-26 protects a frequency the bank "reasonably determined," so your written reasoning is the evidence.

## Worked example: five uses at a $5 billion bank

This bank is illustrative, and the tiers are **lowob**'s reading of the OCC's examples.

| Use | What it is | Where it falls | What to keep |
| --- | --- | --- | --- |
| Vendor card fraud score | Traditional model, vendor-built | SR 26-2 principles; likely material | Vendor validation report, outcome analysis against confirmed fraud, alert thresholds |
| Branch staffing sheet | Simple spreadsheet arithmetic | Outside SR 26-2's model definition | Ordinary spreadsheet controls |
| Staff drafting assistant | Generative AI, no customer data | Illustrative Tier 4 | Register entry and an acceptable-use rule |
| Complaint triage assistant | Drafts a category and reply; staff approve each one | Illustrative Tier 3 | Register entry, sample reviews, version history of prompts |
| Refund agent | Issues refunds up to a limit without review | Illustrative Tier 1 or 2, depending on amounts and reversibility | The full evidence file: logs, tests, kill switch, vendor terms |

Only one of the five needs the full AI evidence file, so that's where most of your time should go.

## What lowob would do

Start with the register this month, even if it fits on one page. Tier every AI use, then pick the highest-tier one and build its evidence file using the six items in the [crosswalk](https://lowob.com/research/ai-model-risk-crosswalk/#evidence-file). If a vendor can't answer the questions in that file, you learn something before the examiner does. For background on the guidance itself, a good place to start is [what SR 26-2 is](https://lowob.com/research/what-is-sr-26-2/) and [how it differs from SR 11-7](https://lowob.com/research/sr-26-2-vs-sr-11-7/).

Want this worked for your own numbers? [Book **lowob** READ →](https://lowob.com/contact/?offer=read&topic=model-risk-small-bank&source=ai-model-risk-small-banks)

## Common questions

### Is SR 26-2 binding on community banks?

No. SR 26-2 says it does not set forth enforceable standards or prescriptive requirements, and that it is most relevant to banks with over $30 billion in assets. Supervisory action can still follow, though, for violations of law or unsafe or unsound practices.

### Do community banks have to validate models every year?

No. OCC Bulletin 2025-26 and Bulletin 2026-13 both say OCC guidance does not require community banks to perform annual model validation. How often you validate, and how much, should match the bank's risk exposure and model use.

### Does SR 26-2 cover generative AI at a bank?

No. Footnote 3 of the SR 26-2 attachment puts generative and agentic AI out of scope. For the banks it supervises, the OCC's Bulletin 2026-54 gives examiners a framework for those uses.

### What counts as a community bank in the OCC AI framework?

Bulletin 2026-54 does not give an asset threshold. Instead it tells examiners to tailor reviews to a bank's size, complexity and risk profile and to the consequences and autonomy of each AI use.

## Sources

- [Federal Reserve: SR 26-2, Revised Guidance on Model Risk Management](https://www.federalreserve.gov/supervisionreg/srletters/sr2602.htm)
- [Federal Reserve: SR 26-2 attachment](https://www.federalreserve.gov/supervisionreg/srletters/SR2602a1.pdf)
- [OCC: Bulletin 2026-13, Model Risk Management: Revised Guidance](https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-13.html)
- [OCC: Bulletin 2025-26, Model Risk Management: Clarification for Community Banks](https://occ.gov/news-issuances/bulletins/2025/bulletin-2025-26.html)
- [OCC: Bulletin 2026-54, Super Intelligence: Supervisory Framework](https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-54.html)
- [OCC: Super Intelligence Supervisory Framework (document)](https://www.occ.gov/news-issuances/news-releases/2026/nr-occ-2026-97a.pdf)
- [**lowob** RESEARCH: AI model risk crosswalk, Q1 2027](https://lowob.com/research/ai-model-risk-crosswalk/)
- [**lowob** NEWSDESK: OCC Bulletin 2026-54](https://lowob.com/news/occ-bulletin-2026-54/)

Using a chart or the data? Credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- Dec 9, 2026: Published.
