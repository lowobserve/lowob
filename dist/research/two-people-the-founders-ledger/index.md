# Two People: The Founders' Ledger

Source: https://lowob.com/research/two-people-the-founders-ledger/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-10-07
Updated: 2026-12-23
Function: Strategy

> Summary: At two people, the enterprise brain is one document and a weekly habit: a line per decision, with the reason, what was rejected and the disagreement.

At two people, the enterprise brain is a single document and a weekly habit. Its job is to stop two honest people remembering the same decision differently, and at this stage it's worth more than any tool you could buy. It's one append-only ledger with one line per material decision, giving its reason, what was rejected, what would prove it wrong and where the founders disagreed, and you review it for 30 minutes a week.

![Steps: Assume your memories differ. Founders remember decisions differently because memory favors their own view.; Write the disagreement down. Recording who held which view, at the time, defuses the argument later.; Add a falsifier. What would prove the decision wrong, and when to check.; Keep the habit small. One document, 30 minutes a week, AI drafting with human acceptance.; Build nothing else yet. No knowledge base, taxonomy, tagging scheme or integrations beyond transcription.](https://lowob.com/assets/research/visuals/two-people-the-founders-ledger-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the steps in this piece.*

This is the first rung of [The scale ladder](https://lowob.com/research/the-scale-ladder/), the series on how a company's decision record should change as it grows. If there are two of you, the problem the record has to solve is false shared memory.

Two founders make dozens of significant decisions in the first year, mostly in conversation, whether that's on a walk, on a call or in a message thread at 11pm. Both of them remember those decisions, but they remember them differently.

## Why two honest founders remember differently

It isn't a trust problem. Memory is reconstructive, so each founder holds on to the version that fits their own view of why something was decided, and over months the two versions drift apart.

The research on joint work explains the mechanism. In Ross and Sicoly's classic 1979 study, married couples each estimated their own share of household tasks, including making important decisions. Added together, the estimates exceeded 100%, so at least one partner had to be wrong. Caruso, Epley and Bazerman, reviewing that work in 2006, attribute the pattern mainly to accessibility: people notice and recall their own contributions more easily than other people's. In their own study of academic co-authors, they multiplied each author's self-assessed share by the number of authors, so anything over 100% means people were claiming too much on average. Authors who did not first consider their colleagues' contributions came out at about 140%.

Two founders are in much the same position, with higher stakes. The drift tends to show up at the worst moments, like a disagreement about direction, a conversation in front of an investor, or a stretch when the co-founder relationship is already under strain.

The cost of that strain is large. CNN, reporting Harvard Business School professor Noam Wasserman's research on 10,000 founders, gave the figure that 65% of high-potential startups fail because of conflict among co-founders. The same reporting noted that teams of friends and family failed most often, because they avoided difficult conversations to protect feelings. A written record cannot prevent conflict, but it removes one common fuel for it: two sincere and incompatible accounts of the same decision.

## The ledger

It's one append-only document that both founders can see, and each material decision gets a short entry.

| Field | What goes in it | Why it matters |
| --- | --- | --- |
| Date and decision | One line, written as a commitment | Fixes what was decided before memory edits it |
| Why | A sentence or two | The reason is what drifts first |
| What was rejected | The options not taken | Stops the same debate restarting from zero |
| What would prove it wrong, and when to check | A falsifier with a date | Turns a decision into a judgment that can be checked |
| Where the founders disagreed | Who held which view, and what was agreed | Defuses the argument before it becomes a grievance |
| Link to the evidence | The call note, email or numbers | Keeps the source alive behind the summary |

The disagreement line is the easiest one to skip, and it's the one you'll most need. "We disagreed on the price; A wanted higher; we went with B's view and agreed to review after twenty deals" is a far better artifact than two memories of the same argument. It should also help with the bias above, since writing down the other founder's view at the time is close in spirit to the "consider the other person's contribution" step that reduced overclaiming in Caruso's study, from about 140% to about 123% on average.

The falsifier line matters for a different reason, which is that you can't learn from a decision with no stated test, at any size. The piece [The field that makes a record a judgment](https://lowob.com/research/the-field-that-makes-a-record-a-judgment/) sets out why this one field separates judgment from a press release, and the explainer [What is a decision record?](https://lowob.com/research/what-is-a-decision-record/) covers the basic structure.

Append-only means entries are never edited away. When the founders change their minds, they write a new entry that names the old one and says why. Software teams reached the same convention independently, and Michael Nygard's 2011 format for architecture decision records keeps a reversed decision and marks it as superseded, because it still matters that the choice was once made.

## The habit

Once a week, take thirty minutes to read last week's entries, add any that were missed and check any falsifier whose date has passed. That's the entire system.

AI makes this cheaper. Record and transcribe the founders' calls, with everyone's consent, and have a model draft candidate ledger entries from them for the founders to correct and accept, so capture drops from a chore to a few minutes of editing. The ranking of [AI notetakers for decision capture](https://lowob.com/research/top-5-ai-notetakers-for-decision-capture/) compares tools on what matters here, which is extracting what was decided and why, and the explainer on [conversation intelligence](https://lowob.com/research/what-is-conversation-intelligence/) covers the wider category.

Treat a model's draft as a proposal, since it only becomes the record once the founders accept or correct each entry, and keep the transcript linked as the source. If you're choosing a tool, the [Top 5 tools for a founders' decision ledger](https://lowob.com/research/top-5-tools-for-a-founders-decision-ledger/) notes that none of the common options is truly append-only, so the discipline has to come from the habit.

## Uses you will discover

**Investor updates get much easier.** The ledger already records what was decided and why, and that's most of what a good update contains.

**Due diligence becomes easier.** When a buyer or a lead investor asks why the company pivoted, you can show them the entry, written at the time.

**The first hire gets context.** When the third person joins, the ledger is by far their best onboarding document. Getting them up to speed is the problem of the next rung, covered in [Ten people: the first stranger](https://lowob.com/research/ten-people-the-first-stranger/).

## What not to build

Skip the knowledge base, the taxonomy, the tagging scheme and any integrations beyond transcription. At two people, every hour spent on infrastructure is an hour you're not spending on customers, and the structure will be wrong by the time it matters anyway.

The arithmetic supports holding back. Two people have exactly one communication channel between them, and Brooks's n(n-1)/2 formula doesn't start to bite until the team grows. At this size you can find information easily enough and there's hardly anyone to coordinate, so the problem is agreeing on one version of a handful of decisions. A document and a habit solve that, and anything larger is solving a problem from a higher rung.

**In practice:** start one shared, append-only decision document today and record disagreements explicitly, with who held which view. Hold a 30-minute weekly review and check falsifiers on their dates, and use transcription and AI drafting to keep capture under five minutes a week.

## What would prove this wrong

This would be wrong if founding teams with no written decision record turned out to have no more disputes about past decisions, and no slower onboarding of early hires, than teams with one. The overclaiming research suggests that's unlikely, but it hasn't been tested on founding teams directly.

## What lowob would do

- **Assume your memories differ.** Founders remember decisions differently because memory favors their own view. It's rarely a trust problem.
- **Write the disagreement down.** Recording who held which view, at the time, defuses the argument later.
- **Add a falsifier.** What would prove the decision wrong, and when to check.
- **Keep the habit small.** One document, 30 minutes a week, AI drafting with human acceptance.
- **Build nothing else yet.** No knowledge base, taxonomy, tagging scheme or integrations beyond transcription.

## Common questions

### How should co-founders keep track of decisions?

Keep one shared, append-only document with an entry per material decision: date, decision, why, what was rejected, what would prove it wrong and when, and where the founders disagreed. Review it for 30 minutes a week.

### Why do co-founders remember decisions differently?

Memory is reconstructive and favors each person's own contribution. In studies of couples and academic co-authors, people's estimates of their own share of joint work came to more than 100% on average.

### Can AI help founders keep a decision log?

Yes. Record and transcribe calls with everyone's consent and have a model draft candidate entries, which the founders correct and accept. Keep the transcript linked as the source.

### What is the best tool for a startup decision log?

A shared document both founders can edit and export is enough. The discipline of never overwriting old entries matters more than the tool, since most common tools let anyone edit history.

## Sources and notes

- [Caruso, Epley and Bazerman, The costs and benefits of undoing egocentric responsibility assessments in groups](https://anderson-review.ucla.edu/wp-content/uploads/2021/03/Caruso-et_al_Undoing_Egocentrism_JPSP2006.pdf), Journal of Personality and Social Psychology, 2006. Summarizes Ross and Sicoly (1979); studies of couples and academics, with no founders in the samples.
- [CNN Money, Fighting co-founders doom startups](https://money.cnn.com/2014/02/24/smallbusiness/startups-entrepreneur-cofounder), February 24, 2014. Secondary reporting of Noam Wasserman's research; methods not described in the article.
- [Michael Nygard, Documenting Architecture Decisions](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions), November 15, 2011. Practitioner essay on software teams.
- [Project Wizards, Brooks's law (glossary)](https://www.projectwizards.net/en/project-management-glossary/brooks-law). Vendor glossary summarizing Brooks's 1975 book; the formula counts possible channels.
- The ledger fields table is **lowob**'s framework.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Two People: The Founders' Ledger. **lowob**. Published October 7, 2026, updated December 23, 2026. [https://lowob.com/research/two-people-the-founders-ledger/](https://lowob.com/research/two-people-the-founders-ledger/)

BibTeX

```
@online{lowob2026twopeoplethefoundersledg,
  author  = {{lowob RESEARCH}},
  title   = {Two People: The Founders' Ledger},
  organization = {lowob},
  date    = {2026-10-07},
  urldate = {2026-10-07},
  url     = {https://lowob.com/research/two-people-the-founders-ledger/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected how the 140% and 123% figures from the co-author study were calculated.
- Oct 7, 2026: First published.

## Next move

Open one shared document today, write entries for the last three material decisions, including where you disagreed, and put a 30-minute weekly review in both calendars.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
