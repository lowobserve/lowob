# The Trust Tax: How AI Agent Vendors Pass Security Review, Prove Quality and Earn Autonomy

Source: https://lowob.com/research/selling-ai-agents-trust-and-security/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-09
Updated: 2026-12-23

> Summary: Why AI agents face long security reviews, what buyers fear, what goes in a day-one security pack, and how to earn autonomy one workflow at a time.

**The trust tax is the time and work an AI agent vendor spends proving the agent is safe, accurate and controllable before a buyer lets it touch real work.** Buyers have their reasons, since 49% of security decision-makers named agentic AI as a concern (Forrester, 2026) and only 5% of enterprises fully trust their automated evals (VentureBeat Research, June 2026). You can cut it by sending a security pack with the pilot invite, giving the agent its own least-privilege identity, starting with human approval, evaluating on the buyer's data and testing a kill switch.

**IN SHORT:** Buyers are worried about hijacking, too much access, data leaving, wrong actions, no record and no off switch. A security pack you can reuse answers security, legal, risk and IT at once. If you start with approval, every edit turns into evaluation data and autonomy gets earned one workflow at a time, and monitoring and a tested kill switch belong in your product and your price.

**Disclosure.** Sift AI is a **lowob** client, and Chris Wells works with Sift on its sales and marketing strategy. Parts of the playbook in this series were first built and presented for Sift. Sift didn't review or pay for this piece, and no Sift customer or internal figure appears in it. To talk about any of it, [contact Chris](https://lowob.com/contact/?topic=selling-ai-agents&source=selling-ai-agents-trust-and-security) or email [chris@lowob.com](mailto:chris@lowob.com).

**What this means for 2027:** Trust is the part of an agent sale that didn't get any cheaper. Buyers now ask how the agent is secured, how you measure its quality, what it can do on its own and how to stop it. If you answer those in writing in the first week, you can take weeks out of the cycle, and if you wait to be asked, you pay the tax in delays.

## Key facts

