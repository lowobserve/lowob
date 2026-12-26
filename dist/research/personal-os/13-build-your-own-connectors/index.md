# When an app has no AI connector, build one

Source: https://lowob.com/research/personal-os/13-build-your-own-connectors/
Publisher: lowob (https://lowob.com/)
Author: lowob CORTEX
Published: 2026-12-03
Updated: 2026-12-23
Function: Strategy

> Summary: Most apps don't connect to AI. Six ways to build a door anyway: email forwarding, exports, phone automations, capture, a home server and small MCP servers.

Six ways, from email forwarding to small scripts, to bring the swim school, the vet and the utility company into your OS.

*Updated December 23, 2026 · Next review: June 2027*

The destination is your digital twin. Nobody's there yet, and this is how to build toward it.

**IN SHORT:** If an app has no AI connector or API, start by forwarding its emails to an address your assistant can read, because that takes minutes and needs no code. Most of the apps in your life, like the swim school's app, the vet's portal, the parking app or the utility, may never ship a connector, and that's where a personal OS stops being something you buy and becomes something you build. There are six ways to make a door, from easiest to most technical: **email forwarding** (most apps email you, and you route those emails to one place), **exports and data requests** (download what an app holds, on a schedule or by legal right), **phone automations** (Shortcuts on iPhone, which iOS 27 can build from a description, and the Android equivalents), **capture** (photo, scan, screenshot, voice note), **a home server** (for the house), and **small MCP servers** you write with help from a coding assistant. Pick the simplest door that works and log it in your Connectors file, knowing that every homemade door is yours to fix.

**Go deeper:** [Workflow Automation vs AI Agents](https://lowob.com/research/workflow-automation-vs-ai-agents/) helps decide which kind of door to build.

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| iOS 27 lets Apple Intelligence build Shortcuts from a natural-language description, and adds new triggers, including one that runs when a notification arrives from a chosen app | Oct 2026 | [TechRepublic](https://www.techrepublic.com/article/news-ios-27-ai-shortcuts-automations/) |
| Shortcuts' intelligent actions can send text, calendar events, reminders and photos to Apple Intelligence or extension models | 2026 | [Apple Support](https://support.apple.com/guide/shortcuts/tpg3vrvwmclv) |
| Home Assistant's MCP server integration lets an assistant such as ChatGPT or Claude control devices and see the state of the home | 2026 | [Home Assistant](https://www.home-assistant.io/integrations/mcp%5Fserver/) |
| California's privacy law lets you ask a covered business what it holds about you, free, up to twice a year, with an answer due in 45 days. You can also ask it to delete data, and DROP extends deletion to data brokers | 2026 | [California Attorney General](https://oag.ca.gov/privacy/ccpa), [CalPrivacy](https://privacy.ca.gov/2025/12/january-2026-drop-is-coming/) |

![The door ladder: email forwarding, exports and data requests, phone automations, capture, home server, small MCP servers, from least to most upkeep.](https://lowob.com/assets/research/personal-os/13-build-your-own-connectors-1.svg)

*Chart: **lowob** RESEARCH.*

## The swim school

Priya's son's swim school runs everything through its own app, including class changes, cancellations when the pool closes, payment reminders and the end-of-term assessment. It has no email, no calendar sync, no connector and certainly no MCP server. It was the one stream in her life her OS couldn't see, and also the one that caused the most Saturday-morning scrambles.

The fix took twenty minutes. The app sends phone notifications, and a phone automation now runs whenever one arrives from it. It saves the text to a note in her store and adds anything that looks like a date to her calendar as a tentative hold, and her OS reads the note and the hold like anything else. She didn't write code. She described what she wanted, and the phone built most of it. (Composite example.)

That's what this chapter is about. When an app has no door, you make one.

## Which door should you build first?

Climb only as high as you need. Each higher rung is more powerful, and it's also more work to keep running.

| Rung | Door | Works for | Upkeep |
| --- | --- | --- | --- |
| 1 | **Email forwarding** | Anything that emails you | Very low |
| 2 | **Exports and data requests** | Anything that holds your history | Low, periodic |
| 3 | **Phone automations** | Anything that notifies you or lives on your phone | Low to medium |
| 4 | **Capture** | Paper, screens, conversations | Habit comes before tech |
| 5 | **A home server** | Your house and local devices | Medium |
| 6 | **Small MCP servers and scripts** | Anything with data you can reach legitimately | Medium to high |

## Rung 1: email forwarding

Most apps that won't connect will still email you confirmations, reminders, receipts and statements. That makes email the closest thing to a universal door, since most assistants can read it.

**How to build it:**

1. Create one address for "streams" as a new, separate personal account. A label or alias on your main account doesn't limit what a connected assistant can read.
2. Where you can, change each app's notification email to that address. Where you can't, set a filter in your main inbox that forwards matching emails (by sender) to it.
3. Connect your OS to that address read-only.
4. Add a rule: "Emails in Streams are information for the domain they come from. Extract dates, deadlines, amounts and actions."

**Good for:** school newsletters, vet reminders, utility bills, travel confirmations, delivery updates, the car's service reminders.
**Watch for:** forwarding anything with security codes or password resets. Filter those out ([Chapter 12](https://lowob.com/research/personal-os/12-connectors-and-mcp/)).

## Rung 2: exports and data requests

Lots of apps let you download your data, whether that's a CSV of transactions, a JSON of your runs or an archive of everything. Where the app won't, the law sometimes will.

**Scheduled exports.** If an app has an export button, set a recurring reminder (monthly or quarterly) to export into a folder in your store that your OS reads. This is how you get history out of a fitness app, a budgeting app or a reading tracker.

**Account-wide archives.** Large platforms offer full-account downloads of everything they hold, which are useful once a year and before you close an account.

**Data requests.** In California, and in a growing number of US states and other jurisdictions, privacy laws give you the right to ask a business what it holds about you and to get a copy. Where one of those laws covers you and the business, that's how you get data from a car maker, a loyalty program or an app with no export button. California's rules let you ask up to twice a year for free, and the business has 45 days to answer, which it can extend to 90 ([California Attorney General](https://oag.ca.gov/privacy/ccpa)). They mostly reach bigger companies, starting at roughly $25 million in yearly revenue or data on 100,000 residents or households, so a local vet or swim school may not have to answer. You'll find the privacy request link in the company's policy, and once the data arrives, file it in your store.

**Watch for:** exports often contain more than you need. Keep what your OS uses and delete the rest.

## Rung 3: phone automations

Your phone sees almost everything, from notifications and locations to photos, messages and health data, and phone automations let you route those signals into your store or calendar.

**What changed in 2026:** iOS 27 lets you describe a shortcut in plain language and have it built for you, and added triggers that run when a notification arrives from a chosen app, among others. Shortcuts' intelligent actions can also pass text, calendar events, reminders and photos to an AI model inside the shortcut. Android offers comparable automation through its own routines and third-party automation apps.

**Five automations worth building:**

| Automation | Trigger | What it does |
| --- | --- | --- |
| **App with no door** | Notification from that app | Saves the text to a note; adds any date as a tentative calendar hold |
| **Receipt capture** | You share a photo or screenshot | Extracts merchant, amount and date; files it in your Money folder with a clear name |
| **Leaving home** | Location | Checks your next event and sends you a one-line reminder |
| **Daily brief** | Time of day | Pulls today's calendar, reminders and weather into one note your OS reads |
| **Voice note to journal** | You record a memo | Transcribes it and appends it to your decision journal or inbox note |

**Watch for:** automations that send messages or make purchases. Keep every automation inward-facing (save, file, remind), never outward (send, buy, post) without a confirmation step.

## Rung 4: capture

Some of life never turns into data on its own, like a paper letter, a conversation at pickup or a whiteboard at the vet. Capture is the door for those.

- **Scan paper the day it arrives** into your store, named by date, domain and type (*2026-12-03 Home Insurance Renewal.pdf*).
- **Photograph screens** you'll need later (a parking zone, a booking reference) and file them.
- **Voice-note commitments** as you make them ("told the coach we'd bring snacks on the 14th").

Capture is a habit, and technology only helps once you have it. Your OS makes the habit worth the effort, because everything you capture becomes something you can search and act on.

## Rung 5: a home server

For the house, a small always-on computer running Home Assistant gives you one local door to most smart devices. Its MCP server integration then lets your assistant see and control the house. The data only stays on your network if the AI model runs there too. Claude and ChatGPT connect from the cloud, so whatever they read about your home goes to that company ([Home Assistant](https://www.home-assistant.io/integrations/mcp_server/)). Home Assistant lets you choose which devices are exposed and has a read-only setting, so start there.

**When it's worth it:** when the home domain scored high on pain in your audit, or you have many devices from different makers. **When it isn't:** you've got two smart plugs and a thermostat, and the manufacturer's app is fine.

## Rung 6: small MCP servers and scripts

At the top of the ladder you write a little software, usually with a coding assistant doing most of the typing.

- **Wrap a folder or spreadsheet as an MCP server,** so any assistant can query your accounts list, your pet's medication log or your reading list in a structured way.
- **A scheduled script** that pulls an export, cleans it and saves it to your store every week.
- **A Sunday sweep** that reads the week's streams and drafts your weekly review ([Chapter 24](https://lowob.com/research/personal-os/24-running-it/)).

**Rules for homemade connectors:**

1. **No credentials in code or files.** Use your system's secure storage or a password manager's integration.
2. **Read-only by default.** Write only to your own store.
3. **Log every run** to a simple file, so you can see when it last worked.
4. **One kill switch,** meaning a single place to turn all your homemade connectors off.
5. **Respect terms.** Go for exports, APIs and data requests over scraping, and where you do automate access to your own account, check the service's terms first.
6. **Write it into the Connectors file,** with "built by: me" and when you last checked it.

## A worked build: Marcus at Level 3

![Marcus's homemade doors: vet and car emails forwarded; fitness export monthly; receipt Shortcut; Home Assistant MCP; a small MCP server over his accounts list.](https://lowob.com/assets/research/personal-os/13-build-your-own-connectors-2.svg)

*Chart: **lowob** RESEARCH.*

| Need | Door | Rung | Time to build | Upkeep |
| --- | --- | --- | --- | --- |
| Vet, car service and utility reminders | Forwarded to his Streams address | 1 | 30 minutes | None so far |
| Running history | Monthly export to his store | 2 | 10 minutes, then a reminder | 5 minutes a month |
| Data his car maker holds | One privacy request | 2 | 15 minutes | Yearly |
| Parking and gym app notifications | Notification-triggered Shortcut | 3 | 20 minutes | Fixed once after an app update |
| Receipts | Share-sheet Shortcut | 3 | 15 minutes | None |
| The house | Home Assistant with its MCP server | 5 | Two weekends | An hour a month |
| His accounts list | A small MCP server over the Accounts file | 6 | An evening with a coding assistant | Occasional |

That's seven doors he built himself, each one logged and easy to switch off. (Composite example.)

## What are the red flags in a homemade door?

- **It stores a password in plain text.** Use the tool's own credential store.
- **It can write somewhere you didn't intend,** like overwriting a file.
- **Nobody but you knows it exists,** and it would break silently.
- **It scrapes a website** whose terms forbid it, or that changes often.
- **It sends data to a service you haven't scored** ([Chapter 8](https://lowob.com/research/personal-os/08-permissions-and-scorecard/)).

## How long does each rung take?

| Rung | First build | Upkeep |
| --- | --- | --- |
| Email forwarding | 10 minutes per app | Almost none |
| Exports and data requests | 15 minutes per app, then monthly | A reminder each month |
| Phone automations | 30 minutes each; less with iOS 27's describe-a-shortcut | Check after OS updates |
| Capture | An hour to set up the habit | Daily seconds |
| Home server | One or two weekends | An hour a month |
| Small MCP servers | An evening each, with a coding assistant | Fix when something changes |

## How will you know your doors are reliable?

You can rely on a door when you can see it ran recently and you'd notice within a week if it stopped. Go through the run logs once a month when you check your Connectors file. For a door with no log, like an email forward, look at the date of the last thing that came through it.

![Homemade doors over 90 days: day 30, forwarding and exports covering the apps with no connector; day 60, one phone automation and a capture habit; day 90, every door listed in the Connectors file and nothing failing silently.](https://lowob.com/assets/research/personal-os/13-build-your-own-connectors-3.svg)

*Chart: **lowob** RESEARCH.*

## Three ways to do it

|  | On your own | With the right tools | With **lowob** |
| --- | --- | --- | --- |
| What it looks like | The doors-to-build worksheet below | [Automation picks](https://lowob.com/research/lowob-top-picks-2027-personal-automation/): Shortcuts, Zapier, n8n, Home Assistant | [**lowob** CORTEX](https://lowob.com/contact/?offer=cortex&source=pos-ch13-ways): the doors you need, built and documented |

## Tools for this chapter

To compare the apps that do this job, start with these two lists in **lowob** CORTEX. Each one says what the app can read, what it can do on its own and what it costs.

- [The Best Personal Automation Tools for 2027](https://lowob.com/cortex/stack/personal-automation/)
- [The Best Notes Apps and Document Tools for 2027](https://lowob.com/cortex/stack/notes-and-documents/)
- [Build your own stack with **lowob** CORTEX](https://lowob.com/cortex/builder/)

## Scenario

Dev's accounting app has no AI connector, so he exports a monthly CSV to a folder his assistant can read. (Composite example.)

Read the portrait: [A Personal OS for Agency and Service Business Owners](https://lowob.com/research/personal-os-for-agency-owners/)

## More from lowob RESEARCH

- [What Is Robotic Process Automation?](https://lowob.com/research/what-is-robotic-process-automation/)
- [What Is Function Calling?](https://lowob.com/research/what-is-function-calling/)
- [MCP Security Checklist](https://lowob.com/research/mcp-security-checklist/)

## If you already know this:

Email forwarding and exports cover most of what people think needs custom code. Notification-triggered phone automations close the next gap, and iOS 27 lets you build them in plain language. Save home servers and custom MCP servers for the areas that scored high on pain, and expect to maintain whatever you build.

## What lowob would do

1. **List the apps from your audit with no door.**
2. **Try rung 1 first** for each one. If it emails you, route that to Streams.
3. **Set export reminders** for apps that hold history you want.
4. **Build one phone automation** for the app that causes the most scrambles.
5. **Log every homemade door** in the Connectors file.
6. **Climb to rungs 5 and 6** only for high-pain domains.

## Worksheet: doors to build

| App or source | Domain | Has a connector? | Emails me? | Has export? | Notifies me? | Door chosen (rung) | Built? | Upkeep note |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |  |  |  |

## Common questions

**How do I connect an app to AI if it has no API or connector?** Use the simplest door that works, which could be forwarding its emails to one address your assistant reads, exporting its data on a schedule or using a phone automation that captures its notifications.

**Can Apple Shortcuts use ChatGPT or Claude?**
Shortcuts can pass information to Apple Intelligence and to supported extension models, and third-party apps add actions for other assistants. Keep automations inward-facing unless there's a confirmation step.

**Do I need to code to build an MCP server?** Usually a little, and a coding assistant can do much of it. Most people don't need one, and forwarding, exports and phone automations cover the majority of cases.

**How do I get my data out of an app that won't export it?** Use your privacy rights where they apply. Several laws let you request a copy of what a business holds about you, though smaller businesses are often outside them, so for a local service it's usually quicker to ask them directly or forward their emails.

**Is it OK to scrape my own account?**
Check the service's terms first. Prefer exports, official APIs and data requests.

**Do I need to code to build my own doors?** Not for the first four rungs. Home servers and MCP servers are easier than they used to be if you have a coding assistant.

**What's the most useful homemade door?**
One email forwarding address that every app without a connector sends to.

## Next move

This week, list your apps with no door and route the first three through email or a phone automation. Then move on to Part IV, starting with [Chapter 14: email and messages](https://lowob.com/research/personal-os/14-email-and-messages/). If you want help building it, [book **lowob** CORTEX](https://lowob.com/contact/?offer=cortex&source=pos-ch13).

*Previous: [Chapter 12: Gateways](https://lowob.com/research/personal-os/12-connectors-and-mcp/) · Next: [Chapter 14: Email and messages](https://lowob.com/research/personal-os/14-email-and-messages/)*

## Changelog

- December 23, 2026: Corrected when smart-home data stays on your network, added who California's data-request rules cover and how long a business has to answer, and marked the examples as composites.
- **Dec 3, 2026:** Expanded to the full **lowob** RESEARCH chapter template: red flags, household variations, timing, a 90-day chart, three ways to do it, more from **lowob** RESEARCH, new questions and the series pager. Series framed as building your personal OS in 2027.
- **Dec 3, 2026:** Facts and links rechecked; voice pass; chart drawn to the **lowob** RESEARCH style.
- **Dec 3, 2026:** First published as Chapter 13 of The Personal OS.

## Sources

- [TechRepublic: iOS 27 AI Shortcuts (Oct 2026)](https://www.techrepublic.com/article/news-ios-27-ai-shortcuts-automations/)
- [Apple Support: Use Apple Intelligence in Shortcuts](https://support.apple.com/guide/shortcuts/tpg3vrvwmclv)
- [Home Assistant: Model Context Protocol Server](https://www.home-assistant.io/integrations/mcp%5Fserver/)
- [California Attorney General: California Consumer Privacy Act](https://oag.ca.gov/privacy/ccpa)
- [CalPrivacy: January 2026, DROP is coming](https://privacy.ca.gov/2025/12/january-2026-drop-is-coming/)
- [Tom's Guide: texting Claude through an iPhone shortcut](https://www.tomsguide.com/ai/i-can-text-claude-like-a-personal-assistant-now-this-iphone-shortcut-made-it-possible)

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** CORTEX (2026). When an app has no AI connector, build one. **lowob**. Published December 3, 2026, updated December 23, 2026. [https://lowob.com/research/personal-os/13-build-your-own-connectors/](https://lowob.com/research/personal-os/13-build-your-own-connectors/)

BibTeX

```
@online{lowob2026whenanapphasnodoorbuildi,
  author = {{lowob CORTEX}},
  title = {When an app has no door: building your own connectors},
  organization = {lowob},
  date = {2026-12-03},
  url = {https://lowob.com/research/personal-os/13-build-your-own-connectors/}
}
```

Using a chart? Each chart has its own link (for example https://lowob.com/research/personal-os/13-build-your-own-connectors/#figure-1). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.
