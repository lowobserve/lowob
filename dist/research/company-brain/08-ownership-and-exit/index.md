# Can you leave your AI vendor? The exit test

Source: https://lowob.com/research/company-brain/08-ownership-and-exit/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-02
Updated: 2026-12-23

> Summary: AI vendor lock-in in 2027: who owns the vendor now, can you export everything, what's the license, and a one-page exit plan for each tool.

Check who owns each vendor now and whether you can export everything, then write a one-page exit plan for the tools that hold your company's memory.

*Updated December 23, 2026 · Next review: June 2027*

Read this first

If one of your software vendors were bought tomorrow, could you take your data and leave?

**In this chapter:** how to check who really owns each tool and what leaving would cost.

**You'll leave with:** an exit plan for the tools that matter most.

You don't need the earlier chapters to follow this one. A company brain is what your company knows and how it decides, written down somewhere you own, so any AI tool can read it.

The 60-second version

You can leave an AI vendor if you can export everything it holds, history included, and you've worked out what breaks without it. AI vendor lock-in is the risk that a tool holding your company's memory changes owner, price or license and you can't get your data out. In 2025 and 2026, databases, monitoring platforms, payment processors and software suites bought observability, evaluation, billing and knowledge-assistant vendors. Some of those products stayed open and unchanged, while at least one went into maintenance mode soon after the sale, so a tool you picked for its independence can belong to a company with a different agenda by next quarter. For every tool that holds company memory, ask five questions: who owns the vendor now, can we export everything, what's the license, does it accept open standards, and what breaks if it disappears. A tool that can't export and would break something important if it vanished is a lock-in risk, whatever its feature list says. Then write a one-page exit plan for each medium- or high-risk tool, before you need it.

**Do this first:** **List every memory-holding tool** from the inventory.

