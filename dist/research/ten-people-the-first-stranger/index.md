# Ten People: The First Stranger

Source: https://lowob.com/research/ten-people-the-first-stranger/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-10-09
Updated: 2026-12-14
Function: Strategy

> Summary: By ten people, founders become the company's memory. Fix it with a readable decision ledger, short "why we do it" pages and onboarding from the record.

Somewhere between the third and the tenth hire, the company gains people who weren't there when anything was decided. An [enterprise brain](https://lowob.com/research/the-scale-ladder/) is the company's shared record of what it decided and why, and at this size its job becomes answering "why do we do it this way?" without a founder in the room. The founders' ledger, their written log of decisions, stays, rewritten so strangers can read it, and you add three things to it, which are short "why we do it this way" pages, a handful of first definitions with owners, and onboarding through the record. The trap to avoid is a topic wiki.

![Steps: Measure founder load. If the questions founders answer each week grow with every hire, the founders have become the memory.; Write for strangers. Context in the first line, no private shorthand, links to evidence.; Add three things only. "Why we do it" pages, first definitions with owners, onboarding through the record.; Let the assistant log its gaps.; Avoid the wiki. Topic pages decay; time-ordered records are superseded, with the originals kept.](https://lowob.com/assets/research/visuals/ten-people-the-first-stranger-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the steps in this piece.*

This is the second rung of [The scale ladder](https://lowob.com/research/the-scale-ladder/). The previous rung, [Two people: the founders' ledger](https://lowob.com/research/two-people-the-founders-ledger/), dealt with false shared memory, and at ten people the problem is the first stranger.

Your first employees join a company whose habits, choices and quirks all have reasons, and almost none of those reasons are written down. So they ask and the founders answer. That works for a while, and then answering becomes the founders' main job without anyone noticing.

## The founders become the memory

The arithmetic changes quickly. Brooks's formula for communication paths, n(n-1)/2, gives one channel at two people and 45 at ten, and a lot of the questions about history run toward the same one or two people. J. Richard Hackman, the Harvard team researcher, warned in 2009 that the links a team must manage grow "at an accelerating, almost exponential rate", and gave "no double digits" as his rule for team size.

The cost of searching for context is well measured in larger firms. McKinsey Global Institute estimated in 2012 that interaction workers spend nearly 20% of their time looking for internal information or tracking down colleagues who can help with specific tasks, and that a searchable record of knowledge could cut that search time by as much as 35%. At ten people, "tracking down a colleague" usually means interrupting a founder.

The symptom is easy to spot. Count how many questions in a week end with a founder answering them. If that number grows with every hire, the founders have become the organization's memory, and working longer hours won't scale it.

## What changes

The founders' ledger stays, but now people who weren't there have to be able to read it. That means writing entries so a stranger can follow them, with context in the first line, no private shorthand and links to the evidence.

Michael Nygard's 2011 case for architecture decision records describes exactly what happens without this. A newcomer who finds a past decision without its reasoning has two options. They can accept it blindly, which is harmful when the context has changed, or change it blindly, which can break something nobody wrote down.

There are three additions worth making.

**"Why we do it this way" pages.** These are short explanations of the five to ten practices new people question most, such as pricing, how leads are qualified, why you use a particular tool or why a market was deprioritized. Each one links to the ledger entries behind it.

**First definitions.** Start with the handful of terms that already cause confusion, like what counts as a qualified lead, when a customer is "active" or what "launched" means. Write each one down once, with an owner. This is the seed of the glossary the next rung needs.

**Onboarding through the record.** Every new hire spends part of their first week reading the ledger. It's the fastest way to absorb how the company thinks, and their questions show you which entries are unclear.

| Addition | What it contains | Owner | Done when |
| --- | --- | --- | --- |
| Readable ledger | Every entry rewritten with context in the first line | Founders | A new hire can follow the last 20 entries unaided |
| "Why we do it" pages | Five to ten practices, each linked to its ledger entries | The founder who made the call | New hires stop asking about those practices |
| First definitions | Five to ten terms that already cause confusion | One named person per term | Two people give the same answer to "what counts as active?" |
| Record-based onboarding | Reading the ledger in week one, questions logged | Hiring manager | Each new hire's questions produce at least one clarified entry |

## AI at this stage

This is the first point where an assistant over the record is clearly worth it. When a new hire asks "why did we stop selling to agencies?" they get the ledger entry, the date and the reason, and nobody has to interrupt a founder. If the record can't answer, the question is logged, and the founder writes the missing entry once instead of answering it five times.

The mechanism is ordinary retrieval, covered in the explainer [What is retrieval-augmented generation?](https://lowob.com/research/what-is-retrieval-augmented-generation/). Two conditions make it work at this size. The assistant has to answer from the ledger and cite the entry, and a model's general knowledge doesn't count. Someone also has to review the unanswered-question log weekly, in the same 30 minutes you already set aside for the ledger each week, or the gaps never close.

## The trap

The trap at ten people is a wiki. Someone sets up a large knowledge base and fills it enthusiastically for two weeks, and then it decays, because wikis organized by topic go stale when nobody owns keeping them current. A decision record organized by time doesn't go stale in the same way. Old entries are meant to be old, so when one is superseded the original stays.

|  | Topic wiki | Time-ordered decision record |
| --- | --- | --- |
| Organized by | Subject | Date of decision |
| What "out of date" means | A page that is silently wrong | An entry that has been superseded, with a link to its successor |
| Who maintains it | Nobody in particular | Whoever made the decision |
| What a newcomer learns | What someone once wrote about a topic | What was decided, why, and what replaced it |
| Failure mode | Decays within weeks of launch | Gaps where decisions were not written down, visible in the question log |

The piece [Supersede, never overwrite](https://lowob.com/research/supersede-never-overwrite/) explains why it's safer to keep the old view, linked to the new one, than to edit it away. If the idea is new to you, start with [what a company brain is](https://lowob.com/research/company-brain/01-what-a-company-brain-is/), and the explainer [What is a system of record?](https://lowob.com/research/what-is-a-system-of-record/) shows where the ledger fits.

**In practice:** count the questions founders answer each week, and aim for that number to fall as headcount rises. Rewrite ledger entries so someone who wasn't there can follow them. Then write "why we do it this way" pages for the five most-questioned practices, and make reading the ledger part of every new hire's first week.

## What would prove this wrong

This would be wrong if ten-person companies turn out to have founders who answer every contextual question without strain or slowdown. In that case the record is premature at this size, and the effort belongs at the next rung, [Fifty people: when words start to mean different things](https://lowob.com/research/fifty-people-when-words-start-to-mean-different-things/), where teams form and vocabularies drift.

## What lowob would do

- **Measure founder load.** If the questions founders answer each week grow with every hire, the founders have become the memory.
- **Write for strangers.** Context in the first line, no private shorthand, links to evidence.
- **Add three things only.** "Why we do it" pages, first definitions with owners, onboarding through the record.
- **Let the assistant log its gaps.** An unanswered question becomes one written entry instead of five interruptions.
- **Avoid the wiki.** Topic pages decay; time-ordered records are superseded, with the originals kept.

## Common questions

### How do startups stop founders being the bottleneck for every question?

Make the founders' decision ledger readable by people who weren't there, and write "why we do it this way" pages for the most-questioned practices. Then write down first definitions with an owner, and onboard new hires through the record.

### Should a 10-person startup set up a wiki?

Usually not, because topic wikis decay when nobody owns keeping them current. A decision record organized by time doesn't go stale the same way, since old entries are superseded with a link to the new one.

### When is an AI assistant over company knowledge worth it?

It's worth it from about ten people, when it answers from the decision record, cites the entry, and logs questions it can't answer so a founder writes the missing entry once.

### What should new hires read in their first week at a startup?

They should read the decision ledger and the "why we do it this way" pages. That's the fastest way to absorb how the company thinks, and a new hire's questions show which entries are unclear.

## Sources and notes

- [McKinsey Global Institute, The social economy](https://www.mckinsey.com/industries/technology-media-and-telecommunications/our-insights/the-social-economy), July 2012. Consultancy estimate across large firms; predates generative AI.
- [Diane Coutu, Why Teams Don't Work (interview with J. Richard Hackman)](https://bu.edu/sph/files/2019/01/Why-Teams-Don%E2%80%99t-Work.pdf), Harvard Business Review, May 2009. Interview, hosted copy; it's about teams, so read across to whole companies with care.
- [Michael Nygard, Documenting Architecture Decisions](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions), November 15, 2011. Practitioner essay on software teams.
- [Project Wizards, Brooks's law (glossary)](https://www.projectwizards.net/en/project-management-glossary/brooks-law). Vendor glossary summarizing Brooks's 1975 book.
- The additions table and the wiki comparison are **lowob**'s framework.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Ten People: The First Stranger. **lowob**. Published October 9, 2026, updated October 9, 2026. [https://lowob.com/research/ten-people-the-first-stranger/](https://lowob.com/research/ten-people-the-first-stranger/)

BibTeX

```
@online{lowob2026tenpeoplethefirststrange,
  author  = {{lowob RESEARCH}},
  title   = {Ten People: The First Stranger},
  organization = {lowob},
  date    = {2026-10-09},
  urldate = {2026-10-09},
  url     = {https://lowob.com/research/ten-people-the-first-stranger/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

Oct 9, 2026: First published.

## Next move

For one week, tally every question a founder answers about why something is done. Then take the three most frequent and turn them into "why we do it this way" pages linked to their ledger entries.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
