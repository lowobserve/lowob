# OCC risk tiers: how to tier an AI use case

Source: https://lowob.com/research/occ-ai-risk-tiers/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-09
Updated: 2026-12-23

> Summary: How to tier an AI use case under OCC Bulletin 2026-54: the four illustrative tiers, the three classification factors, what changes by tier and worked examples.

**The OCC's supervisory framework sets out four illustrative risk tiers for AI (Critical, High, Moderate and Low), classified by potential consequences, transfer of agency and degree of human oversight**, not by how advanced the technology is.

**IN SHORT:** If a use can act on its own, can't easily be undone and touches customers or money, it's Tier 1, while a fully human-controlled tool with no customer or financial data is Tier 4. The OCC gives the direction (more control as consequences rise) but no fixed checklist per tier. The framework guides examiners, and it sets no new expectations for banks.

**What this means for 2027:** Examiners can use this framework as a reference in 2027 reviews. So if you're a bank, or a vendor selling to one, and you can show a tier for each AI use with the reasoning behind it, you'll be ready if an examiner asks how you classified it.

## Key facts

| Fact | Detail | Date |
| --- | --- | --- |
| Document | OCC Bulletin 2026-54, "Super Intelligence: Supervisory Framework" | Nov 4, 2026 |
| Applies to | National banks, federal savings associations, federal branches and agencies; examiners may tailor it for community banks | Nov 4, 2026 |
| Status | A resource for examiners; it "does not establish supervisory expectations for banks" | Nov 4, 2026 |
| Classification basis | Potential consequences, transfer of agency and degree of human oversight, not technical sophistication | Nov 4, 2026 |
| Tiers | Four illustrative tiers: Critical, High, Moderate, Low | Nov 4, 2026 |
| Terminology | "SI" replaces "AI" under Executive Order 14434 | Nov 4, 2026 |
| Sources checked | OCC bulletin and framework document | Dec 23, 2026 |

## What three factors decide the tier?

In the OCC's words, risk classification may rest on three things rather than on how sophisticated the technology is:

- **Potential consequences.** What happens if the system fails or is misused: financial loss, customer harm, compliance breach.
- **Transfer of agency.** How much the system acts on its own. The framework says "direct action carries materially higher risk than decision support."
- **Degree of human oversight.** Whether a person must approve each output, watches and can intervene, or isn't involved.

Underneath those, the framework lists relevant factors, which are decision consequence, reversibility, customer and financial impact, autonomy, data sensitivity, explainability, provenance, permission scope and interdependencies. Its tiering method scores a use on the first seven and combines them into a composite tier. The framework's own examples show why agency matters more than sophistication, saying "a simple rules-based agent authorized to initiate transactions could present greater risk," and a highly autonomous payment agent may present more risk than one used only for internal drafting.

## What are the four illustrative tiers?

