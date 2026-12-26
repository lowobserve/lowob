# How do you keep CRM data clean?

Source: https://lowob.com/research/company-brain/12-clean-data/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-02
Updated: 2026-12-23

> Summary: CRM data hygiene that lasts: match before you create, supersede instead of overwriting, let stale data decay, and a 15-minute weekly routine.

Keep one record per person, flag conflicts for a human, never overwrite anything silently, and run a 15-minute weekly routine.

*Updated December 23, 2026 · Next review: June 2027*

The 60-second version

CRM data hygiene means one record per person and organization, every key field dated and sourced, conflicts flagged for a person, and old data allowed to fade. If you treat cleaning as a one-off project the mess comes back, because the forms and syncs that made it are still running. The fix is three rules and a routine: match before you create, supersede rather than overwrite, let unconfirmed data decay, and then spend 15 minutes a week on the conflict queue. Do a deep clean once, before you connect agents, because an agent reading duplicates will merge two people's histories or miss half of one. In 2026, B2B sellers estimated about a third of their CRM records were wrong, incomplete or out of date, and sales teams using agents named manual errors and duplicates as the top data problems hurting them.

**Do this first:** **Back up the CRM** to plain files.

Short on time? Start with [how to build a company brain in 5 steps](https://lowob.com/research/build-your-company-brain/).

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| 222 B2B sales professionals estimated that 32% of their CRM contact and account records are inaccurate, incomplete or outdated (self-reported, vendor survey) | Sep 2026 | [PPC Land, on Firmable](https://ppc.land/b2b-sales-teams-estimate-32-of-their-crm-data-is-flawed-firmable-finds/) |
| 46% of sales pros using AI agents said data quality issues were hurting sales; manual errors and duplicate data topped the list | 2026 | [WalkMe, citing Salesforce State of Sales](https://www.walkme.com/blog/crm-adoption-forecast-accuracy/) |
| 62% of respondents in a 2026 Validity study reported direct revenue loss due to poor CRM data quality | 2026 | [Diginomica, on Validity](https://diginomica.com/how-poor-crm-data-continues-plague-marketings-ai-initiatives-board-may-not-see-it) |

![What goes wrong in CRM data, and what each problem does to an agent reading it.](https://lowob.com/assets/research/company-brain/12-clean-data-1.svg)

Chart: **lowob** RESEARCH. Sources: Firmable via PPC Land; Salesforce via WalkMe; Validity via Diginomica.

## What does clean data actually mean?

Clean data has five properties, and you can test each one:

| Property | Means | Test |
| --- | --- | --- |
| **Unique** | One record per person and per organization | Search 20 random customers; find exactly one each |
| **Complete enough** | The fields your definitions and agents need are filled | The required fields from your glossary ([Chapter 11](https://lowob.com/research/company-brain/11-shared-definitions/)) are present on 95% of active records |
| **Sourced and dated** | Every important field shows where it came from and when | Pick any price, role or stage; you can see its source and date |
| **Current** | Old information is marked as old | Nothing older than your decay window is shown as current |
| **Consistent** | Two systems don't disagree about the same fact | CRM and billing show the same customer status |

"Perfect" isn't on the list. The standard is data that's clean enough to act on and honest about what's uncertain.

## The five kinds of mess

| Mess | Example | What it does to an agent |
| --- | --- | --- |
| **Duplicates** | "Acme Inc," "ACME" and "acme.com" as three companies | Splits the history; the agent sees a third of the relationship |
| **Wrong** | A contact's job title from two roles ago | Drafts go to the wrong person, or say the wrong thing |
| **Missing** | No owner, no industry, no stage | Can't rank, route or report |
| **Stale** | A "hot" signal from last year still flagged hot | Prioritizes work that went cold months ago |
| **Conflicting** | CRM says active, billing says canceled | Quotes whichever it reads first, with confidence |

## Rule 1: match before you create

![Three rules plus a weekly routine: match before create, supersede never overwrite, let data decay, 15 minutes a week.](https://lowob.com/assets/research/company-brain/12-clean-data-2.svg)

Chart: **lowob** RESEARCH.

Most duplicates are created by syncs and forms, though manual entry causes some too. Every way a record can enter the system should check for an existing match first.

**Match rules for people,** in order of strength:

1. Same email address (strongest).
2. Same LinkedIn profile URL.
3. Same full name and same company domain.
4. Same phone number.

**Match rules for organizations:**

1. Same website domain (strongest). Normalize it: strip "www," protocol and paths.
2. Same registered company number, where you have it.
3. Same name after normalizing (lowercase, remove "Inc," "Ltd," "LLC," punctuation) and same country.

**What to do on a match:**

| Match strength | Action |
| --- | --- |
| Strong (email, domain) | Attach to the existing record automatically |
| Medium (name and company) | Attach, and flag for a person to confirm |
| Weak (name only) | Create, and flag as a possible duplicate |

Set these rules in every sync, whether it's forms, email, notetaker, enrichment tools or imports, because one sync without match rules can create hundreds of duplicates in a week.

## Rule 2: supersede, never overwrite

When new information arrives that differs from what's there, don't replace it silently. Keep the old value, mark it superseded, record where the new value came from and when, and, if the field was set by a person, ask that person.

| Situation | Action |
| --- | --- |
| A sync brings a newer value for a field a sync set | Update, keep the old value in history, record source and date |
| A sync brings a different value for a field a person set | Don't change it; add to the conflict queue for the record's owner |
| Two systems disagree about a fact | The system of record wins ([Chapter 10](https://lowob.com/research/company-brain/10-the-record-layer/)); the other gets corrected |
| An agent thinks a field is wrong | It proposes a correction; the owner approves ([Chapter 20](https://lowob.com/research/company-brain/20-human-gates/)) |

The reason is trust. People stop trusting a record when values they set change without explanation, and they start keeping their own spreadsheets, which is how the mess began. The principle is covered in detail in [supersede, never overwrite](https://lowob.com/research/supersede-never-overwrite/).

## Rule 3: let unconfirmed data decay

Information gets old. A job title, a phone number, a buying signal or a "warm" flag that nobody has confirmed in a year probably isn't true anymore. Instead of deleting it or trusting it, let it decay:

| Field type | Decay window | After the window |
| --- | --- | --- |
| Buying signals ("hiring," "raised," "said they face X") | Weeks to a few months | Score drops; signal sinks in rankings ([Chapter 16](https://lowob.com/research/company-brain/16-relationship-intelligence/)) |
| Job titles and roles | 6 to 12 months | Marked "unconfirmed"; refreshed by enrichment or the next conversation |
| Contact details | 12 months | Marked "unconfirmed" |
| Relationship strength | 6 to 12 months without contact | Drops a level |
| Deal stage | Set by your sales cycle | Deals with no activity past the window flagged as stalled |

Decay keeps the system honest without anyone deleting data, because agents see an "unconfirmed" label and say so instead of stating an old title as fact.

## How do you do a one-time deep clean?

You do a deep clean once, before connecting agents, by working through the steps below in order. For a CRM with a few thousand contacts it's two to five days of work.

| Step | What | Tip |
| --- | --- | --- |
| 1 | **Back up everything** to plain files | Your rollback if a merge goes wrong |
| 2 | **Normalize** domains, names, phone formats, countries | Most duplicate detection depends on this |
| 3 | **Merge organizations** by domain | Organizations first; it makes people easier |
| 4 | **Merge people** by email, then by name and company | Review medium-confidence matches by hand |
| 5 | **Assign owners** to every active organization and contact | One owner each ([Chapter 14](https://lowob.com/research/company-brain/14-connections/)) |
| 6 | **Fill the required fields** for active records | Enrichment tools help; date and source what they add |
| 7 | **Archive the dead** | No activity in years, bounced email, company closed: archive, don't delete |
| 8 | **Reconcile with billing** | Customer status matches invoices |
| 9 | **Turn on match rules** in every sync | So it doesn't come back |

Step 7 matters more than people expect. Archived records stay searchable but drop out of agent context and rankings, and an agent that reads 4,000 contacts of which 2,500 are dead spends its attention badly.

## The 15-minute weekly routine

Cleaning once doesn't keep data clean, but a short routine does. Each record owner, or the system owner for small teams, spends 15 minutes a week on:

1. **The conflict queue:** values that differ from what a person set. Accept or reject each.
2. **Possible duplicates:** weak matches flagged by syncs. Merge or dismiss.
3. **Agent-proposed corrections:** approve or reject.
4. **Stalled deals and decayed signals:** update, close or let them sink.

If the queue regularly takes more than 15 minutes, a sync is misconfigured. Find it and fix the match rule rather than working harder.

## A worked example

![Table of an illustrative 25-person agency before a deep clean, right after it and three months later. Organizations fall from 2,140 to 1,310, and duplicates drop from about 35% to under 2%.](https://lowob.com/assets/research/company-brain/12-clean-data-3.svg)

Chart: **lowob** RESEARCH.

This is an illustrative 25-person agency with about 6,000 CRM contacts, and the figures are illustrative too.

| Measure | Before | After deep clean | After 3 months of routine |
| --- | --- | --- | --- |
| Organizations | 2,140 | 1,310 | 1,355 |
| Duplicate organizations (est.) | ~35% | under 2% | under 2% |
| Contacts | 6,020 | 4,480 active, 1,350 archived | 4,610 active |
| Active records with an owner | 41% | 100% | 99% |
| Active records with source and date on key fields | ~20% | 90% | 95% |
| Weekly conflict queue | None | Started | 25 to 40 items, about 12 minutes |

In this example, the biggest single cause of duplicates is a form integration with no match rule, which creates a new company for every submission. Fixing that one setting does more than the whole deep clean to keep the numbers stable.

## How agents should treat data quality

| Rule | Why |
| --- | --- |
| Read only active, non-archived records by default | Less noise, fewer stale answers |
| Show the date and source of any fact quoted in a draft or brief | People can check it in a second |
| Say "unconfirmed" when a field has decayed | Avoids stating old information as fact |
| Propose corrections, never write them directly | The record stays trustworthy |
| Flag possible duplicates they notice | Feeds the weekly routine |

## How does this change by type of business?

| Business | The mess that matters most | First fix |
| --- | --- | --- |
| **Consultancy or agency** | The same person in several partners' contacts | Merge by email, set one owner ([Chapter 14](https://lowob.com/research/company-brain/14-connections/)) |
| **B2B software** | Accounts duplicated across CRM, billing and product | Match on domain; billing as system of record for customer status |
| **Community-led product** | Members known by handles in place of names | Link handles to member records only with consent |
| **Service business** | Customers saved differently on each phone and in the booking tool | One customer list in the booking or field-service tool |
| **Ecommerce** | Guest checkouts creating duplicates | Match on email at checkout and in the help desk |

## What can enrichment tools do, and what can't they?

Enrichment tools fill missing fields (titles, company size, industry) from outside data. They're useful, but there are limits:

| Can | Can't |
| --- | --- |
| Fill gaps on many records quickly | Know your definitions of "ideal client" or "active" |
| Flag likely job changes | Confirm a relationship or its strength |
| Standardize company names and domains | Settle conflicts with what a person set |

Treat enrichment as a sync like any other: match before create, supersede rather than overwrite, carry source and date, and send conflicts on human-set fields to the owner.

## The data-quality dashboard

There are five numbers to check monthly:

| Number | Target |
| --- | --- |
| Duplicates in a random sample of 20 | None, because even one is 5% |
| Active records with owner | Over 98% |
| Key fields with source and date | 95% or more |
| Weekly conflict queue | Cleared in 15 minutes |
| Records with decayed fields | Falling or stable |

## Where does clean data fit in the company brain?

Clean data is what makes every agent's output trustworthy.

| Direction | Chapter | Why |
| --- | --- | --- |
| Needs | [Chapter 10: The record layer](https://lowob.com/research/company-brain/10-the-record-layer/) | The record |
| Needs | [Chapter 11: Shared definitions](https://lowob.com/research/company-brain/11-shared-definitions/) | Required fields |
| Feeds | [Chapter 14: Connections](https://lowob.com/research/company-brain/14-connections/) | Merged contacts for connections |
| Feeds | [Chapter 16: Relationship intelligence](https://lowob.com/research/company-brain/16-relationship-intelligence/) | Clean targets for ranking |
| Feeds | [Chapter 23: Failure modes](https://lowob.com/research/company-brain/23-failure-modes/) | The duplicate and stale-data failure modes |

## How do you know the data is staying clean?

![What good looks like for clean data at 30, 60 and 90 days: Day 30: Backup taken; Day 60: Deep clean done; Day 90: Dashboard numbers on target for a month.](https://lowob.com/assets/research/company-brain/12-clean-data-4.svg)

Chart: **lowob** RESEARCH.

| By day | You should see | If you don't |
| --- | --- | --- |
| 30 | Backup taken; duplicate source found and fixed; deep clean planned | Duplicates still arriving: a sync has no match rule |
| 60 | Deep clean done; weekly routine running | Routine over 15 minutes: fix the upstream sync |
| 90 | Dashboard numbers on target for a month | Conflicts on human-set fields rising: an enrichment tool is overwriting |

## What do people push back on about a cleanup?

**"We cleaned the CRM last year and it's a mess again."** Cleaning doesn't hold without match rules in every sync and a weekly routine. Find the sync creating duplicates, which is usually a form or an enrichment tool.

**"Merging will lose history."** Merge tools keep history on the surviving record, but take a full backup first and review medium-confidence matches by hand.

**"Decay will hide information we need."** Decayed data stays visible and labeled unconfirmed. All that changes is that it's no longer treated as current or ranked as hot.

**"Nobody has 15 minutes a week."** Then the queue grows until an agent quotes a wrong title to a client, and fifteen minutes is cheaper than that conversation.

**"Can't AI just fix it?"** It can find and suggest, but it shouldn't merge or overwrite human-set fields without a person.

## What should you do in the first two weeks?

In the first two weeks, back up the CRM, fix the match rules where duplicates come from, do the clean and start the weekly routine. This plan assumes one owner, working part time, on a CRM of a few thousand contacts.

| Day | Do | Output |
| --- | --- | --- |
| 1 | Full backup to plain files | Restorable copy |
| 2 | Find the sources of duplicates: forms, syncs, imports | List of syncs and their match rules |
| 3 | Fix match rules on the worst source | Duplicates stop arriving |
| 4 | Normalize domains, names, phones | Clean fields for matching |
| 5 | Merge organizations by domain | One record per organization |
| 6 | Merge people by email; queue medium matches | Most people merged |
| 7 | Review medium matches by hand | Merges confirmed |
| 8 | Assign owners to active records | 100% owned |
| 9 | Archive the dead | Smaller active set |
| 10 | Reconcile customer status with billing; write decay windows; start the weekly routine | Dashboard numbers baselined |

## Three ways to approach clean data

| Approach | What you do | Best when | Start here |
| --- | --- | --- | --- |
| **On your own** | Follow this chapter's steps and fill in the matching table in the free workbook | You have an owner with a few hours a week and a team of under 20 | [The 2027 Stack Audit workbook](https://lowob.com/downloads/lowob-2027-stack-audit.pdf) |
| **With the right tools** | Use the tool categories that do this job well, and score each tool before you commit ([Chapter 9](https://lowob.com/research/company-brain/09-tool-scorecard/)) | You know the job and want the tooling right | [CRM](https://lowob.com/synapse/stack/#dir-crm), [Prospect data](https://lowob.com/synapse/stack/#dir-sdata) in the **lowob** SYNAPSE directory, and the [2027 picks](https://lowob.com/research/lowob-top-picks-2027-sales/) |
| **Done with you** | Run with you as part of **lowob** SYNAPSE: audit, pilot, build or run | You'd rather move faster, or nobody has the time | [Book a free one-hour consultation](https://lowob.com/contact/?offer=synapse&source=brain-ch12-ways) |

Not sure which tools you need at all? The [2027 stack builder](https://lowob.com/synapse/builder/) asks ten questions and gives you a starting stack by layer.

## More from lowob RESEARCH

- [What is CRM data hygiene?](https://lowob.com/research/what-is-crm-data-hygiene/)
- [What is data enrichment?](https://lowob.com/research/what-is-data-enrichment/)

## If you already know this:

Fix the syncs before cleaning the data, or the clean won't last. Set match rules in every integration, apply supersede-never-overwrite to any field a person set, add decay windows to signals and roles, and keep the weekly conflict queue under 15 minutes. Archive rather than delete, and keep agents reading active records only.

## What lowob would do

1. **Back up the CRM** to plain files.
2. **Find the duplicate source:** usually a form or sync with no match rule. Fix it first.
3. **Run the deep clean** in the nine steps above.
4. **Write decay windows** for signals, roles, contact details and relationship strength.
5. **Start the weekly routine** and time it.
6. **Re-run the duplicate and source tests** quarterly.

## Worksheet: data rules

| Rule | Your setting | Where it's enforced | Owner |
| --- | --- | --- | --- |
| Person match rules |  |  |  |
| Organization match rules |  |  |  |
| Fields protected from overwrite |  |  |  |
| Signal decay window |  |  |  |
| Role decay window |  |  |  |
| Archive criteria |  |  |  |
| Weekly routine owner and time |  |  |  |

## Common questions

**How do I clean up duplicate records in a CRM?**
Back up first, normalize domains and names, merge organizations by domain, then people by email and by name plus company, review medium-confidence matches by hand, and turn on match rules in every sync so duplicates don't return. The [guide to deduplicating CRM records](https://lowob.com/research/how-to-deduplicate-crm-records/) goes step by step.

**What is data decay?** Data decay is information becoming out of date over time, as roles change, numbers change and signals go cold. Mark old, unconfirmed data as such rather than treating it as current.

**Should we delete old contacts?** Archive them instead, because archived contacts stay searchable for history but drop out of agent context, rankings and reports.

**How often should we clean CRM data?**
Do a deep clean once, then spend about 15 minutes a week on the conflict queue, possible duplicates and agent-proposed corrections.

**Can AI clean our data for us?** It can find likely duplicates, suggest corrections and fill missing fields, but a person should approve merges and corrections, especially on fields people set.

## Next move

This week, find the sync that's creating your duplicates, which is usually a form. Then read [Chapter 13: capturing reasoning](https://lowob.com/research/company-brain/13-capturing-reasoning/). For help cleaning it, [book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse&source=brain-ch12) , starting with a free one-hour consultation.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

Previous: [Chapter 11: Shared definitions](https://lowob.com/research/company-brain/11-shared-definitions/) · Next: [Chapter 13: Capturing reasoning](https://lowob.com/research/company-brain/13-capturing-reasoning/)

## Sources

- [PPC Land: B2B sales teams estimate 32% of their CRM data is flawed (Firmable, Sep 2026)](https://ppc.land/b2b-sales-teams-estimate-32-of-their-crm-data-is-flawed-firmable-finds/)
- [WalkMe: The real cost of low CRM adoption (citing Salesforce State of Sales)](https://www.walkme.com/blog/crm-adoption-forecast-accuracy/)
- [Diginomica: How poor CRM data continues to plague marketing's AI initiatives (Validity)](https://diginomica.com/how-poor-crm-data-continues-plague-marketings-ai-initiatives-board-may-not-see-it)

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Clean CRM data that stays clean. **lowob**. Published December 2, 2026, updated December 23, 2026. [https://lowob.com/research/company-brain/12-clean-data/](https://lowob.com/research/company-brain/12-clean-data/)

BibTeX

```
@online{lowob202612cleandata,
  author  = {{lowob SYNAPSE}},
  title   = {Clean data: one record per person, conflicts flagged, nothing silently overwritten},
  organization = {lowob},
  date    = {2026-12-02},
  urldate = {2026-12-02},
  url     = {https://lowob.com/research/company-brain/12-clean-data/}
}
```

Using a chart? Each chart has its own link (for example [https://lowob.com/research/company-brain/12-clean-data/#figure-1](https://lowob.com/research/company-brain/12-clean-data/#figure-1)). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected the duplicate target, because a sample of 20 can't show a rate under 2%.
- December 23, 2026: Corrected the number of questions the stack builder asks, which is ten.
- December 23, 2026: Added who was surveyed for the 32% CRM data figure, and made plain that the 25-person agency example is illustrative.
- Dec 2, 2026: First published.
