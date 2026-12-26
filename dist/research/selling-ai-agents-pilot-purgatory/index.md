# Getting Out of Pilot Purgatory: Why AI Agent Pilots Die and How to Run One That Ends in a Decision

Source: https://lowob.com/research/selling-ai-agents-pilot-purgatory/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-09
Updated: 2026-12-23

> Summary: Many AI agent pilots never reach production. The eight things that kill them, and how to run a two to four week pilot that ends in a decision.

**Many AI agent pilots never reach production, often because they're designed to prove the agent works rather than to produce a decision. In an S&P Global survey taken in late 2024, 42% of companies had abandoned most of their AI initiatives before production, and MIT's NANDA initiative found only 5% of custom enterprise AI tools reached production.** The fix is a bounded pilot: one queue, two to four weeks, a person approving every output, one success measure with a baseline, and a decision meeting booked before it starts.

**IN SHORT:** S&P Global, MIT and McKinsey all find a large share of AI work stalling before it scales, and Gartner expects over 40% of agentic projects to be canceled by the end of 2027 on cost, unclear value or weak risk controls. The eight usual killers below are mostly about process and not the model. A priced, bounded pilot with an approval model, a written success measure and a decision date turns the pilot into a sales stage, and you should keep the same controls in production.

**Disclosure.** Sift AI is a **lowob** client, and Chris Wells works with Sift on its sales and marketing strategy. Parts of the playbook in this series were first built and presented for Sift. Sift didn't review or pay for this piece, and no Sift customer or internal figure appears in it. To talk about any of it, [contact Chris](https://lowob.com/contact/?topic=selling-ai-agents&source=selling-ai-agents-pilot-purgatory) or email [chris@lowob.com](mailto:chris@lowob.com).

**What this means for 2027:** A lot of agent deals die in the pilot, and the reasons are mostly decided before it starts, like having no success measure or budget owner, bringing security in late or never modeling the bill. With a bounded pilot and a decision date, you're running a sales stage instead of a free trial.

## Key facts

