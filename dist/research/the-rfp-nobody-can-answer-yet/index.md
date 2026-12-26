# The RFP Nobody Can Answer Yet

Source: https://lowob.com/research/the-rfp-nobody-can-answer-yet/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-06-10
Updated: 2026-12-23
Function: Strategy

> Summary: Enterprise AI RFPs ask for tooling, a context layer and a brain at once, and rarely say where to start. The order to build in, and the gateways between.

More of the requests for proposals reaching **lowob** ask for three things in one brief: AI tooling, a context layer and an "enterprise brain", and very few say who will own the work, what success looks like or what should happen first. Vendors answer these briefs in incompatible ways because nobody has shipped the full brain, and what does exist at scale is the context layer. The Build Order fills in the missing sequence, which is to decide three things before buying any tool, build on the commercial line first, and pass a named gateway before each next layer.

The Build Order, end to end. This piece maps the whole route.

A pattern has become hard to miss in the briefs that come in. A company issues one RFP asking for an assistant for its staff, connectors into its email, drive and CRM, and something it calls a brain, knowledge base or "single source of truth" that AI agents can work from. Those are reasonable things to want. The trouble is how the brief is put together. Everything is due at once, the internal owner is rarely named, and it seldom says how anyone will know, six months later, whether it worked.

Vendors respond in kind. A search vendor proposes to index everything, a CRM vendor proposes an upgrade with an assistant attached, and a consultancy proposes a multi-month program ending in an operating model. Each answer is defensible on its own terms, but you can't compare them, because each vendor has quietly defined "brain" as the thing it sells.

This piece explains why the briefs look like this, what the market can and cannot deliver today, and the order of build that the rest of this series follows.

## What these RFPs are actually asking for

Once you take out the vendor vocabulary, there are three requests left.

| Layer | What the brief asks for | What it usually means in practice |
| --- | --- | --- |
| Tooling | "AI for all staff", assistant licenses, automation | Seats for a chat assistant, plus some workflow glue |
| Context layer | "Connect our systems", "one source of truth" | Connectors into suite, CRM and drive, with search that respects permissions |
| Brain | "Institutional memory", "knows our clients", "agents that act" | A system that knows what the firm decided, remembers what happened, and lets agents act on it |

The third row is where the brief is least specific, and it's also the part no single product delivers.

Three things are usually missing. There's no sequence, so tooling, connectors and agents are scoped in parallel. There's no named owner with time to make it work. And there's no measure of success a finance director would accept. **lowob**'s view is that those gaps do more damage than picking the wrong vendor.

## Why nobody can answer it yet

Vendors answer so differently because the full brain does not exist as a product.

