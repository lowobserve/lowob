# The Reason Nobody Types

Source: https://lowob.com/research/the-reason-nobody-types/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-08-26
Updated: 2026-08-26
Function: Strategy

> Summary: The operative reason for many decisions is political, personal, embarrassing or legally sensitive. Records that hold only the sayable reason mislead.

<section id="answer">

The operative reason for many decisions is political, personal, embarrassing or legally sensitive. Records that hold only the sayable reason mislead. A system that only records the sayable reason produces clean, coherent and quietly false records, and precedent built on them misleads. Research on organizational silence and psychological safety explains why people withhold, and Gary Klein's premortem shows that changing the frame of a question changes what people will say. No design fully fixes this, but a completeness flag, scoped visibility, a cynic's question and outcome write-back make it much better.

</section>

![Steps: Coherent is not complete. A record with only the sayable reason misleads every later reader.; Match the fix to the kind. Flag, scope, ask the cynic's question, or hand it to counsel.; Treat AI-drafted rationales as drafts. Fluent explanations can omit the real driver.; Let outcomes do the auditing. Stated reasons that keep failing to predict results are not the real ones.](https://lowob.com/assets/research/visuals/the-reason-nobody-types-at-a-glance.svg)

*Chart: **lowob** RESEARCH. Source: the steps in this piece.* [Link to this chart](#figure-1)

Ask anyone who has run decision reviews: the stated reason and the operative reason often differ. The deal was approved partly because the sponsor is leaving and wanted a win. The vendor was chosen because the alternative's team burned someone two years ago. The launch slipped because nobody had the capacity, not because of the market conditions in the memo. None of that gets typed into a shared system.

This matters more for judgment systems than for any other kind of record. A [decision record](https://lowob.com/research/what-is-a-decision-record/) exists to be reused as precedent. If the stated reasons are systematically incomplete, precedent misleads. The next person sees a coherent rationale and copies a decision whose real driver no longer applies.

## Why the sayable reason wins

Organizational research has described this for a quarter of a century. Elizabeth Morrison and Frances Milliken's 2000 paper in the Academy of Management Review introduced "organizational silence": the collective withholding of concerns, information and opinions, made the default by managerial beliefs and organizational structures. A decision log does not escape those forces. It inherits them, and adds permanence.

Amy Edmondson's 1999 study of 51 work teams in a manufacturing company defined team psychological safety as "a shared belief held by members of a team that the team is safe for interpersonal risk taking". Teams with more of it showed more learning behavior: seeking feedback, discussing errors, experimenting. Writing the real reason for a decision into a system colleagues can read is interpersonal risk taking of a very direct kind.

A new problem arrives with AI. Teams increasingly ask a model to draft the rationale from meeting notes or an email thread. The model will produce the reason that reads best from the material it was given, which is the sayable one. Miles Turpin and colleagues showed in 2023 that model explanations can "systematically misrepresent the true reason for a model's prediction", producing plausible justifications that omit what actually drove the answer. A drafted rationale is fluent by construction. Fluency is not evidence that it is the reason.

> A record that contains only the sayable reason is not incomplete. It is coherent, which is worse.

## Four kinds of unsayable reason

It helps to separate them, because each needs a different response.

| Kind | Example | Why it goes unrecorded | Response |
|---|---|---|---|
| Political | Sponsorship, internal alliances, timing around people | Naming it exposes colleagues | Scoped visibility; cynic's question |
| Relational | History with a counterparty; personal trust or distrust | Feels unprofessional to write | Completeness flag |
| Embarrassing | Lack of time or skill; a mistake being quietly corrected | Exposes the writer | Builders go first; cynic's question |
| Legally sensitive | Reasons that should not be written casually at all | Records are discoverable | Counsel's design, with no extra capture |

The last category deserves a direct statement. Some reasons genuinely should not be in a broadly accessible record. Under Rule 26(b)(1) of the US Federal Rules of Civil Procedure, parties "may obtain discovery regarding any nonprivileged matter that is relevant to any party's claim or defense", subject to proportionality. Other jurisdictions differ in detail. The principle holds. The right answer is counsel's design. More capture would make it worse. A judgment system in a regulated firm should be designed with legal and compliance from the start, including what is written, where, and who can see it. The piece on [the permission problem](https://lowob.com/research/the-permission-problem-when-commercial-context-leaks/) covers access design.

## What helps with the rest

**A completeness flag.** Let people mark "stated reason, not the whole story" without requiring the whole story. It is honest and cheap, and it tells later readers to weight the precedent accordingly. A system that retrieves precedent should show the flag beside the rationale, where nobody can miss it.

**Scoped visibility.** Some reasoning can be visible only to the decision owner and the review gate. Narrower audiences produce franker records. The scope should be set at the field level, so the decision and outcome stay broadly visible while the frank rationale does not. The explainer on [permission-aware retrieval](https://lowob.com/research/what-is-permission-aware-retrieval/) covers how AI search respects those scopes.

**The cynic's question.** Ask, as an optional field: "What would a skeptical colleague say was the real reason?" It gives people a deniable way to record the operative driver, and it is often answered with surprising candour. The mechanism has a well-studied cousin. Gary Klein's premortem, described in Harvard Business Review in 2007, asks a team to assume a project has already failed and write down why. Klein cites research finding that this "prospective hindsight" increases the ability to correctly identify reasons for future outcomes by 30%, and argues the method works partly by "making it safe for dissenters" to speak. Both techniques change the frame from confession to analysis.

**Outcomes as a truth serum.** Over time, [outcome write-back](https://lowob.com/research/what-is-outcome-write-back/) exposes the gap. Decisions whose stated reasons repeatedly fail to predict their results are telling you that the stated reasons are not the real ones. You do not need anyone to confess; the pattern shows itself.

| Design | What it costs | What it catches | What it misses |
|---|---|---|---|
| Completeness flag | One checkbox | Records known to be partial | Records the writer thinks are complete |
| Scoped visibility | Field-level permissions | Political and relational reasons | Reasons nobody will write anywhere |
| Cynic's question | One optional field | Embarrassing and political drivers | Writers who skip optional fields |
| Outcome write-back | A review step at a set date | Systematic gaps, after the fact | Single decisions; it needs a pattern |

## The builders go first

The first test of any judgment system is whether its own builders record their unflattering reasons. If the team running the program writes only polished rationales, everyone else will too. Model the behavior publicly, in your own records, before asking it of anyone else. Edmondson's finding cuts both ways: psychological safety is a property of the team, and the team learns what is safe from what its leaders do. The piece [Dissent is the data you are throwing away](https://lowob.com/research/dissent-is-the-data-you-are-throwing-away/) covers the related problem of recording the views that lost.

## In practice

Add a completeness flag and the optional cynic's question to the record. Agree visibility scopes with legal and compliance before launch. If a model drafts rationales, label them as drafts and require the owner to edit or confirm them. Quarterly, list decisions whose stated reasons failed to predict their outcomes, and review them privately with the owners.

Write three of your own honest, unflattering records in the first month.

## What would prove this wrong

Evidence that stated reasons in a well-designed system predict outcomes as well as private, candid accounts of the same decisions. Then the gap between stated and operative reasons is smaller than practitioners believe, and the extra fields are ceremony. No study is known to have tested this directly. Running the comparison on your own records, once outcomes are in, is the honest way to find out.

## What **lowob** would do

- **Coherent is not complete.** A record with only the sayable reason misleads every later reader.
- **Match the fix to the kind.** Flag, scope, ask the cynic's question, or hand it to counsel.
- **Treat AI-drafted rationales as drafts.** Fluent explanations can omit the real driver.
- **Let outcomes do the auditing.** Stated reasons that keep failing to predict results are not the real ones.

## Common questions

### Why are decision records often misleading?

The stated reason and the operative reason often differ, because the real driver is political, personal, embarrassing or legally sensitive. If stated reasons are systematically incomplete, precedent misleads.

### How can a decision log capture the real reasons behind decisions?

Add a completeness flag, scope visibility so frank reasoning is seen only by the owner and review gate, ask an optional cynic's question, and use outcome write-back to expose the gap over time.

### Should sensitive reasons be written into a shared decision system?

Some should not. In US litigation, any relevant nonprivileged record can be discoverable, so a judgment system in a regulated firm should be designed with legal and compliance from the start.

### Can AI write the rationale for a business decision?

It can draft one, but it will produce the reason that reads best from the material given, usually the sayable one. Research shows model explanations can misrepresent what drove an output, so the owner should confirm or edit.

## Sources and notes

- [Morrison and Milliken, Organizational silence: a barrier to change and development in a pluralistic world, summary](https://explore.psychsafety.com/n/morrison-milliken-2000/), Academy of Management Review 25(4), 2000. Summary page of a peer-reviewed paper; the full text is paywalled.
- [Edmondson, Psychological Safety and Learning Behavior in Work Teams](https://web.mit.edu/curhan/www/docs/Articles/15341_Readings/Group_Performance/Edmondson%20Psychological%20safety.pdf), Administrative Science Quarterly 44(2), 1999. Peer-reviewed; 51 teams in one manufacturing firm.
- [Klein, Performing a Project Premortem](https://wiki.duraspace.org/download/attachments/104563925/ProjectPremortem.pdf?api=v2), Harvard Business Review, September 2007. Practitioner article; the 30% figure comes from 1989 research it cites.
- [Cornell Legal Information Institute, Federal Rules of Civil Procedure, Rule 26](https://www.law.cornell.edu/rules/frcp/rule_26), accessed November 2026. US federal civil procedure only; not legal advice.
- [Turpin et al., Language Models Don't Always Say What They Think](https://arxiv.org/abs/2305.04388v2), December 2023. Academic preprint; tested GPT-3.5 and Claude 1.0 on reasoning tasks, so read across to business rationales with care.
- The four-kind classification and the design table are **lowob**'s framework.

## Changelog

- Aug 26, 2026: First published.

## Related research

- [What Is a Decision Record?](https://lowob.com/research/what-is-a-decision-record/)
- [What Is Outcome Write-Back?](https://lowob.com/research/what-is-outcome-write-back/)
- [The Field That Makes a Record a Judgment](https://lowob.com/research/the-field-that-makes-a-record-a-judgment/)
- [Dissent Is the Data You Are Throwing Away](https://lowob.com/research/dissent-is-the-data-you-are-throwing-away/)
- [Your Customers Already Wrote Your Messaging. Claude Can Help You Find It.](https://lowob.com/research/claude-voice-of-customer-research/)

## Next move

Add two fields to your decision template this week: a "stated reason, not the whole story" checkbox and the optional cynic's question. Then fill both in honestly on your own next three decisions.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)

[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
