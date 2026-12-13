# The Trust Tax: How AI Agent Vendors Pass Security Review, Prove Quality and Earn Autonomy

Source: https://lowob.com/research/selling-ai-agents-trust-and-security/
Publisher: lowob (https://lowob.com)
Published: 2026-12-09 · Updated: 2026-12-09

> Summary: Why AI agents face long security reviews, what buyers fear, what goes in a day-one security pack, and how to earn autonomy one workflow at a time.

**The trust tax is the time an AI agent vendor spends proving the agent is safe, accurate and controllable: 49% of security leaders name agentic AI as a concern and only 5% of enterprises fully trust automated evals.** Vendors cut it by sending a security pack with the pilot invite, giving the agent its own least-privilege identity, leading with human approval, evaluating on the buyer's data and testing a kill switch.

**IN SHORT:** Buyers fear hijacking, excess access, data leaving, wrong actions, no record and no off switch. A reusable security pack answers security, legal, risk and IT at once. Approval first turns every edit into evaluation data, autonomy is earned per workflow, and monitoring and a tested kill switch belong in the product and the price.

**Disclosure.** Sift AI is a **lowob** client, and Chris Wells works with Sift on its sales and marketing strategy. Parts of the playbook in this series were first built and presented for Sift. Sift didn't review or pay for this piece, and no Sift customer or internal figure appears in it. To talk about any of it, [contact Chris](https://lowob.com/contact/?topic=selling-ai-agents&source=selling-ai-agents-trust-and-security) or email [chris@lowob.com](mailto:chris@lowob.com).

**What this means for 2027:** Trust is the part of an agent sale that didn't get cheaper. Every buyer now asks how the agent is secured, how its quality is measured, what it can do on its own and how to stop it. Vendors who answer those questions in the first week, in writing, take months out of the cycle; vendors who wait to be asked pay the tax in delays.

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
| OWASP Top 10 for Agentic Applications | First edition published 9 December 2025; first risk is agent goal hijack | [OWASP GenAI Security Project](https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications/) |

## What is the trust tax?

The trust tax is the time and work an agent vendor spends proving the agent is safe, accurate and controllable before a buyer will let it touch real work. It shows up as security questionnaires, legal redlines, data reviews, evaluation requests, pilot pauses and extra approvals. A SaaS product that only displays data pays a little of it; an agent that reads customer messages, writes replies and takes actions pays a lot.

The numbers explain why. Forrester's 2026 survey found 49% of security decision-makers named agentic AI as a concern. Mayfield found 84% of large-enterprise leaders call security and compliance non-negotiable, yet 60% have an early-stage AI governance framework or none. The buyer wants controls it hasn't defined, so the seller ends up helping to write them.

## What exactly are buyers afraid of?

Six things come up in nearly every agent security review. Naming them in your own materials, before the buyer does, signals that you've thought about them.

1. **Hijacking.** Someone plants instructions in a message, a document or a web page, and the agent follows them. The OWASP Top 10 for Agentic Applications, published in December 2025 after review by hundreds of practitioners, lists agent goal hijack first.
2. **Too much access.** The agent can read or change more than its job needs, so a mistake or an attack reaches further than it should.
3. **Data leaving.** Customer data used to train a model, stored by a subprocessor the buyer never approved, or exposed in a reply to the wrong person.
4. **Wrong actions.** A refund issued, a message sent or a record changed that a person would never have approved.
5. **No record.** Nobody can reconstruct what the agent saw, what it decided and why, after something goes wrong.
6. **No off switch.** When something does go wrong, nobody knows how to stop it quickly without breaking everything else.

Gartner's October 2025 predictions put a sharp edge on the last three: it expected more than 2,000 "death by AI" legal claims by the end of 2026 because of insufficient AI risk guardrails. Buyers read those predictions too.

## What goes in a day-one security pack?

Everything security, legal, risk and IT will ask for, in one place, sent with the pilot invite. Most of it is the same for every buyer, so it's a one-time cost for the vendor and weeks saved per deal. lowob covers the questions buyers ask in detail in [the AI vendor security questionnaire](https://lowob.com/research/ai-vendor-security-questionnaire/).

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

Two details make a pack credible. First, honesty about gaps: "we don't have the audit yet; it's scheduled for next quarter, and here are the controls in place today" reads better than a vague claim. Second, specifics per channel: an agent working in Discord, Telegram, email and a help desk needs different permissions in each, and a reviewer can tell immediately whether you've mapped them.

## How should an agent's access be designed?

Least privilege, per channel, with the agent as its own identity. Practically:

* **Its own identity.** The agent should act as itself, not through a shared human account, so its actions show up separately in logs and can be revoked without locking out a person (see [What is agent identity?](https://lowob.com/research/what-is-agent-identity/)).
* **Read before write.** Start with read access and drafting. Add write permissions one action at a time, as approval data shows the agent handles that action well.
* **Scoped data.** Only the channels, folders and records the queue needs. An agent answering community questions doesn't need the finance channel.
* **Treat incoming content as untrusted.** Messages, documents and web pages the agent reads can contain instructions. The agent's tools and permissions should assume some of them will be hostile.

Microsoft's Agent 365, launched as a "control plane for agents" at $15 per user a month in May 2026, is a signal of where buyers are heading: they want every agent, including yours, visible and governable from one place. Making your agent easy to register, observe and revoke in the buyer's own tools is part of passing review.

## Why lead with approval, not autonomy?

Because it removes most of the risk conversation and produces the evidence you need to remove the approvals later. When a person approves every output, the worst case of a hijack or a wrong answer is a bad draft that someone rejects. The approval log then becomes the evaluation set: every edit and rejection shows where the agent is weak, on the buyer's real data. lowob describes this pattern in [Nothing sends without a person](https://lowob.com/research/nothing-sends-without-a-person/).

Autonomy is then earned per workflow. When the approval rate for one category of request stays high for an agreed period, that category moves to automatic sending, with sampling. Other categories stay on approval. The buyer controls the pace, which is what the 91% of IT buyers interested only in partly autonomous agents (BCG) actually want.

## How do you prove quality when buyers don't trust evals?

VentureBeat Research found that about half of enterprises had shipped an agent that passed internal evaluations and then failed a customer, and only 5% fully trust their automated evaluations. Buyers have learned that a benchmark score on a vendor's test set says little about their own queue. Three things work better:

1. **Evaluate on their data.** The bounded pilot ([Part 5](https://lowob.com/research/selling-ai-agents-pilot-purgatory/)) is the evaluation. Approval rates, edit types and rejection reasons on real traffic are worth more than any public benchmark.
2. **Sample with people.** Automated checks are useful for regressions, but a regular human review of a random sample is what risk teams believe. Publish how big the sample is and who reviews it.
3. **Name the failure modes.** List the cases the agent handles badly and what it does about them (escalates, refuses, asks a person). A vendor that names its weaknesses is more credible than one that claims none.

## What does it cost to monitor an agent in production?

Less than most buyers fear, more than most vendors budget. The [**lowob** LLM observability cost benchmark](https://lowob.com/research/llm-observability-cost-benchmark/) modeled six tools at three workloads. At the production workload, monthly costs ranged from about $174 to about $4,816 depending on the tool. Including monitoring in your price, rather than leaving the buyer to buy it separately, removes a line item from the risk review and from the budget conversation.

## What should the kill switch look like?

Granular, tested and boring. A buyer's risk team wants to know that someone can pause one workflow, one channel or the whole agent within minutes, without breaking the rest of the product, and that the switch has been tested. The OCC's November 2026 framework for bank examiners describes the same expectation in more formal terms: kill switches with circuit breakers, rate limits and least-privilege permissions, plus tested detection, containment and suspension (see [Part 8](https://lowob.com/research/selling-ai-agents-regulated-buyers/)). Selling to banks or not, that list is a good spec.

## Who should pay the trust tax?

The vendor, up front, once. Every item in the security pack is reusable. Every approval flow, access map and evaluation report built for one buyer becomes a template for the next. Gartner's forecast that guardian agents (technology that reviews, monitors and protects other agents) will take at least 10 to 15% of the agentic AI market by 2030 says buyers will pay for trust eventually. The vendors who build it into the product now get to charge for it, rather than lose deals waiting to be asked.

## A 30-day trust plan for a new deal

Trust work goes faster when it runs alongside the pilot instead of before it. This is the sequence **lowob** uses:

| Days | Trust work | Who's involved |
| --- | --- | --- |
| 0 | Security pack, data processing terms and access list sent with the pilot invite | Seller, buyer's champion |
| 1 to 5 | Security and legal review the pack; questions answered in writing within a day | Security, legal, vendor security lead |
| 3 to 7 | Access granted per channel, read-only first; agent given its own identity | IT, operator |
| 5 | Kill switch tested with the operator; result logged | Operator, vendor |
| 7 to 21 | Pilot runs with approval on; edits reviewed; weekly note includes any incidents | Operator, vendor |
| 14 | Risk or compliance sees the approval data and log samples | Risk, operator |
| 21 to 30 | Readout; production terms reuse everything already reviewed | Budget owner, procurement |

The aim is that by the readout, every reviewer has already seen what they need, so the decision isn't waiting on a review that hasn't started.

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

Traditional software mostly does what its code says. An agent reads content written by strangers (customer messages, community posts, documents, web pages) and decides what to do. That's why hijacking tops the OWASP list for agentic applications. For community and support agents in particular, the queue itself is untrusted: anyone can post in a public Discord. The controls that matter are the ones that limit what a manipulated agent can do: approval before sending, no ability to change permissions or settings, scoped tools, and logs that show what the agent read before it acted. A reviewer who sees those controls described plainly usually moves on quickly.

## Turning trust into a product feature

The controls buyers ask for in reviews are also features they'll use every day: the approval queue is the operator's workspace, the logs are the manager's audit trail, the kill switch is the on-call engineer's safety net. Vendors who build them into the product, show them in the demo and include them in the price stop paying the trust tax as a sales cost and start earning it as product value. Gartner's guardian agent forecast suggests buyers will increasingly pay for exactly this layer.

## What to do this quarter

| Gap | Fix | Time it saves |
| --- | --- | --- |
| Questionnaires arrive mid-pilot | Build the security pack once and send it with every invite | Weeks per deal |
| Agent uses a shared human account | Give it its own identity and per-channel permissions | A blocking finding in most reviews |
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

Evaluate on the buyer's own data in a bounded pilot with human approval, sample outputs for human review, and name the agent's known failure modes. Only 5% of enterprises fully trust automated evals (VentureBeat Research).

### Should an AI agent act on its own from day one?

Usually not. Start with a person approving every output, then switch on automatic sending one workflow at a time once approval rates stay high.

### Is Sift AI connected to lowob?

Yes. Sift AI is a lowob client, and Chris Wells works with Sift on its sales and marketing strategy. Parts of the playbook in this series were first built for Sift. Sift didn't review or pay for this piece. Contact Chris at chris@lowob.com to discuss it.

## Sources

* [Forrester: The State of Agentic AI in 2026](https://forrester.com/blogs/the-state-of-agentic-ai-in-2026-companies-are-chasing-few-are-catching)
* [Mayfield: The Agentic Enterprise in 2026](https://www.mayfield.com/the-agentic-enterprise-in-2026/)
* [VentureBeat Research: enterprise AI agent governance](https://venturebeat.com/ai/venturebeat-research-where-enterprise-ai-agent-governance-hasnt-caught-up)
* [S&P Global: AI adoption and mixed outcomes](https://www.spglobal.com/market-intelligence/en/news-insights/research/ai-experiences-rapid-adoption-but-with-mixed-outcomes-highlights-from-vote-ai-machine-learning)
* [OWASP: Top 10 for Agentic Applications 2026](https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications/)
* [Gartner: guardian agents](https://www.gartner.com/en/newsroom/press-releases/2025-06-11-gartner-predicts-that-guardian-agents-will-capture-10-15-percent-of-the-agentic-ai-market-by-2030)
* [Gartner: top predictions for 2026 and beyond](https://gartner.com/en/newsroom/press-releases/2025-10-21-gartner-unveils-top-predictions-for-it-organizations-and-users-in-2026-and-beyond)
* [VentureBeat: Microsoft Agent 365](https://venturebeat.com/technology/microsoft-says-ungoverned-ai-agents-could-become-corporate-double-agents-its)
* [BCG: Rethinking B2B software pricing in the era of AI](https://bcg.com/publications/2025/rethinking-b2b-software-pricing-in-the-era-of-ai)
* [OCC Bulletin 2026-54](https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-54.html)
* [lowob: AI vendor security questionnaire](https://lowob.com/research/ai-vendor-security-questionnaire/)
* [lowob RESEARCH: LLM observability cost benchmark](https://lowob.com/research/llm-observability-cost-benchmark/)
* [lowob: What is an AI kill switch?](https://lowob.com/research/what-is-an-ai-kill-switch/)
* [lowob: What is agent identity?](https://lowob.com/research/what-is-agent-identity/)

Using a chart or the data? Credit "Source: **lowob** RESEARCH" and link to this page.

Changelog

* 9 Dec 2026: Published.
