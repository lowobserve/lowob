# Selling AI Agents Into Banks and Other Regulated Buyers: OCC 2026-54, SR 26-2, the EU AI Act and Healthcare

Source: https://lowob.com/research/selling-ai-agents-regulated-buyers/
Publisher: lowob (https://lowob.com)
Published: 2026-12-09 · Updated: 2026-12-09

> Summary: How to sell AI agents to banks, EU buyers and health systems in 2027: the OCC examiner framework, SR 26-2, EU AI Act dates, and the evidence file to bring.

**Regulated buyers now review AI agents against specific documents: US banks against the OCC's November 2026 examiner framework (Bulletin 2026-54) and SR 26-2, EU buyers against AI Act high-risk obligations from 2 December 2027, and health systems against federal AI transparency rules.** Vendors win by proposing a risk tier themselves and handing over an evidence file covering oversight, logs, testing, vendor terms and a tested kill switch.

**IN SHORT:** The OCC framework classifies agents by consequence, transfer of agency and human oversight, across four tiers, and lists what examiners look for. SR 26-2 leaves generative and agentic AI out of scope. The EU AI Act's high-risk duties start in December 2027 (Annex III) and August 2028 (Annex I). An evidence file built around shared controls answers banks, EU buyers and health systems at once.

**Disclosure.** Sift AI is a **lowob** client, and Chris Wells works with Sift on its sales and marketing strategy. Parts of the playbook in this series were first built and presented for Sift. Sift didn't review or pay for this piece, and no Sift customer or internal figure appears in it. To talk about any of it, [contact Chris](https://lowob.com/contact/?topic=selling-ai-agents&source=selling-ai-agents-regulated-buyers) or email [chris@lowob.com](mailto:chris@lowob.com).

**What this means for 2027:** Regulated buyers have moved from "we're not sure what the rules are" to a checklist. Banks have an examiner framework for agents and new model risk guidance; EU buyers have fixed dates for high-risk obligations; health systems are working under federal transparency rules for AI in certified health IT. Sellers who arrive with the evidence file mapped to those documents skip months of back and forth.

## Key facts

| Document | What it does | Date |
| --- | --- | --- |
| [OCC Bulletin 2026-54](https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-54.html), "Super Intelligence: Supervisory Framework" | A resource for OCC examiners reviewing agents at national banks; classifies risk by consequence, transfer of agency and human oversight; six pillars; four illustrative tiers | 4 November 2026 |
| [SR 26-2](https://www.federalreserve.gov/supervisionreg/srletters/sr2602.htm), "Revised Guidance on Model Risk Management" | Fed, OCC and FDIC guidance replacing SR 11-7 and SR 21-8; most relevant above $30 billion in assets; generative and agentic AI are out of scope | 17 April 2026 |
| [NIST AI RMF](https://airc.nist.gov/airmf-resources/airmf/5-sec-core/) | Voluntary framework with four functions (Govern, Map, Measure, Manage), 19 categories and 72 subcategories | 26 January 2023 |
| EU AI Act, high-risk obligations | Apply to stand-alone high-risk systems (Annex III) from 2 December 2027 and embedded ones (Annex I) from 2 August 2028, under the Digital Omnibus agreement | Agreed 7 May 2026 |
| [HHS AI Strategy](https://www.hhs.gov/sites/default/files/hhs-artificial-intelligence-strategy.pdf) | Five pillars, starting with governance and risk management for public trust | 4 December 2025 |

## Why are regulated buyers different?

Because someone outside the buyer will review the decision to use your agent. A bank's model risk team, an examiner, an auditor, a notified body or a hospital's compliance office will eventually ask how the agent was chosen, tested, supervised and controlled. Your champion needs to answer them, so they'll ask you first, in more detail and earlier than other buyers.

That's not only a cost. Regulated buyers are often more willing to buy once the evidence is in place, because a vendor that has done the work saves them doing it themselves. Forrester's 2026 State of AI survey found US AI decision-makers in healthcare, pharma and medical devices named security, privacy and compliance (30%) and risk management (21%) as top concerns, but fewer than half had governance strategy in their leadership-approved AI plans. The gap between concern and preparation is where a well-prepared vendor wins.

## What do banks need to see?

Since November 2026, a map to the OCC's framework. Bulletin 2026-54 gives examiners a way to review agents ("super intelligence" in the bulletin's terms, following Executive Order 14434) at national banks and federal savings associations. It doesn't create new supervisory expectations for banks, and it says agents shouldn't be treated as a separate risk category. But it tells examiners what to look for, and banks will ask vendors for exactly that. (lowob explains the bulletin in [OCC Bulletin 2026-54, explained](https://lowob.com/research/occ-bulletin-2026-54-explained/).)

The framework classifies agent use cases by potential consequences, transfer of agency and degree of human oversight, not by technical sophistication. Its four illustrative tiers run from Tier 4, Low (no customer or financial data exposure, no direct action, fully human-controlled) to Tier 1, Critical (direct action, low or no reversibility, high financial or customer impact, autonomous or partly autonomous). Control intensity rises with the tier.

For a seller, the practical move is to propose the tier yourself. An agent that drafts replies for a person to approve, with limited data sensitivity and reversible outcomes, fits the description of Tier 3 (decision support with mandatory human-in-the-loop). Saying so, and showing the controls that keep it there, makes the bank's job easier and sets the starting point of the review. See [OCC AI risk tiers](https://lowob.com/research/occ-ai-risk-tiers/).

## What will examiners look for in a vendor's agent?

The bulletin lists what examiners may look for. Translated into the evidence a vendor should be ready to hand over:

| Area | What examiners may look for | Vendor evidence |
| --- | --- | --- |
| Human oversight | Reviewers with the expertise, information and authority to reject, modify, pause or halt; substantive review, not nominal; workload that allows credible monitoring; logged overrides | Approval design, reviewer roles, approval and override logs, volume per reviewer |
| Documentation | Records of inputs, outputs, retrieved sources, tool calls, approvals, overrides and actions sufficient to reconstruct material decisions; version and change control | Log schema, retention settings, change log for models, prompts, tools and permissions |
| Testing | Repeated runs for non-deterministic systems; adversarial testing and red teaming; hallucination measurement; validation of any model used as a judge; production sampling | Test plan, red-team summary, sampling method, re-validation after changes |
| Vendors | Defined scope, identity, tool use, data use and escalation limits; an incident vocabulary and notice timelines; liability terms; notice of model changes | Contract schedule covering each item; model change notice clause |
| Resilience | Kill switches with circuit breakers, rate limits and least-privilege permissions; tested containment; fallback process; rollback and remediation | Kill-switch design and test record; fallback plan; remediation runbook |

The bulletin is explicit that accountability stays with the bank. That means the bank needs these documents from you to meet its own obligations. A vendor that provides them as a standard pack becomes easier to approve than one that answers question by question.

## Where does SR 26-2 fit?

SR 26-2, issued in April 2026 by the Fed, OCC and FDIC, replaced SR 11-7 as the core model risk guidance and is most relevant to banking organizations with more than $30 billion in assets. It sets no enforceable standards, and it puts generative and agentic AI out of scope. So a bank's model risk team will still use its familiar model risk process for the traditional models around your agent (scoring, forecasting), while the OCC framework covers the agent itself. lowob compares the two in [SR 26-2 vs SR 11-7](https://lowob.com/research/sr-26-2-vs-sr-11-7/).

The [**lowob** AI model risk crosswalk](https://lowob.com/research/ai-model-risk-crosswalk/) maps 12 controls across SR 26-2, the OCC framework, NIST and the EU AI Act. Eight controls appear in all four; SR 26-2 leaves out accountability, human oversight, data and the kill switch. Building your evidence file around the eight shared controls covers most of what any regulated buyer will ask.

## What do EU buyers need?

A clear answer on whether your agent is high-risk, and if so, what you provide to the deployer. Under the Digital Omnibus agreement reached on 7 May 2026, high-risk obligations apply to stand-alone systems listed in Annex III (areas such as employment, education and creditworthiness) from 2 December 2027, and to systems embedded in regulated products (Annex I) from 2 August 2028. lowob covers the changes in [the EU AI Act after the Omnibus](https://lowob.com/research/eu-ai-act-after-the-omnibus/).

Most customer service, community and marketing agents won't be high-risk under Annex III. But EU buyers will still ask, and those in employment, credit or education uses will need more:

* Your own classification and the reasoning behind it.
* For high-risk uses, the provider documentation the Act expects: risk management (Art. 9), data governance (Art. 10), technical documentation (Art. 11), record-keeping (Art. 12), transparency to deployers (Art. 13), human oversight (Art. 14) and accuracy, robustness and cybersecurity (Art. 15).
* What the deployer needs to meet its own obligations under Article 26, including assigning human oversight to people with the necessary competence, training and authority.

The commercial point: a vendor that has already mapped its agent to these articles turns a compliance question into a reason to choose it. See [the EU AI Act for commercial teams](https://lowob.com/research/the-eu-ai-act-for-commercial-teams/).

## What about healthcare buyers?

Expect transparency, privacy and clinician oversight questions. HHS released its AI Strategy on 4 December 2025 with five pillars, the first being governance and risk management for public trust. The Assistant Secretary for Technology Policy (ONC) requires certified health IT to meet certain transparency requirements for AI, and hospital groups have asked for clinicians in the decision loop for AI that affects access to care and for third-party vendors to meet the same privacy and security standards as covered entities. For most agent vendors outside clinical decisions (scheduling, billing questions, patient communications), the practical requirements are the familiar ones: a business associate agreement where needed, strict data scoping, human review of anything clinical, and clear documentation of what the agent does and doesn't do.

## What goes in a regulated-buyer evidence file?

Everything in the day-one security pack ([Part 6](https://lowob.com/research/selling-ai-agents-trust-and-security/)), plus:

| Item | Maps to |
| --- | --- |
| Proposed risk tier with reasoning | OCC tiers; EU AI Act high-risk classification; NIST Map 1.1 |
| Human oversight design, reviewer roles and authority | OCC oversight pillar; EU AI Act Art. 14 and 26(2); NIST Govern 3.2, Map 3.5 |
| Log schema and retention | OCC documentation; EU AI Act Art. 12 and 19; NIST Measure 2.8 |
| Test plan, red-team summary, production sampling | OCC testing; EU AI Act Art. 15; NIST Measure 2.4 and 2.5 |
| Change control for models, prompts, tools and permissions | OCC documentation and vendor notice |
| Kill switch and fallback, with test record | OCC resilience; NIST Manage 2.4 |
| Incident vocabulary and notice timelines | OCC vendor expectations; NIST Manage 4.3 |
| Third-party and model provider list with terms | OCC third-party risk; NIST Govern 6.1, Map 4.1 |

None of this requires a vendor to be a bank, a law firm or a medical device company. It requires the vendor to write down how the agent already works, in the vocabulary the buyer's reviewers use.

## Placing three kinds of agent in the OCC tiers

The OCC framework gives its own example use cases for each tier (lowob covers them in [OCC AI risk tiers](https://lowob.com/research/occ-ai-risk-tiers/)). The three below are **lowob**'s own illustrations of how a vendor might propose a tier for common commercial agents. A bank will make its own call.

| Agent | Likely starting tier | What keeps it there |
| --- | --- | --- |
| Drafts replies to customer questions in public channels; a person approves each one; no account data | Tier 3 or 4 | Mandatory approval, no access to customer financial data, no direct action |
| Answers authenticated customers about their own accounts; a person samples replies after sending | Tier 2 | Human-on-the-loop sampling, read-only account access, escalation rules, fast pause |
| Issues refunds or changes account settings on its own | Tier 1 | Direct action with financial impact; needs the strongest controls, or a redesign so a person approves the action |

The practical lesson: design choices move an agent between tiers. Keeping a person on approval, removing write access to financial systems or limiting the data the agent sees can turn a Tier 1 review into a Tier 3 review. That's often the fastest way through a bank's process.

## Questions banks ask agent vendors

Expect versions of these in every bank review, grouped by the framework's areas:

* **Purpose:** What exactly is the agent permitted to do, and what is it prohibited from doing?
* **Risk:** What's the worst outcome if it fails or is misused, and can it be reversed?
* **Control:** Who reviews its outputs, with what authority, and how many per hour?
* **Oversight:** How is performance monitored, and who sees the reports?
* **Resilience:** How fast can it be stopped, what happens to the work when it is, and how do customers get remediated?
* **Assurance:** How was it tested, by whom, and how will we know when you change the model or the prompts?

Answering these in a standard document, before they're asked, is the single biggest time saver in bank sales.

## What about fintech and crypto companies?

Many aren't banks, so the OCC framework doesn't apply directly. But they often partner with banks, hold licenses with their own examiners, or sell to institutions that will ask the same questions. In practice, fintech and crypto buyers increasingly borrow the bank vocabulary (tiers, human oversight, kill switches, vendor notice) for their own reviews, and so do their partners. A vendor with an OCC-mapped evidence file is ready for them too.

## Contract terms regulated buyers will want

| Term | What it covers |
| --- | --- |
| Scope and permitted use | What the agent may and may not do, mirroring the approval design |
| Model and feature change notice | Advance notice of new model versions, providers or autonomous features |
| Incident vocabulary and timelines | Definitions of hallucination, misfire, drift and manipulation, and when the buyer is told |
| Audit and records | Access to logs and records sufficient to reconstruct decisions, with retention periods |
| Liability | Indemnification and caps that match the tier |
| Exit | Data return and deletion, and support while the buyer moves to a fallback process |

The OCC bulletin lists most of these as things examiners may look for in vendor arrangements. Offering them as standard terms tells a regulated buyer the vendor has done this before.

## What to do this quarter

| If you sell to | Do this first | Read |
| --- | --- | --- |
| US banks | Propose a tier and build the examiner evidence table | [OCC 2026-54 explained](https://lowob.com/research/occ-bulletin-2026-54-explained/) |
| Any regulated buyer | Build the evidence file around the eight shared controls | [Model risk crosswalk](https://lowob.com/research/ai-model-risk-crosswalk/) |
| EU buyers | Write your high-risk classification and Article 26 support note | [EU AI Act after the Omnibus](https://lowob.com/research/eu-ai-act-after-the-omnibus/) |
| Health systems | Scope data tightly, keep anything clinical on human review | HHS AI Strategy |

Selling an agent in 2027? [Book **lowob** READ →](https://lowob.com/contact/?offer=read&topic=selling-ai-agents&source=selling-ai-agents-regulated-buyers) or email [chris@lowob.com](mailto:chris@lowob.com). Every engagement starts with a free one-hour consultation.

**Disclosure.** Sift AI is a **lowob** client, and Chris Wells works with Sift on its sales and marketing strategy. Parts of the playbook in this series were first built and presented for Sift. Sift didn't review or pay for this piece, and no Sift customer or internal figure appears in it. To talk about any of it, [contact Chris](https://lowob.com/contact/?topic=selling-ai-agents&source=selling-ai-agents-regulated-buyers) or email [chris@lowob.com](mailto:chris@lowob.com).

## Common questions

### How do banks evaluate AI agent vendors in 2027?

Increasingly against OCC Bulletin 2026-54, which tells examiners to look at human oversight, documentation, testing, vendor terms and resilience, with risk tiers based on consequence, transfer of agency and human oversight. Accountability stays with the bank, so it will ask vendors for the evidence.

### Does SR 26-2 cover AI agents?

No. SR 26-2, issued 17 April 2026, replaced SR 11-7 but puts generative and agentic AI out of scope. The OCC's November 2026 framework covers agents for examiners.

### When do EU AI Act high-risk rules apply?

Under the Digital Omnibus agreement of 7 May 2026, from 2 December 2027 for stand-alone Annex III systems and 2 August 2028 for systems embedded in regulated products.

### What evidence should an AI agent vendor give a regulated buyer?

A proposed risk tier, the human oversight design, log schema and retention, the test plan and red-team summary, change control, kill switch and fallback, incident terms and the list of third parties and model providers.

### Is Sift AI connected to lowob?

Yes. Sift AI is a lowob client, and Chris Wells works with Sift on its sales and marketing strategy. Parts of the playbook in this series were first built for Sift. Sift didn't review or pay for this piece. Contact Chris at chris@lowob.com to discuss it.

## Sources

* [OCC Bulletin 2026-54](https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-54.html)
* [OCC: Super Intelligence: Supervisory Framework](https://www.occ.gov/news-issuances/news-releases/2026/nr-occ-2026-97a.pdf)
* [Federal Reserve: SR 26-2](https://www.federalreserve.gov/supervisionreg/srletters/sr2602.htm)
* [NIST AI RMF Core](https://airc.nist.gov/airmf-resources/airmf/5-sec-core/)
* [EU AI Act, Chapter III](https://artificialintelligenceact.eu/chapter/3/)
* [EU AI Act, Article 26](https://artificialintelligenceact.eu/article/26/)
* [Gibson Dunn: EU AI Act Omnibus agreement](https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/)
* [HHS: Artificial Intelligence Strategy](https://www.hhs.gov/sites/default/files/hhs-artificial-intelligence-strategy.pdf)
* [AHA: response to HHS RFI on AI in health care](https://www.aha.org/2026-02-23-aha-response-hhs-rfi-ai-health-care)
* [Forrester: what the HHS AI roadmap means for healthcare](https://www.forrester.com/blogs/beyond-the-label-what-the-hhs-ai-roadmap-means-for-healthcare/)
* [lowob RESEARCH: AI model risk crosswalk](https://lowob.com/research/ai-model-risk-crosswalk/)
* [lowob: OCC Bulletin 2026-54 explained](https://lowob.com/research/occ-bulletin-2026-54-explained/)
* [lowob: the EU AI Act after the Omnibus](https://lowob.com/research/eu-ai-act-after-the-omnibus/)

Using a chart or the data? Credit "Source: **lowob** RESEARCH" and link to this page.

Changelog

* 9 Dec 2026: Published.
