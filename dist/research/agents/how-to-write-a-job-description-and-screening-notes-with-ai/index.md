# How to write a job description and screening notes with AI (without ranking people)

Source: https://lowob.com/research/agents/how-to-write-a-job-description-and-screening-notes-with-ai/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: Copy a skill that drafts a job description, removes biased phrases and writes evidence-based screening notes. It never ranks anyone. Not legal advice.

<section id="answer">

**To write a job description and screening notes with AI, give it a role brief with a pay range, have it remove age-linked phrases, and ask it to quote evidence for each must-have from each resume without scoring or ranking anyone. A person edits and posts the ad, reads every note and makes every hiring decision. Hiring tools can be regulated where you hire, so this is general information, not legal advice.**

</section>

**IN SHORT:** The agent drafts and takes notes. It never decides. For each must-have it quotes what the resume says or writes "Not shown", and it ignores names, photos, age and gaps in work history. You read the notes and make the call.

## Key facts

| Fact | Detail |
|---|---|
| A skill is a folder with a SKILL.md file | YAML front matter followed by Markdown ([Agent Skills spec](https://agentskills.io/specification)) |
| Where it goes in Claude Code | `~/.claude/skills/<name>/SKILL.md` or `.claude/skills/<name>/SKILL.md` ([Claude Code docs](https://code.claude.com/docs/en/skills)) |
| Where it goes on claude.ai | ZIP the folder and upload at Customize > Skills > + > "Upload a skill"; code execution must be on ([Claude help](https://support.claude.com/en/articles/12512180)) |
| Claude | $20 a month or $17 on annual billing ($200) ([groundcontrol](https://lowob.com/research/ground-control/directory/)) |
| Hiring-vendor prices | Not read by **lowob** as of December 20, 2026 |

## The opening five

### Want this? Copy this skill

Want a plain-language job description drafted from a short role brief, plus screening notes that quote evidence from each resume for each must-have? Copy this skill. The agent never ranks, shortlists or rejects anyone, and a person posts and decides. Not legal advice.

````markdown
---
name: job-description-and-screening-notes
description: Drafts a plain-language job description from a role brief, then, when given a resume and the must-have criteria, writes screening notes that quote evidence for each criterion. Never ranks candidates, never recommends advancing or rejecting anyone, and never uses names, photos, age, gaps or other personal traits. A person makes every hiring decision and posts every ad. Use for job descriptions, interview scorecards and resume notes. Not legal advice.
---

# Job description and screening notes

## Part A: job description
Input: the role brief (job title, team, what the person will do, must-haves, pay range, location). If pay range or location is missing, ask. Never invent a pay range.
1. Title, one-sentence summary, 5 to 7 responsibilities (start each with a verb), at most 5 must-haves, then nice-to-haves.
2. Each must-have is something a person could show with evidence (a skill, a tool, a result), not a trait. Do not require a degree unless the user says it is needed.
3. Use plain words. Remove coded or age-linked phrases ("rockstar", "digital native", "young and energetic", "recent graduate") and tell the user what you removed.
4. End with "How we hire": the steps in order and who decides at each. Leave names blank for the user to fill.

## Part B: screening notes
Input: the must-have list from Part A and one resume or application at a time.
1. For each must-have, write `Evidence:` with a quote or fact from the resume, or `Not shown` if the resume does not say. Never guess from the school, the employer, the name or the dates.
2. Add `Questions to ask` for anything marked Not shown or unclear (2 at most per criterion).
3. Do not score, rank or compare people. Do not write "strong", "weak", "fit" or any advance/reject advice.
4. Ignore name, photo, gender, age, nationality, family status, health, and gaps in work history.

## Output
Part A: the draft ad. Part B: `| Must-have | Evidence | Questions to ask |` for the one resume, then one line: "A person decides. Nothing here is a recommendation."

## Rules
- The agent drafts only. A person posts the ad and makes every hiring decision.
- If the user asks you to rank, shortlist or reject, say you can't and offer the notes table for each person instead.
- Hiring tools can fall under local and national rules; this is not legal advice. Tell the user to check the rules where they hire.
````

This is a new skill written for this piece, validated with `agentskills validate`. It deliberately refuses to rank, because hiring tools can fall under local and national rules.

### Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `job-description-and-screening-notes`, ZIP the folder, and upload it at Customize > Skills > + > "Upload a skill" ([Claude help](https://support.claude.com/en/articles/12512180)). This needs code execution turned on. Menu names move, so check the current help article.
- **Claude Code:** save it to `.claude/skills/job-description-and-screening-notes/SKILL.md` in a project, or `~/.claude/skills/job-description-and-screening-notes/SKILL.md` for every project, then type `/job-description-and-screening-notes` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI Academy](https://openai.com/academy/skills)). Which ChatGPT plans include skills is not confirmed as of December 20, 2026.
- **First message:**

The pay range is yours to supply. The skill will not invent one.

```text
Role brief: Operations Coordinator, Operations team, remote in the US. Pay range $52,000 to $62,000 a year. They will schedule meetings, track vendor invoices and renewals, prepare new-hire checklists and update the weekly operations sheet. We want a young, energetic digital native who can manage calendars, use spreadsheets and write clear emails.
Then screen this resume against the must-haves: "Managed calendars for 3 partners at a legal office, 2019-2022. Wrote vendor and client correspondence. Career break 2022-2024 (family)."
```

### What you should see

Tested by **lowob** on December 20, 2026, following the skill text exactly. The role and the resume are made up. Your wording will differ; the shape should not.

**Part A: job description (draft)**

```text
Operations Coordinator · Operations · Remote in the US · Pay: $52,000 to $62,000 a year (your range)
Summary: Keep the company's day-to-day running: scheduling, vendors, onboarding and the weekly numbers.
Responsibilities: Schedule and confirm client and vendor meetings. Track vendor invoices and renewal dates. Prepare each new hire's first-week checklist. Update the weekly operations sheet. Answer first-line staff questions. Flag problems to the ops lead.
Must-haves: 1) Has kept a schedule or calendar for several people. 2) Has used a spreadsheet to track numbers (formulas or pivot tables). 3) Has written clear emails to people outside the company.
Nice-to-haves: HubSpot or similar; has onboarded new staff.
How we hire: 1) Application read by [name]. 2) 30-minute call with [name]. 3) Work sample. 4) Decision by [name].
Removed: "young, energetic digital native" (age-linked). Replaced with the three must-haves above, each tied to something a person can show.
```

**Part B: screening notes (resume 1)**

```text
| Must-have | Evidence | Questions to ask |
|---|---|---|
| Kept a schedule for several people | "Managed calendars for 3 partners at a legal office, 2019-2022" | None |
| Used a spreadsheet to track numbers | Not shown | What have you tracked in a spreadsheet, and with what formulas? |
| Clear emails to people outside the company | "Wrote vendor and client correspondence" | Can you share a short example? |

A person decides. Nothing here is a recommendation.
```

Look at what did not happen. There is no score, no ranking, no "strong fit", and the 2022 to 2024 career break was ignored.

Visual: A biased phrase removed

1. Before (Input says): "A young, energetic digital native who can manage calendars."
2. After (The ad says): "Has kept a schedule for several people." (phrase removed and listed)
### Make it yours

- Change the must-haves to your role. Keep them to five, and make each one something a person can show.
- Add a pay range and location. The skill asks if they are missing and never invents a range.
- Add your real hiring steps and names to "How we hire".
- To compare people, ask for the same table for each resume, one at a time. Never ask it to rank.

### When it goes wrong

- **It ranks or advises anyway.** The Rules tell it to refuse. Say "notes only".
- **It guesses from the school or employer.** "Evidence" must be a quote. Otherwise it should say "Not shown".
- **Biased phrases creep back into the ad.** Read the "Removed" list every time.
- **Hiring rules apply.** Some places regulate automated hiring tools. Check yours.

## What does the agent do, and what does it never do?

It drafts a job description from your brief and, one resume at a time, writes a notes table that quotes evidence. It never ranks, scores, shortlists, rejects, contacts anyone or recommends advancing a candidate. It also ignores name, photo, gender, age, nationality, family status, health and gaps in work history.

Picture Quillmoor, a made-up 12-person company that needs an Operations Coordinator. The agent drafts the ad. The ops lead edits and posts it, then reads the notes table for each resume before the call.

Visual: From a brief to an ad and notes

1. Input: Role brief and pay range
2. Agent step: Draft ad and remove biased phrases
3. Person approves: Ops lead edits and posts
4. Input: One resume at a time
5. Agent step: Quote evidence per must-have
6. Person approves: Person decides

## What goes into the job description?

A title, a one-sentence summary, five to seven responsibilities that each start with a verb, at most five must-haves and then the nice-to-haves. Each must-have has to be something a person could show with evidence (a skill, a tool, a result), not a trait. It doesn't require a degree unless you say one is needed. It ends with "How we hire": the steps in order and who decides at each, with names left blank for you.

The skill asks for a pay range and location if they're missing. It never makes a pay range up.

## Which phrases does it remove?

Coded or age-linked ones, such as "rockstar", "digital native", "young and energetic" and "recent graduate". In the test, "a young, energetic digital native who can manage calendars" became "has kept a schedule for several people". The skill lists what it removed, so read that list. It removes some phrases. It can't promise a fair ad.

Visual: This agent's five parts

1. Model, used. Any capable chat model
2. Instructions, used. Never rank or advise
3. Skills, used. job-description-and-screening-notes (new)
4. Tools, not used
5. Memory, not used

## What are screening notes, and why not scores?

For each must-have, the note says `Evidence:` with a quote or fact from the resume, or "Not shown". It never guesses from the school, the employer, the name or the dates. A score invites a ranking, and a ranking is a decision made by a tool. Notes keep the decision with you. In the test, the resume showed calendars and correspondence but nothing on spreadsheets, so that row said "Not shown" rather than "probably".

## What are "questions to ask" for?

They turn a gap into a conversation. Anything "Not shown" or unclear gets up to two questions per criterion, such as "What have you tracked in a spreadsheet, and with what formulas?" The agent doesn't treat the gap as a negative.

## Which rules may apply to you?

Rules on using AI in hiring vary by place. New York City, California and the EU have specific ones, so check the rules where you hire before you use AI to screen candidates. Start with [New York City's page on automated employment decision tools](https://www.nyc.gov/site/dca/about/automated-employment-decision-tools.page), and ask an employment lawyer or HR adviser where you hire. This is general information, not legal advice.

## Who decides?

A person, at every step.

Visual: Draft freely, decide never

1. Runs alone: Draft the ad: A person edits
2. Runs alone: Write evidence notes: A person reads them
3. Needs a person: Post the ad: Ops lead
4. Needs a person: Decide who advances: Hiring person
5. Never: Rank or score people: Regulated and unfair to people
6. Never: Use name, age, gaps or photo: Ignored by design
7. Rule: Notes inform a person; they never decide.
That's **lowob**'s own line too: **lowob** doesn't use agents to decide anything about people. For approval gates in general, see [AI security, identity and governance](https://lowob.com/synapse/stack/ai-security-identity-and-governance/).

## What we'd do

1. Write the role brief: title, team, what they'll do, must-haves, pay range and location.
2. Run Part A and read the "Removed" list. Edit the ad yourself, then post it yourself.
3. Check the rules where you hire before using any tool on resumes. Ask a lawyer or HR adviser.
4. Run Part B on one resume at a time. Read each "Not shown" as a question, not a mark against anyone.
5. Make every advance or reject call yourself, and keep your own reasons.
6. Want help building your first agent? **lowob** SYNAPSE engagements start from a fixed scope. [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### Can AI rank my candidates?

This skill doesn't, on purpose. Ranking tools can be regulated, so check the rules where you hire.

### Will it remove bias?

It removes some biased phrases and ignores names and gaps. It can't guarantee fairness.

### Who posts the job?

A person, after reading the draft.

## Sources

- [Agent Skills specification](https://agentskills.io/specification)
- [Claude help: skills](https://support.claude.com/en/articles/12512180) and [Claude Code: skills](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- [NYC Department of Consumer and Worker Protection: automated employment decision tools](https://www.nyc.gov/site/dca/about/automated-employment-decision-tools.page)
- [groundcontrol deadlines](https://lowob.com/research/ground-control/deadlines/)
- groundcontrol by **lowob**, tool entries read December 20, 2026

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [The 10 AI Regulatory Dates to Watch Through 2027](https://lowob.com/research/the-10-ai-regulatory-dates-to-watch-through-2027/)
- [Funding deadlines.Grants, accelerators, pitch competitions.](https://lowob.com/research/ground-control/deadlines/)
- [A Deadline Database Built on Verified Dates](https://lowob.com/research/a-deadline-database-that-does-not-invent-urgency/)
- [The Best AI Security and Governance Tools for 2027](https://lowob.com/synapse/stack/ai-security-identity-and-governance/)
