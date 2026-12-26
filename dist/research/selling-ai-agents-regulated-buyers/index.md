# Selling AI Agents Into Banks and Other Regulated Buyers: OCC 2026-54, SR 26-2, the EU AI Act and Healthcare

Source: https://lowob.com/research/selling-ai-agents-regulated-buyers/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-09
Updated: 2026-12-23

> Summary: How to sell AI agents to banks, EU buyers and health systems in 2027: the OCC examiner framework, SR 26-2, EU AI Act dates, and the evidence file to bring.

**Regulated buyers now have specific documents to check AI agents against. US national banks have the OCC's November 2026 examiner framework (Bulletin 2026-54), EU buyers have the AI Act's high-risk obligations from December 2, 2027, and health systems have their own privacy, security and clinical review requirements.** The banks' model risk guidance, SR 26-2, leaves agents out. Your best move is to propose a risk tier yourself and hand over an evidence file that covers oversight, logs, testing, vendor terms and a tested kill switch.

**IN SHORT:** The OCC, which supervises US national banks, sorts AI agents into four tiers based on what could go wrong, how much the agent does alone and who oversees it, while SR 26-2, the banks' model risk guidance, leaves AI agents out. In the EU, the AI Act's high-risk duties start in December 2027 for stand-alone systems and August 2028 for AI built into regulated products. In US healthcare, a federal rule that required AI transparency details in certified health software falls away on December 28, 2026, so hospitals have to ask you for them. One evidence file can serve all three, with a short add-on for each.

**Disclosure.** Sift AI is a **lowob** client, and Chris Wells works with Sift on its sales and marketing strategy. Parts of the playbook in this series were first built and presented for Sift. Sift didn't review or pay for this piece, and no Sift customer or internal figure appears in it. To talk about any of it, [contact Chris](https://lowob.com/contact/?topic=selling-ai-agents&source=selling-ai-agents-regulated-buyers) or email [chris@lowob.com](mailto:chris@lowob.com).

**What this means for 2027:** Banks and EU buyers now have documents and dates to check you against. Health systems have fewer federal requirements to lean on, so more of the checking moves into their own questions and contracts. If you show up with the evidence file already mapped, you've got answers ready before the questions come.

## Key facts

