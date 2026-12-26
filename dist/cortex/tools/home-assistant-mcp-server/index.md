# Home Assistant MCP server review 2027: is it worth it?

Source: https://lowob.com/cortex/tools/home-assistant-mcp-server/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-08
Updated: 2026-12-23

> Summary: The Home Assistant MCP server is a built-in integration with no fee; cloud assistants need remote access, such as Home Assistant Link at $6.50 a month.

The Home Assistant MCP server is a free, built-in Home Assistant integration that lets Claude or ChatGPT read sensors and control your home. By default it offers the assistant every tool set, so switch it to the one called Device control, which is limited to the devices you expose, as of December 23, 2026.

**Verdict:** Use the Home Assistant MCP server if you already run Home Assistant and want to talk to your house through an assistant. Skip it if you don't run Home Assistant, and never expose locks, alarms or the garage.

**lowob take:** The Device control tool set reaches only the entities you've exposed to voice assistants, which is the safe way in, and lights and thermostats are fine. The other built-in set, called Home Assistant, can reach everything, and it's on until you turn it off, so do that before you connect anything. A cloud assistant also needs your instance reachable from the internet. Home Assistant recommends its Link service for that, at $65 a year, or another remote access method.

## Home Assistant MCP server with your AI assistant

This server is how the assistant acts in your house, so start it read-only. There's a Read-only option in the settings, off by default, and it makes sense to leave it on for the first few weeks while you see how the assistant behaves. After that, let it switch the things you wouldn't mind it getting wrong, like lights.

