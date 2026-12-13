# What an AI Risk Review Looks Like Before the Board Meeting

*By [Chris Wells](https://lowob.com/about/#chris) · Published 3 December 2026 · 8-minute read · Strategy*


The board can approve draft assistance without giving the product a sender. Put the new capability, its failure cases and the person who can halt it on a separate decision record.

**IN SHORT:** A board-level AI risk review asks for a decision on scope, authority and acceptable residual risk. Bring representative evidence, accountable owners and a way to halt the rollout.

**If you already know this:** the EU has pushed back its main high-risk AI deadlines, but the delay only changes the calendar. The board still has the same question to answer. Approve each capability on its own record, with its own evidence, and name who can switch it off.

## Key facts

| Fact | As of | Source |
|---|---|---|
| The EU's Digital Omnibus on AI, which amends the AI Act, was signed on 8 July 2026 as Regulation (EU) 2026/1744, published in the Official Journal on 24 July 2026 and entered into force on 27 July 2026 | July 2026 | [EUR-Lex, Regulation (EU) 2026/1744](https://eur-lex.europa.eu/eli/reg/2026/1744/oj) · [White & Case](https://www.whitecase.com/insight-alert/eu-ai-omnibus-enters-force-amending-ai-act) |
| Obligations for high-risk systems listed in Annex III now apply from 2 December 2027; those tied to Annex I product legislation from 2 August 2028 | July 2026 | [Gibson Dunn](https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-) |
| The US NIST AI Risk Management Framework is voluntary and organized around four functions: govern, map, measure and manage | 2023, with later profiles | [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework) |

![Timeline table: the Digital Omnibus on AI was signed on 8 July 2026, published on 24 July and in force on 27 July 2026; Annex III high-risk obligations apply from 2 December 2027 and Annex I from 2 August 2028.](/assets/research/dec26/what-an-ai-risk-review-looks-like-before-the-board-meeting-1.svg)

*Chart: **lowob** RESEARCH. Source: EUR-Lex; White & Case; Gibson Dunn.* [Link to this chart](#figure-1)

We're not lawyers, and whether a given system falls under Annex III is a question for counsel. What the dates do tell a board is that the next eighteen months are a window to build the decision habit before obligations apply. A board that approves AI by capability, with evidence, is preparing for any of these regimes.

## Why does the board need two decisions?

The board packet treats a draft-only support pilot and automated sending as one rollout. The service owner knows the first never gave the model an external sender.

In this example, the chair needs two decisions because the second changes whom the system can affect. A draft that a person reviews can embarrass the team. A message sent to a customer without review can harm the customer. Those carry different risks, need different evidence and deserve different votes.

## What goes on the decision record?

| Review item | What the board needs to see |
|---|---|
| Authority requested | Draft-only assistance or a specific external capability |
| Business purpose | Intended improvement in service, capacity or another stated outcome |
| Material failures | Wrong policy, unauthorized disclosure, missed escalation or harmful action |
| Evidence | Representative evaluation, open limitations and what remains untested |
| Controls and owners | Who can approve, monitor, correct and pause the deployment |
| Residual choice | What scope or budget to approve now and next review date |

![An internal pilot supports review of internal scope. A broader external action needs its own evidence and approval.](/assets/research/dec26/what-an-ai-risk-review-looks-like-before-the-board-meeting-2.svg)

*Chart: **lowob** RESEARCH. Source: illustrative worked example (not client data).* [Link to this chart](#figure-2)

## How do you present the risk that remains?

Present remaining risk alongside the proposed authority. Evaluate the real deployment context and the consequence of a failure. Show which controls are enforced before an action, rather than inferred from model behavior.

Suppose a 100-case internal pilot yields three inaccurate summaries and one attempted unauthorized retrieval that was blocked. The system has no external-send permission in that configuration. The board can review what those observed outcomes say about staying internal. They provide little direct evidence about what would happen if the system obtained a sending tool. [US National Institute of Standards and Technology Generative AI Profile](https://doi.org/10.6028/NIST.AI.600-1)

Separate acceptance from severity and state who can stop the system if a threshold is breached. Include implications for operations and customers. List relevant third-party dependencies and the intended fallback. If a feature's benefit depends on giving it greater access, put both the value and the increased exposure on the decision record.

## What choices should the board see?

Offer choices that are executable. One option is to keep the pilot draft-only and spend a capped amount on evaluation. Another is to prepare a narrow future release whose safety conditions are independently checked before action. A third is to hold until a specific evidence gap is resolved.

Give each choice an owner, cost and date. Require a recorded approval for later expansion when the permission boundary changes. Review underlying cases alongside average scores. [**lowob** commercial decision records](https://lowob.com/research/the-commercial-decisions-worth-recording/)

## Who can change the permission after the vote?

Name the owner who will enforce the approved scope at the action boundary. Give the board the exact capability requested, evidence for it and the condition that would stop it. If the proposed approval covers draft assistance, a change to sending needs a new review.

Make the release record clear enough that operations can configure the scope without interpreting the minutes. Ask whether the same policy applies to contractors, a fallback provider or customers in another queue.

Then price what happens if the board chooses a hold. A narrow trial can keep some capacity gain while the team tests its most consequential failure. A broader approval with thin evidence can save time now and create operational work later. Record the owner of the residual risk, the next review date and the evidence the directors would need to support expanding authority. The decision remains bounded even when the project is commercially promising.

## A worked board decision

Here's how the support pilot might come out of the meeting. The figures are illustrative.

| Decision | Scope approved | Evidence relied on | Owner | Stop condition | Next review |
|---|---|---|---|---|---|
| A: Draft assistance | Internal drafts, reviewed by an agent before sending | 100-case pilot: 3 inaccurate summaries caught in review; 1 blocked retrieval | Head of support | Any unreviewed message reaches a customer | 90 days |
| B: Automated sending | Not approved | No test of sending; no confirmation step yet | Product lead to bring a test plan | n/a | When the test plan and results are ready |

The board said yes to the part with evidence and asked for evidence on the part without it. Nobody had to vote against the project. That's usually how a good risk review feels.

## Common mistakes

**Approving a product instead of a capability.** "Approve the AI assistant" leaves operations to guess what it may do.

**Accepting an average score.** A high accuracy figure says nothing about what the remaining errors do or whom they reach.

**Assuming controls the model "usually" follows.** A control that the system enforces before an action is a control. A behavior the model tends to show is a hope.

**Letting scope creep without a vote.** If a new tool or permission is added later, it needs a new record.

## Worksheet: the AI decision record

| Field | Your entry |
|---|---|
| Capability requested (one sentence) | |
| What the system can and can't do in this scope | |
| Business purpose and how it will be measured | |
| Material failure cases | |
| Evaluation: cases tested, results, what remains untested | |
| Controls enforced before action | |
| Third-party dependencies and fallback | |
| Risk owner | |
| Person who can halt it, and how | |
| Stop condition | |
| Cost and budget cap | |
| Regulatory questions referred to counsel | |
| Next review date | |

**Rule:** any change to what the system can do outside the organization needs a new record.

## What we'd do

We'd ask the board to approve a defined scope and authority, with someone named who can stop it.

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

The delay moves when certain obligations apply. It doesn't change what good governance looks like, and buyers, insurers and partners may ask the same questions sooner. Check with counsel which rules apply to your systems.

### Do we need to follow the NIST framework?

In the US it's voluntary. Many organizations use it because it gives boards and teams a shared vocabulary for governing, mapping, measuring and managing AI risk.

### How much evidence is enough for a board?

Enough to show the system works in the scope requested, what its failures do and how they're caught. A narrow scope needs less evidence than a broad one.

### Who should own AI risk?

The person who owns the business process the system changes, supported by technical, legal and security colleagues. A committee can advise. One named person should be accountable.

## Related research

- [The Ten Commercial Decisions Worth Recording](https://lowob.com/research/the-commercial-decisions-worth-recording/)
- [What an AI Sales Agent Must Never Be Allowed to Do](https://lowob.com/research/what-an-ai-sales-agent-must-never-be-allowed-to-do/)
- [Agent Evaluation With Twenty Real Commercial Tasks](https://lowob.com/research/agent-evaluation-with-twenty-real-commercial-tasks/)
- [The Market Entry Memo That Can Kill a Launch](https://lowob.com/research/the-market-entry-memo-that-can-kill-a-launch/)

## Next move

Put draft authority and external action authority on different approval records.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=dec26-090)

Starts with a free one-hour consultation.

[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources and notes

- [EUR-Lex: Regulation (EU) 2026/1744 (Digital Omnibus on AI), Official Journal text](https://eur-lex.europa.eu/eli/reg/2026/1744/oj)
- [White & Case: EU AI Omnibus enters into force, amending the AI Act](https://www.whitecase.com/insight-alert/eu-ai-omnibus-enters-force-amending-ai-act)
- [Gibson Dunn: EU AI Act Omnibus agreement and postponed high-risk deadlines](https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-)
- [NIST: AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)
- [NIST: AI 600-1, Generative AI Profile](https://doi.org/10.6028/NIST.AI.600-1)
- Worked examples, tables and charts marked illustrative are composites built for this article. They are not client data.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

Cite as: Wells, C. (2026). What an AI Risk Review Looks Like Before the Board Meeting. **lowob** RESEARCH. Published 3 December 2026. https://lowob.com/research/what-an-ai-risk-review-looks-like-before-the-board-meeting/

```bibtex
@online{lowob2026whatanairiskreviewlookslikebeforetheboar,
  author  = {Wells, Chris},
  title   = {What an AI Risk Review Looks Like Before the Board Meeting},
  organization = {lowob},
  date    = {2026-12-03},
  urldate = {2026-12-03},
  url     = {https://lowob.com/research/what-an-ai-risk-review-looks-like-before-the-board-meeting/}
}
```

Each chart has its own link (for example https://lowob.com/research/what-an-ai-risk-review-looks-like-before-the-board-meeting/#figure-1). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- 3 December 2026: First published.
