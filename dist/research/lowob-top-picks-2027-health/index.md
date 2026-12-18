# lowob top picks for 2027: health data and wearables

Source: https://lowob.com/research/lowob-top-picks-2027-health/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-03
Updated: 2026-12-14
Function: Strategy

> Summary: The lowob 2027 picks for health data in a personal OS: the hub, the assistants that connect to it, the wearables that feed it, and the privacy trade-offs.

*Updated December 14, 2026 · Next review: June 2027*

*This piece is about organizing your information. It isn't medical advice. For anything about your health, talk to a qualified clinician.*

<section id="answer">

**IN SHORT:** Health is the most restricted domain in a personal OS, so the stack is deliberately small: one **hub** (Apple Health on iPhone, Health Connect on Android), one **assistant connection** if you want it, and **wearables** that write to the hub rather than to six separate apps. **ChatGPT Health** is the most complete assistant connection today; **Claude** connects to Apple Health in beta. Know the trade-off before you connect: records you move into a consumer AI tool leave HIPAA's protection.

</section>

## Key facts

| Fact | As of | Source |
|---|---|---|
| Health in ChatGPT launched to US users on Free, Go, Plus and Pro plans | Jul 2026 | [OpenAI](https://openai.com/index/health-in-chatgpt/) |
| Claude connects to Apple Health in beta for US Pro and Max subscribers | Jan 2026 | [MacRumors](https://www.macrumors.com/2026/01/22/claude-ai-adds-apple-health-connectivity/) |
| Once records are connected to a consumer AI tool, they fall outside HIPAA | 2026 | [Paubox](https://www.paubox.com/blog/ai-agents-reaching-into-phi) |

## How the picks are made

Every pick passes the personal scorecard from [Chapter 8](https://lowob.com/research/personal-os/08-permissions-and-scorecard/) of Build Your Personal OS in 2027. Can you see exactly what it reads? Can you export your data? Can you keep it from training on your data? Does it act outward (send, pay, cancel, share) only with your approval? Does it keep personal and work apart? A tool that can act without asking *and* won't let you leave with your data doesn't make the list, however good the demo is.

*Extra rule for this category:* the picks favor tools with a separate health area, training off by default, and clear controls over exactly which data types they read.

## What changed in 2026

Five major consumer health AI products launched between January and March 2026 ([IAPP](https://iapp.org/news/a/the-health-ai-agent-rush-five-products-in-three-months-and-the-privacy-questions-that-got-left-behind)). OpenAI rolled out Health in ChatGPT to US users on Free, Go, Plus and Pro plans in July ([Paubox](https://www.paubox.com/blog/chatgpt-health-launches-nationwide-but-medical-records-not-hipaa-protected)). And the privacy gap became clear: once a patient connects records to a consumer tool, the data is outside HIPAA ([Paubox](https://www.paubox.com/blog/ai-agents-reaching-into-phi)).

## The hub

**[Apple Health](https://lowob.com/cortex/tools/apple-health/) (top pick for iPhone) and Health Connect (top pick for Android).** One place where wearables, scales and fitness apps write, and the door major assistants read from. Choose data types one by one when you connect.

## The assistant connection

**[ChatGPT Health](https://lowob.com/cortex/tools/chatgpt-health/) (top pick for completeness).** Connects Apple Health, Health Connect, supported US provider portals, One Medical and Function Health ([OpenAI help](https://help.openai.com/articles/20001036)). OpenAI says memories aren't created directly from data synced in Health ([OpenAI help](https://help.openai.com/en/articles/20001036-chatgpt-health-faq)). Use it to organize, track and prepare questions for appointments.

**[Claude](https://lowob.com/cortex/tools/claude/) (top pick if Claude is your main assistant).** Connects to Apple Health in beta for US Pro and Max subscribers, with health-record connectors also in beta ([MacRumors](https://www.macrumors.com/2026/01/22/claude-ai-adds-apple-health-connectivity/)).

Whichever you use: read-only, selected data types, training off, and a clinician for anything that matters. Early tests of assistants reading years of wearable data were not encouraging ([MacRumors](https://www.macrumors.com/2026/01/27/chatgpt-apple-health-integration-flaws/)).

## Wearables

**The one you'll wear (top pick).** Apple Watch, Oura, WHOOP and Garmin all write to the hubs; OpenAI's own setup guide covers connecting WHOOP, Oura, Garmin, Strava and MyFitnessPal through Apple Health ([OpenAI help](https://help.openai.com/en/articles/20001036-what-is-chatgpt-health)). Pick for comfort and battery life, then connect through the hub.

## Records you keep

**Your restricted Health folder and medication list (top pick).** Downloaded visit summaries and results, and one medication table. These matter more than any app.

## At a glance

| Pick | Role | What it reads | Keep in mind |
|---|---|---|---|
| Apple Health or Health Connect | The hub | Wearables and apps you allow | One hub, many sources |
| ChatGPT Health | Assistant connection | Hub plus supported records | Not covered by HIPAA once connected |
| Claude health connectors | Assistant connection | Apple Health and records, in beta | Paid US plans |
| The wearable you'll wear | Signals | Sleep, activity, heart rate | Choose for comfort |
| Restricted folder and medication list | Your records | Only what you file | The most useful health document |

![The health stack.](https://lowob.com/assets/research/top-picks-2027/lowob-top-picks-2027-health-1.svg)

*Chart: **lowob** RESEARCH.* [Link to this chart](#figure-1)

## How to set it up in your personal OS

1. Pick the hub on your phone and let devices write to it.
2. Create the restricted Health folder and your medication list.
3. If you connect an assistant, use its dedicated health area and choose data types one by one.
4. Keep health out of the general brief except appointment times.
5. Take questions to a clinician; let the OS prepare the page.

## What **lowob** would do

1. Choose your hub and connect wearables to it. The assistant reads from the hub.
2. Create the restricted folder and medication list.
3. Connect an assistant only if it helps you organize; read-only, selected types.
4. Bring anything worrying to a clinician.

*Reviews are editorial. Any future work with a vendor named here will be disclosed on the pick. Prices are dated and change often; check the vendor's page before you buy.*

## Common questions

### Should I connect my health data to ChatGPT or Claude?

If it helps you organize and prepare for appointments, connect selected data types read-only through your hub, with training off, using the assistant's dedicated health area. Treat responses as organization. Early tests of assistants reading years of wearable data were not encouraging, and diagnosis belongs with your doctor. This is not medical advice.

### Is ChatGPT Health covered by HIPAA?

No. HIPAA covers providers, health plans and their business associates. Once you connect records to a consumer AI tool, the data falls outside HIPAA and is governed by the company's policy and any applicable state law. OpenAI says memories aren't created directly from data synced in Health, but read the policy before connecting.

### Which wearable is best for AI?

The one you'll actually wear. Apple Watch, Oura, WHOOP and Garmin all write to the hubs, so pick for comfort and battery life, then connect through Apple Health on iPhone or Health Connect on Android. The assistant reads from the hub rather than from six separate apps, so you choose data types in one place.

### Can Claude connect to Apple Health?

Yes, in beta, for US Pro and Max subscribers, with health-record connectors also in beta. ChatGPT Health is the more complete connection today, covering Apple Health, Health Connect, supported US provider portals, One Medical and Function Health. Either way, connect read-only, choose data types one by one, and keep health out of your general brief except appointment times.

### What health records should I keep myself?

A restricted Health folder and one medication table. File downloaded visit summaries and results there; they matter more than any app. Before an appointment, let your personal OS prepare a page of questions, then take those questions to a qualified clinician. The folder stays yours whichever assistant or wearable you use.

## Next move

Picks are parts. You assemble the system. Start with [Build Your Personal OS in 2027](https://lowob.com/research/personal-os/), build the core you own, then plug these in. To have it built with you, [book **lowob** CORTEX](https://lowob.com/contact/?offer=cortex&source=picks). It starts with a free one-hour consultation.

## Changelog

- **Dec 14, 2026:** Common questions expanded to five, answered from this page, with FAQ structured data.

- **Dec 3, 2026:** Added key facts, an at-a-glance table, a setup guide and a chart; facts rechecked.
- **Dec 3, 2026:** First published.

## Sources

- [IAPP: The health AI agent rush (2026)](https://iapp.org/news/a/the-health-ai-agent-rush-five-products-in-three-months-and-the-privacy-questions-that-got-left-behind)
- [Paubox: ChatGPT Health launches nationwide (Jul 2026)](https://www.paubox.com/blog/chatgpt-health-launches-nationwide-but-medical-records-not-hipaa-protected)
- [Paubox: AI agents reaching into PHI](https://www.paubox.com/blog/ai-agents-reaching-into-phi)
- [OpenAI help: Health in ChatGPT](https://help.openai.com/articles/20001036)
- [OpenAI help: ChatGPT Health FAQ](https://help.openai.com/en/articles/20001036-chatgpt-health-faq)
- [OpenAI help: What is ChatGPT Health](https://help.openai.com/en/articles/20001036-what-is-chatgpt-health)
- [MacRumors: Claude adds Apple Health connectivity (Jan 2026)](https://www.macrumors.com/2026/01/22/claude-ai-adds-apple-health-connectivity/)
- [MacRumors: ChatGPT's Apple Health integration flaws (Jan 2026)](https://www.macrumors.com/2026/01/27/chatgpt-apple-health-integration-flaws/)

---
