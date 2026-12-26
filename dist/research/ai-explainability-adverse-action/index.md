# AI Credit Decisions: Explainability and Adverse Action

Source: https://lowob.com/research/ai-explainability-adverse-action/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-13
Updated: 2026-12-23
Function: Strategy

> Summary: When an AI model declines a US credit application, Reg B still asks for specific principal reasons. What the CFPB commentary says and what to keep on file.

**When a US lender uses AI to decline a consumer credit application, it has 30 days from the completed application to tell the applicant, and the notice has to give the specific principal reasons or say they can be requested.** That comes from Regulation B, and the CFPB's official commentary covers credit scoring systems directly. The reasons must accurately describe the factors actually scored, and no factor that was a principal reason may be left out. It also says more than four reasons is "not likely to be helpful to the applicant," and it requires no single method of picking them. The CFPB lists two circulars on adverse action notices as withdrawn on May 12, 2025, but the commentary quoted here was still on its site on December 13, 2026.

**IN SHORT:** US consumer credit is a case where a rule asks you to explain a model's output, decision by decision. The CFPB commentary requires no single method, and its examples rank how far the applicant fell below a benchmark on each scored factor. Explainability tools can supply per-factor numbers, though the OCC's 2026 framework says such tools identify factors associated with an output but do not reveal the system's reasoning. In **lowob**'s view, the reasons you send are only as good as your mapping from model to factor.