Short on time? Start with [how to build a company brain in 5 steps](https://lowob.com/research/build-your-company-brain/).

> **Run this pass with the free workbook.** [The 2027 Stack Audit workbook](https://lowob.com/downloads/lowob-2027-stack-audit.pdf) has the blank exit table.

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| ClickHouse acquired Langfuse, the open-source LLM observability platform, saying it would remain open source and self-hostable | Jan 2026 | [ClickHouse](https://clickhouse.com/blog/clickhouse-acquires-langfuse-open-source-llm-observability); [HackerNoon](https://hackernoon.com/two-acquisitions-deep-two-still-standing-whats-really-happening-to-open-source-llm-observability) |
| Mintlify acquired Helicone; its post said Helicone moves into maintenance mode, with no open-source or self-hosting commitment. Helicone was then sold on to Experiential Labs on December 6, 2026 (reported) | Mar and Dec 2026 | [HackerNoon](https://hackernoon.com/two-acquisitions-deep-two-still-standing-whats-really-happening-to-open-source-llm-observability); [Dealroom](https://dealroom.co/news/179168-experiential-labs-acquires-llm-observability-startup-helicone/) |
| Splunk (Cisco) completed its acquisition of Galileo by May 2026; the product is now described as Splunk Agent Observability | May 2026 | [Towards AI](https://pub.towardsai.net/the-llm-observability-land-grab-of-2026-477ac3624389) |
| Stripe completed its acquisition of Metronome, the usage-based billing platform | Jan 2026 | [Stripe](https://stripe.com/newsroom/news/stripe-completes-metronome-acquisition); [CB Insights](https://www.cbinsights.com/company/metronome) |
| ServiceNow completed its purchase of Moveworks, announced at $2.85 billion, in December 2025; Workday completed its purchase of Sana in November 2025; AWS no longer takes new customers for Amazon Q Business | 2025 to 2026 | [ServiceNow](https://newsroom.servicenow.com/press-releases/details/2025/ServiceNow-completes-acquisition-of-Moveworks/default.aspx); [Salesforce Ben](https://www.salesforceben.com/servicenow-complete-record-breaking-deal-to-buy-ai-platform-moveworks-for-2-85b/); [Workday](https://newsroom.workday.com/2025-11-04-Workday-Completes-Acquisition-of-Sana); [AWS](https://docs.aws.amazon.com/amazonq/latest/qbusiness-ug/qbusiness-availability-change.html) |

![Timeline of four 2026 deals in AI observability and billing: Stripe completes Metronome and ClickHouse buys Langfuse in January, Mintlify buys Helicone in March, and Splunk completes Galileo by May.](https://lowob.com/assets/research/company-brain/08-ownership-and-exit-1.svg)

Chart: **lowob** RESEARCH. Sources: Stripe, ClickHouse, HackerNoon and Towards AI.

## Why does vendor ownership matter more in 2027?

When you choose a tool you're also choosing the company behind it, along with its roadmap, pricing and license, and in 2026 that company changed for a lot of AI tools.

The pattern was clearest in LLM observability, the tools that record what models and agents do. ClickHouse bought Langfuse in January 2026. Mintlify bought Helicone in March, and it was sold on to Experiential Labs on December 6, 2026 (reported). Splunk's purchase of Galileo completed by May, and the product no longer carries its own name. ServiceNow bought Traceloop, and Dynatrace completed its purchase of Arize on October 1 for about $915 million ([the full list](https://lowob.com/research/agent-observability-2027/)). CoreWeave had already bought Weights & Biases in 2025. A 2026 roundup from [TrueFoundry](https://www.truefoundry.com/blog/langfuse-alternatives), which sells its own AI platform, gives buyers sound advice here, which is to choose a tool you could still live with if someone else owned it.

The same thing happened in billing, where Stripe completed its purchase of Metronome in January 2026. Stripe says Metronome's metering engine powers OpenAI, Anthropic and NVIDIA. It happened in knowledge assistants too, with Workday completing its purchase of Sana in November 2025, ServiceNow completing its purchase of Moveworks that December, and AWS closing its own assistant to new customers.

An acquisition isn't bad in itself, and the outcomes have varied a lot:

| What the buyer committed to | Example | What it means for you |
| --- | --- | --- |
| "Nothing changes," stays open source and self-hostable | Langfuse under ClickHouse | Low immediate risk; watch the roadmap |
| Folded into the buyer's platform under its brand | Galileo, now Splunk Agent Observability | Pricing, packaging and integrations may change |
| Maintenance mode, no open-source commitment | Helicone under Mintlify, then sold on to Experiential Labs on December 6, 2026 (reported) | Plan to move, or get the newest owner's commitments in writing. It [reportedly](https://dealroom.co/news/179168-experiential-labs-acquires-llm-observability-startup-helicone/) plans to shift Helicone onto its own infrastructure and keep existing endpoints and keys working |
| Integrated into a broader platform | Metronome into Stripe Billing | Good if you use the platform; a pull toward it if you don't |

The ownership test is there so you can tell which of these you're in, with a note of what you'd do about it.

## The five questions

Ask these about every tool the inventory marked as holding memory ([Chapter 5](https://lowob.com/research/company-brain/05-tool-inventory/), fields 9 and 12):

### 1. Who owns the vendor now?

**How to check:** search the vendor's name with "acquired" for the last 18 months; read the legal entity in the footer of its terms of service; check its blog for "joining" or "welcome" posts.

**What to record:** the owner, the date, and what the new owner committed to in writing, which can go further than what was reported. If there's no written commitment about pricing, open source or self-hosting, record that too.

**Red flags:** "maintenance mode," a product renamed into the buyer's suite, a new terms-of-service entity you haven't reviewed, sudden plan changes.

### 2. Can we export everything, history included, in an open format?

**How to check:** run a real export from your account and test what comes out. Help pages only describe what's supposed to happen.

| Check | Pass |
| --- | --- |
| Current records | All of them, unfiltered |
| History | Past versions, activity and conversations, as well as current state |
| Attachments | Files, recordings, transcripts |
| Metadata | Dates, authors, owners, IDs, links between records |
| Format | CSV, JSON or Markdown, readable without the tool |
| Effort | Self-serve, with no support ticket or paid plan required |

**Write down:** date of the last test, what was missing, how long it took.

### 3. What's the license, if it's open source?

Open source looks like a guaranteed way out, but it isn't automatically one.

| License type | What it allows | Watch for |
| --- | --- | --- |
| **Permissive** (MIT, Apache 2.0) | Use, modify and host freely | Future versions can still change license |
| **Copyleft** (GPL, AGPL) | Use and modify; sharing changes may be required | Obligations if you offer it as a service |
| **Source-available** (BSL, SSPL, custom) | Read the code; restrictions on commercial or hosted use | Not open source in the usual sense; terms vary widely |
| **Open core** | Core is open; key features are paid | The features you need may be in the paid part |

**Record:** the license name, which parts are open, and whether you could run it yourself if the hosted version changed.

### 4. Does it accept open standards?

Open standards are what make tools replaceable, and these are the ones that matter for a company brain:

| Standard | What it covers |
| --- | --- |
| **Model Context Protocol (MCP)** | How agents reach tools and data ([what is MCP](https://lowob.com/research/what-is-the-model-context-protocol/)) |
| **OpenTelemetry** | Traces, logs and metrics, including for LLM calls |
| **Documented REST APIs and webhooks** | Reading, writing and reacting to changes |
| **Standard data formats** | CSV, JSON, Markdown, iCalendar, vCard |
| **Single sign-on (SAML, OIDC)** | Identity, so access is managed in one place |

You can swap out a tool that speaks these without rewiring everything around it, while a tool that only connects to its maker's other products locks you into all of them.

### 5. What breaks if it disappears next quarter?

Imagine the vendor shuts the product down with 90 days' notice, and write down:

- What data you'd lose without an export.
- Which workflows stop.
- Which other tools depend on it (integrations, automations, agents).
- How long a replacement would take.

This question sets your priorities, since losing a tool that would stop client work is a very different risk from losing one you'd replace in an afternoon.

## Scoring the risk

| Exports fully (Q2) | Breaks something important (Q5) | Risk | Action |
| --- | --- | --- | --- |
| Yes | No | Low | Re-score yearly, and keep testing the export twice a year |
| Yes | Yes | Medium | Keep a tested export schedule; write an exit plan |
| No | No | Medium | Fix export or replace at renewal |
| No | Yes | **High: lock-in** | Escalate now: negotiate export, start an alternative, or move |

![Risk grid: export plus impact sets low, medium or high lock-in risk.](https://lowob.com/assets/research/company-brain/08-ownership-and-exit-2.svg)

Chart: **lowob** RESEARCH.

Add one notch of risk if question 1 turned up a recent acquisition without written commitments, or question 3 turned up a source-available license.

## The one-page exit plan

Before you need it, write one page for every medium- or high-risk tool:

| Section | Contents |
| --- | --- |
| **Trigger** | What would make us leave: price rise over X%, maintenance mode, a license change, a failed export |
| **Data** | What to export, in what format, how often (weekly for core memory) |
| **Alternatives** | Two candidates, scored on the ten-question scorecard ([Chapter 9](https://lowob.com/research/company-brain/09-tool-scorecard/)) |
| **Dependencies** | Integrations, automations and agents to rewire |
| **Steps and time** | The order of the move, and how long each step takes |
| **Owner** | Who runs it |

The plan matters less for the day you leave than for all the days before it, because writing it forces the weekly export, turns up hidden dependencies, and means a vendor's bad news becomes a scheduled task instead of a crisis.

## What should you keep outside every vendor?

The best protection is to keep the parts that record how your company thinks outside any one tool, as plain files you control:

- Your glossary of definitions ([Chapter 11](https://lowob.com/research/company-brain/11-shared-definitions/)).
- Your prompts and agent instructions.
- Your ranking and judgment rules ([Chapter 16](https://lowob.com/research/company-brain/16-relationship-intelligence/)).
- Your permission table ([Chapter 15](https://lowob.com/research/company-brain/15-the-actions-layer/)).
- Your scored tasks ([Chapter 21](https://lowob.com/research/company-brain/21-scored-tasks/)).
- Your decision log ([Chapter 13](https://lowob.com/research/company-brain/13-capturing-reasoning/)).
- A weekly export of every memory table.

With those in hand, replacing a CRM, a model or a platform is a migration, and without them you're starting again. Treat models the same way and put them behind a gateway, so switching one means re-running your tests, not rebuilding context ([Chapter 22](https://lowob.com/research/company-brain/22-model-gateway-and-mcp/)).

## Negotiating exit terms

If you're paying meaningful money for a tool, ask for these at renewal:

1. **Data export on termination,** complete and in open formats, at no extra cost, within a set number of days.
2. **Notice of change of control,** and the right to terminate without penalty if the product is discontinued or materially changed.
3. **Price protection** for the contract term, including after an acquisition.
4. **Deletion confirmation** after export.
5. **No training on your data** unless you opt in.

Small companies often assume they can't negotiate, but export and change-of-control terms are among the easier asks, since they cost the vendor little until the day they matter.

## A worked example

Here's an illustrative 30-person software company.

![Table of five tools put through the exit test at an illustrative 30-person software company. The CRM, LLM observability and usage billing score medium risk, while the second observability tool and the meeting notetaker score high.](https://lowob.com/assets/research/company-brain/08-ownership-and-exit-3.svg)

Chart: **lowob** RESEARCH.

| Tool | Owner change in 18 months? | Full export? | License | Open standards | Breaks if gone | Risk |
| --- | --- | --- | --- | --- | --- | --- |
| CRM | No | Yes | Proprietary | API, webhooks, MCP | Everything sales does | Medium |
| LLM observability | Yes, acquired; written open-source commitment | Yes | Permissive | OpenTelemetry | Agent debugging | Medium |
| Second observability tool | Yes, acquired; maintenance mode | Partial | Permissive (old version) | Partial | Cost reports | **High** |
| Meeting notetaker | No | Summaries only, as PDF | Proprietary | None | 18 months of call history | **High** |
| Usage billing | Yes, acquired by a payment platform; written pricing and export commitments | Yes | Proprietary | API | Invoicing | Medium |

**What it does next:** it moves off the maintenance-mode tool within the quarter, exports what it can of its notetaker history and switches to one that exports full transcripts, adds change-of-control and export terms at the CRM renewal, and writes exit plans for all three medium-risk tools.

## Exit plan, worked example: replacing a notetaker

This is an illustrative one-page plan for a 25-person firm whose notetaker only exported PDF summaries.

| Section | Entry |
| --- | --- |
| **Trigger** | Export test failed: summaries only, no transcripts or metadata |
| **Data** | Request a full export through support; download every transcript manually where possible; record what can't be recovered |
| **Alternatives** | Two notetakers that export full transcripts and connect to the CRM, scored on the scorecard (8 and 9 out of 10) |
| **Dependencies** | CRM integration; two automations that read summaries; the follow-up drafter agent |
| **Steps and time** | Week 1 export; week 2 new tool in shadow; week 3 switch, rewire automations, update agent; week 4 cancel and confirm deletion |
| **Owner** | Head of client services |

In this example the move is easy because the follow-up drafter names a role, not a tool, so its scored tasks run unchanged on the new notetaker's output ([Chapters 21](https://lowob.com/research/company-brain/21-scored-tasks/) and [22](https://lowob.com/research/company-brain/22-model-gateway-and-mcp/)).

## Exit risk by tool type

| Tool type | Usual risk | Why | Main protection |
| --- | --- | --- | --- |
| **CRM** | Medium | Holds everything; exports exist but are large | Scheduled full exports; documented configuration |
| **Notetaker** | Often high | Years of conversations; weak exports | Choose on export; weekly transcript export |
| **Help desk and community inbox** | Medium | Ticket history and approved answers | Export answers library as files you own |
| **Memory store** | Low to medium | Usually standard databases | Weekly dumps to plain files |
| **Observability and evals** | Medium | Many changed owners in 2026 | Open standards (OpenTelemetry); keep scored tasks as files |
| **Model provider** | Low if behind a gateway | Models change often | Roles in a gateway; scored tasks |
| **Automation tool** | Medium | Flows are hard to move | Document every flow with an owner |

## Ownership watch: how to keep up

You don't need to track the whole market. Just do this twice a year:

1. For each memory-holding vendor, search its name with "acquired" and "acquisition."
2. Read its blog and terms page for a new legal entity.
3. Check your renewal notices for plan or pricing changes.
4. Record the result in the exit table, with the date.

If you notice anything in between, add it to the monthly review ([Chapter 24](https://lowob.com/research/company-brain/24-running-it/)).

## What does the exit test depend on, and what does it feed?

Exit risk is why you keep your definitions, prompts and tests as your own files.

| Direction | Chapter | Why |
| --- | --- | --- |
| Needs | [Chapter 5: The tool inventory](https://lowob.com/research/company-brain/05-tool-inventory/) | Which tools hold memory |
| Feeds | [Chapter 9: The tool scorecard](https://lowob.com/research/company-brain/09-tool-scorecard/) | Questions 2, 3 and 8 of the scorecard |
| Feeds | [Chapter 22: Gateway and open standards](https://lowob.com/research/company-brain/22-model-gateway-and-mcp/) | Models and tools you can swap without rebuilding |
| Feeds | [Chapter 23: Failure modes](https://lowob.com/research/company-brain/23-failure-modes/) | The lock-in failure mode |

## How will you tell if the exit test is paying off?

![What good looks like for the exit test at 30, 60 and 90 days: Day 30: Real export tests done for every memory tool; Day 60: Exit plans written for medium and high risks; Day 90: At least one high-risk tool fixed or replaced.](https://lowob.com/assets/research/company-brain/08-ownership-and-exit-4.svg)

Chart: **lowob** RESEARCH.

| By day | You should see | If you don't |
| --- | --- | --- |
| 30 | Real export tests done for every memory tool; risk scored | Exports untested: test the notetaker and CRM first |
| 60 | Exit plans written for medium and high risks; weekly export running | High-risk tools still unplanned: escalate at the monthly review |
| 90 | At least one high-risk tool fixed or replaced; exit terms in renewals | Renewals signed without terms: add them to the checklist |

## What do people push back on about the exit test?

**"Our vendors are big; they won't disappear."** Big vendors retire products and change their pricing too, and a small vendor that's just been bought can change quickly.

**"Export tests are a waste of time."** They're the only way to know what you can get out. Test notetakers and CRMs first, since they usually hold the most history.

**"We can't negotiate with vendors."** You can still ask at renewal. If a vendor won't put export or change-of-control terms in writing, note that under written commitments in the exit table.

**"Open source means no lock-in."** Not necessarily, so check the license type and which features are actually open.

## What should you do in the first two weeks?

Here's how the ownership and exit pass fits into two working weeks.

| Day | Do | Output |
| --- | --- | --- |
| 1 | List memory-holding tools | Scope |
| 2 | Check vendor ownership for each | Owner and date |
| 3 | Read written commitments after any acquisition | Commitments noted |
| 4 | Run real exports for the notetaker and CRM | Export results |
| 5 | Run exports for the rest | Full results |
| 6 | Record licenses and open standards | Exit table |
| 7 | Score risk on the grid | Risk levels |
| 8 | Write exit plans for high risks | Plans |
| 9 | Set up weekly exports of core memory | Exports running |
| 10 | Add exit terms to the renewal checklist | Checklist |

## Which approach fits your team?

| Approach | What you do | Best when | Start here |
| --- | --- | --- | --- |
| **On your own** | Follow this chapter's steps and fill in the matching table in the free workbook | You have an owner with a few hours a week and a team of under 20 | [The 2027 Stack Audit workbook](https://lowob.com/downloads/lowob-2027-stack-audit.pdf) |
| **With the right tools** | Use the tool categories that do this job well, and score each tool before you commit ([Chapter 9](https://lowob.com/research/company-brain/09-tool-scorecard/)) | You know the job and want the tooling right | [Observability and evals](https://lowob.com/synapse/stack/#dir-eval), [Billing](https://lowob.com/synapse/stack/#dir-bill), [Model gateways](https://lowob.com/synapse/stack/#dir-gate) in the **lowob** SYNAPSE directory, and the [2027 picks](https://lowob.com/research/lowob-top-picks-2027-ai-governance/) |
| **Done with you** | Run with you as part of **lowob** SYNAPSE: audit, pilot, build or run | You'd rather move faster, or nobody has the time | [Book a free one-hour consultation](https://lowob.com/contact/?offer=synapse&source=brain-ch08-ways) |

Not sure which tools you need at all? The [2027 stack builder](https://lowob.com/synapse/builder/) asks ten questions and gives you a starting stack by layer.

## More from lowob RESEARCH

- [SOC 2 for AI vendors](https://lowob.com/research/soc-2-for-ai-vendors/)
- [AI vendor security questionnaire](https://lowob.com/research/ai-vendor-security-questionnaire/)
- [MCP vs API integrations](https://lowob.com/research/mcp-vs-api-integrations/)

## If you already know this:

The fastest way to lower lock-in risk is to schedule a weekly export of every memory table to plain files and keep definitions, prompts, rules and tests outside every vendor. After that, check vendor ownership twice a year, and write the one-page exit plan for every medium- or high-risk tool, starting with any that fail both the export question and the "what breaks" question.

## What lowob would do

1. **List every memory-holding tool** from the inventory.
2. **Answer the five questions** for each, with a real export test.
3. **Score risk** with the export-and-breaks grid.
4. **Write exit plans** for every medium and high risk.
5. **Set up the weekly export** of core memory.
6. **Add exit terms** to your renewal checklist.
7. **Book a twice-yearly ownership check.**

## Worksheet: the exit table

| Tool | Vendor owner and date | Written commitments | Last export test | Complete? | License | Open standards | What breaks | Risk | Exit plan written? |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |  |  |  |  |

## Common questions

**How do I avoid vendor lock-in with AI tools?** Test exports before you buy and lean toward tools that accept open standards like MCP and OpenTelemetry. Keep definitions, prompts, rules and tests outside the vendor, export core memory weekly, and write an exit plan for anything high-risk.

**Is an acquired tool a problem?** Not necessarily. Check what the buyer committed to in writing, because "Stays open source and self-hostable" is very different from "maintenance mode."

**Does open source protect me from lock-in?**
Partly. Check the license type, which features are actually open, and whether you could run it yourself. Source-available and open-core licenses can leave the parts you need behind a paywall.

**How often should we test exports?**
Twice a year for each memory-holding tool, plus an automated weekly export of core memory.

**What should be in an exit plan?**
The trigger for leaving, what data to export and how, two scored alternatives, the integrations to rewire, the steps and timing, and an owner.

## Next move

Run a real export from your notetaker and your CRM this week; those two usually hold the most history. Then read [Chapter 9: the ten-question scorecard](https://lowob.com/research/company-brain/09-tool-scorecard/). The [workbook](https://lowob.com/downloads/lowob-2027-stack-audit.pdf) has the exit table. For help running it, [book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse&source=brain-ch08) and start with a free one-hour consultation.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

Previous: [Chapter 7: Trace one handoff](https://lowob.com/research/company-brain/07-trace-one-handoff/) · Next: [Chapter 9: The ten-question scorecard](https://lowob.com/research/company-brain/09-tool-scorecard/)

## Sources

- [ClickHouse: ClickHouse welcomes Langfuse (Jan 2026)](https://clickhouse.com/blog/clickhouse-acquires-langfuse-open-source-llm-observability)
- [HackerNoon: Two acquisitions deep, two still standing (2026)](https://hackernoon.com/two-acquisitions-deep-two-still-standing-whats-really-happening-to-open-source-llm-observability)
- [Towards AI: The LLM observability land grab of 2026](https://pub.towardsai.net/the-llm-observability-land-grab-of-2026-477ac3624389)
- [TrueFoundry: Langfuse alternatives (Sep 2026)](https://www.truefoundry.com/blog/langfuse-alternatives)
- [Stripe: Stripe completes Metronome acquisition](https://stripe.com/newsroom/news/stripe-completes-metronome-acquisition)
- [CB Insights: Metronome](https://www.cbinsights.com/company/metronome)
- [Salesforce Ben: ServiceNow's $2.85 billion Moveworks deal (Mar 2025)](https://www.salesforceben.com/servicenow-complete-record-breaking-deal-to-buy-ai-platform-moveworks-for-2-85b/)
- [AWS: Amazon Q Business availability change](https://docs.aws.amazon.com/amazonq/latest/qbusiness-ug/qbusiness-availability-change.html)

[ServiceNow: completes acquisition of Moveworks (Dec 15, 2025)](https://newsroom.servicenow.com/press-releases/details/2025/ServiceNow-completes-acquisition-of-Moveworks/default.aspx)

[Workday: completes acquisition of Sana (Nov 4, 2025)](https://newsroom.workday.com/2025-11-04-Workday-Completes-Acquisition-of-Sana)

[Dealroom: Experiential Labs acquires Helicone (December 6, 2026)](https://dealroom.co/news/179168-experiential-labs-acquires-llm-observability-startup-helicone/)

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Can you leave? The exit test for every AI tool. **lowob**. Published December 2, 2026, updated December 23, 2026. [https://lowob.com/research/company-brain/08-ownership-and-exit/](https://lowob.com/research/company-brain/08-ownership-and-exit/)

BibTeX

```
@online{lowob202608ownershipandexit,
  author  = {{lowob SYNAPSE}},
  title   = {Ownership and exit: the vendor test for every AI tool},
  organization = {lowob},
  date    = {2026-12-02},
  urldate = {2026-12-13},
  url     = {https://lowob.com/research/company-brain/08-ownership-and-exit/}
}
```

Using a chart? Each chart has its own link (for example [https://lowob.com/research/company-brain/08-ownership-and-exit/#figure-1](https://lowob.com/research/company-brain/08-ownership-and-exit/#figure-1)). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added the Traceloop and Arize deals, and corrected the worked example and the re-check schedule so they follow the page's own risk rules.
- December 23, 2026: Corrected the ServiceNow and Moveworks deal to completed in December 2025, added sources for the Workday and Stripe deals, and added the newest Helicone owner's reported plans.
- December 13, 2026: Helicone: added that it was sold on to Experiential Labs on December 6, 2026 (reported by Dealroom) after Mintlify put it in maintenance mode.
- Dec 2, 2026: First published.