[The First Two-Fifths](https://lowob.com/research/the-first-two-fifths/) broke the promise into five parts, which are knowledge, memory, meaning, governance and judgment. The market has built two of them well. Data owners and search vendors have built knowledge, meaning trusted content that AI agents can look up, and software incumbents have built governance, which covers who can see what and keeps a register of which agents are running. Meaning, the shared definitions behind words like "client" or "revenue", exists in narrow form. Memory and judgment are largely missing, because both depend on something software rarely does, which is to link an outcome back to the decision that caused it.

The large platforms now sell the context layer explicitly. Microsoft made Work IQ generally available in June 2026. It lets AI read across a company's Microsoft 365 data while showing each person only what they're already allowed to see, and it's billed on usage. Google's October 2026 Gemini Enterprise launch described an agent with four memory types and a shared knowledge catalog. Both are serious products, but neither claims to know why a company made a decision, or whether that decision was right.

Memory is where claims and evidence diverge most. Patronus AI's MEMTRACK test simulates work spread across Slack, Linear and Git, and it found that current models and memory add-ons struggle to keep track over long stretches and to settle conflicting information. Mnemoverse reports vendor memory scores of 92% to 97% alongside other published runs, on different setups, of 49% to 74%, so it isn't a like-for-like retest. [Why AI Memory Fails When the Data Is There](https://lowob.com/research/retrieval-is-not-the-bottleneck/) got to the same conclusion from a different direction, which is that systems usually find the right material and then weigh it badly when facts have changed.

## Spending has outrun use

The money has arrived ahead of any plan. Menlo Ventures' November 2026 report puts enterprise spending on using AI at an annual rate of $177bn by September 2026, up from $33bn in 2025. That $33bn is Menlo's newer count, made after it reclassified some vendors, and its December 2025 report had put the year at $37bn. Adoption grew far more slowly, from 55% to 65% of enterprises ([**lowob**'s read of the survey](https://lowob.com/research/ai-companies-distribution-problem/)). Menlo invests in AI companies, so treat the total as an estimate.

Seats are easy to buy and hard to get people using. Microsoft reported more than 30 million paid Copilot seats in July 2026, about 7% of its roughly 450 million paid commercial Microsoft 365 seats. In October it gave no new seat count, though it said daily users rose nearly 50% in the quarter. And only 20% to 30% of paying users open Copilot in a given week, according to an industry report cited by Windows Latest in July 2026.

When you put those facts together, the RFPs make sense. Buyers have been sold on where they should end up, and nobody has shown them how to get there.

## The north star: what the brain should be

Before getting to the route, it helps to say where it's heading, precisely enough that you could test it.

> The brain is the loop that turns a company's tools into judgment. It connects what the company stores, remembers what it decided and why, reasons across both, and learns when outcomes come back. The brain is that whole loop, and no single tool counts as one.

No single layer is a brain. The brain is the loop: what is stored, wired, recorded, reasoned over and learned from.

Each layer does one job, and none of them qualifies on its own.

- **Store.** This is the CRM, drive, inbox and ERP, which every company already has. On its own it's a filing cabinet.
- **Wiring.** These are the connectors, permissions and shared definitions that make the store callable, and on their own they give you a better search box. Rent it: vendors do this well and it changes quickly.
- **Record.** These are the company's decisions, each with a reason, an owner, a status (current or superseded), an expected outcome and a date to check. On its own it's memory without reasoning. Own it: it carries the company's judgment and you can't recover it from a vendor at renewal ([Buy context, own judgment](https://lowob.com/research/buy-context-own-judgment-what-to-build-at-each-size/)).
- **Reasoning.** Models and agents read across the wiring and the record and connect the dots, noticing that a prospect's new COO was a client at a previous firm, that the last pitch was lost on price, or that two current claims conflict. On its own it's a mind that makes things up. Rent the models, and own the instructions and precedents.
- **Learning.** This is where outcomes get written back to the decisions that caused them, so the next round of reasoning starts from what happened. It's only possible with the other four.

### Why the word "brain" still fits

"Brain" is an imperfect word, and it's used here deliberately. Buyers write it into RFPs and vendors put it on products, so this series has to meet it. It invites two errors. The first is calling a single tool a brain, whether that's a CRM, an index or an assistant, when none of these thinks. The second is imagining a mind that simply knows things. The useful meaning is the loop above, and that's what this series means wherever it uses the word.

## The build order

This is the order to build in, and the rest of the series follows it.

The Build Order: three decisions, four layers on the commercial line, then three gateways before the brain spreads.

**Gateway 0: three decisions before any tool.** Settle who owns the build, with protected time. Then whether the company runs on Google Workspace or Microsoft 365, because that decides the natural assistant, the native connectors and where search happens. And then which CRM people will actually keep current. Nothing is purchased until these are answered. [Gateway 0 in full](https://lowob.com/research/gateway-zero-three-decisions-before-any-ai-tool/).

**Tooling on the commercial line.** You need a CRM clean enough to trust, assistant seats for the people in the commercial workflow, and the automation between them. That doesn't mean seats for everyone.

**Context on the commercial line.** Email, calendar, call notes and proposals connected for the accounts that matter, with permissions that mirror the underlying files and a small set of agreed definitions.

**Record and reasoning on the commercial line.** A record of the commercial decisions worth keeping, and one deliberately unglamorous first agent that works from it, such as one that drafts the brief before a client meeting.

**Gateway 1: nothing sends without a person.** Every outbound action has a named approver, and every approval is logged.

**Gateway 2: a dollar figure on every decision.** Each recorded decision carries the value at stake, and its outcome is written back, so the build reports in money rather than activity. [How to set the figure](https://lowob.com/research/gateway-two-a-dollar-figure-on-every-commercial-decision/).

**Gateway 3: commercial is ready to share its brain.** Approvals are being logged and outcomes are being written back as routine. Only then does the record extend to delivery, finance and people.

Each gateway is a test, and if the answer is no, the build stays where it is until the answer is yes.

## Why the commercial line comes first

[Part 2](https://lowob.com/research/company-brain/16-relationship-intelligence/) covers the first module to build. The reason to start with commercial comes from a test **lowob** has already published, which is that AI judgment arrives first in decisions that are frequent, similar, quickly graded and later defended ([Where judgment arrives first](https://lowob.com/research/where-judgment-arrives-first/)). Commercial decisions fit that description better than almost anything else in a mid-size company. Which leads to qualify, which pitches to pursue, what discount to allow and what to spend on a campaign are questions that come up again and again, resemble each other, tend to show their outcome within months, and have a budget holder who must defend them. They also sit on some of the most structured data a firm owns, in the CRM.

The most common alternative starting point is a firm-wide knowledge base, and it produces value that's real but hard to count, which makes it difficult to fund a second time.

## Where the order bends

The series takes this sequence through eight industries, and it holds in most and bends in two.

| Industry | Does the order hold? | Where it bends |
| --- | --- | --- |
| Professional services | Holds | Confidentiality and conflict walls arrive with the context layer |
| Financial services and fintech | Bends: record first | A supervisor may ask the firm to reconstruct any automated decision |
| Media and publishing | Holds | Sales context must be walled off from editorial |
| Crypto and digital assets | Holds | Public statements make Gateway 1 strict |
| B2B SaaS | Holds | Product usage data joins the context layer early |
| Retail, DTC and luxury | Holds | Client consent governs what can be connected |
| Industrial distribution | Holds | Quoting is the commercial line |
| Healthcare and life sciences | Bends: compliance first | Privacy and promotional review precede any commercial agent |

The two that bend both have a regulator who may ask the company to reconstruct what happened. In those industries the record is a requirement before it's an advantage, as argued in [Regulators Want the Chain of Decisions](https://lowob.com/research/regulators-want-the-chain-not-the-model/).

Illustrative example: rewriting the brief

- **Decision:** Withdraw a single RFP for "AI, connectors and a brain" and reissue it as a sequenced brief, with Gateway 0 first and then a scoped commercial build.
- **Reason and owner:** Three vendor responses couldn't be compared, because each defined the brain differently. The head of operations owns it, with four protected hours a week.
- **What changed:** The new brief names one success measure (hours of meeting preparation per pitch) and a 90-day review date.

Illustrative: a composite of a mid-size professional services firm, built from patterns across real briefs.

## What lowob would do

- **The wish list is right; the order is missing.** Tooling, context and brain all belong in the brief, as long as it states which comes first and what must be true before the next.
- **Rent the wiring, own the record.** The context layer is worth buying well. The decision record carries your judgment.
- **Start where outcomes can be counted.** For most firms that means the commercial line.
- **Treat each gateway as a test.** A "no" means stay at this stage until it passes.

### Before the next RFP goes out

- A named owner with protected time
- Google Workspace or Microsoft 365 confirmed as the suite of record
- The CRM people will actually update, chosen
- One success measure that can be counted within a quarter
- A review date

## Common questions

### What is an enterprise brain?

An enterprise brain is the loop that connects what a company stores, records what it decided and why, reasons across both, and learns when outcomes come back. No single product delivers all of it today, and most products sold under the name deliver the context layer.

### What should an enterprise AI RFP include?

A named internal owner, the suite of record, the CRM, a sequence of build, and one success measure that can be counted within a quarter. Without these, vendor responses cannot be compared.

### Where should a company start an AI build?

Start on the commercial line, where decisions are frequent, similar and graded within months, and where a structured system of record already exists. Regulated firms may need to build the audit trail first.

### Is a CRM an enterprise brain?

No. A CRM is the store, one layer of five. It becomes useful to the brain when it is wired to other sources, read alongside a decision record and updated with outcomes.

## Sources and notes

- [Menlo Ventures, 2026: The State of Enterprise AI](https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/), November 3, 2026. Menlo's own market estimate plus a survey of nearly 400 US enterprise decision-makers; Menlo invests in AI companies.
- [Windows Latest, July 7, 2026](https://www.windowslatest.com/2026/07/07/microsoft-365-copilot-adoption-is-under-4-5-after-3-years-only-1-use-it-weekly-yet-prices-went-up/). Weekly use figure from an industry report, separate from Microsoft's filings.
- [UC Today on Microsoft's Q4 FY26 results](https://www.uctoday.com/unified-communications/microsoft-365-copilot-passes-30-million-paid-seats-as-cloud-and-ai-growth-power-record-quarter/), July 2026.
- [UC Today on Microsoft's Q1 FY27 results](https://uctoday.com/microsoft-q1-copilot-usage-jumps-seat-count-goes-missing), October 2026. Usage growth, with no updated seat count.
- [Microsoft Learn, Work IQ](https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/). Vendor documentation.
- [Google Cloud, Gemini at work, October 8, 2026](https://cloud.google.com/blog/products/ai-machine-learning/welcome-to-gemini-at-work-2026). Vendor announcement.
- [Patronus AI, MEMTRACK](https://arxiv.org/abs/2510.01353), October 2025. Simulated workflows.
- [Mnemoverse, AI memory solutions Q3 2026](https://mnemoverse.com/docs/library/ai-memory-solutions-2026-q3). Round-up of vendor memory scores and other published runs, which used different models and judges.
- RFP patterns are drawn from **lowob**'s own pipeline, anonymized and described in aggregate.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). The RFP Nobody Can Answer Yet. **lowob**. Published June 10, 2026, updated December 23, 2026. [https://lowob.com/research/the-rfp-nobody-can-answer-yet/](https://lowob.com/research/the-rfp-nobody-can-answer-yet/)

BibTeX

```
@online{lowob2026therfpnobodycanansweryet,
  author  = {{lowob RESEARCH}},
  title   = {The RFP Nobody Can Answer Yet},
  organization = {lowob},
  date    = {2026-06-10},
  urldate = {2026-12-13},
  url     = {https://lowob.com/research/the-rfp-nobody-can-answer-yet/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected the description of Part 2, which covers relationship intelligence.
- December 23, 2026: Corrected how the lower AI memory scores are described: they come from runs on different setups and not from independent reruns.
- December 23, 2026: Explained why Menlo's 2025 spending figure is $33bn here and $37bn in its earlier report.
- December 13, 2026: Repointed links to merged pages: the marketing RFP guide now lives at /research/marketing-rfp-template/.

Jun 10, 2026: First published.

## Next move

Writing an RFP for AI tooling, context or a brain this quarter? Before it goes out, name the owner and the one number that will tell you it worked. If you can't, settle that first. **lowob** READ is a two to three week audit from $2,000 that can help you do it, after a free one-hour call.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