| Document | What it does | Date |
| --- | --- | --- |
| [OCC Bulletin 2026-54](https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-54.html), "Super Intelligence: Supervisory Framework" | A resource for OCC examiners reviewing agents at national banks; classifies risk by consequence, transfer of agency and human oversight; six pillars; four illustrative tiers | November 4, 2026 |
| [SR 26-2](https://www.federalreserve.gov/supervisionreg/srletters/sr2602.htm), "Revised Guidance on Model Risk Management" | Fed, OCC and FDIC guidance replacing SR 11-7 and SR 21-8; most relevant above $30 billion in assets; generative and agentic AI are out of scope | April 17, 2026 |
| [NIST AI RMF](https://airc.nist.gov/airmf-resources/airmf/5-sec-core/) | Voluntary framework with four functions (Govern, Map, Measure, Manage), 19 categories and 72 subcategories; its successor, SI RMF 2.0, has been [in draft since December 9, 2026](https://lowob.com/research/ai-model-risk-crosswalk/) | January 26, 2023 |
| [EU AI Act, high-risk obligations](https://lowob.com/research/eu-ai-act-after-the-omnibus/) | Apply to stand-alone high-risk systems (Annex III) from December 2, 2027 and embedded ones (Annex I) from August 2, 2028, under Regulation (EU) 2026/1744, the Digital Omnibus | In force July 27, 2026 |
| [HHS AI Strategy](https://www.hhs.gov/sites/default/files/hhs-artificial-intelligence-strategy.pdf) | Five pillars, starting with governance and risk management for public trust | December 4, 2025 |
| [HTI-5 final rule](https://www.akingump.com/en/insights/ai-law-and-regulation-tracker/onc-issues-hti-5-final-rule-removing-model-card-and-risk-management-requirements-for-predictive-decision-support-interventions), from ONC, the US health IT office | Removes the "model card" and risk management requirements for AI decision support in certified health software | Published October 28, 2026; AI changes effective December 28, 2026 |

## Why are regulated buyers different?

Someone outside the buyer is going to review the decision to use your agent. It could be a bank's model risk team, an examiner, an auditor, a notified body or a hospital's compliance office, and sooner or later they'll ask how the agent was chosen, tested, supervised and controlled. Your champion has to answer them, so they'll ask you first, earlier and in more detail than other buyers do.

The upside of the extra work is that if you've already done it, your buyer doesn't have to. Forrester's 2026 State of AI survey found US AI decision-makers in healthcare, pharma and medical devices named security, privacy and compliance (30%) and risk management (21%) as top concerns, but fewer than half had governance strategy in their leadership-approved AI plans ([Forrester](https://www.forrester.com/blogs/beyond-the-label-what-the-hhs-ai-roadmap-means-for-healthcare/)). That gap is where a prepared vendor stands out.

![Timeline: SR 26-2 replaced SR 11-7 on April 17, 2026; the OCC examiner framework for agents was issued November 4, 2026; EU AI Act high-risk obligations apply to Annex III systems from December 2, 2027 and Annex I systems from August 2, 2028.](https://lowob.com/research/selling-ai-agents-regulated-buyers/chart-dates.svg)

## What do banks need to see?

Since November 2026, they need to see how you map to the OCC's framework. Bulletin 2026-54 gives examiners a way to review AI, including agents, at national banks and federal savings associations. ("Super intelligence" is the bulletin's term for AI, following Executive Order 14434.) It doesn't create new supervisory expectations for banks, and it says agents shouldn't be treated as a separate risk category. It does tell examiners what to look for, though, so expect banks to ask vendors for the same things. **lowob** explains it in [OCC Bulletin 2026-54, explained](https://lowob.com/research/occ-bulletin-2026-54-explained/).

The framework sorts agent use cases by potential consequences, transfer of agency and how much human oversight there is, and not by how technically sophisticated they are. Its four illustrative tiers run from Tier 4, Low (no customer or financial data exposure, no direct action, fully human-controlled) to Tier 1, Critical (direct action, low or no reversibility, high financial or customer impact, autonomous or partly autonomous). The higher the tier, the tighter the controls.

![Versus chart comparing the OCC's Tier 4 Low and Tier 1 Critical: no direct action versus direct action; fully human control versus autonomous or partly autonomous; reversibility not applicable versus low or none; no data exposure versus high customer or financial impact.](https://lowob.com/research/selling-ai-agents-regulated-buyers/chart-tiers.svg)

If you're the seller, the practical move is to propose the tier yourself. An agent that drafts replies for a person to approve, with limited data sensitivity and reversible outcomes, fits the description of Tier 3 (decision support with mandatory human-in-the-loop). Say so and show the controls that keep it there, and you make the bank's job easier and set the starting point of the review. See [OCC AI risk tiers](https://lowob.com/research/occ-ai-risk-tiers/).

## What will examiners look for in a vendor's agent?

The bulletin lists what examiners may look for, and here's each item turned into the evidence you should be ready to hand over:

| Area | What examiners may look for | Vendor evidence |
| --- | --- | --- |
| Human oversight | Reviewers with the expertise, information and authority to reject, modify, pause or halt; substantive review, not nominal; workload that allows credible monitoring; logged overrides | Approval design, reviewer roles, approval and override logs, volume per reviewer |
| Documentation | Records of inputs, outputs, retrieved sources, tool calls, approvals, overrides and actions sufficient to reconstruct material decisions; version and change control | Log schema, retention settings, change log for models, prompts, tools and permissions |
| Testing | Repeated runs for non-deterministic systems; adversarial testing and red teaming; hallucination measurement; validation of any model used as a judge; production sampling | Test plan, red-team summary, sampling method, re-validation after changes |
| Vendors | Defined scope, identity, tool use, data use and escalation limits; an incident vocabulary and notice timelines; liability terms; notice of model changes | Contract schedule covering each item; model change notice clause |
| Resilience | Kill switches with circuit breakers, rate limits and least-privilege permissions; tested containment; fallback process; rollback and remediation | Kill-switch design and test record; fallback plan; remediation runbook |

The bulletin is explicit that accountability stays with the bank, so the bank is likely to want these documents from you. If you provide them as a standard pack, you become easier to approve than a vendor that answers question by question.

## Where does SR 26-2 fit?

SR 26-2, issued in April 2026 by the Fed, OCC and FDIC, replaced SR 11-7 as the core model risk guidance, and it's most relevant to banking organizations with more than $30 billion in assets. It sets no enforceable standards and it puts generative and agentic AI out of scope. So a bank's model risk team will still use its familiar model risk process for the traditional models around your agent (scoring, forecasting), while the OCC framework covers the agent itself. **lowob** compares the two in [SR 26-2 vs SR 11-7](https://lowob.com/research/sr-26-2-vs-sr-11-7/).

The [**lowob** AI model risk crosswalk](https://lowob.com/research/ai-model-risk-crosswalk/) maps 12 controls across SR 26-2, the OCC framework, NIST and the EU AI Act. Eight of them appear in all four, and SR 26-2 doesn't address the other four, which are named accountability, human oversight, data governance and the kill switch. It does mention data limits, but only as something that affects validation. Start your evidence file with the eight shared controls, then add those four, because the OCC and EU documents both cover them.

## What do EU buyers need?

They need a clear answer on whether your agent is high-risk and, if it is, what you give the deployer. Under Regulation (EU) 2026/1744, the Digital Omnibus, in force since July 27, 2026, high-risk obligations apply to stand-alone systems listed in Annex III (areas such as employment, education and creditworthiness) from December 2, 2027, and to systems embedded in regulated products (Annex I) from August 2, 2028. **lowob** covers the changes in [the EU AI Act after the Omnibus](https://lowob.com/research/eu-ai-act-after-the-omnibus/).

One EU duty already applies, whatever your risk class. Since August 2, 2026, Article 50 has required providers of AI that interacts directly with people to tell them they're dealing with an AI, unless that's obvious, and a website sales assistant or a voice agent qualifies. Providers of systems that generate content also have to mark the output in a machine-readable form, and the grace period for older systems ended on December 2, 2026. So show the buyer the exact notice and where it appears. If a person approves every reply before it goes out, it's less clear whether the customer is dealing with the AI directly, so write down how you read it and have counsel confirm. **lowob** goes through these duties in [the EU AI Act for commercial teams](https://lowob.com/research/the-eu-ai-act-for-commercial-teams/).

Most customer service, community and marketing agents won't be high-risk under Annex III, but EU buyers will still ask. If yours is used in employment, credit or education, they'll need more:

- Your own classification and the reasoning behind it.
- For high-risk uses, the provider documentation the Act expects: risk management (Art. 9), data governance (Art. 10), technical documentation (Art. 11), record-keeping (Art. 12), transparency to deployers (Art. 13), human oversight (Art. 14) and accuracy, robustness and cybersecurity (Art. 15).
- What the deployer needs to meet its own obligations under Article 26, including assigning human oversight to people with the necessary competence, training and authority.

Commercially, this helps you. If you've already mapped your agent to these articles, a compliance question turns into a reason to choose you. See [the EU AI Act for commercial teams](https://lowob.com/research/the-eu-ai-act-for-commercial-teams/).

## What about healthcare buyers?

Expect the hospital to ask you for what the federal rule used to require. ONC's HTI-5 rule, published October 28, 2026, removes two duties for AI decision support in certified health software from December 28, 2026, which are listing source attributes (the "model card" details about how a tool was built and tested) and documenting risk management ([Akin](https://www.akingump.com/en/insights/ai-law-and-regulation-tracker/onc-issues-hti-5-final-rule-removing-model-card-and-risk-management-requirements-for-predictive-decision-support-interventions)). It applies to developers in ONC's certification program, so many agent vendors were never directly covered. The change for you is in who asks.

ONC encouraged people who use certified health software to ask developers for this information themselves, and reminded them that existing rules still require them to look for bias in these tools ([Akin](https://www.akingump.com/en/insights/ai-law-and-regulation-tracker/onc-issues-hti-5-final-rule-removing-model-card-and-risk-management-requirements-for-predictive-decision-support-interventions)). The law firm Wilson Sonsini tells vendors to be ready to disclose training data, intended use, limits and performance, and notes that HIPAA and state laws still apply ([Wilson Sonsini](https://www.wsgr.com/en/insights/certification-rollback-what-hti-5-means-for-health-it-and-ai-developers.html)). In a February 2026 letter to HHS, before the HTI-5 rule was final, the American Hospital Association said it wants outside vendors held to the same privacy and security standards as hospitals, and a clinician to review any recommendation to deny care ([AHA](https://www.aha.org/2026-02-23-aha-response-hhs-rfi-ai-health-care)).

| What the health system will ask | What to hand over |
| --- | --- |
| Will you see patient information? | A data map, and a business associate agreement if the answer is yes |
| How was the agent built and tested? | A one-page model card: intended use, training data, known limits, test results |
| Could it treat patient groups differently? | Your bias test method and results |
| Who reviews anything clinical? | The approval step, the reviewer's role and the log |
| What happens after launch? | Monitoring plan, change notices and an incident contact |

How heavy the review gets depends on that first row. HHS says a software vendor is a business associate if it needs access to protected health information to do its job (hosting it, for example), and a vendor with no access isn't one ([HHS](https://www.hhs.gov/hipaa/for-professionals/faq/is-software-vendor-business-associate/index.html)). An agent that answers parking and visiting-hours questions may stay outside. One that books appointments or discusses bills will usually be inside, so have the agreement ready. If your agent influences diagnosis or treatment, get a regulatory lawyer to check FDA rules before you sell it.

## What goes in a regulated-buyer evidence file?

It starts with everything in your [standard security pack](https://lowob.com/research/selling-ai-agents-trust-and-security/) (certifications, data handling, list of subcontractors), and then you add:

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
| Model card, bias test results and patient data map | Health system review; HIPAA business associate rules |

You don't need to be a bank, a law firm or a medical device company to do any of this. You need to write down how your agent already works, using the words your buyer's reviewers use.

## Placing three kinds of agent in the OCC tiers

The OCC framework gives its own example use cases for each tier (**lowob** covers them in [OCC AI risk tiers](https://lowob.com/research/occ-ai-risk-tiers/)). The three below are in-house illustrations of how you might propose a tier for common commercial agents, and a bank will make its own call.

| Agent | Likely starting tier | What keeps it there |
| --- | --- | --- |
| Drafts replies to customer questions in public channels; a person approves each one; no account data | Tier 3 or 4 | Mandatory approval, no access to customer financial data, no direct action |
| Answers authenticated customers about their own accounts; a person samples replies after sending | Tier 2 | Human-on-the-loop sampling, read-only account access, escalation rules, fast pause |
| Issues refunds or changes account settings on its own | Tier 1 | Direct action with financial impact; needs the strongest controls, or a redesign so a person approves the action |

In practice, your design choices move an agent between tiers. If you put a person on approval, remove write access to financial systems or limit the data the agent sees, you can argue for a lower tier and a lighter review, though the bank still decides.

## Questions banks ask agent vendors

Expect some version of these in every bank review. They're grouped by the framework's areas:

- **Purpose:** What exactly is the agent permitted to do, and what is it prohibited from doing?
- **Risk:** What's the worst outcome if it fails or is misused, and can it be reversed?
- **Control:** Who reviews its outputs, with what authority, and how many per hour?
- **Oversight:** How is performance monitored, and who sees the reports?
- **Resilience:** How fast can it be stopped, what happens to the work when it is, and how do customers get remediated?
- **Assurance:** How was it tested, by whom, and how will we know when you change the model or the prompts?

Put your answers in one standard document and send it before the first review meeting.

## What about fintech and crypto companies?

A lot of them aren't banks, so the OCC framework doesn't apply to them directly. They often partner with banks, though, or hold licenses with their own examiners, or sell to institutions that'll ask the same questions. Expect some of the bank vocabulary to show up in their own reviews (tiers, human oversight, kill switches, vendor notice), and the same evidence file works for them.

## Contract terms regulated buyers will want

| Term | What it covers |
| --- | --- |
| Scope and permitted use | What the agent may and may not do, mirroring the approval design |
| Model and feature change notice | Advance notice of new model versions, providers or autonomous features |
| Incident vocabulary and timelines | Definitions of hallucination, misfire, drift and manipulation, and when the buyer is told |
| Audit and records | Access to logs and records sufficient to reconstruct decisions, with retention periods |
| Liability | Indemnification and caps that match the tier |
| Exit | Data return and deletion, and support while the buyer moves to a fallback process |

The OCC bulletin lists most of these as things examiners may look for in vendor arrangements. If you offer them as standard terms, a regulated buyer can see you've prepared for its review.

## What to do this quarter

| If you sell to | Do this first | Read |
| --- | --- | --- |
| US banks | Propose a tier and build the examiner evidence table | [OCC 2026-54 explained](https://lowob.com/research/occ-bulletin-2026-54-explained/) |
| Any regulated buyer | Build the evidence file around the crosswalk's 12 controls, starting with the eight shared ones | [Model risk crosswalk](https://lowob.com/research/ai-model-risk-crosswalk/) |
| EU buyers | Write your high-risk classification, your AI notice and your Article 26 support note | [EU AI Act after the Omnibus](https://lowob.com/research/eu-ai-act-after-the-omnibus/) |
| Health systems | Decide whether you're a business associate, write the model card, keep anything clinical on human review | [HHS on software vendors and HIPAA](https://www.hhs.gov/hipaa/for-professionals/faq/is-software-vendor-business-associate/index.html) |

Selling an agent in 2027? [Book **lowob** READ →](https://lowob.com/contact/?offer=read&topic=selling-ai-agents&source=selling-ai-agents-regulated-buyers) or email [chris@lowob.com](mailto:chris@lowob.com). Every engagement starts with a free one-hour consultation.

## Common questions

### How do banks evaluate AI agent vendors in 2027?

Expect US national banks to work from OCC Bulletin 2026-54, which lists what examiners may look for in human oversight, documentation, testing, vendor terms and resilience, with risk tiers based on consequence, transfer of agency and human oversight. Accountability stays with the bank, so be ready for it to ask you for the evidence.

### Does SR 26-2 cover AI agents?

No. SR 26-2, issued April 17, 2026, replaced SR 11-7 but puts generative and agentic AI out of scope. For national banks, agents are covered by the OCC's November 2026 framework for examiners.

### When do EU AI Act high-risk rules apply?

From December 2, 2027 for stand-alone Annex III systems and August 2, 2028 for systems embedded in regulated products. Those dates were set by Regulation (EU) 2026/1744, the Digital Omnibus, in force since July 27, 2026.

### What evidence should an AI agent vendor give a regulated buyer?

A proposed risk tier, the human oversight design, log schema and retention, the test plan and red-team summary, change control, kill switch and fallback, incident terms and the list of third parties and model providers.

### Is Sift AI connected to lowob?

Yes. Sift AI is a **lowob** client, and Chris Wells works with Sift on its sales and marketing strategy. Parts of the playbook in this series were first built for Sift. Sift didn't review or pay for this piece. Contact Chris at chris@lowob.com to discuss it.

## Sources

- [OCC Bulletin 2026-54](https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-54.html)
- [OCC: Super Intelligence: Supervisory Framework](https://www.occ.gov/news-issuances/news-releases/2026/nr-occ-2026-97a.pdf)
- [Federal Reserve: SR 26-2](https://www.federalreserve.gov/supervisionreg/srletters/sr2602.htm)
- [NIST AI RMF Core](https://airc.nist.gov/airmf-resources/airmf/5-sec-core/)
- [EU AI Act, Chapter III](https://artificialintelligenceact.eu/chapter/3/)
- [EU AI Act, Article 26](https://artificialintelligenceact.eu/article/26/)
- [Gibson Dunn: EU AI Act Omnibus agreement](https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/)
- [HHS: Artificial Intelligence Strategy](https://www.hhs.gov/sites/default/files/hhs-artificial-intelligence-strategy.pdf)
- [AHA: response to HHS RFI on AI in health care](https://www.aha.org/2026-02-23-aha-response-hhs-rfi-ai-health-care)
- [Forrester: what the HHS AI roadmap means for healthcare](https://www.forrester.com/blogs/beyond-the-label-what-the-hhs-ai-roadmap-means-for-healthcare/)
- [Akin: ONC issues HTI-5 final rule](https://www.akingump.com/en/insights/ai-law-and-regulation-tracker/onc-issues-hti-5-final-rule-removing-model-card-and-risk-management-requirements-for-predictive-decision-support-interventions)
- [Wilson Sonsini: what HTI-5 means for health IT and AI developers](https://www.wsgr.com/en/insights/certification-rollback-what-hti-5-means-for-health-it-and-ai-developers.html)
- [HHS: is a software vendor a business associate?](https://www.hhs.gov/hipaa/for-professionals/faq/is-software-vendor-business-associate/index.html)
- [**lowob** RESEARCH: AI model risk crosswalk](https://lowob.com/research/ai-model-risk-crosswalk/)
- [**lowob**: OCC Bulletin 2026-54 explained](https://lowob.com/research/occ-bulletin-2026-54-explained/)
- [**lowob**: the EU AI Act after the Omnibus](https://lowob.com/research/eu-ai-act-after-the-omnibus/)

Using a chart or the data? Credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added the EU AI Act's Article 50 transparency duty, which has applied since August 2, 2026.
- December 23, 2026: Corrected the opening, which had said banks review AI agents against SR 26-2, and dated the American Hospital Association's position.
- Dec 9, 2026: Published.
