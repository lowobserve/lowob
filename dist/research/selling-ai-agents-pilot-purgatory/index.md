# Getting Out of Pilot Purgatory: Why AI Agent Pilots Die and How to Run One That Ends in a Decision

Source: https://lowob.com/research/selling-ai-agents-pilot-purgatory/
Publisher: lowob (https://lowob.com)
Published: 2026-12-09 · Updated: 2026-12-09

> Summary: Why most AI agent pilots never reach production, the eight things that kill them, and how to run a bounded pilot with a success measure and a decision date.

**Most AI agent pilots never reach production because they are designed to prove the agent works rather than to produce a decision: 42% of companies abandoned most of their AI initiatives before production in 2025, and only 5% of custom enterprise AI tools reached production.** A bounded pilot fixes that: one queue, two to four weeks, a person approving every output, one success measure with a baseline, and a decision meeting booked before it starts.

**IN SHORT:** Gartner, S&P Global, MIT and McKinsey all find most AI work stalls before production, mostly on cost, unclear value and risk controls. The eight usual killers are about process, not the model. A priced, bounded pilot with an approval model, a written success measure and a decision date turns the pilot into a sales stage, and production should keep the same controls.

**Disclosure.** Sift AI is a **lowob** client, and Chris Wells works with Sift on its sales and marketing strategy. Parts of the playbook in this series were first built and presented for Sift. Sift didn't review or pay for this piece, and no Sift customer or internal figure appears in it. To talk about any of it, [contact Chris](https://lowob.com/contact/?topic=selling-ai-agents&source=selling-ai-agents-pilot-purgatory) or email [chris@lowob.com](mailto:chris@lowob.com).

**What this means for 2027:** The pilot is where most agent deals die, and the reasons are mostly decided before it starts: no success measure, no budget owner, security brought in late, a bill nobody modeled. A bounded pilot with a decision date turns the pilot from a free trial into a sales stage.

## Key facts

| Fact | Value | Source and date |
| --- | --- | --- |
| Agentic AI projects that will be canceled by end of 2027 | Over 40%, on cost, unclear value or weak risk controls (forecast) | [Gartner](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027), June 2025 |
| Companies abandoning most of their AI initiatives before production | 42%, up from 17% a year earlier | [S&P Global Market Intelligence](https://www.spglobal.com/market-intelligence/en/news-insights/research/2025/10/generative-ai-shows-rapid-growth-but-yields-mixed-results), 2025 |
| Average share of AI proofs of concept scrapped before broad adoption | 46% | S&P Global Market Intelligence, 2025 |
| Custom enterprise AI tools that reach production | 5% | [MIT NANDA via The Register](https://www.theregister.com/2025/08/18/generative_ai_zero_return_95_percent), Aug 2025 |
| Success rate of buying from specialized vendors vs building internally | About 67% vs about one-third as often | [MIT NANDA via Fortune](https://www.aol.com/finance/mit-report-95-generative-ai-105412029.html), Aug 2025 |
| Respondents whose organizations scale AI agents in any single function | No more than 10% (2025) | [McKinsey](https://www.mckinsey.com/capabilities/tech-and-ai/our-insights/the-state-of-ai-2025), 2025 |
| Respondents reporting AI operating costs, including tokens, constrained AI use | About 20% | [McKinsey](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai), 2026 |

## Why do so many agent pilots never reach production?

Because most pilots are designed to show that the agent works, not to produce a decision. Every major study of the last two years points the same way. S&P Global found the share of companies abandoning most of their AI initiatives before production jumped from 17% to 42% in a year, with the average organization scrapping 46% of proofs of concept. MIT's NANDA initiative found only 5% of custom enterprise AI tools reached production. McKinsey found no more than 10% of respondents scaling AI agents in any single business function in 2025. Gartner expects over 40% of agentic AI projects to be canceled by the end of 2027, citing escalating costs, unclear business value and inadequate risk controls.

Gartner's three reasons are a useful checklist, because each one is something a seller can address before the pilot starts rather than after it fails:

* **Escalating costs.** The buyer can't see what the agent will cost at full volume, or the pilot ran on a subsidized price that doesn't survive procurement. About one in five McKinsey respondents said AI operating costs, including tokens, constrained their AI use.
* **Unclear business value.** Nobody wrote down, before the pilot, what result would justify buying. So the pilot ends with "it's interesting" and a request for another month.
* **Inadequate risk controls.** Security, privacy or risk saw the agent late, found something they didn't like, and the pilot stopped while a questionnaire went back and forth.

## The eight things that kill agent pilots

In the work behind this series, much of it first done for a live agent product sold to community and support teams, the same failure patterns came up again and again. Most aren't about the model.

| What kills it | What it looks like | The fix |
| --- | --- | --- |
| No success measure | "Let's see how it goes"; the end date arrives with no verdict | One number agreed in writing before day one, with today's baseline |
| No budget owner | A happy operator, no one who can sign | Budget owner at the kickoff and the readout |
| Wrong scope | "Try it across support" instead of one queue | One queue, one channel, one team |
| Clean-data demo, messy-data reality | Works on the FAQ, fails on real tickets | Pilot on live traffic from day one, with approval on |
| Security brought in late | Pilot paused for a questionnaire in week three | Security pack sent with the invite ([Part 6](https://lowob.com/research/selling-ai-agents-trust-and-security/)) |
| Unmodeled cost | Procurement can't forecast the bill at full volume | A cost model at three volumes ([Part 7](https://lowob.com/research/selling-ai-agents-pricing/)) |
| Setup left to the buyer | The pilot spends two weeks on configuration | Setup and the first knowledge import included |
| No decision date | The pilot rolls into a second and third month | Decision meeting booked two weeks before the end |

Notice what isn't on the list: model quality. Agents do fail on hard cases, and [Part 6](https://lowob.com/research/selling-ai-agents-trust-and-security/) covers evaluation. But a pilot that fails on quality usually fails clearly and early. The pilots that drag on for months are the ones where nobody agreed what good looked like.

## What is a bounded pilot?

A bounded pilot is a short, paid or explicitly priced trial on one real queue, with a success measure, an end date and a decision meeting agreed before it starts. It's bounded in five ways:

1. **Scope.** One queue, one channel, one team. "The overnight Discord questions in the support channel" rather than "community support."
2. **Time.** Two to four weeks of live use. Long enough to see a real week and a bad day; short enough that nobody forgets why it started.
3. **Control.** A person approves every output the agent sends during the pilot. This removes most of the risk objections and produces the best training data you'll get.
4. **Measure.** One primary number with a baseline: median time to first response, share of the queue drafted, share of drafts approved without edits, backlog at 9 a.m.
5. **Decision.** A meeting two weeks before the end with the budget owner, where the answer is yes, no, or a specific change. Not "extend."

## Should an agent pilot be free or paid?

Paid, or at least priced. A free pilot tells the buyer the vendor doesn't value the work, and it removes the budget owner from the conversation, because nobody had to approve anything. A small paid pilot forces three useful things to happen early: someone with a budget signs, procurement sees the vendor, and legal reviews the terms while the stakes are low.

If the market expects free trials, price the pilot anyway and credit it against the first contract. The buyer still pays nothing if they buy, but the pilot has a value, a signature and an owner. In a crowded market where funded competitors give everything away, this is also a filter: buyers who won't sign a small paid pilot rarely sign a large contract.

## What goes in the pilot agreement?

A one-page pilot agreement saves weeks. It should fit on a page and be forwarded by your champion without edits:

| Term | Example | Why it matters |
| --- | --- | --- |
| Scope | Overnight questions in two Discord channels and one Telegram group | Stops scope creep and makes results comparable |
| Duration | 21 days of live use, starting the day access is granted | Ties the clock to access, not to the signature |
| Approval model | Every reply drafted by the agent and approved by a named moderator | Answers security and risk before they ask |
| Success measure | Median first response under 30 minutes overnight; 60% of drafts approved without edits | A number the budget owner agreed to |
| Baseline | Last 30 days of overnight response times, pulled on day one | Without a baseline, there's no result |
| What's included | Setup, knowledge import, weekly review, security documents | Removes the hidden setup tax |
| Price | Fixed fee, credited against year one if the buyer signs within 30 days | Gives the pilot an owner and a deadline |
| Decision | Readout on day 14 with the budget owner; yes, no or a named change | Ends the open-ended extension |
| Data | Pilot data deleted on request within 30 days if the buyer doesn't continue | Makes legal comfortable saying yes |
| Exit | Either side can stop with written notice; access removed the same day | Makes saying yes to the pilot cheap |

The success measure is the term most often left vague. Good measures are things the operator already tracks or can see in an existing tool. Bad measures are things only the vendor can calculate, because the buyer won't trust them.

## How should the pilot run week to week?

Weekly, in writing, with the same three numbers every time. A good pilot cadence:

* **Day 1:** access granted, baseline pulled, approval flow tested with the operator.
* **Week 1:** the agent drafts everything in scope; the operator approves or edits. Review the edits daily for the first three days, because they show where the knowledge base is wrong.
* **Each Friday:** a one-page note with the primary measure against baseline, the approval rate, and the three most common edits, plus what changed because of them.
* **Day 14:** readout with the budget owner. Show the measure, show real examples (good and bad), and ask for the decision.
* **After the decision:** if yes, the contract starts and approval stays on. If no, ask what result would have changed the answer and write it down.

The weekly note matters more than it looks. It's the document your champion forwards to people who never join a call, and it builds the internal record that makes the decision easy.

## How do you move from pilot to production?

Without changing the controls. The most common mistake after a successful pilot is to switch on full autonomy as a reward. That reopens every risk conversation the pilot had closed. Better: start production with the same approval model, expand scope one queue at a time, and switch on automatic sending one workflow at a time, for the categories where the approval rate has been high for a set period. This is also the pattern regulators describe when they talk about matching control intensity to consequence (see [Part 8](https://lowob.com/research/selling-ai-agents-regulated-buyers/)).

MIT's finding that specialized vendors succeeded about 67% of the time, against about a third of that for internal builds, is worth putting in front of the buyer at this point. The pilot has shown the agent works; the question now is whether they want to own the maintenance themselves.

## When should a seller walk away from a pilot?

When the buyer won't agree to the bounds. Specifically, when there's no budget owner willing to attend the readout, no success measure anyone will write down, no access to real traffic, or a request to extend before the first decision. In a crowded market, time spent on a pilot that can't produce a decision is time not spent on one that can.

## What a good pilot readout looks like

The readout is the meeting where the pilot turns into a decision. It should take thirty minutes and follow the same structure every time. The example below is illustrative, not a client result.

| Section | What to show | Illustrative example |
| --- | --- | --- |
| The measure | The agreed number against the baseline | Median first response overnight: about six hours before, under 30 minutes during the pilot |
| The approval data | Share of drafts approved unchanged, edited and rejected | Most drafts approved unchanged by week two; rejections concentrated in billing questions |
| Real examples | Three good outputs and two bad ones, with what changed after | A wrong answer about refunds led to a new knowledge article and a rule to escalate refund questions |
| Controls | What stayed on approval, any incidents, the kill-switch test | All replies approved; kill switch tested in week one; no incidents |
| Cost | What the pilot cost and what production would cost at expected volume | Fixed pilot fee; production estimate at low, expected and high volume |
| The ask | The decision and the next scope | Move to supervised production on the same channels; add one more channel in month two |

Two things make readouts work. Show the bad outputs, not only the good ones, because the buying group trusts a vendor that shows its failures and what it did about them. And ask for the decision in the meeting. If the answer is no, ask what would have changed it and write that down; it's the most useful sales data you'll get.

## Questions to ask in the readout

* Did the result meet the measure we agreed? If not, what result would have?
* Who else needs to see this before you can decide, and what will they ask?
* What would you want to stay on approval for the first three months of production?
* Which other queue or channel has the same problem?
* Is there anything in the security pack or contract terms that would slow a yes?

## How do you expand after the first queue?

One queue at a time, with the same evidence. The first queue proves the agent and the controls. The second queue should be the adjacent one with the same owner or the same channel, so the operator who championed the first can vouch for it. Each expansion gets its own baseline and measure, so the case for the next one builds on results rather than enthusiasm. Avoid the temptation to sell a platform-wide license after one good pilot; it reopens the budget conversation, the security review and the incumbent comparison all at once.

## Why pilots succeed more often with vendors than with internal builds

MIT NANDA's 2025 study found that buying from specialized vendors and building partnerships succeeded about 67% of the time, while internal builds succeeded about one-third as often. The study's lead author pointed to what the successful startups did: pick one pain point, execute well and partner smartly. That's a description of a bounded pilot. A vendor that brings a narrow scope, setup, an approval model and a decision date is offering the buyer the structure their internal projects usually lack.

## What to do this quarter

| If your pilots | Change this | Expected effect |
| --- | --- | --- |
| Roll into second and third months | Book the decision meeting before the pilot starts | A yes or no instead of an extension |
| End with "interesting" | Write one success measure and a baseline into the agreement | A result the budget owner can act on |
| Pause for security | Send the security pack with the invite | Weeks saved in the middle of the pilot |
| Are free and never convert | Price them and credit the fee against year one | A signer, a deadline and a filter for serious buyers |
| Lose trust after go-live | Keep approval on and earn autonomy per workflow | No reopened risk review |

Selling an agent in 2027? [Book **lowob** READ →](https://lowob.com/contact/?offer=read&topic=selling-ai-agents&source=selling-ai-agents-pilot-purgatory) or email [chris@lowob.com](mailto:chris@lowob.com). Every engagement starts with a free one-hour consultation.

**Disclosure.** Sift AI is a **lowob** client, and Chris Wells works with Sift on its sales and marketing strategy. Parts of the playbook in this series were first built and presented for Sift. Sift didn't review or pay for this piece, and no Sift customer or internal figure appears in it. To talk about any of it, [contact Chris](https://lowob.com/contact/?topic=selling-ai-agents&source=selling-ai-agents-pilot-purgatory) or email [chris@lowob.com](mailto:chris@lowob.com).

## Common questions

### Why do AI agent pilots fail?

Mostly because nobody agreed what success looked like, the budget owner wasn't involved, security came in late, or the cost at full volume wasn't modeled. Gartner cites escalating costs, unclear business value and inadequate risk controls.

### How long should an AI agent pilot be?

Two to four weeks of live use on one queue, with a decision meeting about two weeks before the end.

### Should AI agent pilots be free?

Priced, at least. A small paid pilot credited against the first contract gets a budget owner to sign, brings procurement and legal in early, and filters out buyers who won't commit.

### What should an AI agent pilot measure?

One primary number the buyer already tracks, with a baseline: median first response time, share of the queue drafted, share of drafts approved without edits, or backlog at the start of the day.

### Is Sift AI connected to lowob?

Yes. Sift AI is a lowob client, and Chris Wells works with Sift on its sales and marketing strategy. Parts of the playbook in this series were first built for Sift. Sift didn't review or pay for this piece. Contact Chris at chris@lowob.com to discuss it.

## Sources

* [Gartner: over 40% of agentic AI projects canceled by end of 2027](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027)
* [S&P Global Market Intelligence: generative AI shows rapid growth but mixed results](https://www.spglobal.com/market-intelligence/en/news-insights/research/2025/10/generative-ai-shows-rapid-growth-but-yields-mixed-results)
* [The Register: MIT NANDA study](https://www.theregister.com/2025/08/18/generative_ai_zero_return_95_percent)
* [Fortune: MIT report on generative AI pilots](https://www.aol.com/finance/mit-report-95-generative-ai-105412029.html)
* [McKinsey: The state of AI in 2025](https://www.mckinsey.com/capabilities/tech-and-ai/our-insights/the-state-of-ai-2025)
* [McKinsey: The state of AI in 2026](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai)
* [Forrester: The State of Agentic AI in 2026](https://forrester.com/blogs/the-state-of-agentic-ai-in-2026-companies-are-chasing-few-are-catching)

Using a chart or the data? Credit "Source: **lowob** RESEARCH" and link to this page.

Changelog

* 9 Dec 2026: Published.
