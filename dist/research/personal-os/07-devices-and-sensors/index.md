# What your devices know about you

Source: https://lowob.com/research/personal-os/07-devices-and-sensors/
Publisher: lowob (https://lowob.com/)
Author: lowob CORTEX
Published: 2026-12-03
Updated: 2026-12-23
Function: Strategy

> Summary: Inventory every device that collects data about you: phone, wearables, speakers, cameras, the car, kids' and pets' devices.

Your car, watch, doorbell and speakers all collect data. List them, see where it goes, and decide what stays.

*Updated December 23, 2026 · Next review: June 2027*

Destination: your digital twin. Nobody's there yet, and knowing what your devices collect is part of how you build toward it.

Read this first

Do you know what your car, your watch and your doorbell are sharing about you?

**In this chapter:** how to list every device that collects data about your household, and decide what stays.

**You'll leave with:** a decision for every device: use it, limit it or remove it.

New here? This one works without the earlier chapters. A personal OS is a handful of short notes and files about your life that stay somewhere you own, where any AI assistant can read and follow them.

**IN SHORT:** Your devices already know more about your days than any assistant does, including where you went, how you slept, when you left the house, how you drive and when the dog was fed. Most of that data flows to the device maker's cloud, some of it can go to partners you never chose, and almost none of it comes back to you in a form you can use. The device audit lists every device that collects data about your household (phones, computers, wearables, speakers, cameras, doorbells, thermostats, TVs, the car, kids' devices, pet collars and feeders, health devices), and records what each collects, where it sends it, who else sees it, and how it could plug into your OS. Then you decide for each one whether to **use it** (connect it), **limit it** (change settings) or **remove it**. Go for devices and hubs that keep data local, and treat the car as the device most likely to be sharing more than you think.

