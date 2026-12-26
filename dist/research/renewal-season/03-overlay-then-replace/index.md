# Overlay First, Replace Later

Source: https://lowob.com/research/renewal-season/03-overlay-then-replace/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-09
Updated: 2026-12-23
Function: Strategy

> Summary: Most AI-native challengers land on top of the incumbent before they replace it. How the overlay pattern works in support, IT and finance, and how to use it.

**In short:** Most AI-native challengers get into a company as a layer on top of the incumbent, such as an AI support agent on the existing help desk, an automation layer that syncs back into the IT service desk, or a sales agent that reads and writes the CRM. Once the layer does most of the work, the system underneath becomes replaceable. If you're buying, an overlay is the lowest-risk way to test a challenger, as long as the records stay somewhere your company controls.

*[Renewal Season](https://lowob.com/research/renewal-season/) · Chapter 3 of 25 · Part I: The crack*

Priya expected the challenger to ask her to migrate, but it didn't. "Keep your help desk," the founder said. "We'll sit on top of it, answer what we can, and hand the rest to your team inside the tool they already use." She signed a 60-day pilot that afternoon, because nothing had to move.

*Halden & Co. is a composite company built for this series. Its people, numbers and decisions are illustrative. Every figure about a real company is cited.*

**If you already know this:** the decision that matters is in "When the overlay becomes the system." Agree in advance where the records live, and the pilot stays reversible.

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| A customer can run one vendor's AI support agents on top of another vendor's help desk, which handles escalations, human agents and support docs | Feb 2026 | [Sacra](https://sacra.com/research/ai-support-agents-vs-help-desk-saas/) |
| Fin sells a standalone version for teams on Zendesk or Salesforce: $49 for 50 outcomes plus $0.99 per extra outcome, with no seat costs | 2026 | [Fin](https://fin.ai/pricing), [Sacra](https://sacra.com/research/intercom) |
| Serval can sync data back into ServiceNow, so a customer can keep its legacy service desk with Serval as the automation layer on top | 2026 | [Computerworld](https://www.computerworld.com/?p=4216413) |
| Serval's CEO says customers are replacing incumbent systems of record with Serval | 2026 | [Sacra](https://sacra.com/c/serval) |

![Diagram: the overlay pattern in four stages: sit on top, do the work, become the record, replace the base.](https://lowob.com/assets/research/saas/rs-03-1.svg)

*Chart:* ***lowob*** *RESEARCH. Source: **lowob** analysis of vendor positioning in support, IT and finance, December 2026.*

## How does the overlay pattern work?

The pattern has four stages, and most of the challengers in this series are somewhere on it.

1. **Sit on top.** The new product connects to the incumbent through its API and does one job better, whether that's answering tickets, resolving IT requests or researching accounts. Nothing is migrated.
2. **Do the work.** Over weeks, the layer handles a growing share of the volume. People spend more time in the new product and less in the old one.
3. **Become the record.** The layer starts holding information the old system doesn't have, like what the agent did, why, and what the customer said, and that becomes the useful record.
4. **Replace the base.** At renewal, the company asks why it's paying for the system underneath. Sometimes the challenger now offers its own.

Each stage is a reasonable decision on its own, which is why the pattern works so well for challengers, and why you should see it coming if you're the one buying.

## Where it's happening

**Support.** This is where the pattern is most mature. Sacra describes a "coopetitive" market in which a company might run one vendor's AI agents on another vendor's help desk ([Sacra](https://sacra.com/research/ai-support-agents-vs-help-desk-saas/)). Decagon says it integrates with platforms like Zendesk and Salesforce rather than replacing them, and takes actions such as Shopify refunds through their APIs ([Decagon](https://decagon.ai/blog/zendesk-alternatives)). Fin, formerly Intercom and owned by Salesforce since September 10, 2026, sells a standalone version priced per outcome (such as a resolution or a procedure handoff) for teams that stay on Zendesk or Salesforce ([Sacra](https://sacra.com/research/intercom)).

Stage four has already happened in places. Ada, itself an AI chatbot company, moved its own support off Zendesk onto Pylon, a newer help desk built around Slack ([Sacra](https://sacra.com/research/ai-support-agents-vs-help-desk-saas/)).

**IT service management.** Serval can sync its data back into ServiceNow, so a company keeps its legacy desk with Serval orchestrating on top ([Computerworld](https://www.computerworld.com/?p=4216413)). Serval's CEO says customers are also replacing their incumbent systems of record with it, and Sacra says it increasingly competes for core service-management budgets and doesn't only work as an overlay ([Sacra](https://sacra.com/c/serval)).

**Sales.** Some AI sales tools integrate with Salesforce instead of replacing it. Salesforce Ben notes that Rox does exactly that, a detail that matters when weighing how real a "Salesforce killer" is ([Salesforce Ben](https://www.salesforceben.com/why-are-more-startups-taking-aim-at-salesforce/)).

**Finance.** The same split shows up in accounting. Sacra describes three layers of competition: legacy ERPs, AI-native ledgers, and overlay vendors that promise close automation without moving the ledger. It expects companies with messy multi-entity accounting to move to new ledgers, while companies with tolerable setups buy overlays first ([Sacra](https://sacra.com/chat/h/7d4162f1-1946-4844-a083-55d92806485e/)).

![Table: support and IT service desk overlays have reached stage 4, replacing the base system; sales and finance overlays are at stage 2.](https://lowob.com/assets/research/saas/rs-03-2.svg)

*Chart:* ***lowob*** *RESEARCH. Source: Sacra (2026); Computerworld; Salesforce Ben.*

## Why buyers like it

An overlay makes it cheaper to be wrong, because nothing migrates and so nothing has to be migrated back. Your team learns what the challenger is like to work with before you bet a system of record on it. The incumbent stays in place as the fallback, and its renewal price is suddenly negotiable, because you can show the work being done elsewhere.

## Where it goes wrong

There are four risks with overlays, and they only show up later.

- **Paying twice.** The incumbent's seats stay while the overlay's usage charges grow. Halden's support team was licensed for nine help-desk seats while the agent did half the work. Even after it cut three of them, the seats and the agent together came to about $1,710 a month, against $1,080 for nine seats and no agent. The sums are in [chapter 8](https://lowob.com/research/renewal-season/08-ai-support-agents/).
- **Split records.** The overlay knows what happened in a conversation and the incumbent knows the customer's history, so neither has the whole story.
- **Drift into stage four without a decision.** The team stops using the old system, nobody updates it, and by renewal the company has replaced a platform without ever choosing to.
- **The overlay changes hands.** A layer is useful partly because it isn't tied to the system underneath, and that can change mid-contract. Fin still sells to teams on Zendesk, but Salesforce owns it now, so a Zendesk customer running Fin is buying its agent from a company that sells a competing service desk. You don't have to drop it for that, but before you sign with any overlay, ask what happens to the integration, the price and your data if the vendor is bought.

## When the overlay becomes the system

Before the pilot starts, set a written rule about where the records live.

| Question | Write down |
| --- | --- |
| Which system is the source of truth for customers, tickets or requests? | One name, for the whole pilot |
| Does the overlay write its actions back? | Yes, every action, with the reason |
| Who owns the export of the overlay's own data? | A named person, weekly |
| What would make us replace the base? | A measurable threshold, such as 60% of volume handled by the overlay for 90 days |

With those four answers, stage four is a decision Mara, Halden's CFO, makes on purpose, and without them it just happens to her.

![Line chart: the AI agent's share of Halden's support conversations rose from 8% in week 1 to 51% by week 9 of the pilot. Illustrative.](https://lowob.com/assets/research/saas/rs-03-3.svg)

*Chart:* ***lowob*** *RESEARCH. Source: Halden & Co., a composite company. Figures are illustrative.*

## Who should care

- **Support, IT and finance leads** being offered an AI layer for their existing tools.
- **CFOs** who want to test a challenger without a migration project.
- **Incumbent vendors**, because an overlay on your platform is usually the first step toward your replacement.

## What Halden decided

Priya's pilot ran for 60 days on the existing help desk, with every action written back to the ticket. The agent was handling about half the volume by the end. That's short of a 60% threshold like the one above, so the desk stayed, but it was enough to turn the support renewal into a real negotiation, which is chapter 8.

## What lowob would do

1. For every AI tool you pilot, name the system of record before it connects.
2. Require the overlay to write every action and its reason back into that system.
3. Count the incumbent's seats that only exist to watch the overlay work, and cut them at renewal.
4. Set the threshold that would justify replacing the base, in writing, before the pilot starts.
5. Export the overlay's own data weekly, whatever the contract says.

> **Facing a renewal like this one?** Talk to Chris directly. **lowob** helps AI, Web3, fintech, gaming and media companies decide what to keep, rent or build, and how to run the renewal conversation. [Book a free consultation](https://lowob.com/contact/?offer=read&source=renewal-ch03) or email [chris@lowob.com](mailto:chris@lowob.com).

Want the same sort for your own stack? The [SaaS renewal checker](https://lowob.com/synapse/renewal-checker/) takes about ten minutes. [More free tools](https://lowob.com/tools/).

## Common questions

### Should we add an AI agent on top of our existing software or replace it?

Start with the overlay, since it's reversible and shows you how the challenger works. Replace the base only when the overlay does most of the work and your records are safe in a system you control.

### What is a system of record?

The system a company treats as the official source for a type of information, such as customers, tickets or the general ledger. Other tools read from it and write back to it.

### Do AI support agents replace help desks?

Many of them run on top of an existing help desk. The line is moving, though, since some help desk vendors now sell their own agents and some agent vendors are adding help desk features.

## Sources and notes

- [Sacra: AI support agents vs help desk SaaS](https://sacra.com/research/ai-support-agents-vs-help-desk-saas/)
- [Sacra: Intercom](https://sacra.com/research/intercom)
- [Decagon: Zendesk alternatives](https://decagon.ai/blog/zendesk-alternatives)
- [Computerworld: Serval](https://www.computerworld.com/?p=4216413)
- [Sacra: Serval](https://sacra.com/c/serval)
- [Salesforce Ben: Why are more startups taking aim at Salesforce?](https://www.salesforceben.com/why-are-more-startups-taking-aim-at-salesforce/)
- [Sacra: Rillet competes across three layers](https://sacra.com/chat/h/7d4162f1-1946-4844-a083-55d92806485e/)
- Halden & Co. and its people are a composite built for this series. Its numbers are illustrative.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Overlay First, Replace Later. **lowob**. Published December 9, 2026, updated December 23, 2026. [https://lowob.com/research/renewal-season/03-overlay-then-replace/](https://lowob.com/research/renewal-season/03-overlay-then-replace/)

BibTeX

```
@online{lowob2026renewalseason03overlayth,
  author  = {{lowob RESEARCH}},
  title   = {Overlay First, Replace Later},
  organization = {lowob},
  date    = {2026-12-09},
  url     = {https://lowob.com/research/renewal-season/03-overlay-then-replace/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added what to ask if an overlay vendor is bought, now that Salesforce owns Fin, and what Halden's overlay did to its bill.
- December 23, 2026: Corrected what Sacra reports about Serval, and credited Fin's own pricing page for its standalone price.
- December 13, 2026: Fin's standalone version is described as priced per outcome, which covers a resolution, procedure handoff, disqualification or self-serve routing.

Dec 9, 2026: First published.

## Next move

Map which of your tools are overlays and which are records with the free [2027 stack builder](https://lowob.com/synapse/stack/), or book **lowob** SYNAPSE to set the rules before a pilot. Building an overlay product? [Suggest it for review](mailto:chris@lowob.com?subject=Tool%20review).

[2027 stack builder](https://lowob.com/synapse/stack/) [Suggest it for review](mailto:chris@lowob.com?subject=Tool%20review)
