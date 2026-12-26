# Which AI Assistant, Which Seats

Source: https://lowob.com/research/which-ai-assistant-which-seats/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-07-12
Updated: 2026-12-24
Function: Strategy

> Summary: How to choose between Copilot, ChatGPT, Claude and Gemini for business: suite fit, connectors, controls and logging matter more than benchmarks.

Start with the assistant built into the suite you already run: Copilot for Microsoft 365, Gemini for Google Workspace. Add ChatGPT or Claude where a team needs heavier analysis or agents. On annual billing, Copilot Business is $21 a user a month, a Standard seat on ChatGPT Business or Claude Team is $20, and Gemini comes with Google Workspace Business Standard at $14. Buy seats only for the people in your first commercial workflow, and add more when weekly use and results both rise. The model is the part most likely to change, so it shouldn't decide the purchase.

Many teams choose an assistant by leaderboard. They read which model is ahead this month, run a few prompts and sign for enough seats to cover the company. A few months later the leaderboard has changed and many of the seats sit idle.

## The model is the least sticky layer

Each layer of your setup changes at a different speed. Your suite (Google Workspace or Microsoft 365) and your CRM, the system that holds your customer records, change over years. The record of what you decided should outlive both. The model underneath an assistant changes every few months.

The market already works this way. Microsoft brought Anthropic's Claude models into parts of Microsoft 365 Copilot in September 2025 and has since extended them to Copilot Chat and Excel, once an admin turns them on ([Windows Latest](https://www.windowslatest.com/2026/07/07/microsoft-365-copilot-adoption-is-under-4-5-after-3-years-only-1-use-it-weekly-yet-prices-went-up/)). When a vendor that large lets customers pick the model inside its product, the model has become a setting.

