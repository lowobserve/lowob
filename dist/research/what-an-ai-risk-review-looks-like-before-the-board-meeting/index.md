# What an AI Risk Review Looks Like Before the Board Meeting

Source: https://lowob.com/research/what-an-ai-risk-review-looks-like-before-the-board-meeting/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-03
Updated: 2026-12-23
Function: Strategy

> Summary: A board should approve what an AI system may do. A demo can't show that. Bring evidence, untested areas, named owners and a way to pause it.

**In short:** A board-level AI risk review asks the board to decide on scope, authority and how much leftover risk it's willing to accept. So bring representative evidence, accountable owners and a way to halt the rollout.

The board can approve draft assistance without letting the product send anything. Put the new capability, its failure cases and the person who can halt it on their own decision record.

**If you already know this:** the EU has pushed back its main high-risk AI deadlines, but the delay only changes the calendar, and your board still has the same question to answer. Approve each capability on its own record, with its own evidence, and name who can switch it off.

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| The EU's Digital Omnibus on AI, which amends the AI Act, was signed on July 8, 2026 as Regulation (EU) 2026/1744, published in the Official Journal on July 24, 2026 and entered into force on July 27, 2026 | July 2026 | [EUR-Lex, Regulation (EU) 2026/1744](https://eur-lex.europa.eu/eli/reg/2026/1744/oj) · [White & Case](https://www.whitecase.com/insight-alert/eu-ai-omnibus-enters-force-amending-ai-act) |
| Obligations for high-risk systems listed in Annex III now apply from December 2, 2027; those tied to Annex I product legislation from August 2, 2028 | July 2026 | [Gibson Dunn](https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/) |
| The US NIST AI Risk Management Framework is voluntary and organized around four functions: govern, map, measure and manage | 2023, with later profiles | [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework) |

