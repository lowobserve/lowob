# How to track policy and compliance dates with an AI agent (without invented deadlines)

Source: https://lowob.com/research/agents/how-to-track-policy-and-compliance-dates-with-an-agent/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: Copy a skill that turns rule text into a dated tracker with owners and reminders, and writes "date not shown" instead of inventing a deadline.

<section id="answer">

**To track compliance dates with an AI agent, paste the source text for each rule, have the agent copy the exact wording that states the date, add an owner and reminders, and write "date not shown" whenever the text gives no date. The agent never works a date out from memory. A person confirms each date at the source, and an adviser confirms what applies to you. This is general information, not legal advice.**

</section>

**IN SHORT:** A tracker is only useful if every date in it is real. This skill makes the agent copy the date from the text you paste, or say "date not shown". Missing dates go on a list for a person, not into a guess.

## Key facts

| Fact | Detail |
|---|---|
| A skill is a folder with a SKILL.md file | YAML front matter followed by Markdown ([Agent Skills spec](https://agentskills.io/specification)) |
| Where it goes in Claude Code | `~/.claude/skills/<name>/SKILL.md` or `.claude/skills/<name>/SKILL.md` ([Claude Code docs](https://code.claude.com/docs/en/skills)) |
| Where it goes on claude.ai | ZIP the folder and upload at Customize > Skills > + > "Upload a skill"; code execution must be on ([Claude help](https://support.claude.com/en/articles/12512180)) |
| California ADMT rules (automated decision-making technology) | Date shown in **lowob**'s deadline data: 2027-01-01 ([groundcontrol deadlines](https://lowob.com/research/ground-control/deadlines/)) |
| EU AI Act, Annex III high-risk obligations (including recruitment) | Date shown in **lowob**'s deadline data: 2027-12-02 ([groundcontrol deadlines](https://lowob.com/research/ground-control/deadlines/)) |
| First lawsuit by the DOJ AI Litigation Task Force | "Not yet dated": no ruling date has been set ([groundcontrol deadlines](https://lowob.com/research/ground-control/deadlines/)) |
| Reminder arithmetic | From 2026-12-20, 2027-01-01 is 12 days away and 2027-12-02 is 347 days away (**lowob** calculation, checked by hand) |
| Underlying rule pages | Not re-opened by **lowob** for this piece as of December 20, 2026. Confirm each date at its source |
| Claude | $20 a month or $17 on annual billing ($200) ([groundcontrol](https://lowob.com/research/ground-control/directory/)) |
| Notion; Airtable | Notion: $10 a seat a month, billed monthly. Airtable: $20 per editor a month billed annually ($24 monthly) ([groundcontrol](https://lowob.com/research/ground-control/directory/)) |

## The opening five

### Want this? Copy this skill

Want a dated tracker built from the rule, policy or contract text you paste in, with the exact wording, who it applies to, one action, an owner and reminders? Copy this skill. If the text states no date, the agent writes "date not shown". It never works one out. Not legal advice.

````markdown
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
````

This is a new skill written for this piece, validated with `agentskills validate`. It follows the rule **lowob**'s own deadline data follows: no date unless a source states it.

### Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `compliance-date-tracker`, ZIP the folder, and upload it at Customize > Skills > + > "Upload a skill" ([Claude help](https://support.claude.com/en/articles/12512180)). This needs code execution turned on. Menu names move, so check the current help article.
- **Claude Code:** save it to `.claude/skills/compliance-date-tracker/SKILL.md` in a project, or `~/.claude/skills/compliance-date-tracker/SKILL.md` for every project, then type `/compliance-date-tracker` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI Academy](https://openai.com/academy/skills)). Which ChatGPT plans include skills is not confirmed as of December 20, 2026.
- **First message:**

Today's date is given so the day counts are checkable.

```text
Today is 2026-12-20. Build a tracker from these three items. Owner for all three is unassigned.

1. California automated decision rules. Source text: "Businesses covered by the CCPA that use automated technology for significant decisions about people must meet the state's notice, opt-out and access requirements." Date in source: January 1, 2027 ("final 20 days after publication"; rule filed 2026-12-09).
2. EU AI Act high-risk obligations. Source text: "EU AI Act high-risk obligations for Annex III systems apply, including creditworthiness and credit scoring of individuals, life and health insurance pricing, and recruitment." Date in source: December 2, 2027.
3. First lawsuit by the DOJ AI Litigation Task Force. Source text: "Not yet dated ... no ruling date has been set."
```

### What you should see

Tested by **lowob** on December 20, 2026, following the skill text exactly. The three items come from its own deadline data. The day counts were checked by hand: 2026-12-20 to 2027-01-01 is 12 days, and to 2027-12-02 is 347.

| Date | Days left | Item | Source says | Applies to | Action | Owner | Reminders |
|---|---|---|---|---|---|---|---|
| 2027-01-01 | 12 | California ADMT rules | "final 20 days after publication" (rule filed 2026-12-09) | Businesses using automated tools for significant decisions about people | Check whether any tool makes decisions about hiring, credit or similar | unassigned | 2026-12-02 passed, 2026-12-18 passed, 2026-12-25 |
| 2027-12-02 | 347 | EU AI Act high-risk (Annex III) | "apply, including ... recruitment" | Employers, lenders, insurers using AI in the EU | List any AI used in hiring for EU roles | unassigned | 2027-11-02, 2027-11-18, 2027-11-25 |
| date not shown | n/a | First lawsuit by the DOJ AI Litigation Task Force | "Not yet dated" | Anyone relying on state AI laws | Watch only; nothing to prepare | unassigned | none |

**Needs a person:** all three rows are `unassigned`, and the DOJ row is `date not shown`.
**Due in the next 30 days:** California ADMT (12 days).
**Check with the source or an adviser:** every row.

Look at what did not happen. The third row has no date, no reminders and no guess.

Visual: A date the agent refused to invent

1. Before (Source text): "Not yet dated ... no ruling date has been set."
2. After (Tracker row): Date: date not shown · Days left: n/a · Reminders: none
### Make it yours

- Add your own items by pasting the source text and its URL. Change the reminder days (30, 14, 7) at step 6.
- Name an owner for each item. Unassigned rows land in "Needs a person".
- Add an "industry" line if you track more than one regulator.
- Keep the table in a shared sheet, and ask the agent to compare this month's list with last month's and list what changed.

### When it goes wrong

- **It gives a date the text did not state.** Re-paste the source and say "only dates the text states". Keep rule 1.
- **Day counts are off.** Give today's date in the first message, and check one count by hand.
- **A rule changed after you pasted it.** The tracker is only as current as the pasted text. Re-paste from the source each month.
- **It reads like advice.** The skill allows one action line only. Keep it that way.

## Why must an agent never work out a date?

Because a wrong date that looks confident is worse than a blank. A model can "remember" that a rule takes effect on a certain day and be off by a year, or mix up a proposal with a final rule. A tracker built on that gives you false calm or false panic. So the skill's first rule is to take dates only from text you pasted.

Visual: Does this item go in the tracker with a date?

- Question: Does the pasted text state a date?
-   If yes: Answer: Copy it: Write the exact phrase as "Source says".
-   If no: Answer: Write "date not shown": Add it to Needs a person.

## How does source text go in and a tracker come out?

You paste, for each item, a name, the source text from the regulator, contract or policy, and its URL if you have one. The agent finds each stated date and writes it as YYYY-MM-DD. It copies the short phrase that states the date (under 15 words) into "Source says", writes who the item applies to in the text's own words, and adds one action: something to check or prepare, not what the law means.

Picture Quillmoor, a made-up 12-person company. Its ops lead pastes three items from the deadline list. The agent builds the tracker. She assigns owners and checks each date at its source.

Visual: From rule text to a dated tracker

1. Trigger: 1st of the month
2. Input: Source text for each rule
3. Agent step: Copy the date wording or write date not shown
4. Agent step: Add owner and reminders
5. Person approves: Person checks each date at the source
6. Output: Tracker

## How do owners and reminders work?

Each row gets the person or role you named, or "unassigned". Reminders land 30, 14 and 7 days before the date, and any that are already behind **lowob** are marked "passed". The arithmetic is easy to check. 30, 14 and 7 days before 2027-01-01 are 2026-12-02, 2026-12-18 and 2026-12-25. For 2027-12-02 they are 2027-11-02, 2027-11-18 and 2027-11-25.

Visual: This agent's five parts

1. Model, used. Any capable chat model
2. Instructions, used. No date unless stated
3. Skills, used. compliance-date-tracker (new)
4. Tools, not used
5. Memory, used. Last month's tracker

## What does "date not shown" mean?

It means the text you pasted states no date. The row stays in the tracker, sorted last, with no reminders, and lands on the "Needs a person" list. That's the feature. A first lawsuit by the DOJ AI Litigation Task Force has no ruling date set, so the right entry is "not yet dated". Nothing here pretends otherwise.

## How often should you check the source?

Monthly, at least. Re-paste each item from its source and ask the agent to compare with last month's tracker. The tracker is only as current as the text in it, and rules move. Items that changed go to the top of your review.

## What does the agent never do?

It never files, signs, submits or sends anything, and it never marks a date confirmed unless the pasted text states it. A person confirms each date at the source, assigns owners and decides what to do. An adviser confirms what applies to your business. This is general information, not legal advice.

## Where do the real dates live?

In **lowob**'s own groundcontrol deadline data, which follows the same rule: a date appears only if a source states it, and undated items are marked "Not yet dated". Start with [the 10 AI regulatory dates to watch through 2027](https://lowob.com/research/the-10-ai-regulatory-dates-to-watch-through-2027/), read [why a deadline database shouldn't invent urgency](https://lowob.com/research/a-deadline-database-that-does-not-invent-urgency/), and use the [deadlines data](https://lowob.com/research/ground-control/deadlines/) as the source text to paste. For governance tools, see [AI security, identity and governance](https://lowob.com/synapse/stack/ai-security-identity-and-governance/).

## What we'd do

1. Choose three rules, policies or contract dates that matter to you this year.
2. Open each source and copy the sentence that states the date, plus its URL.
3. Paste all three into the skill with today's date.
4. Check one day count by hand, and check every date against its source.
5. Assign an owner to each "unassigned" row.
6. Put the first of each month on your calendar to re-paste and compare.
7. Want help building your first agent? **lowob** SYNAPSE engagements start from a fixed scope. [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### Can an agent keep me compliant?

No. It keeps a list. A person checks each date at the source, and an adviser confirms what applies.

### Where do I get the source text?

From the regulator's page, the contract or your own policy. Paste it with its URL.

### What if a date changes?

Re-paste the source monthly. The tracker is only as current as what you paste.

## Sources

- [Agent Skills specification](https://agentskills.io/specification)
- [Claude help: skills](https://support.claude.com/en/articles/12512180) and [Claude Code: skills](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- [groundcontrol deadlines](https://lowob.com/research/ground-control/deadlines/)
- groundcontrol by **lowob**, tool entries read December 20, 2026

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [The 10 AI Regulatory Dates to Watch Through 2027](https://lowob.com/research/the-10-ai-regulatory-dates-to-watch-through-2027/)
- [A Deadline Database Built on Verified Dates](https://lowob.com/research/a-deadline-database-that-does-not-invent-urgency/)
- [Funding deadlines.Grants, accelerators, pitch competitions.](https://lowob.com/research/ground-control/deadlines/)
- [The Best AI Security and Governance Tools for 2027](https://lowob.com/synapse/stack/ai-security-identity-and-governance/)
