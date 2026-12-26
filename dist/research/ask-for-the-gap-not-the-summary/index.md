# Ask for the Gap

Source: https://lowob.com/research/ask-for-the-gap-not-the-summary/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-08-25
Updated: 2026-12-08
Function: Strategy

> Summary: Don't ask people to summarize everything. Work out what the next decision needs, find what's missing and ask one specific question of whoever knows.

A good judgment system knows what the next decision needs, spots what's missing and asks one specific question.

A good judgment system doesn't ask people to tell it everything. It knows what the next decision will need, notices what's missing, and asks for exactly that from the person most likely to know. The method is to write a needs template for each decision class, compare the live record against it, rank the gaps and ask only about the top one. One sharp question gets answered in seconds, but five feel like an interrogation, and the research on alert fatigue shows what people do with too many prompts.

A common capture prompt is "summarize the meeting", which tends to get you long, generic text where the one thing that mattered is buried or missing. If nobody reads the summary, people stop putting much into it.

The better pattern is to go looking for gaps, and it's easier to build than it sounds.

## Why the summary fails

There are two reasons summaries fail, one to do with machines and one to do with people.

For the machine, more text doesn't mean more context. Anthropic's engineering guidance treats context as "a finite resource with diminishing marginal returns", cites research showing recall falls as context grows, and advises finding "the smallest set of high-signal tokens that maximize the likelihood of your desired outcome." A long meeting summary is the opposite, with lots of tokens, little signal and the critical fact somewhere in the middle. The explainer on [context engineering](https://lowob.com/research/what-is-context-engineering/) covers the mechanics.

For people, a summary records what was discussed, and that tends to be what most of the room already knew. In Stasser and Titus's 1985 lab experiments with student groups, discussion centered on shared information, while facts held by only one member were rarely raised. A meeting summary can only repeat what came up, so it can inherit the same bias, and the item that would change the next decision may be one nobody said out loud. [Conversation intelligence](https://lowob.com/research/what-is-conversation-intelligence/) tools can transcribe everything, but they can't record what was never said.

## How to compute a gap

Every decision class has an unwritten list of what a good decision needs, so write it down as a template for each class. It's the same idea as the structured fields of a decision record, where Martin Fowler's architecture decision record and the UK government's 2025 framework both specify the fields up front so nothing important depends on someone remembering to include it.

| Decision class | What a good decision needs |
| --- | --- |
| Renewal | Budget holder, usage trend, competitive threat, relationship temperature, open support issues, contract terms |
| Credit review | Recent financials, loan-condition status, ownership changes, sector view, covenant headroom |
| Discount exception | Deal size, standard terms, precedent for similar exceptions, approver, competitive pressure |
| Partnership | Partner's incentive, exclusivity terms, owner on each side, exit terms, first milestone |

Then, after any interaction that touches a live decision, compare where the record stands with the template, and the difference is your gap list. The ten decision types in [The ten commercial decisions worth recording](https://lowob.com/research/the-commercial-decisions-worth-recording/) are a good place to start writing templates.

## Rank, then ask one

Rank the gaps by how much the next decision depends on the item, how stale the current information is and how cheap it is to answer. Then ask only about the top one.

| Gap in a renewal record | Decision depends on it | Staleness | Cost to answer | Ask now |
| --- | --- | --- | --- | --- |
| Budget holder after the reorganization | High | Six months old | One sentence | Yes |
| Competitor in the account | High | Three months old | One sentence, may be unknown | Next time |
| Usage trend | Medium | Available from product data | Zero, fetch it | Fetch, do not ask |
| Relationship temperature | Medium | Two weeks old | One word | No |

Sticking to one question is what keeps people answering. In a review of 17 studies, Heleen van der Sijs and colleagues found clinicians overrode drug safety alerts in roughly 49% to 96% of cases. Many of those overrides were justified, but among the system flaws they identified were low specificity, unclear information and unnecessary disruption to work. A capture system that sends five questions after every call risks building the same habit. Gartner's 2023 survey of 501 sellers found 77% struggled to complete their assigned tasks efficiently, and a question queue adds to that load unless every question is worth answering.

## Good gap questions are specific and answerable

"Did the budget holder change after the reorganization?" "Was the objection about price, or about timing?" "Is the March waiver of the loan condition still in force?"

Each one can be answered in a few words. "I don't know" is a valid answer and useful in itself, since it marks an item the next person should check before relying on it.

**Route the question to whoever knows.** You don't have to ask the person who just finished the interaction. The system often knows who touched the account last, who owns the relationship or who analyzed the sector. Send the question to whoever is most likely to answer it well. Given what the group research shows about knowledge held by one person, this may be the only way that knowledge reaches the record. It turns the system from a form into something closer to a well-informed colleague who knows who to ask.

## Gaps that recur are schema problems

Keep track of which gaps show up most often across records. A gap that keeps coming back across many decisions is usually a field the schema lacks, or a source the system isn't connected to. In the ranking table above, usage trend should never be a question, because it's a data connection waiting to be made. Recurring gaps are also cheap product research, since the system is telling you, in aggregate, what it doesn't know.

**Mind the tone.** A system that only ever asks what's missing can feel like an auditor. Pair every gap question with something useful in return, such as the precedent, the warning or the drafted brief. And never ask the same person more than one gap question per interaction. The review of [AI notetakers for decision capture](https://lowob.com/research/top-5-ai-notetakers-for-decision-capture/) ranks the tools that can supply the notes you compare against the template.

## What would prove this wrong

This would be wrong if records built from free-form summaries proved as complete and as useful for later decisions as records built from targeted gap questions, at a similar cost in time. Then the summary is good enough. You can test it by running both on one decision class for a quarter and comparing how often each record answered the questions asked of it later.

## What lowob would do

- **Template first.** Write down the five or six things a good decision in each class needs.
- **Compare, rank, ask one.** Which gap comes first depends on how much the decision relies on it, how stale it is and what it costs to answer.
- **Route to whoever knows.** The person who just left the meeting is not always the right one.
- **Fix recurring gaps in the schema.** If a question gets asked every week, you're missing a field or a connection.

## Common questions

### What is gap-seeking in a knowledge or decision system?

It's when the system, instead of asking for a summary, compares a decision record with a template of what that decision class needs and asks for the single most important missing item.

### How many follow-up questions should a system ask after a meeting?

One. A single sharp question gets answered in seconds, while several feel like an interrogation and get skipped. Never ask the same person more than one gap question per interaction.

### Who should a gap question go to?

Send it to the person most likely to answer it well, such as whoever last touched the account, owns the relationship or analyzed the sector. That isn't necessarily the person who just finished the interaction.

### Why are AI meeting summaries often useless?

They record what was discussed, which tends to be what most people already knew, and they can bury the one item that matters in long text. A targeted question about the missing item is shorter and more useful.

## Sources and notes

- [Anthropic, Effective context engineering for AI agents](https://anthropic.com/engineering/effective-context-engineering-for-ai-agents), September 29, 2025. Vendor engineering guidance.
- [Stasser and Titus, Pooling of unshared information in group decision making](https://www.uni-muenster.de/imperia/md/content/psyifp/aeechterhoff/vorlesungkommunikation/stasser_titus_unsharedinfogroupdisc_jpsp1985.pdf), *Journal of Personality and Social Psychology* 48(6), 1985. Laboratory experiment with student groups.
- [van der Sijs, Aarts, Vulto and Berg, Overriding of drug safety alerts in computerized physician order entry](https://repub.eur.nl/pub/60465), *JAMIA* 13(2), 2006. Peer-reviewed review of 17 clinical studies; an analog, since none studied business capture tools.
- [Gartner, Survey finds 77% of sellers struggle to complete their assigned tasks efficiently](https://www.gartner.com/en/newsroom/press-releases/2023-11-02-gartner-survey-finds-77-percent-of-sellers-struggle-to-complete-their-assigned-tasks-efficiently), November 2, 2023. Analyst survey of 501 sellers; self-reported.
- [Martin Fowler, Architecture Decision Record](https://www.martinfowler.com/bliki/ArchitectureDecisionRecord.html), March 24, 2026. Practitioner reference.
- [GOV.UK, Architectural Decision Record framework](https://www.gov.uk/government/publications/architectural-decision-record-framework/architectural-decision-record-framework), November 4, 2025. Public-sector standard.
- The templates and ranking table are **lowob**'s illustrations and working method.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Ask for the Gap. **lowob**. Published August 25, 2026, updated August 25, 2026. [https://lowob.com/research/ask-for-the-gap-not-the-summary/](https://lowob.com/research/ask-for-the-gap-not-the-summary/)

BibTeX

```
@online{lowob2026askforthegapnotthesummar,
  author  = {{lowob RESEARCH}},
  title   = {Ask for the Gap},
  organization = {lowob},
  date    = {2026-08-25},
  urldate = {2026-08-25},
  url     = {https://lowob.com/research/ask-for-the-gap-not-the-summary/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

Aug 25, 2026: First published.

## Next move

This week, write a needs template for one decision class (renewals are a good one to start with) and compare your five most recent renewal records against it. The gap that shows up in most of them is your first new field.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
