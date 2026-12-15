# Home Assistant MCP server review 2027: is it worth it?

Source: https://lowob.com/cortex/tools/home-assistant-mcp-server/
Publisher: lowob (https://lowob.com)
Published: 2026-12-08 · Updated: 2026-12-14

> Summary: The Home Assistant MCP server is a built-in integration with no fee; cloud assistants need remote access, such as Home Assistant Link at $6.50 a month.

The Home Assistant MCP server is a built-in Home Assistant integration that lets Claude or ChatGPT read sensors and control only the devices you expose, as of December 13, 2026.

**Verdict:** Use the Home Assistant MCP server if you already run Home Assistant and want to talk to your house through an assistant; skip it if you do not run Home Assistant, and never expose locks, alarms or the garage.

**lowob take:** The Device control tool set reaches only entities you have exposed to voice assistants, which is the safe way in. Lights and thermostats are fine. A cloud assistant needs your instance reachable from the internet, which usually means Home Assistant Link at $65 a year.

## Home Assistant MCP server with your AI assistant

This is how the assistant acts. Start with read-only automations, and put every step that sends, pays or deletes behind an approval.

* [Home Assistant MCP server vs Apple Shortcuts](https://lowob.com/cortex/tools/apple-shortcuts/): choose Apple Shortcuts for iPhone users who want to capture notifications from apps with no other connection, file receipts from photos, or build a daily brief note.
* [Home Assistant MCP server vs Zapier](https://lowob.com/cortex/tools/zapier/): choose Zapier for people who need two cloud apps to talk, such as a form to a sheet or a receipt email to a folder, and don&#x27;t want to maintain anything.

Read next in the Personal OS guide: [Connecting Your AI Assistant to the Rest of Your Life](https://lowob.com/research/personal-os/12-connectors-and-mcp/). Compare every pick in [this category](https://lowob.com/cortex/stack/personal-automation/).

## Key facts

|  |  |
| --- | --- |
| Category | Controlling the house from your assistant |
| **lowob** verdict | Top pick for the house |
| Best for | Home Assistant users who want their assistant to read sensors and run simple routines from a conversation. |
| Pricing | No fee; built into Home Assistant. Remote access for cloud assistants may need Home Assistant Link ($6.50 a month or $65 a year). Checked Dec 13, 2026. |
| Watch out for | Never give it locks, alarms, the garage or safety devices. Expose only the devices you'd be comfortable with an assistant switching. |
| Website | [www.home-assistant.io/integrations/mcp_server](https://www.home-assistant.io/integrations/mcp_server/) |
| Last reviewed | Dec 14, 2026 |

## Home Assistant MCP server pricing in 2027

The MCP server is a built-in integration with no price: [Home Assistant's MCP server page](https://www.home-assistant.io/integrations/mcp_server/) lists no fee (checked December 13, 2026). The possible cost is remote access.

| Plan | Price | Billing | The limit that matters |
| --- | --- | --- | --- |
| MCP server integration | $0 | None | Controls only entities exposed to voice assistants; the full tool set needs an administrator |
| Home Assistant Link (optional) | $6.50 per month | Monthly, or $65 a year | Remote access so cloud assistants can reach your instance |

**Free option:** The integration is included with Home Assistant.

**What a year costs:** $0 a year if the assistant runs on your own network. $65 a year if you add Home Assistant Link for remote access.

## Home Assistant MCP server watch-outs

* **Data use and training:** The server itself sends nothing to train on; whatever the connected assistant reads is covered by that assistant's terms.
* **Export:** Nothing to export; configuration lives in your Home Assistant instance.
* **Cancellation:** Remove the integration at any time. By default the main URL requires an administrator account and signs in with OAuth.

This section reports what each vendor's own pages say, as checked on the dates shown. It is not legal, financial or medical advice.

## What Home Assistant MCP server is

Home Assistant's MCP server integration lets an AI assistant such as ChatGPT or Claude see and control the devices in your home, through the open Model Context Protocol. A widely used community server also runs locally.

In a personal OS it belongs with [personal automation tools](https://lowob.com/cortex/stack/personal-automation/). Built-in connectors and email forwarding first, then phone automations, then a few well-kept connectors.

## Where it sits in **lowob**'s picks

It's the top pick for the house in [**lowob** top picks for 2027: connectors and automation for one person](https://lowob.com/research/lowob-top-picks-2027-personal-automation/). It earns the place because it is the official way to let an assistant reach a home you control. [How **lowob** reviews tools](https://lowob.com/how-we-review/).

## Alternatives to Home Assistant MCP server

* [**Apple Shortcuts**](https://lowob.com/cortex/tools/apple-shortcuts/): top pick for iPhone. iPhone users who want to capture notifications from apps with no other connection, file receipts from photos, or build a daily brief note.
* [**Zapier**](https://lowob.com/cortex/tools/zapier/): top pick for no-code. People who need two cloud apps to talk, such as a form to a sheet or a receipt email to a folder, and don't want to maintain anything.
* [**n8n**](https://lowob.com/cortex/tools/n8n/): top pick to self-host. People comfortable running software at home who want automations without sending data to another company's cloud.

Compare them all in [Best Personal Automation Tools](https://lowob.com/cortex/stack/personal-automation/).

## Where **lowob** RESEARCH covers Home Assistant MCP server

* [Home and car with AI: maintenance and the smart home](https://lowob.com/research/personal-os/22-home-and-car/)
* [What your devices know about you](https://lowob.com/research/personal-os/07-devices-and-sensors/)
* [Build your own AI assistant, and never start over](https://lowob.com/research/personal-os/03-own-the-core/)

This tool also has a card in the [groundcontrol directory](https://lowob.com/research/ground-control/directory/#pick-home-assistant-mcp-server-cortex), alongside every vendor, event and funding listing **lowob** tracks. Know a tool **lowob** should look at? [Suggest it for review](https://lowob.com/contact/?offer=review&category=Home%20Assistant%20MCP%20server&source=cortex-review). Reviews are editorial. Prices are checked on the vendor's own page and dated.

Want this set up as part of a personal OS you own? **lowob** CORTEX is priced starting from $500 and begins with a free one-hour consultation. [Book **lowob** CORTEX →](https://lowob.com/contact/?offer=cortex&source=tool-home-assistant-mcp-server)

## Sources

* [Home Assistant's MCP server page](https://www.home-assistant.io/integrations/mcp_server/) (checked December 13, 2026)
* [**lowob** top picks for 2027: connectors and automation for one person](https://lowob.com/research/lowob-top-picks-2027-personal-automation/) (with its own sources)
* [Home Assistant Link pricing](https://www.nabucasa.com/pricing/) (checked December 14, 2026)

**lowob** CORTEX · Personal OS builder

Ten questions, about two minutes. Get a plan for your own setup: which assistant to start with, the tool for each part of your life, what it may do alone, and a 30-day build.

[Build your personal OS →](https://lowob.com/cortex/builder/)

[All CORTEX reviews](https://lowob.com/cortex/tools/)

## Content List

1. [Key facts](#key-facts)
2. [Pricing](#pricing)
3. [Watch-outs](#watch-outs)
4. [What Home Assistant MCP server is](#what-it-is)
5. [Where it sits in **lowob**'s picks](#our-take)
6. [Alternatives](#alternatives)
7. [Related research](#related-research)
