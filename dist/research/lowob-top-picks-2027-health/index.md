# lowob top picks for 2027: health data and wearables

Source: https://lowob.com/research/lowob-top-picks-2027-health/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-03
Updated: 2026-12-24
Function: Strategy

> Summary: Use Apple Health or Health Connect as your one hub, then ChatGPT Health or Claude read-only. What each one reads, and why HIPAA stops applying.

*Updated December 24, 2026 · Next review: June 2027*

*This piece is about organizing your information. It isn't medical advice. For anything about your health, talk to a qualified clinician.*

**IN SHORT:** Health is the most restricted domain in a personal OS, so the stack is deliberately small: one **hub** (Apple Health on iPhone, Health Connect on Android), one **assistant connection** if you want it, and **wearables** that write to the hub rather than to six separate apps. **ChatGPT Health** is the most complete assistant connection today, and **Claude** connects to both hubs in beta. Know the trade-off before you connect: records you move into a consumer AI tool leave HIPAA's protection.

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| Health in ChatGPT launched to US users on Free, Go, Plus and Pro plans, and Android with Health Connect followed on November 25 | Jul and Nov 2026 | [OpenAI](https://openai.com/index/health-in-chatgpt/), [Android Headlines](https://androidheadlines.com/2026/11/chatgpt-health-android-health-connect-rollout.html) |
| Claude connects to Apple Health and Android's Health Connect in beta for US Pro and Max subscribers | Jan 2026 | [Anthropic](https://www.anthropic.com/news/healthcare-life-sciences), [MacRumors](https://www.macrumors.com/2026/01/22/claude-ai-adds-apple-health-connectivity/) |
| Once records are connected to a consumer AI tool, they fall outside HIPAA | 2026 | [Paubox](https://www.paubox.com/blog/ai-agents-reaching-into-phi) |

## How the picks are made

Every pick is checked against the personal scorecard from [Chapter 8](https://lowob.com/research/personal-os/08-permissions-and-scorecard/) of Build Your Personal OS in 2027. Can you see exactly what it reads? Can you export your data? Can you keep it from training on your data? Does it act outward (send, pay, cancel, share) only with your approval? Does it keep personal and work apart? A tool that can act without asking *and* won't let you leave with your data doesn't make the list, however good the demo is.

There's an extra rule for this category, which is that the picks favor tools with a separate health area, training off by default, and clear controls over exactly which data types they read.

## What changed in 2026

Five major consumer health AI products launched between January and March 2026 ([IAPP](https://iapp.org/news/a/the-health-ai-agent-rush-five-products-in-three-months-and-the-privacy-questions-that-got-left-behind)). OpenAI rolled out Health in ChatGPT to US users on Free, Go, Plus and Pro plans in July ([Paubox](https://www.paubox.com/blog/chatgpt-health-launches-nationwide-but-medical-records-not-hipaa-protected)). The privacy gap became clear too: once a patient connects records to a consumer tool, the data is outside HIPAA ([Paubox](https://www.paubox.com/blog/ai-agents-reaching-into-phi)).

## The hub

**[Apple Health](https://lowob.com/cortex/tools/apple-health/) (top pick for iPhone) and [Health Connect](https://lowob.com/cortex/tools/health-connect/) (top pick for Android).** This is the one place your wearables, scales and fitness apps write to, and it's the door major assistants read from. Choose data types one by one when you connect.

## The assistant connection

**[ChatGPT Health](https://lowob.com/cortex/tools/chatgpt-health/) (top pick for completeness).** Connects Apple Health, Health Connect, supported US provider portals, One Medical and Function Health ([OpenAI help](https://help.openai.com/articles/20001036)). Health Connect arrived with the Android rollout on November 25, 2026 ([Android Headlines](https://androidheadlines.com/2026/11/chatgpt-health-android-health-connect-rollout.html)). OpenAI says the data you sync from connected accounts doesn't train its foundation models, but the conversations that refer to it can be used to improve its models, depending on your settings ([OpenAI's health privacy notice](https://openai.com/policies/health-privacy-policy/), updated November 19, 2026). So before you connect anything, turn off "Improve the model for everyone" in Settings, Data controls, which also covers anything you say about your health in an ordinary chat. Memories aren't created directly from synced data, but if memory is on, a chat that uses Health can create one ([OpenAI help](https://help.openai.com/en/articles/20001036-chatgpt-health-faq)), so turn memory off first if you don't want that. Use it to organize, track and prepare questions for appointments.

**[Claude](https://lowob.com/cortex/tools/claude/) (top pick if Claude is your main assistant).** Connects to Apple Health on iPhone and Health Connect on Android, in beta for US Pro and Max subscribers, with health-record connectors through HealthEx and Function also in beta. Anthropic says it doesn't use health data to train its models ([Anthropic](https://www.anthropic.com/news/healthcare-life-sciences)).

Whichever you use, keep it read-only, with selected data types and training off, and see a clinician for anything that matters. When a Washington Post reporter asked both assistants to grade his heart health from his Apple Health data in January 2026, ChatGPT's answer swung between an F and a B on the same question, while Claude gave a C without properly allowing for the limits of the watch data. His doctor dismissed the F ([MacRumors](https://www.macrumors.com/2026/01/27/chatgpt-apple-health-integration-flaws/)). It's one person's test, but it's a good reason not to ask for a grade.

## Wearables

**The one you'll wear (top pick).** Apple Watch, Oura, WHOOP and Garmin all write to the hubs, and OpenAI's own setup guide covers connecting WHOOP, Oura, Garmin, Strava and MyFitnessPal through Apple Health ([OpenAI help](https://help.openai.com/en/articles/20001036-what-is-chatgpt-health)). Pick for comfort and battery life, then connect through the hub.

## Records you keep

**Your restricted Health folder and medication list (top pick).** This means downloaded visit summaries and results, plus one medication table, and these matter more than any app.

## At a glance

| Pick | Role | What it reads | Keep in mind |
| --- | --- | --- | --- |
| Apple Health or Health Connect | The hub | Wearables and apps you allow | One hub, many sources |
| ChatGPT Health | Assistant connection | Hub plus supported records | Not covered by HIPAA once connected |
| Claude health connectors | Assistant connection | Apple Health, Health Connect and records, in beta | Paid US plans |
| The wearable you'll wear | Signals | Sleep, activity, heart rate | Choose for comfort |
| Restricted folder and medication list | Your records | Only what you file | The most useful health document |

![The health stack.](https://lowob.com/assets/research/top-picks-2027/lowob-top-picks-2027-health-1.svg)

*Chart: **lowob** RESEARCH.*

## How to set it up in your personal OS

1. Pick the hub on your phone and let devices write to it.
2. Create the restricted Health folder and your medication list.
3. If you connect an assistant, use its dedicated health area and choose data types one by one.
4. Keep health out of the general brief except appointment times.
5. Take questions to a clinician; let the OS prepare the page.

## What lowob would do

1. Choose your hub and connect wearables to it, and let the assistant read from the hub.
2. Create the restricted folder and medication list.
3. Connect an assistant only if it helps you organize, and keep it read-only, with selected types.
4. Bring anything worrying to a clinician.

*Reviews are editorial. Any future work with a vendor named here will be disclosed on the pick. Plans and features change often, so check the vendor's page before you connect anything.*

## Common questions

### Should I connect my health data to ChatGPT or Claude?

If it helps you organize and prepare for appointments, connect selected data types read-only through your hub, with training off, using the assistant's dedicated health area. Treat responses as organization. In a January 2026 Washington Post test, neither ChatGPT nor Claude graded a reporter's heart health reliably, and diagnosis belongs with your doctor. This is not medical advice.

### Is ChatGPT Health covered by HIPAA?

No. HIPAA covers providers, health plans and their business associates. Once you connect records to a consumer AI tool, the data falls outside HIPAA and is governed by the company's policy and any applicable state law. OpenAI says memories aren't created directly from data synced in Health, but chats that use it can create memories when memory is on, so read the policy before connecting.

### Which wearable is best for AI?

The one you'll actually wear. Apple Watch, Oura, WHOOP and Garmin all write to the hubs, so pick for comfort and battery life, then connect through Apple Health on iPhone or Health Connect on Android. The assistant reads from the hub rather than from six separate apps, so you choose data types in one place.

### Can Claude connect to Apple Health?

Yes, in beta, for US Pro and Max subscribers, and it connects to Health Connect on Android too, with health-record connectors also in beta. ChatGPT Health is the more complete connection today, covering Apple Health, Health Connect, supported US provider portals, One Medical and Function Health. Either way, connect read-only, choose data types one by one, and keep health out of your general brief except appointment times.

### What health records should I keep myself?

A restricted Health folder and one medication table. File downloaded visit summaries and results there; they matter more than any app. Before an appointment, let your personal OS prepare a page of questions, then take those questions to a qualified clinician. The folder stays yours whichever assistant or wearable you use.

## Next move

These picks are parts, and you're the one who assembles the system. Start with [Build Your Personal OS in 2027](https://lowob.com/research/personal-os/), build the core you own, then plug these in. To have it built with you, [book **lowob** CORTEX](https://lowob.com/contact/?offer=cortex&source=picks). It starts with a free one-hour consultation.

## Changelog

- December 24, 2026: Corrected how ChatGPT Health handles training: synced data isn't used, but conversations that refer to it can be unless you turn the setting off.
- December 23, 2026: Added the ChatGPT training setting to turn off as a precaution before connecting health data.
- December 23, 2026: Added Claude's Health Connect support on Android, ChatGPT Health's November Android rollout and when ChatGPT can create memories from health chats.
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
- [OpenAI: Health privacy notice (updated November 19, 2026)](https://openai.com/policies/health-privacy-policy/)
- [MacRumors: Claude adds Apple Health connectivity (Jan 2026)](https://www.macrumors.com/2026/01/22/claude-ai-adds-apple-health-connectivity/)
- [MacRumors: ChatGPT's Apple Health integration flaws (Jan 2026)](https://www.macrumors.com/2026/01/27/chatgpt-apple-health-integration-flaws/)

[Anthropic: Claude for healthcare and life sciences (Jan 2026)](https://www.anthropic.com/news/healthcare-life-sciences)

[Android Headlines: ChatGPT Health comes to Android with Health Connect (Nov 2026)](https://androidheadlines.com/2026/11/chatgpt-health-android-health-connect-rollout.html)

---

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). **lowob** top picks for 2027: health data and wearables. **lowob**. Published December 3, 2026, updated December 24, 2026. [https://lowob.com/research/lowob-top-picks-2027-health/](https://lowob.com/research/lowob-top-picks-2027-health/)

BibTeX

```
@online{lowob2026lowobtoppicksfor2027heal,
  author = {{lowob RESEARCH}},
  title = {lowob top picks for 2027: health data and wearables},
  organization = {lowob},
  date = {2026-12-03},
  url = {https://lowob.com/research/lowob-top-picks-2027-health/}
}
```

Using a chart? Each chart has its own link (for example https://lowob.com/research/lowob-top-picks-2027-health/#figure-1). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.
