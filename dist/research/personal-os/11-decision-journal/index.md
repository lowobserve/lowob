# Write down how you decide: a decision journal

Source: https://lowob.com/research/personal-os/11-decision-journal/
Publisher: lowob (https://lowob.com/)
Author: lowob CORTEX
Published: 2026-12-03
Updated: 2026-12-13
Function: Strategy

> Summary: Teach an assistant how you decide: a five-field decision journal, a prediction log, and the agreement score that shows what your personal OS has earned.

*Chapter 11 of 25 · [Build Your Personal OS in 2027](https://lowob.com/research/personal-os/) · Part III: The core and the gateways*

Five fields per decision, so your assistant learns your judgment and you learn from your own track record.

*Updated December 13, 2026 · Next review: June 2027*

*Destination: your digital twin. Nobody is there yet. This is how to build toward it.*

<section id="answer">

**IN SHORT:** Your rules say what you've already decided. Your reasoning says *how* you decide, and it's the part of you no product can copy, because it was never written down. The decision journal fixes that with a light habit: for each significant decision, five fields (the decision, the evidence, what else you considered, what would change your mind, and later, what happened). Alongside it runs a **prediction log**: for routine decisions, your OS guesses first, you decide, and you record whether it matched. Over months, the journal makes your assistant's suggestions sound like your thinking, and the prediction log produces an **agreement score** per domain. That score is the honest measure of how close your OS is to a digital twin, and the gate for giving it more autonomy.

</section>

**Go deeper:** [The Company Brain, Chapter 13](https://lowob.com/research/company-brain/13-capturing-reasoning/) captures reasoning for a team, and [Calibration Is the Honest Learning Signal](https://lowob.com/research/calibration-is-the-honest-learning-signal/) explains the agreement score's logic.

## Key facts

| Fact | As of | Source |
|---|---|---|
| Independent re-runs of vendor AI memory scores of 92% to 97% produced 49% to 74% | Q3 2026 | [Mnemoverse round-up](https://mnemoverse.com/docs/library/ai-memory-solutions-2026-q3) |
| The best frontier model scored roughly 60% on a long-horizon memory benchmark | Oct 2025 | [Patronus MEMTRACK](https://arxiv.org/abs/2510.01353) |
| A test of assistants reading ten years of Apple Watch data produced discouraging results | Jan 2026 | [MacRumors, on a Washington Post test](https://www.macrumors.com/2026/01/27/chatgpt-apple-health-integration-flaws/) |

![The decision journal's five fields, and the prediction log producing an agreement score by domain.](https://lowob.com/assets/research/personal-os/11-decision-journal-1.svg)

*Chart: **lowob** RESEARCH.* [Link to this chart](#figure-1)

## Why Sam took the job

When Sam turned down a promotion that would have meant moving cities, his assistant had no idea why. Six months later, when a similar offer came in, it drafted an enthusiastic acceptance, because the offer matched his profile ("ambitious, wants to lead a team") and the record showed he'd negotiated hard on the last one.

What the record didn't show: he'd turned it down because his father was unwell and he wanted to be within a two-hour drive. He'd said that out loud to two people and written it nowhere.

That's the reasoning gap. The record knows what you did; it rarely knows why. Without the why, an assistant extrapolates from what you did, which is exactly how it gets the next decision wrong.

## What are the five fields?

For every significant decision, write five fields, the same day. It takes five minutes.

| Field | What to write | Example (Sam) |
|---|---|---|
| **Decision** | What you decided, in one line | Declined the regional director role in Denver |
| **Evidence** | What you based it on, with links to the record where possible | Dad's diagnosis (Oct); the role required relocating within 60 days; current role has a promotion path in 12 to 18 months |
| **Alternatives** | What else you considered | Accept and commute monthly; negotiate a delayed start; accept and move Dad |
| **What would change my mind** | The condition under which you'd decide differently | Dad's treatment finishes and he's stable; or a remote-first version of the role |
| **Outcome** (added later) | What actually happened, and whether you'd decide the same | Added April: promoted internally in March; would decide the same |

The fourth field is the one that matters most. It turns a justification into a rule your OS can apply: next time, it can ask "is your dad's situation the same?" instead of drafting a yes.

## What counts as significant

You don't journal what to have for lunch. You journal decisions that are:

- **Costly:** money, time or relationships at stake.
- **Recurring in kind:** job offers, big purchases, family commitments, invitations of a certain type.
- **Surprising to others:** anything someone close to you would ask "why?" about.
- **Ones you'd want to remember:** "why did I pick this school, this insurer, this contractor?"

Most people write two to five entries a week. Ten minutes at the weekly review catches anything missed ([Chapter 24](https://lowob.com/research/personal-os/24-running-it/)).

## Make it easy to write

- **Voice it.** A phone automation that turns a voice memo into a journal entry ([Chapter 13](https://lowob.com/research/personal-os/13-build-your-own-connectors/)) makes it a 60-second habit.
- **Let the OS draft it.** After you make a decision in a conversation with your assistant, ask it to draft the five fields for you to correct.
- **Keep it in your core,** as one document or a simple table, so any assistant can read it ([Chapter 3](https://lowob.com/research/personal-os/03-own-the-core/)).
- **Keep it private by default.** Mark entries about other people's health, money or relationships as restricted, like the Health folder.

## The prediction log: where the twin starts

The journal teaches your OS how you think. The prediction log tests whether it learned.

For **routine** decisions in a domain, before you decide, let the OS predict. Then decide yourself, and record whether it matched.

| Date | Domain | Decision | OS predicted | I decided | Match? |
|---|---|---|---|---|---|
| Dec 1 | Invitations | Neighbor's party Saturday | Decline (soccer game) | Decline | Yes |
| Dec 1 | Email | Reply needed today? (7 emails) | 3 need replies | Same 3 | Yes |
| Dec 2 | Money | Renew photo-editing plan | Cancel (unused 3 months) | Cancel | Yes |
| Dec 3 | Time | Book dentist | Thursday 4 p.m. | Tuesday 11 a.m. (Thursday is pickup) | No |

The miss is as useful as the matches: the OS didn't know Thursday is pickup day. That becomes a rule.

**Good domains for prediction:** which emails need a reply, which invitations you'd decline, when you'd schedule things, which renewals you'd question, what you'd order for the weekly shop, how you'd split family logistics.

**Bad domains for prediction:** anything new, high-stakes or emotional. Those stay yours, and the journal records them.

## How do you measure the agreement score?

After a month, count matches per domain:

![Scheduling lags the other domains after three months: agreement scores of email triage 94%, invitations 91%, renewals 88%, scheduling 76%.](https://lowob.com/assets/research/personal-os/11-decision-journal-2.svg)

*Chart: **lowob** RESEARCH. Composite example.* [Link to this chart](#figure-2)

| Domain | Predictions | Matches | Agreement |
|---|---|---|---|
| Email triage | 120 | 113 | 94% |
| Invitations | 22 | 20 | 91% |
| Renewals | 16 | 14 | 88% |
| Scheduling | 34 | 26 | 76% |

The agreement score is your evidence for [Chapter 25](https://lowob.com/research/personal-os/25-destination-digital-twin/). A domain that holds a high score for long enough can be promoted: from predicting, to drafting the action for your approval, to acting alone where the stakes are low and reversible. A domain whose score drops tells you something changed in your life that the OS hasn't caught up with.

Be honest about scale. Independent tests keep finding AI memory far less reliable than vendors claim. Your agreement score is the only number about *your* twin that you can trust, because you made it.

## What the OS may do with your reasoning

| Action | OS alone | You approve | Only you |
|---|---|---|---|
| Read the journal and use it in suggestions | Yes | |  |
| Draft journal entries from conversations | Yes | |  |
| Make predictions and log them | Yes | |  |
| Mark a prediction matched or missed | |  | Only you |
| Add a new rule from a miss | | Yes | |
| Share journal contents with anyone | |  | Never |

## What are the red flags in a decision journal?

- **Only big decisions.** The twin is built from small, frequent ones: invitations, renewals, scheduling.
- **No "what would change my mind" field.** Without it, the journal records outcomes and loses the reasoning.
- **Writing the reason after you know how it turned out.** Write it at the time.
- **An agreement score you never check.** It's the only honest measure of whether the OS knows you.
- **Predictions on health or family judgments.** Keep those out entirely ([Chapter 21](https://lowob.com/research/personal-os/21-health-and-body/)).

## What changes for different lives?

| Life | Decisions worth logging first |
|---|---|
| Busy professional | Meeting invitations, travel choices, which emails get a same-day reply |
| Parent | Which activities to say yes to, carpool swaps, weekend plans |
| Self-employed | Which inquiries to take, pricing exceptions, when to say no |
| Investor or saver | Why you bought, sold or held, and what would change your mind (never let the OS act) |

## How long does it take to keep?

Two minutes per significant decision, and a voice note works. The prediction log is quicker: the OS predicts, you tick whether it matched. Expect 10 to 30 logged predictions a week in a busy domain.

## How will you know it's working?

![The decision journal over 90 days: day 30, decisions logged in two domains; day 60, predictions logged weekly; day 90, an agreement score above 90% in at least one domain.](https://lowob.com/assets/research/personal-os/11-decision-journal-3.svg)

*Chart: **lowob** RESEARCH.* [Link to this chart](#figure-3)

## What objections come up?

**"I don't make many decisions worth writing down."** You make dozens a week: which invitations to accept, which renewals to keep, which email gets a reply today. Those are exactly the ones a twin can learn.

**"Writing my reasoning feels like homework."** Two minutes, or a ten-second voice note. Skip any week you like; the journal is useful even when it's patchy.

**"I don't want an AI predicting me."** Then keep the journal for yourself and leave the prediction log off. Your reasoning is still worth recording.

## A deeper example: one month of predictions

Sam logged invitations for a month. The OS predicted accept or decline for each before she decided. Week 1: 11 of 15 matched. She noticed the misses were all weeknight dinners with people she hadn't seen in a year, and wrote a rule: "Say yes to people I haven't seen in a year, even on weeknights." Week 4: 18 of 19 matched. The rule did more than any amount of model memory would have. *(Composite example.)*

## Three ways to do it

| | On your own | With the right tools | With **lowob** |
|---|---|---|---|
| What it looks like | The two worksheets below | A notes app with a decision template ([notes picks](https://lowob.com/research/lowob-top-picks-2027-personal-notes/)); see also [tools for a founder's decision ledger](https://lowob.com/research/top-5-tools-for-a-founders-decision-ledger/) | [**lowob** CORTEX](https://lowob.com/contact/?offer=cortex&source=pos-ch11-ways): the journal and the prediction log, set up with you |

## Tools for this chapter

To compare the apps that do this job, start with these two lists in **lowob** CORTEX. Each one says what the app can read, what it can do on its own and what it costs.

- [The Best Notes Apps and Document Tools for 2027](https://lowob.com/cortex/stack/notes-and-documents/)
- [The Best AI Personal Assistants for 2027](https://lowob.com/cortex/stack/ai-personal-assistants/)
- [Build your own stack with **lowob** CORTEX](https://lowob.com/cortex/builder/)

## Scenario

Sam keeps a short decision journal during the raise: which investors he chose, why, and what he'd do differently next round.

Read the portrait: [A Personal OS for Founders and Investors](https://lowob.com/research/personal-os-for-founders-and-investors/)

## More from **lowob** RESEARCH

- [What Is a Decision Record?](https://lowob.com/research/what-is-a-decision-record/)
- [Decision Record Template](https://lowob.com/research/decision-record-template/)
- [Two People: The Founder's Ledger](https://lowob.com/research/two-people-the-founders-ledger/)
- [The Field That Makes a Record a Judgment](https://lowob.com/research/the-field-that-makes-a-record-a-judgment/)

## If you already know this:

The fourth field (what would change your mind) is the one that teaches. The prediction log is the one that measures. Start predicting in two routine domains (email triage and invitations are easiest), score monthly, and only promote a domain when its score has held for months.

## What **lowob** would do

1. **Create the journal** in your core with the five fields.
2. **Write entries for your last three significant decisions,** from memory.
3. **Pick two routine domains** and start the prediction log this week.
4. **Score monthly** at the review.
5. **Turn every miss into a rule** or a journal entry.

## Worksheet: the decision journal

| Date | Decision | Evidence | Alternatives | What would change my mind | Outcome (later) |
|---|---|---|---|---|---|
| |  | |  | |  |

## Worksheet: the prediction log

| Date | Domain | Decision | OS predicted | I decided | Match? | New rule? |
|---|---|---|---|---|---|---|
| |  | |  | |  | |

## Common questions

**What is a decision journal?** A short record of significant decisions: what you decided, on what evidence, what else you considered, what would change your mind, and later, what happened. It improves your own decisions and teaches an assistant how you think.

**How do I teach AI how I think?** Write down your reasoning as well as your preferences: a decision journal with the "what would change my mind" field, plus standing rules. Then measure it with a prediction log.

**Can AI make decisions for me?** For routine, low-stakes, reversible decisions, it can earn that, domain by domain, once a prediction log shows it agrees with you consistently. For new or important decisions, no.

**How much time does this take?** Five minutes per significant decision, a few seconds per prediction, and ten minutes a month to score.

**What's the difference between a decision journal and a diary?** A diary records what happened. A decision journal records why you chose, what you weighed and what would change your mind.

**How high should the agreement score be before the OS acts?** Above 90% for a month in that domain, and only for low-stakes, reversible actions.

## Next move

Write three journal entries and start predicting in two domains. Then read [Chapter 12: connectors and MCP](https://lowob.com/research/personal-os/12-connectors-and-mcp/). For the company version, see [The Company Brain, Chapter 13](https://lowob.com/research/company-brain/13-capturing-reasoning/). To set it up with help, [book **lowob** CORTEX](https://lowob.com/contact/?offer=cortex&source=pos-ch11).

*Previous: [Chapter 10: Your mind on paper](https://lowob.com/research/personal-os/10-profile-rules-voice/) · Next: [Chapter 12: Gateways](https://lowob.com/research/personal-os/12-connectors-and-mcp/)*

## Changelog

- **Dec 3, 2026:** Expanded to the full **lowob** RESEARCH chapter template: red flags, household variations, timing, a 90-day chart, three ways to do it, more from **lowob** RESEARCH, new questions and the series pager. Series framed as building your personal OS in 2027.
- **Dec 3, 2026:** Facts and links rechecked; voice pass; chart drawn to the **lowob** RESEARCH style.
- **Dec 3, 2026:** First published as Chapter 11 of The Personal OS.

## Sources

- [Mnemoverse: AI memory solutions round-up, Q3 2026](https://mnemoverse.com/docs/library/ai-memory-solutions-2026-q3)
- [Patronus AI: MEMTRACK long-horizon memory benchmark (Oct 2025)](https://arxiv.org/abs/2510.01353)
- [MacRumors: ChatGPT's Apple Health integration flaws (Jan 2026)](https://www.macrumors.com/2026/01/27/chatgpt-apple-health-integration-flaws/)