| Fact | Value | Source and date |
| --- | --- | --- |
| Security decision-makers naming agentic AI as a concern | 49% | [Forrester](https://forrester.com/blogs/the-state-of-agentic-ai-in-2026-companies-are-chasing-few-are-catching), 2026 |
| Large-enterprise leaders for whom security and compliance are non-negotiable | 84% | [Mayfield](https://www.mayfield.com/the-agentic-enterprise-in-2026/), 2026 |
| Same leaders with an early-stage AI governance framework or none | 60% | Mayfield, 2026 |
| Enterprises that shipped an agent which passed evals, then failed a customer | About half | [VentureBeat Research](https://venturebeat.com/ai/venturebeat-research-where-enterprise-ai-agent-governance-hasnt-caught-up), June 2026 |
| Enterprises that fully trust their automated evaluations | 5% | VentureBeat Research, June 2026 |
| Most-cited generative AI challenges | Data privacy 38%, security 38%, costs 37% | [S&P Global](https://www.spglobal.com/market-intelligence/en/news-insights/research/ai-experiences-rapid-adoption-but-with-mixed-outcomes-highlights-from-vote-ai-machine-learning), 2025 |
| Guardian agents' share of the agentic AI market by 2030 | At least 10 to 15% (forecast) | [Gartner](https://www.gartner.com/en/newsroom/press-releases/2025-06-11-gartner-predicts-that-guardian-agents-will-capture-10-15-percent-of-the-agentic-ai-market-by-2030), June 2025 |
| OWASP Top 10 for Agentic Applications | First edition published December 9, 2025; first risk is agent goal hijack | [OWASP GenAI Security Project](https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications/) |

## What is the trust tax?

It's the time and work you spend as an agent vendor proving your agent is safe, accurate and controllable before a buyer will let it touch real work. It shows up as security questionnaires, legal redlines, data reviews, evaluation requests, pilot pauses and extra approvals. A SaaS product that only displays data pays a little of it, while an agent that reads customer messages, writes replies and takes actions pays a lot.

The numbers show why. Forrester's 2026 survey found 49% of security decision-makers named agentic AI as a concern, and Mayfield found 84% of large-enterprise leaders call security and compliance non-negotiable, yet 60% have an early-stage AI governance framework or none. So the buyer wants controls it hasn't defined yet, and you, the seller, end up helping to write them.

![Ranked chart: 84% of large-enterprise leaders say security and compliance are non-negotiable and 60% have early-stage or no AI governance (Mayfield); 49% of security leaders name agentic AI as a concern (Forrester); only 5% of enterprises fully trust their automated evals (VentureBeat).](https://lowob.com/research/selling-ai-agents-trust-and-security/chart-trustgap.svg)

## What exactly are buyers afraid of?

Six worries come up often in agent security reviews. If you name them in your own materials before the buyer does, it shows you've thought about them.

1. **Hijacking.** Someone plants instructions in a message, a document or a web page, and the agent follows them. The OWASP Top 10 for Agentic Applications, published in December 2025 after hundreds of practitioners reviewed it, lists agent goal hijack first.
2. **Too much access.** If the agent can read or change more than its job needs, a mistake or an attack reaches further than it should.
3. **Data leaving.** This is customer data getting used to train a model, sitting with a subprocessor the buyer never approved or showing up in a reply to the wrong person.
4. **Wrong actions.** The agent issues a refund, sends a message or changes a record in a way a person would never have approved.
5. **No record.** Something goes wrong and nobody can reconstruct what the agent saw, what it decided and why.
6. **No off switch.** Something goes wrong and nobody knows how to stop it quickly without breaking everything else.

Gartner's October 2025 predictions make the last three more pressing. It expected more than 2,000 "death by AI" legal claims by the end of 2026 because of insufficient AI risk guardrails, and buyers read those predictions too. That was a forecast made in 2025, and **lowob** hasn't seen a count that shows whether it came true.

## What goes in a day-one security pack?

Put everything security, legal, risk and IT will ask for in one place and send it with the pilot invite. Most of it is the same for every buyer, so you pay for it once and save weeks on each deal. **lowob** covers the questions buyers ask in detail in [the AI vendor security questionnaire](https://lowob.com/research/ai-vendor-security-questionnaire/).

![Matrix showing which reviewer asks for each item: a security report or audit summary, data processing terms, subprocessors and model providers, access list per channel, approval and kill-switch design, logs and retention, eval results on the buyer's data, and incident notice terms. Logs and retention are asked for by security, legal, risk and IT.](https://lowob.com/research/selling-ai-agents-trust-and-security/chart-pack.svg)

| Item | What it should say | Who reads it |
| --- | --- | --- |
| Security report or audit summary | Your current independent audit or assessment, or an honest statement of where you are and when the next one lands | Security, IT, risk |
| Data processing terms | What data you process, where, for how long, and that customer data isn't used to train models | Legal, privacy, risk |
| Subprocessors and model providers | Every company that touches the data, including which model providers and under which terms | Security, legal, risk |
| Access list per channel | Exactly which permissions the agent needs in each tool, and why; read and write listed separately | Security, IT, risk |
| Approval and autonomy design | What the agent drafts, what a person approves, what can run automatically and who can change that | Risk, the operator, security |
| Kill switch | How to pause one workflow, one channel or everything, who can do it, and how fast it takes effect (see [What is an AI kill switch?](https://lowob.com/research/what-is-an-ai-kill-switch/)) | Security, risk, IT |
| Logs and retention | What's recorded (inputs, retrieved sources, tool calls, approvals, overrides, actions), where and for how long | All four |
| Incident terms | How you define an incident (wrong answer, wrong action, data exposure), notice timelines and who gets told | Security, legal, risk |
| Evaluation summary | How you test quality, on what data, how often, and the known failure modes | Risk, IT, the operator |

Two details make a pack believable. One is being honest about gaps, so "we don't have the audit yet; it's scheduled for next quarter, and here are the controls in place today" reads better than a vague claim. The other is getting specific about each channel, since an agent working in Discord, Telegram, email and a help desk needs different permissions in each, and a reviewer can tell right away whether you've mapped them.

## How should an agent's access be designed?

Give it least privilege in each channel and its own identity. In practice that means:

- **Its own identity.** The agent should act as itself and not through a shared human account. That way its actions show up separately in logs, and you can revoke it without locking a person out (see [What is agent identity?](https://lowob.com/research/what-is-agent-identity/)).
- **Read before write.** Start with read access and drafting, then add write permissions one action at a time as the approval data shows the agent handles that action well.
- **Scoped data.** Only give it the channels, folders and records the queue needs. An agent answering community questions doesn't need the finance channel.
- **Treat incoming content as untrusted.** The messages, documents and web pages your agent reads can contain instructions. Set up its tools and permissions on the assumption that some of them will be hostile.

Microsoft's Agent 365, launched as a "control plane for agents" at $15 per user a month in May 2026, shows where buyers are heading, which is wanting every agent, yours included, visible and governable from one place. Making your agent easy to register, observe and revoke in the buyer's own tools is part of passing review.

## Why lead with approval, not autonomy?

Starting with approval takes away most of the risk conversation, and it gives you the evidence you'll need to remove the approvals later. When a person approves every output and the agent has no other way to act, a hijack or a wrong answer should end as a bad draft that someone rejects. The approval log then becomes your evaluation set, since every edit and rejection shows where the agent is weak on the buyer's real data. **lowob** describes this pattern in [Nothing sends without a person](https://lowob.com/research/nothing-sends-without-a-person/).

From there, autonomy gets earned one workflow at a time. When the approval rate for one category of request stays high for an agreed period, that category moves to automatic sending with sampling, and the others stay on approval. The buyer controls the pace, which fits what [BCG](https://bcg.com/publications/2025/rethinking-b2b-software-pricing-in-the-era-of-ai) found in 2025, when 91% of IT buyers were interested only in partly autonomous agents.

## How do you prove quality when buyers don't trust evals?

VentureBeat Research found that about half of enterprises had shipped an agent that passed internal evaluations and then failed a customer, and only 5% fully trust their automated evaluations. Buyers have learned that your benchmark score on your own test set says little about their queue. Three things work better:

1. **Evaluate on their data.** The bounded pilot ([Part 5](https://lowob.com/research/selling-ai-agents-pilot-purgatory/)) is the evaluation. Approval rates, edit types and rejection reasons on real traffic are worth more than any public benchmark.
2. **Sample with people.** Automated checks are useful for catching regressions, but what risk teams believe is a person regularly reviewing a random sample. Publish how big the sample is and who reviews it.
3. **Name the failure modes.** List the cases your agent handles badly and what it does about them (escalates, refuses, asks a person). You're more believable if you name your weaknesses than if you claim you don't have any.

## What does it cost to monitor an agent in production?

It depends mostly on which tool you pick and how many runs you trace. The [**lowob** LLM observability cost benchmark](https://lowob.com/research/llm-observability-cost-benchmark/) modeled six tools at three workloads, and at the production workload of 600,000 runs a month, list prices ran from about $174 to about $4,816 depending on the tool. If you include monitoring in your price and don't leave the buyer to buy it separately, there's one less line item in the risk review and in the budget conversation.

## What should the kill switch look like?

It should be granular, tested and boring. A buyer's risk team wants to know that someone can pause one workflow, one channel or the whole agent within minutes without breaking the rest of the product, and that the switch has been tested. The OCC's November 2026 framework for bank examiners lists similar controls, though it sets no requirements. They include kill switches with circuit breakers, rate limits and least-privilege permissions, plus tested detection, containment and suspension (see [Part 8](https://lowob.com/research/selling-ai-agents-regulated-buyers/)). Whether or not you sell to banks, that list is a good spec.

## Who should pay the trust tax?

You should, as the vendor, up front and once. Every item in the security pack can be reused, and every approval flow, access map and evaluation report you build for one buyer becomes a template for the next. Gartner forecasts that guardian agents (technology that reviews, monitors and protects other agents) will take at least 10 to 15% of the agentic AI market by 2030, which suggests buyers will pay for trust eventually. If you build it into the product now, you get to charge for it and you don't lose deals waiting to be asked.

## A 30-day trust plan for a new deal

Trust work goes faster when you run it alongside the pilot and not before it. Here's the sequence **lowob** recommends:

| Days | Trust work | Who's involved |
| --- | --- | --- |
| 0 | Security pack, data processing terms and access list sent with the pilot invite | Seller, buyer's champion |
| 1 to 5 | Security and legal review the pack; questions answered in writing within a day | Security, legal, vendor security lead |
| 3 to 7 | Access granted per channel, read-only first; agent given its own identity | IT, operator |
| 5 | Kill switch tested with the operator; result logged | Operator, vendor |
| 7 to 21 | Pilot runs with approval on; edits reviewed; weekly note includes any incidents | Operator, vendor |
| 14 | Risk or compliance sees the approval data and log samples | Risk, operator |
| 21 to 30 | Readout; production terms reuse everything already reviewed | Budget owner, procurement |

The aim is that by the readout every reviewer has already seen what they need, so the decision isn't stuck behind a review that hasn't started.

## Common security findings in agent reviews, and the fixes

| Finding | Why reviewers flag it | Fix |
| --- | --- | --- |
| Agent uses a shared or admin account | Actions can't be attributed or revoked separately | Own identity, scoped permissions per channel |
| Write access granted on day one | Mistakes or attacks reach further | Read and draft first; add write actions one at a time |
| No record of retrieved sources or tool calls | Decisions can't be reconstructed | Log inputs, sources, tool calls, approvals and actions |
| Model provider terms unclear | Data use and retention unknown | List providers and terms; confirm no training on customer data |
| No defined incident types | Notice obligations unclear | Define wrong answer, wrong action and data exposure, with timelines |
| Kill switch is "contact support" | Containment depends on a ticket | Self-serve pause per workflow, per channel and global, tested |
| Evals only on vendor test sets | Results don't reflect the buyer's data | Evaluate on the pilot's approval data; sample with people |

## Why untrusted input is the agent-specific risk

Traditional software mostly does what its code says, but an agent reads content written by strangers (customer messages, community posts, documents, web pages) and decides what to do. That's why hijacking tops the OWASP list for agentic applications. For community and support agents in particular, the queue itself is untrusted, since anyone can post in a public Discord. The controls that matter are the ones that limit what a manipulated agent can do, such as approval before sending, no ability to change permissions or settings, scoped tools and logs that show what the agent read before it acted. If you describe those plainly, a reviewer has less left to ask you.

## Turning trust into a product feature

The controls buyers ask for in reviews are also features they'll use every day. The operator works in the approval queue, the manager gets an audit trail from the logs and the on-call engineer has the kill switch as a safety net. If you build them into the product, show them in the demo and include them in the price, the trust tax stops being a sales cost and becomes something your product earns from.

## What to do this quarter

| Gap | Fix | What it saves |
| --- | --- | --- |
| Questionnaires arrive mid-pilot | Build the security pack once and send it with every invite | Weeks per deal |
| Agent uses a shared human account | Give it its own identity and per-channel permissions | A finding that can block the review |
| "Our evals are strong" with no detail | Publish eval method, sample size and known failure modes | A round of follow-up questions |
| Monitoring sold separately | Include it in the price | A budget line and a risk objection |
| Kill switch untested | Test it with the buyer during the pilot | A risk sign-off |

Selling an agent in 2027? [Book **lowob** READ →](https://lowob.com/contact/?offer=read&topic=selling-ai-agents&source=selling-ai-agents-trust-and-security) or email [chris@lowob.com](mailto:chris@lowob.com). Every engagement starts with a free one-hour consultation.

**Disclosure.** Sift AI is a **lowob** client, and Chris Wells works with Sift on its sales and marketing strategy. Parts of the playbook in this series were first built and presented for Sift. Sift didn't review or pay for this piece, and no Sift customer or internal figure appears in it. To talk about any of it, [contact Chris](https://lowob.com/contact/?topic=selling-ai-agents&source=selling-ai-agents-trust-and-security) or email [chris@lowob.com](mailto:chris@lowob.com).

## Common questions

### What should an AI agent security pack include?

A security report or audit summary, data processing terms, the list of subprocessors and model providers, an access list per channel, the approval and autonomy design, kill-switch details, logs and retention, incident terms and an evaluation summary.

### What are the main security risks of AI agents?

Hijacking through planted instructions (OWASP lists agent goal hijack first in its Top 10 for Agentic Applications), excess access, data leakage, wrong actions, missing audit records and no way to stop the agent quickly.

### How do you prove an AI agent's quality to a buyer?

Run a bounded pilot with human approval on the buyer's own data, have people review a sample of the outputs, and be upfront about the agent's known failure modes. Only 5% of enterprises fully trust automated evals (VentureBeat Research).

### Should an AI agent act on its own from day one?

Usually not. Start with a person approving every output, then turn on automatic sending one workflow at a time once approval rates stay high.

### Is Sift AI connected to lowob?

Yes. Sift AI is a **lowob** client, and Chris Wells works with Sift on its sales and marketing strategy. Parts of the playbook in this series were first built for Sift. Sift didn't review or pay for this piece. Contact Chris at chris@lowob.com to discuss it.

## Sources

- [Forrester: The State of Agentic AI in 2026](https://forrester.com/blogs/the-state-of-agentic-ai-in-2026-companies-are-chasing-few-are-catching)
- [Mayfield: The Agentic Enterprise in 2026](https://www.mayfield.com/the-agentic-enterprise-in-2026/)
- [VentureBeat Research: enterprise AI agent governance](https://venturebeat.com/ai/venturebeat-research-where-enterprise-ai-agent-governance-hasnt-caught-up)
- [S&P Global: AI adoption and mixed outcomes](https://www.spglobal.com/market-intelligence/en/news-insights/research/ai-experiences-rapid-adoption-but-with-mixed-outcomes-highlights-from-vote-ai-machine-learning)
- [OWASP: Top 10 for Agentic Applications 2026](https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications/)
- [Gartner: guardian agents](https://www.gartner.com/en/newsroom/press-releases/2025-06-11-gartner-predicts-that-guardian-agents-will-capture-10-15-percent-of-the-agentic-ai-market-by-2030)
- [Gartner: top predictions for 2026 and beyond](https://gartner.com/en/newsroom/press-releases/2025-10-21-gartner-unveils-top-predictions-for-it-organizations-and-users-in-2026-and-beyond)
- [VentureBeat: Microsoft Agent 365](https://venturebeat.com/technology/microsoft-says-ungoverned-ai-agents-could-become-corporate-double-agents-its)
- [BCG: Rethinking B2B software pricing in the era of AI](https://bcg.com/publications/2025/rethinking-b2b-software-pricing-in-the-era-of-ai)
- [OCC Bulletin 2026-54](https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-54.html)
- [**lowob**: AI vendor security questionnaire](https://lowob.com/research/ai-vendor-security-questionnaire/)
- [**lowob** RESEARCH: LLM observability cost benchmark](https://lowob.com/research/llm-observability-cost-benchmark/)
- [**lowob**: What is an AI kill switch?](https://lowob.com/research/what-is-an-ai-kill-switch/)
- [**lowob**: What is agent identity?](https://lowob.com/research/what-is-agent-identity/)

Using a chart or the data? Credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Linked the source for BCG's autonomy figure, and replaced an unsourced line about monitoring costs with the benchmark's own numbers.
- Dec 9, 2026: Published.
