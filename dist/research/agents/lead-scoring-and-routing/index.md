# How to score and route inbound leads with an agent

Source: https://lowob.com/research/agents/lead-scoring-and-routing/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Revenue

> Summary: Score leads on fit and engagement separately, show the points, pick an owner and keep a person in charge of the CRM. A free skill and a tested sample.

<section id="answer">

**To score and route leads with an agent, write a points table for fit and for engagement, let the agent apply it to each lead and show every rule that fired, set tiers and owners, and have a person confirm before the CRM is updated. Score the two separately: who the lead is (fit) and what they did (engagement). A high engagement score never rescues a lead whose fit is negative.**

</section>

**IN SHORT:** Lead scoring is arithmetic, and the arithmetic should be visible. Fit points say whether they look like your customers. Engagement points say whether they're acting like buyers. The skill adds both, shows each rule, picks a tier and an owner, and writes "missing" where the record is silent instead of guessing.

## Want this? Copy this skill

This skill scores a lead on fit and on engagement separately, shows every rule that fired, assigns a tier and an owner, and lists what is missing. It never guesses a field. A person confirms before the CRM is updated, and a low tier is never deleted or rejected.

```markdown
---
name: lead-score-and-route
description: "Scores an inbound lead on fit and on engagement separately, shows the points for each rule, assigns a tier (A, B or C) and an owner from your routing table, and lists what is missing. Uses only what the record states and never guesses. Proposes scores and routes; a person confirms before anything is written to the CRM, and a tier C lead is never deleted or rejected. Use for form leads, demo requests and event lists."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
---
# Score and route a lead

## The scoring table (edit these points)
**Fit (what they are):**
- Company size 10 to 200 people: +20; over 200: +10; under 10: +5
- Target industry (set yours): +20
- Job title is a decision maker (founder, head of, director, VP): +20; manager: +10
- Business email domain (not a free mail address): +10
- Country you serve: +10
- Competitor or student: -30

**Engagement (what they did):**
- Asked for a demo or a quote: +40
- Visited the pricing page: +15
- Opened 3 or more emails in 14 days: +10
- Downloaded a guide: +5
- No activity in 90 days: -20

## Tiers and routing
Tier A: fit 50 or more and engagement 30 or more. Owner: sales lead, same day.
Tier B: fit 50 or more, or engagement 30 or more. Owner: sales, within 2 days.
Tier C: everything else, and any lead whose fit score is below 0, whatever its engagement. Owner: nurture list. A person confirms before a lead is marked unqualified.

## Steps
1. Score fit and engagement separately. Show every rule that fired and its points. A field that is blank earns no points and goes into "Missing info". Never guess size, title or industry.
2. Add up, assign the tier, name the owner.
3. Write one line: why this tier.

## Output
For each lead: Fit score and rules / Engagement score and rules / Tier / Owner / Missing info / Why.
End: "Proposed only. A person confirms each score and route before the CRM is updated."
```

## Try it in 5 minutes

