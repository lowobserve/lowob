# What Is an AI SDR?

Source: https://lowob.com/research/what-is-an-ai-sdr/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-10-30
Updated: 2026-12-24
Function: Revenue

> Summary: An AI SDR is an AI agent that does sales development work: finding prospects, writing and sending outreach, replying and booking meetings. How to evaluate one.

An AI SDR is an AI agent that does the work of a sales development representative: it researches target accounts, writes and sends prospecting emails, answers replies and books meetings for human sellers. Products differ mainly in how much they may do without a person, and published list prices run from $0.50 to $3.00 per contact at 1,000 contacts a month. A safe place to start is to let it research and draft, and to have a person approve every message before it sends.

## What an AI SDR means

A sales development representative does the early part of outbound sales, which means finding accounts that fit, identifying the right people, writing first messages, following up and handing qualified conversations to an account executive. An AI SDR is software that does some or all of those steps.

The category sits between two older tools. A sales engagement platform sends sequences a person writes, and a data provider supplies contacts and signals, while an AI SDR adds the writing and the decision about what to send next.

Two large CRM vendors show the range. Salesforce's training material gives its Agentforce SDR agent three topics, which are Send Outreach, Respond to Prospect and Manage Opt-Out. It runs under a dedicated SDR agent user, and event logs record its conversations. HubSpot's prospecting agent recommends outreach for a lead and drafts the emails, and you can review and edit them before the outreach starts. It uses 100 HubSpot Credits for each lead, which [**lowob**'s AI SDR guide](https://lowob.com/synapse/stack/ai-sdrs-and-sales-agents/) puts at $1.00.

| Task | What the AI SDR does | Suggested autonomy level (0 answers only, 1 drafts, 2 acts after approval, 3 acts and reports) |
| --- | --- | --- |
| Account and contact research | Finds fitting accounts and people from signals and CRM data | 0 or 1 |
| First-touch email | Drafts personalized outreach | 1 (draft) or 2 (send on approval) |
| Follow-ups in a sequence | Writes and schedules later steps | 2 |
| Replies to prospects | Answers questions, handles opt-outs | 2; opt-outs can run at 3 |
| Meeting booking | Offers times and books calendars | 2 or 3 once error rates are known |

## Why it matters for a commercial team

It's cheap to turn up outbound volume and expensive to repair the damage, and three constraints decide how it goes.

**Deliverability.** Mailbox providers judge the sending domain, and they don't see the software behind it. Google's sender guidelines require bulk senders, those sending more than 5,000 messages a day to Gmail accounts, to use SPF, DKIM and DMARC. Spam rates in Postmaster Tools should stay below 0.10% and never reach 0.30%, and marketing messages must support one-click unsubscribe. An agent that sends at scale from the company's main domain puts all of the firm's email at risk.

**Consent law.** Rules differ by country and by recipient. In the UK, the ICO says the PECR rule on electronic mail marketing "does not apply to corporate subscribers". Sole traders and some partnerships are treated as individuals and need consent or the soft opt-in. Every message must identify the sender and give a valid opt-out address. The UK GDPR applies wherever the email address identifies a person.

**Vendor claims.** The category is young, and claims are hard to verify. In March 2025, TechCrunch reported that 11x had shown logos of companies, including ZoomInfo and Airtable, that said they were not customers or had only trialled the product. 11x said it had "promptly removed any undesired or inaccurate customer mentions" when asked. Whichever vendor you're looking at, ask for references you can call.

## How to evaluate an AI SDR

| Criterion | Question to ask |
| --- | --- |
| Sending controls | Can every message require approval, and can that be set per task? |
| Limits | Are there daily caps on new contacts and emails, set by the buyer? |
| Domain and authentication | Which domain sends, and are SPF, DKIM and DMARC in place? |
| Opt-outs | Are unsubscribes honored across all tools and written back to the CRM? |
| Sources | Does each message show the signals and data it relied on? |
| Write-back | Are activities and outcomes recorded in the CRM as the system of record? |
| Pricing | Is it per seat, per lead, per credit or per meeting? |
| References | Can you speak to two current customers at a similar size? |

Before you compare quotes, turn each one into a cost per contact, because every vendor counts something different. On list prices checked December 13, 2026, reaching 1,000 new contacts a month comes to $500 on Reply.io's Jason AI with annual billing ($800 monthly), $1,000 on HubSpot's prospecting agent plus a paid HubSpot plan, $1,500 on AiSDR and $3,000 on 11x, which starts at $36,000 a year. The [AI SDR pricing index](https://lowob.com/research/ai-sdr-pricing-compared/) has the full list, including the vendors that don't publish a price.

Then look at what you pay for work nobody uses. HubSpot charges for each lead the agent writes for, whether or not anything is sent, and 11x costs the same whether or not you use the whole allowance, so if a person is approving every message, buy for the number they can get through. The approval step narrows the list as well. Reply.io, HubSpot and Artisan document one, AiSDR's is partial, and 11x has no documented approval queue, which makes it hard to start the way this page suggests.

Start narrow. Pick one segment, let the agent research and draft, and have a named person approve each message for the first few weeks. Track edit rates, replies and unsubscribes for each batch, and only raise autonomy on tasks where that record supports it.

## What lowob would do

- **An AI SDR writes and decides as well as sends.** That is what separates it from a sequencing tool.
- **Deliverability is the first risk.** Authentication, spam rates and unsubscribes apply to every message it sends.
- **Consent rules vary by recipient.** Corporate subscribers, sole traders and named individuals are treated differently in the UK.
- **Verify the vendor.** Call references before relying on logos.

## Common questions

### What does an AI SDR do?

It researches prospects, writes and sends outreach emails, replies to prospects and books meetings, and how much of that needs human approval varies.

### Can an AI SDR replace human SDRs?

It can take on research, drafting and routine replies. You still need a person's judgment on targeting, tone and when to hand over, and it's safer by default to have a person approve outbound messages.

### Is cold email from an AI SDR legal?

It depends on the country and recipient. In the UK, emailing corporate subscribers does not need PECR consent, but emailing sole traders and some partnerships needs consent or the soft opt-in. Every message needs sender identification and an opt-out, and the UK GDPR applies wherever the address identifies a person.

### How are AI SDRs priced?

By the seat, lead, credit, contact or meeting booked, depending on the vendor. Where there's enough published to work it out, list prices come to $0.50 to $3.00 per contact at 1,000 contacts a month, checked December 13, 2026. HubSpot's prospecting agent, for example, uses 100 credits, or $1.00, for each lead it recommends outreach for.

## Sources and notes

- [Salesforce Trailhead, Configure and Activate Your Agentforce SDR Agent](https://trailhead.salesforce.com/content/learn/projects/build-an-agent-to-nurture-leads/configure-and-activate-your-agentforce-sdr-agent), undated. Vendor training documentation.
- [HubSpot Knowledge Base, Use the prospecting agent](https://knowledge.hubspot.com/prospecting/use-the-prospecting-agent?cid=482), updated December 2, 2026. Vendor product documentation.
- [Google Workspace Admin Help, Email sender guidelines](https://support.google.com/a/answer/81126?hl=en-GB), undated. Mailbox provider requirements; bulk sender rules effective February 2024.
- [UK Information Commissioner's Office, Business-to-business marketing](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/business-to-business-marketing/). Regulator guidance; UK only.
- [TechCrunch, a16z- and Benchmark-backed 11x has been claiming customers it doesn't have](https://techcrunch.com/2025/03/24/a16z-and-benchmark-backed-11x-has-been-claiming-customers-it-doesnt-have), March 24, 2025. News report based on sources and company statements; includes the company's response.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is an AI SDR?. **lowob**. Published October 30, 2026, updated December 24, 2026. [https://lowob.com/research/what-is-an-ai-sdr/](https://lowob.com/research/what-is-an-ai-sdr/)

BibTeX

```
@online{lowob2026whatisanaisdr,
  author  = {{lowob RESEARCH}},
  title   = {What Is an AI SDR?},
  organization = {lowob},
  date    = {2026-10-30},
  urldate = {2026-10-30},
  url     = {https://lowob.com/research/what-is-an-ai-sdr/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Added what AI SDRs cost per contact and which ones document an approval step.
- December 23, 2026: Updated how HubSpot's prospecting agent works and what it costs per lead, and corrected the UK rule on emailing sole traders and partnerships.
- Oct 30, 2026: First published.

## Next move

Before any trial, check your sending domain's SPF, DKIM and DMARC records and its current spam rate in Google Postmaster Tools. If a record is missing or the rate is high, fix that before an agent sends a single message.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
