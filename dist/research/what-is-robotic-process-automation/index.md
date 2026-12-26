# What Is Robotic Process Automation (RPA) in the Age of Agents?

Source: https://lowob.com/research/what-is-robotic-process-automation/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-07-28
Updated: 2026-12-23
Function: Strategy

> Summary: RPA is software that copies a person's clicks and keystrokes to run rule-based tasks across apps, often where no API exists. How it fits beside AI agents.

Robotic process automation (RPA) is software that repeats a person's actions on a screen, such as clicking, typing and copying data between applications, to run rule-based tasks. It is most useful where a system has no API or connector. Alongside AI agents, RPA is usually the part that carries out the fixed steps, while a model does the reading and judgment a script can't.

## What RPA means

An RPA robot is a script that drives a user interface. It opens an application, reads a value from a field, pastes it into another system and clicks submit, exactly as a person would. Microsoft's training material describes Power Automate for desktop recording "mouse clicks, keyboard inputs, and data entry" and extracting information from the screen.

The appeal is that no integration project is needed. Many older finance, logistics and insurance systems expose no API, so the screen is the only way in. Microsoft says desktop flows are a valid route "when no other alternative is available, or when developing an integration would be expensive and time-consuming."

The weaknesses come from that same design. A robot that depends on a screen layout breaks when the layout changes, and while it handles structured inputs well, it handles unstructured ones poorly and follows its script even when the situation calls for something else.

| RPA is | RPA is not |
| --- | --- |
| A script that repeats on-screen actions | A model that interprets or decides |
| Strong on stable, rule-based, high-volume tasks | Suited to emails, contracts or call transcripts on its own |
| A way into systems with no API | A replacement for a proper integration where one exists |
| Predictable and easy to audit step by step | Tolerant of screens or fields that change without notice |

## How RPA and agents fit together

The vendors that built the RPA market now sell it as one layer of a larger system. UiPath describes agentic automation as "the orchestration of agents, robots, and humans in a unified automation ecosystem." In that design an agent reads an unstructured input and decides what should happen, a robot carries out the fixed steps in the systems that have no API, and a person approves anything with consequences.

Gartner's evaluation of the market has moved the same way. Its business orchestration and automation technologies category covers platforms that automate processes "with varying degrees of autonomy", and requires support for agent orchestration and governance. Listings in the category show the incumbents positioning around it: SS&C Blue Prism, for one, describes its WorkHQ platform as extending "existing RPA and BPM investments rather than replacing them."

| Layer | Role | Commercial example (illustrative) |
| --- | --- | --- |
| Model or agent | Reads unstructured input, proposes a decision | Reads a customer email asking to change an order |
| Workflow or orchestrator | Routes the case and enforces approval rules | Sends the proposed change to the account owner |
| RPA robot | Executes fixed steps in a legacy screen | Updates the order in an older ERP with no API |
| Person | Approves or rejects | Account owner confirms before anything changes |

This is the **lowob** [autonomy dial](https://lowob.com/research/what-is-an-ai-autonomy-level/) applied to automation. The agent sits at level 1 or 2, drafting or acting with approval, and the robot only executes what's been approved.

## When to use RPA, an API or an agent

The order of preference is straightforward. Use an API or a native connector first, because it's faster and doesn't break when a screen changes. RPA comes second, for legacy systems where the screen is the only interface, and a model or an agent only needs adding where a step calls for interpretation or judgment.

| Situation | Better choice |
| --- | --- |
| The system has an API and the rules are fixed | Workflow automation over the API |
| No API, stable screens, fixed rules | RPA |
| Unstructured input, fixed destination | Workflow with a model step, RPA if the destination has no API |
| Steps vary case by case and need judgment | Agent proposing, robot executing, person approving |

Three mistakes keep coming up. The first is automating a broken process, because a robot that copies bad data between systems just copies it faster. The second is leaving robots without owners. Unattended robots log in with credentials, so each one needs a named owner, scoped access and an entry in the AI and automation inventory, the same as an agent identity. The third is treating an agent as a cheaper robot, when a deterministic robot is more predictable and easier to audit than a model choosing its own path wherever the steps are fixed.

Take the order change from the table above. The customer's email goes to a model, which pulls out the order and the change they want and drafts the update. The account owner checks the draft against the original email and approves it, and only then does the robot type it into the ERP. If that ERP gets an API later, you swap out the robot and keep everything else.

It also shows when a robot isn't worth building. If the screen changes often, nobody will own the login, or an API is already on the way, leave that last step with a person for now, because you could spend more time fixing the robot than it saves.

## What lowob would do

- **RPA drives screens. It doesn't make decisions.** It repeats fixed actions where no API exists.
- **APIs come first.** Use RPA for legacy systems, and only where no connector works.
- **Agents decide, robots execute.** Vendor platforms now combine the two, with people approving.
- **Every robot needs an owner.** Unattended bots hold credentials and belong in the inventory.

## Common questions

### What is robotic process automation in simple terms?

Software that repeats the clicks, keystrokes and copy-paste steps a person would make on screen, so that rule-based tasks run without someone doing them by hand.

### Is RPA the same as AI?

No. A classic RPA robot follows a script and makes no judgments. It is often combined with AI models that read documents or decide what the robot should do.

### Will AI agents replace RPA?

AI agents will replace RPA in some tasks, but RPA is still useful where the steps are fixed and systems don't have APIs. Vendors now sell robots and agents together, with the agents deciding and the robots executing.

### What is the difference between attended and unattended RPA?

Attended robots are started by a user at their own machine. Unattended robots run on their own, typically on virtual machines, without a person present.

## Sources and notes

- [Microsoft Learn, Power Automate for desktop](https://learn.microsoft.com/en-us/training/modules/robotic-process-automation/2-pad), accessed November 2026. Vendor training material on RPA, legacy apps, attended and unattended runs.
- [UiPath, About agents](https://docs.uipath.com/agents/automation-cloud/latest/user-guide/about-agents), accessed November 2026. Vendor documentation on robots, agents and agentic automation.
- [Gartner Peer Insights, Business orchestration and automation technologies](https://www.gartner.com/reviews/market/business-orchestration-and-automation-technologies), accessed November 2026. Market definition and vendor listings; listing text is vendor-supplied.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is Robotic Process Automation (RPA) in the Age of Agents?. **lowob**. Published July 28, 2026, updated December 23, 2026. [https://lowob.com/research/what-is-robotic-process-automation/](https://lowob.com/research/what-is-robotic-process-automation/)

BibTeX

```
@online{lowob2026whatisroboticprocessauto,
  author  = {{lowob RESEARCH}},
  title   = {What Is Robotic Process Automation (RPA) in the Age of Agents?},
  organization = {lowob},
  date    = {2026-07-28},
  urldate = {2026-07-28},
  url     = {https://lowob.com/research/what-is-robotic-process-automation/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added a worked example of an order change going from model to person to robot, and when a robot isn't worth building.
- December 23, 2026: Named the vendor behind a quoted listing and corrected the wording of a Gartner market definition quote.
- Jul 28, 2026: First published.

## Next move

Ask IT for a list of every unattended robot and scheduled automation running today, with the account each one logs in as. Give each an owner, and mark the ones that touch customer data for review first.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
