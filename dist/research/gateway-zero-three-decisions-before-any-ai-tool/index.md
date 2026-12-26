# Gateway 0: Three Decisions Before Any AI Tool

Source: https://lowob.com/research/gateway-zero-three-decisions-before-any-ai-tool/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-16
Updated: 2026-12-23
Function: Strategy

> Summary: Decide three things before you buy an AI tool: who owns the build, whether it runs on Google or Microsoft, and which CRM people will keep current.

Before you buy any AI tool, answer three questions. Who owns the build, with protected time each week? Which suite is the company's system of record, Google Workspace or Microsoft 365? And which CRM will people actually keep current? Regulated firms add a fourth, which is who decides what data the system may see. Each one is cheaper to answer up front than to unwind later.

Gateway 0 is three decisions. Nothing gets bought until all three are answered.

An AI build can stall even when the tool is good, because it got bought before anyone decided who would make it work. Licenses arrive, a launch email goes out, and a few weeks later only a small fraction of seats are in use.

You can see the same pattern at the largest scale. Microsoft reported more than 30 million paid Copilot seats in July 2026, about 7% of its roughly 450 million commercial seats. An industry report quoted by [Windows Latest](https://www.windowslatest.com/2026/07/07/microsoft-365-copilot-adoption-is-under-4-5-after-3-years-only-1-use-it-weekly-yet-prices-went-up/) the same month found that only 20% to 30% of the people who pay for it open it in a given week. Buying the seats is the purchase, but getting them used is a project, and a project needs an owner.

That's why the build order starts with a gateway instead of a tool. Gateway 0 is three decisions, and nothing gets bought until all three are made.

## Decision 1: who owns the build

You want one named person with protected hours every week, which rules out "the partners", "IT" and a steering group that meets monthly.

The owner's first month has four jobs:

1. Confirm the other two decisions below.
2. Choose the one commercial workflow the build will serve first. Go for one where the decisions are frequent, similar, quickly graded and later defended ([Where judgment arrives first](https://lowob.com/research/where-judgment-arrives-first/) explains why), and [relationship intelligence](https://lowob.com/research/company-brain/16-relationship-intelligence/) is a good place to start.
3. Set the single measure that will show it worked, with a review date.
4. Decide who approves anything the system drafts before it reaches a client.

The owner doesn't need to be technical. They need to understand the commercial line, have the authority to change how people record their work, and have the time. **lowob**'s rule of thumb is four ring-fenced hours a week for a mid-size firm's first quarter, and less than two is rarely enough. That's a small commitment next to a standing steering group, but it only works if the hours are really protected.

### What the owner is accountable for

| Area | The owner decides | The owner does not need to |
| --- | --- | --- |
| Scope | Which workflow comes first, and what waits | Design the architecture |
| Measure | The one number and its review date | Build dashboards |
| Data | What may be connected, with any approver in regulated firms | Configure connectors |
| Approvals | Who signs off on anything that leaves the firm | Approve every draft personally |
| Vendors | Which tools are bought, and on what terms | Run procurement alone |

## Decision 2: Google Workspace or Microsoft 365

The suite decides more than you'd think. It shapes which assistant fits most naturally, which connectors work without extra plumbing, and where the company's email, files and meetings can be searched. Microsoft's paid Copilot add-on reads email, files and meetings through Microsoft Graph, and Google's assistant is built into Workspace in the same way. Each one sees its own suite best, and both now sell the context layer on top of it.

The rule is to pick the suite your email already lives in. Migrating suites to suit an assistant is almost never worth it, because the assistant changes much faster than the suite does. Models improve every few months and most now work across suites, so anchor the build on the suite.

Some firms really do run on both, with one office in Google and another in Microsoft, or a merger that isn't integrated yet. If that's you, the owner's job is to decide which suite is the system of record for client communication and accept that the other gets connected second.

## Decision 3: the CRM people will actually update

This doesn't have to be the best CRM on the market. You want the one your least patient senior person will open.

The brain needs somewhere for the commercial line to read from and write outcomes into, and that store is only as good as the people who keep it. In many firms the people closest to the client are the least willing to type. Validity's 2025 survey of CRM users found 37% reporting revenue lost as a direct consequence of poor data quality, and its 2026 survey found only 21% of marketers considered their CRM data very well prepared for AI.

So choose by how people will behave with it, more than by features:

- **Automatic capture.** Does it sync email and calendar so activity is recorded without typing?
- **Speed of update.** Can a senior person move a deal or add a next step in under a minute, from a phone?
- **Required reasons.** Will people accept a short closed-lost reason as a required field?
- **Exportable history.** Can every record and its history be exported in a documented format? ([Buy context, own judgment](https://lowob.com/research/buy-context-own-judgment-what-to-build-at-each-size/) sets out why this matters at renewal.)

A simpler CRM that stays current beats a powerful one that a junior colleague maintains on Friday afternoons. If your firm already has a CRM, the decision is usually to keep it and clean it, which is what [Your CRM Is the Company's Memory](https://lowob.com/research/company-brain/12-clean-data/) covers.

## A fourth decision for regulated firms

If you're in financial services or healthcare, or you have client-confidentiality or conflict duties, add one more decision, which is who signs off on what the system may see. Identity checks, credit files, patient records and conflict files should usually stay out of the commercial build entirely. Name the person who decides this before any connector is switched on, and record their decisions the same way as any other. The guide [The pilot that survives security review](https://lowob.com/research/the-pilot-that-survives-security-review/) covers what reviewers will ask.

## What skipping the gateway costs

When a build skips Gateway 0, there are three ways it can fail that are easy to recognize:

| Skipped decision | What it looks like six months later | Cost to unwind |
| --- | --- | --- |
| No owner | Seats unused, renewal questioned, no measure to defend | A relaunch, and lost credibility with staff |
| No suite decision | Two half-connected suites; an assistant that sees neither well | Re-scoping connectors and permissions |
| No CRM decision | Confident AI answers drawn from stale, duplicated records | Data clean-up under time pressure, after trust is lost |

Fixing any of these costs more than making the decision would have.

Illustrative example: a Gateway 0 decision

- **Decision:** The head of operations owns the build; Microsoft 365 is the suite of record; the existing CRM stays and is cleaned.
- **Reason and owner:** Email and files already live in Microsoft 365; the CRM is under-used rather than unsuitable. Signed off by the managing partner.
- **What changed:** Unused assistant seats are cut at renewal; the remaining users become the first commercial cohort, with meeting preparation time as the measure.

Illustrative: a made-up mid-size advisory firm and not a client case.

## What lowob would do

- **Name an owner before you name a vendor.** One person, protected time, authority over how work is logged.
- **Let the suite anchor the build.** Pick the one your email lives in, and the assistant follows from that.
- **Choose the CRM by behavior.** The one people keep current beats the one with more features on it.
- **Regulated firms add a data-access approver.** Decide what stays out before the first connector goes live.

### Gateway 0

- A named owner, with hours protected weekly
- The suite of record confirmed
- The CRM chosen, with email and calendar sync switched on
- One commercial measure agreed, with a review date
- Regulated firms: a named data-access approver

## Common questions

### What should a company decide before buying AI tools?

Who owns the build with protected time, which suite (Google Workspace or Microsoft 365) is the system of record, and which CRM people will actually keep current. Regulated firms should also name who approves data access.

### Should we switch from Google Workspace to Microsoft 365 to use Copilot, or the reverse?

Almost never. The suite changes slowly while the assistant changes quickly, so build on the suite your email already lives in and connect the other one if you need to.

### Who should own an AI rollout in a mid-size firm?

One named person who understands the commercial workflow, has the authority to change how work gets recorded and has protected time each week. They don't need to be technical.

### How do I choose a CRM for AI?

Choose by behavior: automatic capture of email and calendar activity, quick updates from a phone, a required reason for lost deals, and full export of records and history.

## Sources and notes

- [Windows Latest, July 7, 2026](https://www.windowslatest.com/2026/07/07/microsoft-365-copilot-adoption-is-under-4-5-after-3-years-only-1-use-it-weekly-yet-prices-went-up/). Quotes an industry report for weekly use, separate from Microsoft's own seat count. Also describes what the paid Copilot add-on can access.
- [Validity, State of CRM Data Management in 2025](https://validity.com/resource-center/the-state-of-crm-data-management-in-2025). Survey of 602 CRM users and stakeholders.
- Validity, State of CRM Data 2026, as reported by [MarTech](https://martech.org/marketers-know-ai-is-using-bad-data-to-make-decisions/).
- Owner time estimates and failure patterns are **lowob**'s judgment and not survey data.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Gateway 0: Three Decisions Before Any AI Tool. **lowob**. Published November 16, 2026, updated December 23, 2026. [https://lowob.com/research/gateway-zero-three-decisions-before-any-ai-tool/](https://lowob.com/research/gateway-zero-three-decisions-before-any-ai-tool/)

BibTeX

```
@online{lowob2026gatewayzerothreedecision,
  author  = {{lowob RESEARCH}},
  title   = {Gateway 0: Three Decisions Before Any AI Tool},
  organization = {lowob},
  date    = {2026-11-16},
  urldate = {2026-12-08},
  url     = {https://lowob.com/research/gateway-zero-three-decisions-before-any-ai-tool/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added the four-part test for choosing the first workflow, which used to point to a page without it.
- December 23, 2026: Clarified whose Copilot figures these are and what they measure, and marked the time estimates as lowob's judgment.
- Nov 16, 2026: First published.

## Next move

Can you name your build's owner, its suite of record and its CRM in one sentence? If you can't, make that decision first, before you talk to any vendor.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
