# One Thousand People: Governance Arrives

Source: https://lowob.com/research/one-thousand-people-governance-arrives/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-10-15
Updated: 2026-12-23
Function: Strategy

> Summary: At about 1,000 people, auditors and customers ask how decisions were made. AI governance then needs traces, review gates, agent owners and retention rules.

At around a thousand people, auditors, regulators, security teams and large customers start asking how decisions were made, and "we discussed it" stops being an answer. That's when the enterprise brain's job becomes governance, and four things have to exist: a trace specification for each AI-assisted decision class, a review gate that leaves evidence, registered agents with owners and scoped permissions, and retention rules agreed with counsel. The risk from here is that you end up with a platform nobody in the business owns.

![Steps: Expect outsiders to ask. Auditors, regulators and large customers want the chain of a decision.; Do not wait for an agent rule.; Write the trace before deploying. Inputs, evidence, versions, human actions, final action and outcome.; Buy agent identity. Register every agent with an owner, scope and permissions that follow its user.; Keep the record with the business. Functions own their decisions; the platform owns standards and export.](https://lowob.com/assets/research/visuals/one-thousand-people-governance-arrives-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the steps in this piece.*

This is the fifth rung of [The scale ladder](https://lowob.com/research/the-scale-ladder/). The previous rung, [Two hundred people: reasoning that travels without its author](https://lowob.com/research/two-hundred-people-reasoning-that-travels-without-its-author/), was about delegation inside the firm. At a thousand, the people asking to see the reasoning include outsiders, along with functions inside the firm whose job is oversight.

## Who starts asking

Somewhere in this range, and often earlier for regulated firms, you get functions whose job is to ask questions about other functions' decisions. That's risk, compliance, internal audit and information security, plus procurement teams at large customers who send hundred-question security reviews. Each one wants to know who decided, on what basis and who checked.

Regulation arrives at explicit size thresholds. The EU's Omnibus I Directive (EU) 2026/470, in force from March 18, 2026, narrowed the Corporate Sustainability Reporting Directive to EU companies with more than 1,000 employees and more than EUR 450 million of turnover. Its due-diligence counterpart now covers EU companies with more than 5,000 employees and more than EUR 1.5 billion of turnover, and its changes take effect from July 26, 2029 ([DLA Piper](https://www.dlapiper.com/insights/blogs/environment-health-safety-and-product-compliance/2026/eu-omnibus-i-directive-amending-csrd-and-csddd-will-enter-into-force-on-18-march-2026)). Neither is an AI rule, but both bring the audit habit with them: documented processes, assurance, and a record of who approved what.

AI use has spread over the same period, and agents now act on behalf of employees by drafting, routing, approving small things and triggering workflows. The piece [Regulators Want the Chain of Decisions](https://lowob.com/research/regulators-want-the-chain-not-the-model/) sets out what supervisors ask for when they examine AI-assisted decisions.

| Who asks | What they want to see | Typical trigger |
| --- | --- | --- |
| Internal audit | Who decided, on what evidence, and who reviewed | Annual audit plan |
| Risk and compliance | Controls on AI-assisted decisions, and evidence they ran | New deployment or regulatory change |
| Large customers | How their data is used, and by which agents | Security questionnaire in procurement |
| Regulators | Reconstruction of a specific decision, end to end | Examination or complaint |
| Sustainability assurance | Documented processes behind reported figures | CSRD scope: over 1,000 employees and EUR 450 million turnover (EU companies) |

## What the rules now say about AI

The rules changed in 2026, and the change cuts both ways.

In US banking, SR 26-2, issued on April 17, 2026 by the Federal Reserve, the OCC and the FDIC, superseded SR 11-7 and is expected to be most relevant to banks with more than $30 billion of assets. Its footnote 3 states that generative and agentic AI models "are not within the scope of this guidance", and that a bank's own risk management and governance practices should guide the controls for them. On November 4, 2026 the OCC filled part of that gap with Bulletin 2026-54, a framework its examiners can use to review generative and agentic AI at national banks, including whether the records are good enough to rebuild a decision. It sets no supervisory expectations for banks (see [OCC risk tiers](https://lowob.com/research/occ-ai-risk-tiers/)), and no agent-specific logging rule from US bank supervisors was found for this page. So the design of those controls is still up to the firm, and a firm that can't show how an agent-assisted decision was made will still have to explain it.

In the EU, Regulation (EU) 2026/1744, in force from July 27, 2026, moved the AI Act's Annex III high-risk obligations to December 2, 2027 and Annex I to August 2, 2028. It softened the Article 4 AI literacy obligation to a duty to support literacy. On October 14, 2026 the Commission published the reference to EN 18286, the first harmonized standard under the Act, covering the quality management system in Article 17. Conformity with it gives a presumption of conformity for the requirements it covers. It's designed to sit on top of standards such as ISO/IEC 42001, and [Orrick](https://www.orrick.com/en/Insights/2026/10/First-Harmonised-Technical-Standard-Published-Under-the-EU-AI-Act) notes that following ISO/IEC 42001 alone doesn't earn that presumption, so don't let a vendor's ISO certificate stand in for it. The explainer [The EU AI Act for commercial teams](https://lowob.com/research/the-eu-ai-act-for-commercial-teams/) covers which uses are high-risk.

The nearest date is in Colorado, where SB 26-189 takes effect on January 1, 2027. If software materially influences a decision about someone's job, loan, housing, insurance, health care or education, the law asks for notice to that person, an explanation of an adverse outcome within 30 days and a route to correction and human review, with records kept for at least three years ([Colorado's rewritten AI law](https://lowob.com/research/colorado-ai-act-2027/)). Thirty days isn't long to work out how a decision was made if nobody kept the inputs, so if you hire or lend there, start the trace with those decisions.

## What has to exist now

**A trace specification.** For every AI-assisted decision class, it covers inputs, evidence with its standing, model and prompt versions, output, every human action with timing, final action and outcome. Write it with compliance, before the next production deployment. The explainer [What is an AI audit trail?](https://lowob.com/research/what-is-an-ai-audit-trail/) covers the fields.

**An evidenced review gate.** You want review that leaves proof, such as sources opened, time on item, class of edit and blind second looks on a sample. [An Approval Without Checking Is Only a Signature](https://lowob.com/research/a-reviewer-who-does-not-verify-is-not-a-control/) explains why approval alone proves little.

**Agent identity and permissions.** Every agent gets registered, with an owner, a scope and permissions that follow the user it acts for. This is where the large software vendors are competing hardest, and for most organizations it makes sense to buy it. Microsoft's Entra Agent ID, for example, documents agent identities created from blueprints, named owners and sponsors, inheritable permissions, conditional access policies for agents and lifecycle governance, with Agent 365 as a control plane built on it. The explainer [What is agent identity?](https://lowob.com/research/what-is-agent-identity/) compares the approaches.

**Retention and deletion, agreed with counsel.** Settle what gets kept, for how long, who can see it, and how a deletion leaves a marker saying what was removed and when.

## Who owns the record

This is the stage where a platform team typically forms around AI, which is useful and also dangerous. If that team owns the judgment record, it will manage it as infrastructure and focus on uptime, schemas and cost, and you'll end up with a record that's technically sound but no use commercially.

The better arrangement is that each decision record is owned by the function whose decisions it records, so Credit owns credit decisions and Sales owns deal decisions. The platform team owns the standards, the trace, the tooling and the export, and it serves those functions, while risk and compliance oversee. Banking's model risk practice, covered in [What is model risk management?](https://lowob.com/research/what-is-model-risk-management/), separates ownership from oversight in a similar way.

## Buy the context layer, own the judgment record

At this size, connectors, enterprise search, assistants and agent registries are mature products, so only build them where it gets you real differentiation. The thing you shouldn't rent is the record of how you decide, meaning the decision classes, the falsifiers, the outcomes and the precedents. Own that in a format you can export, whatever tools sit on top. [Buy context, own judgment](https://lowob.com/research/buy-context-own-judgment-what-to-build-at-each-size/) sets out the rule across every size.

**In practice:** write the trace specification with compliance for each AI-assisted decision class, and register every agent with an owner, scope and inherited permissions. Assign each decision record to its business function, and give the platform team standards and tooling. Then run a reconstruction drill, where you rebuild a three-month-old decision end to end and time it.

**What would prove this wrong:** thousand-person organizations passing audits, examinations and customer security reviews of AI-assisted decisions without traces or evidenced review. The next rung, [*Ten thousand people: density, and the case for federation*](https://lowob.com/research/ten-thousand-people-density-and-the-case-for-federation/), is where those traces become numerous enough to learn from.

## What lowob would do

- **Expect outsiders to ask.** Auditors, regulators and large customers want the chain of a decision, and a description of the model won't satisfy them.
- **Do not wait for an agent rule.** SR 26-2 leaves agentic AI to firms' own governance, and the OCC's November framework guides examiners without setting requirements, so the firm still has to design it.
- **Write the trace before deploying.** Inputs, evidence, versions, human actions, final action and outcome.
- **Buy agent identity.** Register every agent with an owner, scope and permissions that follow its user.
- **Keep the record with the business.** Functions own their decisions, and the platform owns standards and export.

## Common questions

### What AI governance does a company need at 1,000 employees?

A trace specification for each AI-assisted decision class, an evidenced review gate, registered agents with owners, scopes and inherited permissions, and retention and deletion rules agreed with counsel.

### Does SR 26-2 cover generative or agentic AI?

No. SR 26-2, issued in April 2026, states in a footnote that generative and agentic AI models are outside its scope, and that a bank's own risk management and governance should guide the controls for them. The OCC's Bulletin 2026-54, from November 2026, does cover them, but it's a resource for examiners at national banks and sets no supervisory expectations.

### Who should own AI decision records in a large company?

The function whose decisions the record holds, so credit owns credit decisions. The platform team owns standards, trace, tooling and export, and risk and compliance oversee.

### How can a company test whether its AI decisions are auditable?

Run a reconstruction drill: pick a three-month-old AI-assisted decision, rebuild it end to end from the record, and time how long it takes.

## Sources and notes

- [Board of Governors of the Federal Reserve System, SR 26-2: Revised Guidance on Model Risk Management](https://www.federalreserve.gov/supervisionreg/srletters/sr2602.htm), April 17, 2026. Cover letter; issued with the OCC and FDIC.
- [Board of Governors of the Federal Reserve System, SR 26-2 guidance text](https://www.federalreserve.gov/supervisionreg/srletters/SR2602.pdf), April 2026. Footnote 3 excludes generative and agentic AI; US banking only.
- [OCC, Bulletin 2026-54: Super Intelligence: Supervisory Framework](https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-54.html), November 4, 2026. A resource for examiners that sets no supervisory expectations for banks.
- [White & Case, EU AI Omnibus enters into force, amending the AI Act](https://www.whitecase.com/insight-alert/eu-ai-omnibus-enters-force-amending-ai-act), July 2026. Law-firm summary of Regulation (EU) 2026/1744.
- [Orrick, First Harmonised Technical Standard Published Under the EU AI Act](https://www.orrick.com/en/Insights/2026/10/First-Harmonised-Technical-Standard-Published-Under-the-EU-AI-Act), October 2026. Law-firm summary of EN 18286 and Implementing Decision (EU) 2026/2274.
- [DLA Piper, EU Omnibus I Directive amending CSRD and CSDDD will enter into force on March 18, 2026](https://www.dlapiper.com/insights/blogs/environment-health-safety-and-product-compliance/2026/eu-omnibus-i-directive-amending-csrd-and-csddd-will-enter-into-force-on-18-march-2026), March 2026. Law-firm summary of Directive (EU) 2026/470.
- [Microsoft Learn, Microsoft Entra Agent ID documentation](https://learn.microsoft.com/entra/agent-id), updated October 2026. Vendor documentation; one vendor's approach, feature status varies.
- The table of who asks is **lowob**'s framework.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). One Thousand People: Governance Arrives. **lowob**. Published October 15, 2026, updated December 23, 2026. [https://lowob.com/research/one-thousand-people-governance-arrives/](https://lowob.com/research/one-thousand-people-governance-arrives/)

BibTeX

```
@online{lowob2026onethousandpeoplegoverna,
  author  = {{lowob RESEARCH}},
  title   = {One Thousand People: Governance Arrives},
  organization = {lowob},
  date    = {2026-10-15},
  urldate = {2026-10-15},
  url     = {https://lowob.com/research/one-thousand-people-governance-arrives/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added the OCC's November 2026 examiner framework and Colorado's automated decision law, which takes effect January 1, 2027.
- December 23, 2026: Added the EUR 1.5 billion turnover test and 2029 date to the EU due-diligence threshold, and clarified what ISO/IEC 42001 does and doesn't cover.
- Oct 15, 2026: First published.

## Next move

Pick one AI-assisted decision made three months ago and rebuild it end to end from the record, including inputs, evidence, versions, who reviewed it and what happened. Time the drill, then write the trace specification from whatever was missing.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
