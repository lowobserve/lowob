# What Is Conversation Intelligence?

Source: https://lowob.com/research/what-is-conversation-intelligence/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-10-31
Updated: 2026-12-23
Function: Revenue

> Summary: Conversation intelligence software records, transcribes and analyzes sales calls. What it does, where recording consent and EU law limit it, how to choose.

Conversation intelligence is software that records, transcribes and analyzes sales calls and meetings. It flags things like competitor mentions, pricing questions and next steps, and gives managers material for coaching and deal reviews. Its limits are as much legal as technical, since recording needs the right consent, and in the EU, using voice or video to infer employees' emotions at work is prohibited, with narrow medical and safety exceptions.

## What conversation intelligence means

A sales team can hold hundreds of conversations a month, and most of what gets said never reaches the CRM. Conversation intelligence captures those calls and turns them into text you can search and structured signals.

The typical feature set has four parts. **Capture** means recording calls from a dialer or video meetings, and **transcription** turns that speech into text. **Detection** flags keywords, topics, questions and next steps, and **analysis** gives you dashboards that show trends across calls, such as how often a competitor comes up.

Salesforce's Trailhead module shows what this looks like. Recordings "undergo processing through our AI system for transcription and detection of insights", admins choose the keywords and dashboards show "how keywords are trending over time". Competitors are a keyword category, so a manager can see "which competitors are mentioned the most". Recordings can come from Salesforce's own dialer and Service Cloud Voice, and other recording systems connect through partners.

| Conversation intelligence is | It is not |
| --- | --- |
| A record of what was said on calls | A record of what was decided, until someone confirms it |
| A source for coaching and deal reviews | A substitute for a manager listening to key calls |
| A feed of signals into the CRM | The system of record for deals |
| Subject to recording consent law | Exempt because the call is business-to-business |

## Why it matters for a commercial team

The best evidence about a deal is in the conversation, because objections, pricing questions, named competitors and promised next steps all get said out loud before anyone types them. A tool that captures them narrows the gap between what the buyer said and what the forecast assumes.

The first constraints to sort out are the legal ones.

**Recording consent.** The rules vary by jurisdiction. California's Penal Code section 632 makes it an offense to record a confidential communication "without the consent of all parties", with a fine of up to USD 2,500 per violation. So if your team calls buyers across states and countries, you need a consent approach that meets the strictest rule it faces. [Gong's consent settings](https://help.gong.io/docs/call-recording-and-consent-settings) show how vendors handle this. With its consent page switched on, participants see that page before they join the meeting, and an audio prompt can announce the recording when they do. Only a Tech admin can change those settings, and they apply to every call.

**Emotion recognition.** Some tools score sentiment or emotion. Article 5(1)(f) of the EU AI Act prohibits AI systems used "to infer emotions of a natural person in the areas of workplace and education institutions", except for medical or safety reasons. [Lewis Silkin's summary](https://www.lewissilkin.com/insights/2025/02/17/understanding-the-eu-ai-acts-prohibited-practices-key-workplace-and-advertising-102k011) of the Commission's guidance says the ban covers emotions inferred from biometric data, such as voice or face, and it gives tracking call center employees' emotions as an example. Sentiment scored only from written text falls outside it. If you've got staff in the EU, check what any sentiment feature measures, what it measures it from, and about whom, and have counsel confirm where it falls.

**Accuracy.** The automatic insights are approximations, and Salesforce itself notes that detected next steps "can vary widely by language". Treat a next step the tool infers as a draft until someone commits to it.

In **lowob**'s view, the transcript is raw material. The useful step is pulling out the commitments, objections and decisions in a call, having the seller confirm them and writing them to the CRM and the decision record with an owner.

## How to evaluate a conversation intelligence tool

| Criterion | Question to ask |
| --- | --- |
| Capture coverage | Does it record the dialer, video platforms and in-person meetings you use? |
| Consent controls | Can it show consent pages, play prompts and handle refusals per region? |
| Detection | Can admins define keywords, competitors and topics, and check accuracy? |
| Language support | How well does it handle the languages your buyers speak? |
| CRM write-back | Do confirmed next steps and fields land in the CRM, with a person confirming? |
| Emotion features | Does scoring use voice, video or only the transcript, and can it be switched off where the law requires? |
| Retention and access | How long are recordings kept, and who can hear them? |

Start with one use, such as deal reviews on late-stage opportunities or onboarding new sellers, and measure whether the next steps the tool pulls out match what sellers confirm.

## What lowob would do

- **It captures what was said.** You still need a person to confirm what was decided.
- **Consent comes first.** Meet the strictest recording rule among the places you call.
- **Check emotion features in the EU.** Inferring employees' emotions from their voice or face at work is prohibited.
- **Write it back.** Confirmed commitments belong in the CRM and decision record.

## Common questions

### What is conversation intelligence software?

Conversation intelligence software records, transcribes and analyzes sales calls and meetings, and flags topics, keywords, competitors and next steps for sellers and managers.

### What is the difference between conversation intelligence and an AI notetaker?

A notetaker mainly gives you summaries of individual meetings, while conversation intelligence adds analysis across many calls, such as keyword trends and coaching.

### Is it legal to record sales calls?

It depends on where you and the other person are. Some jurisdictions, such as California for confidential communications, require the consent of all parties, so check every place you call.

### Can conversation intelligence detect emotions?

Some tools offer sentiment scoring. In the EU, AI systems that infer employees' emotions at work from biometric data, such as voice or face, are prohibited except for medical or safety reasons. Scoring based only on the transcript text falls outside that ban, according to Lewis Silkin's summary of the Commission's guidance.

## Sources and notes

- [Salesforce Trailhead, Find Out How Einstein Conversation Insights Works](https://trailhead.salesforce.com/content/learn/modules/einstein-call-coaching/optimize-sales-performance-with-einstein-call-coaching), undated. Vendor training documentation.
- [Gong Help Center, Call recording and consent settings](https://help.gong.io/docs/call-recording-and-consent-settings), undated. Vendor product documentation; not legal advice.
- [California Penal Code section 632, via Justia](https://law.justia.com/codes/california/code-pen/part-1/title-15/chapter-1-5/section-632), 2024 code. Statute text; applies to confidential communications.
- [European Commission AI Act Service Desk, Article 5: Prohibited AI practices](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-5). Official text.
- [Lewis Silkin, Understanding the EU AI Act's prohibited practices](https://www.lewissilkin.com/insights/2025/02/17/understanding-the-eu-ai-acts-prohibited-practices-key-workplace-and-advertising-102k011), February 17, 2025. Law firm summary of the Commission's guidelines.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is Conversation Intelligence?. **lowob**. Published October 31, 2026, updated December 23, 2026. [https://lowob.com/research/what-is-conversation-intelligence/](https://lowob.com/research/what-is-conversation-intelligence/)

BibTeX

```
@online{lowob2026whatisconversationintell,
  author  = {{lowob RESEARCH}},
  title   = {What Is Conversation Intelligence?},
  organization = {lowob},
  date    = {2026-10-31},
  urldate = {2026-10-31},
  url     = {https://lowob.com/research/what-is-conversation-intelligence/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected the EU rule on emotion recognition, which covers voice, face and other biometric data and not sentiment scored from text, and updated how Gong's consent settings work.
- Oct 31, 2026: First published.

## Next move

List every place your sellers call buyers from and into, and write down the recording consent rule for each one. Then check that your current call tool's consent setting meets the strictest.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
