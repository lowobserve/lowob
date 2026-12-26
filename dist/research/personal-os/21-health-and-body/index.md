# Your health data with AI: organized and private

Source: https://lowob.com/research/personal-os/21-health-and-body/
Publisher: lowob (https://lowob.com/)
Author: lowob CORTEX
Published: 2026-12-03
Updated: 2026-12-23
Function: Strategy

> Summary: Connect wearables to one hub, Apple Health or Health Connect, and share only the data types you need. The copy an AI tool holds falls outside HIPAA.

One timeline instead of five apps and questions ready before appointments, with the risks of connecting your records spelled out.

*Updated December 23, 2026 · Next review: June 2027*

*This chapter is about organizing your information. It isn't medical advice. For anything about your health, talk to a qualified clinician.*

**IN SHORT:** In 2026 most of the big AI assistants started offering to read your health data, from Apple Health and Health Connect to patient portals, wearables and lab results. The help is real, with one timeline instead of five apps, questions prepared before an appointment and refills that don't depend on memory. So are the risks. When you connect your records to a consumer AI tool, the copy it holds isn't protected by HIPAA, which covers your doctor and insurer but not the chatbot. A personal OS treats health as its most restricted domain, and the rule is to **organize, don't diagnose**. Use a **hub** (Apple Health or Health Connect) instead of many connections, keep records in a **restricted folder**, connect read-only with training off and memory off for health conversations, and bring everything to a clinician instead of acting on it alone.

**Go deeper:** [What Is AI Hallucination?](https://lowob.com/research/what-is-ai-hallucination/) explains why health answers need a clinician at the end.

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| OpenAI opened Health in ChatGPT to US users on Free, Go, Plus and Pro plans after a limited test that began in January, connecting Apple Health and supported medical records. Android with Health Connect followed on November 25 | Jul 23, 2026 | [OpenAI](https://openai.com/index/health-in-chatgpt/), [Paubox](https://www.paubox.com/blog/chatgpt-health-launches-nationwide-but-medical-records-not-hipaa-protected), [Android Headlines](https://androidheadlines.com/2026/11/chatgpt-health-android-health-connect-rollout.html) |
| Claude added Apple Health and Android's Health Connect in beta for US Pro and Max subscribers | Jan 2026 | [Anthropic](https://www.anthropic.com/news/healthcare-life-sciences), [MacRumors](https://www.macrumors.com/2026/01/22/claude-ai-adds-apple-health-connectivity/) |
| OpenAI, Anthropic, Amazon, Microsoft and Perplexity each launched a consumer health AI product between January and March 2026, and none of the five operates as a HIPAA-covered entity | Q1 2026 | [IAPP](https://iapp.org/news/a/the-health-ai-agent-rush-five-products-in-three-months-and-the-privacy-questions-that-got-left-behind) |
| Once you send records to an app that isn't working for your provider or health plan, HIPAA no longer protects that copy | 2026 | [HHS](https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/access-right-health-apps-apis/index.html), [Paubox](https://www.paubox.com/blog/ai-agents-reaching-into-phi) |
| At one large health system, which the law firm doesn't name, patients linking portal accounts to a consumer AI chatbot rose more than 7,000% from July to August 2026. No starting number is given | Nov 2026 | [Norton Rose Fulbright](https://www.nortonrosefulbright.com/en/insights/publications/2026/11/patients-are-plugging-their-charts-into-an-ai-chatbot-now-what) |
| A reporter gave ChatGPT ten years of Apple Watch data and it graded his heart health an F, which his doctor dismissed. Asked again, the grade swung between F and B | Jan 2026 | [MacRumors](https://www.macrumors.com/2026/01/27/chatgpt-apple-health-integration-flaws/) |

![The health domain: hub, restricted folder, appointments and medication list, with a clinician at the end of every question.](https://lowob.com/assets/research/personal-os/21-health-and-body-1.svg)

*Chart: **lowob** RESEARCH.*

## The appointment

Daniel manages his father's care from two states away, which means a cardiologist, a GP, a pharmacy, a list of six medications, and a portal Daniel can see with his father's permission. Before every appointment he used to spend an hour piecing together what had changed since the last one.

Now, the week before each appointment, his OS puts together a single page. It has what was said last time (from the visit summary in the restricted folder), medication changes since, the refill dates, three questions Daniel and his father wrote down over the month, and a note of anything unusual his father mentioned on the phone. It doesn't interpret anything. His father takes the page to the appointment, and the doctor reads it in two minutes. (Composite example.)

That's the pattern for this whole domain. The OS does the organizing, so the people who should be making the decisions can make them faster.

## Why health is different

- **The protections change when data moves.** HIPAA covers healthcare providers, health plans and their business associates. When you move your records into a consumer AI tool, the tool isn't covered by HIPAA. What protects you is the company's own policy, any state law that applies, and the FTC, whose Health Breach Notification Rule covers vendors of personal health records that fall outside HIPAA ([Norton Rose Fulbright](https://www.nortonrosefulbright.com/en/insights/publications/2026/11/patients-are-plugging-their-charts-into-an-ai-chatbot-now-what)).
- **The data is the most sensitive you have,** and it's about the future too: conditions, family history, prescriptions.
- **AI is not reliable enough to interpret it alone.** In a January 2026 test, ChatGPT graded the same reporter's heart health anywhere from an F to a B on the same Apple Watch data ([MacRumors](https://www.macrumors.com/2026/01/27/chatgpt-apple-health-integration-flaws/)). It's one person's test, but it's a good reason to leave interpreting results to a clinician.
- **Other people's health is in your life too:** parents you care for, children, a partner. Their information needs their agreement.

## Map: the health domain

| Source | Signals | Door |
| --- | --- | --- |
| **Wearables** (watch, ring, band) | Sleep, heart rate, activity | Into Apple Health or Health Connect |
| **Health devices** (scale, blood-pressure cuff, glucose monitor) | Readings | Into the hub, or the device app |
| **Hub** (Apple Health or Health Connect) | Everything above, in one place | Read-only connection to your assistant, selected data types only |
| **Patient portals** | Visit summaries, results, messages | Downloaded PDFs into the restricted folder; portal connectors only if you choose |
| **Pharmacy** | Refill dates, prescriptions | Reminder emails; your medication list |
| **Insurance** | Claims, explanations of benefits | Email; restricted folder |
| **Appointments** | Dates, prep instructions | Calendar |
| **Care for others** | Their appointments and medications | Separate restricted section, with their agreement |

## The rules (write all of these down)

1. **Organize, don't diagnose.** The OS summarizes, tracks, reminds and prepares questions. It doesn't interpret symptoms or results as advice.
2. **Hub first.** Connect one hub with selected data types. Skip connecting every app.
3. **Restricted folder.** Keep health documents somewhere your assistant isn't connected to, such as a separate account or an offline folder, and share single files when a task needs them.
4. **Read-only.** The OS never writes to your records, and nothing goes to a provider until you've approved it.
5. **Training off; memory off for health.** Check your assistant's settings. ChatGPT, for example, says memories aren't created directly from data synced in its Health area, but a chat that uses that data can create one when memory is on ([OpenAI](https://help.openai.com/en/articles/20001036-chatgpt-health-faq)). Confirm the equivalent for whatever you use, and use a temporary or no-memory mode for health conversations elsewhere.
6. **Firewall.** Health data never enters a work account.
7. **Others' health only with agreement,** in its own restricted section.
8. **Anything worrying goes to a clinician.** The brief can say "worth mentioning to your doctor"; it never says "this means."

## What runs daily, weekly and yearly?

| When | What the OS prepares |
| --- | --- |
| Daily | Medication reminders; appointment prep instructions the day before |
| Before appointments | One page: last visit summary, changes since, medications, your questions |
| After appointments | Summary filed; follow-ups and next appointment on the calendar; questions answered noted |
| Monthly | Refill dates; a plain trend view from your hub if you want one (no interpretation) |
| Yearly | Checkups and screenings you've told it to track; insurance renewal and documents |

**Your medication list.** It's one table in the restricted folder with the medication, dose, schedule, prescriber, pharmacy and refill date. It's one of the most useful health documents to have ready, for you and for anyone who may need it in an emergency.

## Choosing a health assistant or feature

Score any health tool on [the ten questions](https://lowob.com/research/personal-os/08-permissions-and-scorecard/), and add three of its own:

| Extra question | Pass if |
| --- | --- |
| Is health data kept separate from general chat and memory? | Yes, with its own area and controls |
| Can you choose exactly which data types it reads? | Yes |
| Does it make clear it's not a substitute for a clinician? | Yes, and it suggests professional care for anything serious |

Remember the HIPAA point. When a tool says it's "secure" or "private", that's a promise under its own policy, and health-privacy law doesn't guarantee it there.

## How much of this could a twin take over?

Keep health out of autonomy entirely, apart from reminders and paperwork. The prediction log can help with logistics ("which appointment slot would I choose?"), but never with health judgments.

## What may the OS do on its own here?

| Action | OS alone | You approve | Only you |
| --- | --- | --- | --- |
| Medication and appointment reminders | Yes |  |  |
| Read hub data types you selected | Yes |  |  |
| Read the restricted folder |  | Per task |  |
| Prepare appointment pages and question lists | Yes, when granted access |  |  |
| Send a message or refill request to a provider |  | Yes |  |
| Interpret symptoms or results as advice |  |  | Never; ask a clinician |
| Book appointments, share any health information with anyone else |  |  | Only you |
| Others' health information |  |  | Only with their agreement |

## How do you build it this weekend?

You'll need about an hour, and most of it goes on deciding what not to connect.

1. **Choose one hub:** Apple Health or Health Connect on your phone. Let your wearables write to it; don't connect each one separately to an assistant.
2. **Create the restricted folder** somewhere your assistant isn't connected to, such as a separate account or an offline folder, with access limited to you. Health documents live there, and you share single files when a task needs one.
3. **Write the medication list:** medication, dose, schedule, prescriber, pharmacy, refill date. Print a copy for your wallet.
4. **Decide on the assistant connection deliberately.** If you connect health data to an assistant, use its dedicated health area, choose exactly which data types it reads, and remember that once it's connected, the data sits outside HIPAA's protections.
5. **Put appointments and refill dates on the calendar,** with prep reminders the day before.
6. **Write the health rules:** organize and remind, never interpret; anything that worries you goes to a clinician.

![The one-page appointment prep: last visit, what's changed since, current medications, and your questions.](https://lowob.com/assets/research/personal-os/21-health-and-body-2.svg)

*Chart: **lowob** RESEARCH.*

> **The appointment prep prompt:** "From the health files I've shared for this task only: give me one page for tomorrow's appointment with the last visit's summary, anything that's changed since (symptoms I noted, medication changes), my current medication list, and the questions I've saved. Don't interpret test results or suggest diagnoses."

**After 30 days, good looks like this:** your wearables write to one hub, the restricted folder is set up and your medication list is written. By day 60 you'd want a printed copy of the list and a prep page before each appointment, and by day 90 no health data should sit outside the restricted folder or the hub you chose.

## What are the red flags in a health setup?

- **Health data in your general chat or memory.** Use a dedicated health area, or keep it out.
- **An assistant interpreting results.** It organizes and prepares questions; a clinician interprets.
- **Every wearable connected separately.** One hub on your phone.
- **Records connected to a consumer tool** without realizing they fall outside HIPAA once connected.
- **Someone else's health information** (a parent's, a child's) without their agreement.

## What changes for different situations?

| Situation | Change |
| --- | --- |
| A chronic condition | The medication list and appointment prep matter most; trends only if your clinician wants them |
| Pregnancy or a new baby | Appointment prep and a question list; no interpretation |
| Caring for a parent | Their restricted folder, their agreement, and a printed medication list |
| Athletes | Training data can stay in the training app; keep medical records separate |
| Mental health care | Keep therapy notes out of any assistant; appointments only |

## How will you know it's working?

![Health over 90 days: day 30, one hub and the restricted folder; day 60, a printed medication list and a prep page before each appointment; day 90, no health data outside the restricted folder or the hub.](https://lowob.com/assets/research/personal-os/21-health-and-body-3.svg)

*Chart: **lowob** RESEARCH.*

## What objections come up?

**"I don't want any AI near my health information."** That's a reasonable choice, and the hub, the restricted folder and the medication list all work without any assistant.

**"My doctor's portal is enough."** It may be, if you have one doctor. Once there are several providers, a pharmacy and a wearable, the portal only sees its own slice.

**"Won't the AI tell me something wrong?"** It can, which is why the OS sticks to organizing and preparing questions, and a clinician answers them.

## Three ways to do it

|  | On your own | With the right tools | With **lowob** |
| --- | --- | --- | --- |
| What it looks like | The medication list worksheet | [Health picks](https://lowob.com/research/lowob-top-picks-2027-health/): Apple Health or Health Connect as the hub | [**lowob** CORTEX](https://lowob.com/contact/?offer=cortex&source=pos-ch21-ways): the hub, the restricted folder and the prep routine, set up with you |

## Tools for this chapter

To compare the apps that do this job, start with these two lists in **lowob** CORTEX. Each one says what the app can read, what it can do on its own and what it costs.

- [The Best Health Hubs and Wearables for 2027](https://lowob.com/cortex/stack/health-hubs-and-wearables/)
- [The Best Password Managers and Data Removal Services for 2027](https://lowob.com/cortex/stack/passwords-and-privacy/)
- [Build your own stack with **lowob** CORTEX](https://lowob.com/cortex/builder/)

## Scenario

Before each of his father's appointments, Marcus gets a one-page brief of medications and questions to hand to the doctor. (Composite example.)

Read the portrait: [A Personal OS for Caring for an Aging Parent](https://lowob.com/research/personal-os-for-caring-for-an-aging-parent/)

## More from lowob RESEARCH

- [What Is AI Hallucination?](https://lowob.com/research/what-is-ai-hallucination/)
- [What Is Zero Data Retention?](https://lowob.com/research/what-is-zero-data-retention/)
- [The Build Order for Healthcare and Life Sciences](https://lowob.com/research/the-build-order-for-healthcare-and-life-sciences/): the company side.

## If you already know this:

Use one hub with selected data types, read-only, with training off and memory off for health, plus a restricted folder and a medication list. The OS prepares the appointment page and a clinician decides. And remember that connecting records to a consumer tool takes them outside HIPAA.

## What lowob would do

1. **Write the eight rules** into your Rules file.
2. **Create the restricted Health folder** and your medication list.
3. **Choose your hub** and connect selected data types only, read-only.
4. **Check training and memory settings** for health in your assistant.
5. **Before your next appointment,** have the OS prepare the one-page summary.

## Worksheet: medication list

| Medication | Dose | Schedule | Prescriber | Pharmacy | Next refill |
| --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |

## Common questions

**Should I connect Apple Health to ChatGPT or Claude?**
If it helps you organize and prepare for appointments, connect selected data types read-only, with training off and health kept separate from general memory. Treat what it says as organization. Diagnosis belongs with your doctor.

**Is ChatGPT Health HIPAA compliant?** HIPAA doesn't apply to it. The law covers providers, health plans and their business associates, so when you connect your own records to a consumer AI tool, that data is governed by the company's policy, any state law and the FTC's rules for health apps.

**Can AI read my medical records?** Yes, some assistants can. ChatGPT connects to supported US patient portals, and Claude has health-record connectors in beta. Keep downloaded records in a restricted folder, grant access per task, and bring anything that concerns you to a clinician.

**Can AI help me manage a parent's care?**
It can organize appointments, medications and questions, with your parent's agreement, in a separate restricted section. Decisions stay with them and their clinicians.

**Is it safe to connect my medical records to ChatGPT or Claude?** It's a trade-off, because the copy you connect falls outside HIPAA on both. ChatGPT has a dedicated Health area, and Claude uses health connectors that are still in beta. Read the terms first, turn training and memory off, and choose data types one by one.

**Can AI help me prepare for a doctor's appointment?**
Yes. A one-page prep from your own records and questions is the best use.

## Next move

Make your medication list and restricted folder this week, then read [Chapter 22: home and car](https://lowob.com/research/personal-os/22-home-and-car/). To set it up with help, [book **lowob** CORTEX](https://lowob.com/contact/?offer=cortex&source=pos-ch21).

*Previous: [Chapter 20: Pets](https://lowob.com/research/personal-os/20-pets/) · Next: [Chapter 22: Home and car](https://lowob.com/research/personal-os/22-home-and-car/)*

## Changelog

- December 23, 2026: Clarified when Health in ChatGPT opened to US users, where the restricted folder should live and what may be sent to a provider.
- December 23, 2026: Named the five health AI launches, corrected how Claude and ChatGPT handle health data and memory, added the HHS and FTC position, described the Apple Watch test accurately and marked the examples as composites.
- **Dec 3, 2026:** Expanded to the full **lowob** RESEARCH chapter template: red flags, household variations, timing, a 90-day chart, three ways to do it, more from **lowob** RESEARCH, new questions and the series pager. Series framed as building your personal OS in 2027.
- **Dec 3, 2026:** Added "Build it this weekend" with a step-by-step build, a ready-to-use prompt and 30-day targets; added a chart; facts rechecked.
- **Dec 3, 2026:** First published as Chapter 21 of The Personal OS.

## Sources

- [Paubox: ChatGPT Health launches nationwide, but medical records not HIPAA protected (Jul 2026)](https://www.paubox.com/blog/chatgpt-health-launches-nationwide-but-medical-records-not-hipaa-protected)
- [Paubox: AI agents reaching into PHI (2026)](https://www.paubox.com/blog/ai-agents-reaching-into-phi)
- [MacRumors: Claude adds Apple Health connectivity (Jan 2026)](https://www.macrumors.com/2026/01/22/claude-ai-adds-apple-health-connectivity/)
- [IAPP: The health AI agent rush (2026)](https://iapp.org/news/a/the-health-ai-agent-rush-five-products-in-three-months-and-the-privacy-questions-that-got-left-behind)
- [Norton Rose Fulbright: Patients are plugging their charts into an AI chatbot (Nov 2026)](https://www.nortonrosefulbright.com/en/insights/publications/2026/11/patients-are-plugging-their-charts-into-an-ai-chatbot-now-what)
- [MacRumors: ChatGPT's Apple Health integration flaws (Jan 2026)](https://www.macrumors.com/2026/01/27/chatgpt-apple-health-integration-flaws/)
- [OpenAI help: ChatGPT Health FAQ](https://help.openai.com/en/articles/20001036-chatgpt-health-faq)
- [HHS: HIPAA, health apps and the right of access](https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/access-right-health-apps-apis/index.html)
- [OpenAI: Health in ChatGPT](https://openai.com/index/health-in-chatgpt/)
- [Anthropic: Claude for healthcare and life sciences (Jan 2026)](https://www.anthropic.com/news/healthcare-life-sciences)

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** CORTEX (2026). Your health data with AI: organized and private. **lowob**. Published December 3, 2026, updated December 23, 2026. [https://lowob.com/research/personal-os/21-health-and-body/](https://lowob.com/research/personal-os/21-health-and-body/)

BibTeX

```
@online{lowob2026healthandbodydataorganiz,
  author = {{lowob CORTEX}},
  title = {Health and body data: organizing, not diagnosing},
  organization = {lowob},
  date = {2026-12-03},
  url = {https://lowob.com/research/personal-os/21-health-and-body/}
}
```

Using a chart? Each chart has its own link (for example https://lowob.com/research/personal-os/21-health-and-body/#figure-1). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.
