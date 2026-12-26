# How to Deduplicate CRM Records: A Step-by-Step Entity Resolution Playbook

Source: https://lowob.com/research/how-to-deduplicate-crm-records/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-30
Updated: 2026-12-23
Function: Revenue

> Summary: Deduplicate a CRM in five steps: count duplicates, match on domain and email, pick which values survive, merge in backed-up batches and block new ones.

*Updated December 23, 2026 · Next review: June 2027*

**IN SHORT:** Deduplicating a CRM means finding records that describe the same company or person, deciding which values to keep, merging them safely, and stopping new duplicates at the door. The technical name is entity resolution. Do it in that order (match, choose, merge, prevent), because if you skip the last step the duplicates come back and you'll be doing this again.

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| Gartner predicted that through 2026 organizations will abandon 60% of AI projects unsupported by AI-ready data | 2025 | [Gartner](https://www.gartner.com/en/newsroom/press-releases/2025-02-26-lack-of-ai-ready-data-puts-ai-projects-at-risk) |
| 57% of enterprises traced at least one confident, wrong agent answer in six months to missing or inconsistent business context; 25% run a governed semantic layer (self-selected survey) | Jun 2026 | [VentureBeat](https://venturebeat.com/orchestration/wall-street-is-debating-the-ai-buildout-enterprises-just-answered-86-say-their-gpus-run-at-half-capacity-or-less) |
| Rule of thumb: match company duplicates on normalized website domain first | Nov 2026 | **lowob** RESEARCH |

*Chart: **lowob** RESEARCH. Source: VentureBeat enterprise agent survey 2026.*

![Bad data is the agent problem: 57% of enterprises running AI agents traced a confident, wrong answer to missing context; 25% run a governed semantic layer.](https://lowob.com/assets/research/charts/how-to-deduplicate-crm-records-1.svg)

Chart: **lowob** RESEARCH.

## Why duplicates matter more now

Duplicates used to be an annoyance, like two reps calling the same company or a pipeline report that was slightly off. With AI agents reading the CRM, they turn into wrong answers delivered confidently, so if Acme exists three times, an agent asked "what's our relationship with Acme?" sees half the history. That's one reason [the context layer](https://lowob.com/research/enterprise-context-layer-2027/) has become a budget line.

## 1. Measure the problem

Before you change anything, export your accounts and contacts and count the likely duplicates:

- Accounts sharing the same normalized website domain.
- Contacts sharing the same email address.
- Accounts with near-identical names (after removing "Inc", "Ltd", punctuation and case).

Write those counts down, since you'll use them to show progress.

## 2. Write match rules

Start with exact rules on strong identifiers, and then add fuzzy rules carefully.

| Rule | Confidence | Action |
| --- | --- | --- |
| Same normalized domain (acme.com = www.acme.com = acme.com/about) | High | Auto-merge candidate |
| Same email address (case-insensitive) | High | Auto-merge candidate |
| Same company registration or tax ID | High | Auto-merge candidate |
| Name matches after normalization, same country | Medium | Human review |
| Name similar (fuzzy score above threshold), same city | Low | Human review |
| Same phone number only | Low | Human review (switchboards are shared) |

If you already know this, watch for records that look like duplicates but aren't. Subsidiaries share domains with parents, franchises share names, agencies share email domains across clients, and a shared inbox like info@ can stand for several people. Decide how you'll handle parent and child accounts before you merge anything, or you'll collapse distinct customers into one.

## 3. Decide which values survive

When two records merge, which value wins for each field? That's called survivorship, and you want the rules in writing.

| Field | Rule |
| --- | --- |
| Account owner | Owner of the record with the most recent activity, or with open opportunities |
| Company name | Value from the most trusted source (billing system > enrichment > manual entry) |
| Address | Most recently verified |
| Industry, size | Enrichment source, if you use one |
| Notes, activities, opportunities | Keep all, re-parented to the surviving record |

The record that survives is your [golden record](https://lowob.com/research/what-is-a-golden-record/).

Here's how that works on a made-up company. Acme is in the CRM three times, with one record from a trade show, one from a web form and one from billing. All three share the domain acme.com once you strip the "www", so they're a high-confidence match. The company name comes from the billing record, because billing is the most trusted source, and the account owner comes from the web form record, because it has the most recent activity. The address comes from whichever record was verified last, and the notes from all three move to the one that survives. Then check for the exception. If the trade show record turns out to be a subsidiary that buys separately, it becomes a child account, and only the other two get merged.

## 4. Merge safely

1. **Back up first.** Export everything you're about to touch.
2. **Merge in batches**, starting with high-confidence matches.
3. **Check integrations.** Billing, marketing automation and support tools may store CRM IDs. Merges can break their links.
4. **Keep a merge log:** which IDs became which. You'll need it to fix anything that breaks downstream.
5. **Send medium and low confidence matches to a review queue** owned by someone in ops, so it doesn't wait on reps who are busy selling.

## 5. Stop new duplicates at the door

- **Duplicate checks on create:** block or warn when someone adds an account with an existing domain.
- **Normalize at entry:** strip "www", lowercase domains and emails, standardize country names.
- **Route form fills to existing records:** inbound leads should match to existing accounts before a new one is created.
- **Assign an owner for data quality**, with a monthly duplicate count on the ops dashboard.

## Tools

Most CRMs include basic duplicate rules, such as Salesforce duplicate and matching rules or HubSpot's duplicate management (which [needs a Professional or Enterprise plan](https://lowob.com/research/how-to-build-a-golden-record-in-hubspot-or-salesforce/)), and dedicated tools add fuzzy matching, bulk merges and scheduling. If you need enterprise-scale entity resolution across many systems, warehouse-based tools or master data management platforms do the job. Start with what your CRM already has, and check that it's switched on and tuned.

## What lowob would do

1. **Count duplicates by domain and email today.**
2. **Configure your CRM's built-in duplicate rules** for those two identifiers.
3. **Merge high-confidence matches** in one supervised session, with a backup and a log.
4. **Set up a weekly review queue** for the rest.
5. **Report the duplicate count monthly** until it's near zero.

## Common questions

**How do you deduplicate CRM records?** Measure your duplicates, write match rules on strong identifiers like domain and email, decide which values survive, merge in backed-up batches, and add rules to stop new ones.

**What is entity resolution?**
The process of working out which records across one or more systems refer to the same real-world company or person, and linking or merging them. See [what is entity resolution](https://lowob.com/research/what-is-a-golden-record/).

**What is a golden record in CRM?**
The single, trusted version of a customer record that survives after duplicates are merged, built from survivorship rules about which source wins for each field.

**How often should you clean CRM data?** Run one big cleanup, then check for duplicates weekly or monthly. Prevention rules matter more than periodic cleanups.

**Can AI deduplicate a CRM?** AI can help with fuzzy matches and suggest merges, but people should set the survivorship rules and make the hierarchy decisions. Log and back up every merge first, because you may not be able to undo it. HubSpot, for one, [says merged records can't be reverted](https://lowob.com/research/how-to-build-a-golden-record-in-hubspot-or-salesforce/).

## Next move

Export your accounts, sort them by website domain and count how many domains show up more than once. That number is your before picture.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [Gartner: Lack of AI-ready data puts AI projects at risk](https://www.gartner.com/en/newsroom/press-releases/2025-02-26-lack-of-ai-ready-data-puts-ai-projects-at-risk)
- [VentureBeat: enterprise agent survey 2026](https://venturebeat.com/orchestration/wall-street-is-debating-the-ai-buildout-enterprises-just-answered-86-say-their-gpus-run-at-half-capacity-or-less)

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). How to Deduplicate CRM Records: A Step-by-Step Entity Resolution Playbook. **lowob**. Published November 30, 2026, updated December 23, 2026. [https://lowob.com/research/how-to-deduplicate-crm-records/](https://lowob.com/research/how-to-deduplicate-crm-records/)

BibTeX

```
@online{lowob2026howtodeduplicatecrmrecor,
  author  = {{lowob RESEARCH}},
  title   = {How to Deduplicate CRM Records: A Step-by-Step Entity Resolution Playbook},
  organization = {lowob},
  date    = {2026-11-30},
  urldate = {2026-12-08},
  url     = {https://lowob.com/research/how-to-deduplicate-crm-records/}
}
```

Using a chart? Each chart has its own link (for example [https://lowob.com/research/how-to-deduplicate-crm-records/#figure-1](https://lowob.com/research/how-to-deduplicate-crm-records/#figure-1)). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added which HubSpot plans include the duplicate management tool.
- December 23, 2026: Corrected the advice on undoing merges: some CRMs, HubSpot included, cannot reverse one, so back up first.
- Nov 30, 2026: First published.
- **Next review, Jun 2027.**