**Install it once.** In the Claude app, save the block as `SKILL.md` inside a folder named `lead-score-and-route`, ZIP the folder and upload it at Customize > Skills > + > "Upload a skill" (code execution needs to be on; see [Anthropic's skills article](https://support.claude.com/en/articles/12512180)). In Claude Code, save it to `.claude/skills/lead-score-and-route/SKILL.md` for one project or `~/.claude/skills/lead-score-and-route/SKILL.md` for all projects, then type `/lead-score-and-route` ([Claude Code docs](https://code.claude.com/docs/en/skills)). In ChatGPT, paste the block with your input, or ask it to build you a skill from the text ([OpenAI](https://openai.com/academy/skills)). Which plans can add custom skills isn't confirmed for every app, so check yours.

Your first message: "Score and route these three leads." Then paste the sample below.

```text
1. Priya N., Head of Growth, 45-person software company (target industry), business email, UK (served). Asked for a demo. Visited pricing.
2. Tom R., Marketing Manager, 400-person company (target industry), business email, UK. Opened 4 emails in 14 days. Downloaded a guide.
3. A student, gmail address, no company, UK. Asked for a demo. Visited pricing.
```

## What you should see

Tested by **lowob** on December 20, 2026, following the skill text exactly. Your wording will differ. The shape shouldn't.

```text
1. Priya N.
   Fit 80: size 10-200 +20, target industry +20, head-of title +20, business email +10, country +10
   Engagement 55: demo +40, pricing +15
   Tier A | Owner: sales lead, same day
   Missing info: none | Why: strong fit and asked for a demo.
2. Tom R.
   Fit 60: size over 200 +10, target industry +20, manager +10, business email +10, country +10
   Engagement 15: 3+ opens +10, guide +5
   Tier B (fit 50 or more) | Owner: sales, within 2 days
   Missing info: none | Why: good fit, low engagement; nurture toward a demo.
3. Student
   Fit -20: free mail 0, country +10, student -30; size, industry, title not given (0, missing)
   Engagement 55: demo +40, pricing +15
   Tier C (fit below 0, whatever the engagement) | Owner: nurture list; a person confirms before it is marked unqualified
   Missing info: company, title, industry | Why: a student asking for a demo, not a buyer.

Proposed only. A person confirms each score and route before the CRM is updated.
```

Check the arithmetic yourself: for Priya, 20 + 20 + 20 + 10 + 10 = 80. For Tom, 10 + 20 + 10 + 10 + 10 = 60. The third lead has high engagement and negative fit, and the tier rule keeps it out of the sales queue without deleting it.

## Make it yours

1. **The points.** Write your own fit and engagement rules. These are **lowob** defaults, not benchmarks.
2. **Tier thresholds.** 50 and 30 are placeholders. Set them from your last 50 won and lost deals.
3. **Owners.** Use job titles, and set the response times.
4. **Engagement events.** Use the events your CRM actually records.

## When it goes wrong

- **The agent invents company size or industry.** The rule is that a blank field means no points and goes to Missing info.
- **Everything becomes tier A.** Your thresholds are too low. Raise them after checking last quarter's wins.
- **A tier C lead is rejected automatically.** The skill only proposes. A person confirms.

## Key facts

| Fact | Detail |
|---|---|
| HubSpot lead scoring | Has fit scores (job title, size) and engagement scores (form fills, opens), plus combined scores; needs Marketing Hub or Sales Hub Professional or Enterprise ([HubSpot](https://knowledge.hubspot.com/scoring/understand-the-lead-scoring-tool)) |
| HubSpot AI scores | Need at least 50 contacts (25 converted, 25 not) and Marketing Hub Enterprise; engagement can decay over 1, 3, 6 or 12 months ([HubSpot](https://knowledge.hubspot.com/scoring/understand-the-lead-scoring-tool)) |
| CRM list prices | HubSpot $20 a seat a month at list; Pipedrive $14 a seat a month billed annually; Salesforce $25 a user a month; Attio $50 a month with one seat; Close $35 a user a month billed yearly ([groundcontrol](https://lowob.com/research/ground-control/prices/)) |
| Human approval | n8n can pause an AI Agent before a chosen tool runs and ask a person to approve or deny ([n8n docs](https://docs.n8n.io/advanced-ai/human-in-the-loop-tools/)) |
| Locking the tool list | In the Claude Agent SDK, pair `allowed_tools` with `permission_mode="dontAsk"` ([Claude docs](https://code.claude.com/docs/en/agent-sdk/permissions)) |

## Why are fit and engagement different scores?

Because they answer different questions, and one number hides which one you're looking at. Fit is who they are: company size, industry, title, email domain, country. Engagement is what they did: asked for a demo, visited pricing, opened emails. A student who asks for a demo has plenty of engagement and no fit. Adding the two together would send that student to your sales team. Keeping them apart lets you see why.

HubSpot's lead scoring tool makes the same split, with fit scores and engagement scores plus combined scores. If you want the concept behind this, see [what is lead scoring](https://lowob.com/research/what-is-lead-scoring/) and [lead scoring vs account scoring](https://lowob.com/research/lead-scoring-vs-account-scoring/).

## How do you write your points table?

Start from the skill's table and change the numbers. Every number below is a **lowob** default for a small team, not an industry benchmark.

| Fit (what they are) | Points |
|---|---|
| Company size 10 to 200 people | +20 |
| Company size over 200 / under 10 | +10 / +5 |
| Target industry (you set it) | +20 |
| Decision-maker title (founder, head of, director, VP) | +20 |
| Manager title | +10 |
| Business email domain | +10 |
| A country you serve | +10 |
| Competitor or student | -30 |

| Engagement (what they did) | Points |
|---|---|
| Asked for a demo or a quote | +40 |
| Visited the pricing page | +15 |
| Opened 3 or more emails in 14 days | +10 |
| Downloaded a guide | +5 |
| No activity in 90 days | -20 |

Visual: A lead is scored on fit and engagement, routed, and confirmed by a person

1. Trigger: New lead
2. Input: Lead record
3. Agent step: Score fit
4. Agent step: Score engagement
5. Agent step: Assign tier and owner
6. Person approves: Sales lead confirms
7. Output: CRM updated by a person

## How do tiers and owners work?

| Tier | Rule | Owner |
|---|---|---|
| A | Fit 50 or more and engagement 30 or more | Sales lead, same day |
| B | Fit 50 or more, or engagement 30 or more | Sales, within 2 days |
| C | Everything else, and any lead with fit below 0 | Nurture list |

A person confirms before a lead is marked unqualified. At Quillmoor, a made-up 12-person firm, the three salespeople get the A leads the same day, B leads wait two days, and C leads go to nurture. The sales lead reviews every Friday.

## What must the agent never guess?

Size, title, industry, country or anything else the record doesn't state. A blank field earns no points and goes into Missing info. That's the line that stops a scoring agent from quietly inventing the details that make a lead look good. In the sample, the student's record listed no company, title or industry, and the skill said so.

Visual: The scoring agent applies a table and writes nothing

1. Model, used. Claude applies the table.
2. Instructions, used. The skill with editable points.
3. Skills, used. lead-score-and-route.
4. Tools, used. CRM export or webhook in; no CRM write.
5. Memory, not used

## How do you test the table on past deals?

Score your last 50 won and lost deals with the table, then count how many of the wins landed in tier A or B. If wins are scattered through tier C, change the points before you use the table on live leads. **lowob** hasn't run that test for this page, and you'll need a CRM export to do it. The 50 and 30 thresholds are placeholders until you have.

## Where does it run?

Anywhere you can paste a record. Feed it a CRM export or a webhook payload, and keep it read-only: the agent proposes and a person writes to the CRM. HubSpot's own scoring is the built-in route if you're on a Professional or Enterprise plan. Those plans cost more than the $20 a seat list price, and that isn't in groundcontrol yet, so no figure is printed. A sheet is enough to start. **lowob**'s tool pages cover [HubSpot](https://lowob.com/synapse/tools/hubspot/) and the wider [CRM stack](https://lowob.com/synapse/stack/crm/).

Visual: The agent scores; a person decides and records

1. Runs alone: Apply the table: Arithmetic
2. Runs alone: List missing info: Text
3. Needs a person: Confirm the tier: Sales lead
4. Needs a person: Update the CRM: Sales lead
5. Needs a person: Mark unqualified: Sales lead
6. Never: Guess size or industry: Invented data
7. Never: Delete a lead: Irreversible
8. Rule: Blank means zero points and "missing".

## When is AI scoring worth it?

When you have a table you trust and enough leads that applying it by hand takes real time. Before that, a spreadsheet is fine. **lowob** would rather see the points and the rule that fired than one unexplained number. HubSpot's AI-built scores, for instance, need at least 50 contacts, 25 converted and 25 not, so a small team may not reach that. For how to decide on a pilot, see [picking a sales workflow agent pilot](https://lowob.com/research/pick-sales-workflow-agent-pilot/).

## What we'd do

1. Copy the points table and change each number to fit your business.
2. Run the skill on the three sample leads, then on ten real ones.
3. Check the arithmetic on two of them by hand.
4. Pull your last 50 won and lost deals and test the thresholds.
5. Name who confirms, and by when, for each tier.

## Common questions

### Does HubSpot do this?

Yes, with Marketing Hub or Sales Hub Professional or Enterprise. Its AI scores need at least 50 contacts, 25 converted and 25 not (HubSpot docs).

### What is a good threshold?

Set it from your own past wins. The skill's 50 and 30 are placeholders.

### Should low scores be deleted?

No. Send them to nurture, and let a person decide.

## Sources

- [HubSpot, understand the lead scoring tool](https://knowledge.hubspot.com/scoring/understand-the-lead-scoring-tool)
- [n8n, human-in-the-loop tools](https://docs.n8n.io/advanced-ai/human-in-the-loop-tools/)
- [Claude Agent SDK, permissions](https://code.claude.com/docs/en/agent-sdk/permissions)
- [groundcontrol prices](https://lowob.com/research/ground-control/prices/)
- Related on **lowob**: [what is lead scoring](https://lowob.com/research/what-is-lead-scoring/), [lead scoring vs account scoring](https://lowob.com/research/lead-scoring-vs-account-scoring/), [CRM stack](https://lowob.com/synapse/stack/crm/), [HubSpot](https://lowob.com/synapse/tools/hubspot/), [pick a sales workflow agent pilot](https://lowob.com/research/pick-sales-workflow-agent-pilot/)

Want a scoring and routing setup that fits your team? **lowob** SYNAPSE engagements start from a fixed scope. [Book **lowob** SYNAPSE](/contact/?offer=synapse).

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [What Is Lead Scoring?](https://lowob.com/research/what-is-lead-scoring/)
- [Lead Scoring vs Account Scoring](https://lowob.com/research/lead-scoring-vs-account-scoring/)
- [The Best CRMs for 2027](https://lowob.com/synapse/stack/crm/)
- [HubSpot Review (2027)](https://lowob.com/synapse/tools/hubspot/)
- [How to Pick One Sales Workflow for an AI Agent Pilot](https://lowob.com/research/pick-sales-workflow-agent-pilot/)
