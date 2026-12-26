# lowob top picks for 2027: home, smart home and car

Source: https://lowob.com/research/lowob-top-picks-2027-home-and-car/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-03
Updated: 2026-12-23
Function: Strategy

> Summary: Home Assistant is the pick for an open home hub and HomeZada, free or $118 a year, for upkeep. Simpler hubs, Matter devices and car data settings too.

*Updated December 23, 2026 · Next review: June 2027*

**IN SHORT:** Pick one smart-home hub and buy devices that speak Matter. **Home Assistant** is the **lowob** top pick if you want an open hub that keeps its records on your own network and that your assistant can reach through MCP. If you want something simpler, go with your phone platform's home app (**Apple Home**, **Google Home** or **SmartThings**). For upkeep, **HomeZada** covers inventory and a maintenance calendar, and for the car, the most valuable tool is its own privacy settings.

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| Home Assistant's MCP server integration lets an assistant see and control devices | 2026 | [Home Assistant](https://www.home-assistant.io/integrations/mcp%5Fserver/) |
| Matter 1.5 added camera support; Matter 1.6 (June 2026) added a way to share devices across platforms, once each platform supports it | 2026 | [ABI Research](https://www.abiresearch.com/market-research/insight/7787351-the-release-of-matter-15-specifications-ma?hsLang=en); [MacRumors](https://www.macrumors.com/2026/06/17/matter-1-6-specification/) |
| The FTC's order against GM requires consent before collecting or sharing connected-vehicle data, with some exceptions such as emergencies, for 20 years | Jan 2026 | [FTC](https://www.ftc.gov/news-events/news/press-releases/2026/01/ftc-finalizes-order-settling-allegations-gm-onstar-collected-sold-geolocation-data-without-consumers) |

## How the picks are made

Every pick is checked against the personal scorecard from [Chapter 8](https://lowob.com/research/personal-os/08-permissions-and-scorecard/) of Build Your Personal OS in 2027. Can you see exactly what it reads? Can you export your data? Can you keep it from training on your data? Does it act outward (send, pay, cancel, share) only with your approval? Does it keep personal and work apart? If a tool can act without asking and won't let you leave with your data, it doesn't make the list, however good the demo is.

There's one extra rule for this category, which is that no pick gets control of locks, alarms or garage doors in **lowob** setups, whatever it supports.

## What changed in 2026

Smart homes got easier to connect to assistants and to each other. Home Assistant's MCP server integration lets an assistant such as ChatGPT or Claude see and control the house ([Home Assistant](https://www.home-assistant.io/integrations/mcp%5Fserver/)). Matter 1.5 added camera support and SmartThings moved to support it ([ABI Research](https://www.abiresearch.com/market-research/insight/7787351-the-release-of-matter-15-specifications-ma?hsLang=en)), while IKEA planned more than 20 Matter-over-Thread products from January 2026 ([ABI Research](https://www.abiresearch.com/market-research/insight/7786854-a-big-boost-for-matter-ikea-announces-plan?hsLang=en)). On the road, regulators kept pressing automakers over driving data ([PYMNTS](https://www.pymnts.com/?p=3499881)).

## Smart-home hub

**[Home Assistant](https://lowob.com/cortex/tools/home-assistant/) (top pick for an open, local hub).** It connects most brands, runs on a small home computer and keeps its records on your own network. A community MCP server, ha-mcp, also runs on your own machine ([PyPI](https://pypi.org/project/ha-mcp/)). But if you connect a cloud assistant such as ChatGPT or Claude, whatever it reads about your home goes to that company, so only share what it needs. It also has to reach your home over the internet, and Home Assistant Link, the paid service for that, is $65 a year ([review](https://lowob.com/cortex/tools/home-assistant-mcp-server/), checked December 23, 2026). It's a Level 3 choice, which means you're the one maintaining it.

**Apple Home, Google Home or SmartThings (top pick for simple).** Match your phone. They all support Matter, which is steadily letting devices from different makers work across hubs.

## Devices

**Matter devices (top pick).** Buy Matter-certified plugs, lights, sensors and thermostats so you can change hubs later, but check that your hub supports that type of device first, because hubs add new Matter features at different speeds. IKEA's range is a budget way in. Before anything else, add **water-leak sensors** near the water heater and washing machine.

## Maintenance, warranties and manuals

**[HomeZada](https://lowob.com/cortex/tools/homezada/) (top pick for ongoing upkeep).** It covers home inventory, a maintenance calendar and project tracking, and it has a calendar feed ([App Store](https://apps.apple.com/app/id473722482)). The free Essentials plan stops at inventory and documents, so for the maintenance calendar and projects you need Premium, at $118 a year or $21.98 a month (checked December 23, 2026). HomeZada's privacy policy also says it may disclose your address and what you upload to third-party AI services, so leave out anything you wouldn't want passed on ([review](https://lowob.com/cortex/tools/homezada/)).

Whichever app you use, keep the home file in your own store too ([Chapter 22](https://lowob.com/research/personal-os/22-home-and-car/)).

If you already have a task app with recurring reminders, you may not need Premium at all. Use the free plan for an inventory you could show an insurer, put the filter changes and services in the task app, and pay the $118 when you want the maintenance and the projects in one place. HomeZada doesn't give refunds, so it's worth starting on the free plan either way.

## Car

**Your car's own app and privacy settings (top pick).** Turn off driving-score or data-sharing programs you didn't choose, request a copy of your data, and put service, registration and insurance dates on your calendar. See [Chapter 7](https://lowob.com/research/personal-os/07-devices-and-sensors/).

## At a glance

| Pick | Job | Where data lives | Never let it |
| --- | --- | --- | --- |
| Home Assistant | Open, local hub | Your home network, plus whatever a cloud assistant reads | Unlock, disarm or open the garage |
| Apple Home, Google Home or SmartThings | Simple hub | Google's or Samsung's cloud, or Apple's, which Apple says it can't read | Same |
| Matter devices | Devices you can move between hubs, if the new hub supports that type | Depends on the hub | Same |
| HomeZada | Maintenance and inventory | Its cloud, and possibly third-party AI services | Store your only copy |
| Your car's app | Service and data settings | The carmaker | Share driving data you didn't choose to |

![The home and car stack.](https://lowob.com/assets/research/top-picks-2027/lowob-top-picks-2027-home-and-car-1.svg)

*Chart: **lowob** RESEARCH.*

## How to set it up in your personal OS

1. Choose one hub that matches your phone, or Home Assistant if you want it local.
2. Buy Matter devices from now on, once you've checked that your hub supports that type.
3. Connect your assistant to the hub, and the hub talks to each device.
4. Write the never-list into your Rules: locks, alarms, garage, safety devices.
5. Turn off car data-sharing programs you didn't choose.

**Set the limits before you connect an assistant to Home Assistant.** By default, its MCP address offers every set of AI tools, and one of those can read your logs and history, change automations and perform any action. You need an administrator account to use it. In Settings, System, AI, turn off "Expose all AI tools" and pick Device control, which only reaches the entities you've exposed to voice assistants. Then leave locks, alarms and the garage off that exposed list, so the never-list is enforced by the hub and doesn't depend on the assistant following your Rules. There's also a Read-only option, which is off by default and is a good place to start for the first few weeks ([Home Assistant](https://www.home-assistant.io/integrations/mcp%5Fserver/)).

## What lowob would do

1. Add leak sensors and start the home file this month.
2. Choose one hub; buy Matter devices from now on.
3. Catalog appliances in an afternoon: photograph each label and file the manual in your home file.
4. Check your car's data settings this week.

*Reviews are editorial. If **lowob** ever works with a vendor named here, it will say so on the pick. Prices are dated and change often; check the vendor's page before you buy.*

## Common questions

### What's the best smart home hub for AI?

Go with Home Assistant if you want an open, local hub your assistant can reach through MCP. It connects most brands, runs on a small home computer and keeps its records on your network, though anything a cloud assistant reads goes to that provider, and you maintain it. If you want simple, go with Apple Home, Google Home or SmartThings, and pick the one that matches your phone.

### What is Matter, and should I buy Matter devices?

Matter is a standard backed by the major smart-home platforms that lets devices from different makers work across hubs. And yes, buy Matter-certified plugs, lights, sensors and thermostats from now on, so you can change hubs later, as long as you check that your hub supports that type of device. Matter 1.5 added camera support, and IKEA's range is a budget way in.

### What's the best home maintenance app?

HomeZada is the pick for ongoing upkeep, with home inventory, a maintenance calendar, project tracking and a calendar feed. Inventory is free, and the maintenance calendar and projects come with Premium at $118 a year. Keep your own home file in your store too, so the app never holds your only copy. A good first afternoon is photographing each appliance label and filing its manual in the home file.

### Should my AI assistant control locks, alarms or the garage?

No. In **lowob** setups, no pick gets control of locks, alarms or garage doors, whatever it supports. Write that never-list into your Rules file, covering locks, alarms, the garage and safety devices, before you connect the assistant to the hub. Water-leak sensors near the water heater and washing machine are a better first purchase.

### How do I stop my car sharing driving data?

Start with your car's own app and privacy settings. Turn off driving-score or data-sharing programs you didn't choose, request a copy of your data, and put service, registration and insurance dates on your calendar. Regulators are pressing automakers too. The FTC's January 2026 order against GM requires consent before collecting or sharing connected-vehicle data for 20 years, with some exceptions, and it bars GM for five years from giving driving data to consumer reporting agencies ([FTC](https://www.ftc.gov/news-events/news/press-releases/2026/01/ftc-finalizes-order-settling-allegations-gm-onstar-collected-sold-geolocation-data-without-consumers)).

## Next move

Picks are parts. You assemble the system. Start with [Build Your Personal OS in 2027](https://lowob.com/research/personal-os/), build the core you own, then plug these in. To build it, [book **lowob** CORTEX](https://lowob.com/contact/?offer=cortex&source=picks). It starts with a free one-hour consultation.

## Changelog

- December 23, 2026: Added HomeZada's prices and what its privacy policy says about AI services, and the cost of connecting a cloud assistant to Home Assistant.
- December 23, 2026: Corrected the advice on Matter devices, since not every hub supports every type.
- December 23, 2026: Clarified what stays local when a cloud assistant is connected to Home Assistant, added how to limit its access, and cited the FTC's own GM order.
- **Dec 14, 2026:** Common questions expanded to five, answered from this page, with FAQ structured data.
- **Dec 3, 2026:** Added key facts, an at-a-glance table, a setup guide and a chart; facts rechecked.
- **Dec 3, 2026:** First published.

## Sources

- [Home Assistant: Model Context Protocol Server](https://www.home-assistant.io/integrations/mcp%5Fserver/)
- [PyPI: ha-mcp](https://pypi.org/project/ha-mcp/)
- [ABI Research: Matter 1.5 specifications (Jan 2026)](https://www.abiresearch.com/market-research/insight/7787351-the-release-of-matter-15-specifications-ma?hsLang=en)
- [ABI Research: IKEA Matter products](https://www.abiresearch.com/market-research/insight/7786854-a-big-boost-for-matter-ikea-announces-plan?hsLang=en)
- [PYMNTS: Connected-vehicle data scrutiny (Feb 2026)](https://www.pymnts.com/?p=3499881)
- [FTC: Final order against GM and OnStar (January 14, 2026)](https://www.ftc.gov/news-events/news/press-releases/2026/01/ftc-finalizes-order-settling-allegations-gm-onstar-collected-sold-geolocation-data-without-consumers)
- [App Store: HomeZada](https://apps.apple.com/app/id473722482)

---

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). **lowob** top picks for 2027: home, smart home and car. **lowob**. Published December 3, 2026, updated December 23, 2026. [https://lowob.com/research/lowob-top-picks-2027-home-and-car/](https://lowob.com/research/lowob-top-picks-2027-home-and-car/)

BibTeX

```
@online{lowob2026lowobtoppicksfor2027home,
  author = {{lowob RESEARCH}},
  title = {lowob top picks for 2027: home, smart home and car},
  organization = {lowob},
  date = {2026-12-03},
  url = {https://lowob.com/research/lowob-top-picks-2027-home-and-car/}
}
```

Using a chart? Each chart has its own link (for example https://lowob.com/research/lowob-top-picks-2027-home-and-car/#figure-1). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.