Spending data points the same way. [Menlo Ventures' November 2026 report](https://menlovc.com/wp-content/uploads/2026/11/menlo_ventures_enterprise_ai_report-2026-110326.pdf) put Anthropic at 55% of what enterprises spend on model APIs, up from 40% a year earlier. OpenAI had 31%, and Google fell from 21% to 9%. Menlo is an investor in Anthropic. Ramp, which tracks company card spending, showed about 41% of the US businesses in its data paying for Anthropic and about 38% for OpenAI in June 2026, while about 55% paid for any AI at all. Add the first two and you're past 55%, so roughly a quarter or more pay for both, and the lead moves.

## What to compare instead

| Criterion | Question to ask | Why it lasts |
| --- | --- | --- |
| Suite fit | How deeply does it read our email, files and meetings? | The suite changes slowly; native access beats bolt-ons |
| Connectors | Does it connect to our CRM and documents, either natively or through MCP (an open standard for plugging AI into other software)? | Open-standard connectors survive a change of assistant |
| Admin and data controls | Can we set who sees what, control retention and exclude data from training? | Controls are what security review will test |
| Logging | Can we export what it was asked, what it saw and what it produced? | You need the record to check its work and answer a security review |
| Agent support | Can it run multi-step tasks with tools, and pause for approval? | Decides whether it can do work or only answer questions |
| Model choice | Can we change the underlying model without changing the product? | Protects against leaderboard churn |

Vendor features change quickly, so ask these questions again at purchase. The guide [The pilot that survives security review](https://lowob.com/research/the-pilot-that-survives-security-review/) covers the controls in more depth.

### How the main options line up, in general terms

| Option | Natural fit | Watch for |
| --- | --- | --- |
| Microsoft 365 Copilot | Firms running on Microsoft 365, with data in SharePoint, Outlook and Teams | Paid add-on pricing per user; weekly use after rollout |
| Gemini for Google Workspace | Firms running on Google Workspace | Coverage of non-Google systems through connectors |
| ChatGPT (business tiers) | Teams wanting a general assistant across tools | Depth of connection into the suite of record |
| Claude (business tiers) | Teams doing long-form analysis, writing and agentic work with MCP connectors | Depth of connection into the suite of record |

None of these is the right answer for every firm, and several firms will reasonably run two: a suite-native assistant for everyday work and a second for heavier analysis or agent building. The test is whether each seat has a job.

## Fewer seats, more wiring

The adoption record argues for starting small. Microsoft reported more than 30 million paid Copilot seats in July 2026, about 7% of its roughly 450 million paid commercial Microsoft 365 seats. An industry report from May 2026, quoted by Windows Latest, found that only 20% to 30% of the people paying for it use it in a given week, so buying someone a seat doesn't mean they'll get into the habit. (The 1% in that article's headline is a share of all Microsoft 365 customers, not of the people paying for Copilot.)

So buy for one group: the people in the first workflow you want to improve. Connect the assistant to their email, calendar and CRM first (Part 5 of this series). Measure weekly use and one result from the workflow itself, such as hours spent preparing for meetings. Add seats where both improve.

## The cost question

The seat price is the part you can see, and unused seats are the bigger part. If a quarter of your people use a $21 seat each week, you're paying $84 a month for each weekly user.

| Plan | Per user a month, billed annually | Billed monthly |
| --- | --- | --- |
| Microsoft 365 Copilot Business | $21 on top of a Microsoft 365 license; $18 for the first year if you sign up by December 31, 2026 | $25.20 |
| ChatGPT Business, Standard seat | $20 | $25 |
| Claude Team, Standard seat | $20 | $25 |
| Google Workspace Business Standard, Gemini included | $14 for the whole suite ([pricing guide](https://lowob.com/research/google-workspace-gemini-pricing-2027/)) | $16.80 |

At $21, a group of twenty costs $420 a month and a company of 200 costs $4,200. Start with the twenty. Copilot Business is for companies of up to 300 users, and above that you're on the enterprise Copilot license at $30, billed annually ([Copilot pricing](https://lowob.com/research/microsoft-copilot-pricing-2026/)). OpenAI and Anthropic also sell a Premium seat with five times the usage, at $100 billed annually or $125 monthly, which makes sense only for people who keep hitting limits ([ChatGPT Business vs Claude Team](https://lowob.com/research/chatgpt-business-vs-claude-team/)). For how vendors charge beyond the seat, read [Seats, usage or outcomes](https://lowob.com/research/seats-usage-or-outcomes/).

Illustrative example: right-sizing the seats

- **Decision:** Cut assistant seats from company-wide to the 18 people in the commercial workflow, and wire those seats into email, calendar and CRM first.
- **Reason and owner:** Weekly use across company-wide seats was low and flat, and nobody had a defined task. Owned by the head of operations.
- **What changed:** Weekly use in the cohort is tracked alongside meeting preparation time; seats are added team by team where both improve.

Illustrative: a made-up mid-size professional services firm, not a client case.

## What lowob would do

- **Do not choose by leaderboard.** Next quarter, the model is the layer most likely to have changed.
- **Choose by fit, connectors, controls and logs.** These outlast any single model.
- **Expect to run more than one.** Many firms reasonably use a suite-native assistant plus one for heavier work.
- **Buy for a workflow.** Start with the people in it, then add seats where weekly use and results both rise.

### Before you buy seats

- The first workflow and its cohort named
- Suite fit and connectors to CRM and documents confirmed
- Admin, retention and training-data controls checked
- Logging of prompts, sources and outputs available
- Weekly use and the workflow measure set up before rollout

## Common questions

### Which AI assistant is best for business?

It's the one that reads your suite natively, connects to your CRM and documents, meets your controls and logs its work. For most firms that means Copilot on Microsoft 365 or Gemini on Google Workspace, with ChatGPT or Claude added for heavier work.

### Should we buy Microsoft 365 Copilot for everyone?

Usually not at first. Buy for the people in the first workflow, wire the assistant into their systems, and expand where weekly use and the workflow measure both improve.

### Can Microsoft Copilot use Claude models?

Yes. Microsoft announced Claude models for parts of Copilot in September 2025 and has since extended them to Copilot Chat and Excel. An admin has to turn them on.

### How should we compare ChatGPT, Claude, Gemini and Copilot?

Compare suite fit, connector depth and MCP support, administrative and data controls, logging, agent support and model choice. Benchmark rankings change too often to anchor a purchase.

## Sources and notes

- [Microsoft, Microsoft 365 Copilot plans and pricing](https://www.microsoft.com/en-us/microsoft-365-copilot/pricing), accessed November 2026. Vendor pricing page; US prices, promotional terms time-limited.
- [Menlo Ventures, 2026: The State of Enterprise AI](https://menlovc.com/wp-content/uploads/2026/11/menlo_ventures_enterprise_ai_report-2026-110326.pdf), November 2026. Menlo invests in Anthropic.
- [OpenAI, Premium seats in ChatGPT Business](https://openai.com/index/premium-seats-chatgpt-business) and [Anthropic, Claude pricing](https://claude.com/pricing). Vendor pages; US prices.
- Ramp AI Index, June 2026, as reported by [FourWeekMBA](https://fourweekmba.com/anthropic-overtakes-openai-enterprise-adoption-ramp-ai-index/). Card-spend data from US businesses.
- [Windows Latest, July 7, 2026](https://www.windowslatest.com/2026/07/07/microsoft-365-copilot-adoption-is-under-4-5-after-3-years-only-1-use-it-weekly-yet-prices-went-up/), including Copilot pricing and model choice. Industry figures, separate from Microsoft's filings.
- [UC Today on Microsoft's Q4 FY26 results](https://www.uctoday.com/unified-communications/microsoft-365-copilot-passes-30-million-paid-seats-as-cloud-and-ai-growth-power-record-quarter/), July 2026.
- The comparison criteria are **lowob**'s; vendor capabilities change frequently and should be checked at purchase.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Which AI Assistant, Which Seats. **lowob**. Published July 12, 2026, updated December 24, 2026. [https://lowob.com/research/which-ai-assistant-which-seats/](https://lowob.com/research/which-ai-assistant-which-seats/)

BibTeX

```
@online{lowob2026whichaiassistantwhichsea,
  author  = {{lowob RESEARCH}},
  title   = {Which AI Assistant, Which Seats},
  organization = {lowob},
  date    = {2026-07-12},
  urldate = {2026-07-12},
  url     = {https://lowob.com/research/which-ai-assistant-which-seats/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Added the enterprise Copilot price for companies with more than 300 users.
- December 23, 2026: Added the Google Workspace price, the monthly price of Premium seats and what the Copilot weekly use figures measure.
- Jul 12, 2026: First published.

## Next move

Count your assistant seats and your weekly active users. If only a small share of the seats get used each week, give a smaller group one defined workflow before you think about switching models.

Want a second pair of eyes on your tools and spend? [**lowob** READ](https://lowob.com/contact/?offer=read) is a two to three week commercial and marketing audit from $2,000, after a free one-hour call.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
