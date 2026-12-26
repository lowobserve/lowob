# groundcontrol data: files, fields and how to cite

Source: https://lowob.com/research/ground-control/data/
Publisher: lowob (https://lowob.com/)
Updated: 2026-12-23

> Summary: Free data on 860 events for 2027, 95 funding deadlines and programs, 52 regulatory dates and 390 directory entries, as JSON, CSV and ICS.

groundcontrol by **lowob** BETA

groundcontrol by **lowob** BETA publishes 860 events for 2027, 390 directory entries, 95 funding deadlines and programs and 52 regulatory dates as open data files, built December 20, 2026, with the deadlines rebuilt December 24, 2026.

Built December 24, 2026

## Which file to use

If you want conferences in your calendar, take [events-2027.ics](https://lowob.com/research/ground-control/data/events-2027.ics). It holds the 839 events that have dates, so import it into a separate calendar you can hide, because that many entries will bury your own meetings.

If you want to sort and compare, open [events-2027.csv](https://lowob.com/research/ground-control/data/events-2027.csv) in a spreadsheet and filter on sector, city and confidence. For an AI agent or your own code, [ground-control.json](https://lowob.com/research/ground-control/data/ground-control.json) puts events, deadlines, regulatory dates and the directory in one file. Investors are the exception, so get those from their own file.

Look at the status field in the deadlines file before you plan around it. The 95 records aren't all open. As of December 24, 2026 the [deadlines page](https://lowob.com/research/ground-control/deadlines/) showed 31 with a date still ahead, 21 always-open programs, eight with no date announced and 35 that had closed.

Many event pages were checked again on December 23, 2026, and this build carries what changed. If a price or date in the file doesn't match the event's page, go with the page.

## How to cite

Cite a record as **"Source: groundcontrol by lowob, checked <date>"** with a link to the record URL. Use the record's own checked date, not the build date. The record URL is lowob_url for an event and the page anchor for a deadline or regulatory date.

Example: "Source: groundcontrol by **lowob**, checked 2026-12-23" with a link to [WACV 2027 (IEEE/CVF Winter Conference on Applications of Computer Vision)](https://lowob.com/research/ground-control/events/wacv-2027/).

## License

Data is CC BY 4.0: reuse it, including commercially, with the credit 'Source: groundcontrol by **lowob**' and a link to the record. [Creative Commons Attribution 4.0](https://creativecommons.org/licenses/by/4.0/).

The license covers the data files and this page only. Reviews, articles and the **lowob** name and logo are not covered.

Sponsored listings exist only in groundcontrol. A sponsored record is labeled "Sponsored" on the page and carries sponsored: true in the data. None exist as of December 24, 2026.

## Freshness

- Every record carries checked: the day the fact was last read at its source_url.
- Every JSON file carries built: the day the file was produced. The events, deadlines and directory files were built December 24, 2026, with checked dates up to December 23, 2026. The regulatory and investor files were built December 24, and the skills file December 20.
- Files are rebuilt whenever a record changes. What changed in the December 20, 2026 build is listed in changes.json and changes.xml with the old and new value.
- A record checked more than 30 days ago should be confirmed at its source_url before anyone relies on it.
- Dates in the data are YYYY-MM-DD. An empty field means the source has not published the value. It is never a guess.
- confidence is always one of: confirmed, announced, expected, not announced.

## Files

JSON for code and agents, CSV for spreadsheets, ICS for a calendar, RSS for changes.

[events-2027.json](https://lowob.com/research/ground-control/data/events-2027.json) [events-2027.csv](https://lowob.com/research/ground-control/data/events-2027.csv) [events-2027.ics](https://lowob.com/research/ground-control/data/events-2027.ics) [directory.json](https://lowob.com/research/ground-control/data/directory.json) [directory.csv](https://lowob.com/research/ground-control/data/directory.csv) [deadlines.json](https://lowob.com/research/ground-control/data/deadlines.json) [deadlines.csv](https://lowob.com/research/ground-control/data/deadlines.csv) [regulatory.json](https://lowob.com/research/ground-control/data/regulatory.json) [regulatory.csv](https://lowob.com/research/ground-control/data/regulatory.csv) [investors.json](https://lowob.com/research/ground-control/data/investors.json) [investors.csv](https://lowob.com/research/ground-control/data/investors.csv) [investors.md](https://lowob.com/research/ground-control/data/investors.md) [ground-control.json](https://lowob.com/research/ground-control/data/ground-control.json) [changes.json](https://lowob.com/research/ground-control/data/changes.json) [changes.xml](https://lowob.com/research/ground-control/data/changes.xml) [skills.json](https://lowob.com/research/ground-control/data/skills.json) [This page as Markdown](https://lowob.com/research/ground-control/data/index.md) [llms.txt](https://lowob.com/research/ground-control/llms.txt) [llms-events.txt](https://lowob.com/research/ground-control/llms-events.txt)

- [events-2027.json](https://lowob.com/research/ground-control/data/events-2027.json): 860 events for 2027, one record each
- [events-2027.csv](https://lowob.com/research/ground-control/data/events-2027.csv): The same events as a spreadsheet
- [events-2027.ics](https://lowob.com/research/ground-control/data/events-2027.ics): One calendar with the 839 dated events
- [directory.json](https://lowob.com/research/ground-control/data/directory.json): 390 directory entries
- [directory.csv](https://lowob.com/research/ground-control/data/directory.csv): The directory as a spreadsheet
- [deadlines.json](https://lowob.com/research/ground-control/data/deadlines.json): 95 deadlines and always-open programs, plus 241 event ticket and call-for-papers dates
- [deadlines.csv](https://lowob.com/research/ground-control/data/deadlines.csv): Deadlines as a spreadsheet
- [regulatory.json](https://lowob.com/research/ground-control/data/regulatory.json): 52 regulatory dates
- [regulatory.csv](https://lowob.com/research/ground-control/data/regulatory.csv): Regulatory dates as a spreadsheet
- [investors.json](https://lowob.com/research/ground-control/data/investors.json): 270 investors, one record each
- [investors.csv](https://lowob.com/research/ground-control/data/investors.csv): The same firms as a spreadsheet
- [investors.md](https://lowob.com/research/ground-control/data/investors.md): The same firms as Markdown
- [ground-control.json](https://lowob.com/research/ground-control/data/ground-control.json): Events, deadlines, regulatory dates and directory in one file. Investors stay in their own files.
- [changes.json](https://lowob.com/research/ground-control/data/changes.json): Records changed in the December 20, 2026 build, with old and new values
- [changes.xml](https://lowob.com/research/ground-control/data/changes.xml): The same changes as an RSS feed
- [skills.json](https://lowob.com/research/ground-control/data/skills.json): 60 **lowob** skills with full text, tested samples and tool lists. One file, CC BY 4.0, for people and AI agents. The skills library is at [/research/ground-control/skills/](https://lowob.com/research/ground-control/skills/).
- [offers.json](https://lowob.com/offers.json): 11 **lowob** offers: what each one is, who it’s for, what you get, how long, what it starts from and the first step. Separate from the events, deadlines and directory records

Every event page also has a Markdown twin at its own address plus index.md.

## Fields: Events 2027

One record per conference or event edition. Files: [events-2027.json](https://lowob.com/research/ground-control/data/events-2027.json), [events-2027.csv](https://lowob.com/research/ground-control/data/events-2027.csv).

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
| status | string | One of: scheduled, rescheduled, postponed, canceled, dates not announced. |
| confidence | string | How firm the dates are. One of: confirmed (on the organizer page), announced (by the organizer or press, not yet on the event page), expected (from the usual cycle), not announced. |
| price_low | number | Lowest published pass price; 0 means a free pass exists. Empty in CSV and null in JSON when no price is published. |
| price_high | number | Highest published pass price. Empty in CSV and null in JSON when no price is published. |
| currency | string | ISO 4217 code for the two prices, for example USD, EUR, GBP. BTC when the event prices its tickets in bitcoin. |
| earlybird_deadline | date | Last day of the current early rate, YYYY-MM-DD. Empty when not published. |
| source_url | URL | The primary source the record was checked against. |
| checked | date | The day the record was last checked at source_url, YYYY-MM-DD. |
| lowob_url | URL | The groundcontrol page for the record; use it as the record URL when citing. |
| sponsored | boolean | true for a paid listing, false otherwise. false for every record today. |
| status_note | string | The detail behind status in a few words, for example "month announced" or "renamed". Empty when there is none. |
| date_status, date_read | string, date | Earlier names for confidence and checked, kept in the CSV so older readers do not break. |

## Fields: Directory

One record per funder, accelerator, organizer, vendor or tool. Files: [directory.json](https://lowob.com/research/ground-control/data/directory.json), [directory.csv](https://lowob.com/research/ground-control/data/directory.csv).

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

One record per application deadline or always-open program. Files: [deadlines.json](https://lowob.com/research/ground-control/data/deadlines.json), [deadlines.csv](https://lowob.com/research/ground-control/data/deadlines.csv).

| Field | Type | Meaning and allowed values |
| --- | --- | --- |
| id | string | Stable slug; also the anchor on the deadlines page. |
| name | string | Program and round. |
| date | date | The published deadline, YYYY-MM-DD. Empty for always-open programs and for dates the program has not published. |
| watch_date | date | When the date is estimated or not published: the day to look again, YYYY-MM-DD. Not a deadline; do not quote it as one. |
| org | string | Who runs it, with place or timing where useful. |
| kind | string | One of: Accelerator, Grant, Event gate, Pitch competition, Research deadline. |
| market | string | One of: AI, web3, AI and web3, Fintech. Event gates can also carry Media, Marketing, Commerce, Cybersecurity, SaaS, GTM, Business or Funding. |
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

One record per rule, deadline or regulator milestone. Files: [regulatory.json](https://lowob.com/research/ground-control/data/regulatory.json), [regulatory.csv](https://lowob.com/research/ground-control/data/regulatory.csv).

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

One record per venture firm on the [investors hub](https://lowob.com/research/investors/). Files: [investors.json](https://lowob.com/research/ground-control/data/investors.json), [investors.csv](https://lowob.com/research/ground-control/data/investors.csv), [investors.md](https://lowob.com/research/ground-control/data/investors.md). Each record reports what the firm publishes about itself. It is not investment advice and not a rating of any firm. In the CSV, lists are joined with "; " and latest_fund is split into latest_fund_name, latest_fund_size, latest_fund_currency, latest_fund_announced and latest_fund_source.

| Field | Type | Meaning and allowed values |
| --- | --- | --- |
| id | string | Stable slug; also the anchor on the investors hub and the profile address where one exists. |
| name | string | The firm name as the firm writes it. |
| type | string | One of: independent, multi-strategy, corporate, accelerator, sovereign, ai-lab. |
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

ground-control.json keeps its earlier keys (built, deadlines, rolling, undated, events, regulatory, directory, news) and adds schema_version, license and events_2027, which holds the full 2027 events list in the record format above. In that file and in deadlines.json, event_gates holds the 241 event ticket and call-for-papers dates, apart from the funding deadlines; in deadlines.csv their kind is Event gate. In that file and in deadlines.json the earlier status key keeps its earlier meaning; the standard status value is in record_status. There the earlier date key still holds the watch date for an estimated or unpublished deadline (conf says which); date_published holds only a published date.

## Common questions

### Can you use this data in a commercial product?

Yes. The files are CC BY 4.0, which covers commercial use as long as you credit "Source: groundcontrol by **lowob**" and link to the record. The license doesn't cover reviews, articles or the **lowob** name and logo.

### How do you find 2027 conferences with a free pass?

Filter price_low to 0 in the events file, because 0 means a free pass exists. Don't count the empty ones, since an empty price means the organizer hasn't published one. Then check who the free pass is for, which is often retailers, investors or press.

### How do you know if a record is still right?

Look at its checked date, which is the last day the fact was read at its source. If that's more than 30 days ago, open the source_url and confirm it before you rely on it. Changes between builds are in changes.json and the RSS feed, with the old and new value.

## Where the data is used

- [groundcontrol overview](https://lowob.com/research/ground-control/): this week and the next 13 weeks
- [Events](https://lowob.com/research/ground-control/events/): the 2027 conference calendar
- [Deadlines and grants](https://lowob.com/research/ground-control/deadlines/)
- [Regulatory dates](https://lowob.com/research/ground-control/regulation/)
- [Directory](https://lowob.com/research/ground-control/directory/)
