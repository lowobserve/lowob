# Run notes for Rob: groundcontrol agent layer

Built December 14, 2026 by /home/claude/audit/build_agent_layer.py. Everything to upload is under
/home/claude/audit/out-agent/research/ground-control/ and maps one to one onto https://lowob.com/research/ground-control/.

## 1. Upload

- data/: events-2027.json, events-2027.csv, events-2027.ics, directory.json, directory.csv, deadlines.json, deadlines.csv,
  regulatory.json, regulatory.csv, ground-control.json, changes.json, changes.xml, index.html, index.md
- llms.txt (new, 4,744 bytes) and llms-events.txt (new, every event on one line)
- events/<slug>/index.md (535 Markdown twins, one per event page)

Safe to overwrite the live files. The fields /assets/gc-this-week.js reads are unchanged: events-2027.csv still has
name, start, end, city, country, date_status, lowob_url; regulatory.csv still has date, what, who, source; deadlines.json still
has checked, items and undated with the same keys. New columns and keys are additive. deadlines.csv grows from 86 to
93 rows because the 7 undated records that were only in the JSON are now in the CSV too.
Calendar files were rebuilt on December 14: data/events.ics and data/ics/* (497 files, one per dated event) are in this upload and replace the live ones. events.csv and deadlines.ics are not in this upload: leave the live ones.

## 2. Add to the hub page <head> (/research/ground-control/)

Dataset JSON-LD (a second script tag; leave the existing CollectionPage block as it is):

<script type="application/ld+json">
{
 "@context": "https://schema.org",
 "@type": "Dataset",
 "@id": "https://lowob.com/research/ground-control/data/#dataset",
 "name": "groundcontrol by lowob BETA: 2027 events, funding deadlines, regulatory dates and directory",
 "alternateName": "groundcontrol data",
 "description": "535 conferences and events for 2027, 385 directory entries, 93 funding deadlines and 18 regulatory dates across AI, Web3, fintech, marketing and fundraising. Every record carries its primary source and the date it was last checked.",
 "url": "https://lowob.com/research/ground-control/data/",
 "mainEntityOfPage": "https://lowob.com/research/ground-control/",
 "identifier": "https://lowob.com/research/ground-control/data/",
 "license": "https://creativecommons.org/licenses/by/4.0/",
 "creditText": "Source: groundcontrol by lowob",
 "isAccessibleForFree": true,
 "inLanguage": "en",
 "dateModified": "2026-12-14",
 "version": "2.0",
 "temporalCoverage": "2026-09-01/2028-12-31",
 "keywords": [
  "conferences 2027",
  "AI events",
  "Web3 events",
  "accelerator deadlines",
  "grant deadlines",
  "AI regulation dates",
  "funders directory"
 ],
 "creator": {
  "@type": "Organization",
  "name": "lowob",
  "url": "https://lowob.com/"
 },
 "publisher": {
  "@type": "Organization",
  "name": "lowob",
  "url": "https://lowob.com/"
 },
 "distribution": [
  {
   "@type": "DataDownload",
   "name": "events-2027.json",
   "description": "535 events for 2027, one record each",
   "encodingFormat": "application/json",
   "contentUrl": "https://lowob.com/research/ground-control/data/events-2027.json"
  },
  {
   "@type": "DataDownload",
   "name": "events-2027.csv",
   "description": "The same events as a spreadsheet",
   "encodingFormat": "text/csv",
   "contentUrl": "https://lowob.com/research/ground-control/data/events-2027.csv"
  },
  {
   "@type": "DataDownload",
   "name": "events-2027.ics",
   "description": "One calendar with the 497 dated events",
   "encodingFormat": "text/calendar",
   "contentUrl": "https://lowob.com/research/ground-control/data/events-2027.ics"
  },
  {
   "@type": "DataDownload",
   "name": "directory.json",
   "description": "385 directory entries",
   "encodingFormat": "application/json",
   "contentUrl": "https://lowob.com/research/ground-control/data/directory.json"
  },
  {
   "@type": "DataDownload",
   "name": "directory.csv",
   "description": "The directory as a spreadsheet",
   "encodingFormat": "text/csv",
   "contentUrl": "https://lowob.com/research/ground-control/data/directory.csv"
  },
  {
   "@type": "DataDownload",
   "name": "deadlines.json",
   "description": "93 deadlines and always-open programs",
   "encodingFormat": "application/json",
   "contentUrl": "https://lowob.com/research/ground-control/data/deadlines.json"
  },
  {
   "@type": "DataDownload",
   "name": "deadlines.csv",
   "description": "Deadlines as a spreadsheet",
   "encodingFormat": "text/csv",
   "contentUrl": "https://lowob.com/research/ground-control/data/deadlines.csv"
  },
  {
   "@type": "DataDownload",
   "name": "regulatory.json",
   "description": "18 regulatory dates",
   "encodingFormat": "application/json",
   "contentUrl": "https://lowob.com/research/ground-control/data/regulatory.json"
  },
  {
   "@type": "DataDownload",
   "name": "regulatory.csv",
   "description": "Regulatory dates as a spreadsheet",
   "encodingFormat": "text/csv",
   "contentUrl": "https://lowob.com/research/ground-control/data/regulatory.csv"
  },
  {
   "@type": "DataDownload",
   "name": "ground-control.json",
   "description": "Everything in one file",
   "encodingFormat": "application/json",
   "contentUrl": "https://lowob.com/research/ground-control/data/ground-control.json"
  },
  {
   "@type": "DataDownload",
   "name": "changes.json",
   "description": "Records changed in the latest build, with old and new values",
   "encodingFormat": "application/json",
   "contentUrl": "https://lowob.com/research/ground-control/data/changes.json"
  },
  {
   "@type": "DataDownload",
   "name": "changes.xml",
   "description": "The same changes as an RSS feed",
   "encodingFormat": "application/rss+xml",
   "contentUrl": "https://lowob.com/research/ground-control/data/changes.xml"
  }
 ]
}
</script>

Alternate links:

<link rel="alternate" type="text/markdown" href="https://lowob.com/research/ground-control/index.md" title="This page as Markdown"/>
<link rel="alternate" type="text/plain" href="https://lowob.com/research/ground-control/llms.txt" title="groundcontrol llms.txt"/>
<link rel="alternate" type="application/json" href="https://lowob.com/research/ground-control/data/events-2027.json" title="535 events for 2027, one record each"/>
<link rel="alternate" type="text/csv" href="https://lowob.com/research/ground-control/data/events-2027.csv" title="The same events as a spreadsheet"/>
<link rel="alternate" type="text/calendar" href="https://lowob.com/research/ground-control/data/events-2027.ics" title="One calendar with the 497 dated events"/>
<link rel="alternate" type="application/json" href="https://lowob.com/research/ground-control/data/directory.json" title="385 directory entries"/>
<link rel="alternate" type="text/csv" href="https://lowob.com/research/ground-control/data/directory.csv" title="The directory as a spreadsheet"/>
<link rel="alternate" type="application/json" href="https://lowob.com/research/ground-control/data/deadlines.json" title="93 deadlines and always-open programs"/>
<link rel="alternate" type="text/csv" href="https://lowob.com/research/ground-control/data/deadlines.csv" title="Deadlines as a spreadsheet"/>
<link rel="alternate" type="application/json" href="https://lowob.com/research/ground-control/data/regulatory.json" title="18 regulatory dates"/>
<link rel="alternate" type="text/csv" href="https://lowob.com/research/ground-control/data/regulatory.csv" title="Regulatory dates as a spreadsheet"/>
<link rel="alternate" type="application/json" href="https://lowob.com/research/ground-control/data/ground-control.json" title="Everything in one file"/>
<link rel="alternate" type="application/json" href="https://lowob.com/research/ground-control/data/changes.json" title="Records changed in the latest build, with old and new values"/>
<link rel="alternate" type="application/rss+xml" href="https://lowob.com/research/ground-control/data/changes.xml" title="The same changes as an RSS feed"/>

Each event page should also get, with its own slug:
<link rel="alternate" type="text/markdown" href="https://lowob.com/research/ground-control/events/<slug>/index.md"/>

And in the hub's "Download the data" row, add links to /research/ground-control/data/ (label: "Files, fields and how to cite"),
events-2027.json and events-2027.ics. Replace the line "Free to use with a link back." with:
"Data is CC BY 4.0. Credit: Source: groundcontrol by lowob, with a link to the record."

## 3. Server-side asks

1. CORS: send Access-Control-Allow-Origin: * (and allow GET, HEAD, OPTIONS) on /research/ground-control/data/* and on
   /research/ground-control/llms.txt and every index.md. Today the data files send no CORS header, so a browser-based agent cannot read them.
2. Content types: .md as text/markdown; charset=utf-8, .ics as text/calendar, changes.xml as application/rss+xml,
   llms.txt as text/plain; charset=utf-8.
3. X-Robots-Tag: the data files currently send "x-robots-tag: noindex" twice. Keep noindex on the raw JSON and CSV if
   wanted, but do not send it on /research/ground-control/data/ (the HTML page), on llms.txt or on index.md twins.
4. Root /llms.txt is 438 KB. Move the groundcontrol section to the top and shrink the file: lead with a short groundcontrol
   block that links to /research/ground-control/llms.txt and /research/ground-control/data/, then one line per section hub,
   and move the full page list to /llms-full.txt. Target under 50 KB.
5. NEWSDESK feed (/news/feed.xml): add pubDate to every item. Only 21 of 78 items have one today, so feed readers and
   agents cannot order or date the rest. Use the article's published date at 12:00 UTC in RFC 822 form.
6. Sitemap policy: add each index.md twin, llms.txt and /research/ground-control/data/ to the sitemap (or a separate
   sitemap-data.xml listed in robots.txt), with lastmod set to the record's checked date.
7. robots.txt: add a line pointing at /research/ground-control/llms.txt next to the Sitemap line as a comment, and make
   sure no rule blocks /research/ground-control/data/.
8. Cache: data files send max-age=0, must-revalidate with an ETag today. Keep that; agents rely on the ETag.
9. Not built on purpose: no MCP server and no API in this pass.

## 4. Decisions applied in the data (MERGE-DECISIONS.md, December 14, 2026) that need a server step

- 301 /research/ground-control/events/sap-sapphire-and-asug-annual-conference-orlando-2027/ to /research/ground-control/events/sap-sapphire-orlando-2027/ and remove the old page.
- Remove (purge) /research/ground-control/events/humanx-europe-2027/ and /research/ground-control/events/amazon-accelerate-2027/ and take them out of the sitemap. They are out of every data file and will come back when the organizer publishes clear dates.
- 301 /research/ground-control/events/b2b-marketing-expo-2027/ to /research/ground-control/events/b2b-marketing-live-2027/. The data, the calendar file and the Markdown twin already use the new id.
- Set robots meta to "index, follow" and add to the sitemap: blockdown-dubai-2027, munich-cyber-security-conference-2027, gitex-ai-latam-2027, hong-kong-crypto-festival-2027, iab-public-policy-and-legal-summit-2027.
- data/ics/ is rebuilt: it has b2b-marketing-live-2027.ics and no files for the pulled or renamed events. Delete the old humanx-europe-2027, amazon-accelerate-2027 and sap-sapphire-and-asug-annual-conference-orlando-2027 .ics files on the server, and redirect b2b-marketing-expo-2027.ics to b2b-marketing-live-2027.ics.

## 5. Rerun

python3 /home/claude/audit/build_agent_layer.py

It reads verified rows from /home/claude/audit/out-data/ when they exist and falls back to the original row otherwise,
rewrites every file above, and prints the validation result. BUILD-REPORT.json in /home/claude/audit/out-agent/ has the counts.
