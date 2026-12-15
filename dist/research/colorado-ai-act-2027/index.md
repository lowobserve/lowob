# Colorado's Rewritten AI Act: What Changes on Jan 1, 2027

Source: https://lowob.com/research/colorado-ai-act-2027/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-11-29
Updated: 2026-12-14
Function: Strategy

> Summary: Colorado's SB 26-189 replaced its 2024 AI Act with a notice-and-review law starting January 1, 2027. Old vs new, who is covered, duties and enforcement.

<section id="answer">

**Colorado's rewritten AI law, SB 26-189, takes effect on January 1, 2027 and replaces the 2024 Colorado AI Act.** It drops impact assessments and risk programs. Instead, where software materially influences a decision about someone's job, loan, housing, insurance, health care or education, the law requires notice to that person, an explanation of an adverse outcome within 30 days, and a route to correction and human review.

</section>

**IN SHORT:** Colorado swapped a governance-heavy law for a disclosure-first one. Fewer internal documents, more customer-facing duties, and a broader definition of the technology covered. The duties reach employers that hire in Colorado with AI screening tools and the vendors that sell them, and they start on January 1, 2027.

## Key facts

| | |
|---|---|
| Law | Senate Bill 26-189, "Automated Decision-Making Technology" |
| Signed | May 14, 2026, by Governor Jared Polis (Chapter 131) |
| Votes | Senate 34-1; House 57-6 |
| Main duties start | January 1, 2027 |
| Replaces | SB 24-205, which was due to take effect June 30, 2026 |
| Adverse outcome explanation | Within 30 days |
| Record keeping | At least 3 years, developers and deployers |
| Enforcement | Attorney General only, as a deceptive trade practice |
| Maximum penalty | Up to $20,000 per violation ($50,000 if an elderly person is involved) under the Colorado Consumer Protection Act |
| Cure period | 60 days, for actions filed before January 1, 2030 |
| Rules | Adopted by the Department of Law on November 19, 2026; the Department has requested a formal Attorney General opinion, after which they are filed and become final 20 days after publication (coag.gov/ai, checked December 14, 2026) |

