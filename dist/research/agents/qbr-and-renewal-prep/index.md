# How to prepare a QBR and a renewal with an agent

Source: https://lowob.com/research/agents/qbr-and-renewal-prep/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Revenue

> Summary: Write a quarterly business review from your numbers, add a renewal risk list and start 90 days out. It never promises price or terms. Free skill.

**To prepare a QBR with an agent, give it your goals, this quarter's and last quarter's results and your issues and priorities, let it compute the changes and write the review, then add a renewal block with the date, the risks and the asks. Any offer is yours to decide, and the agent never promises price or terms.**

**IN SHORT:** A QBR (quarterly business review) is a short meeting where you show a customer what you delivered against their goals and what comes next. An agent can do the arithmetic and the first draft. The renewal part starts about 90 days before the date, and every offer is made by a person.

## Key facts

| Fact | Detail |
| --- | --- |
| What QBR stands for | Quarterly business review. The skill asks once for goals; without them, it says, it is a report, not a review |
| Renewal timing | **lowob**'s view is that the renewal conversation should start ninety days earlier ([**lowob**](https://lowob.com/research/the-renewal-conversation-should-start-ninety-days-earlier/)) |
| Customer success tools | Gainsight does not publish a price. Totango is now Odie, which lists starting prices of $500 a month for its Knowledge Engine and $1,500 a month for its Customer Operating System, with a one-year minimum ([groundcontrol](https://lowob.com/research/ground-control/tools/)) |
| CRM and writing tools | HubSpot Starter is $20 a seat a month at list. Notion AI comes with Notion's Business plan at $20 a seat a month on yearly billing ([groundcontrol](https://lowob.com/research/ground-control/tools/)) |
| Claude | Free plan with usage limits, then $20 a month, or $17 on annual billing ($200); Claude Code $20 a month ($17 annual) ([groundcontrol](https://lowob.com/research/ground-control/tools/)) |
| Locking the agent down | Pair `allowed_tools` with `permission_mode="dontAsk"`; `allowed_tools` alone does not limit `bypassPermissions` ([Claude Agent SDK permissions](https://code.claude.com/docs/en/agent-sdk/permissions)) |
| Human approval in n8n | n8n can pause an AI Agent before a chosen tool runs and ask a person to approve or deny ([n8n docs](https://docs.n8n.io/advanced-ai/human-in-the-loop-tools/)) |
| Where the facts come from | A QBR is a practice and not a product, so most of this page rests on **lowob**'s own pages and the skill itself. Prices are from groundcontrol, and the two rows on permissions and approvals link to the vendors' docs |

## Want this? Copy this skill

Give this skill your numbers and it writes a quarterly business review with a four-sentence summary, goals versus results with the changes computed, wins, issues and fixes, next quarter's plan and an eight-slide outline. The added rules turn it into renewal prep, starting 90 days out.

```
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

1. Add the skill. In the Claude app, save the block as `SKILL.md` inside a folder named `write-a-qbr`, zip the folder and upload it under Plugins > Add > Upload plugin, or, if your sidebar still says Customize, at Customize > Skills > + > Create skill > Upload a skill (custom skills need code execution turned on). In Claude Code, save it as `.claude/skills/write-a-qbr/SKILL.md`. In ChatGPT, paste the block into the chat with your input.
2. Start a new chat and send the prompt below. It has a short sample, so you can watch the skill work before you use your own material.
3. Compare what you get with the next section, then swap in your own material.

```
Write a QBR for Q4. Customer: a 30-location fitness chain (anonymize). We run their paid social and email.

Goals Q4: 1,800 new member sign-ups; cost per sign-up under $40; email revenue $90,000.
Results Q4: 2,050 sign-ups (Q3: 1,600); cost per sign-up $36 (Q3: $44); email revenue $82,000 (Q3: $75,000).
Wins: new-year campaign launched Dec 1; referral email added in October.
Issues: November email deliverability dip (fixed by Dec 2 after list cleanup).
Next: open 2 new locations' launch campaigns; test SMS; Q1 goal 2,400 sign-ups.
Ask: final dates for the new locations.
```

## What you should see

Tested by **lowob** on December 20, 2026, on the library version of this skill (1.0), using this sample. The added rules in version 1.1 weren't part of that run, so your own output may show them as extra lines or checks. Your wording will differ, but the shape shouldn't.

**Before (the sample input)**

```
Goals Q4: 1,800 sign-ups; cost per sign-up under $40; email revenue $90,000.
Results Q4: 2,050 sign-ups (Q3 1,600); $36 per sign-up (Q3 $44); email revenue $82,000 (Q3 $75,000).
Wins: new-year campaign Dec 1; referral email in October. Issue: November deliverability dip, fixed by Dec 2.
Next: 2 new location launches; SMS test; Q1 goal 2,400 sign-ups. Ask: new location dates.
```

**After (the skill's output)**

```
Executive summary
Q4 beat the sign-up goal: 2,050 new members against 1,800, at $36 each against a $40 ceiling. The new-year campaign launched December 1 may have helped [check]. Email revenue grew but missed its goal, likely held back by a November deliverability dip that was fixed by December 2 [check]. Q1 focuses on two new-location launches, an SMS test and 2,400 sign-ups.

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
| --- | --- |
| Percent changes are wrong. | Ask it to show each calculation (change divided by last quarter). |
| It spins a missed goal as a win. | The rules say call it missed. Ask for the plain version. |
| Next-quarter dates are invented. | Dates it doesn't have are marked [check]. Fill them in. |
| A made-up proof point appears in the wins. | Rule: only numbers from the inputs; mark estimates. |

## What is a QBR for?

A QBR is for showing a customer that you did what you said, and agreeing what happens next, which makes it a different thing from a status report. If there are no goals there's nothing to review, so the skill asks once for them. The review also sets up the renewal. **lowob**'s page on [the QBR that sells the renewal](https://lowob.com/research/the-qbr-that-sells-the-renewal/) makes that argument, and the [QBR template](https://lowob.com/research/qbr-template/) gives you the layout.

![Numbers become a QBR and a renewal plan; a person makes the offer. Steps: 90 days before renewal; Goals, results, issues; Compute the changes; Write the QBR and risk list; Outline eight slides; A person decides offers; Review sent by a person.](https://lowob.com/assets/agents/qbr-and-renewal-prep-1.svg)

Compute, write, then a person decides.

Text version of this visual

1. Trigger: 90 days before renewal
2. Input: Goals, results, issues
3. Agent step: Compute the changes
4. Agent step: Write the QBR and risk list
5. Agent step: Outline eight slides
6. Person approves: A person decides offers
7. Output: Review sent by a person

## What do you give the agent?

Give the agent your goals for the quarter, results for this quarter and last, wins, issues and fixes, usage or delivery data, next quarter's priorities and what you need from the customer. For the renewal block it also needs the renewal date, the notice date, the contract value and who signs, which the sample leaves out. It uses only the numbers you supply and marks estimates, and if you want the customer anonymized, say so and it describes them by type and size, as in the sample ("a 30-location fitness chain").

## How does it compute goals versus results?

For each metric it shows this quarter, last quarter, the change (absolute and percent) and a status: hit, close or missed. In the sample, sign-ups were 2,050 against a goal of 1,800 (up 28.1% on 1,600), cost per sign-up fell to $36 from $44 (a hit), and email revenue reached $82,000 against $90,000 (missed by $8,000, though up 9.3%). Percent is change divided by last quarter. Ask it to show the formula once so you can check it.

A goal you missed gets called missed, with the reason. If the executive summary tries to spin it, push back.

## What goes in the renewal block?

The renewal block puts four things at the top of the page: the renewal date, the contract value, who signs and the days left. If the date is missing, the agent asks once and doesn't guess. Under that goes a risk list: usage down, a champion who left, an open issue older than 30 days, a missed goal. Each risk cites the input line it came from, so a reader can check it.

![The QBR agent computes and drafts; it never promises terms. The five parts of an agent and which ones are used here.](https://lowob.com/assets/agents/qbr-and-renewal-prep-2.svg)

The QBR agent computes and drafts; it never promises terms

Text version of this visual

1. Model, used. Claude computes and writes.
2. Instructions, used. Library skill plus 5 added rules.
3. Skills, used. write-a-qbr v1.1.
4. Tools, used. Data in; deck outline out; no CRM write.
5. Memory, used. Last quarter's QBR.

## Why start 90 days out?

You start 90 days out because that leaves room to fix a problem before the customer weighs it. **lowob** makes the longer case in [the renewal conversation should start ninety days earlier](https://lowob.com/research/the-renewal-conversation-should-start-ninety-days-earlier/), and [renewal season](https://lowob.com/research/renewal-season/) and [renewals and expansion](https://lowob.com/research/renewals-and-expansion/) cover the wider series. Under the 90-day rule in the added rules, the agent names which of the next three actions is due first, but it doesn't build a day-by-day calendar, so add your own milestones.

Check the contract's notice date before you count back, because the customer may have to decide well before the renewal itself. [**lowob**'s renewal guide](https://lowob.com/research/the-renewal-conversation-should-start-ninety-days-earlier/) works backward from the notice date and treats ninety days as shorthand. Say a contract renews on June 30, 2027 with 60 days' notice, which makes the notice date May 1. Ninety days before the renewal is April 1, and that leaves you 30 days to fix anything. Ninety days before the notice date is January 31, and that leaves you the full stretch. The skill only asks for the renewal date, so give it the notice date too and tell it which one to count from.

## What must the agent never promise?

The agent must never promise price, discounts or terms. The skill lists the asks for the renewal conversation, what you need from them and what you could offer, and it writes every offer as "for a person to decide". A person decides and sends. At Quillmoor, **lowob**'s example company of 12 people, the 2 client-delivery people run QBRs for their top accounts, and the founders approve any renewal offer.

![Computing and drafting are automatic; offers and sending are a person. What runs alone, what needs a person, and what is never done.](https://lowob.com/assets/agents/qbr-and-renewal-prep-4.svg)

A missed goal is called missed.

Text version of this visual

1. Runs alone: Compute changes: Arithmetic
2. Runs alone: Write the review: Draft
3. Needs a person: Make a discount or term offer: Founder
4. Needs a person: Send the review: Account owner
5. Never: Promise price or terms: Commercial
6. Never: Invent a result: Rule
7. Rule: Only numbers from the inputs.

## How does the review become eight slides?

The review ends with an outline that has one line per slide. In the sample the eight slides are: Q4 in one line, goals versus results, the sign-up and cost trend, email revenue and the November dip, wins, what we fixed, the Q1 plan and owners, and what we need from you. You build the deck from there, or paste the outline into a deck tool. For where agents fit around customer success more broadly, see [AI agents in customer success and account management](https://lowob.com/research/ai-agents-in-customer-success-and-account-management/).

## What lowob would do this week

1. Pick one account that renews in the next two quarters, and find its renewal date and notice date in the contract.
2. Gather goals, this quarter's and last quarter's results, wins, issues, the contract value and who signs in one message.
3. Run the skill and check two percentages by hand.
4. Read the risk list with the account owner and add what the agent can't know.
5. Write your offers down yourself, and let the agent list options without deciding them.

Want a QBR and renewal routine for your accounts? **lowob** SYNAPSE engagements start from a fixed scope. [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### What does QBR stand for?

QBR stands for quarterly business review, a short meeting where you show a customer what you delivered against their goals and what comes next.

### When should renewal prep start?

About 90 days before the renewal date, which is what the skill's renewal rules use. If the contract has an earlier notice date, count back from that instead, as [**lowob**'s renewal guide](https://lowob.com/research/the-renewal-conversation-should-start-ninety-days-earlier/) does.

### Can the agent offer a discount?

No. It lists options for a person to decide, and a person sends anything to the customer.

### Can it write to my CRM?

Not in this design. Data goes in and a deck outline comes out, with no CRM write.

In this series · **lowob** AGENTS · Module 5: Commercial agents

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [How to triage your inbox with an agent that drafts but never sends](https://lowob.com/research/agents/inbox-triage/) Commercial agents
- [How to score and route inbound leads with an agent](https://lowob.com/research/agents/lead-scoring-and-routing/) Commercial agents
- [How to research a prospect with an agent](https://lowob.com/research/agents/ai-prospect-research/) Commercial agents
- [How to write outreach emails with an agent while a person approves each one](https://lowob.com/research/agents/outreach-drafts-with-approval/) Commercial agents
- [How to get a meeting prep brief before every call](https://lowob.com/research/agents/meeting-prep-brief/) Commercial agents
- [How to turn call notes into CRM updates without typing them in](https://lowob.com/research/agents/call-notes-to-crm-updates/) Commercial agents
- [How to keep CRM data clean with an agent](https://lowob.com/research/agents/crm-hygiene-agent/) Commercial agents
- [How to watch competitor pricing pages with an agent](https://lowob.com/research/agents/competitor-pricing-watch/) Commercial agents
- [How to get a weekly ad performance summary from an agent](https://lowob.com/research/agents/ad-performance-summary/) Commercial agents
- [How to turn a campaign brief into ad variants that fit each platform](https://lowob.com/research/agents/campaign-brief-to-ad-variants/) Commercial agents
- [How to triage support tickets and draft replies with an agent](https://lowob.com/research/agents/support-triage-and-reply-drafts/) Commercial agents
- [How to moderate a community and keep an FAQ current with an agent](https://lowob.com/research/agents/community-moderation-and-faq/) Commercial agents

## Next move

Look up the renewal date and the notice date for every account that renews in the next two quarters, because the notice date is the one that's easy to miss. Run the skill on whichever comes first, and bring its risk list to a call before you decide on an offer.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-qbr-and-renewal-prep) Starts with a free one-hour consultation.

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

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). How to prepare a QBR and a renewal with an agent. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/qbr-and-renewal-prep/](https://lowob.com/research/agents/qbr-and-renewal-prep/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added what the renewal block needs from you, and moved the account to pick to one renewing in the next two quarters so there's time before the notice date.
- December 23, 2026: Added how a contract's notice date changes the 90-day count, named the two Odie products behind the prices, and updated the steps for adding a skill in the Claude app.
- December 20, 2026: First published.
