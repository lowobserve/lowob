# How to pull the key terms out of a contract with AI (not legal advice)

Source: https://lowob.com/research/agents/how-to-summarize-contract-key-terms-with-ai/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: Copy a skill that lists a contract's key terms with the clause for each, marks what is not found and ends with dates. Not legal advice. Includes a test.

**To pull the key terms out of a contract with AI, give it the file read-only, ask for parties, term, renewal notice, price changes, termination and liability with the clause for each, and have it write "not found" for anything the file does not state. This is not legal advice. It's a reading aid to help you prepare, and a person who can sign the contract still reads it. The summary should end with a list of dates, the renewal notice deadline first.**

**IN SHORT:** Think of a contract summary as a map that doesn't make the decision for you. The agent finds the terms that matter and says which clause each came from, so you can tell what to check and what to ask. It never signs, sends or accepts changes, and it never fills a gap with what contracts usually say.

## Key facts

| Fact | Detail |
| --- | --- |
| A skill is a folder with a SKILL.md file | YAML front matter followed by Markdown ([Agent Skills spec](https://agentskills.io/specification)) |
| Where it goes in Claude Code | `~/.claude/skills/<name>/SKILL.md` or `.claude/skills/<name>/SKILL.md` ([Claude Code docs](https://code.claude.com/docs/en/skills)) |
| Where it goes on claude.ai | ZIP the folder and upload it under Plugins (Add, then Upload plugin), or under Customize > Skills if your sidebar still shows that. Code execution must be on ([Claude help](https://support.claude.com/en/articles/12512180)) |
| Read-only set-up | Allow Read only, and deny Write, Edit, Bash and any send tool ([Agent SDK permissions](https://code.claude.com/docs/en/agent-sdk/permissions)) |
| Least privilege | Anthropic tells computer-use builders to give the agent minimal privileges and keep it away from sensitive data where they can ([Anthropic computer-use docs](https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool)). **lowob** applies the same idea to an agent that reads contracts |
| Claude | $20 a month or $17 on annual billing ($200) ([groundcontrol](https://lowob.com/research/ground-control/tools/)) |
| Contract-AI vendors (Ironclad, Spellbook and others) | Not read or priced by **lowob** as of December 20, 2026 |

## The skill, and how to run it

### Want this? Copy this skill

Want a one-page list of the terms that matter in a contract (who, how long, how much, how to leave, what can change) with the clause for each, so you know what to ask before anyone signs? Copy this skill. It is groundcontrol skill #60, set up so it never invents a term that is not in the file. Not legal advice.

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

## Running as an agent
- Read only the contract file you are given. Never email it, upload it elsewhere, sign it or accept changes in it.
- For every term you list, write the clause number and the page it came from. If a term is not in the file write "not found". Do not fill gaps from what contracts usually say.
- Always list: parties, start date, end date or term, renewal and notice period, price and what can change it, termination, liability limits, and data or AI-training clauses.
- Finish with the dates (renewal notice deadline above all) as a list a person can copy into the compliance tracker .
- This is a summary, not legal advice. A person who can sign reads the contract.
```

The text matches the library version (`summarize-contract-key-terms`) except for the last section, **Running as an agent**, which this piece adds.

### Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `summarize-contract-key-terms`, ZIP the folder, and upload it under Plugins (Add, then Upload plugin), or under Customize > Skills if your sidebar still shows that ([Claude help](https://support.claude.com/en/articles/12512180)). Custom skills need code execution turned on, which is in Settings > Capabilities on a personal plan and in Organization settings on Team and Enterprise. Menu names move, so check the current help article.
- **Claude Code:** save it to `.claude/skills/summarize-contract-key-terms/SKILL.md` in a project, or `~/.claude/skills/summarize-contract-key-terms/SKILL.md` for every project, then type `/summarize-contract-key-terms` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI Academy](https://openai.com/academy/skills)). Which ChatGPT plans include skills is not confirmed as of December 20, 2026.
- **First message:**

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

### What you should see

Tested by **lowob** on December 20, 2026, following the skill text exactly, on a contract excerpt that's made up. The words in yours will differ, but the layout should not change.

Before:

```
Northwind Software Inc. (Provider) and Customer. Effective Jan 1, 2026; 12 months; auto-renews for 12 months unless notice 60 days before term end. Fees per Order Form 1, annual, net 45; up to 7% increase on renewal. Provider may terminate for convenience on 30 days' notice; either party for uncured material breach (30 days). Liability capped at fees paid in prior 3 months. Customer owns deliverables on full payment; Provider keeps pre-existing materials. Delaware law.
```

After:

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
- Last day for non-renewal notice: 60 days before the term ends on December 31, 2026 = November 1, 2026.
- Today is December 20, 2026: the notice deadline has passed. Unless notice was already given, the agreement is likely to renew on January 1, 2027 for another 12 months, possibly with a fee increase of up to 7%.
- Next notice deadline (if it renews): November 1, 2027.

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

The skill computed the 60-day notice date (December 31, 2026 minus 60 days is November 1, 2026) and checked it against today's date, which is how it caught that the window had already closed. If you count back from the January 1, 2027 renewal date instead, you get November 2, so with a real contract go by the earlier date.

![The contract says it renews for 12 months unless notice is given 60 days before the term ends. The summary turns that into a date, November 1, 2026, which has already passed, and says indemnities were not found.](https://lowob.com/assets/agents/how-to-summarize-contract-key-terms-with-ai-3.svg)

The real test run.

Text version of this visual

1. Before (The contract says): Auto-renews for 12 months unless notice is given 60 days before the term ends (clause 2).
2. After (The summary says): Last day for notice November 1, 2026, already passed; indemnities not found.

### Make it yours

- Add your company's red-flag list, for example a liability cap under 12 months of fees, or an auto-renewal notice period over 30 days.
- Keep a contracts tracker (a sheet or Notion page) with the computed notice dates, and set reminders 90 days ahead.
- For NDAs, add a short checklist: mutual or one-way, term, carve-outs.
- **As an agent:** add a list of clauses your company always checks (auto-renewal, price rises, data use) so they are never skipped.

### When it goes wrong

| What you see | What to do |
| --- | --- |
| It says a clause is unenforceable. | The rules forbid legal conclusions. Take the question to a lawyer. |
| Dates come out wrong. | Ask it to show the math and check against a calendar. Month-ends and leap years trip it up. |
| Linked terms are listed as not reviewed. | Paste them in. The skill leaves them as "not reviewed" until you do. |

The thing to watch when it runs as an agent is that it can fill a missing term with what contracts usually say. The fix is to keep "not found" for anything the file does not state, and to check the renewal notice yourself first.

## What is this, and what is it not?

A reading aid: it lists what the contract says, where, and what it leaves out. It isn't legal advice, it doesn't tell you whether to sign, and it doesn't say what a court would decide. Anything with real stakes goes to a lawyer. This is general information, not legal advice.

![From a contract to a terms and dates list. Steps: Contract file, read-only; Pull terms with clause numbers; Mark not found; Dates list; Person who can sign reads it; Agent never signs or sends.](https://lowob.com/assets/agents/how-to-summarize-contract-key-terms-with-ai-1.svg)

The agent flow.

Text version of this visual

1. Input: Contract file, read-only
2. Agent step: Pull terms with clause numbers
3. Agent step: Mark not found
4. Output: Dates list
5. Person approves: Person who can sign reads it
6. Stop: Agent never signs or sends

## Which terms are worth pulling out?

The skill's table covers parties, effective date and term, renewal and the notice to stop it, fees and price changes, termination (for convenience and for cause), liability cap, indemnities (who covers whom, for what), IP, confidentiality, data protection and governing law. For AI software, the agent instructions add data and AI-training clauses to the list that must always appear.

Picture Quillmoor, a made-up 12-person company. Its ops lead gets a new software contract to sign. The agent lists the terms and dates. She reads the clauses it points to and sends her questions to the vendor.

![This agent's five parts. The five parts of an agent and which ones are used here.](https://lowob.com/assets/agents/how-to-summarize-contract-key-terms-with-ai-2.svg)

Which parts of the frame this piece uses.

Text version of this visual

1. Model, used. Long-file chat model
2. Instructions, used. Not found beats a guess
3. Skills, used. summarize-contract-key-terms
4. Tools, used. Read-only file
5. Memory, not used

## Why clause numbers and "not found"?

Every term it finds carries its clause number, so you can open the contract at that spot. With a real file, the skill asks for the page too. If a term isn't in the file, the row says "not found". In the test, indemnities, confidentiality and data protection all came back "not found", which is the honest answer for an excerpt. If the model had filled in what those clauses usually say, you'd think you were covered when nothing in the file says so.

## Why does the renewal notice date come first?

Because missing it can tie you in for another term. In the test, an agreement effective January 1, 2026 renews on January 1, 2027, and 60 days of notice means the last day was November 1, 2026. With today set to December 20, the skill flagged that the window had closed and that the contract would likely renew, possibly with a fee increase of up to 7%.

## What does the dates list at the end look like?

It's a set of plain, copyable lines that you can paste into a tracker:

| Date | What | Status |
| --- | --- | --- |
| 2026-11-01 | Last day to give non-renewal notice | passed |
| 2027-01-01 | Renewal date | upcoming |
| 2027-11-01 | Next notice deadline, if it renews | upcoming |

**lowob**'s companion piece on [tracking compliance dates](https://lowob.com/research/agents/how-to-track-policy-and-compliance-dates-with-an-agent/) takes lists like this one. For the fine print on usage clauses, see [what a true-up is in an AI contract](https://lowob.com/research/what-is-a-true-up-in-an-ai-contract/).

## Who reads the contract before it is signed?

A person who can sign it. The agent reads the file read-only. It never emails the contract, uploads it elsewhere, signs it or accepts changes. Before you paste a contract into any chatbot, check your own confidentiality terms and the tool's data settings, and remove names you must not share.

A contract is also the kind of file **lowob** would start on a private setup, meaning a closed model in your own cloud account or an open model you host yourself. Of the 60 groundcontrol skills, this is the only one that **lowob**'s [model guide](https://lowob.com/research/which-ai-model-for-which-skill/) starts there. If you don't have that, try the skill on the sample above or on a contract you know you're allowed to share, and keep the sensitive ones out of a chatbot until you've checked.

![Read freely, sign never. What runs alone, what needs a person, and what is never done.](https://lowob.com/assets/agents/how-to-summarize-contract-key-terms-with-ai-4.svg)

Read freely, sign never

Text version of this visual

1. Runs alone: Read the file: No change
2. Runs alone: List terms and dates: A person reads it
3. Needs a person: Sign or accept changes: Person who can sign
4. Needs a person: Reply to the vendor: Ops lead
5. Never: Send the contract anywhere: Confidential
6. Never: Fill a missing term: Not found stays not found
7. Rule: A summary is a reading aid, not a decision.

## What comes next?

Negotiating comes next. Once you have the terms and dates, [how to negotiate an AI software contract](https://lowob.com/research/how-to-negotiate-an-ai-software-contract/) covers what to push on, and [renewal emails that get a better price](https://lowob.com/research/ai-renewal-emails-that-get-a-better-price/) covers the conversation. **lowob**'s [renewal checker](https://lowob.com/synapse/renewal-checker/) is the related tool.

## What we'd do

1. Pick one real contract that is coming up for renewal. Check its confidentiality terms and your tool's data settings first.
2. Remove any names you must not share, and paste the contract and the skill.
3. Read the "not found" rows first. Then open each clause the summary points to.
4. Copy the dates list into your tracker and set a reminder 90 days before each notice deadline.
5. Send your questions to the vendor, and to a lawyer if the stakes are high.
6. Want help building your first agent? **lowob** SYNAPSE engagements start from a fixed scope. [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### Is this legal advice?

No. It is a reading aid. A person who can sign the contract reads it, and a lawyer does if the stakes are high.

### Can I paste a contract into a chatbot?

Check your own confidentiality terms and the tool's data settings first, and remove names you must not share. For sensitive contracts, **lowob**'s [model guide](https://lowob.com/research/which-ai-model-for-which-skill/) says to start on a private setup.

### Will it catch hidden clauses?

Only the ones it lists, and it can miss things. The person still reads the contract.

In this series · **lowob** AGENTS · Module 6: Research, data and operations

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [How to get a market research brief you can trust from an AI agent](https://lowob.com/research/agents/how-to-run-a-market-research-brief-with-an-ai-agent/) Research, data and operations
- [How to analyze a spreadsheet with an AI agent (and check its math)](https://lowob.com/research/agents/how-to-analyze-a-spreadsheet-with-an-ai-agent/) Research, data and operations
- [How to write the weekly story behind your dashboard with an AI agent](https://lowob.com/research/agents/how-to-write-a-dashboard-narrative-with-an-ai-agent/) Research, data and operations
- [How to sort invoices and expenses with an AI agent (that never pays or posts)](https://lowob.com/research/agents/how-to-sort-invoices-and-expenses-with-an-ai-agent/) Research, data and operations
- [How to audit your software subscriptions with an AI agent](https://lowob.com/research/agents/how-to-audit-your-software-subscriptions-with-an-ai-agent/) Research, data and operations
- [How to track policy and compliance dates with an AI agent (without invented deadlines)](https://lowob.com/research/agents/how-to-track-policy-and-compliance-dates-with-an-agent/) Research, data and operations
- [How to write a job description and screening notes with AI (without ranking people)](https://lowob.com/research/agents/how-to-write-a-job-description-and-screening-notes-with-ai/) Research, data and operations
- [How to plan your week from your calendar with an AI agent](https://lowob.com/research/agents/how-to-plan-your-week-from-your-calendar-with-an-ai-agent/) Research, data and operations

## Next move

Pick the contract with the next renewal date, find its notice deadline, and bring your questions about running this on your own files to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-how-to-summarize-contract-key-terms-with) Starts with a free one-hour consultation.

## Sources

- [Agent Skills specification](https://agentskills.io/specification)
- [Claude help: skills](https://support.claude.com/en/articles/12512180) and [Claude Code: skills](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- [Claude Agent SDK: permissions](https://code.claude.com/docs/en/agent-sdk/permissions)
- [Anthropic: computer use tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool)
- groundcontrol by **lowob**, tool entries read December 20, 2026

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). How to pull the key terms out of a contract with AI (not legal advice). **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/how-to-summarize-contract-key-terms-with-ai/](https://lowob.com/research/agents/how-to-summarize-contract-key-terms-with-ai/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added why lowob starts contracts on a private setup.
- December 23, 2026: Corrected what Anthropic's docs say about minimal privileges, and explained why the notice date can come out as November 1 or November 2.
- December 20, 2026: First published.
