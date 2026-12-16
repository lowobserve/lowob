---
title: "groundcontrol data: files, fields and how to cite"
url: "https://lowob.com/research/ground-control/data/"
built: "2026-12-14"
license: "https://creativecommons.org/licenses/by/4.0/"
schema_version: "2.0"
---

# groundcontrol data: files, fields and how to cite

groundcontrol by **lowob** BETA publishes 535 events for 2027, 385 directory entries, 93 funding deadlines and 18 regulatory dates as open data files, last built December 14, 2026.

## How to cite

Cite a record as "Source: groundcontrol by lowob, checked <date>" with a link to the record URL. Use the record's own checked date, not the build date. The record URL is lowob_url for an event and the page anchor for a deadline or regulatory date.

Example: "Source: groundcontrol by lowob, checked 2026-12-14" https://lowob.com/research/ground-control/events/wacv-2027/

## License

Data is CC BY 4.0: reuse it, including commercially, with the credit 'Source: groundcontrol by lowob' and a link to the record. License text: https://creativecommons.org/licenses/by/4.0/

The license covers the data files and this page only. Reviews, articles and the **lowob** name and logo are not covered.

Sponsored listings exist only in groundcontrol. A sponsored record is labeled "Sponsored" on the page and carries sponsored: true in the data. None exist as of December 14, 2026.

## Freshness

- Every record carries checked: the day the fact was last read at its source_url.
- Every JSON file carries built: the day the file was produced. This build is December 14, 2026; the newest checked date in it is December 14, 2026.
- Files are rebuilt whenever a record changes. Changed records are listed in changes.json and changes.xml with the old and new value.
- A record checked more than 30 days ago should be confirmed at its source_url before anyone relies on it.
- Dates in the data are YYYY-MM-DD. An empty field means the source has not published the value. It is never a guess.
- confidence is always one of: confirmed, announced, expected, not announced.

## Files

