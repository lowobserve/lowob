# Write down how you decide: a decision journal

Source: https://lowob.com/research/personal-os/11-decision-journal/
Publisher: lowob (https://lowob.com/)
Author: lowob CORTEX
Published: 2026-12-03
Updated: 2026-12-23
Function: Strategy

> Summary: Teach an assistant how you decide: a five-field decision journal, a prediction log, and the agreement score that shows what your personal OS has earned.

Five fields per decision, so your assistant learns your judgment and you learn from your own track record.

*Updated December 23, 2026 · Next review: June 2027*

The destination is your digital twin. Nobody is there yet, but this is how you build toward it.

**IN SHORT:** Your rules say what you've already decided. Your reasoning says how you decide, and it's the part of you no product can copy, because it was never written down. The decision journal fixes that with a light habit: for each significant decision you fill in five fields (the decision, the evidence, what else you considered, what would change your mind, and later, what happened). Alongside it you keep a **prediction log**, where your OS guesses first on routine decisions, then you decide and record whether it matched. Over months, the journal makes your assistant's suggestions sound like your thinking, and the prediction log gives you an **agreement score** per domain. That score is the honest measure of how close your OS is to a digital twin, and the gate for giving it more autonomy.

**Go deeper:** [The Company Brain, Chapter 13](https://lowob.com/research/company-brain/13-capturing-reasoning/) captures reasoning for a team, and [Calibration Is the Honest Learning Signal](https://lowob.com/research/calibration-is-the-honest-learning-signal/) explains the agreement score's logic.

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| Vendors report AI memory scores of 92% to 97%, while other published runs on different setups show 49% to 74% | Q3 2026 | [Mnemoverse round-up](https://mnemoverse.com/docs/library/ai-memory-solutions-2026-q3) |
| The best frontier model scored roughly 60% on a long-horizon memory benchmark | Oct 2025 | [Patronus MEMTRACK](https://arxiv.org/abs/2510.01353) |
| A test of assistants reading ten years of Apple Watch data produced discouraging results | Jan 2026 | [MacRumors, on a Washington Post test](https://www.macrumors.com/2026/01/27/chatgpt-apple-health-integration-flaws/) |

![The decision journal's five fields, and the prediction log producing an agreement score by domain.](https://lowob.com/assets/research/personal-os/11-decision-journal-1.svg)

*Chart: **lowob** RESEARCH.*

## Why Sam turned down the job

When Sam turned down a promotion that would have meant moving cities, his assistant had no idea why. Six months later, when a similar offer came in, it drafted an enthusiastic acceptance, because the offer matched his profile ("ambitious, wants to lead a team") and the record showed he'd negotiated hard on the last one.

What the record didn't show is that he'd turned it down because his father was unwell and he wanted to be within a two-hour drive. He'd said that out loud to two people but never written it down.

That's the reasoning gap. The record knows what you did but rarely why, and without the why an assistant has to extrapolate from what you did, which is exactly how it gets the next decision wrong.

## What are the five fields?

For every significant decision, write down the decision, the evidence, the alternatives and what would change your mind the same day, and add the outcome later. It takes five minutes.

| Field | What to write | Example (Sam) |
| --- | --- | --- |
| **Decision** | What you decided, in one line | Declined the regional director role in Denver |
| **Evidence** | What you based it on, with links to the record where possible | Dad's diagnosis (Oct); the role required relocating within 60 days; current role has a promotion path in 12 to 18 months |
| **Alternatives** | What else you considered | Accept and commute monthly; negotiate a delayed start; accept and move Dad |
| **What would change my mind** | The condition under which you'd decide differently | Dad's treatment finishes and he's stable; or a remote-first version of the role |
| **Outcome** (added later) | What actually happened, and whether you'd decide the same | Added April: promoted internally in March; would decide the same |

The fourth field is the one that matters most, because it turns a justification into a rule your OS can apply. Next time, it can ask "is your dad's situation the same?" instead of drafting a yes.

## What counts as significant

You don't need to journal what to have for lunch. The decisions worth writing down are:

- **Costly:** money, time or relationships at stake.
- **Recurring in kind:** job offers, big purchases, family commitments, invitations of a certain type.
- **Surprising to others:** anything someone close to you would ask "why?" about.
- **Ones you'd want to remember:** "why did I pick this school, this insurer, this contractor?"

Aim for two to five entries a week, and use ten minutes at the weekly review to catch anything you missed ([Chapter 24](https://lowob.com/research/personal-os/24-running-it/)).

## Make it easy to write

- **Voice it.** A phone automation that turns a voice memo into a journal entry ([Chapter 13](https://lowob.com/research/personal-os/13-build-your-own-connectors/)) makes it a 60-second habit.
- **Let the OS draft it.** After you make a decision in a conversation with your assistant, ask it to draft the five fields for you to correct.
- **Keep it in your core,** as one document or a simple table, so any assistant can read it ([Chapter 3](https://lowob.com/research/personal-os/03-own-the-core/)).
- **Keep it private by default.** Mark entries about other people's health, money or relationships as restricted, like the Health folder.

## The prediction log: where the twin starts

The journal teaches your OS how you think, and the prediction log tests whether it learned.

For **routine** decisions in a domain, let the OS predict before you decide. Then make the decision yourself and record whether it matched.

| Date | Domain | Decision | OS predicted | I decided | Match? |
| --- | --- | --- | --- | --- | --- |
| Dec 1 | Invitations | Neighbor's party Saturday | Decline (soccer game) | Decline | Yes |
| Dec 1 | Email | Reply needed today? (7 emails) | 3 need replies | Same 3 | Yes |
| Dec 2 | Money | Renew photo-editing plan | Cancel (unused 3 months) | Cancel | Yes |
| Dec 3 | Time | Book dentist | Thursday 4 p.m. | Tuesday 11 a.m. (Thursday is pickup) | No |

The miss is as useful as the matches here. The OS didn't know Thursday is pickup day, so that becomes a rule.

**Good domains for prediction:** which emails need a reply, which invitations you'd decline, when you'd schedule things, which renewals you'd question, what you'd order for the weekly shop, how you'd split family logistics.

**Bad domains for prediction:** anything new, high-stakes or emotional. Those stay yours, and the journal records them.

## How do you measure the agreement score?

Once a month, count the matches in each domain and divide by the number of predictions. This is how a composite example looked after three months:

![Scheduling lags the other domains after three months: agreement scores of email triage 94%, invitations 91%, renewals 88%, scheduling 76%.](https://lowob.com/assets/research/personal-os/11-decision-journal-2.svg)

*Chart: **lowob** RESEARCH. Composite example.*

| Domain | Predictions | Matches | Agreement |
| --- | --- | --- | --- |
| Email triage | 120 | 113 | 94% |
| Invitations | 22 | 20 | 91% |
| Renewals | 16 | 14 | 88% |
| Scheduling | 34 | 26 | 76% |

The agreement score is your evidence for [Chapter 25](https://lowob.com/research/personal-os/25-destination-digital-twin/). Once a domain has held a high score for long enough you can promote it, first from predicting to drafting the action for your approval, and then to acting alone where the stakes are low and reversible. If a domain's score drops, something in your life has changed and the OS hasn't caught up with it.

Look at the count as well as the percentage before you promote anything. One more miss would only take email triage from 94% to 93%, because there are 120 predictions behind it, but it would take invitations from 91% to 86%, because there are 22. So in this example email triage is the one to promote first. Invitations is over 90% too, but it makes sense to keep predicting there until there's more behind the number. With 16 predictions in three months, renewals will take a lot longer to score, so treat that one as a rough sign.

Be honest about scale here, because published tests of AI memory run anywhere from 49% to 97% depending on who ran them and how. Your agreement score is the number about your twin that you can trust, since it comes from your own decisions.

## What the OS may do with your reasoning

| Action | OS alone | You approve | Only you |
| --- | --- | --- | --- |
| Read the journal and use it in suggestions | Yes |  |  |
| Draft journal entries from conversations | Yes |  |  |
| Make predictions and log them | Yes |  |  |
| Mark a prediction matched or missed |  |  | Only you |
| Add a new rule from a miss |  | Yes |  |
| Share journal contents with anyone |  |  | Never |

## What are the red flags in a decision journal?

- **Only big decisions.** The twin is built from small, frequent ones, so make sure invitations, renewals and scheduling are in there too.
- **No "what would change my mind" field.** Without it, the journal records outcomes and loses the reasoning.
- **Writing the reason after you know how it turned out.** Write it at the time.
- **An agreement score you never check.** It's the only honest measure of whether the OS knows you.
- **Predictions on health or family judgments.** Keep those out entirely ([Chapter 21](https://lowob.com/research/personal-os/21-health-and-body/)).

## What changes for different lives?

| Life | Decisions worth logging first |
| --- | --- |
| Busy professional | Meeting invitations, travel choices, which emails get a same-day reply |
| Parent | Which activities to say yes to, carpool swaps, weekend plans |
| Self-employed | Which inquiries to take, pricing exceptions, when to say no |
| Investor or saver | Why you bought, sold or held, and what would change your mind (never let the OS act) |

## How long does it take to keep?

Allow five minutes per significant decision if you write it out, or about a minute if you talk it into a voice note. The prediction log is quicker, because the OS predicts and you just tick whether it matched. Expect 10 to 30 logged predictions a week in a busy domain.

## How will you know it's working?

You'll know it's working when the OS guesses right before you've decided, and the prediction log is where that shows up. By day 30 you should have decisions logged in two domains, by day 60 you're logging predictions every week, and by day 90 at least one domain should be above 90%. If nothing is by then, go back through the misses, since each one may be a rule you haven't written down yet.

![The decision journal over 90 days: day 30, decisions logged in two domains; day 60, predictions logged weekly; day 90, an agreement score above 90% in at least one domain.](https://lowob.com/assets/research/personal-os/11-decision-journal-3.svg)

*Chart: **lowob** RESEARCH.*

## What objections come up?

**"I don't make many decisions worth writing down."** You make dozens a week, like which invitations to accept, which renewals to keep and which email gets a reply today, and those are exactly the ones a twin can learn.

**"Writing my reasoning feels like homework."** It's five minutes, or a one-minute voice note. You can skip any week you like, because the journal is useful even when it's patchy.

**"I don't want an AI predicting me."** That's fair, so keep the journal for yourself and leave the prediction log off. Your reasoning is still worth recording.

## A deeper example: one month of predictions

Sam logged invitations for a month, with the OS predicting accept or decline for each one before he decided. In week 1, 11 of 15 matched. He noticed the misses were all weeknight dinners with people he hadn't seen in a year, so he wrote a rule: "Say yes to people I haven't seen in a year, even on weeknights." By week 4, 18 of 19 matched, so he went from 73% to 95% with one written rule. (Composite example.)

## Three ways to do it

|  | On your own | With the right tools | With **lowob** |
| --- | --- | --- | --- |
| What it looks like | The two worksheets below | A notes app with a decision template ([notes picks](https://lowob.com/research/lowob-top-picks-2027-personal-notes/)); see also [tools for a founder's decision ledger](https://lowob.com/research/top-5-tools-for-a-founders-decision-ledger/) | [**lowob** CORTEX](https://lowob.com/contact/?offer=cortex&source=pos-ch11-ways): the journal and the prediction log, set up with you |

## Tools for this chapter

To compare the apps that do this job, start with these two lists in **lowob** CORTEX. Each one says what the app can read, what it can do on its own and what it costs.

- [The Best Notes Apps and Document Tools for 2027](https://lowob.com/cortex/stack/notes-and-documents/)
- [The Best AI Personal Assistants for 2027](https://lowob.com/cortex/stack/ai-personal-assistants/)
- [Build your own stack with **lowob** CORTEX](https://lowob.com/cortex/builder/)

## Scenario

In this scenario Sam is a founder raising a seed round, which is a different composite from the Sam earlier in this chapter. While he's raising, he keeps a short decision journal of which investors he chose, why, and what he'd do differently next round.

Read the portrait: [A Personal OS for Founders and Investors](https://lowob.com/research/personal-os-for-founders-and-investors/)

## More from lowob RESEARCH

- [What Is a Decision Record?](https://lowob.com/research/what-is-a-decision-record/)
- [Decision Record Template](https://lowob.com/research/decision-record-template/)
- [Two People: The Founder's Ledger](https://lowob.com/research/two-people-the-founders-ledger/)
- [The Field That Makes a Record a Judgment](https://lowob.com/research/the-field-that-makes-a-record-a-judgment/)

## If you already know this:

The fourth field (what would change your mind) is the one that teaches, and the prediction log is the one that measures. Start predicting in two routine domains, and email triage and invitations are the easiest ones. Score them monthly, and only promote a domain when its score has held for months.

## What lowob would do

1. **Create the journal** in your core with the five fields.
2. **Write entries for your last three significant decisions,** from memory, and mark them as written afterward.
3. **Pick two routine domains** and start the prediction log this week.
4. **Score monthly** at the review.
5. **Turn every miss into a rule** or a journal entry.

## Worksheet: the decision journal

| Date | Decision | Evidence | Alternatives | What would change my mind | Outcome (later) |
| --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |

## Worksheet: the prediction log

| Date | Domain | Decision | OS predicted | I decided | Match? | New rule? |
| --- | --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |  |

## Common questions

**What is a decision journal?** A decision journal is a short record of your significant decisions: what you decided, on what evidence, what else you considered, what would change your mind, and later, what happened. It improves your own decisions and teaches an assistant how you think.

**How do I teach AI how I think?** Write down your reasoning as well as your preferences, using a decision journal with the "what would change my mind" field, plus standing rules. Then use a prediction log to measure whether it's working.

**Can AI make decisions for me?** For routine, low-stakes, reversible decisions it can earn that one domain at a time, once a prediction log shows it agrees with you consistently. For new or important decisions, the answer is no.

**How much time does this take?** Plan on five minutes for each significant decision, or about a minute by voice note, a few seconds for each prediction, and ten minutes a month to score.

**What's the difference between a decision journal and a diary?** A diary records what happened, while a decision journal records why you chose, what you weighed and what would change your mind.

**How high should the agreement score be before the OS acts?** It should be above 90% and have held for months in that domain, and even then the OS should only take low-stakes, reversible actions.

## Next move

Write three journal entries and start predicting in two domains, then read [Chapter 12: connectors and MCP](https://lowob.com/research/personal-os/12-connectors-and-mcp/). For the company version, see [The Company Brain, Chapter 13](https://lowob.com/research/company-brain/13-capturing-reasoning/). If you'd rather set it up with help, [book **lowob** CORTEX](https://lowob.com/contact/?offer=cortex&source=pos-ch11).

*Previous: [Chapter 10: Your mind on paper](https://lowob.com/research/personal-os/10-profile-rules-voice/) · Next: [Chapter 12: Gateways](https://lowob.com/research/personal-os/12-connectors-and-mcp/)*

## Changelog

- December 23, 2026: Added how to read an agreement score when only a few predictions sit behind it, and what to expect at 30, 60 and 90 days.
- December 23, 2026: Corrected how AI memory test scores are described.
- December 23, 2026: Corrected the heading of Sam's story, made the time per entry the same throughout, and labeled the agreement scores as three months in.
- **Dec 3, 2026:** Expanded to the full **lowob** RESEARCH chapter template: red flags, household variations, timing, a 90-day chart, three ways to do it, more from **lowob** RESEARCH, new questions and the series pager. Series framed as building your personal OS in 2027.
- **Dec 3, 2026:** Facts and links rechecked; voice pass; chart drawn to the **lowob** RESEARCH style.
- **Dec 3, 2026:** First published as Chapter 11 of The Personal OS.

## Sources

- [Mnemoverse: AI memory solutions round-up, Q3 2026](https://mnemoverse.com/docs/library/ai-memory-solutions-2026-q3)
- [Patronus AI: MEMTRACK long-horizon memory benchmark (Oct 2025)](https://arxiv.org/abs/2510.01353)
- [MacRumors: ChatGPT's Apple Health integration flaws (Jan 2026)](https://www.macrumors.com/2026/01/27/chatgpt-apple-health-integration-flaws/)

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** CORTEX (2026). Write down how you decide: a decision journal. **lowob**. Published December 3, 2026, updated December 23, 2026. [https://lowob.com/research/personal-os/11-decision-journal/](https://lowob.com/research/personal-os/11-decision-journal/)

BibTeX

```
@online{lowob2026yourreasoningthedecision,
  author = {{lowob CORTEX}},
  title = {Your reasoning: the decision journal your AI can read},
  organization = {lowob},
  date = {2026-12-03},
  url = {https://lowob.com/research/personal-os/11-decision-journal/}
}
```

Using a chart? Each chart has its own link (for example https://lowob.com/research/personal-os/11-decision-journal/#figure-1). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.
