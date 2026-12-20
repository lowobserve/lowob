# What Is Browser Automation?

Source: https://lowob.com/research/what-is-browser-automation/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: Browser automation is software that drives a web browser to click, type and read pages. Dated history from Selenium (2004) to AI browser agents.

<section id="answer">

**Browser automation is the use of software to control a web browser, so that it opens pages, clicks, types and reads content the way a person would.** It is used for testing websites, collecting data and filling in forms where no API exists. Tools such as Selenium, Puppeteer and Playwright drive the browser with code. AI browser agents add a model that decides what to click, which is more flexible and also less predictable.

</section>

**IN SHORT:** Browser automation makes software use a web browser for you, clicking and typing like a person would. A script follows fixed steps, and an AI agent decides as it goes.

## Key facts

| Field | Value |
|---|---|
| Term | Browser automation |
| Also called | Web automation, browser testing, headless browsing (one mode), web scraping (one use) |
| Created by | No single creator. Selenium's creator was not confirmed from a primary source for this page. Puppeteer: the Google Chrome team. Playwright: Microsoft |
| First released | Selenium repository first commit November 3, 2004, an import from an older system; Selenium 2.0.0 tagged July 7, 2011 ([GitHub](https://github.com/SeleniumHQ/selenium)) |
| Current version | W3C WebDriver Recommendation, June 5, 2018 ([W3C](https://www.w3.org/TR/webdriver1/)). **lowob** didn't recheck the current WebDriver level |
| Standard body | W3C (WebDriver). The Chrome DevTools Protocol is a Google protocol, not a standard |
| Main tools | Selenium, Puppeteer, Playwright |
| Related terms | Headless browser, WebDriver, scraping, computer use agent, RPA, MCP browser server, test automation |
| Checked | December 20, 2026 |

## What is browser automation?

It's a program doing what you'd do in a browser tab. Picture a supplier's portal with no API. Every Monday someone downloads a price list from it. A browser automation script signs in, clicks Reports, picks the date and saves the file. It breaks the day the supplier moves a button, which is why many teams prefer an API when one exists.

## What is it used for?

Three jobs:

- **Testing websites.** Run the same clicks in a real browser after every change, without clicking by hand.
- **Using sites with no API.** Forms, portals and dashboards that offer a screen and nothing else.
- **Collecting data.** Often called scraping. It's one use of automation, with its own legal and etiquette questions.

## How does it work?

A tool starts a browser, often headless, which means it has no visible window, and sends it commands. The W3C WebDriver standard is the common way to do that, and the Chrome DevTools Protocol is another route for Chrome-based browsers. The tool loads a page, finds elements by selector, or by a model's reading of the page, then clicks, types and reads.

Visual: A script or agent drives the browser

1. Trigger: A task starts: Test run, schedule or request.
2. Tool call: The tool opens a browser: Often headless.
3. Agent step: It loads a page and finds elements: By selector or by a model's reading.
4. Agent step: It clicks, types and reads: Like a person.
5. Person approves: Risky steps need approval: Payments, sends, deletes.
6. Output: The result is saved or returned: Data, screenshots, a log.
Notice the approval step before the end. Payments, sends and deletes are where an unattended run does damage.

Headless is a mode, not a tool, and most automation tools support it.

## How did it come about?

Teams needed to test websites in real browsers without clicking by hand, and to use sites with no API. Scripts that drive a browser solved both, and each generation made them faster and less fragile.

| Date | Milestone | Source |
|---|---|---|
| Nov 3, 2004 | First commit in the Selenium repository (an import from an older version-control system) | [GitHub, SeleniumHQ/selenium](https://github.com/SeleniumHQ/selenium) |
| Jul 7, 2011 | Selenium 2.0.0 is tagged | [GitHub, SeleniumHQ/selenium](https://github.com/SeleniumHQ/selenium) |
| May 9, 2017 | First commit in the Puppeteer repository; v0.9.0 tagged August 16, 2017 | [GitHub, puppeteer/puppeteer](https://github.com/puppeteer/puppeteer) |
| Jun 5, 2018 | W3C publishes WebDriver as a Recommendation | [W3C](https://www.w3.org/TR/webdriver1/) |
| Nov 15, 2019 | First commit in the Playwright repository; v0.10.0 tagged January 31, 2020 | [GitHub, microsoft/playwright](https://github.com/microsoft/playwright) |
| Nov 25, 2024 | MCP launches with reference servers, including a Puppeteer server for browser automation | [Anthropic](https://www.anthropic.com/news/model-context-protocol) |

The dates are the first commits in each repository, which is not the same as a public release. **lowob** hasn't confirmed who created Selenium, so the name is left out. Where it stands today: scripted tools remain the standard for testing. AI agents that read a page and decide what to click are growing, and MCP servers expose browsers as tools. AI-agent dates sit on **lowob**'s [computer-use agent page](https://lowob.com/research/what-is-a-computer-use-agent/).

## Scripted tools vs AI browser agents

| | Scripted tool | AI browser agent |
|---|---|---|
| How it decides | Fixed steps and selectors | A model reads the page and decides |
| When the page changes | Often breaks | Handles change better |
| Predictability | High | Lower |
| Needs approval gates | For risky steps | Yes, more so |

Both can use the same underlying browser tools, including through MCP. RPA tools are a third group: they automate any desktop or web screen with recorded steps. And a computer use agent covers any app, not just a browser. See [what is a computer-use agent?](https://lowob.com/research/what-is-a-computer-use-agent/) and [what is an agent loop?](https://lowob.com/research/what-is-an-agent-loop/)

## What are the risks?

The big ones are terms of use, logins and mistakes. Read the site's terms on automated access, because some forbid it. Don't give a script or an agent your own password; use a dedicated account with the least access it needs. And require approval before it pays, sends, deletes or submits. See [what is an approval gate?](https://lowob.com/research/what-is-an-approval-gate/)

Scripts also break quietly when a page changes, because fixed selectors stop matching. Keep logs and screenshots so you can see where a run went wrong.

## How do MCP browser servers fit?

An MCP browser server exposes a browser as a set of tools an AI assistant can call. MCP launched on November 25, 2024 with reference servers including one for Puppeteer. It's the bridge between a model that decides and a browser that acts. See [what is the Model Context Protocol?](https://lowob.com/research/what-is-the-model-context-protocol/) and [agent tools, browsing and sandboxes](https://lowob.com/synapse/stack/agent-tools-browsing-and-sandboxes/)

## Copy this

Before you automate a browser (copy into your notes):

1. Check whether the site has an API or an export; use it first.
2. Read the site's terms of use on automated access.
3. Use a dedicated account with the least access needed.
4. Run it in a sandbox and keep logs and screenshots.
5. Require approval before it pays, sends, deletes or submits.

## What we'd do

List the sites your team clicks through by hand each week. For each, check for an API or an export first. Whatever's left is your real browser automation list. Start with the one that's read-only, run it in a sandbox, and add approval before anything that sends or pays. Questions about whether a particular site allows it are a matter for the site's terms and your counsel; this is general information, not legal advice.

## Common questions

### What is browser automation?

Software that controls a web browser to open pages, click, type and read content like a person. It's used to test websites, collect data and use sites that have no API.

### What is the difference between Selenium and Playwright?

Both drive browsers with code. Selenium's repository dates from November 3, 2004 and it implements the W3C WebDriver standard. Playwright, from Microsoft, started with a first commit on November 15, 2019. Features and speed differ, so test your own case.

### What is a headless browser?

A browser that runs without a visible window. It loads pages and runs scripts but shows nothing on screen, which makes it easier to run on servers. It's a mode, not a separate tool.

### Is browser automation the same as an AI agent?

No. A script follows fixed steps and breaks when the page changes. An AI browser agent reads the page and decides what to do, which handles change but is less predictable.

### Is browser automation legal?

It depends on the site's terms and the data. Read the terms and ask counsel for anything sensitive. This is general information, not advice.

### Why does it break?

Pages change and fixed selectors stop matching.

### Should I use an API instead?

Yes, when one exists.

### Can an AI agent log in for me?

It shouldn't hold your passwords. Use scoped accounts and approval.

## Sources

- [SeleniumHQ/selenium repository, history and tags](https://github.com/SeleniumHQ/selenium)
- [puppeteer/puppeteer repository, history](https://github.com/puppeteer/puppeteer)
- [microsoft/playwright repository, history](https://github.com/microsoft/playwright)
- [W3C, WebDriver Recommendation, June 5, 2018](https://www.w3.org/TR/webdriver1/)
- [Anthropic, Introducing the Model Context Protocol](https://www.anthropic.com/news/model-context-protocol)
- Related on **lowob**: [What is a computer-use agent?](https://lowob.com/research/what-is-a-computer-use-agent/), [What is an API?](https://lowob.com/research/what-is-an-api/), [What is a sandbox?](https://lowob.com/research/what-is-a-sandbox/)

Next move: book **lowob** SYNAPSE to connect your tools: [lowob.com/contact/?offer=synapse](/contact/?offer=synapse).

*Checked December 20, 2026. By the **lowob** RESEARCH.*

## Changelog

- December 20, 2026: First published.

## Related research

- [What Is a Computer-Use Agent?](https://lowob.com/research/what-is-a-computer-use-agent/)
- [What Is the Model Context Protocol (MCP)?](https://lowob.com/research/what-is-the-model-context-protocol/)
- [What Is an Approval Gate for AI Agents?](https://lowob.com/research/what-is-an-approval-gate/)
- [What Is an Agent Loop?](https://lowob.com/research/what-is-an-agent-loop/)
- [The Best Agent Tools for Browsing, Search and Sandboxes in 2027](https://lowob.com/synapse/stack/agent-tools-browsing-and-sandboxes/)