![Timeline table: the Digital Omnibus on AI was signed on July 8, 2026, published on July 24 and in force on July 27, 2026; Annex III high-risk obligations apply from December 2, 2027 and Annex I from August 2, 2028.](https://lowob.com/assets/research/dec26/what-an-ai-risk-review-looks-like-before-the-board-meeting-1.svg)

*Chart:* ***lowob*** *RESEARCH. Source: EUR-Lex; White & Case; Gibson Dunn.*

This piece isn't legal advice, and whether a given system falls under Annex III is a question for counsel. What the dates do tell a board is that there's about a year before the Annex III duties start on December 2, 2027. Some other AI Act duties already apply, so check those now. If your board approves AI one capability at a time, with evidence, it's preparing for any of these regimes.

## Why does the board need two decisions?

Say the board packet treats a draft-only support pilot and automated sending as one rollout, while the service owner knows the pilot never gave the model an external sender.

In that case the chair needs two decisions, because automated sending changes whom the system can affect. A draft that a person reviews can embarrass the team, but a message sent to a customer without review can harm the customer. Those carry different risks, need different evidence and deserve different votes.

## What goes on the decision record?

| Review item | What the board needs to see |
| --- | --- |
| Authority requested | Draft-only assistance or a specific external capability |
| Business purpose | Intended improvement in service, capacity or another stated outcome |
| Material failures | Wrong policy, unauthorized disclosure, missed escalation or harmful action |
| Evidence | Representative evaluation, open limitations and what remains untested |
| Controls and owners | Who can approve, monitor, correct and pause the deployment |
| Residual choice | What scope or budget to approve now and next review date |

![An internal pilot supports review of internal scope. A broader external action needs its own evidence and approval.](https://lowob.com/assets/research/dec26/what-an-ai-risk-review-looks-like-before-the-board-meeting-2.svg)

*Chart:* ***lowob*** *RESEARCH. Source: illustrative worked example (not client data).*

## How do you present the risk that remains?

Put the remaining risk right next to the authority you're asking for. Evaluate the real deployment context and what happens if something fails, and show which controls are enforced before an action rather than inferred from how the model behaves.

Suppose a 100-case internal pilot yields three inaccurate summaries and one attempted unauthorized retrieval that was blocked, and the system has no external-send permission in that setup. The board can review what those results say about staying internal, but they give little direct evidence about what would happen if the system got a sending tool. For what to test and record before a wider release, the NIST [Generative AI Profile](https://doi.org/10.6028/NIST.AI.600-1) is a good place to start.

It helps to turn that pilot into numbers at your own volume. Three inaccurate summaries in 100 is 3%, so if the team drafts 2,000 a month (an illustrative figure), you'd expect about 60 wrong ones. A hundred cases is also a small sample, and the true rate could reasonably be anywhere from about 1% to 8.5%, which is 20 to 170 a month. If the board approves draft assistance, it's accepting the reviewer time it takes to catch those. If it approved automated sending on the same evidence, it would be accepting that many errors reaching customers, before counting anything the pilot never tested.

Keep acceptance separate from severity, say who can stop the system if a threshold is breached, and include what it means for operations and customers. List the relevant third-party dependencies and the intended fallback. If a feature only pays off when it gets more access, put both the value and the added exposure on the decision record.

## What choices should the board see?

The choices you offer should be ones the team can carry out. One is to keep the pilot draft-only and spend a capped amount on evaluation, and another is to prepare a narrow future release whose safety conditions are independently checked before action. A third is to hold until a specific evidence gap is resolved.

Give each choice an owner, cost and date, and when the permission boundary changes, require a recorded approval before anything expands. Review the underlying cases alongside the average scores. The guide to [the commercial decisions worth recording](https://lowob.com/research/the-commercial-decisions-worth-recording/) covers what goes in the record.

## Who can change the permission after the vote?

Name the owner who'll enforce the approved scope at the point where the system acts. Give the board the exact capability requested, the evidence for it and the condition that would stop it. If what's being approved covers draft assistance, moving to sending needs a new review.

Make the release record clear enough that operations can configure the scope without interpreting the minutes. Ask whether the same policy applies to contractors, a fallback provider or customers in another queue.

Then price what happens if the board chooses to hold. A narrow trial can keep some of the capacity gain while the team tests its most consequential failure, whereas a broader approval with thin evidence can save time now and create operational work later. Record who owns the residual risk, the next review date and the evidence the directors would need before expanding authority.

## A worked board decision

This is how the support pilot might come out of the meeting. The figures are illustrative.

| Decision | Scope approved | Evidence relied on | Owner | Stop condition | Next review |
| --- | --- | --- | --- | --- | --- |
| A: Draft assistance | Internal drafts, reviewed by a support team member before sending | 100-case pilot: 3 inaccurate summaries caught in review; 1 blocked retrieval | Head of support | Any unreviewed message reaches a customer | 90 days |
| B: Automated sending | Not approved | No test of sending; no confirmation step yet | Product lead to bring a test plan | n/a | When the test plan and results are ready |

The board said yes to the part with evidence and asked for evidence on the part without it, and nobody had to vote against the project.

## Common mistakes

**Approving a product instead of a capability.** If the decision is "Approve the AI assistant", operations is left to guess what it may do.

**Accepting an average score.** A high accuracy figure says nothing about what the remaining errors do or whom they reach.

**Assuming controls the model "usually" follows.** A control is something the system enforces before an action. If it's only a behavior the model tends to show, you're hoping.

**Letting scope creep without a vote.** If a new tool or permission is added later, it needs a new record.

## Worksheet: the AI decision record

| Field | Your entry |
| --- | --- |
| Capability requested (one sentence) |  |
| What the system can and can't do in this scope |  |
| Business purpose and how it will be measured |  |
| Material failure cases |  |
| Evaluation: cases tested, results, what remains untested |  |
| Controls enforced before action |  |
| Third-party dependencies and fallback |  |
| Risk owner |  |
| Person who can halt it, and how |  |
| Stop condition |  |
| Cost and budget cap |  |
| Regulatory questions referred to counsel |  |
| Next review date |  |

**Rule:** any change to what the system can do outside the organization needs a new record.

## What lowob would do

Ask the board to approve a defined scope and authority, with someone named who can stop it.

1. **Split the request by capability,** so drafting and outside actions get separate records.
2. **Bring real failure cases** from the actual deployment.
3. **Show which controls are enforced** before an action.
4. **Name the risk owner and the person who can halt it.**
5. **Offer choices the team can carry out,** each with an owner, cost and date.
6. **Write the stop condition** in terms operations can configure.
7. **Ask counsel which regulatory dates apply** and put them on the review calendar.

## Common questions

### What should a director ask if the result is "98% accurate"?

Ask which tasks were tested, what the remaining errors do, who accepts that risk and what authority the deployed system gains.

### Does the EU delay mean we can wait?

Not really. The delay moves when certain obligations apply, but it doesn't change what good governance looks like, and buyers, insurers and partners may ask the same questions sooner. Check with counsel which rules apply to your systems.

### Do we need to follow the NIST framework?

In the US it's voluntary. It's still worth using, because it gives boards and teams a shared vocabulary for governing, mapping, measuring and managing AI risk.

### How much evidence is enough for a board?

Enough to show that the system works in the scope requested, what its failures do and how they're caught. A narrow scope needs less evidence than a broad one.

### Who should own AI risk?

The person who owns the business process the system changes, supported by technical, legal and security colleagues. A committee can advise, but one named person should be accountable.

## Sources and notes

- [EUR-Lex: Regulation (EU) 2026/1744 (Digital Omnibus on AI), Official Journal text](https://eur-lex.europa.eu/eli/reg/2026/1744/oj)
- [White & Case: EU AI Omnibus enters into force, amending the AI Act](https://www.whitecase.com/insight-alert/eu-ai-omnibus-enters-force-amending-ai-act)
- [Gibson Dunn: EU AI Act Omnibus agreement and postponed high-risk deadlines](https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/)
- [NIST: AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)
- [NIST: AI 600-1, Generative AI Profile](https://doi.org/10.6028/NIST.AI.600-1)
- Worked examples, tables and charts marked illustrative are composites built for this article. They are not client data.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What an AI Risk Review Looks Like Before the Board Meeting. **lowob**. Published December 3, 2026, updated December 23, 2026. [https://lowob.com/research/what-an-ai-risk-review-looks-like-before-the-board-meeting/](https://lowob.com/research/what-an-ai-risk-review-looks-like-before-the-board-meeting/)

BibTeX

```
@online{lowob2026whatanairiskreviewlooksl,
  author  = {{lowob RESEARCH}},
  title   = {What an AI Risk Review Looks Like Before the Board Meeting},
  organization = {lowob},
  date    = {2026-12-03},
  url     = {https://lowob.com/research/what-an-ai-risk-review-looks-like-before-the-board-meeting/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added a worked example that turns a 100-case pilot into the number of errors to expect each month.
- December 23, 2026: Repaired the link behind the EU high-risk dates.
- Dec 3, 2026: First published.

## Next move

A good first step is to put draft authority and external action authority on separate approval records.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=dec26-090) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
