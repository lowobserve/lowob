# Human-in-the-Loop vs Human-on-the-Loop

Source: https://lowob.com/research/human-in-the-loop-vs-human-on-the-loop/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-10-18
Updated: 2026-12-23
Function: Strategy

> Summary: In the loop, a person approves before an AI action takes effect. On the loop, the system acts and a person monitors and can stop it. Which fits each task.

Human-in-the-loop means a person approves each AI output before it takes effect. Human-on-the-loop means the system acts on its own while a person monitors, reviews afterwards and can intervene or stop it. In the loop is safer and slower, while on the loop is faster and depends on the monitoring being real. It makes sense to choose task by task, based on whether the action can be undone and who it reaches.

## What the two terms mean

If you want the in-the-loop pattern and what regulators expect of it, the explainer on [human-in-the-loop AI](https://lowob.com/research/what-is-human-in-the-loop-ai/) covers that. This page compares it with the on-the-loop alternative.

The vocabulary comes from two places, and the first is defense. The US Department of Defense's Directive 3000.09, updated in January 2023, distinguishes a semi-autonomous weapon system, which engages only targets "selected by an operator", from an autonomous one that, once activated, selects and engages targets "without further intervention by an operator." Within the autonomous class it names operator-supervised systems, designed so that operators can override them. That lines up with the in-the-loop and on-the-loop split, with a person either choosing each action or watching with the ability to halt.

In civilian AI policy, the European Commission's High-Level Expert Group on AI set out three models in its Ethics Guidelines for Trustworthy AI, presented on April 8, 2019. Human-in-the-loop (HITL) is the "capability for human intervention in every decision cycle of the system." Human-on-the-loop (HOTL) is intervention during the design cycle and "monitoring the system's operation." Human-in-command (HIC) is the capability to oversee the system's overall activity and "decide when and how to use the system in any particular situation."

The guidelines also state the trade-off plainly, which is that the less oversight a human can exercise, "the more extensive testing and stricter governance is required."

|  | Human-in-the-loop | Human-on-the-loop |
| --- | --- | --- |
| When the person acts | Before each output takes effect | During or after; the system does not wait |
| What the person does | Approves, edits or rejects each item | Monitors, samples, reviews exceptions, can stop |
| Speed | Limited by reviewer capacity | Limited by the system |
| Main failure | Rubber-stamping under volume | Nobody notices a drift until damage accumulates |
| Suits | Client-facing, irreversible or regulated actions | Internal, reversible, high-volume actions |
| Evidence it works | Edit and return rates, seeded-error catch rate | Exception reports read, time to halt, errors found in sampling |
| **lowob** autonomy dial | Level 1 draft, level 2 act with approval | Level 3 act and report |

Human-in-command sits above both. That's the person or group who decides whether a system is used at all and for which tasks, and who holds the [kill switch](https://lowob.com/research/what-is-an-ai-kill-switch/).

## What regulators expect from each

**The EU AI Act does not mandate one model.** From December 2, 2027 for Annex III systems, Article 14 requires high-risk systems to allow effective oversight, and says measures shall be "commensurate with the risks, level of autonomy and context of use." The overseer must be able to understand the system's limits, stay aware of over-reliance on its output, "disregard, override or reverse" an output, and interrupt it through a "stop" button or similar. Those requirements fit either model, but on-the-loop designs must make the stop path genuinely available.

**UK data protection now gives more room to automate.** Since [February 5, 2026](https://www.aoshearman.com/en/insights/ao-shearman-on-data/key-data-protection-changes-under-the-data-use-and-access-act-2025-comes-into-force), the Data (Use and Access) Act 2025 has allowed more solely automated decisions with legal or similarly significant effects, with safeguards. People must be told, be able to comment, get human review and contest the result. Stricter limits remain for special category data, such as health data. A review counts only if the person can actually change the outcome.

**Each model fails differently.** In the loop, the risk is automation bias, where approvals become a reflex as volume rises, and that's why the AI Act names over-reliance explicitly. On the loop, the risk is silence, where the system acts correctly for weeks, monitoring lapses, and an error repeats a thousand times before anyone reads a report.

## Which to choose

Run each task through four tests, and if any answer lands in the "in the loop" column, keep the task in the loop.

| Test | In the loop | On the loop |
| --- | --- | --- |
| Can the action be undone cheaply? | No: a sent email, a signed quote, a payment | Yes: a CRM field, a tag, an internal note |
| Does it reach a client or the public? | Yes | No |
| Does it affect an individual's rights or money? | Yes, and UK automated decision safeguards may apply | No |
| Is there a track record on this task? | Not yet | Weeks of logged runs with low edit rates |

Here are some commercial examples, all of them illustrative:

- **In the loop:** follow-up emails to prospects, proposal text, discount approvals, contract changes, anything posted publicly.
- **On the loop:** updating deal stages from meeting notes, filling missing CRM fields, tagging inbound leads, deduplicating contacts, with a daily change report and a named reviewer.
- **Not yet automated:** pricing decisions and anything where the reason matters more than the speed.

If you move a task from in the loop to on the loop, make it a recorded decision with evidence, because letting it drift there is a risk. A rising approval rate is weak evidence, since it also goes up as reviewers get tired. Seeded errors, sampled audits and edit rates tell you more.

## The lowob view

**lowob**'s [autonomy dial](https://lowob.com/research/what-is-an-ai-autonomy-level/) maps directly onto the two terms, with levels 1 and 2 in the loop, level 3 on the loop and level 4 out of it. The rule for the commercial line is that nothing sends without a person, so anything client-facing stays at level 1 or 2.

In the enterprise brain loop of store, wiring, record, reasoning and learning, both models only work if you keep the record. In the loop, the record holds who approved what, when and on which evidence. On the loop, it holds every action taken, so the monitor has something to read and the learning stage has outcomes to write back. Without that log, an on-the-loop agent is really an out-of-the-loop agent with a dashboard.

## What lowob would do

- **In the loop means approval first.** Use it for anything client-facing, irreversible or affecting an individual.
- **On the loop means monitoring after.** Use it for internal, reversible, high-volume work with a track record.
- **Name the person in command.** Someone decides where each system is used and holds the stop button.
- **Move tasks on evidence.** It takes seeded errors and audits, not approval rates, to justify moving a task along the dial.

## Common questions

### What is the difference between human-in-the-loop and human-on-the-loop?

Human-in-the-loop means a person approves each AI output before it takes effect. Human-on-the-loop means the system acts and a person monitors, reviews afterwards and can intervene or stop it.

### What is human-in-command in AI?

It's a term from the EU's 2019 Ethics Guidelines for Trustworthy AI for the capability to oversee an AI system's overall activity and decide when and how it's used in any situation.

### Does the EU AI Act require human-in-the-loop?

No single model is mandated. Article 14 requires oversight proportionate to risk, autonomy and context, including the ability to override outputs and stop the system.

### When is human-on-the-loop acceptable?

It's acceptable for actions that are internal, cheap to reverse and have a logged track record, with a named reviewer who reads the exception reports and can halt the system.

## Sources and notes

- [European Commission High-Level Expert Group on AI, Ethics Guidelines for Trustworthy AI: Requirements of Trustworthy AI](https://ec.europa.eu/futurium/en/ai-alliance-consultation/guidelines/1.html), text hosted on the Commission's Futurium platform; publication date confirmed by the [Commission's library page](https://digital-strategy.ec.europa.eu/en/library/ethics-guidelines-trustworthy-ai), April 8, 2019. Non-binding expert guidance.
- [Regulation (EU) 2024/1689 (AI Act), Article 14: Human oversight](https://www.springlex.eu/en/packages/ai-act/ai-act-regulation/article-14/), Official Journal text via SpringLex, July 12, 2024. Applies to high-risk systems only.
- [UK Information Commissioner's Office, What is the impact of Article 22 of the UK GDPR on fairness?](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/guidance-on-ai-and-data-protection/how-do-we-ensure-fairness-in-ai/what-is-the-impact-of-article-22-of-the-uk-gdpr-on-fairness), regulator guidance. Applies to decisions about individuals under UK law. The ICO says it's under review because of the Data (Use and Access) Act, so it still describes the older, tighter rule.
- [A&O Shearman, Key data protection changes under the Data (Use and Access) Act 2025](https://www.aoshearman.com/en/insights/ao-shearman-on-data/key-data-protection-changes-under-the-data-use-and-access-act-2025-comes-into-force), 2026, read December 23, 2026. Law-firm summary and the source for the February 5, 2026 start date and the wider choice of lawful basis.
- [DefenseScoop, Pentagon updates guidance for development, fielding and employment of autonomous weapon systems](https://defensescoop.com/2023/01/25/pentagon-updates-guidance-for-development-fielding-and-employment-of-autonomous-weapon-systems/), January 25, 2023. Trade press report of DoD Directive 3000.09; definitions as quoted there.
- The four tests, commercial examples and dial mapping are **lowob**'s working method.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Human-in-the-Loop vs Human-on-the-Loop. **lowob**. Published October 18, 2026, updated December 23, 2026. [https://lowob.com/research/human-in-the-loop-vs-human-on-the-loop/](https://lowob.com/research/human-in-the-loop-vs-human-on-the-loop/)

BibTeX

```
@online{lowob2026humanintheloopvshumanont,
  author  = {{lowob RESEARCH}},
  title   = {Human-in-the-Loop vs Human-on-the-Loop},
  organization = {lowob},
  date    = {2026-10-18},
  urldate = {2026-10-18},
  url     = {https://lowob.com/research/human-in-the-loop-vs-human-on-the-loop/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added a source for the February 5, 2026 change to UK rules on automated decisions, and noted that the ICO guidance is under review.
- Oct 18, 2026: First published.

## Next move

List every AI task your team runs and mark each one as in the loop or on the loop. For the on-the-loop ones, name the person who reads each change report and check when they last did.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
