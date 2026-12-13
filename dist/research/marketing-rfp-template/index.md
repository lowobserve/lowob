# Marketing RFP Template

Source: https://lowob.com/research/marketing-rfp-template/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-11-29
Function: Distribution
Research checked: 2026-11-28

> Summary: A copyable marketing RFP template for agencies and vendors, with a weighted scoring rubric, a six-week timeline and a filled-in example. Markdown and CSV.

<section id="answer">

**A marketing RFP template should hold six parts: a two-page brief (situation, outcome, constraints, budget range), a short set of questions, what you want back, a weighted scoring rubric, a timeline, and the terms.** Copy the template below, fill the brief first, and set the scoring weights before any response arrives. Don't ask for free creative.

</section>

**IN SHORT:** Most bad agency picks start with a vague brief and end with a beauty contest. This template forces the brief first, caps what you ask for, and scores every response on the same weighted rubric. It runs six weeks from issue to a paid first engagement.

## Key facts

| | |
| --- | --- |
| Parts in this template | 6: brief, questions, response format, scoring rubric, timeline, terms |
| Brief length | 2 pages |
| Questions | 8 in the template; add up to 2 of your own |
| Agencies invited | 3 to 6 (our recommendation) |
| Timeline | 6 weeks from issue to signed first engagement |
| Scoring | 6 weighted criteria, scored 1 to 5 |
| Cost of a US review with three finalists | About $1 million without an incumbent, about $1.2 million with one (ANA and 4A's, July 2023) |
| Formats on this page | Copyable table, Markdown, CSV |
| Last checked | November 28, 2026 |

## Do you need an RFP at all?

Not always. A full RFP is expensive for everyone. The ANA and 4A's 2023 study, based on more than 300 interviews with US marketers and agency executives, put a client's cost at about $373,000 to $409,000 per review, and an agency's at about $204,000 to compete or $406,000 to defend as incumbent.

Use a full RFP when the spend is large, procurement requires it, or you're choosing between very different kinds of firms. For a smaller engagement, use the short version at the end of this page. Our guide to [running a marketing RFP](https://lowob.com/research/how-to-run-a-marketing-rfp/) covers the decision in more depth.

## How do you write a marketing RFP?

Brief first, questions second. The order matters because the questions only make sense against a clear situation.

1. **Situation.** What you sell, to whom, what's working, and what has failed. Agencies can't help with problems you hide.
2. **Outcome.** One business result with a date: "200 qualified demos a quarter by Q3," not "raise awareness."
3. **Constraints.** Budget range, regulated claims, brand rules, internal team, tools you must keep.
4. **Questions.** Eight to ten, each one tied to a scoring criterion. The template has eight; add two at most.
5. **Response format.** Page limit, file type, what not to send.
6. **Scoring and timeline.** Published in the RFP, so agencies know how they'll be judged.

## The marketing RFP template

Copy the whole thing. Replace everything in brackets.

```markdown
# Request for Proposal: [Scope, e.g. Paid media and creative] | [Company]

**Issued:** [Date]   **Responses due:** [Date]   **Contact:** [Name, email]

## 1. About us
[Two or three sentences: what you sell, to whom, company size and stage.]

## 2. Situation
- What's working: [ ]
- What hasn't worked, and why we think so: [ ]
- What we've already tried: [ ]

## 3. Outcome we're buying
[One sentence: business result, number, date.]
How we'll measure it: [Metric, source of truth]

## 4. Scope
In scope: [ ]
Out of scope: [ ]
Internal team you'll work with: [Roles]

## 5. Constraints
- Budget range (fees, excluding media): [$X to $Y per year]
- Media budget, if relevant: [ ]
- Regulated claims or approvals: [ ]
- Tools and platforms we must keep: [ ]

## 6. Questions (answer each in under 300 words)
1. What would you do in the first 90 days, and what would you need from us?
2. Which two pieces of your past work are closest to this, and what were the results?
3. Who exactly would work on our account, and what share of their time?
4. How do you price this, and what does that pricing reward?
5. What would you NOT do in our situation, and why?
6. What could make this fail, and how would we know early?
7. How do you report results, and how often?
8. What are your terms for ending the engagement?

## 7. What to send
- Maximum 10 pages, PDF.
- Bios of the named team.
- Two client references we may call.
- Please do NOT send speculative creative, media plans or strategy decks.

## 8. How we'll score responses
[Paste the scoring rubric table.]

## 9. Timeline
[Paste the timeline table.]

## 10. Terms
- Responses are confidential and remain your property.
- We will not use ideas from unsuccessful responses.
- We may award a paid, scoped first engagement before any longer contract.
```

## The scoring rubric

Set these weights before you read a single response. Score each criterion 1 to 5 and write one sentence explaining the score. The weights are **lowob**'s recommendation; adjust them to your situation, but don't change them after responses arrive.

| Criterion | Weight | 1 (poor) | 3 (fine) | 5 (strong) |
| --- | --- | --- | --- | --- |
| Relevant experience | 25% | No work in our category or channel | Adjacent category, decent results | Same category and buyer, results with numbers |
| Proposed team | 20% | Names not given, or seniors only at the pitch | Named team, mixed relevance | Named team who'll do the work, relevant track record |
| Approach to our situation | 20% | Generic plan | Sensible plan, few trade-offs | Clear plan that says what they'd skip and why |
| Commercial fit | 15% | Pricing unclear or rewards activity | Clear, but no link to outcomes | Clear, fair, rewards the outcome we want |
| Measurement and reporting | 10% | Vanity metrics | Standard reporting | Ties reporting to our outcome and source of truth |
| References and risk | 10% | No references or vague answers | Positive but thin | References describe a problem and how it was fixed |

**Score = sum of (score × weight).** A perfect response scores 5.0.

**If you already know this:** the "what would you NOT do" question is the best signal in the set. An agency that recommends less work than you asked for is telling you it has judgment. Score it under "Approach."

## Scoring sheet: CSV

Paste into a file named `marketing-rfp-scoring.csv` and add one column per agency.

```csv
criterion,weight,agency_a_score,agency_a_reason,agency_b_score,agency_b_reason,agency_c_score,agency_c_reason
Relevant experience,0.25,,,,,,
Proposed team,0.20,,,,,,
Approach to our situation,0.20,,,,,,
Commercial fit,0.15,,,,,,
Measurement and reporting,0.10,,,,,,
References and risk,0.10,,,,,,
Weighted total,1.00,=SUMPRODUCT(B2:B7;C2:C7),,=SUMPRODUCT(B2:B7;E2:E7),,=SUMPRODUCT(B2:B7;G2:G7),
```

The total row uses semicolons inside the formula so the CSV columns stay intact. If your spreadsheet expects commas between arguments, retype the formula with commas after you open the file.

## The timeline

Six weeks from issue to a signed first engagement. Publish it in the RFP.

| Week | Step | Who | Output |
| --- | --- | --- | --- |
| 0 | Write brief, set rubric weights, agree budget range | You | Final RFP |
| 1 | Issue RFP to 3 to 6 agencies; 30-minute Q&A window | You | Questions answered to all agencies in writing |
| 2 to 3 | Agencies prepare responses (10 working days) | Agencies | Responses due end of week 3 |
| 4 | Score independently, then compare; shortlist 2 or 3 | Your panel | Scored sheet with reasons |
| 5 | Meet the shortlisted teams who'd do the work; call references | You and agencies | Final scores |
| 6 | Award a paid, scoped first engagement; tell the others with reasons | You | Signed first engagement |

## Filled-in example

This example is invented to show the level of detail. The company and numbers are illustrative.

**About us:** A 60-person B2B payments company selling to finance teams at mid-market retailers.

**Situation:** Paid search produces leads but only 8% become qualified demos. LinkedIn ads haven't produced a single closed deal in two quarters. We've tried two agencies in three years; both focused on cost per lead.

**Outcome:** 150 qualified demos a quarter by the end of Q3 next year, measured in our CRM by the sales team's qualification stage.

**Constraints:** Fees of $120,000 to $180,000 a year, excluding media. Media budget about $40,000 a month. All claims about fees and compliance need legal approval, which takes five working days.

**Scores for two responses (illustrative):**

| Criterion | Weight | Agency A | Agency B |
| --- | --- | --- | --- |
| Relevant experience | 25% | 4 | 3 |
| Proposed team | 20% | 3 | 5 |
| Approach to our situation | 20% | 3 | 4 |
| Commercial fit | 15% | 4 | 3 |
| Measurement and reporting | 10% | 2 | 4 |
| References and risk | 10% | 3 | 4 |
| **Weighted total** | | **3.30** | **3.80** |

Agency A had the stronger case studies; Agency B named the team, said it would pause LinkedIn for a quarter, and tied reporting to qualified demos. B wins on the criteria you set before you saw the decks. That's the point of setting weights first.

## The short version (for smaller engagements)

If the RFP above is too heavy for your budget, run this in about three weeks:

1. Send the brief (sections 1 to 5 only) to three to five firms.
2. Hold a 45-minute call with each.
3. Ask two or three for a two-page written approach. No free deliverables.
4. Award a small, paid diagnostic with a clear end date, then decide on the bigger contract.

Whichever version you use, hold responses to clear written standards. Our [proposal standards](https://lowob.com/research/proposal-standards/) set out what we hold our own proposals to.

## What we'd do

1. Write the outcome sentence first. If the team can't agree on it, stop and fix that.
2. Fill sections 1 to 5 of the template and cap it at two pages.
3. Set the rubric weights with everyone who'll score, before issuing.
4. Invite three to six firms and publish the timeline in the RFP.
5. Award a paid first engagement, not a long contract, to the winner.

## Common questions

**What should a marketing RFP include?**
Your situation (including what hasn't worked), the outcome you want as a business result with a date, constraints and a budget range, a short list of what you want back, how you'll score responses, and the timeline. Leave out requests for free strategy or creative.

**How do you write a marketing RFP?**
Write the brief before the questions. Two pages on the situation, the outcome and the constraints, then eight to ten questions, a scoring rubric and dates. If you can't write the outcome in one sentence, you're not ready to send it.

**How long should a marketing RFP process take?**
Our template runs six weeks from issue to a signed first engagement. A smaller company can do it in about three weeks with a two-page brief and three to five conversations.

**How many agencies should get the RFP?**
Three to six. More than that and you can't read the responses properly, and each extra agency adds cost on both sides. Shortlist from credentials and case studies first.

**Should I include a budget in a marketing RFP?**
Yes, as a range. Without one, agencies guess, and you can't compare proposals that assume budgets ten times apart. A range also tells agencies whether it's worth responding.

**Should I ask agencies for spec creative?**
No, unless you pay for it. Pitches are expensive: a 2023 ANA and 4A's study put the total cost of a US review with three finalists at about $1 million. Ask for approach and evidence instead.

**How should I score marketing RFP responses?**
With weights set before you read anything. Our rubric weights relevant experience and the proposed team highest, and scores each criterion 1 to 5 with a written reason, so the decision can be checked later.

**Should agencies be paid for pitch work?**
If you ask for real work, yes. The ANA and 4A's May 2026 pitching principles include compensating for pitch labor and ideas, such as a stipend for finalists with terms both sides agree. The simpler fix is to ask only for approach and evidence.

## Next move

Write your one-sentence outcome today and share it with whoever signs off the budget. Then use [how to run a marketing RFP](https://lowob.com/research/how-to-run-a-marketing-rfp/) to decide between the full and short process, and check responses against our [proposal standards](https://lowob.com/research/proposal-standards/).

## Changelog

- 2026-11-28: Edited and fact-checked before launch: checked the ANA and 4A's cost figures (confirmed) and the worked example math (confirmed); added the ANA and 4A's May 2026 pitching principles as a source and a common question on paying for pitch work; fixed the CSV formula note, which would have broken the file's columns; made the question count match the template.

## Sources

- [ANA: ANA/4A's Cost of the Pitch, July 18, 2023](https://ana.net/miccontent/show/id/rr-2023-07-ana-4as-cost-of-the-pitch)
- [4A's: ANA and 4A's 10 principles of pitching, May 6, 2026](https://www.aaaa.org/blog/ana-and-4as-10-principles-of-pitching/)

*Last checked November 28, 2026. Written by Chris Wells, **lowob**.*

## Files

- [Download CSV](https://lowob.com/data/marketing-rfp-scoring.csv)
