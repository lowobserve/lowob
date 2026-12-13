---
title: 'How to Deduplicate CRM Records: A Step-by-Step Entity Resolution Playbook'
seoTitle: How to Deduplicate CRM Records (Entity Resolution Steps)
slug: how-to-deduplicate-crm-records
description: 'Duplicate accounts and contacts break reporting, routing and AI agents.
  A practical dedupe process: match rules, survivorship, merge safely, and stop new
  duplicates.'
pillar: Revenue
type: how-to
primary_query: crm data hygiene
gsc_evidence: '''entity resolution'' 25 impressions at 62; ''golden record crm'' 23
  at 66; ''crm data hygiene'' 14 at 51; ''crm hygiene'' (45); ''data hygiene'' (47);
  ''what is entity resolution in business data?'' at 2. Explainers exist; no how-to.'
author: Chris Wells
status: published
dataAsOf: '2026-11-29'
related:
- /research/what-is-entity-resolution/
- /research/what-is-a-golden-record/
- /research/what-is-crm-data-hygiene/
- /research/enterprise-context-layer-2027/
datePublished: '2026-11-30'
dateModified: '2026-11-30'
---

# How to Deduplicate CRM Records: A Step-by-Step Entity Resolution Playbook

*Updated 29 November 2026 · Next review: June 2027 · By Chris Wells*

**IN SHORT:** Deduplicating a CRM means finding records that describe the same company or person, deciding which values to keep, merging them safely, and stopping new duplicates at the door. The technical name is entity resolution. Do it in that order: match, choose, merge, prevent. Skipping the last step means you'll be doing this again in six months.

## Key facts

| Fact | As of | Source |
|---|---|---|
| Gartner predicts organizations will abandon 60% of AI projects unsupported by AI-ready data | 2025 | [Gartner](https://www.gartner.com/en/newsroom/press-releases/2025-02-26-lack-of-ai-ready-data-puts-ai-projects-at-risk) |
| 57% of enterprises traced at least one confident, wrong agent answer in six months to missing or inconsistent business context; 25% run a governed semantic layer | 2026 | [VentureBeat](https://venturebeat.com/orchestration/wall-street-is-debating-the-ai-buildout-enterprises-just-answered-86-say-their-gpus-run-at-half-capacity-or-less) |
| Matching on normalized website domain catches most company duplicates in B2B CRMs | Nov 2026 | **lowob** RESEARCH |

![Bad data is the agent problem: 57% of enterprises running AI agents traced a confident, wrong answer to missing context; 25% run a governed semantic layer.](/assets/research/charts/how-to-deduplicate-crm-records-1.svg)
*Chart: **lowob** RESEARCH. Source: VentureBeat enterprise agent survey 2026.*

## Why duplicates matter more now

Duplicates used to be an annoyance: two reps calling the same company, a slightly wrong pipeline report. With AI agents reading the CRM, they become wrong answers delivered confidently. An agent asked "what's our relationship with Acme?" sees half the history if Acme exists three times. That's one reason [the context layer](/research/enterprise-context-layer-2027/) has become a budget line.

## 1. Measure the problem

Before you change anything, export accounts and contacts and count the likely duplicates:

- Accounts sharing the same normalized website domain.
- Contacts sharing the same email address.
- Accounts with near-identical names (after removing "Inc", "Ltd", punctuation and case).

Write down the counts. You'll use them to show progress.

## 2. Write match rules

Start with exact rules on strong identifiers, then add fuzzy rules carefully.

| Rule | Confidence | Action |
|---|---|---|
| Same normalized domain (acme.com = www.acme.com = acme.com/about) | High | Auto-merge candidate |
| Same email address (case-insensitive) | High | Auto-merge candidate |
| Same company registration or tax ID | High | Auto-merge candidate |
| Name matches after normalization, same country | Medium | Human review |
| Name similar (fuzzy score above threshold), same city | Low | Human review |
| Same phone number only | Low | Human review (switchboards are shared) |

If you already know this: watch for legitimate "duplicates" that aren't. Subsidiaries share domains with parents, franchises share names, and agencies share email domains across clients. Decide your hierarchy model (parent and child accounts) before merging, or you'll collapse distinct customers into one.

## 3. Decide which values survive

When two records merge, which value wins for each field? This is called survivorship, and the rules belong in writing.

| Field | Rule |
|---|---|
| Account owner | Owner of the record with the most recent activity, or with open opportunities |
| Company name | Value from the most trusted source (billing system > enrichment > manual entry) |
| Address | Most recently verified |
| Industry, size | Enrichment source, if you use one |
| Notes, activities, opportunities | Keep all, re-parented to the surviving record |

The record that survives is your [golden record](/research/what-is-a-golden-record/).

## 4. Merge safely

1. **Back up first.** Export everything you're about to touch.
2. **Merge in batches**, starting with high-confidence matches.
3. **Check integrations.** Billing, marketing automation and support tools may store CRM IDs. Merges can break their links.
4. **Keep a merge log:** which IDs became which. You'll need it to fix anything that breaks downstream.
5. **Send medium and low confidence matches to a review queue** owned by someone in ops. Reps won't clear it.

## 5. Stop new duplicates at the door

- **Duplicate checks on create:** block or warn when someone adds an account with an existing domain.
- **Normalize at entry:** strip "www", lowercase domains and emails, standardize country names.
- **Route form fills to existing records:** inbound leads should match to existing accounts before a new one is created.
- **Assign an owner for data quality**, with a monthly duplicate count on the ops dashboard.

## Tools

Most CRMs include basic duplicate rules (Salesforce duplicate and matching rules, HubSpot's duplicate management). Dedicated tools add fuzzy matching, bulk merges and scheduling. For enterprise-scale entity resolution across many systems, warehouse-based tools or master data management platforms do the job. Start with what your CRM already has. Most teams never switch it on properly.

## What we'd do

1. **Count duplicates by domain and email today.**
2. **Configure your CRM's built-in duplicate rules** for those two identifiers.
3. **Merge high-confidence matches** in one supervised session, with a backup and a log.
4. **Set up a weekly review queue** for the rest.
5. **Report the duplicate count monthly** until it's near zero.

## Common questions

**How do you deduplicate CRM records?**
Measure duplicates, write match rules on strong identifiers like domain and email, decide which values survive, merge in backed-up batches, and add rules to stop new duplicates.

**What is entity resolution?**
The process of working out which records across one or more systems refer to the same real-world company or person, and linking or merging them. See [what is entity resolution](/research/what-is-entity-resolution/).

**What is a golden record in CRM?**
The single, trusted version of a customer record that survives after duplicates are merged, built from survivorship rules about which source wins for each field.

**How often should you clean CRM data?**
Run a big cleanup once, then check duplicates weekly or monthly. Prevention rules matter more than periodic cleanups.

**Can AI deduplicate a CRM?**
AI can help with fuzzy matches and suggest merges, but survivorship rules and hierarchy decisions should be set by people, and merges should be logged and reversible.

## Next move

Export your accounts and sort by website domain. Count how many domains appear more than once. That number is your before picture.

## Changelog

- **29 Nov 2026:** First published.
- **Next review, Jun 2027.**

## Sources

- [Gartner: Lack of AI-ready data puts AI projects at risk](https://www.gartner.com/en/newsroom/press-releases/2025-02-26-lack-of-ai-ready-data-puts-ai-projects-at-risk)
- [VentureBeat: enterprise agent survey 2026](https://venturebeat.com/orchestration/wall-street-is-debating-the-ai-buildout-enterprises-just-answered-86-say-their-gpus-run-at-half-capacity-or-less)
