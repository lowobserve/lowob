# The Build Order for Healthcare and Life Sciences

Source: https://lowob.com/research/the-build-order-for-healthcare-and-life-sciences/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-10-29
Updated: 2026-12-23
Function: Strategy

> Summary: Why the AI build order bends in healthcare and life sciences: HIPAA, promotional review and patient data walls come before any commercial agent.

Healthcare and life sciences is one of the two sectors where The Build Order bends. Here compliance comes first, which means privacy and promotional review precede any commercial agent. HIPAA requires written authorization before protected health information is used for most marketing, and Washington's My Health My Data Act requires consent before consumer health data is even collected, unless it's needed to provide something the consumer asked for. FDA's promotion office also sent nearly 100 enforcement letters in a single week in September 2025, against five in each of 2023 and 2024. So you build the walls, the review gate and the record before the first agent, and that first agent works for the review committee rather than the field team. Patient data never reaches the commercial build.

Gateway 0 is three decisions. Nothing gets bought until all three are answered.

In most sectors this series starts on the commercial line, because decisions there are frequent, quickly graded and defended by a budget holder. In healthcare and life sciences, the first decisions you have to defend are compliance ones. A regulator, a plaintiff or a journalist may ask why a patient received a message, why a clinician was shown a claim, or why a payment to a physician wasn't reported, and the record has to exist before anything is automated.

This edition runs the sequence for firms of 20 to 500 people, meaning digital health companies, specialty pharmaceutical and medtech firms, clinic groups and health services businesses. It covers the US rules that set the walls, the review gate that comes first, and what's left of the commercial build once those are in place. It is not legal advice; every firm here needs its privacy officer and regulatory counsel at Gateway 0.

## Why the order bends

