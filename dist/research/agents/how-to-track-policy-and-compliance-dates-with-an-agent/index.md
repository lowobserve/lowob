# How to track policy and compliance dates with an AI agent (without invented deadlines)

Source: https://lowob.com/research/agents/how-to-track-policy-and-compliance-dates-with-an-agent/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: Copy a skill that turns rule text into a dated tracker with owners and reminders, and writes "date not shown" instead of inventing a deadline.

**To track compliance dates with an AI agent, paste the source text for each rule, have the agent copy the exact wording that states the date, add an owner and reminders, and write "date not shown" whenever the text gives no date. The agent never works a date out from memory, and a person confirms each date at the source. To find out what applies to you, get an adviser to confirm it. This is general information, not legal advice.**

**IN SHORT:** A tracker is only useful if every date in it is real. So this skill, which is a set of written instructions your AI assistant follows, makes the agent copy each date from the text you paste. If there's no date in the text, it says so and puts the item on a list for a person.

## Key facts

| Fact | Detail |
| --- | --- |
| A skill is a folder with a SKILL.md file | YAML front matter followed by Markdown ([Agent Skills spec](https://agentskills.io/specification)) |
| Where it goes in Claude Code | `~/.claude/skills/<name>/SKILL.md` or `.claude/skills/<name>/SKILL.md` ([Claude Code docs](https://code.claude.com/docs/en/skills)) |
| Where it goes on claude.ai | ZIP the folder and upload under Plugins (Add, then Upload plugin), or Customize > Skills if your sidebar still shows Customize; code execution must be on ([Claude help](https://support.claude.com/en/articles/12512180)) |
| California ADMT rules (automated decision-making technology) | Businesses already using it for significant decisions must comply by January 1, 2027 ([California Privacy Protection Agency](https://www.cppa.ca.gov/announcements/2025/20250923.html); [rule text, section 7200](https://cppa.ca.gov/regulations/pdf/ccpa_updates_cyber_risk_admt_appr_text.pdf)) |
| EU AI Act, Annex III high-risk obligations (including recruitment) | Date shown in **lowob**'s regulation data: 2027-12-02 ([groundcontrol regulation](https://lowob.com/research/ground-control/regulation/)) |
| First lawsuit by the DOJ AI Litigation Task Force | "Not yet dated": **lowob**'s regulation data has no date for one ([groundcontrol regulation](https://lowob.com/research/ground-control/regulation/)) |
| Reminder arithmetic | From 2026-12-20, 2027-01-01 is 12 days away and 2027-12-02 is 347 days away (**lowob** calculation, checked by hand) |
| What was checked | The California date, against the agency's announcement and rule text. The EU and DOJ rows come from **lowob**'s regulation data. Confirm every date at its source |
| Claude | $20 a month or $17 on annual billing ($200) ([groundcontrol](https://lowob.com/research/ground-control/tools/)) |
| Notion; Airtable | Notion: $10 a seat a month, billed yearly ($12 monthly). Airtable: $20 per editor a month billed annually ($24 monthly) ([Notion](https://lowob.com/cortex/tools/notion/), [Airtable](https://lowob.com/synapse/tools/airtable/)) |

## Copy the skill and run it

### Want this? Copy this skill

This skill is for when you want a dated tracker built from the rule, policy or contract text you paste in, with the exact wording, who it applies to, one action, an owner and reminders. If the text states no date, the agent writes "date not shown" and never works one out. It's not legal advice.

```
---
name: compliance-date-tracker
description: Turns pasted text about laws, rules, policies, licenses or contracts into a dated tracker with the exact source wording, who it applies to, an owner, reminder dates and a status. Never invents or infers a date; anything the pasted source does not state is marked "date not shown". Use when the user asks for a compliance calendar, a deadline list, or what is due this quarter. Never files, signs or submits anything. Not legal advice.
---

# Compliance date tracker

## Input
One or more items. For each: a name and the source text (pasted from the regulator, the contract or the policy), plus its URL if known. Ask for today's date if it is not given.

## Steps
1. For each item, find the date or dates the pasted text states. Write each as YYYY-MM-DD. If the text states no date, write "date not shown". Never work out a date from memory.
2. Copy the exact short phrase that states the date (under 15 words) into "Source says".
3. Write who it applies to, in one line, using the text's own words.
4. Write what to do before the date, as one short action. Do not tell the user what the law means; say what to check or prepare.
5. Owner: use the person or role the user named. If none, write "unassigned".
6. Reminder dates: 30, 14 and 7 days before the date. Mark any that are already in the past as "passed".
7. Status: `upcoming`, `passed`, `date not shown`, or `sources disagree` (if two items give different dates for the same thing, list both).

## Output
A table sorted by date, passed items last:
`| Date | Days left | Item | Source says | Applies to | Action | Owner | Reminders |`
Then three lists: **Needs a person** (every `date not shown`, `sources disagree` and `unassigned`), **Due in the next 30 days**, and **Check with the source or an adviser** (every row, because this is not legal advice).

## Rules
- Never mark a date as confirmed unless the pasted text states it.
- Never file, sign, submit or send anything. A person confirms each date at the source.
- Keep the user's wording for names and rules. Do not summarize a rule's meaning beyond the one-line action.
```

It was written for this guide, and its file passed the standard format check for skills. It also follows the same rule as **lowob**'s own regulation data, which is no date unless a source states it.

### Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `compliance-date-tracker`, ZIP the folder, and upload it under Plugins (Add, then Upload plugin), or Customize > Skills if your sidebar still shows Customize ([Claude help](https://support.claude.com/en/articles/12512180)). This needs code execution turned on. Menu names move, so check the current help article.
- **Claude Code:** save it to `.claude/skills/compliance-date-tracker/SKILL.md` in a project, or `~/.claude/skills/compliance-date-tracker/SKILL.md` for every project, then type `/compliance-date-tracker` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI Academy](https://openai.com/academy/skills)). Which ChatGPT plans include skills is not confirmed as of December 20, 2026.
- **First message:**

The message gives today's date so you can check the day counts.

```
Today is 2026-12-20. Build a tracker from these three items. Owner for all three is unassigned.

1. California automated decision rules. Source text: "Businesses covered by the CCPA that use automated technology for significant decisions about people must meet the state's notice, opt-out and access requirements." Date in source: "must comply with the ADMT requirements beginning January 1, 2027."
2. EU AI Act high-risk obligations. Source text: "EU AI Act high-risk obligations for Annex III systems apply, including creditworthiness and credit scoring of individuals, life and health insurance pricing, and recruitment." Date in source: December 2, 2027.
3. First lawsuit by the DOJ AI Litigation Task Force. Source text: "Not yet dated"
```

### What you should see

This is the tracker you get by following the skill's steps on the three items above. The California date wording comes from the [California Privacy Protection Agency](https://www.cppa.ca.gov/announcements/2025/20250923.html), and the other two items come from **lowob**'s [regulation data](https://lowob.com/research/ground-control/regulation/). The day counts were checked by hand: 2026-12-20 to 2027-01-01 is 12 days, and to 2027-12-02 is 347.

| Date | Days left | Item | Source says | Applies to | Action | Owner | Reminders |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2027-01-01 | 12 | California automated decision rules | "beginning January 1, 2027" | Businesses covered by the CCPA that use automated technology for significant decisions about people | List any tool that makes or shapes decisions about hiring, credit or similar | unassigned | 2026-12-02 passed, 2026-12-18 passed, 2026-12-25 |
| 2027-12-02 | 347 | EU AI Act high-risk obligations | "December 2, 2027" | Annex III systems, including credit scoring, life and health insurance pricing, and recruitment | List any AI used in hiring, credit or insurance in the EU | unassigned | 2027-11-02, 2027-11-18, 2027-11-25 |
| date not shown | n/a | First lawsuit by the DOJ AI Litigation Task Force | "Not yet dated" | Not stated in the text | Watch only; nothing to prepare | unassigned | none |

**Needs a person:** all three rows are `unassigned`, and the DOJ row is `date not shown`.
**Due in the next 30 days:** California ADMT (12 days).
**Check with the source or an adviser:** every row.

The third row is the one to look at. The text gave no date, so there's no date, no reminder and no guess. It doesn't say who the lawsuit affects either, and the tracker tells you that too.

![The tracker row for the DOJ AI Litigation Task Force's first lawsuit. The source says "Not yet dated", so the agent writes "date not shown" with no days left and no reminders.](https://lowob.com/assets/agents/how-to-track-policy-and-compliance-dates-with-an-agent-3.svg)

The DOJ row in the tracker above.

Text version of this visual

1. Before (Source text): "Not yet dated"
2. After (Tracker row): Date: date not shown · Days left: n/a · Reminders: none

### Make it yours

- To add your own items, paste in the source text and its URL. You can change the reminder days (30, 14, 7) at step 6.
- Name an owner for each item, and any unassigned rows will land in "Needs a person".
- If you track more than one regulator, add an "industry" line.
- Keep the table in a shared sheet, and ask the agent to compare this month's list with last month's and tell you what changed.

### When it goes wrong

- **It gives a date the text did not state.** Re-paste the source and say "only dates the text states". Keep rule 1.
- **Day counts are off.** Give today's date in the first message, and check one count by hand.
- **A rule changed after you pasted it.** The tracker is only as current as the text you gave it, so re-paste from the source each month.
- **It reads like advice.** The skill only allows one action line, so keep it that way.

## Why must an agent never work out a date?

Because a wrong date that looks confident is worse than a blank. A model can "remember" that a rule takes effect on a certain day and be off by a year, or mix up a proposal with a final rule, and a tracker built on that gives you false calm or false panic. That's why the skill's first rule is to take dates only from text you pasted.

![Does this item go in the tracker with a date?. A decision tree that ends in a recommendation for each branch.](https://lowob.com/assets/agents/how-to-track-policy-and-compliance-dates-with-an-agent-4.svg)

Does this item go in the tracker with a date?

Text version of this visual

- Question: Does the pasted text state a date?
- If yes: Answer: Copy it: Write the exact phrase as "Source says".
- If no: Answer: Write "date not shown": Add it to Needs a person.

## How does source text go in and a tracker come out?

For each item you paste three things, which are a name, the source text from the regulator, contract or policy, and its web address. The agent finds each stated date and writes it as YYYY-MM-DD. It copies the short phrase that states the date into "Source says", and uses the text's own words to say who the item applies to. Then it adds one action, which is something to check or prepare, and it doesn't explain what the law means.

Picture Quillmoor, a made-up 12-person company. Its operations lead pastes in three items from the regulation list and the agent builds the tracker, and then the lead gives each row an owner and checks each date at its source.

![From rule text to a dated tracker. Steps: 1st of the month; Source text for each rule; Copy the date wording or write date not shown; Add owner and reminders; Person checks each date at the source; Tracker.](https://lowob.com/assets/agents/how-to-track-policy-and-compliance-dates-with-an-agent-1.svg)

The agent flow.

Text version of this visual

1. Trigger: 1st of the month
2. Input: Source text for each rule
3. Agent step: Copy the date wording or write date not shown
4. Agent step: Add owner and reminders
5. Person approves: Person checks each date at the source
6. Output: Tracker

## How do owners and reminders work?

Each row gets the person or role you named as its owner, or "unassigned". Reminders land 30, 14 and 7 days before the date, and any that are already past are marked "passed". The arithmetic is easy to check, since 30, 14 and 7 days before 2027-01-01 are 2026-12-02, 2026-12-18 and 2026-12-25, and for 2027-12-02 they're 2027-11-02, 2027-11-18 and 2027-11-25.

![This agent's five parts. The five parts of an agent and which ones are used here.](https://lowob.com/assets/agents/how-to-track-policy-and-compliance-dates-with-an-agent-2.svg)

Which parts of the frame this piece uses.

Text version of this visual

1. Model, used. Any capable chat model
2. Instructions, used. No date unless stated
3. Skills, used. compliance-date-tracker (new)
4. Tools, not used
5. Memory, used. Last month's tracker

## What does "date not shown" mean?

"Date not shown" means the text you pasted states no date. The row stays in the tracker, sorted last and with no reminders, and it goes on the "Needs a person" list. A good example is the first lawsuit by the DOJ AI Litigation Task Force. **lowob**'s data marks it "Not yet dated", so a blank is the correct entry.

**A rule can also have more than one date, and Colorado's is a good one to practice on.** The state's law on automated decisions takes effect January 1, 2027, the attorney general's rules for it take effect January 14, 2027, and the attorney general's office has said it won't bring enforcement on automated decisions for the first three months after that ([the 10 AI dates to watch](https://lowob.com/research/the-10-ai-regulatory-dates-to-watch-through-2027/)). Give each one its own row. The first two get dates and reminders. The third is a length of time and not a date, so the agent should write "date not shown" and leave it to you and your adviser to work out the day. If you squeeze all three into one Colorado row, it's easy to read the pause as the deadline, when the law itself has already started.

## How often should you check the source?

Check it at least monthly. Rules move and the tracker is only as current as the text in it, so re-paste each item from its source and ask the agent to compare it with last month's tracker. Anything that changed goes to the top of your review.

## What does the agent never do?

It never files, signs, submits or sends anything, and it never marks a date confirmed unless the pasted text states it. Confirming each date at the source, assigning owners and deciding what to do are all jobs for a person. An adviser confirms what applies to your business. This is general information, not legal advice.

## Where do the real dates live?

They're in **lowob**'s own groundcontrol regulation data, where a date appears only if a source states it and undated items are marked "Not yet dated". A good place to start is [the 10 AI regulatory dates to watch through 2027](https://lowob.com/research/the-10-ai-regulatory-dates-to-watch-through-2027/). Then read [why a deadline database shouldn't invent urgency](https://lowob.com/research/a-deadline-database-that-does-not-invent-urgency/), and use the [regulation data](https://lowob.com/research/ground-control/regulation/) as the source text to paste. If you're after governance tools, see [AI security, identity and governance](https://lowob.com/synapse/stack/ai-security-identity-and-governance/).

## What we'd do

1. Choose three rules, policies or contract dates that matter to you this year.
2. Open each source and copy the sentence that states the date, along with its URL.
3. Paste all three into the skill with today's date.
4. Check one day count by hand, and check every date against its source.
5. Assign an owner to each "unassigned" row.
6. Put a reminder on your calendar for the first of each month to re-paste and compare.
7. Want help building it? [**lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse) starts with an audit from $1,000, after a free one-hour call.

## Common questions

### Can an agent keep me compliant?

No, it keeps a list. You still need a person to check each date at the source and an adviser to confirm what applies.

### Where do I get the source text?

Get it from the regulator's page, the contract or your own policy, and paste it in with its URL.

### What if a date changes?

Re-paste the source monthly, and remember that the tracker is only as current as what you paste.

In this series · **lowob** AGENTS · Module 6: Research, data and operations

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [How to get a market research brief you can trust from an AI agent](https://lowob.com/research/agents/how-to-run-a-market-research-brief-with-an-ai-agent/) Research, data and operations
- [How to analyze a spreadsheet with an AI agent (and check its math)](https://lowob.com/research/agents/how-to-analyze-a-spreadsheet-with-an-ai-agent/) Research, data and operations
- [How to write the weekly story behind your dashboard with an AI agent](https://lowob.com/research/agents/how-to-write-a-dashboard-narrative-with-an-ai-agent/) Research, data and operations
- [How to sort invoices and expenses with an AI agent (that never pays or posts)](https://lowob.com/research/agents/how-to-sort-invoices-and-expenses-with-an-ai-agent/) Research, data and operations
- [How to audit your software subscriptions with an AI agent](https://lowob.com/research/agents/how-to-audit-your-software-subscriptions-with-an-ai-agent/) Research, data and operations
- [How to pull the key terms out of a contract with AI (not legal advice)](https://lowob.com/research/agents/how-to-summarize-contract-key-terms-with-ai/) Research, data and operations
- [How to write a job description and screening notes with AI (without ranking people)](https://lowob.com/research/agents/how-to-write-a-job-description-and-screening-notes-with-ai/) Research, data and operations
- [How to plan your week from your calendar with an AI agent](https://lowob.com/research/agents/how-to-plan-your-week-from-your-calendar-with-an-ai-agent/) Research, data and operations

## Next move

Pick the one rule or contract date that would hurt most to miss. Find the sentence that states it, paste it into the skill with today's date, and put a name next to it.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-how-to-track-policy-and-compliance-dates) Starts with a free one-hour consultation.

## Sources

- [Agent Skills specification](https://agentskills.io/specification)
- [California Privacy Protection Agency: announcement of the final rules, September 23, 2025](https://www.cppa.ca.gov/announcements/2025/20250923.html) and [approved rule text](https://cppa.ca.gov/regulations/pdf/ccpa_updates_cyber_risk_admt_appr_text.pdf)
- [Claude help: skills](https://support.claude.com/en/articles/12512180) and [Claude Code: skills](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- [groundcontrol regulation](https://lowob.com/research/ground-control/regulation/)
- groundcontrol by **lowob**, tool entries read December 20, 2026

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). How to track policy and compliance dates with an AI agent (without invented deadlines). **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/how-to-track-policy-and-compliance-dates-with-an-agent/](https://lowob.com/research/agents/how-to-track-policy-and-compliance-dates-with-an-agent/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added Colorado's automated decision law as an example of a rule with more than one date.
- December 23, 2026: Corrected the note on the DOJ task force item, which had picked up wording from a different case, and pointed the legal dates to lowob's regulation page.
- December 20, 2026: First published.