- [Home Assistant MCP server vs Apple Shortcuts](https://lowob.com/cortex/tools/apple-shortcuts/): choose Apple Shortcuts if you're on an iPhone and want to capture notifications from apps with no other connection, file receipts from photos, or build a daily brief note.
- [Home Assistant MCP server vs Zapier](https://lowob.com/cortex/tools/zapier/): choose Zapier if you need two cloud apps to talk, such as a form to a sheet or a receipt email to a folder, and don't want to maintain anything.

Read next in the Personal OS guide: [Connecting Your AI Assistant to the Rest of Your Life](https://lowob.com/research/personal-os/12-connectors-and-mcp/). Compare every pick in [this category](https://lowob.com/cortex/stack/personal-automation/).

## Key facts

| Category | Controlling the house from your assistant |
| --- | --- |
| **lowob** verdict | Top pick for the house |
| Best for | Home Assistant users who want their assistant to read sensors and run simple routines from a conversation. |
| Pricing | No fee, and it's built into Home Assistant. Remote access for cloud assistants may need Home Assistant Link ($6.50 a month or $65 a year). Checked Dec 23, 2026. |
| Watch out for | Never give it locks, alarms, the garage or safety devices. Expose only the devices you'd be comfortable with an assistant switching, and turn the Home Assistant tool set off, because it's on by default and can reach everything. |
| Website | [www.home-assistant.io/integrations/mcp_server](https://www.home-assistant.io/integrations/mcp_server/) |
| Last reviewed | Dec 14, 2026 |

## Home Assistant MCP server pricing in 2027

The MCP server is a built-in integration, and [Home Assistant's MCP server page](https://www.home-assistant.io/integrations/mcp_server/) lists no fee (checked December 23, 2026). The possible cost is remote access.

| Plan | Price | Billing | The limit that matters |
| --- | --- | --- | --- |
| MCP server integration | $0 | None | Device control reaches only entities exposed to voice assistants. The Home Assistant tool set reaches everything and needs an administrator |
| Home Assistant Link (optional) | $6.50 per month | Monthly, or $65 a year | Remote access so cloud assistants can reach your instance |

**Free option:** The integration is included with Home Assistant.

**What a year costs:** It costs $0 a year if the assistant runs on your own network, and $65 a year if you add Home Assistant Link for remote access.

## Home Assistant MCP server watch-outs

- **Data use and training:** Whatever the connected assistant reads goes to that assistant and is covered by its terms, so check its training setting before you connect it.
- **Export:** There's nothing to export. The configuration lives in your Home Assistant instance.
- **Access:** By default the main URL offers every tool set, and it needs an administrator account. To narrow it, go to Settings, System, AI, turn off "Expose all AI tools" and pick Device control. The Device control URL (`/api/mcp/assist`) exposes that set alone, so use it if you only want lights and thermostats. Either way, keep locks, alarms and the garage off the list you've exposed to voice assistants, because the assistant can act on anything that's on it. Sign-in uses OAuth. Source: [Home Assistant's MCP server page](https://www.home-assistant.io/integrations/mcp_server/). Checked December 23, 2026.
- **Cancellation:** There's nothing to cancel for the integration itself. Delete it under Settings > Devices & services whenever you like. Home Assistant Link is a separate subscription.

This section reports what each vendor's own pages say, as checked on the dates shown. It is not legal, financial or medical advice.

## What Home Assistant MCP server is

Home Assistant's MCP server integration lets an AI assistant such as ChatGPT or Claude see and control the devices in your home, through the open Model Context Protocol. There's also a separate community server, [ha-mcp](https://pypi.org/project/ha-mcp/4.14.2/), that runs locally.

In a personal OS it belongs with [personal automation tools](https://lowob.com/cortex/stack/personal-automation/), where the order is built-in connectors and email forwarding first, then phone automations, then a few well-kept connectors.

## Where it sits in lowob's picks

It's the top pick for the house in [**lowob** top picks for 2027: connectors and automation for one person](https://lowob.com/research/lowob-top-picks-2027-personal-automation/). It earns the place because it is the official way to let an assistant reach a home you control. [How **lowob** reviews tools](https://lowob.com/how-we-review/).

## Alternatives to Home Assistant MCP server

- [**Apple Shortcuts**](https://lowob.com/cortex/tools/apple-shortcuts/): the top pick for iPhone, for capturing notifications from apps with no other connection, filing receipts from photos or building a daily brief note.
- [**Zapier**](https://lowob.com/cortex/tools/zapier/): the top pick for no-code, when you need two cloud apps to talk, such as a form to a sheet or a receipt email to a folder, and don't want to maintain anything.
- [**n8n**](https://lowob.com/cortex/tools/n8n/): the top pick to self-host, if you're comfortable running software at home and want your automations on your own server.

Compare them all in [Best Personal Automation Tools](https://lowob.com/cortex/stack/personal-automation/).

## Where lowob RESEARCH covers Home Assistant MCP server

- [Home and car with AI: maintenance and the smart home](https://lowob.com/research/personal-os/22-home-and-car/)
- [What your devices know about you](https://lowob.com/research/personal-os/07-devices-and-sensors/)
- [Build your own AI assistant, and never start over](https://lowob.com/research/personal-os/03-own-the-core/)

This tool also has a card in the [groundcontrol directory](https://lowob.com/research/ground-control/directory/#pick-home-assistant-mcp-server-cortex), alongside every vendor, event and funding listing **lowob** tracks. Know a tool **lowob** should look at? [Suggest it for review](mailto:chris@lowob.com?subject=Tool%20review%3A%20Home%20Assistant%20MCP%20server). Reviews are editorial. Prices are checked on the vendor's own page and dated.

Want this set up as part of a personal OS you own? **lowob** CORTEX is priced starting from $500 and begins with a free one-hour consultation. [Book **lowob** CORTEX →](https://lowob.com/contact/?offer=cortex&source=tool-home-assistant-mcp-server)

## Sources

- [Home Assistant's MCP server page](https://www.home-assistant.io/integrations/mcp_server/) (checked December 23, 2026)
- [**lowob** top picks for 2027: connectors and automation for one person](https://lowob.com/research/lowob-top-picks-2027-personal-automation/) (with its own sources)
- [Home Assistant Link pricing](https://www.nabucasa.com/pricing/) (checked December 23, 2026)

**lowob** CORTEX · Personal OS builder

Ten questions, about two minutes. Get a plan for your own setup: which assistant to start with, the tool for each part of your life, what it may do alone, and a 30-day build.

[Build your personal OS →](https://lowob.com/cortex/builder/)

Rather not build it yourself?

**lowob** builds your Personal OS with you, starting from $500.

Start with a free one-hour consultation. The build is priced by how many areas of your life it covers.

[Book **lowob** CORTEX →](https://lowob.com/contact/?offer=cortex&source=cortex-tools-home-assistant-mcp-server) · [See pricing](https://lowob.com/cortex/#price-h)