[Part 1](https://lowob.com/research/the-rfp-nobody-can-answer-yet/) listed eight industries and noted that the order holds in most of them and bends in two. Financial services moves the record ahead of the first agent because a supervisor may ask the firm to reconstruct any automated decision. Healthcare and life sciences bends further, with the walls and the review gate moving to Gateway 0, ahead of tooling and context, because a single connection made in the wrong order can be a violation in itself.

The rules behind this are specific.

**HIPAA's marketing rules.** HHS guidance states that a covered entity generally needs an individual's written authorization before using or disclosing protected health information for marketing. Communications about treatment, care coordination and the entity's own health-related services are excluded from the definition. But once a third party pays the covered entity to promote its product, that exclusion generally falls away, and the authorization must state that payment is involved. The exceptions are narrow. [The rule's definition](https://www.law.cornell.edu/cfr/text/45/164.501) leaves out refill reminders where the payment is reasonably related to the cost of sending them, and face-to-face communications don't need an authorization. A covered entity also can't sell patient lists without each person's authorization.

**Consumer health data outside HIPAA.** A lot of digital health firms aren't covered entities. The FTC's amended Health Breach Notification Rule, effective since July 29, 2024, clarifies that it reaches many health apps and connected devices, and that a breach includes an unauthorized disclosure, such as sharing health data with third parties in ways that conflict with the company's own promises. Washington's My Health My Data Act, in effect since March 31, 2024 (June 30, 2024 for small businesses), requires consent before consumer health data is collected and separate consent before it's shared, [except where that's necessary to provide a product or service the consumer requested](https://app.leg.wa.gov/RCW/default.aspx?cite=19.373.030). It also requires a separate authorization before the data is sold, and it gives consumers a private right of action.

**Tracking and the website.** On June 20, 2024, in American Hospital Association v. Becerra, a federal court in Texas partly vacated HHS guidance on online tracking technologies, holding that metadata from unauthenticated public web pages isn't individually identifiable health information. The court left in place HHS's position that tracking on authenticated pages, such as patient portals, can involve protected health information.

**Security.** The proposed overhaul of the HIPAA Security Rule, the first major update in more than a decade, would require encryption, multifactor authentication and network segmentation among other controls. Fierce Healthcare reported that the OMB website now lists July 2027 for the final rule, a year later than planned. If you're choosing AI vendors now, assume those controls will be expected.

| Industry lens | Healthcare and life sciences |
| --- | --- |
| Where the commercial line sits | Providers and digital health: patient acquisition, referral development, employer and payer contracts. Life sciences: clinician engagement, account management, promotional materials |
| The store | CRM for field teams or referral development; EHR and patient systems held separately |
| What makes it harder | Patient data is regulated wherever it sits, and promotional claims need review before use |
| Outcome lag | Months for referrals, prescriptions and contracts |
| Who defends the decision | Privacy officer, MLR (medical, legal and regulatory) committee, compliance, commercial lead |
| The sector's wall | Patient data from care, portals and patient support programs; medical information kept apart from sales |
| Regulatory pressure | HIPAA, FTC Health Breach Notification Rule, state consumer health data laws, FDA promotion rules, Open Payments |

## The bent order, stage by stage

| Stage | What it means in healthcare and life sciences | The main risk |
| --- | --- | --- |
| Gateway 0 | Owner, suite and CRM, plus the privacy officer and MLR lead named as approvers, and the patient data wall drawn | Treating compliance as a review at the end rather than a decision at the start |
| Compliance first | Every source classified as patient data or not; business associate agreements in place with any AI vendor that will touch patient data | An assistant connected to a shared drive that holds patient exports |
| Gateway 1, early | The MLR gate and the approved claims library exist before any agent touches promotional content | Agents producing content faster than review can absorb |
| Tooling | Assistant seats for commercial staff, configured without access to patient systems | Seats issued on a suite that already indexes clinical files |
| Context | CRM, approved materials, claims library and references, field call notes | Free-text call notes that contain patient details |
| Record | MLR decisions with claim, reference, approver and expiry; transfers of value; marketing communications with their legal basis | A record of approvals with no link to where the material was used |
| Reasoning | A first agent that checks drafts against approved claims before MLR review | A field-facing agent that paraphrases approved content into unapproved claims |
| Gateway 2 | Value at stake and outcomes on commercial decisions, using leading indicators chosen with care | Optimizing for call volume because prescriptions lag |
| Gateway 3 | The record extends to market access and finance; medical affairs stays separate | Commercial reasoning reaching medical information responses |

**Compliance first means classification first.** Before you connect any assistant, classify each source by asking whether it contains patient data, and under which regime. A vendor that creates, receives, maintains or transmits protected health information for a covered entity is a business associate and needs a business associate agreement, and a lot of general-purpose assistants aren't configured for that by default. The simplest design keeps patient data out of the commercial suite entirely, so the question never comes up for the commercial build. [The pilot that survives security review](https://lowob.com/research/the-pilot-that-survives-security-review/) covers the vendor questions to ask.

> In healthcare, the wall and the review gate get built before anything else, so don't treat them as controls you add to the build later.

## The walls

There are three walls that apply across the sector.

**Patient data and the commercial build.** Clinical records, portal activity and patient lists stay out of the commercial context layer unless a specific authorization covers the use. In life sciences the same goes for patient support programs, which often hold names, conditions and insurance details collected to help patients start therapy. Field teams may need to know that a clinic's patients are enrolling, but they must never see who.

**Medical information and sales.** Most life sciences firms already keep medical affairs separate from commercial teams, so that sales goals don't shape the answers to clinicians' scientific questions. An assistant that reads both a field rep's call notes and the medical information database erases that line, whatever the permissions technically allow. The two context layers should never meet.

**Unreviewed claims and the outside world.** In the promotional setting, a claim is either approved for a use or it isn't, and an agent that rewords an approved claim has created a new one.

| What the commercial context layer can hold | What it must never hold |
| --- | --- |
| CRM accounts, clinicians' public professional details, call logs without patient details | Clinical records, portal activity or patient lists without authorization |
| Approved materials, the claims library and references | Draft claims that have not passed MLR review |
| Transfers of value to clinicians, for reporting | Patient support program data about individuals |
| Aggregate enrollment or referral counts | Medical information requests and responses |

## Promotional review is the commercial line's gate

In life sciences, Gateway 1 already exists, since promotional pieces are meant to pass MLR review before use. The question is whether review can keep up once drafting is cheap.

The enforcement climate makes that question sharper. Hall Render's review of 2025 reports that FDA's Office of Prescription Drug Promotion released nearly 100 enforcement letters, untitled and warning letters together, in a single week in September 2025, against five in each of 2023 and 2024. The firm expects continued scrutiny of digital, influencer and short-form content, and of visual and tonal elements as well as claims, and it advises involving promotional review at every stage of creative development.

IQVIA, which sells MLR services, argued in July 2026 that review and approval are now the constraint, and content production no longer is. It describes agents that check content against approved claims, verify references and flag inconsistencies, and it argues that the barrier is readiness rather than technology, because reference libraries often hold duplicates and outdated documents. That's a vendor's perspective and the post gives no figures, so test it against your own review queue. [Approval rate measures fatigue too](https://lowob.com/research/approval-rate-measures-fatigue-too/) describes what happens when a review queue doubles.

That's why the first agent in this sector works for the review committee. It takes a draft, matches every claim against the approved claims library, checks that each reference is current, and flags anything new before the draft reaches MLR. It writes nothing for a clinician or patient, so review gets shorter without getting any looser.

## The record and the commercial build

Once the walls and the gate exist, you can pick the commercial build back up. The record carries three kinds of decision.

1. **MLR decisions**: the material, each claim, its reference, the approvers, the approval date and the expiry or withdrawal date.
2. **Transfers of value**: meals, fees and other payments to clinicians, which manufacturers already report. CMS's Open Payments data published in 2026 covers $14.67bn across 17.07 million records. If your record links each payment to the engagement that caused it, reporting becomes a by-product rather than a project.
3. **Marketing communications that use patient data**: for providers and digital health firms, each campaign with its legal basis (authorization, or an exception such as treatment or care coordination), and the opt-in status of the audience.

Commercial decisions then follow the pattern in [Part 9](https://lowob.com/research/the-commercial-decisions-worth-recording/), which means deciding which accounts to prioritize, which referral relationships to develop and which contracts to pursue. Outcomes lag by months. [Part 2](https://lowob.com/research/company-brain/16-relationship-intelligence/) warned that long cycles fail the "quickly graded" test, and the workaround is to choose leading indicators with care. In this sector call volume is the wrong one, because a system optimizes whatever proxy it's given, and more calls can go along with no change in care or contracts. Aggregate referral or enrollment counts by account sit closer to the outcome, and the table above already puts them on the side the commercial team is allowed to hold.

Composite example: a specialty pharma firm builds the gate first

- **Decision:** Build the approved claims library and an MLR pre-check agent before giving the field team any assistant; keep the patient support program and medical information on separate systems with no commercial connector.
- **Reason and owner:** Review cycle times had doubled as the marketing team began drafting with general-purpose AI. Owned by the head of commercial operations, with the MLR chair and privacy officer as named approvers.
- **What changed:** Drafts now reach MLR with every claim matched to the library and new claims flagged. Field call notes are structured fields now, so no free text containing patient details reaches the CRM.

Illustrative: an example of a specialty pharmaceutical firm of around 250 people, put together for this page. It is not a client case.

## What lowob would do

- **Compliance comes first.** Draw the patient data wall and name your privacy and MLR approvers at Gateway 0.
- **Classify every source before connecting it.** If there's patient data in it, keep it out of the commercial suite or put a business associate agreement in place.
- **Build the review gate before the agent.** Cheap drafting can turn MLR into the bottleneck, so the first agent should make review faster and never bypass it.
- **Record approvals and payments.** Manufacturers already report transfers of value and MLR already makes the approvals, so what's left is linking each one to the engagement or material it belongs to.

### Before a healthcare or life sciences firm connects any AI tool

- Privacy officer and MLR lead named as approvers at Gateway 0
- Every source classified for patient data and the regime that applies
- Business associate agreements in place, or patient data excluded from the commercial suite
- An approved claims library with references and expiry dates
- Medical information and patient support programs on systems with no commercial connector
- A written rule that no agent drafts content for clinicians or patients

## Common questions

### Can healthcare marketers use AI with patient data under HIPAA?

Only within HIPAA's rules. Most uses of protected health information for marketing need the patient's written authorization, and when a third party pays for the marketing, the authorization generally has to disclose the payment, with narrow exceptions such as refill reminders. Any AI vendor handling the data for a covered entity needs a business associate agreement too.

### What is MLR review in pharma?

Medical, legal and regulatory review is the process by which promotional materials are checked for accuracy, balance and compliance before use. AI has made drafting cheaper, and IQVIA, which sells MLR services, argues that review and approval are now the main constraint on promotional content.

### Does HIPAA apply to health apps?

Often not, but other rules do. The FTC's Health Breach Notification Rule covers many health apps outside HIPAA and treats unauthorized sharing as a breach, and Washington's My Health My Data Act requires consent before consumer health data is collected or shared, unless it's necessary to provide something the consumer requested.

### When will the new HIPAA Security Rule be final?

Fierce Healthcare reported that the OMB website lists July 2027 for the final rule, a year later than planned. The proposal would require encryption, multifactor authentication and network segmentation among other controls.

## Sources and notes

- [HHS, HIPAA marketing guidance](https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/marketing). Regulator guidance on the Privacy Rule's marketing provisions. [45 CFR 164.501](https://www.law.cornell.edu/cfr/text/45/164.501) holds the current definition of marketing, including the refill reminder exception.
- [Fierce Healthcare, Feds push back HIPAA security rule overhaul to July 2027](https://www.fiercehealthcare.com/health-tech/feds-push-back-hipaa-security-rule-overhaul-july-2027), 2026. Trade press reporting the OMB listing; timelines can move again.
- [Federal Register, Health Breach Notification Rule](https://www.federalregister.gov/documents/2024/05/30/2024-10855/health-breach-notification-rule), May 30, 2024. Final rule text; effective July 29, 2024.
- [Jones Day, Washington enacts My Health My Data Act](https://www.jonesday.com/en/insights/2023/04/my-health-my-data-washington-enacts-first-state-comprehensive-health-privacy-law), April 2023. Law firm summary; other states have since passed narrower health data laws. [RCW 19.373.030](https://app.leg.wa.gov/RCW/default.aspx?cite=19.373.030) is the statute's text on consent.
- [Ropes & Gray, Federal judge vacates key points of HHS online tracking guidance](https://www.ropesgray.com/en/insights/alerts/2024/06/federal-judge-vacates-key-points-of-hhs-ocr-hipaa-online-tracking-technology-guidance), June 2024. Law firm summary of *AHA v. Becerra*.
- [Hall Render, A turning point for OPDP](https://hallrender.com/2025/12/22/a-turning-point-for-opdp-what-2025-enforcement-activity-signals-for-2026/), December 22, 2025. Law firm analysis of FDA promotional enforcement.
- [CMS, Open Payments data overview](https://www.cms.gov/OpenPayments/Data). Regulator data; totals cover program year 2025 records published in 2026.
- [IQVIA, From automation to oversight: building an AI-ready MLR function](https://iqvia.com/blogs/2026/07/from-automation-to-oversight), July 16, 2026. Vendor perspective; qualitative, no figures.
- The stage table, walls table and example are **lowob**'s illustration. None of this is legal advice.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). The Build Order for Healthcare and Life Sciences. **lowob**. Published October 29, 2026, updated December 23, 2026. [https://lowob.com/research/the-build-order-for-healthcare-and-life-sciences/](https://lowob.com/research/the-build-order-for-healthcare-and-life-sciences/)

BibTeX

```
@online{lowob2026thebuildorderforhealthca,
  author  = {{lowob RESEARCH}},
  title   = {The Build Order for Healthcare and Life Sciences},
  organization = {lowob},
  date    = {2026-10-29},
  urldate = {2026-10-29},
  url     = {https://lowob.com/research/the-build-order-for-healthcare-and-life-sciences/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Named a safer leading indicator for commercial teams than call volume.
- December 23, 2026: Corrected the HIPAA rule on paid marketing and the consent rule in Washington's My Health My Data Act, both of which have exceptions.
- Oct 29, 2026: First published.

## Next move

List every system your commercial team's assistant can read today, and mark each one that could hold patient data. If you've marked any, close that connection before you plan a single agent.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