This page belongs to the [model risk management](https://lowob.com/research/what-is-model-risk-management/) cluster, where the hub covers SR 26-2, the OCC framework and the three lines of defense. Here the focus is the narrower problem a credit team faces when the model says no.

## Key facts

| Fact | Detail |
| --- | --- |
| Who must explain | A creditor taking adverse action on a credit application, under Regulation B, 12 CFR part 1002 ([12 CFR 1002.9, Cornell LII copy](https://www.law.cornell.edu/cfr/text/12/1002.9)) |
| Deadline | 30 days after a completed application, or 90 days after a counteroffer the applicant doesn't accept or use ([CFPB comment 9(a)(1)-1](https://www.consumerfinance.gov/rules-policy/regulations/1002/interp-9/) and [12 CFR 1002.9, Cornell LII copy](https://www.law.cornell.edu/cfr/text/12/1002.9)) |
| Number of reasons | No set number; more than four "not likely to be helpful" ([CFPB comment 9(b)(2)-1](https://www.consumerfinance.gov/rules-policy/regulations/1002/interp-9/)) |
| Scoring models | Reasons relate only to scored factors; no principal reason may be excluded ([comment 9(b)(2)-4](https://www.consumerfinance.gov/rules-policy/regulations/1002/interp-9/)) |
| Method | None required; two example methods, or anything substantially similar ([comment 9(b)(2)-5](https://www.consumerfinance.gov/rules-policy/regulations/1002/interp-9/)) |
| CFPB AI circulars | 2022-03 and 2023-03 listed as withdrawn May 12, 2025 ([CFPB withdrawn guidance](https://www.consumerfinance.gov/compliance/guidance/withdrawn-guidance/)) |
| OCC on explainability | Tools identify associated factors but do not reveal the system's reasoning ([OCC framework](https://occ.gov/news-issuances/news-releases/2026/nr-occ-2026-97a.pdf)) |
| EU AI Act | Creditworthiness evaluation and credit scoring of natural persons is high-risk under Annex III point 5(b) ([AI Act Service Desk](https://ai-act-service-desk.ec.europa.eu/en/ai-act/annex-3)) |

All sources checked December 13, 2026.

## When does a lender have to explain an AI credit decision?

When it takes **adverse action**, which is the regulation's term for a decision against the applicant, such as declining an application or acting against an existing account. The duty sits in Regulation B, the CFPB's rule under the Equal Credit Opportunity Act (ECOA), and the commentary has its own comment on credit scoring systems (9(b)(2)-4), quoted below.

The clock starts with the application. The [CFPB's official commentary](https://www.consumerfinance.gov/rules-policy/regulations/1002/interp-9/) says that once an application is complete, "the creditor has 30 days in which to notify the applicant." The regulation text, as published on [Cornell's Legal Information Institute copy of 12 CFR 1002.9](https://www.law.cornell.edu/cfr/text/12/1002.9), sets out the full set of deadlines:

| Situation | Notify within |
| --- | --- |
| Completed application (approval, counteroffer or adverse action) | 30 days of receiving it |
| Adverse action on an incomplete application | 30 days of taking the action |
| Adverse action on an existing account | 30 days of taking the action |
| Counteroffer the applicant doesn't accept or use | 90 days of the counteroffer |

The US sections of this page are about consumer credit, and this page didn't read into small business lending, insurance or employment decisions.

## What does Regulation B require in an adverse action notice?

A written notice with five parts, per the Cornell LII copy of [1002.9(a)(2)](https://www.law.cornell.edu/cfr/text/12/1002.9):

1. The action taken.
2. The creditor's name and address.
3. The ECOA anti-discrimination notice.
4. The federal agency, as the section specifies.
5. Either the specific reasons, or a disclosure of the applicant's right to request them within 60 days.

If the applicant asks, the reasons must go out within 30 days of the request, so a lender can choose to send them up front or on request. Either way, in **lowob**'s reading, the reasons have to exist and be retrievable for every declined application, including the ones nobody asks about.

The commentary also closes off one shortcut. [Comment 9(b)(2)-9](https://www.consumerfinance.gov/rules-policy/regulations/1002/interp-9/) says a credit report disclosure, or the key factors that come with a credit score, does not satisfy the ECOA duty to state specific reasons. That means the key factors printed with a bureau score can't stand in for the reasons on the notice.

## How specific do the reasons have to be?

Specific enough to name the factors that actually drove the decision. [1002.9(b)(2)](https://www.law.cornell.edu/cfr/text/12/1002.9) (Cornell LII copy) says reasons must be specific and state the principal reasons. It names two answers that are insufficient: that the decision rested on "internal standards or policies," and that the applicant failed to reach a qualifying credit score. In **lowob**'s reading, "the model said no" is no more specific than a bare score.

The [CFPB commentary](https://www.consumerfinance.gov/rules-policy/regulations/1002/interp-9/) adds four points that matter for a model:

- **Accuracy.** Reasons must relate to and accurately describe the factors actually considered or scored (9(b)(2)-2).
- **Scored factors only.** For credit scoring, reasons must relate only to factors in the scoring system, and "no factor that was a principal reason for adverse action may be excluded" (9(b)(2)-4).
- **No narrative needed.** The creditor doesn't have to explain how or why a factor hurt the applicant. A factor such as "length of residence" is acceptable as stated (9(b)(2)-3).
- **A practical cap.** There is no set number, but more than four reasons is "not likely to be helpful to the applicant" (9(b)(2)-1).

The third point makes the job narrower. The commentary asks you to name the factor, and it doesn't ask you to describe interactions, thresholds or the shape of the model. In **lowob**'s view, that makes the job mostly about faithful labels, since a generic reason code that doesn't match what the model scored would not accurately describe the factors scored, which is what comment 9(b)(2)-2 asks for.

## How do you pick the reasons from a scoring model?

The commentary leaves the method open. [Comment 9(b)(2)-5](https://www.consumerfinance.gov/rules-policy/regulations/1002/interp-9/) says no single method is required and gives two examples:

- Identify the factors where the applicant's score fell furthest below the average for applicants at or just above the passing score.
- Identify the factors where the applicant's score fell furthest below the average for all applicants.

Substantially similar methods are acceptable. Here's how the first method works on a five-factor scorecard.

![Credit utilization falls furthest short of the passing average. Illustrative bar chart of shortfalls on five factors: utilization -18, payment history -15, debt-to-income -12 and length of history -5 are sent; inquiries -2 is not.](https://lowob.com/assets/research/batch-d/ai-explainability-adverse-action-2.svg)

*Chart:* ***lowob*** *RESEARCH. Source:* ***lowob*** *illustrative example, invented numbers; method from CFPB Regulation B comment 9(b)(2)-5*

**Worked example (illustrative, invented numbers).** The applicant's points on each factor, minus the average points of applicants at or just above the passing score:

| Factor | Applicant points | Average at passing score | Shortfall |
| --- | --- | --- | --- |
| Credit utilization | 20 | 38 | 20 - 38 = -18 |
| Payment history | 40 | 55 | 40 - 55 = -15 |
| Debt-to-income | 30 | 42 | 30 - 42 = -12 |
| Length of credit history | 15 | 20 | 15 - 20 = -5 |
| Recent inquiries | 18 | 20 | 18 - 20 = -2 |

Ranked by shortfall, the four largest are utilization, payment history, debt-to-income and length of credit history, and those four go on the notice. Recent inquiries, 2 points short, isn't a principal reason here and stays off, which keeps the list at four, in line with the commentary's view that more than four is unlikely to help.

A traditional scorecard hands you the "points" column directly, but a machine learning model doesn't. In **lowob**'s reading, per-factor attributions from a method such as SHAP (defined below) can play the role of points, where you compute each feature's contribution for the applicant and for the benchmark group and rank the gaps. That's an illustration of the commentary's method, and no regulator has said it in those words. The hard part comes after, because a model with 300 engineered features has to roll them up into factors a person can read, and the roll-up has to stay faithful to what was scored. If "utilization" on the notice is really six correlated features, document which six and why they're grouped.

## What happened to the CFPB's AI adverse action circulars?

They're listed as withdrawn. The [CFPB's withdrawn guidance page](https://www.consumerfinance.gov/compliance/guidance/withdrawn-guidance/) lists two circulars on adverse action notices as withdrawn on May 12, 2025:

- **Circular 2022-03**, "Adverse Action Notification Requirements in Connection With Credit Decisions Based on Complex Algorithms," 87 FR 35864 (June 14, 2022).
- **Circular 2023-03**, "Adverse Action Notification Requirements and Proper Use of Sample Forms," 89 FR 27361 (April 17, 2024).

Both entries link to Federal Register notice 2025-08286, "Interpretive Rules, Policy Statements, and Advisory Opinions Withdrawal." The same page lists Circular 2024-06, on background dossiers and algorithmic scores in employment decisions, as withdrawn on the same day.

![Both CFPB adverse action circulars are listed as withdrawn May 12, 2025. Timeline from June 2022 to November 2026: two circulars published, both listed as withdrawn, reported Reg B amendments published and effective, and OCC Bulletin 2026-54.](https://lowob.com/assets/research/batch-d/ai-explainability-adverse-action-1.svg)

*Chart:* ***lowob*** *RESEARCH. Source: CFPB withdrawn guidance page; Venable (May 2026); OCC Bulletin 2026-54; checked December 13, 2026*

This page can't confirm what the circulars said. A June 2022 note from the law firm [Goodwin](https://www.goodwinlaw.com/en/insights/publications/2022/06/06_06-cfpb-says-creditors-must-provide--reasons) was headlined to the effect that creditors must give specific reasons even when they rely on complex algorithms, though only that headline was seen. The CFPB's page doesn't describe the effect of withdrawal, and this page states none. What you can check is the commentary itself, and the 9(b)(2) comments quoted above were still on the [CFPB's Regulation B interpretation page](https://www.consumerfinance.gov/rules-policy/regulations/1002/interp-9/) on December 13, 2026.

## What changed in Regulation B in 2026?

According to a May 2026 summary from the law firm [Venable](https://www.venable.com/insights/publications/2026/05/cfpb-makes-significant-changes-to-regulation-b), the CFPB published a final rule amending Regulation B on April 22, 2026 (Federal Register document 2026-07804), effective July 21, 2026. Venable reports that the rule:

- states that ECOA does not provide for disparate impact liability;
- narrows "discouragement" to express statements;
- restricts for-profit special purpose credit programs.

Venable also reports that disparate treatment liability, including treatment through proxies, remains. This page didn't read the Federal Register document itself, so treat these points as one firm's summary.

On adverse action notices, the Venable summary doesn't mention any change to section 1002.9, and the CFPB's current interpretation page still carries the 9(b)(2) commentary. Whether the 2026 rule affects how a lender should test a model for bias is a question for counsel, and no legal effect is stated here. The rule and any litigation over it change quickly, so check both sources again before relying on this section.

## What do bank supervisors say about explainability?

The OCC's [framework attached to Bulletin 2026-54](https://occ.gov/news-issuances/news-releases/2026/nr-occ-2026-97a.pdf) says explainability tools can identify factors associated with an output but do not reveal the system's reasoning, and that reporting should support oversight of material use cases. In **lowob**'s view, every model team should hear that sentence first. A SHAP chart shows which inputs moved a score, but it doesn't show the model used them for a sound reason.

[OCC Bulletin 2026-54](https://occ.gov/news-issuances/bulletins/2026/bulletin-2026-54.html), "Super Intelligence: Supervisory Framework," was issued November 4, 2026. The bulletin calls it an examiner resource that "does not establish supervisory expectations for banks." Its illustrative tiers include three credit uses, and the one closest to a model that declines applications by itself, real-time credit decisioning, is at the top in Tier 1.

![The OCC framework's underwriting example sits at Tier 2, High. Four OCC tiers, one example each: autonomous payment agent, SI-assisted underwriting (human on the loop), credit memo summarization, internal productivity tools.](https://lowob.com/assets/research/batch-d/ai-explainability-adverse-action-3.svg)

*Chart:* ***lowob*** *RESEARCH. Source: OCC Bulletin 2026-54 and framework attachment, checked December 13, 2026*

| Tier | Example from the framework | Oversight named |
| --- | --- | --- |
| 1 Critical | Autonomous payment agent, real-time credit decisioning | Autonomous or partly autonomous |
| 2 High | SI-assisted underwriting | Human on the loop |
| 3 Moderate | Credit memo summarization | Mandatory human in the loop |
| 4 Low | Internal productivity tools | Fully human-controlled |

"SI" is the framework's own label, taken from its title. The full tier profiles and how to score a use case are on [OCC risk tiers](https://lowob.com/research/occ-ai-risk-tiers/) and [OCC Bulletin 2026-54 explained](https://lowob.com/research/occ-bulletin-2026-54-explained/).

In **lowob**'s reading, that means the same credit model can land in different tiers depending on who makes the call. If it declines applicants by itself, it looks like the Tier 1 example. If it weighs heavily on a decision that people oversee, it's closer to Tier 2, and if it only summarizes the credit memo it's Tier 3. The Regulation B reasons don't move with the tier, because they're owed whenever there's an adverse action, so a decline at Tier 2 needs the same quality of reasons as one at Tier 1.

In the UK, the PRA's model risk statement, [SS1/23](https://www.bankofengland.co.uk/-/media/boe/files/prudential-regulation/supervisory-statement/2026/liaf0126app5.pdf), lists interpretability, explainability, transparency and designer or data bias as factors a firm may consider when judging a model's complexity for tiering (1.3(c)(ii)). The text doesn't name AI or machine learning, and it applies only to firms with internal model approval. Scope and the rest of the text are covered in [PRA SS1/23 and AI models](https://lowob.com/research/pra-ss1-23-ai-models/).

## What does the EU AI Act add for credit scoring?

A high-risk label and a separate right to an explanation. [Annex III point 5(b)](https://ai-act-service-desk.ec.europa.eu/en/ai-act/annex-3) lists AI systems used to evaluate the creditworthiness of natural persons or establish their credit score as high-risk, except systems used to detect financial fraud. Point 5(c) covers risk assessment and pricing for life and health insurance.

Article 86, read here through the [third-party mirror at artificialintelligenceact.eu](https://artificialintelligenceact.eu/article/86/), gives a person affected by a deployer's decision based on an Annex III high-risk system's output (except point 2 systems) a right to "clear and meaningful explanations" of the AI system's role and the main elements of the decision. It applies to decisions with legal or similarly significant effects that the person considers adverse to their health, safety or fundamental rights. It doesn't apply where Union or national law provides exceptions, or where Union law already gives that right.

Regulation B is different here. The US commentary asks for the principal factors and nothing about how they hurt the applicant, while Article 86, as worded, asks about the AI system's role in the decision too. In **lowob**'s view, a lender serving both markets is better off with one record that can answer both. The EU's high-risk obligations apply from December 2, 2027, and [the EU AI Act after the omnibus](https://lowob.com/research/eu-ai-act-after-the-omnibus/) tracks them. For the lender's own duties as a user of the system, see the [Article 26 deployer checklist](https://lowob.com/research/eu-ai-act-article-26-deployer-checklist/).

## Which explainability methods do teams use, and what do they miss?

Two methods get covered here. **SHAP** comes from Lundberg and Lee's NeurIPS 2017 paper, "[A Unified Approach to Interpreting Model Predictions](https://arxiv.org/abs/1705.07874)," and gives per-feature attributions for a single prediction. **LIME** comes from Ribeiro, Singh and Guestrin's 2016 paper, "Why Should I Trust You?": [Explaining the Predictions of Any Classifier](https://arxiv.org/abs/1602.04938). Both papers are cited from their arXiv listings only, and this page doesn't summarize their methods beyond that.

What they miss is the gap the OCC names, which is that factors associated with an output are different from the system's reasoning. On an adverse action notice, that gap shows up in three places.

- **Grouping.** If several features all stand for utilization, the notice should say utilization once, and your file should say which features were grouped.
- **The benchmark.** Comment 9(b)(2)-5 compares the applicant with a group, either the applicants at or just above the passing score or all applicants. An attribution method needs a baseline too, so pick one that matches the method you've documented and keep it fixed.
- **Versioning.** A retrained model gives new attributions for the same applicant. The reason on the notice has to match the model version that made the decision.

Those three gaps also tell you what to look for in a platform for model monitoring and explainability. This page names no vendor, because it didn't check any for that, but there are four things to ask. Can it store per-decision attributions with the decision record? Can it map features to the factor names your notices use? Can it pin the model version and the reason-selection method to each decision? And can it monitor how often each reason is sent, so a sudden shift shows up as drift? If you're looking at tool categories, see [model risk management software](https://lowob.com/research/model-risk-management-software/) and [how to detect model drift](https://lowob.com/research/what-is-model-drift/#how-do-you-detect-model-drift).

## What to keep on file for each declined application

**lowob**'s list, built from the rules above, for every adverse action:

| Field | Why |
| --- | --- |
| Model name and version | Reasons must describe factors actually scored (9(b)(2)-2) |
| Input features as scored | Proves which factors the model saw |
| Per-factor contributions | The "points" the reasons were ranked from |
| Reason-selection method and its version | Comment 9(b)(2)-5 allows several methods; record which one |
| Reasons sent, in order | What the applicant received |
| Date the application was complete, and date notified | The 30-day clock (comment 9(a)(1)-1) |
| Reasons given up front or offered on request | The notice can do either (1002.9(a)(2)) |
| Request date and response date, if asked | Reasons on request are due within 30 days |

For consumer credit, Regulation B says to keep the application, the information used to evaluate it, the notice and the statement of specific reasons for 25 months after you notify the applicant ([12 CFR 1002.12, Cornell LII copy](https://www.law.cornell.edu/cfr/text/12/1002.12)). It runs longer if you've had notice of an investigation or an enforcement proceeding. The rule doesn't name model versions or attributions, so in **lowob**'s view the safe choice is to keep the whole table above for the same 25 months, since the reasons can't be rebuilt without it. You'll find the general logging pattern in the [AI audit trail checklist](https://lowob.com/research/ai-audit-trail-checklist/), and the model-level documentation behind these records in [how to document an AI model for regulators](https://lowob.com/research/how-to-document-an-ai-model-for-regulators/) and [what is a model card](https://lowob.com/research/what-is-a-model-card/).

## What lowob would do

1. Write down the reason-selection method before the model goes live, naming the benchmark group from comment 9(b)(2)-5 and the attribution method behind the points.
2. Build the feature-to-factor map with compliance in the room, and cap the notice at four reasons unless there's a documented case for more.
3. Store attributions, model version and method version with every decision, including approvals, so a later complaint can be rebuilt.
4. Each quarter, test the notices on real declines. Check that each reason matches the largest shortfalls and that a reader would understand it.
5. Track the share of declines carrying each reason. If one jumps after a retrain, the model has changed in a way you didn't plan.
6. Re-check the CFPB's Regulation B pages and the withdrawn guidance list before each model release. For a smaller lender, [AI model risk for small banks](https://lowob.com/research/ai-model-risk-small-banks/) sets out how much of this to scale down.

If AI only summarizes credit memos and a person makes the decision, you won't need most of this list. The OCC's own example puts that use at Tier 3, with a mandatory human in the loop.

## Common questions

### Does a lender have to explain an AI credit decision?

Yes, when it takes adverse action. Regulation B asks for specific principal reasons, or notice of the right to request them, and the CFPB commentary applies the same rules to credit scoring systems.

### How many reasons go on an adverse action notice?

There is no set number. The CFPB commentary says more than four is "not likely to be helpful to the applicant."

### Can a lender say the applicant didn't meet its credit score?

Not on its own. The regulation text names failing to reach a qualifying score, and "internal standards or policies," as insufficient reasons.

### How do you get adverse action reasons from a machine learning model?

Rank the factors where the applicant fell furthest below a benchmark, as in comment 9(b)(2)-5. Per-factor attributions such as SHAP values can stand in for scorecard points, in **lowob**'s reading.

### Were the CFPB's AI adverse action circulars withdrawn?

Circulars 2022-03 and 2023-03 are listed as withdrawn on May 12, 2025, on the CFPB's withdrawn guidance page. The page doesn't describe the effect of withdrawal.

### Did the 2026 Regulation B rule change adverse action notices?

A Venable summary of the April 2026 rule doesn't mention changes to section 1002.9, and the CFPB's commentary on reasons was still posted on December 13, 2026.

### Is SHAP enough to explain a credit model?

The OCC's 2026 framework says explainability tools identify factors associated with an output but do not reveal the system's reasoning. Treat SHAP output as the input to your reasons, and document how you turn it into them.

### Is AI credit scoring high-risk under the EU AI Act?

Annex III point 5(b) lists creditworthiness evaluation and credit scoring of natural persons as high-risk, with an exception for fraud detection.

### Which platforms support model monitoring and explainability?

None are named here, since no vendor was checked for it. Look for per-decision attribution storage, a feature-to-factor map, version pinning and monitoring of reason frequencies.

### How long do you have to send an adverse action notice?

Thirty days after a completed application, per the CFPB commentary. The regulation text (Cornell LII copy) sets 90 days for a counteroffer the applicant doesn't accept or use.

## Next move

Pull ten recent declines and check whether the reasons on each notice match the model's largest shortfalls for that applicant, and if they don't, the gap is in the mapping. For the wider set of controls, start at the [model risk management hub](https://lowob.com/research/what-is-model-risk-management/).

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=batchd-bd-11)

[Book **lowob** READ](https://lowob.com/contact/?offer=read&source=batchd-bd-11) for an audit that covers how your credit model's reasons get from attribution to notice. It starts with a free one-hour consultation.

The dates these rules hang on, from the EU AI Act to Colorado, are tracked, with calendar files to download, on the [groundcontrol by **lowob** BETA regulatory dates](https://lowob.com/research/ground-control/regulation/) page.

## Sources

- [12 CFR 1002.9, Notifications (Cornell Legal Information Institute copy)](https://www.law.cornell.edu/cfr/text/12/1002.9)
- [12 CFR 1002.12, Record retention (Cornell Legal Information Institute copy)](https://www.law.cornell.edu/cfr/text/12/1002.12)
- [CFPB: Regulation B official interpretation, section 1002.9](https://www.consumerfinance.gov/rules-policy/regulations/1002/interp-9/)
- [CFPB: Withdrawn guidance](https://www.consumerfinance.gov/compliance/guidance/withdrawn-guidance/)
- [Goodwin: CFPB says creditors must provide reasons (June 2022; headline only)](https://www.goodwinlaw.com/en/insights/publications/2022/06/06_06-cfpb-says-creditors-must-provide--reasons)
- [Venable: CFPB makes significant changes to Regulation B (May 2026)](https://www.venable.com/insights/publications/2026/05/cfpb-makes-significant-changes-to-regulation-b)
- [OCC Bulletin 2026-54: Super Intelligence: Supervisory Framework](https://occ.gov/news-issuances/bulletins/2026/bulletin-2026-54.html)
- [OCC: framework document attached to Bulletin 2026-54](https://occ.gov/news-issuances/news-releases/2026/nr-occ-2026-97a.pdf)
- [Bank of England PRA: SS1/23 Model risk management principles for banks (April 2026 version)](https://www.bankofengland.co.uk/-/media/boe/files/prudential-regulation/supervisory-statement/2026/liaf0126app5.pdf)
- [European Commission AI Act Service Desk: Annex III](https://ai-act-service-desk.ec.europa.eu/en/ai-act/annex-3)
- [artificialintelligenceact.eu: Article 86 (third-party copy of the regulation)](https://artificialintelligenceact.eu/article/86/)
- [Lundberg and Lee: A Unified Approach to Interpreting Model Predictions (arXiv 1705.07874)](https://arxiv.org/abs/1705.07874)
- [Ribeiro, Singh and Guestrin: Explaining the Predictions of Any Classifier (arXiv 1602.04938)](https://arxiv.org/abs/1602.04938)

*Last checked December 13, 2026. Written by* ***lowob** RESEARCH**.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). AI Credit Decisions: Explainability and Adverse Action. **lowob**. Published December 13, 2026, updated December 23, 2026. [https://lowob.com/research/ai-explainability-adverse-action/](https://lowob.com/research/ai-explainability-adverse-action/)

BibTeX

```
@online{lowob2026aiexplainabilityadverseaction,
  author  = {{lowob RESEARCH}},
  title   = {AI Credit Decisions: Explainability and Adverse Action},
  year    = {2026},
  publisher = {lowob RESEARCH},
  url     = {https://lowob.com/research/ai-explainability-adverse-action/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added real-time credit decisioning, which the OCC lists as a Tier 1 example, and how the tier depends on who makes the credit decision.
- December 23, 2026: Added Regulation B's 25-month record retention period and the 90-day counteroffer deadline in the key facts.
- December 13, 2026: First published.