![Key numbers: Senate Bill 26-189, "Automated Decision-Making Technology"; May 14, 2026, by Governor Jared Polis (Chapter 131); Senate 34-1; House 57-6; January 1, 2027](https://lowob.com/assets/research/visuals/colorado-ai-act-2027-at-a-glance.svg)

*Chart: **lowob** RESEARCH. Source: the key facts in this piece.* [Link to this chart](#figure-1)

## What changed from the 2024 law?

The short version: the new law stopped telling companies how to govern AI internally and started telling them what to say to the people affected. Here's the comparison, built from the bill summary and four law firm analyses.

| Topic | SB 24-205 (2024) | SB 26-189 (2026) |
|---|---|---|
| What's regulated | "High-risk artificial intelligence systems" | "Covered automated decision-making technology" (ADMT) |
| Trigger | AI is a substantial or significant factor in a decision | ADMT output "materially influences" a decision (more than a trivial factor) |
| Does the tool need to "infer"? | Yes, the AI definition required inference | No; a scoring or ranking tool can qualify without it |
| Duty of reasonable care to avoid algorithmic discrimination | Yes | Removed as an explicit duty |
| Risk management program | Required for deployers | Removed |
| Impact assessments | Annual, detailed | Removed |
| Safe harbor for following frameworks like the NIST AI Risk Management Framework | Rebuttable presumption of compliance | Removed |
| Consumer-facing duties | Notices, plus the governance duties above | Pre-use notice, 30-day adverse outcome explanation, data correction, human review |
| Liability between vendor and user | Not set out | Split by relative fault; clauses indemnifying a party for its own discrimination are void |
| Enforcement | Attorney General, with affirmative defenses | Attorney General, 60-day cure period through 2029, no private right of action |
| Start date | June 30, 2026 | January 1, 2027 |

**If you already know this:** the new definition is broader even as the duties are lighter. Holland & Knight points out that ADMT doesn't require inference, so a system that checks whether an output falls in an acceptable range can be covered. Fewer obligations, more tools in scope.

## Who's covered?

The law covers a business that operates in Colorado and either builds or uses covered ADMT for a consequential decision.

- **Developers** make covered ADMT available, build a component designed for it, or substantially modify a tool so it becomes covered.
- **Deployers** use covered ADMT to make or materially influence consequential decisions.
- **Consumers** include Colorado residents, Colorado employees and job applicants, and, per Davis Wright Tremaine, some non-residents whose Colorado opportunities are being evaluated.

A consequential decision is one about access to or eligibility for education, employment, housing, financial or lending services, insurance, health care, or essential government services and public benefits.

### What's not covered

| Usually outside the law | Why |
|---|---|
| Spreadsheets, antivirus, basic infrastructure | Excluded technology |
| Tools that only organize, summarize, translate or present information for a person to review | No score, ranking or prediction |
| Scheduling, routing and workflow tools | Administrative tasks only, with no decision-making |
| Cybersecurity, fraud prevention, identity verification, anti-money-laundering, sanctions screening | Carved out of "consequential decisions" |
| Consumer chat tools not meant for consequential decisions | Excluded |

Sector rules: law firm summaries describe insurers subject to Colorado's insurance algorithm law as generally deemed compliant, HIPAA-covered health entities as largely exempt (with limited exceptions), and FDA-regulated medical devices as mostly excluded. Goodwin's read is that some old exemptions for banks were struck and the HIPAA exemption narrowed. The firms don't fully agree; the enacted text is the authority for each sector.

## What does the law require of employers?

Employment is where most companies will meet this law first, because AI resume screening, interview scoring and candidate ranking are common. A tool that ranks or scores applicants, where that output affects who moves forward, is the kind of use the "materially influences" test describes.

**Before use:** the law requires clear notice that covered ADMT is in use, with a way to get more information. Holland & Knight's reading is that a prominent public notice with a link can meet this. Notices are to be accessible to people with disabilities and people with limited English.

**After an adverse outcome** (a rejection, say): within 30 days, the deployer gives the person a plain-language explanation of the decision and the tool's role, instructions for requesting information about the system and its data inputs, and an explanation of their rights.

**On request:** the person can see and correct inaccurate personal data, and gets meaningful human review and reconsideration, to the extent commercially reasonable. Holland & Knight's summary of the standard: a reviewer with authority to override, who looks at the primary evidence, is trained, doesn't simply defer to the system, and can see the tool's inputs and main factors.

**Records:** kept for at least three years after the decision.

### Questions the law raises for an employer

- Which tools score, rank or screen candidates or employees?
- For each tool, does its output materially influence a decision?
- Has each vendor supplied the developer documentation the law describes: intended uses, known risks, training data categories, instructions for human review?
- Do vendor contracts still carry indemnities for a party's own discrimination, which the law voids, and how do they split fault?
- Where does the pre-use notice appear, and is it linked from job postings?
- Who sends the adverse outcome explanation inside 30 days?
- Which trained reviewers have the authority to overturn a result?
- How are correction requests handled, and are records kept for three years?
- Does anything change under the rules adopted on November 19, 2026?

## What does the law require of developers?

From January 1, 2027, the law requires vendors that market ADMT for consequential decisions to give deployers understandable documentation: intended and known harmful uses, training data categories (to the extent known), known limitations and risks, instructions for appropriate use and human review, and anything deployers need for their own notices. It also requires them to notify deployers of material updates within a reasonable time and to keep records for three years.

The protection for vendors: developers generally aren't liable when a deployer uses the system outside its intended or documented use, provided the developer met its own duties. In **lowob**'s view, that makes the documentation matter commercially as well as legally.

## How is it enforced?

Only the Colorado Attorney General can enforce SB 26-189. Violations are treated as deceptive trade practices under the Colorado Consumer Protection Act, which allows civil penalties of up to $20,000 per violation, or $50,000 where an elderly person is involved, with each consumer or transaction counting separately. There's no new private right of action, but existing discrimination claims remain.

Before suing, the Attorney General must send a notice and allow 60 days to cure where a cure is possible. No cure period applies to knowing or repeated violations. The cure right ends for actions filed on or after January 1, 2030.

**Worked example (illustrative numbers):** a company rejects 400 Colorado applicants in a quarter using an AI screener and sends no adverse outcome explanations. If each applicant counted as a separate violation at the maximum, exposure would be 400 × $20,000 = $8 million. Actual penalties are set case by case, and the statute gives 60 days to cure a first, non-knowing failure after notice. The arithmetic shows the multiplier only: the statutory maximum scales with the number of people affected.

## What's still unsettled?

Three things to watch:

1. **The rules.** The Department of Law filed proposed rules on August 11, 2026, released an interim draft on October 6, held a hearing on October 26, and adopted the rules on November 19, 2026. Its rulemaking page, checked December 14, 2026, says the Department has requested a formal opinion on the adopted rules from the Attorney General, after which they are filed with the Secretary of State and become final 20 days after publication. The October 6 interim draft included a presumption that certain outputs materially influence a decision, rebuttable by showing the output was a minor factor; the adopted text on the Department's page is the version that governs.
2. **The xAI lawsuit.** According to the Civil Rights Litigation Clearinghouse docket summary, xAI sued the Attorney General on April 9, 2026, the US Department of Justice intervened on April 24, and the court approved a stay on April 27 under which the Attorney General won't bring enforcement for conduct occurring before 14 days after a ruling on xAI's injunction motion. The statute's January 1, 2027 date is unchanged.
3. **A companion law.** HB 26-1263, the Chatbot Safety Act, passed the legislature in May 2026, was signed on July 1, 2026 and also takes effect January 1, 2027. The same rulemaking covers both (Department of Law, checked December 14, 2026).

## What **lowob** would do

1. This is **lowob**'s view of where the work sits, as opinion and not as legal advice.
2. The first job is an inventory: every tool that touches a hiring, lending, housing, insurance, health or education decision about a Colorado person.
3. The developer documentation the law describes comes from vendors, so **lowob** would request it from each one early.
4. The pre-use notice and the 30-day adverse outcome explanation are the two documents the law names, so those are the two templates **lowob** would draft first, then read against the adopted rules.
5. Human review only counts under the standard above when the reviewer can overturn a result, which is a staffing decision as much as a legal one.
6. Three-year retention for decision logs and notices is a systems setting, cheap to turn on early.
6. For vendors of ADMT, the deployer documentation is where the statute places the developer's protection.

## Common questions

### When does the Colorado AI Act take effect?

The rewritten law, SB 26-189, takes effect on January 1, 2027. It replaced the 2024 law, SB 24-205, which was due to start on June 30, 2026 and never did.

### What is SB 26-189?

Colorado's 2026 law on automated decision-making technology. It repeals and reenacts the 2024 AI Act with a narrower set of duties focused on notice, explanation, correction, human review and record keeping. Governor Polis signed it on May 14, 2026.

### Does the Colorado AI law apply to employers?

Yes. It applies to employers that use covered technology that materially influences hiring, firing, promotion or other employment decisions. Employees and job applicants count as consumers under the law, so they get notices and review rights.

### Are impact assessments still required in Colorado?

No. SB 26-189 removed the explicit duty of reasonable care, the deployer risk management program and the annual impact assessments that the 2024 law required.

### Who enforces the Colorado AI Act, and what are the penalties?

Only the Colorado Attorney General, under the Colorado Consumer Protection Act. That statute allows civil penalties of up to $20,000 per violation, or $50,000 where an elderly person is involved, and each consumer or transaction can count separately. There's no private right of action.

### Is there a cure period?

Yes. Before suing, the Attorney General must give notice and 60 days to fix the problem, where a fix is possible. That doesn't apply to knowing or repeated violations, and the cure right ends on January 1, 2030.

### Could enforcement start later than January 1, 2027?

The statute's date is January 1, 2027, and that has not changed. The Civil Rights Litigation Clearinghouse docket summary for xAI v. Weiser reports a court-approved stay under which the Attorney General won't bring enforcement for conduct before 14 days after a ruling on xAI's injunction motion.

### What counts as materially influencing a decision?

The law treats it as a factor that is more than trivial and actually affects the outcome, for example by ranking candidates. The Attorney General's October 6, 2026 interim draft added a presumption that certain outputs materially influence a decision, rebuttable by showing the output was a minor factor. The rules were adopted on November 19, 2026, and the adopted text on the Department of Law's page governs.

## Next move

January 1, 2027 sits alongside the other deadlines in [the 10 AI regulatory dates to watch through 2027](https://lowob.com/research/the-10-ai-regulatory-dates-to-watch-through-2027/) and in the [groundcontrol regulatory dates](https://lowob.com/research/ground-control/regulation/). For background, read [what AI governance is](https://lowob.com/research/what-is-ai-governance/).

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)

[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [Colorado General Assembly: SB 26-189, Automated Decision-Making Technology (bill page, accessed Nov 28, 2026)](https://leg.colorado.gov/bills/sb26-189)
- [Colorado Department of Law: AI rulemaking page (checked December 14, 2026)](https://coag.gov/ai/)
- [Colorado Revised Statutes 6-1-112: civil penalties](https://colorado.public.law/statutes/crs_6-1-112)
- [Holland & Knight: Colorado Governor Signs SB 189 (May 18, 2026)](https://hklaw.com/en/insights/publications/2026/05/colorado-governor-signs-sb-189)
- [Seyfarth: Colorado enacts AI replacement law (May 2026)](https://www.seyfarth.com/news-insights/colorado-enacts-artificial-intelligence-replacement-law.html)
- [Davis Wright Tremaine: Colorado AI Act repeal and new transparency law (May 2026)](https://www.dwt.com/blogs/privacy--security-law-blog/2026/05/colorado-ai-act-repeal-new-transparency-law)
- [Goodwin: Colorado enacts law repealing and replacing landmark AI Act (June 2026)](https://www.goodwinlaw.com/en/insights/publications/2026/06/alerts-technology-fs-colorado-enacts-law-repealing-replacing-landmark-ai-act)
- [Akin: Colorado AG releases interim draft rules (October 2026)](https://www.akingump.com/en/insights/ai-law-and-regulation-tracker/colorado-attorney-general-releases-interim-draft-rules-implementing-admt-and-chatbot-safety-acts)
- [Civil Rights Litigation Clearinghouse: xAI v. Weiser docket summary](https://clearinghouse.net/case/48129/)

*This page explains the law; it isn't legal advice.*

*Rule status checked December 14, 2026 on the Department of Law's page; other sources November 28, 2026. Written by Chris Wells, **lowob**.*

## Changelog

- Dec 14, 2026 (second pass): Rule status updated (adopted November 19, 2026; Attorney General opinion requested), the Chatbot Safety Act dates confirmed (passed May 2026, signed July 1, 2026), the xAI stay attributed to its docket summary, and duties reworded as descriptions of the law.
- Dec 14, 2026: Effective date, signing date, rule adoption and cure period rechecked on the Colorado General Assembly and Attorney General sites; FAQ structured data added.

- Nov 29, 2026: First published.