![Matrix of the OCC illustrative tiers. Tier 1 Critical: direct action, autonomous or partly autonomous, low or no reversibility. Tier 2 High: direct action or high-weight decision support, human on the loop. Tier 3 Moderate: decision support with mandatory human in the loop, reversible. Tier 4 Low: no direct action, fully human-controlled, no customer or financial data exposure. Source: OCC Bulletin 2026-54.](https://lowob.com/research/occ-ai-risk-tiers/chart-occ-tiers.svg)

| Tier | OCC profile | OCC example uses |
| --- | --- | --- |
| 1 Critical | Direct action, low or no reversibility, high financial or customer impact, autonomous or partly autonomous | Autonomous payment agent, real-time credit decisioning, fraud-hold release, market access |
| 2 High | Direct action or high-weight decision support, human on the loop, moderate-to-high impact | SI-assisted underwriting, agent-initiated customer communications, AML alert disposition, code assistance for internal code or data access changes |
| 3 Moderate | Decision support with mandatory human in the loop, limited data sensitivity, reversible | Internal document summarization for credit memos, agent-assisted research |
| 4 Low | No customer or financial data exposure, no direct action, fully human-controlled | Internal productivity tools, code assistance, general employee Q&A |

One line in the framework is worth knowing, since it ends a lot of arguments. A fully autonomous, customer-facing payment agent sits at Tier 1 "regardless of how well it performs in testing," so good test results don't lower a tier.

## What changes by tier?

No fixed control list comes attached to each tier. What the framework sets is a direction, where control intensity rises with the consequences of failure or misuse, light-touch for low-risk, low-autonomy use and "materially heavier for anything approaching customer-impacting, irreversible, or highly autonomous action." Lower-materiality uses may warrant limited testing, more consequential or highly autonomous ones may warrant more frequent audit coverage, and documentation may be scaled to complexity and consequence.

Examiners may look at the same areas at every tier, namely human reviewers with the authority to reject or halt, records good enough to reconstruct a decision, repeated and adversarial testing, vendor limits and incident notice, and kill switches with a tested fallback. The tier sets how deep each of those goes. The reading below is **lowob**'s and not the OCC's:

| Area | Tier 1 and 2 | Tier 3 | Tier 4 |
| --- | --- | --- | --- |
| Human oversight | Named reviewers with authority to pause or halt; logged overrides | A person approves each output | Normal staff use |
| Records | Inputs, outputs, tool calls and approvals kept to reconstruct each action | Output and approver kept | Usage logs |
| Testing | Repeated runs, red teaming, re-validation after every change | Sampled expert review | Pre-launch check |
| Kill switch | Tested, with a manual fallback process | Ability to switch off | Not usually needed |

## How would common commercial uses tier?

These examples are illustrations written for this page, and the OCC didn't classify them. Your own facts as a bank (data, permissions, who reviews) can move any of them up or down.

- **Refunds with no approver (likely Tier 1).** An agent that issues refunds or account credits to customers with no one approving each one.
- **Customer follow-ups checked after sending (likely Tier 2).** An agent that sends follow-up emails to customers, with staff reviewing a sample after they go out.
- **Pricing proposals a banker signs off (likely Tier 3).** A draft pricing proposal that a banker must edit and approve before a client sees it.
- **Internal news summaries (likely Tier 4).** Summarizing public market news for an internal team meeting.

## What lowob would do

Start by listing every AI use, scoring it on those seven factors and recording the tier with one sentence of reasoning, beginning with anything that can act without a person. The OCC doesn't expect banks to assess themselves with this framework, but it's a good way to be ready for an examiner who will be using it. The [AI model risk crosswalk](https://lowob.com/research/ai-model-risk-crosswalk/) maps the tiering control to SR 26-2, NIST AI RMF and the EU AI Act, and [the OCC's two oversight modes](https://lowob.com/research/occ-human-in-the-loop-human-on-the-loop/) covers what separates Tiers 2 and 3, with the general comparison in [human in the loop vs on the loop](https://lowob.com/research/human-in-the-loop-vs-human-on-the-loop/). [AI kill switches](https://lowob.com/research/what-is-an-ai-kill-switch/) covers Tier 1 resilience, the [NEWSDESK report on the bulletin](https://lowob.com/news/occ-bulletin-2026-54/) covers the release, and the [AI BOM generator](https://lowob.com/research/ai-bom-generator/) helps you build the inventory.

Want this worked for your own numbers? [Book **lowob** READ →](https://lowob.com/contact/?offer=read&topic=model-risk-readiness&source=occ-ai-risk-tiers)

## Common questions

### What are the OCC's AI risk tiers?

Four illustrative tiers in OCC Bulletin 2026-54: Tier 1 Critical, Tier 2 High, Tier 3 Moderate and Tier 4 Low, defined by direct action, reversibility, impact, autonomy and the kind of human oversight.

### What factors decide the tier?

Potential consequences, transfer of agency and the degree of human oversight, rather than the technical sophistication of the system.

### Are the OCC tiers mandatory?

No. The framework is a resource for examiners and says it does not establish supervisory expectations for banks, and it describes the tiers as illustrative.

### Does good test performance lower a use case's tier?

No. According to the framework, a fully autonomous, customer-facing payment agent sits at Tier 1 regardless of how well it performs in testing.

## Sources

- [OCC: Bulletin 2026-54 (Nov 4, 2026)](https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-54.html)
- [OCC: Super Intelligence: Supervisory Framework (Nov 4, 2026)](https://www.occ.gov/news-issuances/news-releases/2026/nr-occ-2026-97a.pdf)
- [**lowob** NEWSDESK: OCC Bulletin 2026-54](https://lowob.com/news/occ-bulletin-2026-54/)
- [**lowob** RESEARCH: AI Model Risk Crosswalk, Q1 2027](https://lowob.com/research/ai-model-risk-crosswalk/)

Using a chart or the data? Credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected the advice on scoring, which uses the framework's seven tiering factors.
- December 23, 2026: Rechecked the page against the OCC's bulletin and framework, completed one quotation and removed a claim about what examiners ask first.
- Dec 9, 2026: Published.
