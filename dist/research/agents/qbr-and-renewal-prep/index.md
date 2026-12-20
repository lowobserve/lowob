# How to prepare a QBR and a renewal with an agent

Source: https://lowob.com/research/agents/qbr-and-renewal-prep/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Revenue

> Summary: Write a quarterly business review from your numbers, add a renewal risk list and start 90 days out. It never promises price or terms. Free skill.

<section id="answer">

**To prepare a QBR with an agent, give it your goals, this quarter's and last quarter's results and your issues and priorities, let it compute the changes and write the review, then add a renewal block with the date, the risks and the asks. Decide any offer yourself. The agent never promises price or terms.**

</section>

**IN SHORT:** A QBR (quarterly business review) is a short meeting where you show a customer what you delivered against their goals and what comes next. An agent can do the arithmetic and the first draft. The renewal part starts about 90 days before the date, and a person makes every offer.

## Key facts

| Fact | Detail |
|---|---|
| What QBR stands for | Quarterly business review. The skill asks once for goals; without them, it says, it is a report, not a review |
| Renewal timing | **lowob**'s view is that the renewal conversation should start ninety days earlier ([**lowob**](https://lowob.com/research/the-renewal-conversation-should-start-ninety-days-earlier/)) |
| Customer success tools | Gainsight does not publish a price. Totango's price could not be verified, so **lowob** does not print one ([groundcontrol](https://lowob.com/research/ground-control/tools/)) |
| CRM and writing tools | HubSpot $20 a seat a month at list; Notion AI $20 a seat a month ([groundcontrol](https://lowob.com/research/ground-control/tools/)) |
| Claude | $20 a month, or $17 on annual billing ($200); Claude Code $20 a month ($17 annual) ([groundcontrol](https://lowob.com/research/ground-control/tools/)) |
| Locking the agent down | Pair `allowed_tools` with `permission_mode="dontAsk"`; `allowed_tools` alone does not limit `bypassPermissions` ([Claude Agent SDK permissions](https://code.claude.com/docs/en/agent-sdk/permissions)) |
| Human approval in n8n | n8n can pause an AI Agent before a chosen tool runs and ask a person to approve or deny ([n8n docs](https://docs.n8n.io/advanced-ai/human-in-the-loop-tools/)) |
| External sources | No vendor page was needed: a QBR is a practice, not a product. The facts here are **lowob**'s own pages, groundcontrol prices and the skill itself |

## Want this? Copy this skill

This skill writes a quarterly business review from the numbers you give it: a four-sentence summary, goals versus results with changes computed, wins, issues and fixes, next quarter's plan and an eight-slide outline. The added rules turn it into renewal prep, starting 90 days out.

```markdown
---
name: write-a-qbr
description: "Writes a quarterly business review (QBR) for a customer or internal account: one-paragraph executive summary, goals vs results with changes computed, wins, issues and what was done, value delivered, next quarter's plan with owners and dates, asks, and an eight-slide outline. Uses only the numbers supplied and shows the math. Use for customer success reviews, agency client reviews and account check-ins."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.1"
  source: https://lowob.com/research/ground-control/skills/write-a-qbr/
---
# Write a QBR

## Step 1: Inputs
Goals for the quarter, results (this quarter and last), wins, issues and fixes, usage or delivery data, next quarter's priorities, and what you need from the customer. Ask once for missing goals; without goals, it's a report, not a review.

## Step 2: Compute
For each metric: this quarter, last quarter, change (absolute and percent), and goal status (hit, close, missed). Show the formula once. Don't round in a way that changes the story.

## Step 3: Write
1. **Executive summary:** four sentences: headline result, the main reason, the main issue, the next-quarter focus.
2. **Goals vs results:** table.
3. **Wins:** three, each tied to a number or a concrete outcome.
4. **Issues and what we did:** honest, with what changed.
5. **Next quarter:** three priorities, each with an owner, date and measure.
6. **Asks:** what you need from them (access, decisions, introductions).
7. **Slide outline:** eight slides, one line each.

## Rules
- Only numbers from the inputs. Mark estimates.
- No spin: a missed goal is called missed, with the reason.
- Anonymize if asked: describe the customer by type and size.

## Added rules for this piece (renewal prep)
- Add a renewal block at the top: renewal date, contract value, who signs, and the days left. If the date is missing, ask once; do not guess.
- Add a risk list: usage down, a champion who left, an open issue older than 30 days, a missed goal. Each item cites the input line it came from.
- Add the asks for the renewal conversation: what you need from them, and what you can offer. Offers (discounts, terms) are written as "for a person to decide", never promised.
- Start the renewal workstream 90 days before the date; say which of the next three actions is due first.
- Never promise pricing or terms. A person decides and sends.
```

## Try it in 5 minutes

1. Add the skill. In the Claude app, save the block as `SKILL.md` inside a folder named `write-a-qbr`, zip the folder and upload it at Customize > Skills > + > Upload a skill (custom skills need code execution turned on). In Claude Code, save it as `.claude/skills/write-a-qbr/SKILL.md`. In ChatGPT, paste the block into the chat with your input.
2. Start a new chat and send the prompt below. It has a short sample, so you can watch the skill work before you use your own material.
3. Compare what you get with the next section, then swap in your own material.

```text
Write a QBR for Q4. Customer: a 30-location fitness chain (anonymize). We run their paid social and email.

Goals Q4: 1,800 new member sign-ups; cost per sign-up under $40; email revenue $90,000.
Results Q4: 2,050 sign-ups (Q3: 1,600); cost per sign-up $36 (Q3: $44); email revenue $82,000 (Q3: $75,000).
Wins: new-year campaign launched Dec 1; referral email added in October.
Issues: November email deliverability dip (fixed by Dec 2 after list cleanup).
Next: open 2 new locations' launch campaigns; test SMS; Q1 goal 2,400 sign-ups.
Ask: final dates for the new locations.
```

## What you should see

*Tested by **lowob** on December 20, 2026, on the library version of this skill (1.0), using this sample. The added rules in version 1.1 were not part of that run, so your own output may show them as extra lines or checks. Your wording will differ; the shape should not.*

**Before (the sample input)**

```text
Goals Q4: 1,800 sign-ups; cost per sign-up under $40; email revenue $90,000.
Results Q4: 2,050 sign-ups (Q3 1,600); $36 per sign-up (Q3 $44); email revenue $82,000 (Q3 $75,000).
Wins: new-year campaign Dec 1; referral email in October. Issue: November deliverability dip, fixed by Dec 2.
Next: 2 new location launches; SMS test; Q1 goal 2,400 sign-ups. Ask: new location dates.
```

**After (the skill's output)**

```text
Executive summary
Q4 beat the sign-up goal: 2,050 new members against 1,800, at $36 each against a $40 ceiling. The early new-year campaign and lower cost per sign-up drove most of the gain. Email revenue grew but missed its goal, held back by a November deliverability dip that was fixed by December 2. Q1 focuses on two new-location launches, an SMS test and 2,400 sign-ups.

Goals vs results (change = Q4 minus Q3; percent = change / Q3)
| Metric | Goal | Q4 | Q3 | Change | Status |
|---|---|---|---|---|---|
| New sign-ups | 1,800 | 2,050 | 1,600 | +450 (+28.1%) | Hit (+250 over goal) |
| Cost per sign-up | under $40 | $36 | $44 | -$8 (-18.2%) | Hit |
| Email revenue | $90,000 | $82,000 | $75,000 | +$7,000 (+9.3%) | Missed by $8,000 |

Wins
1. Sign-ups up 28.1% on Q3, 250 over goal.
2. Cost per sign-up down $8 to $36.
3. Referral email added in October, part of the email channel's +$7,000.

Issues and what we did
- November deliverability dip: list cleaned and the issue fixed by December 2. Likely the main reason email missed its goal. [check: confirm with November send data]

Next quarter
| Priority | Owner | Date | Measure |
|---|---|---|---|
| Launch campaigns for 2 new locations | agency | when dates confirmed | sign-ups per new location |
| SMS test | agency, with customer approval of the list and messages | by end of February [check] | sign-ups from SMS |
| 2,400 sign-ups | both | March 31 | sign-ups vs goal |

Asks
- Final opening dates for the two new locations.

Slide outline
1. Q4 in one line
2. Goals vs results
3. Sign-ups and cost per sign-up trend
4. Email revenue and the November dip
5. Wins
6. What we fixed
7. Q1 plan and owners
8. What we need from you
```

## Make it yours

- Add your QBR template's fixed slides and your logo rules.
- Paste last quarter's QBR so the "next quarter" commitments get checked against what happened.
- Run a humanizing pass (the library has a skill for it) on the summary before it goes to an executive.
- Add your contract and usage fields. The skill uses only the numbers supplied.
- Add your health signals: usage, tickets, champion changes.

## When it goes wrong

| What you see | What to do |
|---|---|
| Percent changes are wrong. | Ask it to show each calculation (change divided by last quarter). |
| It spins a missed goal as a win. | The rules say call it missed. Ask for the plain version. |
| Next-quarter dates are invented. | Dates it doesn't have are marked [check]. Fill them in. |
| A made-up proof point appears in the wins. | Rule: only numbers from the inputs; mark estimates. |

## What is a QBR for?

A QBR is for showing a customer that you did what you said, and agreeing what happens next. It is not a status report. If there are no goals, there is nothing to review, so it asks once for them. The review also sets up the renewal: **lowob**'s page on [the QBR that sells the renewal](https://lowob.com/research/the-qbr-that-sells-the-renewal/) makes that argument, and the [QBR template](https://lowob.com/research/qbr-template/) gives you the layout.

Visual: Numbers become a QBR and a renewal plan; a person makes the offer

1. Trigger: 90 days before renewal
2. Input: Goals, results, issues
3. Agent step: Compute the changes
4. Agent step: Write the QBR and risk list
5. Agent step: Outline eight slides
6. Person approves: A person decides offers
7. Output: Review sent by a person

## What do you give the agent?

Goals for the quarter, results for this quarter and last, wins, issues and fixes, usage or delivery data, next quarter's priorities and what you need from the customer. Nothing more. It uses only the numbers you supply and marks estimates. If you want the customer anonymized, say so and it describes them by type and size, as in the sample ("a 30-location fitness chain").

## How does it compute goals versus results?

For each metric it shows this quarter, last quarter, the change (absolute and percent) and a status: hit, close or missed. In the sample, sign-ups were 2,050 against a goal of 1,800 (up 28.1% on 1,600), cost per sign-up fell to $36 from $44 (a hit), and email revenue reached $82,000 against $90,000 (missed by $8,000, though up 9.3%). Percent is change divided by last quarter. Ask it to show the formula once so you can check it.

A missed goal is called missed, with the reason. If the executive summary spins it, push back.

## What goes in the renewal block?

Four things at the top of the page: the renewal date, the contract value, who signs and the days left. If the date is missing, the agent asks once and does not guess. Under that goes a risk list: usage down, a champion who left, an open issue older than 30 days, a missed goal. Each risk cites the input line it came from, so a reader can check it.

Visual: The QBR agent computes and drafts; it never promises terms

1. Model, used. Claude computes and writes.
2. Instructions, used. Library skill plus 5 added rules.
3. Skills, used. write-a-qbr v1.1.
4. Tools, used. Data in; deck outline out; no CRM write.
5. Memory, used. Last quarter's QBR.

## Why start 90 days out?

Because a renewal that starts at 90 days leaves room to fix a problem before the customer weighs it. **lowob** makes the longer case in [the renewal conversation should start ninety days earlier](https://lowob.com/research/the-renewal-conversation-should-start-ninety-days-earlier/), and [renewal season](https://lowob.com/research/renewal-season/) and [renewals and expansion](https://lowob.com/research/renewals-and-expansion/) cover the wider series. The 90-day rule in the added rules means the agent names which of the next three actions is due first. It doesn't build a day-by-day calendar, so add your own milestones.

## What must the agent never promise?

Price, discounts and terms. The skill lists the asks for the renewal conversation, what you need from them and what you could offer, and writes every offer as "for a person to decide". A person decides and sends. At Quillmoor, **lowob**'s example company of 12 people, the 2 client-delivery people run QBRs for their top accounts, and the founders approve any renewal offer.

Visual: Computing and drafting are automatic; offers and sending are a person

1. Runs alone: Compute changes: Arithmetic
2. Runs alone: Write the review: Draft
3. Needs a person: Make a discount or term offer: Founder
4. Needs a person: Send the review: Account owner
5. Never: Promise price or terms: Commercial
6. Never: Invent a result: Rule
7. Rule: Only numbers from the inputs.

## How does the review become eight slides?

It ends with a one-line-per-slide outline. In the sample the eight slides are: Q4 in one line, goals versus results, the sign-up and cost trend, email revenue and the November dip, wins, what **lowob** fixed, the Q1 plan and owners, and what **lowob** need from you. You build the deck, or paste the outline into a deck tool. For where agents fit around customer success more broadly, see [AI agents in customer success and account management](https://lowob.com/research/ai-agents-in-customer-success-and-account-management/).

## What we'd do this week

1. Pick one account with a renewal in the next quarter and find its renewal date.
2. Gather goals, this quarter's and last quarter's results, wins and issues in one message.
3. Run the skill and check two percentages by hand.
4. Read the risk list with the account owner and add what the agent can't know.
5. Write your offers down yourself. Let the agent list options, not decide them.

Want a QBR and renewal routine for your accounts? **lowob** SYNAPSE engagements are starting from a fixed scope. [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### What does QBR stand for?

Quarterly business review.

### When should renewal prep start?

About 90 days before the renewal date, according to **lowob**'s renewal page. The skill's renewal rules use the same 90 days.

### Can the agent offer a discount?

No. It lists options for a person to decide, and a person sends anything to the customer.

### Can it write to my CRM?

Not in this design. Data goes in and a deck outline comes out. There is no CRM write.

## Sources

- [QBR template](https://lowob.com/research/qbr-template/)
- [The QBR that sells the renewal](https://lowob.com/research/the-qbr-that-sells-the-renewal/)
- [The renewal conversation should start ninety days earlier](https://lowob.com/research/the-renewal-conversation-should-start-ninety-days-earlier/)
- [Renewal season](https://lowob.com/research/renewal-season/)
- [Renewals and expansion](https://lowob.com/research/renewals-and-expansion/)
- [AI agents in customer success and account management](https://lowob.com/research/ai-agents-in-customer-success-and-account-management/)
- [Claude Agent SDK permissions](https://code.claude.com/docs/en/agent-sdk/permissions)
- [n8n human-in-the-loop tools](https://docs.n8n.io/advanced-ai/human-in-the-loop-tools/)
- [groundcontrol tools](https://lowob.com/research/ground-control/tools/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [QBR Template (Free, With Example)](https://lowob.com/research/qbr-template/)
- [The QBR That Sells the Renewal](https://lowob.com/research/the-qbr-that-sells-the-renewal/)
- [Renewals and Expansion](https://lowob.com/research/renewals-and-expansion/)
- [The Renewal Conversation Should Start Ninety Days Earlier](https://lowob.com/research/the-renewal-conversation-should-start-ninety-days-earlier/)
- [Renewal Season: How Nimble Software Is Taking Apart the Enterprise Stack](https://lowob.com/research/renewal-season/)
- [AI Agents in Customer Success and Account Management](https://lowob.com/research/ai-agents-in-customer-success-and-account-management/)