| Fact | Value | Source and date |
| --- | --- | --- |
| Agentic AI projects that will be canceled by end of 2027 | Over 40%, on cost, unclear value or weak risk controls (forecast) | [Gartner](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027), June 2025 |
| Companies abandoning most of their AI initiatives before production | 42%, up from 17% a year earlier | [S&P Global Market Intelligence](https://www.spglobal.com/market-intelligence/en/news-insights/research/2025/10/generative-ai-shows-rapid-growth-but-yields-mixed-results), 2025 |
| Average share of AI proofs of concept scrapped before broad adoption | 46% | S&P Global Market Intelligence, 2025 |
| Custom enterprise AI tools that reach production | 5% | [MIT NANDA via The Register](https://www.theregister.com/2025/08/18/generative_ai_zero_return_95_percent), Aug 2025 |
| Share of AI tools that reached deployment, outside partnerships vs internal builds | About 67% vs about 33% (self-reported, 52 organizations interviewed) | [MIT NANDA report](https://webberwentzel.com/News/Documents/2025/MIT1757411281972.pdf), 2025 |
| Respondents whose organizations scale AI agents in any single function | No more than 10% (2025) | [McKinsey](https://www.mckinsey.com/capabilities/tech-and-ai/our-insights/the-state-of-ai-2025), 2025 |
| Respondents reporting AI operating costs, including tokens, constrained AI use | About 20% | [McKinsey](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai), 2026 |

## Why do so many agent pilots never reach production?

Because many pilots are designed to show that the agent works, not to produce a decision. The studies cited here all find a lot of AI work stalling. S&P Global found the share of companies abandoning most of their AI initiatives before production jumped from 17% to 42% in a year, with the average organization scrapping 46% of proofs of concept. MIT's NANDA initiative found only 5% of custom enterprise AI tools reached production. McKinsey found no more than 10% of respondents scaling AI agents in any single business function in 2025. Gartner expects over 40% of agentic AI projects to be canceled by the end of 2027, citing escalating costs, unclear business value and inadequate risk controls.

![Ranked chart: 46% of AI proofs of concept scrapped on average and 42% of companies abandoning most AI initiatives (S&P Global); over 40% of agentic AI projects canceled by end of 2027 (Gartner forecast); only 5% of custom enterprise AI tools reach production (MIT NANDA).](https://lowob.com/research/selling-ai-agents-pilot-purgatory/chart-graveyard.svg)

Gartner's three reasons make a useful checklist, because as a seller you can address each one before the pilot starts instead of after it fails:

- **Escalating costs.** The buyer can't see what the agent will cost at full volume, or the pilot ran on a subsidized price that doesn't survive procurement. About one in five McKinsey respondents said AI operating costs, including tokens, had constrained their AI use.
- **Unclear business value.** Nobody wrote down what result would justify buying before the pilot started, so it ends with "it's interesting" and a request for another month.
- **Inadequate risk controls.** Security, privacy or risk saw the agent late and found something they didn't like, and the pilot stopped while a questionnaire went back and forth.

## The eight things that kill agent pilots

The same failure patterns came up again and again in the work behind this series, much of which was first done for a live agent product sold to community and support teams. Most of them aren't about the model.

| What kills it | What it looks like | The fix |
| --- | --- | --- |
| No success measure | "Let's see how it goes"; the end date arrives with no verdict | One number agreed in writing before day one, with today's baseline |
| No budget owner | A happy operator, no one who can sign | Budget owner at the kickoff and the readout |
| Wrong scope | "Try it across support" instead of one queue | One queue, one channel, one team |
| Clean-data demo, messy-data reality | Works on the FAQ, fails on real tickets | Pilot on live traffic from day one, with approval on |
| Security brought in late | Pilot paused for a questionnaire in week three | Security pack sent with the invite ([Part 6](https://lowob.com/research/selling-ai-agents-trust-and-security/)) |
| Unmodeled cost | Procurement can't forecast the bill at full volume | A cost model at three volumes ([Part 7](https://lowob.com/research/selling-ai-agents-pricing/)) |
| Setup left to the buyer | The pilot spends two weeks on configuration | Setup and the first knowledge import included |
| No decision date | The pilot rolls into a second and third month | Decision meeting booked before day one, for a date near the end |

Model quality isn't on that list by itself. Agents do fail on hard cases, and [Part 6](https://lowob.com/research/selling-ai-agents-trust-and-security/) covers evaluation, but a pilot that fails on quality usually does it clearly and early. The ones that drag on for months are where nobody agreed what good looked like.

## What is a bounded pilot?

A bounded pilot is a short trial on one real queue, paid or at least explicitly priced, where you agree a success measure, an end date and a decision meeting before it starts. It's bounded in five ways:

1. **Scope.** One queue, one channel, one team. "The overnight Discord questions in the support channel" rather than "community support."
2. **Time.** Two to four weeks of live use, which is long enough to see a real week and a bad day, and short enough that nobody forgets why it started.
3. **Control.** A person approves every output the agent sends during the pilot. That takes care of most of the risk objections, and it produces the best training data you'll get.
4. **Measure.** One primary number with a baseline: median time to first response, share of the queue drafted, share of drafts approved without edits, backlog at 9 a.m.
5. **Decision.** A meeting with the budget owner near the end, booked before day one, where the answer is yes, no, or a specific change. Not "extend."

![Three stages: a bounded pilot of two to four weeks on one queue with a person approving every output; supervised production, paid and measured weekly with approval on; earned autonomy, with automatic sending switched on one workflow at a time. Each step needs a written yes from the budget owner.](https://lowob.com/research/selling-ai-agents-pilot-purgatory/chart-ladder.svg)

## Should an agent pilot be free or paid?

Paid, or at least priced. A free pilot tells the buyer you don't value the work, and it takes the budget owner out of the conversation, since nobody had to approve anything. A small paid pilot gets three useful things to happen early: someone with a budget signs, procurement sees the vendor and legal reviews the terms while the stakes are low.

If your market expects free trials, price the pilot anyway and credit it against the first contract. The buyer still pays nothing for it if they go on to buy, but the pilot has a value, a signature and an owner. It also works as a filter in a crowded market where funded competitors give everything away, since buyers who won't sign a small paid pilot rarely sign a large contract.

## What goes in the pilot agreement?

A one-page pilot agreement saves weeks. Keep it to a page your champion can forward without editing:

| Term | Example | Why it matters |
| --- | --- | --- |
| Scope | Overnight questions in two Discord channels and one Telegram group | Stops scope creep and makes results comparable |
| Duration | 21 days of live use, starting the day access is granted | Ties the clock to access, not to the signature |
| Approval model | Every reply drafted by the agent and approved by a named moderator | Answers security and risk before they ask |
| Success measure | Median first response under 30 minutes overnight; 60% of drafts approved without edits | A number the budget owner agreed to |
| Baseline | Last 30 days of overnight response times, pulled on day one | Without a baseline, there's no result |
| What's included | Setup, knowledge import, weekly review, security documents | Removes the hidden setup tax |
| Price | Fixed fee, credited against year one if the buyer signs within 30 days | Gives the pilot an owner and a deadline |
| Decision | Readout on day 14 of the 21 with the budget owner; yes, no or a named change | Ends the open-ended extension and leaves a week to sort out the paperwork |
| Data | Pilot data deleted on request within 30 days if the buyer doesn't continue | Makes legal comfortable saying yes |
| Exit | Either side can stop with written notice; access removed the same day | Makes saying yes to the pilot cheap |

The success measure is the term that most often gets left vague. Pick something the operator already tracks or can see in an existing tool, because the buyer won't trust a number only you can calculate.

## How should the pilot run week to week?

Run it weekly and in writing, with the same three numbers every time. A good cadence looks like this:

- **Day 1:** access granted, baseline pulled, approval flow tested with the operator.
- **Week 1:** the agent drafts everything in scope; the operator approves or edits. Review the edits daily for the first three days, because they show where the knowledge base is wrong.
- **Each Friday:** a one-page note with the primary measure against baseline, the approval rate, and the three most common edits, plus what changed because of them.
- **Day 14:** readout with the budget owner, a week before a 21-day pilot ends. Show the measure, show real examples (good and bad), and ask for the decision.
- **After the decision:** if yes, the contract starts and approval stays on. If no, ask what result would have changed the answer and write it down.

The weekly note matters more than it looks. It's what your champion forwards to people who never join a call, and it builds up the internal record that makes the decision easy.

## How do you move from pilot to production?

Keep the controls as they are. The most common mistake after a successful pilot is to switch on full autonomy as a reward, which reopens every risk conversation the pilot had closed. It's better to start production with the same approval model, expand scope one queue at a time and switch on automatic sending one workflow at a time, for the categories where the approval rate has been high for a set period. Regulators describe the same pattern when they talk about matching control intensity to consequence (see [Part 8](https://lowob.com/research/selling-ai-agents-regulated-buyers/)).

This is a good point to put MIT's finding in front of the buyer, because its [report](https://webberwentzel.com/News/Documents/2025/MIT1757411281972.pdf) has outside partnerships reaching deployment about twice as often as internal builds. Mention the caveat too, which is covered further down. The pilot has shown the agent works, and the question now is whether they want to own the maintenance themselves.

## When should a seller walk away from a pilot?

When the buyer won't agree to the bounds. That means no budget owner willing to attend the readout, no success measure anyone will write down, no access to real traffic, or a request to extend before the first decision. In a crowded market, time you spend on a pilot that can't produce a decision is time you're not spending on one that can.

## What a good pilot readout looks like

The readout is where the pilot turns into a decision. Give it thirty minutes and follow the same structure every time. The example below is illustrative, not a client result.

| Section | What to show | Illustrative example |
| --- | --- | --- |
| The measure | The agreed number against the baseline | Median first response overnight: about six hours before, under 30 minutes during the pilot |
| The approval data | Share of drafts approved unchanged, edited and rejected | Most drafts approved unchanged by week two; rejections concentrated in billing questions |
| Real examples | Three good outputs and two bad ones, with what changed after | A wrong answer about refunds led to a new knowledge article and a rule to escalate refund questions |
| Controls | What stayed on approval, any incidents, the kill-switch test | All replies approved; kill switch tested in week one; no incidents |
| Cost | What the pilot cost and what production would cost at expected volume | Fixed pilot fee; production estimate at low, expected and high volume |
| The ask | The decision and the next scope | Move to supervised production on the same channels; add one more channel in month two |

Two things make readouts work. Show the bad outputs along with the good ones, because the buying group trusts a vendor that shows its failures and what it did about them. Then ask for the decision while everyone is still in the meeting, because it's harder to get once people have gone back to their own work.

## Questions to ask in the readout

- Did the result meet the measure we agreed? If not, what result would have?
- Who else needs to see this before you can decide, and what will they ask?
- What would you want to stay on approval for the first three months of production?
- Which other queue or channel has the same problem?
- Is there anything in the security pack or contract terms that would slow a yes?

## How do you expand after the first queue?

Go one queue at a time, with the same evidence. The first queue proves the agent and the controls, and the second should be the adjacent one with the same owner or the same channel, so the operator who championed the first can vouch for it. Give each expansion its own baseline and measure, so the case for the next one builds on results rather than enthusiasm. It's tempting to sell a platform-wide license after one good pilot, but that reopens the budget conversation, the security review and the incumbent comparison all at once.

## Why pilots succeed more often with vendors than with internal builds

[MIT NANDA's 2025 report](https://webberwentzel.com/News/Documents/2025/MIT1757411281972.pdf) found that outside partnerships reached deployment about 67% of the time, roughly twice the rate of internal builds at about 33%. It drew on interviews with 52 organizations and says the figures are self-reported and don't prove that partnering caused the difference. They also can't be the same count as the 5% figure higher up, which is custom enterprise tools that got all the way to production, so don't quote the two side by side. The study's lead author pointed to what the successful startups did, which was to pick one pain point, execute well and partner smartly. That describes a bounded pilot pretty well. When you bring a narrow scope, setup, an approval model and a decision date, you're offering the buyer the structure their internal projects usually lack.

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

Mostly because nobody agreed what success looked like, the budget owner wasn't involved, security came in late or nobody modeled the cost at full volume. Gartner cites escalating costs, unclear business value and inadequate risk controls.

### How long should an AI agent pilot be?

Two to four weeks of live use on one queue. Book the decision meeting before day one and hold it near the end, for example on day 14 of a 21-day pilot.

### Should AI agent pilots be free?

They should be priced, at least. A small paid pilot credited against the first contract gets a budget owner to sign, brings procurement and legal in early and filters out buyers who won't commit.

### What should an AI agent pilot measure?

One primary number the buyer already tracks, with a baseline: median first response time, share of the queue drafted, share of drafts approved without edits, or backlog at the start of the day.

### Is Sift AI connected to lowob?

Yes. Sift AI is a **lowob** client, and Chris Wells works with Sift on its sales and marketing strategy. Parts of the playbook in this series were first built for Sift. Sift didn't review or pay for this piece. Contact Chris at chris@lowob.com to discuss it.

## Sources

- [Gartner: over 40% of agentic AI projects canceled by end of 2027](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027)
- [S&P Global Market Intelligence: generative AI shows rapid growth but mixed results](https://www.spglobal.com/market-intelligence/en/news-insights/research/2025/10/generative-ai-shows-rapid-growth-but-yields-mixed-results)
- [The Register: MIT NANDA study](https://www.theregister.com/2025/08/18/generative_ai_zero_return_95_percent)
- [Fortune: MIT report on generative AI pilots](https://www.aol.com/finance/mit-report-95-generative-ai-105412029.html)
- [MIT NANDA: The GenAI Divide, State of AI in Business 2025](https://webberwentzel.com/News/Documents/2025/MIT1757411281972.pdf), hosted copy
- [McKinsey: The state of AI in 2025](https://www.mckinsey.com/capabilities/tech-and-ai/our-insights/the-state-of-ai-2025)
- [McKinsey: The state of AI in 2026](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai)
- [Forrester: The State of Agentic AI in 2026](https://forrester.com/blogs/the-state-of-agentic-ai-in-2026-companies-are-chasing-few-are-catching)

Using a chart or the data? Credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected the MIT comparison to about 67% for outside partnerships against about 33% for internal builds, and made the timing of the decision meeting consistent.
- Dec 9, 2026: Published.
