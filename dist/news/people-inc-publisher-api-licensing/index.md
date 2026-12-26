# People Inc. Is Building Custom APIs to Deliver Its Journalism to AI Agents

Source: https://lowob.com/news/people-inc-publisher-api-licensing/
Publisher: lowob (https://lowob.com/)
Published: 2026-11-29
Updated: 2026-12-23

> Summary: People Inc. is moving AI partners from crawling to custom APIs that serve article text in Markdown with author and date metadata.

**IN SHORT:** Digiday reported People Inc. is building custom APIs that give AI agents article text in Markdown, with the author and publication or update dates. Before that, it delivered through crawling and then through cloud storage that supported updates and retractions.

![Steps: Start with a corpus that solves an identifiable problem, with stable IDs, dates and canonical links.; Define which items are eligible and how partners receive corrections and withdrawals.; Run an acceptance demo: send 20 records, revise one and withdraw another.; Price operating support separately from content access.](https://lowob.com/assets/news/visuals/people-inc-publisher-api-licensing-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the steps in this piece.*

## What happened

Digiday reported that People Inc. is moving toward custom APIs for AI-agent access. Chief innovation officer Jon Roberts described serving article text in Markdown with details such as the author and publication or update dates. The publisher previously gave partners access through crawling, then through cloud storage where it could send updates and retract content. Digiday didn't name partners, pricing or a timeline.

## Why it matters

An API makes it easier to separate what a partner can get: a historical corpus, the latest article, a correction or permission to show an excerpt. Each has a different operating cost, and the publisher still has to decide what each is worth. The simplest offer is a small, maintained corpus with terms the receiving team can implement.

## What lowob would do

1. Start with a corpus that solves an identifiable problem, with stable IDs, dates and canonical links.
2. Define which items are eligible and how partners receive corrections and withdrawals.
3. Run an acceptance demo: send 20 records, revise one and withdraw another.
4. Price operating support separately from content access.

The 20-record demo works best if you agree what passing looks like before you send anything. News publishers already have a pattern for this in [IPTC's NewsML-G2](https://iptc.org/std/NewsML-G2/guidelines/), where a revised item keeps the same ID and gets a new version, and you can copy that idea in a much simpler format.

| Step | What you send | What the partner should show you |
| --- | --- | --- |
| 1 | 20 records, each at version 1 | 20 stored, with your IDs and dates |
| 2 | Version 2 of one record | The new text in answers, and the old text gone |
| 3 | A withdrawal of another | 19 records still active |
| 4 | Version 1 of the revised record again | Version 2 still showing |

The fourth step is the one teams skip, and it's how withdrawn or corrected text comes back after a retry. If a partner can't pass it, hold back the archive and start with a smaller set. There's more on this in **lowob**'s guide to [correction and retraction feeds](https://lowob.com/research/publisher-correction-retraction-feed/).

## If you already know this

These are statements about where one publisher's delivery is heading, and they don't reveal the terms of any particular AI deal.

Related: [The build order for media and publishing](https://lowob.com/research/the-build-order-for-media-and-publishing/) · [Sponsorships, events, newsletters and podcasts](https://lowob.com/research/sponsorships-events-newsletters-podcasts/)

## Go deeper

- [Correction and Retraction Feeds for AI Partners](https://lowob.com/research/publisher-correction-retraction-feed/)
- [Build your AI stack](https://lowob.com/synapse/builder/) with the **lowob** SYNAPSE stack builder

## Sources

- [Digiday](https://digiday.com/media/people-inc-is-building-custom-apis-to-make-its-journalism-easier-for-ai-agents-to-use/)
- [IPTC NewsML-G2 guidelines](https://iptc.org/std/NewsML-G2/guidelines/)

*Written by **lowob** NEWSDESK.*
