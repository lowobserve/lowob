# What Is Browser Automation?

Source: https://lowob.com/research/what-is-browser-automation/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: Browser automation is software that opens pages, clicks, types and reads like a person. How scripts and AI agents differ, the risks and what to check.

**Browser automation is the use of software to control a web browser, so that it opens pages, clicks, types and reads content the way a person would.** It is used for testing websites, collecting data and filling in forms where no API exists. Tools such as Selenium, Puppeteer and Playwright drive the browser with code. AI browser agents add a model that decides what to click, which is more flexible and also less predictable.

**IN SHORT:** Browser automation makes software use a web browser for you, clicking and typing like a person would. A script follows fixed steps, and an AI agent decides as it goes.

## Key facts

| Field | Value |
| --- | --- |
| Term | Browser automation |
| Also called | Web automation, browser testing, headless browsing (one mode), web scraping (one use) |
| Created by | No single creator. Selenium: Jason Huggins at ThoughtWorks, 2004. Puppeteer: the Google Chrome team. Playwright: Microsoft |
| First released | Selenium repository first commit November 3, 2004, an import from an older system; Selenium 2.0.0 tagged July 7, 2011 ([GitHub](https://github.com/SeleniumHQ/selenium)) |
| W3C standard | W3C WebDriver Recommendation, June 5, 2018 ([W3C](https://www.w3.org/TR/webdriver1/)) |
| Standard body | W3C (WebDriver). The Chrome DevTools Protocol is a Google protocol, not a standard |
| Main tools | Selenium, Puppeteer, Playwright |
| Related terms | Headless browser, WebDriver, scraping, computer use agent, RPA, MCP browser server, test automation |
| Checked | December 20, 2026 |

## What is browser automation?

It's a program doing what you'd do in a browser tab. Say a supplier has a portal with no API and someone downloads a price list from it every Monday. A browser automation script can sign in, click Reports, pick the date and save the file. It can break the day the supplier moves a button, and that's why many teams prefer an API when one exists.

## What is it used for?

It gets used for three jobs.

- **Testing websites.** After every change, the same clicks run in a real browser without anyone clicking by hand.
- **Using sites with no API.** Think of forms, portals and dashboards that give you a screen and nothing else.
- **Collecting data.** This is often called scraping, and it's one use of automation that comes with its own legal and etiquette questions.

## How does it work?

A tool starts a browser, often headless, which means it has no visible window, and sends it commands. The W3C WebDriver standard is the common way to do that, and the Chrome DevTools Protocol is another route for Chrome-based browsers. The tool loads a page, finds elements by selector, or by a model's reading of the page, then clicks, types and reads.

![A task starts; the tool opens a browser; it loads a page and finds elements; it clicks, types and reads; risky steps wait for approval; the result is saved or returned.](https://lowob.com/assets/research/visuals/what-is-browser-automation-2.svg)

A script or agent drives the browser

Text version of this visual

1. Trigger: A task starts: Test run, schedule or request.
2. Tool call: The tool opens a browser: Often headless.
3. Agent step: It loads a page and finds elements: By selector or by a model's reading.
4. Agent step: It clicks, types and reads: Like a person.
5. Person approves: Risky steps need approval: Payments, sends, deletes.
6. Output: The result is saved or returned: Data, screenshots, a log.

Notice the approval step before the end. Payments, sends and deletes are where an unattended run does damage.

Headless is a mode, not a tool, and most automation tools support it.

## How did it come about?

It came out of teams needing to test websites in real browsers without clicking by hand, and to use sites with no API. Scripts that drive a browser gave them a way to do both.

| Date | Milestone | Source |
| --- | --- | --- |
| Nov 3, 2004 | First commit in the Selenium repository (an import from an older version-control system) | [GitHub, SeleniumHQ/selenium](https://github.com/SeleniumHQ/selenium) |
| Jul 7, 2011 | Selenium 2.0.0 is tagged | [GitHub, SeleniumHQ/selenium](https://github.com/SeleniumHQ/selenium) |
| May 9, 2017 | First commit in the Puppeteer repository; v0.9.0 tagged August 16, 2017 | [GitHub, puppeteer/puppeteer](https://github.com/puppeteer/puppeteer) |
| Jun 5, 2018 | W3C publishes WebDriver as a Recommendation | [W3C](https://www.w3.org/TR/webdriver1/) |
| Nov 15, 2019 | First commit in the Playwright repository; v0.10.0 tagged January 31, 2020 | [GitHub, microsoft/playwright](https://github.com/microsoft/playwright) |
| Nov 25, 2024 | MCP launches with reference servers, including a Puppeteer server for browser automation | [Anthropic](https://www.anthropic.com/news/model-context-protocol) |

The dates are the first commits in each repository, which isn't the same as a public release. Jason Huggins built Selenium's first version at ThoughtWorks in Chicago in 2004, according to [Selenium's own history page](https://www.selenium.dev/history/). Where things stand today, scripted tools are still the usual choice for testing. AI agents that read a page and decide what to click are the newer approach, and MCP servers expose browsers as tools. You'll find the AI-agent dates on **lowob**'s [computer-use agent page](https://lowob.com/research/what-is-a-computer-use-agent/).

## Scripted tools vs AI browser agents

|  | Scripted tool | AI browser agent |
| --- | --- | --- |
| How it decides | Fixed steps and selectors | A model reads the page and decides |
| When the page changes | Often breaks | Handles change better |
| Predictability | High | Lower |
| Needs approval gates | For risky steps | Yes, more so |

Both can use the same underlying browser tools, including through MCP. RPA tools are a third group: they automate any desktop or web screen with recorded steps. And a computer use agent covers any app, not just a browser. See [what is a computer-use agent?](https://lowob.com/research/what-is-a-computer-use-agent/) and [what is an agent loop?](https://lowob.com/research/what-is-an-agent-loop/)

## What are the risks?

The big ones are terms of use, logins and mistakes. Some sites forbid automated access, so read the site's terms on it. Don't give a script or an agent your own password, and use a dedicated account with the least access it needs instead. Require approval before it pays, sends, deletes or submits. See [what is an approval gate?](https://lowob.com/research/what-is-an-approval-gate/)

Scripts can also break quietly when a page changes and fixed selectors stop matching, so keep logs and screenshots that show you where a run went wrong.

## How do MCP browser servers fit?

An MCP browser server turns a browser into a set of tools that an AI assistant can call, which makes it the bridge between a model that decides and a browser that acts. MCP launched on November 25, 2024 with reference servers including one for Puppeteer. See [what is the Model Context Protocol?](https://lowob.com/research/what-is-the-model-context-protocol/) and [agent tools, browsing and sandboxes](https://lowob.com/synapse/stack/agent-tools-browsing-and-sandboxes/)

## Copy this

Before you automate a browser (copy into your notes):

1. Check whether the site has an API or an export; use it first.
2. Read the site's terms of use on automated access.
3. Use a dedicated account with the least access needed.
4. Run it in a sandbox and keep logs and screenshots.
5. Require approval before it pays, sends, deletes or submits.

## What lowob would do

Write down the sites your team clicks through by hand each week. Check each one for an API or an export first, and whatever's left is your real browser automation list. Start with the one that's read-only, run it in a sandbox, and add approval before anything that sends or pays. Whether a particular site allows it is a matter for the site's terms and your counsel. This is general information, not legal advice.

## Common questions

### What is browser automation?

Software that controls a web browser to open pages, click, type and read content like a person. It's used to test websites, collect data and use sites that have no API.

### What is the difference between Selenium and Playwright?

Both drive browsers with code. Selenium's repository dates from November 3, 2004, and Selenium implements the W3C WebDriver standard. Playwright comes from Microsoft, and its first commit was on November 15, 2019. Features and speed differ, so test them on your own case.

### What is a headless browser?

It's a browser that runs without a visible window. It loads pages and runs scripts but doesn't show anything on screen, which makes it easier to run on servers. It's a mode and not a separate tool.

### Is browser automation the same as an AI agent?

No. A script follows fixed steps and often breaks when the page changes, while an AI browser agent reads the page and decides what to do, so it handles change better but it's less predictable.

### Is browser automation legal?

It depends on the site's terms and the data. Read the terms and ask counsel for anything sensitive. This is general information, not advice.

### Why does it break?

Pages change and fixed selectors stop matching.

### Should I use an API instead?

Yes, when one exists.

### Can an AI agent log in for me?

It shouldn't hold your passwords. Use scoped accounts and approval.

In this series · AI terms

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Have everyone on your team note down each website they sign in to just to copy something out or type something in. Cross off any that have an API or an export, and bring the rest to a call with the read-only ones at the top.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-what-is-browser-automation) Starts with a free one-hour consultation.

## Sources

- [SeleniumHQ/selenium repository, history and tags](https://github.com/SeleniumHQ/selenium)
- [puppeteer/puppeteer repository, history](https://github.com/puppeteer/puppeteer)
- [microsoft/playwright repository, history](https://github.com/microsoft/playwright)
- [W3C, WebDriver Recommendation, June 5, 2018](https://www.w3.org/TR/webdriver1/)
- [Anthropic, Introducing the Model Context Protocol](https://www.anthropic.com/news/model-context-protocol)
- Related on **lowob**: [What is a computer-use agent?](https://lowob.com/research/what-is-a-computer-use-agent/), [What is an API?](https://lowob.com/research/what-is-an-api/), [What is a sandbox?](https://lowob.com/research/what-is-a-sandbox/)

[Selenium, Selenium History](https://www.selenium.dev/history/)

Next move: book **lowob** SYNAPSE to connect your tools: [lowob.com/contact/?offer=synapse](https://lowob.com/contact/?offer=synapse).

*Checked December 20, 2026. By* ***lowob*** *RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is Browser Automation?. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/what-is-browser-automation/](https://lowob.com/research/what-is-browser-automation/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added Selenium's own history page as the source for its origin and removed an unsourced claim about each generation of tools.
- December 20, 2026: First published.
