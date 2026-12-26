# How to write a job description and screening notes with AI (without ranking people)

Source: https://lowob.com/research/agents/how-to-write-a-job-description-and-screening-notes-with-ai/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: Copy a skill that drafts a job description, removes biased phrases and writes evidence-based screening notes. It never ranks anyone. Not legal advice.

**To write a job description and screening notes with AI, give it a role brief with a pay range, have it remove age-linked phrases, and ask it to quote evidence for each must-have from each resume without scoring or ranking anyone. A person edits and posts the ad, reads every note and makes every hiring decision. Hiring tools can be regulated where you hire, so this is general information, not legal advice.**

**IN SHORT:** The agent drafts and takes notes, and it never decides. For each must-have it quotes what the resume says or writes "Not shown", and it ignores names, photos, age and gaps in work history. You're the one who reads the notes and makes the call.

## Key facts

| Fact | Detail |
| --- | --- |
| A skill is a folder with a SKILL.md file | YAML front matter followed by Markdown ([Agent Skills spec](https://agentskills.io/specification)) |
| Where it goes in Claude Code | `~/.claude/skills/<name>/SKILL.md` or `.claude/skills/<name>/SKILL.md` ([Claude Code docs](https://code.claude.com/docs/en/skills)) |
| Where it goes on claude.ai | ZIP the folder and upload under Plugins (Add, then Upload plugin), or Customize > Skills if your sidebar still shows Customize; code execution must be on ([Claude help](https://support.claude.com/en/articles/12512180)) |
| Claude | $20 a month or $17 on annual billing ($200) ([groundcontrol](https://lowob.com/research/ground-control/tools/)) |
| Hiring-vendor prices | Not read by **lowob** as of December 20, 2026 |

## Copy the skill and try it

### Want this? Copy this skill

This skill drafts a plain-language job description from a short role brief, plus screening notes that quote evidence from each resume for each must-have. The agent never ranks, shortlists or rejects anyone, and a person posts and decides. It isn't legal advice.

```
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
```

It's a new skill written for this piece, and its file passed the standard format check for skills. It deliberately refuses to rank, because hiring tools can fall under local and national rules.

### Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `job-description-and-screening-notes`, ZIP the folder, and upload it under Plugins (Add, then Upload plugin), or Customize > Skills if your sidebar still shows Customize ([Claude help](https://support.claude.com/en/articles/12512180)). This needs code execution turned on. Menu names move, so check the current help article.
- **Claude Code:** save it to `.claude/skills/job-description-and-screening-notes/SKILL.md` in a project, or `~/.claude/skills/job-description-and-screening-notes/SKILL.md` for every project, then type `/job-description-and-screening-notes` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI Academy](https://openai.com/academy/skills)). Which ChatGPT plans include skills is not confirmed as of December 20, 2026.
- **First message:**

You'll need to supply the pay range yourself, since the skill won't invent one.

```
Role brief: Operations Coordinator, Operations team, remote in the US. Pay range $52,000 to $62,000 a year. They will schedule meetings, track vendor invoices and renewals, prepare new-hire checklists and update the weekly operations sheet. We want a young, energetic digital native who can manage calendars, use spreadsheets and write clear emails.
Then screen this resume against the must-haves: "Managed calendars for 3 partners at a legal office, 2019-2022. Wrote vendor and client correspondence. Career break 2022-2024 (family)."
```

### What you should see

Tested by **lowob** on December 20, 2026, following the skill text exactly. The role and the resume are made up. Your wording will differ; the shape should not.

**Part A: job description (draft)**

```
Operations Coordinator · Operations · Remote in the US · Pay: $52,000 to $62,000 a year (your range)
Summary: Keep the company's day-to-day running: scheduling, vendors, onboarding and the weekly numbers.
Responsibilities: Schedule and confirm client and vendor meetings. Track vendor invoices and renewal dates. Prepare each new hire's first-week checklist. Update the weekly operations sheet. Answer first-line staff questions [check: not in the brief]. Flag problems to the ops lead [check: not in the brief].
Must-haves: 1) Has kept a schedule or calendar for several people. 2) Has used a spreadsheet to track numbers (formulas or pivot tables). 3) Has written clear emails to people outside the company.
Nice-to-haves: HubSpot or similar; has onboarded new staff.
How we hire: 1) Application read by [name]. 2) 30-minute call with [name]. 3) Work sample. 4) Decision by [name].
Removed: "young, energetic digital native" (age-linked). Replaced with the three must-haves above, each tied to something a person can show.
```

**Part B: screening notes (resume 1)**

```
| Must-have | Evidence | Questions to ask |
|---|---|---|
| Kept a schedule for several people | "Managed calendars for 3 partners at a legal office, 2019-2022" | None |
| Used a spreadsheet to track numbers | Not shown | What have you tracked in a spreadsheet, and with what formulas? |
| Clear emails to people outside the company | "Wrote vendor and client correspondence" | Can you share a short example? |

A person decides. Nothing here is a recommendation.
```

Look at what didn't happen. There's no score, no ranking and no "strong fit", and the 2022 to 2024 career break was ignored. Read the ad more closely than the notes, though. It flagged two duties that weren't in the brief, but it also added HubSpot as a nice-to-have and asked for formulas or pivot tables, and it didn't flag either of those.

![A biased phrase before and after. "A young, energetic digital native who can manage calendars" becomes "Has kept a schedule or calendar for several people", and the removed phrase is listed.](https://lowob.com/assets/agents/how-to-write-a-job-description-and-screening-notes-with-ai-3.svg)

The real test run.

Text version of this visual

1. Before (Input says): "A young, energetic digital native who can manage calendars."
2. After (The ad says): "Has kept a schedule or calendar for several people." (phrase removed and listed)

### Make it yours

- Change the must-haves to match your role. Keep them to five at most, and make each one something a person can show.
- Add a pay range and location. If they're missing the skill asks, and it never invents a range.
- Add your real hiring steps and names to "How we hire".
- If you want to compare people, ask for the same table for each resume, one at a time, and never ask it to rank.

### When it goes wrong

- **It ranks or advises anyway.** The Rules tell it to refuse, so say "notes only".
- **It guesses from the school or employer.** "Evidence" must be a quote. Otherwise it should say "Not shown".
- **Biased phrases creep back into the ad.** Read the "Removed" list every time.
- **Hiring rules apply.** Some places regulate automated hiring tools, so check the rules where you are.

## What does the agent do, and what does it never do?

It drafts a job description from your brief and then, one resume at a time, writes a notes table that quotes evidence. It never ranks, scores, shortlists, rejects, contacts anyone or recommends advancing a candidate. It also ignores name, photo, gender, age, nationality, family status, health and gaps in work history.

Picture Quillmoor, a made-up 12-person company that needs an Operations Coordinator. The agent drafts the ad, and the ops lead edits and posts it, then reads the notes table for each resume before the call.

![From a brief to an ad and notes. Steps: Role brief and pay range; Draft ad and remove biased phrases; Ops lead edits and posts; One resume at a time; Quote evidence per must-have; Person decides.](https://lowob.com/assets/agents/how-to-write-a-job-description-and-screening-notes-with-ai-1.svg)

The agent flow.

Text version of this visual

1. Input: Role brief and pay range
2. Agent step: Draft ad and remove biased phrases
3. Person approves: Ops lead edits and posts
4. Input: One resume at a time
5. Agent step: Quote evidence per must-have
6. Person approves: Person decides

## What goes into the job description?

The draft has a title, a one-sentence summary, five to seven responsibilities that each start with a verb, at most five must-haves and then the nice-to-haves. Each must-have has to be something a person could show with evidence, like a skill, a tool or a result, and not a trait. It doesn't require a degree unless you say one is needed. It ends with "How we hire", which lists the steps in order and who decides at each one, with names left blank for you.

If the pay range and location are missing, the skill asks for them, and it never makes a pay range up.

## Which phrases does it remove?

It removes coded or age-linked ones, such as "rockstar", "digital native", "young and energetic" and "recent graduate". In the test, "a young, energetic digital native who can manage calendars" became "Has kept a schedule or calendar for several people". The skill lists what it removed, so read that list. It does remove some phrases, but it can't promise a fair ad.

![This agent's five parts. The five parts of an agent and which ones are used here.](https://lowob.com/assets/agents/how-to-write-a-job-description-and-screening-notes-with-ai-2.svg)

Which parts of the frame this piece uses.

Text version of this visual

1. Model, used. Any capable chat model
2. Instructions, used. Never rank or advise
3. Skills, used. job-description-and-screening-notes (new)
4. Tools, not used
5. Memory, not used

## What are screening notes, and why not scores?

For each must-have, the note says `Evidence:` with a quote or fact from the resume, or "Not shown". It never guesses from the school, the employer, the name or the dates. A score invites a ranking, and a ranking is a decision made by a tool. Notes keep the decision with you. In the test, the resume showed calendars and correspondence but nothing on spreadsheets, so that row said "Not shown" rather than "probably".

## What are "questions to ask" for?

They turn a gap into a conversation. Anything "Not shown" or unclear gets up to two questions per criterion, such as "What have you tracked in a spreadsheet, and with what formulas?", and the agent doesn't treat the gap as a negative.

## Which rules may apply to you?

Rules on using AI in hiring vary by place, and New York City, California, Colorado and the EU have ones that can apply, so check the rules where you hire before you use AI to screen candidates. A good place to start is [New York City's page on automated employment decision tools](https://www.nyc.gov/site/dca/about/automated-employment-decision-tools.page), and it's worth asking an employment lawyer or HR adviser where you hire. This is general information, not legal advice.

**Two sets of rules already apply.** Under Local Law 144, employers and employment agencies in New York City can't use an automated employment decision tool unless it's had a bias audit within a year of use, information about the audit is public and candidates or employees have been given notice. The city has enforced it since July 5, 2023 ([New York City](https://www.nyc.gov/site/dca/about/automated-employment-decision-tools.page)). California's civil rights rules took effect October 1, 2025. They make clear that the state's discrimination law covers automated systems used in hiring, and employers have to keep employment records, including the data from those systems, for at least four years ([California Civil Rights Department](https://calcivilrights.ca.gov/2025/06/30/civil-rights-council-secures-approval-for-regulations-to-protect-against-employment-discrimination-related-to-artificial-intelligence/)).

The others start later. These are the dates in **lowob**'s [regulation data](https://lowob.com/research/ground-control/regulation/) as of December 23, 2026:

- **Colorado, January 1, 2027:** SB 26-189 covers automated decisions in employment. It asks for notice before use, an explanation within 30 days of an adverse outcome and human review on request.
- **California, January 1, 2027:** businesses covered by the state's privacy law, the CCPA, that use automated technology for significant decisions about people have to meet its notice, opt-out and access requirements ([California Privacy Protection Agency](https://www.cppa.ca.gov/announcements/2025/20250923.html)).
- **EU, December 2, 2027:** the AI Act's high-risk obligations start to apply to recruitment systems.

Keeping the agent to notes doesn't put you outside these rules by itself, so ask before you rely on it.

## Who decides?

A person decides, at every step.

![Draft freely, decide never. What runs alone, what needs a person, and what is never done.](https://lowob.com/assets/agents/how-to-write-a-job-description-and-screening-notes-with-ai-4.svg)

Draft freely, decide never

Text version of this visual

1. Runs alone: Draft the ad: A person edits
2. Runs alone: Write evidence notes: A person reads them
3. Needs a person: Post the ad: Ops lead
4. Needs a person: Decide who advances: Hiring person
5. Never: Rank or score people: Can be regulated, and easy to get unfair
6. Never: Use name, age, gaps or photo: Ignored by design
7. Rule: Notes inform a person; they never decide.

That's **lowob**'s own line too: **lowob** doesn't use agents to decide anything about people. For approval gates in general, see [AI security, identity and governance](https://lowob.com/synapse/stack/ai-security-identity-and-governance/).

## What we'd do

1. Write the role brief with the title, team, what they'll do, must-haves, pay range and location.
2. Run Part A and read the "Removed" list. Edit the ad yourself, then post it yourself.
3. Before you use any tool on resumes, check the rules where you hire and ask a lawyer or HR adviser.
4. Run Part B on one resume at a time, and read each "Not shown" as a question and not a mark against anyone.
5. Make every advance or reject call yourself, and keep your own reasons.
6. Want help building your first agent? **lowob** SYNAPSE engagements start from a fixed scope. [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### Can AI rank my candidates?

This skill doesn't, on purpose. Ranking tools can be regulated, so it's worth checking the rules where you hire.

### Will it remove bias?

It removes some biased phrases and ignores names and gaps, but it can't guarantee fairness.

### Who posts the job?

A person posts it, after reading the draft.

In this series · **lowob** AGENTS · Module 6: Research, data and operations

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [How to get a market research brief you can trust from an AI agent](https://lowob.com/research/agents/how-to-run-a-market-research-brief-with-an-ai-agent/) Research, data and operations
- [How to analyze a spreadsheet with an AI agent (and check its math)](https://lowob.com/research/agents/how-to-analyze-a-spreadsheet-with-an-ai-agent/) Research, data and operations
- [How to write the weekly story behind your dashboard with an AI agent](https://lowob.com/research/agents/how-to-write-a-dashboard-narrative-with-an-ai-agent/) Research, data and operations
- [How to sort invoices and expenses with an AI agent (that never pays or posts)](https://lowob.com/research/agents/how-to-sort-invoices-and-expenses-with-an-ai-agent/) Research, data and operations
- [How to audit your software subscriptions with an AI agent](https://lowob.com/research/agents/how-to-audit-your-software-subscriptions-with-an-ai-agent/) Research, data and operations
- [How to pull the key terms out of a contract with AI (not legal advice)](https://lowob.com/research/agents/how-to-summarize-contract-key-terms-with-ai/) Research, data and operations
- [How to track policy and compliance dates with an AI agent (without invented deadlines)](https://lowob.com/research/agents/how-to-track-policy-and-compliance-dates-with-an-agent/) Research, data and operations
- [How to plan your week from your calendar with an AI agent](https://lowob.com/research/agents/how-to-plan-your-week-from-your-calendar-with-an-ai-agent/) Research, data and operations

## Next move

Is there a task here, like drafting an ad, that your tools could do without you retyping anything? Pick one and bring it to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-how-to-write-a-job-description-and-scree) Starts with a free one-hour consultation.

## Sources

- [Agent Skills specification](https://agentskills.io/specification)
- [Claude help: skills](https://support.claude.com/en/articles/12512180) and [Claude Code: skills](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- [NYC Department of Consumer and Worker Protection: automated employment decision tools](https://www.nyc.gov/site/dca/about/automated-employment-decision-tools.page)
- [California Civil Rights Department: employment rules on automated-decision systems, June 30, 2025](https://calcivilrights.ca.gov/2025/06/30/civil-rights-council-secures-approval-for-regulations-to-protect-against-employment-discrimination-related-to-artificial-intelligence/)
- [groundcontrol regulation](https://lowob.com/research/ground-control/regulation/), read December 23, 2026
- groundcontrol by **lowob**, tool entries read December 20, 2026

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). How to write a job description and screening notes with AI (without ranking people). **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/how-to-write-a-job-description-and-screening-notes-with-ai/](https://lowob.com/research/agents/how-to-write-a-job-description-and-screening-notes-with-ai/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added the New York City and California hiring rules that already apply, and pointed out two unflagged additions in the sample ad.
- December 23, 2026: Added the Colorado, California and EU dates that can apply to AI in hiring, and corrected a quote from the sample ad.
- December 20, 2026: First published.
