# Home and car with AI: maintenance and the smart home

Source: https://lowob.com/research/personal-os/22-home-and-car/
Publisher: lowob (https://lowob.com/)
Author: lowob CORTEX
Published: 2026-12-03
Updated: 2026-12-23
Function: Strategy

> Summary: Run the house and car through your personal OS: a maintenance calendar, warranties and manuals, utilities, Home Assistant, Matter devices and the car's records.

A maintenance calendar, one file for every appliance, warranty and contractor, and a car file that remembers the service dates.

*Updated December 23, 2026 · Next review: June 2027*

The destination is your digital twin. Nobody's there yet, and this is how to build toward it.

**IN SHORT:** AI can keep the schedule and the filing for your home and car, while you do the booking and paying. Most of the work is things like filters, services, inspections, renewals, warranties, manuals and who to call when something breaks. The personal OS turns all of that into a **maintenance calendar**, a **home file** with every appliance, warranty and contractor, a **utilities and insurance** view, and a **car file** with service, registration, insurance and what the car is reporting about you. The smart home is the part that can genuinely plug in. Home Assistant's MCP server lets an assistant see and control the house, and the Matter standard is making devices from different makers work together. The rules are simple: the OS can read and remind freely and control lights and temperature by rule, but it should never unlock, disarm or open anything.

**Go deeper:** [What Is an AI Kill Switch?](https://lowob.com/research/what-is-an-ai-kill-switch/) explains the one switch your home setup needs.

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| Home Assistant's MCP server integration lets assistants such as ChatGPT or Claude control devices and see the state of the home | 2026 | [Home Assistant](https://www.home-assistant.io/integrations/mcp%5Fserver/) |
| A community Home Assistant MCP server runs on your own hardware, though the home data it passes to a cloud assistant still leaves your network | 2026 | [PyPI: ha-mcp](https://pypi.org/project/ha-mcp/4.14.2/) |
| IKEA announced 21 Matter smart home products, with US remotes and sensors due from January 2026 and bulbs from April 2026 | Nov 2025 | [Matter Alpha](https://www.matteralpha.com/news/ikea-launches-21-new-smart-home-devices-with-native-matter-support) |
| Matter 1.5 added camera support; Matter 1.6 (June 2026) added a way for platforms to share one set of devices, once device makers and platforms build it in | 2026 | [ABI Research](https://www.abiresearch.com/market-research/insight/7787351-the-release-of-matter-15-specifications-ma?hsLang=en); [MacRumors](https://www.macrumors.com/2026/06/17/matter-1-6-specification/) |
| The FTC's order against GM requires affirmative consent before collecting or sharing connected-vehicle data, for 20 years | Jan 2026 | [FTC](https://ftc.gov/news-events/news/press-releases/2026/01/ftc-finalizes-order-settling-allegations-gm-onstar-collected-sold-geolocation-data-without-consumers), [PYMNTS](https://www.pymnts.com/?p=3499881) |

![The home and car domain: maintenance calendar, home file, smart home through one hub, and the car file.](https://lowob.com/assets/research/personal-os/22-home-and-car-1.svg)

*Chart: **lowob** RESEARCH.*

## The water heater

Marcus's water heater failed on a Sunday in January, at nine years old. The manual said to flush it yearly and he'd never done it, the warranty had ended the year before and the plumber who'd installed it had retired. The emergency call-out cost more than a service plan would have for the whole nine years.

His OS now holds a home file that lists every major appliance with its age, manual, warranty and service interval, plus a contractor list showing who did what. The maintenance calendar reminds him to flush the new heater every October and replace the furnace filter every quarter. It's dull stuff, and it's also the most money the OS has saved him. (Composite example.)

## Map: the home and car domain

| Area | Sources | Door |
| --- | --- | --- |
| **Housing** | Lease or deed, mortgage, HOA, property tax | Documents in Home; bill calendar ([Chapter 17](https://lowob.com/research/personal-os/17-bills-and-spending/)) |
| **Insurance** | Home or renter's, umbrella | Documents; renewal dates |
| **Utilities** | Power, gas, water, internet | Bills by email; read-only usage dashboards |
| **Appliances and systems** | Heating and cooling, water heater, kitchen and laundry appliances, roof, gutters | Home file: manuals, receipts, warranties |
| **Contractors** | Plumber, electrician, handyman, cleaner, gardener | Home file; contacts |
| **Smart home** | Speakers, thermostat, lights, plugs, cameras, locks, sensors | One hub: Home Assistant, or your phone platform's home app |
| **Car** | Car app, service records, registration, insurance, tolls, parking | Car file; service emails; documents |

## What goes in the home file?

The home file is a table in Home/ that the OS keeps current.

| Item | Brand and model | Installed or bought | Warranty until | Manual | Service interval | Last serviced | Who services it |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Water heater |  |  |  | Link | Flush yearly |  |  |
| Furnace / heat pump |  |  |  | Link | Filter quarterly; service yearly |  |  |
| Dishwasher |  |  |  | Link | Clean filter monthly |  |  |

Fill it in one room at a time. The OS can draft rows from the receipts and manuals in your store, and you check the model numbers.

## What belongs on the maintenance calendar?

These are the seasonal tasks your OS schedules and reminds you about, and you should adjust them for your climate and home.

| Season | Typical tasks |
| --- | --- |
| **Monthly** | Appliance filters, smoke and CO alarm test |
| **Quarterly** | Heating and cooling filters |
| **Spring** | Gutters, exterior check, cooling service |
| **Fall** | Heating service, water heater flush, gutters, weatherproofing |
| **Yearly** | Dryer vent, insurance review, warranty check, contractor list review, home inventory photos |

Each reminder comes with the manual link and the contractor's number from the home file.

## How does the smart home plug in?

The smart home is the one part of the house your OS can actually see and act on.

**One hub.** Pick one place that sees every device. Home Assistant is the most open choice. It runs locally, connects most brands and has an MCP server integration so your assistant can read and control the house. If you'd rather not run a home server, your phone platform's home app is the simpler hub. The Matter standard is steadily making devices from different makers work with the major hubs. Matter 1.6 lets platforms share one set of devices, but they each have to add it, and MacRumors notes that Apple Home still doesn't support everything in Matter 1.4 ([MacRumors](https://www.macrumors.com/2026/06/17/matter-1-6-specification/)).

**What the OS can usefully do:**

- Tell you what's on, open or running when you leave ([a leaving-home automation](https://lowob.com/research/personal-os/13-build-your-own-connectors/)).
- Adjust heating and lights by your rules (away, asleep, traveling).
- Alert you to sensor events: water leak, smoke, freezing pipes.
- Track energy use against last month.

**What it must never do:** unlock doors, disarm alarms, open the garage or turn off safety devices. Keep those out of reach of any assistant, even one that asks for your approval first ([Chapter 23](https://lowob.com/research/personal-os/23-guardrails/)).

## What goes in the car file?

| Section | Contents |
| --- | --- |
| **Basics** | Make, model, year, plate (registration number in the password manager or restricted folder, not the car file) |
| **Service** | Service schedule, last service, next due by date and mileage, shop contact |
| **Papers** | Registration renewal date, insurance policy and renewal, inspection dates |
| **Costs** | Loan or lease, insurance, tolls, parking, fuel or charging |
| **Data** | What the car and its app collect, what you've turned off, data requests made ([Chapter 7](https://lowob.com/research/personal-os/07-devices-and-sensors/)) |

Service reminders usually arrive by email. Route them to Streams and let the OS put them on the calendar. It's also worth checking the car's data-sharing settings once a year, because regulators went after automakers in 2026 over how driving data was collected and shared.

## Which rules should the OS follow here?

1. Maintenance reminders from the home file, with the manual and contractor attached.
2. Warranties flagged 60 days before they end.
3. Insurance renewals (home and car) flagged 30 days ahead, with last year's price.
4. Smart-home control happens by written rule only (away, asleep, traveling), and never touches locks, alarms or the garage.
5. Leak, smoke and freeze alerts go to you immediately, always.
6. Big purchases go into the home file with receipt and warranty the day they arrive.
7. Car service, registration and inspection dates on the calendar a month ahead.

## How much of this could a twin take over?

Home is a good place to hand over low-stakes controls gradually. If your OS reliably predicts how you set the heating when you're away, let it apply that rule automatically. Maintenance bookings and anything involving money or access stay with you.

## What may the OS do on its own here?

| Action | OS alone | You approve | Only you |
| --- | --- | --- | --- |
| Maintain the home and car files and calendars | Yes |  |  |
| Read smart-home states and alerts | Yes |  |  |
| Adjust lights and heating by written rule | Yes |  |  |
| Send a booking request to a contractor |  | Yes |  |
| Change smart-home rules or add devices |  | Yes |  |
| Unlock, disarm, open the garage, disable safety devices |  |  | Only you, never the OS |
| Confirm a booking, agree on a price, pay for repairs or renewals |  |  | Only you |

## How do you build it this weekend?

Give it two hours, including a walk around the house with your phone.

1. **Walk the house and photograph** every appliance's model plate. Ask the OS to find the manuals and warranty terms and file them in *Home*.
2. **Build the maintenance calendar** from the manuals: furnace and air filters, gutters, smoke and carbon monoxide alarms, water heater, dryer vent. Add contractors' details to each entry.
3. **Make the car file** with service history, registration, inspection and insurance, and twice a year run the VIN-based recall check from your carmaker or the NHTSA site.
4. **Choose one smart-home hub** (your phone platform's home app or Home Assistant) and connect the assistant to the hub, which talks to each device.
5. **Write the control rules:** which devices it may change and when (away, asleep, traveling), and the never-list: locks, alarms, the garage and safety devices. If you use Home Assistant, enforce the never-list in its settings too. Its device tools only reach what you expose, so leave those off the exposed list, and turn off the administrator tool set, which can perform any action ([Home Assistant](https://www.home-assistant.io/integrations/mcp_server/)).
6. **Make sure leak, smoke and freeze alerts reach you directly,** whatever the OS does.

![A year of home and car upkeep by season: filters and alarms in spring, gutters and the furnace in fall, the car on its service interval, renewals flagged a month ahead.](https://lowob.com/assets/research/personal-os/22-home-and-car-2.svg)

*Chart: **lowob** RESEARCH.*

> **The seasonal prompt:** "From my Home and Car files, list the maintenance due in the next eight weeks with the manual page, the contractor if I use one, and last time's cost. Flag warranties ending in the next 60 days and any insurance renewal with last year's price. Draft booking requests for me to send."

**After 30 days, good looks like this:** the home file is done for your big appliances, with manuals, warranties and contractors in it. By day 60 the next year of maintenance should be on the calendar and the car file complete, and by day 90 the assistant can adjust the heating by rule but can't touch a lock.

## What are the red flags at home?

- **An assistant that can unlock, disarm or open the garage,** even with approval.
- **Leak, smoke or freeze alerts routed only through the OS.** Those should go straight to you.
- **No manuals or warranties filed** for big appliances.
- **Devices from makers that have stopped updating them.**
- **Insurance renewals that arrive without last year's price beside them.**

## What changes for different homes?

| Home | Change |
| --- | --- |
| Renters | The landlord's contacts, the lease and move-in photos in the home file |
| Older houses | More maintenance items; the roof, furnace and water heater ages recorded |
| Second homes | A home file per house; freeze and leak alerts at both |
| Electric vehicles | Charging, battery warranty and software updates in the car file |
| Shared homes | Smart-home rules agreed with everyone who lives there |

## How will you know it's working?

![Home and car over 90 days: day 30, the home file with manuals and warranties; day 60, a year of maintenance on the calendar and the car file complete; day 90, the hub adjusting heating by rule with locks out of reach.](https://lowob.com/assets/research/personal-os/22-home-and-car-3.svg)

*Chart: **lowob** RESEARCH.*

## What objections come up?

**"I'm not a smart-home person."** You don't need to be, and the home file and maintenance calendar work with no devices at all.

**"Home Assistant sounds complicated."** It's optional. Your phone platform's home app is the simpler hub, and most Matter devices work with either one.

**"Why can't the assistant unlock the door if I approve it?"** A wrong approval, a spoofed request or a compromised account at the wrong moment has a physical cost, so some actions stay manual.

## Three ways to do it

|  | On your own | With the right tools | With **lowob** |
| --- | --- | --- | --- |
| What it looks like | The home file worksheet | [Home and car picks](https://lowob.com/research/lowob-top-picks-2027-home-and-car/): Home Assistant, Matter devices, HomeZada | [**lowob** CORTEX](https://lowob.com/contact/?offer=cortex&source=pos-ch22-ways): the home file, calendar and a local hub, set up with you |

## Tools for this chapter

To compare the apps that do this job, start with these two lists in **lowob** CORTEX. Each one says what the app can read, what it can do on its own and what it costs.

- [The Best Smart Home Hubs and Home Maintenance Apps for 2027](https://lowob.com/cortex/stack/smart-home-and-maintenance/)
- [The Best Personal Automation Tools for 2027](https://lowob.com/cortex/stack/personal-automation/)
- [Build your own stack with **lowob** CORTEX](https://lowob.com/cortex/builder/)

## Scenario

Dev's assistant tracks the service dates for his car and boiler, so home admin stops interrupting his client weeks. (Composite example.)

Read the portrait: [A Personal OS for Agency and Service Business Owners](https://lowob.com/research/personal-os-for-agency-owners/)

## More from lowob RESEARCH

- [What Is an AI Kill Switch?](https://lowob.com/research/what-is-an-ai-kill-switch/)
- [What Is Excessive Agency?](https://lowob.com/research/what-is-excessive-agency/)
- [Physical AI in 2027](https://lowob.com/research/physical-ai-2027/)

## If you already know this:

Keep a home file with every appliance's warranty, manual and service interval, a seasonal maintenance calendar, one smart-home hub with locks and alarms kept out of reach, and a car file that includes what the car reports about you. Home Assistant with its MCP server is the open route, and your phone platform's home app is the simple one.

## What lowob would do

1. **Start the home file** with the five most expensive appliances.
2. **Build the maintenance calendar** from their service intervals.
3. **Choose one smart-home hub** and write your control rules.
4. **Write the car file** and check the car's data settings.
5. **Add warranty and renewal flags** to your rules.

## Worksheet: home file

| Item | Model | Bought | Warranty until | Service interval | Last serviced | Contractor |
| --- | --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |  |

## Common questions

**Can AI manage home maintenance?** It can keep the schedule, remind you, attach the manual and contractor and track warranties, while you do the booking and paying.

**What is Home Assistant MCP?** An integration that lets AI assistants connect to Home Assistant, the open-source smart-home platform, to see device states and control devices. Your home data only stays on your own network if the AI model runs there too. Claude and ChatGPT connect from the cloud, so what they read about your home goes to that company ([Home Assistant](https://www.home-assistant.io/integrations/mcp_server/)).

**Should my AI be able to unlock my door?** No. Locks, alarms and garage doors should stay out of reach of any assistant.

**What is Matter?**
A smart-home standard backed by the major smart-home platforms that lets devices from different makers work together. It's steadily widening the range of devices you can manage from one hub.

**Can AI book a plumber for me?** It can draft the request with the problem, photos and your availability, and then you approve it, agree on the price and confirm the booking.

**What smart-home devices should I buy in 2027?** Buy Matter-certified ones, so you can change hubs later. Check that your hub supports that type of device first, because hubs add new Matter features at different speeds.

## Next move

Start the home file and maintenance calendar this week, then read [Chapter 23: guardrails](https://lowob.com/research/personal-os/23-guardrails/). If you'd like help setting it up, [book **lowob** CORTEX](https://lowob.com/contact/?offer=cortex&source=pos-ch22).

*Previous: [Chapter 21: Health and body data](https://lowob.com/research/personal-os/21-health-and-body/) · Next: [Chapter 23: Guardrails](https://lowob.com/research/personal-os/23-guardrails/)*

## Changelog

- December 23, 2026: Made it clear that you confirm and pay for any booking, and matched the recall check and the 30-day target to the charts.
- December 23, 2026: Corrected when smart-home data stays on your network, updated the IKEA and Matter 1.6 facts, added the FTC's own release on GM and marked the examples as composites.
- **Dec 3, 2026:** Expanded to the full **lowob** RESEARCH chapter template: red flags, household variations, timing, a 90-day chart, three ways to do it, more from **lowob** RESEARCH, new questions and the series pager. Series framed as building your personal OS in 2027.
- **Dec 3, 2026:** Added "Build it this weekend" with a step-by-step build, a ready-to-use prompt and 30-day targets; added a chart; facts rechecked.
- **Dec 3, 2026:** First published as Chapter 22 of The Personal OS.

## Sources

- [Home Assistant: Model Context Protocol Server](https://www.home-assistant.io/integrations/mcp%5Fserver/)
- [PyPI: ha-mcp, the Home Assistant MCP server](https://pypi.org/project/ha-mcp/4.14.2/)
- [Matter Alpha: IKEA launches 21 smart home devices with Matter (Nov 2025)](https://www.matteralpha.com/news/ikea-launches-21-new-smart-home-devices-with-native-matter-support)
- [ABI Research: Matter 1.5 specifications (Jan 2026)](https://www.abiresearch.com/market-research/insight/7787351-the-release-of-matter-15-specifications-ma?hsLang=en)
- [MacRumors: Matter 1.6 announced (Jun 2026)](https://www.macrumors.com/2026/06/17/matter-1-6-specification/)
- [PYMNTS: FTC and state regulators scrutinize connected-vehicle data (Feb 2026)](https://www.pymnts.com/?p=3499881)

[FTC: order against GM and OnStar finalized (Jan 2026)](https://ftc.gov/news-events/news/press-releases/2026/01/ftc-finalizes-order-settling-allegations-gm-onstar-collected-sold-geolocation-data-without-consumers)

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** CORTEX (2026). Home and car with AI: maintenance and the smart home. **lowob**. Published December 3, 2026, updated December 23, 2026. [https://lowob.com/research/personal-os/22-home-and-car/](https://lowob.com/research/personal-os/22-home-and-car/)

BibTeX

```
@online{lowob2026homemaintenancesmarthome,
  author = {{lowob CORTEX}},
  title = {Home: maintenance, smart home and the car},
  organization = {lowob},
  date = {2026-12-03},
  url = {https://lowob.com/research/personal-os/22-home-and-car/}
}
```

Using a chart? Each chart has its own link (for example https://lowob.com/research/personal-os/22-home-and-car/#figure-1). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.