- [events-2027.json](https://lowob.com/research/ground-control/data/events-2027.json): 535 events for 2027, one record each
- [events-2027.csv](https://lowob.com/research/ground-control/data/events-2027.csv): The same events as a spreadsheet
- [events-2027.ics](https://lowob.com/research/ground-control/data/events-2027.ics): One calendar with the 497 dated events
- [directory.json](https://lowob.com/research/ground-control/data/directory.json): 385 directory entries
- [directory.csv](https://lowob.com/research/ground-control/data/directory.csv): The directory as a spreadsheet
- [deadlines.json](https://lowob.com/research/ground-control/data/deadlines.json): 93 deadlines and always-open programs
- [deadlines.csv](https://lowob.com/research/ground-control/data/deadlines.csv): Deadlines as a spreadsheet
- [regulatory.json](https://lowob.com/research/ground-control/data/regulatory.json): 18 regulatory dates
- [regulatory.csv](https://lowob.com/research/ground-control/data/regulatory.csv): Regulatory dates as a spreadsheet
- [investors.json](https://lowob.com/research/ground-control/data/investors.json): 256 venture firms, one record each
- [investors.csv](https://lowob.com/research/ground-control/data/investors.csv): The same firms as a spreadsheet
- [investors.md](https://lowob.com/research/ground-control/data/investors.md): The same firms as Markdown
- [funding-rounds.json](https://lowob.com/research/ground-control/data/funding-rounds.json): 108 announced funding rounds, one record each
- [funding-rounds.csv](https://lowob.com/research/ground-control/data/funding-rounds.csv): The same rounds as a spreadsheet
- [investor-activity.json](https://lowob.com/research/ground-control/data/investor-activity.json): 90 investors and the rounds each one joined
- [investor-activity.csv](https://lowob.com/research/ground-control/data/investor-activity.csv): The same investors as a spreadsheet
- [company-timelines.json](https://lowob.com/research/ground-control/data/company-timelines.json): 137 dated company events
- [company-timelines.csv](https://lowob.com/research/ground-control/data/company-timelines.csv): The same events as a spreadsheet
- [co-investors.json](https://lowob.com/research/ground-control/data/co-investors.json): 1743 pairs of firms named in the same round
- [co-investors.csv](https://lowob.com/research/ground-control/data/co-investors.csv): The same pairs as a spreadsheet
- [model-prices.json](https://lowob.com/research/ground-control/data/model-prices.json): 20 AI models and what they cost, US dollars per 1 million tokens
- [model-prices.csv](https://lowob.com/research/ground-control/data/model-prices.csv): The same prices as a spreadsheet
- [price-changes.json](https://lowob.com/research/ground-control/data/price-changes.json): 22 dated AI price changes, before and after
- [price-changes.csv](https://lowob.com/research/ground-control/data/price-changes.csv): The same changes as a spreadsheet
- [ground-control.json](https://lowob.com/research/ground-control/data/ground-control.json): Events, deadlines, regulatory dates and directory in one file. Investors stay in their own files.
- [changes.json](https://lowob.com/research/ground-control/data/changes.json): Records changed in the latest build, with old and new values
- [changes.xml](https://lowob.com/research/ground-control/data/changes.xml): The same changes as an RSS feed

Also: [llms.txt](https://lowob.com/research/ground-control/llms.txt) and [llms-events.txt](https://lowob.com/research/ground-control/llms-events.txt) list every event with its page, and every event page has a Markdown twin at its own URL plus index.md.

## Fields: Events 2027

One record per conference or event edition. Files: events-2027.json, events-2027.csv.

| Field | Type | Meaning and allowed values |
| --- | --- | --- |
| id | string | Stable slug; the last segment of lowob_url. Never reused. |
| name | string | The edition name as the organizer writes it. |
| start | date | First day, YYYY-MM-DD. Empty when dates are not announced. |
| end | date | Last day, YYYY-MM-DD, inclusive. Empty when dates are not announced. |
| city | string | Host city. Empty when not published. |
| country | string | Country name in English. Empty when not published. |
| venue | string | Venue name. Empty when the organizer has not named one. |
| organizer | string | Organizing company or body. |
| sector | string | One of: AI, Web3, Media, Marketing, Commerce, Funding, Fintech, Cybersecurity, SaaS, GTM, Business. |
| official_url | URL | The organizer's own page for the edition. |
| status | string | One of: scheduled, rescheduled, postponed, cancelled, dates not announced. |
| confidence | string | How firm the dates are. One of: confirmed (on the organizer page), announced (by the organizer or press, not yet on the event page), expected (from the usual cycle), not announced. |
| price_low | number | Lowest published pass price; 0 means a free pass exists. Empty in CSV and null in JSON when no price is published. |
| price_high | number | Highest published pass price. Empty in CSV and null in JSON when no price is published. |
| currency | string | ISO 4217 code for the two prices, for example USD, EUR, GBP. |
| earlybird_deadline | date | Last day of the current early rate, YYYY-MM-DD. Empty when not published. |
| source_url | URL | The primary source the record was checked against. |
| checked | date | The day the record was last checked at source_url, YYYY-MM-DD. |
| lowob_url | URL | The groundcontrol page for the record; use it as the record URL when citing. |
| sponsored | boolean | true for a paid listing, false otherwise. false for every record today. |
| status_note | string | The detail behind status in a few words, for example "month announced" or "renamed". Empty when there is none. |
| date_status, date_read | string, date | Earlier names for confidence and checked, kept in the CSV so older readers do not break. |

## Fields: Directory

One record per funder, accelerator, organizer, vendor or tool. Files: directory.json, directory.csv.

| Field | Type | Meaning and allowed values |
| --- | --- | --- |
| id | string | Stable slug of the name. |
| name | string | Company, program or product name. |
| types | list | One or more of: Company, Vendor, Tool for your company, Tool for your life, Event, Event organiser, Accelerator, Funder, Public funding listing. A list in JSON; separated by "; " in CSV. |
| categories | list | Category labels used on the directory page. |
| markets | list | Any of: ai, web3, both, fintech, funding, personal. Empty when the entry is not market-specific. |
| description | string | One sentence on what it is. |
| url | URL | The entry's own site, or its review page where one exists. |
| owner | string | Parent company or owner. Empty when not checked. |
| status | string | One of: active, acquired, merged, renamed, closed, not checked. For an event or program entry, closed means it has ended. |
| source_url | URL | The primary source the record was checked against. Empty when not checked. |
| checked | date | The day the record was last checked, YYYY-MM-DD. Empty when not checked. |
| research | list | Related review and research pages. |
| sponsored | boolean | true for a paid listing, false otherwise. false for every record today. |
| status_note | string | The detail behind status, for example "acquired by Stripe". Empty when there is none. |
| tracked | list | Names of the deadlines or events tracked for this entry. |

## Fields: Deadlines

One record per application deadline or always-open program. Files: deadlines.json, deadlines.csv.

| Field | Type | Meaning and allowed values |
| --- | --- | --- |
| id | string | Stable slug; also the anchor on the deadlines page. |
| name | string | Program and round. |
| date | date | The published deadline, YYYY-MM-DD. Empty for always-open programs and for dates the program has not published. |
| watch_date | date | When the date is estimated or not published: the day to look again, YYYY-MM-DD. Not a deadline; do not quote it as one. |
| org | string | Who runs it, with place or timing where useful. |
| kind | string | One of: Accelerator, Grant, Event gate, Pitch competition, Research deadline. |
| market | string | One of: AI, web3, AI and web3, Fintech. |
| status | string | One of: open, upcoming, closed, rolling, date not published. |
| confidence | string | One of: confirmed, announced, expected (estimated from the last cycle), not announced. |
| detail | string | Terms, amounts and eligibility in one or two sentences. |
| amount | string | Funding amount as published. Empty when not published. |
| url | URL | The program's own page. |
| source_url | URL | The primary source the record was checked against. |
| checked | date | The day the record was last checked, YYYY-MM-DD. |
| sponsored | boolean | true for a paid listing, false otherwise. false for every record today. |
| conf | string | Earlier name for confidence (Confirmed, Estimated, Date not published, Always open), kept for older readers. |

## Fields: Regulatory dates

One record per rule, deadline or regulator milestone. Files: regulatory.json, regulatory.csv.

| Field | Type | Meaning and allowed values |
| --- | --- | --- |
| id | string | Stable slug; also the anchor on the regulatory dates page. |
| date | date | The date, YYYY-MM-DD. Empty when the regulator has given no day. |
| when | string | The date as written in copy, for example "March 8, 2027" or "Q1 2027". |
| title | string | Short name of the item. |
| what | string | What changes on that date. |
| who | string | Who is affected. |
| todo | string | What to do now. |
| status | string | One of: passed, upcoming, undated, measured against the build date. |
| confidence | string | One of: confirmed, announced, expected, not announced. |
| note | string | Whose date it is or where the rule stands, for example "Federal Register date". |
| source | URL or path | The groundcontrol or research page that explains the item. |
| source_url | URL | The primary source. |
| checked | date | The day the record was last checked, YYYY-MM-DD. Empty when not checked. |
| sponsored | boolean | true for a paid listing, false otherwise. false for every record today. |

## Fields: Investors

One record per venture firm on the [investors hub](https://lowob.com/research/investors/). Files: investors.json, investors.csv, investors.md. Each record reports what the firm publishes about itself. It is not investment advice and not a rating of any firm. In the CSV, lists are joined with "; " and latest_fund is split into latest_fund_name, latest_fund_size, latest_fund_currency, latest_fund_announced and latest_fund_source.

| Field | Type | Meaning and allowed values |
| --- | --- | --- |
| id | string | Stable slug; also the anchor on the investors hub and the profile address where one exists. |
| name | string | The firm name as the firm writes it. |
| type | string | One of: independent, multi-strategy, corporate, accelerator. |
| status | string | One of: active, renamed. Firms that have stopped investing or could not be verified are left out. |
| renamed_to | string | The new name when status is renamed. Empty otherwise. |
| website | URL | The firm's own site. |
| hq_city, hq_country | string | Head office as the firm or press states it. Country in English. Empty when sources disagree or say nothing. |
| founded | string | Year founded. Empty when not published. |
| markets | list | Any of: ai, web3, fintech, media-commerce-consumer. |
| stages | list | Stages the firm says it backs. Any of: pre-seed, seed, series-a, series-b, growth. |
| check_size | string | Check size as published. Empty when not published. |
| latest_fund | object | name, size, currency (ISO 4217), announced (YYYY-MM or YYYY-MM-DD) and source_url. Null when no size could be sourced. |
| portfolio_notable, portfolio_url | list, URL | A short list of companies from the firm's own portfolio page, and that page. |
| recent_investments | list | Dated deals, each with company, date, round and source_url. |
| thesis, thesis_source_url | string, URL | The firm's own description of where it invests, shortened, and its source. |
| how_they_work | string | How the firm says it works with founders. |
| founders, leadership | list | Names, and for leadership the title as the firm's team page gives it, with source_url. |
| history | list | Dated milestones from the firm or press, each with source_url. |
| current_read, current_read_sources | string, list | A short **lowob** read of what the firm is doing now, from the listed sources. |
| checked | date | The day the record was last checked, YYYY-MM-DD. |
| confidence | string | confirmed when every core field was found at a source; partial when at least one field is not published or could not be sourced. |
| lowob_url | URL | The record URL to cite: the profile or the hub row. |
| sponsored | boolean | true for a paid listing, false otherwise. false for every record today. |

## The combined file

ground-control.json keeps its earlier keys (built, deadlines, rolling, undated, events, regulatory, directory, news) and adds schema_version, license and events_2027, which holds the full 2027 events list in the record format above. In that file and in deadlines.json the earlier status key keeps its earlier meaning; the standard status value is in record_status. There the earlier date key still holds the watch date for an estimated or unpublished deadline (conf says which); date_published holds only a published date.

## The hubs

- [groundcontrol overview](https://lowob.com/research/ground-control/)
- [Events](https://lowob.com/research/ground-control/events/)
- [Deadlines and grants](https://lowob.com/research/ground-control/deadlines/)
- [Regulatory dates](https://lowob.com/research/ground-control/regulation/)
- [Directory](https://lowob.com/research/ground-control/directory/)
