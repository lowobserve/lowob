# Home Assistant vs SmartThings: which should you use in 2027?

Source: https://lowob.com/cortex/compare/home-assistant-vs-smartthings/
Publisher: lowob (https://lowob.com)
Published: 2026-12-14 · Updated: 2026-12-14

> Summary: Home Assistant vs SmartThings for 2027: open local hub or Samsung's simple cloud app, what each costs a year, what an AI assistant can reach, and how to switch.

*Checked December 14, 2026 · Next review: June 2027*

The short answer

Home Assistant is best for people who want an open, local smart-home hub their assistant can reach, and who will maintain it. Budget [$199 for a Home Assistant Green](https://www.home-assistant.io/green/), or $313 in year one with a Zigbee adapter and remote access. SmartThings is best for Samsung and Android households that want broad device support without running their own hub software. Its hub costs $0 extra with a Samsung TV from Q60 up released after 2022, or [$107.99 for the Aeotec model](https://www.samsung.com/us/smartthings/hub/aeotec-smart-home-hub-2-sku-207025/).

If an AI assistant is the point, Home Assistant has an [MCP Server integration](https://www.home-assistant.io/integrations/mcp_server/) with a read-only option that is off by default. Turn it on, and keep locks, alarms, cameras and the garage out of reach. A cloud assistant usually needs Home Assistant Link to reach your home, at $65 a year.

## Home Assistant vs SmartThings: side by side

|                   | Home Assistant                                                                                                                                                   | SmartThings                                                                                                                                               |
|-------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------|
| Category          | Open, local smart-home hub                                                                                                                                       | Simple smart-home hub                                                                                                                                     |
| **lowob** verdict | Top pick for open, local smart-home hub                                                                                                                          | Top pick for simple smart-home hub                                                                                                                        |
| Best for          | People who want an open, local smart-home hub their assistant can reach.                                                                                         | Samsung and Android households that want broad device support without running their own hub software.                                                     |
| Pricing           | Software is free. Home Assistant Link is optional: $6.50 a month or $65 a year, with a 31-day free trial and no card. Hardware is extra. Checked Dec 14, 2026. | No subscription or hub prices published on Samsung's SmartThings page. Samsung TVs from Q60 up, released after 2022, include a hub. Checked Dec 14, 2026. |
| Watch out for     | You maintain it: updates, backups and integrations. Never give an assistant locks, alarms or the garage.                                                         | Cloud-based, and some automations depend on a SmartThings hub.                                                                                            |
| Notes             | Free software, MCP                                                                                                                                               | Free app, Matter                                                                                                                                          |
| Website           | [home-assistant.io](https://www.home-assistant.io)                                                                                                               | [samsung.com/us/smartthings](https://www.samsung.com/us/smartthings/)                                                                                     |
| Last reviewed     | Dec 14, 2026                                                                                                                                                     | Dec 14, 2026                                                                                                                                              |

## Choose Home Assistant if / Choose SmartThings if

**Choose Home Assistant if:**

- You want the house to keep running, and its data to stay on your own network, if a vendor's cloud goes down.
- You want an AI assistant to read device status and maintenance dates through MCP, with a read-only switch.
- You're happy to spend an evening a month on updates, backups and the odd broken integration.

**Choose SmartThings if:**

- You already own a recent Samsung TV or appliances and want them in one app.
- You want broad device support and Matter without installing or maintaining hub software.
- You'd rather not run a small computer at home for the smart home.

## What each one is

**Home Assistant.** Home Assistant is open-source smart-home software that connects most device brands, runs on a small home computer, and keeps data on your own network. Its MCP Server integration, added in Home Assistant 2025.2, lets AI apps such as Claude or ChatGPT see the state of the home and control exposed devices. Home Assistant Link from Nabu Casa (formerly Home Assistant Cloud) adds remote access, offsite backups, Alexa and Google voice control and speech processing.

**SmartThings.** SmartThings is Samsung's smart-home platform, supporting a wide range of devices and the Matter standard. Samsung says its TVs from Q60 up, released after 2022, include a built-in hub supporting Matter, Thread and Zigbee, so there is no need to buy a separate hub.

## What it costs over a year

Prices from [Nabu Casa's pricing page](https://www.nabucasa.com/pricing/) and [Samsung's SmartThings page](https://www.samsung.com/us/smartthings/), checked December 14, 2026, in US dollars before tax. Hardware prices link to their own pages. A smart-home hub serves the whole household, so the one-person and household figures are the same.

| Setup                          | Home Assistant                                                                                                             | SmartThings                                                                                                                                                                             |
|--------------------------------|----------------------------------------------------------------------------------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Software only                  | $0                                                                                                                        | $0 (Samsung's page lists no subscription)                                                                                                                                              |
| With remote access and backups | $65 a year on Home Assistant Link annual, or $6.50 x 12 = $78 on monthly                                                | Not published as a separate plan                                                                                                                                                        |
| Hardware                       | [Home Assistant Green: $199](https://www.home-assistant.io/green/) recommended price, or a small computer you already own | $0 extra with a Samsung TV from Q60 up (after 2022); otherwise the [Aeotec Smart Home Hub 2, $107.99](https://www.samsung.com/us/smartthings/hub/aeotec-smart-home-hub-2-sku-207025/) |

The annual Home Assistant Link plan saves $13 a year against monthly ($78 − $65), which Nabu Casa describes as a year for the price of 10 months. The real cost difference is time: Home Assistant asks for maintenance, and SmartThings doesn't.

### True first-year cost

| Setup                                          | Home Assistant                            | SmartThings                                       |
|------------------------------------------------|-------------------------------------------|---------------------------------------------------|
| Wi-Fi brand devices (not Matter), used at home | $199                                     | $0, app only                                     |
| Add Zigbee devices                             | $248 (Green plus adapter)                | $0 with a qualifying TV, or $107.99 for the hub |
| Zigbee plus remote access                      | $313 (adds $65 for Link, billed yearly) | $0 or $107.99; no plan fee listed               |
| Year two, same setup                           | $65                                      | $0                                               |

The adapter is the [Home Assistant Connect ZBT-2, $49](https://www.home-assistant.io/connect/zbt-2). The Green has no Zigbee radio of its own, and one ZBT-2 runs Zigbee or Thread, not both, so both protocols take a second one ($362 with Link). The [Aeotec hub](https://www.samsung.com/us/smartthings/hub/aeotec-smart-home-hub-2-sku-207025/) lists Matter, Thread and Zigbee but no Z-Wave. Samsung has shown it as unavailable to order online, so check stock. In SmartThings, [Matter devices also need a hub](https://partners.smartthings.com/matter). Devices, electricity and tax are extra.

## Privacy and data

**Where the data lives.** Home Assistant keeps device data on your own network; Home Assistant Link adds offsite backups if you subscribe. SmartThings is cloud-based, so device state and automations pass through Samsung's service.

**Export.** Home Assistant's configuration and history sit on your own machine, so you hold the copy. With SmartThings, the account and its automations live with Samsung.

**What a connected AI assistant can see.** Home Assistant's [MCP Server integration](https://www.home-assistant.io/integrations/mcp_server/) offers a Device control set limited to entities you expose to voice assistants, and a fuller set that can read all entities, logs and history and manage automations. Access uses OAuth, an administrator account is required by default, and a read-only option is available but off by default. Turn read-only on and expose only sensors and maintenance items. Samsung's SmartThings page names only its own Bixby voice assistant, not an AI-assistant connector.

For either hub, keep locks, alarms, cameras and the garage out of any assistant's reach. Decide what your assistant may read and draft with the [Assistant Privacy Check](https://lowob.com/cortex/privacy-check/).

## Switching from one to the other

**From SmartThings to Home Assistant.** Set up Home Assistant alongside SmartThings rather than in one weekend. Matter devices can usually be shared with a second hub, so move those first, then rebuild automations one room at a time and retire SmartThings once nothing depends on it. Devices tied to one brand's cloud may need their own Home Assistant integration.

**From Home Assistant to SmartThings.** Move Matter devices over first, then re-pair Zigbee devices to a SmartThings hub (or a Samsung TV with one built in). Write down each Home Assistant automation before you shut it down, because they don't transfer. Keep your own home file of devices, warranties and maintenance dates, so it survives any change of hub.

## Read the full reviews

- [Home Assistant review 2027](https://lowob.com/cortex/tools/home-assistant/)
- [SmartThings review 2027](https://lowob.com/cortex/tools/smartthings/)
- [The best Smart Home Hubs and Home Maintenance Apps for 2027](https://lowob.com/cortex/stack/smart-home-and-maintenance/)
- [Home and car with AI: maintenance and the smart home](https://lowob.com/research/personal-os/22-home-and-car/)
- Related comparison: [Cozi vs Skylight Calendar](https://lowob.com/cortex/compare/cozi-vs-skylight-calendar/)
- Related comparison: [Apple Watch vs Garmin](https://lowob.com/cortex/compare/apple-watch-vs-garmin/)

## Common questions

**Is Home Assistant free?** Yes, the software is free. Home Assistant Link (formerly Home Assistant Cloud), sold by Nabu Casa, is optional: $6.50 a month or $65 a year in US dollars before tax, with a 31-day free trial and no card needed. Checked December 14, 2026. Hardware to run it is extra; a Home Assistant Green has a recommended price of $199.

**Does SmartThings need a hub?** Not always. Samsung says its TVs from Q60 up, released after 2022, have a SmartThings hub built in that supports Matter, Thread and Zigbee, so there is no need to buy a separate one. Some automations depend on a hub. Without such a TV, Samsung lists the Aeotec Smart Home Hub 2 at $107.99.

**Can an AI assistant control my smart home?** Home Assistant's MCP Server integration lets apps such as Claude or ChatGPT read the state of the home and control exposed devices. It has a read-only option, off by default. **lowob**'s rule is to turn read-only on and keep locks, alarms, cameras and the garage out of any assistant's reach.

**Can I move from SmartThings to Home Assistant without replacing devices?** Matter devices can usually be shared with a second hub, so the move can be gradual. Devices tied to a single brand's cloud may need a separate Home Assistant integration or a re-pair. Buy Matter devices from now on so the hub stays replaceable.

## Sources

- [Home Assistant Link (Nabu Casa) pricing](https://www.nabucasa.com/pricing/), checked December 14, 2026
- [Home Assistant: MCP Server integration](https://www.home-assistant.io/integrations/mcp_server/), checked December 14, 2026
- [Samsung SmartThings](https://www.samsung.com/us/smartthings/), checked December 14, 2026
- [Home Assistant Green](https://www.home-assistant.io/green/) and [Connect ZBT-2](https://www.home-assistant.io/connect/zbt-2) recommended prices
- [Samsung: Aeotec Smart Home Hub 2](https://www.samsung.com/us/smartthings/hub/aeotec-smart-home-hub-2-sku-207025/)
- [**lowob** CORTEX Home Assistant review](https://lowob.com/cortex/tools/home-assistant/) and [SmartThings review](https://lowob.com/cortex/tools/smartthings/)

Reviews are editorial. Prices are checked on the vendor's own page and dated. List prices before tax, checked December 14, 2026. This page is not legal, financial or medical advice. [How **lowob** reviews tools](https://lowob.com/how-we-review/).
