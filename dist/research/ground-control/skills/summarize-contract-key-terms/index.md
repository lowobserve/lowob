# Summarize a contract's key terms

Source: https://lowob.com/research/ground-control/skills/summarize-contract-key-terms/
Publisher: lowob (https://lowob.com/)
Updated: 2026-12-23

> Summary: A free skill that lists a contract's key terms with clause numbers, works out notice dates and drafts questions for a lawyer. Not legal advice.

**What it does:** Reads a contract and lays out the terms that matter (parties, length, renewal and notice dates, payment, termination, liability, IP, confidentiality, law), with clause numbers, the dates to put in your calendar and questions to take to a lawyer. Not legal advice.

groundcontrol by **lowob** BETA · Skills library · Legal and compliance · **lowob** original · Version 1.0 · Checked December 20, 2026

Not legal advice. This skill helps you read a contract and prepare questions. It does not tell you whether to sign, and it can miss things. For decisions that matter, ask a qualified lawyer in your jurisdiction.

**Works in:** Claude apps (web, desktop), Claude Code, Claude API (Agent Skills), ChatGPT (Project or custom GPT instructions), Other agent builders (any tool that takes a system prompt).

**A person approves:** None: the skill only reads and drafts.

It's most useful when a renewal is coming up, or a vendor has sent over their contract and you want to know what to ask a lawyer about. Before you paste anything in, check the contract's confidentiality terms and your tool's data settings. This is the only one of **lowob**'s 60 skills that its [guide to models](https://lowob.com/research/which-ai-model-for-which-skill/) starts on a private setup, because contracts are sensitive.

## Want this? Copy this skill

**Which block do I copy?** Using Claude apps, Claude Code or the Claude API? Copy the SKILL.md block. Using ChatGPT or another chatbot? Use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a SKILL.md file with a name, a description and the instructions.

SKILL.md

```
---
name: summarize-contract-key-terms
description: "Summarizes contracts (MSAs, SOWs, NDAs, vendor and SaaS agreements, leases, freelance contracts) into a key terms table with clause references: parties, effective date, term, renewal and notice deadlines, fees and payment terms, termination rights, liability cap, indemnities, IP ownership, confidentiality, data protection, governing law, and unusual or one-sided clauses. Computes deadlines and lists questions for a lawyer. Not legal advice. Use for contract review prep, renewals and vendor management."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/summarize-contract-key-terms/
---
# Summarize a contract's key terms

Start every output with: "Not legal advice. A summary to help you prepare; check with a qualified lawyer before relying on it."

## Step 1: Read the whole contract
Including schedules and any terms linked by reference. If referenced documents aren't provided, list them as "not reviewed".

## Step 2: Key terms table
For each, quote or closely paraphrase, with the clause number:
- Parties and their roles
- Effective date and term
- Renewal (automatic or not) and the notice needed to stop it
- Fees, payment terms, late fees, price changes
- Termination: for convenience (who can, notice), for cause
- Liability cap and exclusions
- Indemnities (who covers whom, for what)
- IP ownership and licenses
- Confidentiality (scope, how long)
- Data protection or security obligations
- Governing law and disputes
If a term isn't in the contract, write "not found".

## Step 3: Dates
Compute key dates (renewal date, last day to give notice) from the effective date and terms. Show the math. Compare with today's date if given, and flag deadlines that have passed or are within 60 days.

## Step 4: Watch-outs
One-sided terms (one party can terminate, the other can't), uncapped liabilities, broad indemnities, auto-renewal with long notice, unilateral price changes, unusual clauses. Describe them neutrally; don't call anything illegal or unenforceable.

## Step 5: Questions for a lawyer
Three to six specific questions.

## Rules
Don't tell the user whether to sign. Don't state what a court would decide.
```

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

Paste-in version

```
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

# Summarize a contract's key terms

Start every output with: "Not legal advice. A summary to help you prepare; check with a qualified lawyer before relying on it."

## Step 1: Read the whole contract
Including schedules and any terms linked by reference. If referenced documents aren't provided, list them as "not reviewed".

## Step 2: Key terms table
For each, quote or closely paraphrase, with the clause number:
- Parties and their roles
- Effective date and term
- Renewal (automatic or not) and the notice needed to stop it
- Fees, payment terms, late fees, price changes
- Termination: for convenience (who can, notice), for cause
- Liability cap and exclusions
- Indemnities (who covers whom, for what)
- IP ownership and licenses
- Confidentiality (scope, how long)
- Data protection or security obligations
- Governing law and disputes
If a term isn't in the contract, write "not found".

## Step 3: Dates
Compute key dates (renewal date, last day to give notice) from the effective date and terms. Show the math. Compare with today's date if given, and flag deadlines that have passed or are within 60 days.

## Step 4: Watch-outs
One-sided terms (one party can terminate, the other can't), uncapped liabilities, broad indemnities, auto-renewal with long notice, unilateral price changes, unusual clauses. Describe them neutrally; don't call anything illegal or unenforceable.

## Step 5: Questions for a lawyer
Three to six specific questions.

## Rules
Don't tell the user whether to sign. Don't state what a court would decide.
```

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named summarize-contract-key-terms; Claude packages it for you to add. Or make a folder named summarize-contract-key-terms, save the text inside it as SKILL.md, zip the folder and upload it under Plugins (Add, then Upload). Custom skills need code execution turned on in Settings > Capabilities. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder ~/.claude/skills/summarize-contract-key-terms/ (for you) or .claude/skills/summarize-contract-key-terms/ (for one project) and save the text as SKILL.md inside it. Claude picks it when the task fits, or type /summarize-contract-key-terms to call it.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests. Skills in the API need the code execution tool, and they don't carry over to or from your Claude account. Claude Code can now copy skills from your claude.ai account (version 2.1.273 or later), but Anthropic's developer docs still say to add a skill to each place you use it, so that's the safer plan.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

Prompt to send

```
Summarize the key terms. Today is Dec 20, 2026.

SERVICES AGREEMENT (excerpt)
1. Parties. Northwind Software Inc. ("Provider") and the Customer.
2. Term. Effective January 1, 2026, for an initial term of 12 months. This Agreement renews automatically for successive 12-month terms unless either party gives written notice of non-renewal at least 60 days before the end of the then-current term.
4. Fees. Customer pays the fees in Order Form 1, invoiced annually, due net 45. Provider may increase fees on renewal by up to 7%.
7. Termination. Provider may terminate for convenience on 30 days' written notice. Either party may terminate for material breach not cured within 30 days.
9. Liability. Each party's total liability is limited to the fees paid in the 3 months before the claim.
10. IP. Customer owns deliverables upon full payment. Provider retains all pre-existing materials and tools.
12. Governing law. Delaware.
```

## What you should see

Tested by **lowob** on December 20, 2026.

This is what came back when **lowob** followed the skill strictly on a short sample agreement. Yours will be worded differently, but the terms should carry their clause numbers, anything missing should say "not found", and the date math should be shown.

### Before: the sample input

Sample input

```
Northwind Software Inc. (Provider) and Customer. Effective Jan 1, 2026; 12 months; auto-renews for 12 months unless notice 60 days before term end. Fees per Order Form 1, annual, net 45; up to 7% increase on renewal. Provider may terminate for convenience on 30 days' notice; either party for uncured material breach (30 days). Liability capped at fees paid in prior 3 months. Customer owns deliverables on full payment; Provider keeps pre-existing materials. Delaware law.
```

### After: the skill’s output

Skill output

```
Not legal advice. A summary to help you prepare; check with a qualified lawyer before relying on it.

| Term | What it says | Clause |
|---|---|---|
| Parties | Northwind Software Inc. (Provider) and the Customer | 1 |
| Effective date and term | January 1, 2026; initial term 12 months | 2 |
| Renewal | Automatic, for 12-month terms, unless either party gives written notice at least 60 days before the term ends | 2 |
| Fees and payment | Per Order Form 1, invoiced annually, due net 45 | 4 |
| Price changes | Provider may raise fees by up to 7% on renewal | 4 |
| Termination for convenience | Provider only, on 30 days' written notice. No matching right for the Customer | 7 |
| Termination for cause | Either party, for material breach not cured within 30 days | 7 |
| Liability cap | Each party: fees paid in the 3 months before the claim | 9 |
| Indemnities | not found | |
| IP | Customer owns deliverables on full payment; Provider keeps pre-existing materials and tools | 10 |
| Confidentiality | not found in this excerpt | |
| Data protection | not found in this excerpt | |
| Governing law | Delaware | 12 |
| Not reviewed | Order Form 1 | |

Dates
- End of initial term: January 1, 2026 + 12 months = renewal on January 1, 2027.
- Last day for non-renewal notice: 60 days before January 1, 2027 = November 2, 2026.
- Today is December 20, 2026: the notice deadline has passed. Unless notice was already given, the agreement is likely to renew on January 1, 2027 for another 12 months, possibly with a fee increase of up to 7%.
- Next notice deadline (if it renews): November 2, 2027.

Watch-outs
- Only the Provider can terminate for convenience.
- Liability is capped at three months of fees, which is low compared with an annual fee.
- The Provider can raise prices up to 7% at each renewal.
- No indemnities, confidentiality or data protection terms in the excerpt; check the full agreement and Order Form 1.

Questions for a lawyer
1. Given the passed notice date, what are our options before the January 1, 2027 renewal?
2. Can we negotiate a mutual termination-for-convenience right at renewal?
3. Is a three-month liability cap appropriate for what this provider handles?
4. Do the full agreement or Order Form 1 include confidentiality, data protection or indemnity terms?
5. When exactly do we own deliverables if an invoice is disputed?
```

**What changed and why:** The 60-day notice date was worked out (January 1, 2027 minus 60 days is November 2, 2026) and checked against the date in the prompt, which is how the skill caught that the window has already closed. If you count back from the last day of the term, December 31, you get November 1, so with a real contract go by the earlier date.

## Make it yours

- Add your company's red flags, for example a liability cap under 12 months of fees or an auto-renewal that needs over 30 days' notice to stop.
- Keep a contracts tracker in a sheet or Notion with the notice dates it works out, and set reminders 90 days ahead.
- For NDAs, add a short checklist covering whether it's mutual or one-way, how long it lasts and what's carved out.

## When it goes wrong

| What you see | What to do |
| --- | --- |
| It says a clause is unenforceable. | Ignore that line and take the question to a lawyer, because the rules forbid legal conclusions. |
| Dates computed wrong. | Ask it to show the math, then check it against a calendar. Month-ends and leap years trip it up. |
| Linked terms not reviewed. | Paste them in. The skill lists them as 'not reviewed' until you do. |

## What does "not found" mean in the table?

It means the term isn't in the text you pasted, and the contract may still cover it somewhere else. The sample is an excerpt that skips several clause numbers, so confidentiality and data protection came back as "not found in this excerpt". Check the full agreement and anything it links to before you rely on that line.

## Which date should you look at first?

Look at the last day to give notice, because missing it can tie you in for another term. In the sample that day had already passed, so the agreement was likely to renew for 12 months with a price rise of up to 7%. If it's an AI vendor and you still have time, **lowob**'s guide on [how to negotiate an AI software contract](https://lowob.com/research/how-to-negotiate-an-ai-software-contract/) covers what to push on.

## Tools this skill uses

- **DocuSign**: [listed in the groundcontrol tool directory](https://lowob.com/research/ground-control/tools/?q=DocuSign); [vendor site](https://docusign.com)
- **PandaDoc**: [groundcontrol review](https://lowob.com/synapse/tools/pandadoc/); [vendor site](https://pandadoc.com)
- **Google Sheets**: [listed in the groundcontrol tool directory](https://lowob.com/research/ground-control/tools/?q=Google%20Sheets); [vendor site](https://sheets.google.com)
- **Notion**: [groundcontrol review](https://lowob.com/cortex/tools/notion/); [vendor site](https://notion.so)
- **Claude**: [groundcontrol review](https://lowob.com/synapse/tools/claude/); [vendor site](https://claude.ai)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It reads and drafts only. It never sends, posts, pays or deletes anything.

## Related skills

- [Write a QBR](https://lowob.com/research/ground-control/skills/write-a-qbr/): Turns a quarter's numbers, wins and issues into a quarterly business review: an executive summary, results against goals, what's next, and a slide outline.
- [Run a monthly subscription audit](https://lowob.com/research/ground-control/skills/monthly-subscription-audit/): Finds every recurring charge in a bank or card statement, totals what you really spend a month and a year, flags price rises, overlaps and trial conversions, and gives you a keep-or-cancel list. You do the canceling.
- [Clean CRM records](https://lowob.com/research/ground-control/skills/clean-crm-records/): Finds duplicates, inconsistent fields and broken values in a CRM export and produces a change list for a person to approve. It never merges or deletes on its own.

## Record

| id | lowob/summarize-contract-key-terms |
| --- | --- |
| job | legal-and-compliance |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit “groundcontrol by **lowob**” with a link to this page. Every page here has a Markdown twin: [this page as Markdown](https://lowob.com/research/ground-control/skills/summarize-contract-key-terms/index.md).

## Want a team’s skills built, connected and kept up to date?

**lowob** SYNAPSE builds the skills, the connectors, the approval steps and the agents that use them.

[Book **lowob** SYNAPSE](https://lowob.com/contact/?source=groundcontrol-skills)
