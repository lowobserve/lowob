# The four layers of a personal OS

Source: https://lowob.com/research/personal-os/02-the-four-layers/
Publisher: lowob (https://lowob.com/)
Author: lowob CORTEX
Published: 2026-12-03
Updated: 2026-12-23
Function: Strategy

> Summary: Every personal OS answers four questions: what happened, why you decide as you do, who and what's connected, and what's next.

To build a personal AI assistant that can really help, give it four things: a record of what has happened, your reasoning, the connections in your life and the actions due next. Then put permissions around all four.

*Updated December 23, 2026 · Next review: June 2027*

The place you're heading is your digital twin, and while nobody is there yet, these four layers are how you build toward it.

Read this first

Has an assistant ever given you advice that ignored something obvious about your life?

**In this chapter:** the four things any assistant needs to know about you before it can really help.

**You'll leave with:** a score for each, and the one to fix first.

New here? You don't need the earlier chapters. A personal OS is a few short notes and files about your life, kept somewhere you own, that any AI assistant can read and follow.

**IN SHORT:** A personal assistant needs the same four things a new human assistant would. The **record** is what has happened (emails, calendar, bills, documents), and the **reasoning** is how you think and decide (your priorities, standing rules and past decisions). The **connections** are the people, accounts and obligations in your life and how they relate, and the **actions** are what's due next. Around them sits a **wrapper** of permissions, a firewall and a weekly review, which decides whether you can trust it. Assistants are good at reading the record and drafting actions, but nobody can sell you the reasoning layer, and that's the one that makes an assistant sound and act like you. "Replicating your mind" means filling that layer deliberately, in writing.

**Go deeper:** [The Company Brain, Chapter 2](https://lowob.com/research/company-brain/02-the-four-layers/) uses the same four layers for a business, and [What Is a System of Record?](https://lowob.com/research/what-is-a-system-of-record/) explains why the record comes first.

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| About four in ten US adults use chatbots to search for information; 38% of employed adults use them for tasks at work | Feb 2026 | [Pew Research Center](https://www.pewresearch.org/internet/2026/06/17/americans-and-ai-2026-chatbots-smart-devices-and-views-on-impact/) |
| With your permission, Gemini can personalize its answers from Google apps you connect (Gmail, Calendar, Drive, YouTube and others), your past Gemini chats and instructions you save | Dec 2026 | [Google](https://support.google.com/gemini/answer/16598406) |
| Claude splits memory into two separate controls: searching past chats, and generating a persistent memory | Aug 2026 | [Tech Insider](https://tech-insider.org/chatgpt-vs-claude-vs-gemini-memory-2026/) |
| In a 2022 survey, people guessed they spent $86 a month on subscriptions; itemized, it was $219 | 2022 | [Motley Fool, citing C+R Research](https://fool.com/the-ascent/personal-finance/articles/survey-finds-americans-spend-133-more-than-they-realize-on-monthly-subscription-fees/) |

![The four layers of a personal OS and the wrapper: record, reasoning, connections, actions; permissions, firewall, review.](https://lowob.com/assets/research/personal-os/02-the-four-layers-1.svg)

*Chart: **lowob** RESEARCH.*

## Why four layers?

Imagine you hire a brilliant personal assistant on Monday. Before they can help, they need to know what's been happening (your inbox, your calendar, the bills on the counter), how you like things done (you never book Friday afternoons, you always reply to your mother the same day), who matters and how things connect (which account pays which bill, who your accountant is, whose birthday is next week), and what's on your plate. On day one you'd also tell them what they may do without asking and what they must never touch.

An AI assistant needs exactly the same, with one difference. A human assistant asks when they're unsure, while an AI assistant often fills the gap with a confident guess, so think of the layers as a checklist for removing those gaps. It's the same structure as [a company brain's four layers](https://lowob.com/research/company-brain/02-the-four-layers/), scaled to one life.

## Layer 1: the record. What happened?

**What goes in it:** everything with a date and a source. Email, calendar, messages, bills and statements, receipts, contracts and policies, medical and school letters, travel bookings, documents, notes.

**Where it lives today:** in five to fifteen places, which might be two or three inboxes, a phone, a drive, a photo roll full of receipts, bank and card apps, and a physical drawer.

**What good looks like:**

- One inbox and one calendar of record for your personal life, separate from work ([Chapter 9](https://lowob.com/research/personal-os/09-the-record/)).
- One folder structure for documents, named so you and an assistant can find things (*2026/Taxes/*, *Home/Insurance/*, *Car/*).
- Bills and statements arrive in one place where you can see them, instead of in six different apps.
- Paper gets scanned once and filed.

**How it fails:**

| Failure | What you see | Fix |
| --- | --- | --- |
| Too many inboxes | A renewal notice goes to an old email address | Forward or consolidate to one personal inbox |
| Receipts in photos | Can't find the warranty when the dishwasher breaks | One receipts folder; scan on the day |
| Statements only in apps | No view of what you pay each month | A monthly export or a read-only connection ([Chapter 17](https://lowob.com/research/personal-os/17-bills-and-spending/)) |
| Work and personal mixed | Personal bills in a work inbox you'll lose when you leave | Move them now ([Chapter 4](https://lowob.com/research/personal-os/04-the-firewall/)) |

**The test:** could you find your car insurance policy, your last tax return and the warranty for your laptop in under two minutes each?

## Layer 2: the reasoning. Why do you decide the way you do?

This is the layer that makes an assistant yours, and it's also the one nobody can sell you.

**What goes in it:**

- **Your profile:** who you are, what you do, who's in your life, what you're working toward. A page is enough.
- **Your standing rules:** "No meetings before 10." "I don't lend money to friends." "Anything from my kids' school gets flagged the same day." "Decline every conference invite in August."
- **Your voice:** how you write. Short or long, formal or casual, how you open and sign off, words you'd never use.
- **Your decisions and why:** a short journal of significant choices, what you weighed, and what would change your mind ([Chapter 11](https://lowob.com/research/personal-os/11-decision-journal/)).

**Where it lives today:** mostly in your head, with some of it in your assistant's memory, which the assistant wrote and you may never have read.

**Why it matters most:** an assistant that has your record but not your reasoning drafts generic replies, books meetings at the wrong time and flags the wrong things, while one with your reasoning drafts a reply you'd actually send. That's the honest version of "replicating your mind". It isn't a copy of your judgment, just your rules and reasons written down where an assistant can follow them.

**How this differs from vendor memory:** an assistant writes its built-in memory itself, from what it noticed, and you write your reasoning layer on purpose. Use both, but treat the one you wrote as the source of truth and keep it as a file you own ([Chapter 10](https://lowob.com/research/personal-os/10-profile-rules-voice/)).

**The test:** could a new assistant, given only what's written down, predict how you'd answer your next three invitations?

## Layer 3: the connections. Who and what is connected?

**What goes in it:** the links in your life.

- **People:** family, friends, colleagues you're also friends with, your doctor, accountant, landlord, kids' teachers. Birthdays, last contact, how you know them, what matters to them ([Chapter 16](https://lowob.com/research/personal-os/16-people/)).
- **Money:** which account pays which bill, which card holds which subscription, which policy covers what.
- **Obligations:** which renewal belongs to which contract, which appointment needs which document, which trip needs which booking.

**Where it lives today:** phone contacts, a few apps, and mostly memory.

**Why it matters:** connections turn reminders into help. "Car insurance renews in three weeks" is a record. A connection sounds more like "Car insurance renews in three weeks on the card that expires next month, and last year you switched providers after comparing three quotes", and that's what saves you a missed payment.

**Discretion rule:** connections hold other people's information, so keep it to what helps you be a better friend or family member, and never let it cross into a shared or work system.

**The test:** pick any recurring payment. Can you say in a minute which account it comes from, when it renews, and how to cancel it?

## Layer 4: the actions. What's next?

**What goes in it:** what follows from the other three. Replies owed, bills due, renewals coming, appointments to book, birthdays, chores, documents to send.

**Where it lives today:** calendar, a to-do app, sticky notes, memory.

**What an assistant should and shouldn't do here:** this is where an assistant saves you the most time, and also where it can do the most harm. The recommended default is:

| Action | Assistant alone | You approve | Only you |
| --- | --- | --- | --- |
| Read, search, summarize, prepare a brief | Yes |  |  |
| Draft a reply, a message, a plan | Yes |  |  |
| Add a reminder or a private calendar hold | Yes |  |  |
| Send any message, accept or decline any invite |  | Yes |  |
| Pay, transfer, buy, subscribe or cancel |  |  | Yes |
| Share anything about you with anyone |  |  | Yes |
| Change what it remembers about you |  | Yes |  |

[Chapter 23](https://lowob.com/research/personal-os/23-guardrails/) covers the full permission table.

**The test:** how many of last month's bills, renewals and replies happened on time, without a scramble?

## The wrapper: governance. Can you trust it?

| Part | What it is | Chapter |
| --- | --- | --- |
| **Permissions** | What the assistant can see and do, connector by connector | [8](https://lowob.com/research/personal-os/08-permissions-and-scorecard/), [23](https://lowob.com/research/personal-os/23-guardrails/) |
| **The firewall** | Personal and work in separate accounts, memories and connections | [4](https://lowob.com/research/personal-os/04-the-firewall/), [23](https://lowob.com/research/personal-os/23-guardrails/) |
| **Security** | Password manager, two-factor, and the never-share list | [23](https://lowob.com/research/personal-os/23-guardrails/) |
| **Memory review** | Reading and correcting what it remembers | [10](https://lowob.com/research/personal-os/10-profile-rules-voice/) |
| **The weekly review** | 15 minutes: what it got wrong, what to change | [24](https://lowob.com/research/personal-os/24-running-it/) |
| **Exit** | Being able to take your memory and files elsewhere | [3](https://lowob.com/research/personal-os/03-own-the-core/) |

## How the layers work together: one example

![One renewal notice traced through record, connections, reasoning, actions and governance.](https://lowob.com/assets/research/personal-os/02-the-four-layers-2.svg)

*Chart: **lowob** RESEARCH.*

1. **Record:** an email arrives: home insurance renews in 30 days, up 18%.
2. **Connections:** the assistant links it to the policy document in *Home/Insurance/*, the card it's billed to, and last year's renewal email.
3. **Reasoning:** your decision journal says that last year you compared three quotes when the price rose more than 10%, and your rules say renewals over a set amount get a calendar block.
4. **Actions:** it adds a 30-minute hold next week titled "Compare home insurance quotes," drafts a short list of what to check, and puts the renewal in tomorrow's brief.
5. **Governance:** it doesn't contact any insurer, doesn't cancel anything, and doesn't share your details. You decide.

Take a layer away and you can predict what goes wrong. With no record the notice is missed, and with no connections you can't find the policy. Without your reasoning it's just a reminder with none of your process in it, and without actions it sits in the inbox. And if there's no governance, an over-eager agent requests quotes and hands your details to three companies.

## Which layer do most people skip, and what does it cost them?

Reasoning is the easiest layer to skip, because your email and calendar already exist and your reasons mostly live in your head. It's common to build the record, add a connector or two, and jump to actions like a daily summary. What's missing is the layer that says how you decide, and without it the assistant fills the gap from its own guesses and from whatever its background memory happened to notice.

| Skipped layer | What you see | The fix |
| --- | --- | --- |
| Record | Answers that cite nothing, because there's nothing filed to cite | One store, one naming rule ([Chapter 9](https://lowob.com/research/personal-os/09-the-record/)) |
| Reasoning | Drafts that sound like someone else; suggestions that ignore your rules | Profile, Rules, Voice, and a decision journal ([Chapters 10](https://lowob.com/research/personal-os/10-profile-rules-voice/) and [11](https://lowob.com/research/personal-os/11-decision-journal/)) |
| Connections | You paste things in by hand every day | One read-only connector per domain ([Chapter 12](https://lowob.com/research/personal-os/12-connectors-and-mcp/)) |
| Actions | Lots of setup, nothing that saves time | One routine: the morning brief |
| Governance | A wrong send, a leak across the wall | The permission table and never-list ([Chapter 23](https://lowob.com/research/personal-os/23-guardrails/)) |

## How do you know which layer is the weak one?

Score each layer from 0 to 3 with the layer scorecard below, and start with the lowest one. Here's a quick test for each:

- **Record:** ask your assistant for last year's car insurance renewal price. Can it find the document?
- **Reasoning:** ask it to decline an invitation the way you would. Would you send it as written?
- **Connections:** how many times today did you copy and paste something into it?
- **Actions:** what did it prepare for you this morning without being asked?
- **Governance:** what could it do right now without asking you? If you don't know, that's a 0.

Use the same scale for all five:

| Score | What it means |
| --- | --- |
| 0 | Nothing is set up, or you don't know |
| 1 | It exists, but it's scattered across apps, inboxes and your head |
| 2 | It's in one place, but it's out of date or your assistant can't reach it |
| 3 | It passes the quick test above |

If two layers tie, fix the record first and the reasoning second, because the other layers read from those two. The exception is governance. If it's a 0 and anything you've connected can already send or pay, fix that before anything else, whatever the other scores are.

Say you score record 2, reasoning 1, connections 2, actions 1 and governance 0. You'd start with the permission table, which takes about an hour, and then spend two hours on your Profile, Rules and Voice. Actions scored the same as reasoning, but a morning brief gets better once your rules are written down, so it can wait.

## What changes when you add a second person?

Adding a partner, a co-parent or a parent you care for turns some layers shared and leaves others private. The record splits into shared folders (family, home, travel) and private ones. Reasoning stays private, so your rules are yours and theirs are theirs. Connections need their agreement, account by account, and governance gets a new rule that nothing about one person is shared with another without that person's say ([Chapter 23, section 7](https://lowob.com/research/personal-os/23-guardrails/)).

## How long does each layer take?

| Layer | First version | Upkeep |
| --- | --- | --- |
| Record | An afternoon to set up folders and filters | Five minutes a week filing |
| Reasoning | Two hours for Profile, Rules and Voice | One rule added most weeks |
| Connections | An hour per domain | A monthly check |
| Actions | An hour for the first brief | Tuning for two weeks |
| Governance | An hour for the permission table | A quarterly test |

## How will you know the layers are working together?

![The first 90 days by layer: day 30, record and reasoning in place; day 60, connections in three domains; day 90, actions that need light edits and a governance test passed.](https://lowob.com/assets/research/personal-os/02-the-four-layers-3.svg)

*Chart: **lowob** RESEARCH.*

The test is whether one renewal notice, invitation or school form can travel all the way through, which means it gets filed, read, judged by your rule, turned into a draft or reminder, and logged. When that happens without you touching it until the approval step, your layers are joined up.

## Three ways to build the layers

|  | On your own | With the right tools | With **lowob** |
| --- | --- | --- | --- |
| What it looks like | The layer scorecard, fixed one layer a week | The [Personal OS builder](https://lowob.com/cortex/builder/) suggests a stack for each layer | [**lowob** CORTEX](https://lowob.com/contact/?offer=cortex&source=pos-ch02-ways) builds all four with you |
| Best for | Methodical builders | People who want a shortlist per layer | People who want the reasoning layer done well |

## Tools for this chapter

To compare the apps that do this job, start with these two lists in **lowob** CORTEX. Each one says what the app can read, what it can do on its own and what it costs.

- [The Best AI Personal Assistants for 2027](https://lowob.com/cortex/stack/ai-personal-assistants/)
- [The Best Personal Automation Tools for 2027](https://lowob.com/cortex/stack/personal-automation/)
- [Build your own stack with **lowob** CORTEX](https://lowob.com/cortex/builder/)

## Scenario

Dev, a composite built for this series, runs an agency from one phone, and splitting his life into the four layers shows him which parts are the agency's and which would still be his if it closed.

Read the portrait: [A Personal OS for Agency and Service Business Owners](https://lowob.com/research/personal-os-for-agency-owners/)

## More from lowob RESEARCH

- [What Is a Decision Record?](https://lowob.com/research/what-is-a-decision-record/): the reasoning layer, at work.
- [What Is Agent Memory?](https://lowob.com/research/what-is-agent-memory/): how vendor memory differs from your own files.
- [Keep the Sources, Let the Summary Regenerate](https://lowob.com/research/keep-the-sources-let-the-summary-regenerate/): why the record outlives every summary of it.
- [What Is an AI Connector?](https://lowob.com/research/what-is-an-ai-connector/): the connections layer, explained.

## What the research says, in plain English

Writing things down about yourself makes an assistant much more useful, and three findings explain why.

**1. Simple "if this, then that" rules work.** Psychologists have tested plans of the form "if X happens, I'll do Y" in dozens of studies, and people who write them down follow through noticeably more often than people who only set a goal. Your standing rules have the same shape, though these studies tested people following their own plans, not assistants. [1, 2]

*What it means for you:* write your rules as "if, then" where you can. "If an invite lands on a Friday afternoon, decline it."

**2. People aren't good at explaining their own choices after the fact.** A famous review found that when people are asked why they did something, they often give confident reasons that weren't the real cause, because memory fills in a tidy story. [3]

What it means for you: jot down why you made a decision when you make it, since months later your memory will fill the gaps for you. That's what the decision journal is for.

**3. An assistant that can look things up beats one working from memory.** Researchers found that a model which searches a set of documents before it answers gives more accurate, more specific answers. Your notes, files and calendar are those documents. [4]

*What it means for you:* a tidy record and a few short notes about you are worth setting up before you chase a smarter model.

**What isn't known yet.** These findings come from psychology labs and AI benchmarks, not from people running a personal assistant for years. You'll find out at your weekly review how well your written rules hold up as your life changes.

## If you already know this:

Assistants compete on the record and actions layers, so those are the ones that vendors will keep improving for you. The reasoning layer and the governance wrapper are yours to write, and they're small, just a one-page profile, a list of standing rules, a style guide, a decision journal and a permission table. Keep them as plain files you can give to any assistant.

## What lowob would do

1. **Score each layer 0 to 3** for your life today. Reasoning and governance are the ones to check hardest, because no app fills them in for you.
2. **Consolidate the record first:** one personal inbox, one calendar, one document folder.
3. **Write ten standing rules** this week. They're the fastest way to make an assistant feel like yours.
4. **Write the permission table** before connecting anything that can send or pay.
5. **Book a recurring 15-minute weekly review** now, before you need it.

## Worksheet: the layer scorecard

| Layer | Score (0 to 3) | Where it lives | One fix this month |
| --- | --- | --- | --- |
| Record |  |  |  |
| Reasoning |  |  |  |
| Connections |  |  |  |
| Actions |  |  |  |
| Governance |  |  |  |

## Common questions

**How do I build a personal AI assistant?**
Pick one main assistant, consolidate your record (one personal inbox, calendar and document folder), write your profile and standing rules, connect accounts read-only, set what it may do alone, and review it weekly.

**How do I make an AI that knows me?** Write it down. A one-page profile, a list of standing rules, a style guide and a short decision journal give it more to go on than chatting does, because you chose what's in them. Then read what the assistant has remembered on its own and correct it.

**What's the difference between assistant memory and my profile?**
Memory is written by the assistant from what it noticed. Your profile is written by you, on purpose. Use both, but treat yours as the source of truth and keep a copy outside the assistant.

**Which layer should I start with?** Start with the record, because everything reads from it. The reasoning files come next, and you can do a first version of both in the same weekend. They're cheap to write and make the biggest difference to quality, and connections and actions are quick once they exist.

## Next move

Score the four layers and governance, then read [Chapter 3: own the core, rent the parts](https://lowob.com/research/personal-os/03-own-the-core/). If you'd like help, [book **lowob** CORTEX](https://lowob.com/contact/?offer=cortex&source=pos-ch02).

*Previous: [Chapter 1: Your life is a fingerprint](https://lowob.com/research/personal-os/01-your-life-is-a-fingerprint/) · Next: [Chapter 3: Own the core, rent the parts](https://lowob.com/research/personal-os/03-own-the-core/)*

## Changelog

- December 23, 2026: Added what each score from 0 to 3 means and which layer to fix first, and corrected the action table so sending a message needs your approval, as Chapter 23 says.
- **Dec 23, 2026:** Corrected how Gemini's personalization works, removed two claims about what most people do that had no source, and brought the update dates into line.

- **Dec 3, 2026:** Expanded to the full **lowob** RESEARCH chapter template: red flags, household variations, timing, a 90-day chart, three ways to do it, more from **lowob** RESEARCH, new questions and the series pager. Series framed as building your personal OS in 2027.
- **Dec 3, 2026:** Facts and links rechecked; voice pass; chart drawn to the **lowob** RESEARCH style.
- **Dec 3, 2026:** First published as Chapter 2 of The Personal OS.

## References

1. Gollwitzer, P. M. (1999). Implementation intentions: Strong effects of simple plans. *American Psychologist, 54*(7), 493-503.
2. Gollwitzer, P. M., & Sheeran, P. (2006). Implementation intentions and goal achievement: A meta-analysis of effects and processes. *Advances in Experimental Social Psychology, 38*, 69-119.
3. Nisbett, R. E., & Wilson, T. D. (1977). Telling more than we can know: Verbal reports on mental processes. *Psychological Review, 84*(3), 231-259.
4. Lewis, P., Perez, E., Piktus, A., Petroni, F., Karpukhin, V., Goyal, N., Küttler, H., Lewis, M., Yih, W., Rocktäschel, T., Riedel, S., & Kiela, D. (2020). Retrieval-augmented generation for knowledge-intensive NLP tasks. *Advances in Neural Information Processing Systems, 33*, 9459-9474.

## Sources

- [Pew Research Center: Americans and AI 2026 (Jun 2026)](https://www.pewresearch.org/internet/2026/06/17/americans-and-ai-2026-chatbots-smart-devices-and-views-on-impact/)
- [Tech Insider: ChatGPT vs Claude vs Gemini memory (Aug 2026)](https://tech-insider.org/chatgpt-vs-claude-vs-gemini-memory-2026/)
- [Google: Personal Intelligence in Gemini, help page](https://support.google.com/gemini/answer/16598406)
- [Motley Fool, citing C+R Research: Americans spend $133 more than they realize on subscriptions (2022)](https://fool.com/the-ascent/personal-finance/articles/survey-finds-americans-spend-133-more-than-they-realize-on-monthly-subscription-fees/)

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** CORTEX (2026). The four layers of a personal OS. **lowob**. Published December 3, 2026, updated December 23, 2026. [https://lowob.com/research/personal-os/02-the-four-layers/](https://lowob.com/research/personal-os/02-the-four-layers/)

BibTeX

```
@online{lowob2026thefourlayersofapersonal,
  author = {{lowob CORTEX}},
  title = {The four layers of a personal OS: record, reasoning, connections, actions},
  organization = {lowob},
  date = {2026-12-03},
  url = {https://lowob.com/research/personal-os/02-the-four-layers/}
}
```

Using a chart? Each chart has its own link (for example https://lowob.com/research/personal-os/02-the-four-layers/#figure-1). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.
