# The Reason Nobody Types

Source: https://lowob.com/research/the-reason-nobody-types/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-08-26
Updated: 2026-12-23
Function: Strategy

> Summary: The operative reason for many decisions is political, personal, embarrassing or legally sensitive. Records that hold only the sayable reason mislead.

The operative reason for a lot of decisions is political, personal, embarrassing or legally sensitive. If a system only records the reason people are willing to say out loud, you get clean, coherent and quietly false records, and precedent built on them misleads. Research on organizational silence and psychological safety explains why people hold back, and Gary Klein's premortem shows that framing a question differently changes what people will say. No design fully fixes this, but a completeness flag, scoped visibility, a cynic's question and outcome write-back can narrow the gap.

![Steps: Coherent is not complete. A record with only the sayable reason misleads every later reader.; Match the fix to the kind. Flag, scope, ask the cynic's question, or hand it to counsel.; Treat AI-drafted rationales as drafts. Fluent explanations can omit the real driver.; Let outcomes do the auditing. Stated reasons that keep failing to predict results probably aren't the whole story.](https://lowob.com/assets/research/visuals/the-reason-nobody-types-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the steps in this piece.*

Ask anyone who has run decision reviews and they'll tell you the stated reason and the operative reason often differ. The deal was approved partly because the sponsor is leaving and wanted a win. The vendor was chosen because the alternative's team burned someone two years ago. The launch slipped because nobody had the capacity, whatever the memo said about market conditions. None of that gets typed into a shared system.

This matters more for judgment systems than for any other kind of record. A [decision record](https://lowob.com/research/what-is-a-decision-record/) exists to be reused as precedent. If the stated reasons are systematically incomplete, precedent misleads, and the next person sees a coherent rationale and copies a decision whose real driver no longer applies.

## Why the sayable reason wins

Organizational research has been describing this for a quarter of a century. Elizabeth Morrison and Frances Milliken's 2000 paper in the Academy of Management Review introduced "organizational silence", which is the collective withholding of concerns, information and opinions, made the default by managerial beliefs and organizational structures. A decision log doesn't escape those forces. It inherits them, and it adds permanence.

Amy Edmondson's 1999 study of 51 work teams in a manufacturing company defined team psychological safety as "a shared belief held by members of a team that the team is safe for interpersonal risk taking". Teams with more of it showed more learning behavior, like seeking feedback, discussing errors and experimenting. And writing the real reason for a decision into a system your colleagues can read is a very direct way of taking an interpersonal risk.

AI brings a new problem with it. Teams increasingly ask a model to draft the rationale from meeting notes or an email thread, and the model will tend to produce the reason that reads best from the material it was given, which is usually the sayable one. Miles Turpin and colleagues showed in 2023 that model explanations can "systematically misrepresent the true reason for a model's prediction", producing plausible justifications that omit what actually drove the answer. A drafted rationale comes out fluent by construction, and that's no evidence that it's the reason.

> If a record contains only the sayable reason, the trouble is that it still reads as coherent, which is worse than looking incomplete.

## Four kinds of unsayable reason

It helps to separate the reasons people won't write down, because each kind needs a different response.

| Kind | Example | Why it goes unrecorded | Response |
| --- | --- | --- | --- |
| Political | Sponsorship, internal alliances, timing around people | Naming it exposes colleagues | Scoped visibility; cynic's question |
| Relational | History with a counterparty; personal trust or distrust | Feels unprofessional to write | Completeness flag; scoped visibility |
| Embarrassing | Lack of time or skill; a mistake being quietly corrected | Exposes the writer | Builders go first; cynic's question |
| Legally sensitive | Reasons that should not be written casually at all | Records are discoverable | Counsel's design, with no extra capture |

The last category needs saying directly, which is that some reasons shouldn't be in a broadly accessible record. Under Rule 26(b)(1) of the US Federal Rules of Civil Procedure, parties "may obtain discovery regarding any nonprivileged matter that is relevant to any party's claim or defense", subject to proportionality. Other jurisdictions differ in detail, but the principle holds. The right answer is counsel's design, and capturing more would make it worse. If you're in a regulated firm, design a judgment system with legal and compliance from the start, including what's written, where it goes and who can see it. The piece on [the permission problem](https://lowob.com/research/the-permission-problem-when-commercial-context-leaks/) covers access design.

## What helps with the rest

**A completeness flag.** Let people mark "stated reason, not the whole story" without requiring the whole story. It's honest and cheap, and it tells later readers how much to weight the precedent. A system that retrieves precedent should show the flag beside the rationale, where nobody can miss it.

**Scoped visibility.** Some reasoning can be visible only to the decision owner and the review gate, and people write more frankly for a narrower audience. Set the scope at the field level, so the decision and outcome stay broadly visible while the frank rationale doesn't. Limiting who can see a record doesn't by itself keep it out of legal discovery, so ask counsel first. The explainer on [permission-aware retrieval](https://lowob.com/research/what-is-permission-aware-retrieval/) covers how AI search respects those scopes.

**The cynic's question.** Ask, as an optional field: "What would a skeptical colleague say was the real reason?" It lets people record the operative driver as someone else's likely view, which makes it easier to be candid. The mechanism has a well-studied cousin in Gary Klein's premortem, described in Harvard Business Review in 2007, where a team assumes a project has already failed and writes down why. Klein cites research finding that this "prospective hindsight" increases the ability to correctly identify reasons for future outcomes by 30%, and argues the method works partly by "making it safe for dissenters" to speak. Both techniques change the frame from confession to analysis.

**Outcomes as a truth serum.** Over time, [outcome write-back](https://lowob.com/research/what-is-outcome-write-back/) exposes the gap. If decisions keep turning out differently from what their stated reasons predicted, that's a sign those reasons aren't the real ones, or not all of them. People can also be honest and wrong, so treat the pattern as a reason to ask the owner privately. The useful part is that you can see it without anyone having to confess.

| Design | What it costs | What it catches | What it misses |
| --- | --- | --- | --- |
| Completeness flag | One checkbox | Records known to be partial | Records the writer thinks are complete |
| Scoped visibility | Field-level permissions | Political and relational reasons | Reasons nobody will write anywhere |
| Cynic's question | One optional field | Embarrassing and political drivers | Writers who skip optional fields |
| Outcome write-back | A review step at a set date | Systematic gaps, after the fact | Single decisions; it needs a pattern |

## The builders go first

The first test of any judgment system is whether the people building it record their own unflattering reasons. If the team running the program writes only polished rationales, everyone else will too. Model the behavior publicly, in your own records, before you ask it of anyone else. Edmondson's finding cuts both ways: psychological safety is a property of the team, and the team learns what's safe from what its leaders do. [Dissent is the data you are throwing away](https://lowob.com/research/dissent-is-the-data-you-are-throwing-away/) covers the related problem of recording the views that lost.

## In practice

Add a completeness flag and the optional cynic's question to the record, and agree visibility scopes with legal and compliance before launch. If a model drafts rationales, label them as drafts and require the owner to edit or confirm them. Once a quarter, list the decisions whose stated reasons failed to predict their outcomes, and review them privately with the owners.

Write three of your own honest, unflattering records in the first month.

## What would prove this wrong

It would be evidence that stated reasons in a well-designed system predict outcomes as well as private, candid accounts of the same decisions. That would mean the gap between stated and operative reasons is smaller than practitioners believe, and the extra fields are ceremony. No study is known to have tested this directly. The honest way to find out is to run the comparison on your own records once outcomes are in.

## What lowob would do

- **Coherent is not complete.** A record with only the sayable reason misleads every later reader.
- **Match the fix to the kind.** Flag, scope, ask the cynic's question, or hand it to counsel.
- **Treat AI-drafted rationales as drafts.** Fluent explanations can omit the real driver.
- **Let outcomes do the auditing.** Stated reasons that keep failing to predict results probably aren't the whole story.

## Common questions

### Why are decision records often misleading?

The stated reason and the operative reason often differ, because the real driver is political, personal, embarrassing or legally sensitive. If stated reasons are systematically incomplete, precedent misleads.

### How can a decision log capture the real reasons behind decisions?

Add a completeness flag, scope visibility so only the owner and review gate see the frank reasoning, ask an optional cynic's question, and use outcome write-back to expose the gap over time.

### Should sensitive reasons be written into a shared decision system?

Some should not. In US litigation, any relevant nonprivileged record can be discoverable, so a judgment system in a regulated firm should be designed with legal and compliance from the start.

### Can AI write the rationale for a business decision?

AI can draft one, but it will tend to produce the reason that reads best from the material given, which is usually the sayable one. Research shows model explanations can misrepresent what drove an output, so the owner should confirm or edit it.

## Sources and notes

- [Morrison and Milliken, Organizational silence: a barrier to change and development in a pluralistic world, summary](https://explore.psychsafety.com/n/morrison-milliken-2000/), Academy of Management Review 25(4), 2000. Summary page of a peer-reviewed paper; the full text is paywalled.
- [Edmondson, Psychological Safety and Learning Behavior in Work Teams](https://web.mit.edu/curhan/www/docs/Articles/15341_Readings/Group_Performance/Edmondson%20Psychological%20safety.pdf), Administrative Science Quarterly 44(2), 1999. Peer-reviewed; 51 teams in one manufacturing firm.
- [Klein, Performing a Project Premortem](https://wiki.duraspace.org/download/attachments/104563925/ProjectPremortem.pdf?api=v2), Harvard Business Review, September 2007. Practitioner article; the 30% figure comes from 1989 research it cites.
- [Cornell Legal Information Institute, Federal Rules of Civil Procedure, Rule 26](https://www.law.cornell.edu/rules/frcp/rule_26), accessed November 2026. US federal civil procedure only; not legal advice.
- [Turpin et al., Language Models Don't Always Say What They Think](https://arxiv.org/abs/2305.04388v2), December 2023. Academic preprint; tested GPT-3.5 and Claude 1.0 on reasoning tasks, so read across to business rationales with care.
- The four-kind classification and the design table are **lowob**'s framework.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). The Reason Nobody Types. **lowob**. Published August 26, 2026, updated December 23, 2026. [https://lowob.com/research/the-reason-nobody-types/](https://lowob.com/research/the-reason-nobody-types/)

BibTeX

```
@online{lowob2026thereasonnobodytypes,
  author  = {{lowob RESEARCH}},
  title   = {The Reason Nobody Types},
  organization = {lowob},
  date    = {2026-08-26},
  urldate = {2026-08-26},
  url     = {https://lowob.com/research/the-reason-nobody-types/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected the update date, because this page already cited sources newer than the old one.
- Aug 26, 2026: First published.

## Next move

This week, add a "stated reason, not the whole story" checkbox and the optional cynic's question to your decision template. Then fill both in honestly on your own next three decisions.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