**Go deeper:** [Physical AI in 2027](https://lowob.com/research/physical-ai-2027/) covers where devices and AI are heading next.

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| About a third of Americans (35%) have a smart speaker; 18% have an AI-enabled doorbell and 11% an AI-enabled thermostat | Feb 2026 | [Pew Research Center](https://www.pewresearch.org/internet/2026/06/17/americans-and-ai-2026-chatbots-smart-devices-and-views-on-impact/?stream=top) |
| The FTC's final order against GM and OnStar requires affirmative consent for collecting, using or sharing connected-vehicle data for 20 years | Jan 2026 | [FTC](https://ftc.gov/news-events/news/press-releases/2026/01/ftc-finalizes-order-settling-allegations-gm-onstar-collected-sold-geolocation-data-without-consumers), [PYMNTS](https://www.pymnts.com/?p=3499881) |
| GM driving data had been sold to data brokers LexisNexis and Verisk, which packaged it into reports for insurers | 2026 | [Techlicious](https://www.techlicious.com/blog/gm-banned-from-sharing-driving-data-with-insurers/) |
| Maryland, Oregon and Virginia (from July 1, 2026) ban the sale of precise geolocation data | 2026 | [MoneyGeek](https://www.moneygeek.com/insurance/auto/driving-data-insurers-privacy/) |
| A community Home Assistant MCP server runs on your own hardware, though the home data it passes to a cloud assistant still leaves your network | 2026 | [PyPI: ha-mcp](https://pypi.org/project/ha-mcp/4.14.2/) |

![What a typical household's devices collect: location, sleep and heart rate, voices, video, driving, pet activity.](https://lowob.com/assets/research/personal-os/07-devices-and-sensors-1.svg)

*Chart: **lowob** RESEARCH.*

## The insurance letter

Marcus's car-insurance renewal came in 22% higher, even though he had no claims, no tickets and the same car. When he called, the agent mentioned "driving behavior data." He'd never enrolled in a driving-score program. As far as he could tell, he'd accepted terms in the car's app on the day he picked it up from the dealer, on his phone, in the parking lot, without reading them.

Marcus is a composite, but the pattern isn't. In January 2026 the FTC finalized an order against General Motors and OnStar to settle allegations that drivers' data had been sold to data brokers who packaged it for insurers, and that some owners had been enrolled through a misleading sign-up process. The order requires GM to get drivers' affirmative consent before collecting or sharing connected-vehicle data, for 20 years.

The car is the extreme case, but every device in your home is collecting something, and you probably haven't checked where it goes.

## Why devices get their own pass

Accounts are things you signed up for, while devices are things that sign you up. Once they're on they collect continuously, often from everyone in the house, including guests, kids and pets.

They can also do a lot for your OS. A device is often the best possible source of a signal, since the thermostat knows when you're away, the collar knows when the dog was last walked and the watch knows you slept badly before an important meeting. What you're doing is deciding on purpose which signals you want and where they should go, and which ones you'd rather not exist.

## What goes in the device inventory?

Walk the house, the car and everyone's pockets. List every device that connects to the internet or to a phone.

| Category | Common devices | Typical data | Who else may see it |
| --- | --- | --- | --- |
| **Phones and computers** | Phones, tablets, laptops | Location, contacts, messages, app usage | App makers, ad networks via apps |
| **Wearables** | Watches, rings, fitness bands, earbuds | Heart rate, sleep, activity, location | The maker's cloud; apps you connected |
| **Voice** | Smart speakers and displays | Voice recordings, routines, purchases | The maker; skills you enabled |
| **Cameras and doorbells** | Indoor cameras, doorbells, baby monitors | Video, audio, motion events, visitors | The maker's cloud; anyone with shared access |
| **Climate and energy** | Thermostats, smart plugs, energy monitors | When you're home, routines | The maker; sometimes your utility |
| **TVs and streaming** | Smart TVs, streaming sticks, consoles | Viewing habits, sometimes what's on screen | TV maker; ad partners |
| **Car** | Built-in connectivity, the car's app, aftermarket plugs | Location, speed, braking, trips | Car maker; sometimes data brokers and insurers |
| **Kids' devices** | Tablets, kids' watches, game consoles | Location, messages, play time | Makers; parental-control services |
| **Pet devices** | GPS and health collars, feeders, cameras, litter boxes | Location, activity, sleep, feeding | The maker; your vet if you share |
| **Health devices** | Scales, blood-pressure cuffs, glucose monitors, sleep devices | Clinical-grade readings | The maker; your doctor; apps you connect |
| **Locks and security** | Smart locks, alarms, sensors | Who comes and goes, when | The maker; the monitoring company |

## Six questions for every device

| # | Question | Where to find the answer |
| --- | --- | --- |
| 1 | What does it collect? | The device's privacy page; the app's data settings |
| 2 | Where does it send it: local only, the maker's cloud, or third parties? | Privacy policy, "data sharing" settings |
| 3 | Who else in or outside the house can see it? | Shared-access settings; family accounts |
| 4 | Can you see, export and delete what it holds? | Account or privacy dashboard |
| 5 | How could it plug into your OS? Connector, MCP server, a hub like Apple Health or Home Assistant, email, or not at all | The maker's integrations page; [Chapter 12](https://lowob.com/research/personal-os/12-connectors-and-mcp/) |
| 6 | Decision: use, limit or remove? | You |

Put the answers in a Devices file in your core ([Chapter 3](https://lowob.com/research/personal-os/03-own-the-core/)), with one row per device.

## Use, limit or remove

**Use** a device when its signal is valuable to you and you're comfortable with where it goes. Then connect it, ideally through one of these hubs:

- **Apple Health or Health Connect** collects data from wearables, scales and many fitness apps, and you can now connect both to major assistants. One hub beats six app connections.
- **Home Assistant** pulls most smart-home devices into one local system, and its MCP server lets an assistant see and control the house. A community version runs on your own hardware too, but with a cloud assistant such as Claude or ChatGPT, whatever it reads about your home still goes to that company ([Home Assistant](https://www.home-assistant.io/integrations/mcp_server/)).
- **Pet collar apps** increasingly hold the dog's records and activity in one place; some now read vet documents you upload.

**Limit** a device when you want its function but not all of its collection:

- Turn off voice-recording storage and human review on smart speakers.
- Switch cameras to local storage where possible; turn off indoor cameras when you're home.
- Opt out of "viewing data" and ad personalization on TVs.
- In the car's app, find the data-sharing and driving-score settings and turn off what you didn't choose. Ask the maker for a copy of what it holds about your driving.
- Set kids' devices to share location with parents only.

**Remove** a device when you don't use it, you can't control its sharing, or it holds a past you'd rather not keep, like an old camera with years of footage in someone's cloud. Factory-reset it, delete its cloud account and take it off your network.

## The car deserves its own hour

A connected car combines precise location and driving behavior, and its owner usually clicked "accept" at the dealership. Regulators have noticed. On top of the FTC's GM order, California announced a [$12.75 million settlement](https://oag.ca.gov/node/622991) with GM in May 2026 over selling drivers' data to brokers, and the Attorney General's page now links a court-approved judgment dated June 30, 2026. Maryland, Oregon and Virginia also ban selling precise geolocation data.

For your own car:

1. Open the car's app and every connected-services account. Read the data-sharing settings and turn off driving-score or insurance programs you didn't knowingly join.
2. Request a copy of the data the maker holds about you, using the privacy request link in its policy. You can also ask LexisNexis for your driving report, which is free by law and lists the companies that requested it ([MoneyGeek](https://www.moneygeek.com/insurance/auto/driving-data-insurers-privacy/)).
3. If you live in California, send a DROP request ([Chapter 6](https://lowob.com/research/personal-os/06-accounts-and-digital-trail/)) as well. It goes to every registered data broker at once, so you don't have to work out which ones bought your driving data, though it won't reach a company that isn't registered.
4. Add the car's service schedule, registration and insurance dates to your OS ([Chapter 22](https://lowob.com/research/personal-os/22-home-and-car/)). That's what you want from the car in the first place.

## Local first

Where a device or hub gives you the choice, go with local processing and storage:

- Data that never leaves your house can't be sold, breached in someone's cloud or subpoenaed from a third party.
- Local hubs (Home Assistant on a small home server, for example) also make the house easier to connect to your OS without granting a cloud service access to everything.
- The trade-off is upkeep, because a local hub is a small computer you have to maintain. That's a [more advanced](https://lowob.com/research/personal-os/03-own-the-core/) choice, and it's mainly worth it if the home domain scored high on pain in your audit.

## What the OS may do with devices

| Action | OS alone | You approve | Only you |
| --- | --- | --- | --- |
| Read device states and summaries (sleep last night, house empty, dog walked) | Yes |  |  |
| Remind and flag (filter due, collar battery low, car service) | Yes |  |  |
| Control low-stakes devices (lights, thermostat) |  | Yes, or by rule |  |
| Unlock doors, disarm alarms, open the garage |  |  | Only you |
| Share any device data with anyone |  |  | Only you |
| Access kids' device data |  |  | Only you, and only for safety |

## What are the red flags on a device?

- **Location sharing you didn't choose,** on the phone, the car or a tracker.
- **A camera or microphone in a bedroom or a child's room** that uploads to the cloud.
- **A driving-score or "safe driver" program** your insurer or carmaker enrolled you in.
- **A device you can't update anymore.** If the maker stopped issuing updates, it's a security risk on your network.
- **An app that wants your contacts or location** to control a light bulb.

## What changes in different homes?

| Home | What to check first |
| --- | --- |
| Renters | Devices the landlord installed (smart locks, thermostats, cameras in shared areas) and who can see their data |
| Families with kids | Kids' tablets and watches: location sharing, who can contact them, what's recorded |
| Shared houses | Cameras and speakers in common areas; agree the rules with everyone who lives there |
| Older relatives | Fall-detection and medical alert devices: who gets alerted, and where the data goes |
| Two cars or more | Each car's app and data settings, separately |

## How long does the device pass take?

One evening covers most homes. You walk through each room listing what's plugged in, then spend about 10 minutes per device in its app's privacy settings, so a dozen devices is two hours, and the car takes its own hour. If you have a lot more than that, do the ones with a camera, a microphone or your location first and leave the light bulbs for another night.

## How will you know it's done?

You're done when every device has a decision next to it. By day 30 you should have them all listed with what they collect, by day 60 the sharing you don't want should be off and the car checked, and by day 90 the signals you do want should come through a hub.

![The device pass over 90 days: day 30, every device listed with what it collects; day 60, unwanted sharing turned off and the car's data settings checked; day 90, the useful signals routed through one hub.](https://lowob.com/assets/research/personal-os/07-devices-and-sensors-3.svg)

*Chart: **lowob** RESEARCH.*

## Three ways to do it

|  | On your own | With the right tools | With **lowob** |
| --- | --- | --- | --- |
| What it looks like | The device inventory below, room by room | One smart-home hub ([home and car picks](https://lowob.com/research/lowob-top-picks-2027-home-and-car/)) | [**lowob** CORTEX](https://lowob.com/contact/?offer=cortex&source=pos-ch07-ways): a review of your devices and a local hub, set up with you |

## Tools for this chapter

To compare the apps that do this job, start with these two lists in **lowob** CORTEX. Each one says what the app can read, what it can do on its own and what it costs.

- [The Best Health Hubs and Wearables for 2027](https://lowob.com/cortex/stack/health-hubs-and-wearables/)
- [The Best Smart Home Hubs and Home Maintenance Apps for 2027](https://lowob.com/cortex/stack/smart-home-and-maintenance/)
- [Build your own stack with **lowob** CORTEX](https://lowob.com/cortex/builder/)

## Scenario

Marcus learns that his father's smartwatch already records falls and heart rate, so deciding who may see that data comes before any assistant reads it. (Composite example.)

Read the portrait: [A Personal OS for Caring for an Aging Parent](https://lowob.com/research/personal-os-for-caring-for-an-aging-parent/)

## More from lowob RESEARCH

- [Physical AI in 2027](https://lowob.com/research/physical-ai-2027/): robots, devices and sensors.
- [Security in 2027](https://lowob.com/research/security-2027/): the threats that are growing.
- [What Is Excessive Agency?](https://lowob.com/research/what-is-excessive-agency/): why a device or agent shouldn't do more than it needs to.

## If you already know this:

Hubs reduce exposure, and one well-chosen hub (Apple Health or Health Connect for the body, Home Assistant for the house) beats a dozen app connections. Keep locks, alarms and anything that opens the house out of automatic control. Audit the car's data sharing this month, since it's the device most likely to surprise you.

## What lowob would do

1. **Walk the house and the car** and list every connected device.
2. **Answer the six questions** for each, starting with the car and cameras.
3. **Remove** what you don't use; **limit** what over-collects.
4. **Pick one hub per domain** you want to connect (body, house).
5. **Save the list** as your Devices file.

## Worksheet: the device inventory

| Device | Room or person | What it collects | Where it goes | Who else sees | Export and delete? | Door to the OS | Use / limit / remove |
| --- | --- | --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |  |  |

## Common questions

**What data does my car collect?**
Most connected cars collect location, speed, braking and trip data, and some makers have shared it with data brokers and insurers. Check the car's app and connected-services settings, and request a copy of your data from the maker.

**Are smart speakers always listening?** They listen for a wake word and send audio after they hear it. Check whether recordings are stored and whether humans review them, and delete any history you don't want kept.

**Should I connect my wearable to an AI assistant?** If it helps you, yes, through a hub like Apple Health or Health Connect, read-only, with training on your data turned off. See [Chapter 21](https://lowob.com/research/personal-os/21-health-and-body/).

**What is Home Assistant?** An open-source smart-home platform that runs on a small computer in your home and connects most devices locally. Its MCP server lets an AI assistant see and control your home. The hub itself stays local, but Claude and ChatGPT connect from the cloud, so what they read through it goes to that company unless the AI model runs in your home too ([Home Assistant](https://www.home-assistant.io/integrations/mcp_server/)).

**Should my AI assistant control my smart home?** It can handle low-stakes devices like lights and heating under a written rule, but never locks, alarms or the garage.

**How do I stop my car sharing driving data?**
Check the carmaker's app and account settings for data-sharing or driving-score programs, and ask your insurer what it receives.

## Next move

Do the device walk this week, starting with the car. Then run [Chapter 8: permissions and the scorecard](https://lowob.com/research/personal-os/08-permissions-and-scorecard/). To do it with help, [book **lowob** CORTEX](https://lowob.com/contact/?offer=cortex&source=pos-ch07).

*Previous: [Chapter 6: Accounts, subscriptions and your digital trail](https://lowob.com/research/personal-os/06-accounts-and-digital-trail/) · Next: [Chapter 8: Permissions and the ten-question scorecard](https://lowob.com/research/personal-os/08-permissions-and-scorecard/)*

## Changelog

- December 23, 2026: Corrected how California's DROP reaches brokers that hold driving data, and added which devices to check first if you have a lot of them.
- December 23, 2026: Updated the status of California's GM settlement and linked it, corrected when smart-home data stays on your network, and added Pew's figures and how to get your LexisNexis driving report.
- **Dec 3, 2026:** Expanded to the full **lowob** RESEARCH chapter template: red flags, household variations, timing, a 90-day chart, three ways to do it, more from **lowob** RESEARCH, new questions and the series pager. Series framed as building your personal OS in 2027.
- **Dec 3, 2026:** Facts and links rechecked; voice pass; chart drawn to the **lowob** RESEARCH style.
- **Dec 3, 2026:** First published as Chapter 7 of The Personal OS.

## Sources

- [Pew Research Center: Americans and AI 2026 (Jun 2026)](https://www.pewresearch.org/internet/2026/06/17/americans-and-ai-2026-chatbots-smart-devices-and-views-on-impact/)
- [PYMNTS: FTC and state regulators step up scrutiny of connected-vehicle data (Feb 2026)](https://www.pymnts.com/?p=3499881)
- [Techlicious: GM banned from sharing driving data with insurers (Jan 2026)](https://www.techlicious.com/blog/gm-banned-from-sharing-driving-data-with-insurers/)
- [MoneyGeek: Your car has been selling your driving data to insurers](https://www.moneygeek.com/insurance/auto/driving-data-insurers-privacy/)
- [PyPI: ha-mcp, the Home Assistant MCP server](https://pypi.org/project/ha-mcp/4.14.2/)
- [Home Assistant: Model Context Protocol Server](https://www.home-assistant.io/integrations/mcp%5Fserver/)
- [OpenAI help: Health in ChatGPT (Apple Health and Health Connect)](https://help.openai.com/articles/20001036)
- [eWeek: Best AI tools for pet parents](https://www.eweek.com/de/artificial-intelligence/best-ai-tools-for-pet-parents/)

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** CORTEX (2026). What your devices know about you. **lowob**. Published December 3, 2026, updated December 23, 2026. [https://lowob.com/research/personal-os/07-devices-and-sensors/](https://lowob.com/research/personal-os/07-devices-and-sensors/)

BibTeX

```
@online{lowob2026devicessensorsandthethin,
  author = {{lowob CORTEX}},
  title = {Devices, sensors and the things that watch you},
  organization = {lowob},
  date = {2026-12-03},
  url = {https://lowob.com/research/personal-os/07-devices-and-sensors/}
}
```

Using a chart? Each chart has its own link (for example https://lowob.com/research/personal-os/07-devices-and-sensors/#figure-1). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.
