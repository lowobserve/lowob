# How Do You Teach an AI to Understand Markets?

Source: https://lowob.com/research/how-do-you-teach-an-ai-to-understand-markets/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-06
Updated: 2026-12-23
Function: Groundcontrol

> Summary: AI market answers go wrong on definitions and dates as often as on data. Define entities and versions, test hard cases and let the AI say it doesn't know.

**In short:** Teach an AI to answer market questions with clearly defined companies, dated evidence and rules you can test. A useful answer says which company, which period and which version of the source it used.

Say an assistant counts a parent company and its two subsidiaries as three separate competitors. The answer comes back fast and tidy, and it's wrong for the question. Teach it which company and which date the reader means before you add more data.

**If you already know this:** an amended figure isn't always the right answer. For a question about what was known at the time, the original filing can be correct. Store when you saw a number and the period it covers as separate dates.

Dates go wrong the same way. Ask for a company's quarterly revenue today and the assistant may pull it from the original filing, even though it's been amended since. Adding more sources here would just make both mistakes easier to repeat, unless the assistant knows what counts as one company and one reporting period.

## Define the question and the unit before you add data

A company, a brand, a subsidiary and a product can all be different things. Build a small relationship record, so the same system can report reach by operating company and merge by parent when the question needs it. When relationships change, store when they took effect and which source supports them. Keep uncertainty and undisclosed ownership visible. For a market map, decide whether a company counts because it sells, ships, announces or holds a license there. Those rules can produce very different counts.

Take the parent and two subsidiaries from the top of this page. Say the parent only holds the shares, one subsidiary sells in the region and the other has announced a launch there. Count companies selling today and the answer is one. Add announced launches and it's two, count every legal entity in the group and it's three, and count by parent and it's one again.

All of those can be right, so the answer has to carry its rule with it, something like "one competitor, counted by parent, selling today, with one announced launch still open." If two people on your team would pick different rules for the same question, settle that before you build anything, because the assistant can only repeat the choice you gave it.

| Test question in the example | Evidence the answer needs |
| --- | --- |
| How many independent vendors are active today? | Current qualifying rule, operating entities and confirmed parents |
| What revenue did the company report originally? | Original filing and the information available at that date |
| What figure is current for the same reporting period? | Amendment and the fiscal period it replaces |
| Which firms started selling after the last review? | Dated availability and the previous inclusion baseline |

![An original quarterly filing shows $100 million. A valid amendment changes the current figure for the same quarter to $98 million.](https://lowob.com/assets/research/dec26/how-do-you-teach-an-ai-to-understand-markets-1.svg)

*Chart:* ***lowob*** *RESEARCH. Source: illustrative worked example (not client data).*

Say an original filing reports $100 million for a quarter and a valid amendment revises it to $98 million. The current figure for that quarter is $98 million, but a question about what was known before the amendment can correctly return $100 million, so record the date you saw a number separately from the period it covers. For US public companies, the place to check is EDGAR, the Securities and Exchange Commission's (SEC) public database of company filings, and its documentation explains how to access filings and submission data. It doesn't settle what a reporting period means commercially, and it won't fix your classification rules, so you'll have to write those yourself. [SEC EDGAR APIs](https://www.sec.gov/search-filings/edgar-application-programming-interfaces)

## Test the answers that change decisions

Start with a small set of questions whose answers you know from primary evidence. Include a parent and subsidiary, a renamed company, a competing classification, a corrected source and a missing jurisdiction. Score the right company, the right time scope, the citations and the handling of uncertainty separately. If a reviewer can't see why the system left a firm out, add the rule or name the missing evidence. Give unclear cases their own status instead of forcing them into the total. Use these examples to fix the records and rules first.

## Give an owner a way to make corrections

Name who's responsible for definitions, source quality and unusual changes. Keep candidate records out of confirmed counts until they're checked. Corrections should update current views and keep the earlier view where it matters. Use traceable references in AI answers, and limit access to material under your existing policies. A dashboard is easier to trust when the assistant can show which market definition, dataset version and date it used. [groundcontrol by **lowob** BETA](https://lowob.com/research/ground-control/) · [US National Institute of Standards and Technology Generative AI Profile](https://doi.org/10.6028/NIST.AI.600-1)

## Let the assistant say "not yet" on an unfinished map

If the current source confirms two regional launches but gives no evidence of availability for a third, return a count of the confirmed launches and name the open record, rather than giving a confident market total. Attach the definition you chose to the result, so someone else can reproduce the count. When sources disagree, give someone the job of resolving the record and tell whoever is using the answer which decisions should wait.

## What lowob would do

Teach the assistant which company and which date before adding more data, because most wrong market answers start there.

1. **Define the entity and period** each question needs.
2. **Record parent and subsidiary links,** and keep unknown ownership visible.
3. **Date observations and effective periods** separately.
4. **Test an amendment, an ownership change and a case it should leave unresolved.**

## Common questions

### Is a model upgrade enough to fix market facts?

No. If it can't see the correct entity, definition and version, a better model still lacks the evidence to make the distinction you're asking for.

### Where do wrong market answers usually start?

Wrong market answers usually start with the wrong company or the wrong date, like a parent mixed up with a subsidiary, or an amended figure used for a question about what was known at the time. Define the entity and period first.

### What should the assistant do when it isn't sure?

It should say "not yet" and show what's missing, such as unknown ownership. A visible gap is easier to fix than a confident wrong answer.

## Sources and notes

- [SEC EDGAR APIs](https://www.sec.gov/search-filings/edgar-application-programming-interfaces)
- [US National Institute of Standards and Technology Generative AI Profile](https://doi.org/10.6028/NIST.AI.600-1)
- Worked examples, tables and charts marked illustrative are composites built for this article. They are not client data.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). How Do You Teach an AI to Understand Markets?. **lowob**. Published December 6, 2026, updated December 23, 2026. [https://lowob.com/research/how-do-you-teach-an-ai-to-understand-markets/](https://lowob.com/research/how-do-you-teach-an-ai-to-understand-markets/)

BibTeX

```
@online{lowob2026howdoyouteachanaitounder,
  author  = {{lowob RESEARCH}},
  title   = {How Do You Teach an AI to Understand Markets?},
  organization = {lowob},
  date    = {2026-12-06},
  url     = {https://lowob.com/research/how-do-you-teach-an-ai-to-understand-markets/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added a worked example showing how one group of companies can count as one, two or three competitors.
- Dec 6, 2026: First published.

## Next move

Test one amendment, one ownership change and one record the assistant ought to leave unresolved.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=dec26-098) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
