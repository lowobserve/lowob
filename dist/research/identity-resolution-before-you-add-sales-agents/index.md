# Identity Resolution Before You Add Sales Agents

*By [Chris Wells](https://lowob.com/about/#chris) · Published 16 November 2026 · 4-minute read · AI*


Sam Rivera changes jobs. Three systems remember three different versions of the relationship. If the assistant picks one automatically, the mistake can travel all the way to a customer. Sort out who's who before you give it permission to act.

**IN SHORT:** Resolve the person, the organization and the buying relationship separately before you automate sales tasks. Keep the match evidence, the uncertainty, the scope of each preference and a way to undo mistakes.

**If you already know this:** a sample of candidate links tells you how good your suggestions are. It says nothing about the matches you missed. Measure false merges and missed merges with separate samples.

A sales assistant finds Sam Rivera in a conference list, an old CRM opportunity (CRM is the sales team's customer records system) and a subsidiary account. The duplicates are a nuisance until a draft mentions a deal from Sam's former employer. Once the same workflow can trigger other work, a wrong merge can move permissions, send messages someone didn't expect or misstate the pipeline. Before the team needs faster follow-up, it needs identity links it can defend.

## Keep both records and the link between them

A person can change employers. A parent company can have several subsidiaries with their own buyers and contract terms. Matching domains and names can suggest a match without deciding it. Define what counts as strong evidence for you, such as a stable ID from an authorized source or a verified exact identifier, and when you need a second field or a human check. Keep the source records and their effective dates as well as the proposed link. Someone should be able to explain which evidence connected them, and disconnect them when that evidence changes.

| Illustrative review of candidate links | Count | Recommended state |
|---|---:|---|
| Confirmed under the match policy | 82 | Eligible for permitted downstream use |
| Rejected after review | 11 | Remain separate |
| Unresolved | 7 | Queue for review, no automated action relying on link |

![Of 100 illustrative candidate links, 82 were confirmed, 11 rejected and seven still unresolved.](/assets/research/dec26/identity-resolution-before-you-add-sales-agents-1.svg)

*Chart: **lowob** RESEARCH. Source: illustrative worked example (not client data).* [Link to this chart](#figure-1)

The audit finds 82 confirmed matches among one hundred candidates. That doesn't mean an 82% match rate across the whole CRM, because the sample covers suggested links only. It leaves out the rest of the records and the matches you missed. Test false merges and missed merges separately with confirmed examples, and track the harm each causes. A false merge across subsidiaries can show someone the wrong account's history. A missed merge creates duplicate work or skews reporting.

## Treat suppression and consent as their own records

Store communication preferences with their scope, source and date. Never infer permission from a strong identity match. Apply the right suppression and channel rules to each contact and organization, and hold any uncertain commercial action for review when preferences or relationships conflict. Changing which account someone belongs to should never quietly erase their personal suppression. If a new source changes the identity evidence, reassess how you use it rather than carrying every earlier guess forward.

Test an approved sample with duplicate leads, a shared role mailbox, a shared company domain and a former employee. Check the drafted account summary and whether the action was authorized. Fewer duplicates in the CRM is only part of it. Give the data steward access to review history, reverse confirmed errors and tell owners about important downstream changes. Keep only the evidence the audit needs. [US National Institute of Standards and Technology's Generative AI Profile](https://doi.org/10.6028/NIST.AI.600-1) · [**lowob** research on golden records](https://lowob.com/research/what-is-a-golden-record/)

## Release on measured quality

Track how precise reviewed matches are where you have a reference set, and estimate missed matches with a separate sample. Report what's still unresolved and the impact of false merges. Give sales a way to challenge a link with evidence. Start with internal suggestions and run checks before enabling anything that can change CRM records or reach people outside the company. Set the approval boundary separately from the matching rule.

## What we'd do

We'd resolve people, companies and relationships before any sales agent acts on them, because a wrong merge sends the wrong message to a real person.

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

## Related research

- [What Is a Golden Record?](https://lowob.com/research/what-is-a-golden-record/)
- [The Integration Audit That Finds the Broken Handoff](https://lowob.com/research/the-integration-audit-that-finds-the-broken-handoff/)
- [A Shared Commercial Dictionary Is More Valuable Than Another Dashboard](https://lowob.com/research/a-shared-commercial-dictionary-is-more-valuable-than-another-dashboard/)
- [What an AI Sales Agent Must Never Be Allowed to Do](https://lowob.com/research/what-an-ai-sales-agent-must-never-be-allowed-to-do/)

## Next move

Keep a disputed relationship out of automated sales activity until the steward can substantiate it.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=dec26-038)

Starts with a stack audit.

[Or start with a commercial audit: **lowob** READ →](https://lowob.com/the-read/)

## Sources and notes

- [US National Institute of Standards and Technology's Generative AI Profile](https://doi.org/10.6028/NIST.AI.600-1)
- Worked examples, tables and charts marked illustrative are composites built for this article. They are not client data.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

Cite as: Wells, C. (2026). Identity Resolution Before You Add Sales Agents. **lowob** RESEARCH. Published 16 November 2026. https://lowob.com/research/identity-resolution-before-you-add-sales-agents/

```bibtex
@online{lowob2026identityresolutionbeforeyouaddsalesagent,
  author  = {Wells, Chris},
  title   = {Identity Resolution Before You Add Sales Agents},
  organization = {lowob},
  date    = {2026-11-16},
  urldate = {2026-11-16},
  url     = {https://lowob.com/research/identity-resolution-before-you-add-sales-agents/}
}
```

Each chart has its own link (for example https://lowob.com/research/identity-resolution-before-you-add-sales-agents/#figure-1). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- 16 November 2026: First published.
