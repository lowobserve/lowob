# Identity Resolution Before You Add Sales Agents

Source: https://lowob.com/research/identity-resolution-before-you-add-sales-agents/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-16
Updated: 2026-12-23
Function: Synapse

> Summary: AI sales agents amplify CRM mess. Resolve people, companies and relationships separately, protect opt-outs and keep uncertain matches out of outreach.

**In short:** Before you automate sales tasks, resolve the person, the organization and the buying relationship separately. Keep the match evidence, the uncertainty, the scope of each preference and a way to undo mistakes.

Say Sam Rivera changes jobs, and three systems remember three different versions of the relationship. If the assistant picks one automatically, the mistake can travel all the way to a customer, so sort out who's who before you give it permission to act.

**If you already know this:** a sample of candidate links tells you how good your suggestions are, but it says nothing about the matches you missed. Measure false merges and missed merges with separate samples.

A sales assistant finds Sam Rivera in a conference list, an old CRM opportunity (CRM is the sales team's customer records system) and a subsidiary account. The duplicates are only a nuisance until a draft mentions a deal from Sam's former employer. Once the same workflow can trigger other work, a wrong merge can move permissions, send messages someone didn't expect or misstate the pipeline. So before your team needs faster follow-up, it needs identity links it can defend.

## Keep both records and the link between them

A person can change employers, and a parent company can have several subsidiaries with their own buyers and contract terms. Matching domains and names can suggest a match without deciding it. Define what counts as strong evidence for you, such as a stable ID from an authorized source or a verified exact identifier, and when you need a second field or a human check. Keep the source records and their effective dates as well as the proposed link. Someone should be able to explain which evidence connected them, and disconnect them when that evidence changes.

| Illustrative review of candidate links | Count | Recommended state |
| --- | --- | --- |
| Confirmed under the match policy | 82 | Eligible for permitted downstream use |
| Rejected after review | 11 | Remain separate |
| Unresolved | 7 | Queue for review, no automated action relying on link |

![Of 100 illustrative candidate links, 82 were confirmed, 11 rejected and seven still unresolved.](https://lowob.com/assets/research/dec26/identity-resolution-before-you-add-sales-agents-1.svg)

*Chart:* ***lowob*** *RESEARCH. Source: illustrative worked example (not client data).*

The audit finds 82 confirmed matches among one hundred candidates. That doesn't mean an 82% match rate across the whole CRM, because the sample covers suggested links only and leaves out the rest of the records and the matches you missed. Test false merges and missed merges separately with confirmed examples, and track the harm each causes. A false merge across subsidiaries can show someone the wrong account's history, while a missed merge creates duplicate work or skews reporting.

It helps to read the 100 links as a range. The reviewer settled 93 of them and 82 of those were right, which is about 88%. The seven still open could move the final figure anywhere from 82%, if they all turn out wrong, to 89%, if they're all right. If an agent is going to act on every suggested link, plan around the low end. If only confirmed links can trigger an action, the open seven just wait in the queue, which is the safer way to start.

## Treat suppression and consent as their own records

Store communication preferences with their scope, source and date. Never infer permission from a strong identity match. Apply the right suppression and channel rules to each contact and organization, and hold any uncertain commercial action for review when preferences or relationships conflict. Changing which account someone belongs to should never quietly erase their personal suppression. If a new source changes the identity evidence, reassess how you use it rather than carrying every earlier guess forward.

Test an approved sample with duplicate leads, a shared role mailbox, a shared company domain and a former employee, and check both the drafted account summary and whether the action was authorized. Fewer duplicates in the CRM is only part of it. Give the data steward access to review history, reverse confirmed errors and tell owners about important downstream changes. Keep only the evidence the audit needs. For generative AI risks in general, see the [US National Institute of Standards and Technology's Generative AI Profile](https://doi.org/10.6028/NIST.AI.600-1), and for choosing which record wins, see [**lowob** research on golden records](https://lowob.com/research/what-is-a-golden-record/).

## Release on measured quality

Where you have a reference set, track how precise your reviewed matches are, and estimate missed matches with a separate sample. Report what's still unresolved and the impact of false merges, and give sales a way to challenge a link with evidence. Start with internal suggestions, and run checks before enabling anything that can change CRM records or reach people outside the company. Set the approval boundary separately from the matching rule.

## What lowob would do

**lowob** would resolve people, companies and relationships before any sales agent acts on them, because a wrong merge can send the wrong message to a real person.

1. **Keep the source records and the link between them** instead of overwriting.
2. **Store consent and suppression as their own records.** Never infer permission from a match.
3. **Test false merges and missed merges** on confirmed examples.
4. **Give one data steward the power to reverse errors** and hold disputed records back.

## Common questions

### Should every contact at a domain become one account?

No. Treat domain as one signal, verify the operating entities or buying relationships, and preserve exceptions such as subsidiaries or shared addresses.

### How do we measure match quality?

Sample proposed links to measure false merges, and sample confirmed pairs to measure missed merges. Each needs its own sample, because one number can't tell you both.

### What should happen when a merge is wrong?

Undo the link, restore both source records and check whether any message or action used the bad match. That's why the source records should never be overwritten.

## Sources and notes

- [US National Institute of Standards and Technology's Generative AI Profile](https://doi.org/10.6028/NIST.AI.600-1)
- Worked examples, tables and charts marked illustrative are composites built for this article. They are not client data.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Identity Resolution Before You Add Sales Agents. **lowob**. Published November 16, 2026, updated December 23, 2026. [https://lowob.com/research/identity-resolution-before-you-add-sales-agents/](https://lowob.com/research/identity-resolution-before-you-add-sales-agents/)

BibTeX

```
@online{lowob2026identityresolutionbefore,
  author  = {{lowob RESEARCH}},
  title   = {Identity Resolution Before You Add Sales Agents},
  organization = {lowob},
  date    = {2026-11-16},
  url     = {https://lowob.com/research/identity-resolution-before-you-add-sales-agents/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

Nov 16, 2026: First published.

## Next move

If a relationship is disputed, keep it out of automated sales activity until the steward can substantiate it.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=dec26-038) · [Or start with a commercial audit: **lowob** READ →](https://lowob.com/the-read/)
