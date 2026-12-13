# How Do You Teach an AI to Understand Markets?

*By [Chris Wells](https://lowob.com/about/#chris) · Published 6 December 2026 · 5-minute read · Strategy*


An assistant counts a parent company and its two subsidiaries as three separate competitors. The answer is fast, tidy and wrong for the question. Teach it which company and which date the reader means before you add more data.

**IN SHORT:** Teach an AI to answer market questions with clearly defined companies, dated evidence and rules you can test. A useful answer says which company, which period and which version of the source it used.

**If you already know this:** an amended figure isn't always the right answer. For a question about what was known at the time, the original filing can be correct. Store when you saw a number and the period it covers as separate dates.

A strategy team asks an assistant how many competitors sell into a region. It counts two subsidiaries and their parent as three rivals. The next request pulls a quarterly revenue figure from an earlier filing, even though it's been amended. Adding more sources here would just make those mistakes easier to repeat, unless the model knows what one company and one reporting period mean.

## Define the question and the unit before you add data

A company, a brand, a subsidiary and a product can all be different things. Build a small relationship record, so the same system can report reach by operating company and merge by parent when the question needs it. When relationships change, store when they took effect and which source supports them. Keep uncertainty and undisclosed ownership visible. For a market map, decide whether a company counts because it sells, ships, announces or holds a license there. Those rules can produce very different counts.

| Test question in the example | Evidence the answer needs |
|---|---|
| How many independent vendors are active today? | Current qualifying rule, operating entities and confirmed parents |
| What revenue did the company report originally? | Original filing and the information available at that date |
| What figure is current for the same reporting period? | Amendment and the fiscal period it replaces |
| Which firms started selling after the last review? | Dated availability and the previous inclusion baseline |

![An original quarterly filing shows $100 million. A valid amendment changes the current figure for the same quarter to $98 million.](/assets/research/dec26/how-do-you-teach-an-ai-to-understand-markets-1.svg)

*Chart: **lowob** RESEARCH. Source: illustrative worked example (not client data).* [Link to this chart](#figure-1)

Say an original filing reports $100 million for a quarter and a valid amendment revises it to $98 million. The current figure for that quarter is $98 million, but a question about what was known before the amendment can correctly return $100 million. Record the date you saw a number separately from the period it covers. EDGAR is the public database of company filings run by the US Securities and Exchange Commission (SEC). Its documentation explains how to access filings and company submission data. It doesn't settle what a reporting period means commercially, and it won't fix your classification rules. [SEC EDGAR APIs](https://www.sec.gov/search-filings/edgar-application-programming-interfaces)

## Test the answers that change decisions

Start with a small set of questions whose answers you know from primary evidence. Include a parent and subsidiary, a renamed company, a competing classification, a corrected source and a missing jurisdiction. Score the right company, the right time scope, the citations and the handling of uncertainty separately. If a reviewer can't see why the system left a firm out, add the rule or name the missing evidence. Give unclear cases their own status instead of forcing them into the total. Use these examples to fix the records and rules first.

## Give an owner a way to make corrections

Name who's responsible for definitions, source quality and unusual changes. Keep candidate records out of confirmed counts until they're checked. Corrections should update current views and keep the earlier view where it matters. Use traceable references in AI answers, and limit access to material under your existing policies. A dashboard is easier to trust when the assistant can show which market definition, dataset version and date it used. [**lowob** groundcontrol](https://lowob.com/research/ground-control/) · [US National Institute of Standards and Technology Generative AI Profile](https://doi.org/10.6028/NIST.AI.600-1)

## Let the assistant say "not yet" on an unfinished map

Say the current source confirms two regional launches but gives no evidence of availability for a third. Return a count of the confirmed launches and name the open record, rather than giving a confident market total. Check how the answer changes when there are two valid time scopes. A list of what investors knew on the announcement date can be useful, even though a current map uses revised documents. Attach the definition you chose to the result, and make the count reproducible. When sources disagree, give someone the job of resolving the record and tell the operator which decisions should wait. That owner matters as much to market intelligence as the classification scheme.

## What we'd do

We'd teach the assistant which company and which date before adding more data, because most wrong market answers start there.

1. **Define the entity and period** each question needs.
2. **Record parent and subsidiary links,** and keep unknown ownership visible.
3. **Date observations and effective periods** separately.
4. **Test an amendment, an ownership change** and a case it should leave unresolved.

## Common questions

### Is a model upgrade enough to fix market facts?

If it cannot observe the correct entity, definition and version, a better model still lacks evidence to make the requested distinction.

### Where do wrong market answers usually start?

With the wrong company or the wrong date: a parent mixed up with a subsidiary, or an amended figure used for a question about what was known at the time. Define the entity and period first.

### What should the assistant do when it isn't sure?

Say "not yet" and show what's missing, such as unknown ownership. A visible gap is easier to fix than a confident wrong answer.

## Related research

- [groundcontrol: what to watch in 2027](https://lowob.com/research/ground-control/)
- [The Commercial Opportunity Hidden in a Company's Public Announcements](https://lowob.com/research/the-commercial-opportunity-hidden-in-a-company-s-public-announcements/)
- [Turn a Funding Database Into a Buyer Timing Map](https://lowob.com/research/turn-a-funding-database-into-a-buyer-timing-map/)
- [What a Groundcontrol Signal Needs Before It Enters Sales](https://lowob.com/research/what-a-groundcontrol-signal-needs-before-it-enters-sales/)

## Next move

Test one amendment, one ownership change and one record the assistant ought to leave unresolved.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=dec26-098)

Starts with a free one-hour consultation.

[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources and notes

- [SEC EDGAR APIs](https://www.sec.gov/search-filings/edgar-application-programming-interfaces)
- [US National Institute of Standards and Technology Generative AI Profile](https://doi.org/10.6028/NIST.AI.600-1)
- Worked examples, tables and charts marked illustrative are composites built for this article. They are not client data.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

Cite as: Wells, C. (2026). How Do You Teach an AI to Understand Markets?. **lowob** RESEARCH. Published 6 December 2026. https://lowob.com/research/how-do-you-teach-an-ai-to-understand-markets/

```bibtex
@online{lowob2026howdoyouteachanaitounderstandmarkets,
  author  = {Wells, Chris},
  title   = {How Do You Teach an AI to Understand Markets?},
  organization = {lowob},
  date    = {2026-12-06},
  urldate = {2026-12-06},
  url     = {https://lowob.com/research/how-do-you-teach-an-ai-to-understand-markets/}
}
```

Each chart has its own link (for example https://lowob.com/research/how-do-you-teach-an-ai-to-understand-markets/#figure-1). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- 6 December 2026: First published.
