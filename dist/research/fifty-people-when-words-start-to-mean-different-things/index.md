# Fifty People: When Words Start to Mean Different Things

Source: https://lowob.com/research/fifty-people-when-words-start-to-mean-different-things/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-10-12
Updated: 2026-12-23
Function: Strategy

> Summary: At around fifty people, teams form and vocabularies drift, and AI tools amplify the confusion. The job becomes shared meaning and clear decision rights.

At around fifty people, teams form and their vocabularies drift, so sales, product and finance end up using the same words for different things, and AI tools make the confusion worse. The job of the enterprise brain becomes meaning, which comes down to shared definitions, clear decision rights and one place where records live. Large organizations eventually build semantic layers and ontologies for this, but a fifty-person company doesn't need either one. It needs the lightweight version.

![The five steps for a company of about fifty: write 20 to 30 definitions, supersede them instead of editing, name who holds the D, keep a conflicts list and pick one home for records.](https://lowob.com/assets/research/visuals/fifty-people-when-words-start-to-mean-different-things-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the steps in this piece.*

This is the third rung of [The scale ladder](https://lowob.com/research/the-scale-ladder/). The rung before it, [Ten people: the first stranger](https://lowob.com/research/ten-people-the-first-stranger/), was about newcomers who can't see why anything is done. By fifty, those newcomers have formed teams, and the teams have started to speak different dialects.

## Why words drift at fifty

Once you have a few teams, each one develops its own habits and its own language. "Customer" means a signed contract to finance, an active account to customer success, and anyone in a trial to marketing. "Churn" is measured three ways. Nobody notices any of it until two dashboards disagree in a board meeting.

It happens at this size because of the structure. Brooks's n(n-1)/2 gives 1,225 possible channels at fifty people, which is far more than anyone can maintain, so communication starts to run through teams. Research on social group sizes by Zhou, Sornette, Hill and Dunbar found that human groups cluster in layers that grow by a ratio close to three, so closeness breaks in steps rather than smoothly. Inside a team, daily contact keeps words aligned. Between teams, nothing does unless someone writes the definition down.

## A glossary with owners

Keep a short list of the terms that matter commercially, maybe 20 to 30 of them. Each one has a definition, an owner, the date it was last changed, and a link to the decision that set it. When a definition changes, the old one gets superseded with a reason and stays on record.

| Field | Example: "active customer" | Why it matters |
| --- | --- | --- |
| Term | Active customer | The word as people use it |
| Definition | A paying account with at least one login in the last 30 days | One meaning, testable against data |
| Owner | Head of customer success | Someone decides when it changes |
| Effective from | The date the definition took effect | Lets numbers be compared across quarters |
| Supersedes | The previous definition, with the reason for the change | Old reports stay interpretable |
| Linked decision | The ledger entry that set it | The reason survives the definition |

That last point matters for AI. Agents and assistants that read a glossary need to know which definition is current, and analysts comparing numbers across quarters need to know when one changed. Finance has had the same problem with figures for a long time. Martin Fowler's 2021 description of bitemporal history uses a payroll example, where a raise is backdated by a letter that arrived after the payroll run, so the firm has to track both what the salary was and what it believed at each run. A glossary with effective dates and superseded entries does the same thing for words, and [Supersede, never overwrite](https://lowob.com/research/supersede-never-overwrite/) makes the general case.

Here's what that looks like with made-up numbers. Say "active customer" used to mean a login in the last 60 days, and on July 1 it changes to 30. The count drops from 400 to 340 overnight, and with no date on the change, the next board deck shows 60 customers lost. With the date and the old definition on record, anyone can see that nobody left, and you can run last quarter on the new definition before you compare the two.

Larger firms build this as a semantic layer, which the explainer [What is a semantic layer?](https://lowob.com/research/what-is-a-semantic-layer/) describes, and the glossary is the lightweight version. At fifty people, a shared document with owners does the job.

## Decision rights

The second thing that breaks at fifty is knowing who decides what. Write it down for the kinds of decisions that keep coming up, like discount approvals, hiring, roadmap priorities, vendor choices and exceptions to policy. One line each is enough to say who decides, who has to be consulted and who gets informed.

It sounds bureaucratic, but it takes away a lot of friction at this size. Paul Rogers and Marcia Blenko of Bain, writing in Harvard Business Review in 2006, reported that a survey of more than 350 global organizations found only about 15% practiced effective decision making, and traced much of the problem to unclear roles. Their RAPID framework names five (recommend, agree, perform, input and decide), with a single person holding the "D". A fifty-person firm doesn't need the full framework, just the one line per class that says who holds the D.

| Decision class | Decides | Consulted | Informed |
| --- | --- | --- | --- |
| Discount above the standard limit | Head of sales | Finance | Account owner |
| New hire within budget | Hiring manager | Team lead, one peer | Leadership |
| Roadmap priority change | Head of product | Sales, customer success | All staff |
| New vendor or AI tool | Operations lead | Security owner, budget holder | Users |
| Exception to policy | Policy owner | Legal, if relevant | Requester |

The rows are only examples, and what matters is the shape. The piece on [discount governance](https://lowob.com/research/discount-governance/) works through the first row in detail.

## The first conflicts

Once several teams are writing records, contradictions show up. Sales records that a customer was promised a feature, and product records that it was deprioritized. Start a simple conflicts list, with an owner for each one and a date by which it gets resolved. It'll be short, and you can expect people to read it often.

Each resolved conflict becomes a ledger entry: what the two records said, which stands, and why.

## The tool sprawl problem

Fifty people is when every team picks up its own AI tools, maybe a meeting assistant here, a writing tool there and a research agent somewhere else. Each one keeps its own memory, so the organization's reasoning gets split across half a dozen products that don't talk to each other and that the company doesn't control.

The evidence says this happens whether or not leadership picks the tools. Microsoft and LinkedIn's 2024 Work Trend Index, a survey of 31,000 people in 31 countries, found 78% of AI users were bringing their own AI tools to work. The explainer [What is shadow AI?](https://lowob.com/research/what-is-shadow-ai/) covers the risks that follow.

Decide now where records live. You want one place, owned by the company, that every tool writes to or can be exported into, since tools are replaceable and a fragmented record is very hard to reassemble. The same test comes up in [Buy context, own judgment](https://lowob.com/research/buy-context-own-judgment-what-to-build-at-each-size/), which says to check, before you rent any tool that touches decisions, that it can export every record with its history.

## What would prove this wrong

This would be wrong if fifty-person companies with no shared glossary or decision rights reported no more arguments over definitions, and no slower decisions, than companies that have them. If that holds, the effort belongs at the next rung, [Two hundred people: reasoning that travels without its author](https://lowob.com/research/two-hundred-people-reasoning-that-travels-without-its-author/), where managers make most decisions.

## What lowob would do

- **Write 20 to 30 definitions.** Each with one meaning, an owner, an effective date and a linked decision.
- **Supersede, do not edit.** Old definitions stay, so old numbers stay interpretable by people and agents.
- **Name who holds the D.** One line per recurring decision class: decides, consulted, informed. Start with the ten most common.
- **Keep a conflicts list.** Short, owned, dated, and likely to be read often.
- **Pick one home for records.** Every new AI tool writes to it or exports into it.

## Common questions

### What breaks when a startup grows to about fifty people?

Teams develop their own vocabularies, so words like customer and churn mean different things, and nobody's sure who decides what. AI tools adopted team by team split the record up even further.

### Does a fifty-person company need a semantic layer or ontology?

No. It needs the lightweight version, which is a short glossary of key terms with owners and effective dates, plus written decision rights. Tooling can follow at a later stage.

### How do you write decision rights for a growing company?

List the recurring decision classes, such as discounts, hiring, roadmap and vendors, and write one line for each: who decides, who must be consulted and who is informed. Keep a single decider per class.

### How do you stop AI tools fragmenting a company's knowledge?

Decide on one place, owned by the company, where records live, and require every tool to write to it or export into it, with history.

## Sources and notes

- [Paul Rogers and Marcia Blenko, Who Has the D? How Clear Decision Roles Enhance Organizational Performance](https://www.bain.com/fr/insights/who-has-the-d/), Bain & Company, first published in Harvard Business Review, 2006. Consultancy research; survey of more than 350 global organizations.
- [Microsoft and LinkedIn, 2024 Work Trend Index](https://news.microsoft.com/source/2024/05/08/microsoft-and-linkedin-release-the-2024-work-trend-index-on-the-state-of-ai-at-work/), May 8, 2024. Vendor survey of 31,000 people in 31 countries; not broken down by firm size.
- [Zhou, Sornette, Hill and Dunbar, Discrete hierarchical organization of social group sizes](https://arxiv.org/abs/cond-mat/0403299), 2004 preprint, published by the Royal Society in 2005. Social network data, drawn from outside workplaces.
- [Martin Fowler, Bitemporal History](https://www.martinfowler.com/articles/bitemporal-history.html), April 7, 2021. Practitioner essay on data modeling.
- [Project Wizards, Brooks's law (glossary)](https://www.projectwizards.net/en/project-management-glossary/brooks-law). Vendor glossary summarizing Brooks's 1975 book.
- The glossary fields and decision rights tables are **lowob**'s illustrations.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Fifty People: When Words Start to Mean Different Things. **lowob**. Published October 12, 2026, updated December 23, 2026. [https://lowob.com/research/fifty-people-when-words-start-to-mean-different-things/](https://lowob.com/research/fifty-people-when-words-start-to-mean-different-things/)

BibTeX

```
@online{lowob2026fiftypeoplewhenwordsstar,
  author  = {{lowob RESEARCH}},
  title   = {Fifty People: When Words Start to Mean Different Things},
  organization = {lowob},
  date    = {2026-10-12},
  urldate = {2026-10-12},
  url     = {https://lowob.com/research/fifty-people-when-words-start-to-mean-different-things/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added a worked example of what happens to a customer count when a definition changes.
- Oct 12, 2026: First published.

## Next move

This week, put the ten words your teams argue about most in one shared document, each with one definition, one owner and today's date. Then list every AI tool in use and check which ones can export to it.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
