# Diligence, Governance and the Agent-Run Company: What Investors Check Before They Fund an Agent Company

Source: https://lowob.com/research/agentic-company-diligence/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-09
Updated: 2026-12-23

> Summary: What investors check at an AI agent company: product risk, security, model dependency, data rights, governance and proof it runs on its own agents.

**Diligence on an AI agent company covers product risk, security, model dependency, data rights and governance as well as the financials, and investors ask the same questions buyers and regulators do.** Have a security review a real buyer passed, an eval method with known failure modes, a tested kill switch, decision logs, a model switch already made, contracts that allow the data use you need, and proof the company runs on its own agents.

**IN SHORT:** About half of enterprises shipped an agent in the past year that passed evals and then failed a customer, so investors check the controls behind the product. One evidence file serves investors, buyers and regulators. Show the agent-run company honestly, meaning which internal work agents do, who approves, what changed, and the same controls you sell.

**Note.** This is operating guidance, not investment, legal or tax advice. **lowob** advises on narrative, metrics and readiness; it doesn't arrange, value or negotiate rounds.

**What this means for 2027:** Diligence on an agent company now looks like a mix of a software review, a security review and a model risk review. Investors ask what enterprise buyers and regulators ask, which is how the agent is controlled, how quality is measured, what happens when it's wrong and what depends on one model provider. If you already run on your own agents, with the controls you sell, you can answer those questions with evidence.

## Key facts

| Fact | Value | Source and date |
| --- | --- | --- |
| Enterprises that shipped an agent which passed evals, then failed a customer | About half | [VentureBeat Research](https://venturebeat.com/ai/venturebeat-research-where-enterprise-ai-agent-governance-hasnt-caught-up), June 2026 |
| Enterprises that fully trust their automated evaluations | 5% | VentureBeat Research, June 2026 |
| Security decision-makers naming agentic AI as a concern | 49% | [Forrester](https://forrester.com/blogs/the-state-of-agentic-ai-in-2026-companies-are-chasing-few-are-catching), 2026 |
| "Death by AI" legal claims expected by end of 2026 | More than 2,000 (forecast) | [Gartner](https://gartner.com/en/newsroom/press-releases/2025-10-21-gartner-unveils-top-predictions-for-it-organizations-and-users-in-2026-and-beyond), Oct 2025 |
| Companies building AI that say it has led them to rethink workforce planning | 78% | ICONIQ State of AI 2026, via [Gend](https://www.gend.co/blog/iconiq-ai-report-enterprise-adoption) |
| Net new ARR per sales and marketing employee, high vs low AI adopters | About $640K vs $370K | [ICONIQ](https://www.iconiq.com/growth/reports/gtm-org-structure-ai-2026), 2026 |
| Bank examiner framework for AI, agents included | OCC Bulletin 2026-54, Nov 4, 2026 | [OCC](https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-54.html) |

## What does diligence on an agent company cover?

It covers five areas beyond the usual financial and legal review: product risk, security, model dependency, data rights and governance. Each one is somewhere an agent company can lose customers or deals. VentureBeat Research found about half of enterprises had shipped an agent in the past year that passed internal evaluations and then failed a customer, and only 5% fully trust their automated evaluations. That was 157 companies that chose to take part, so read it as a direction and not an exact rate. Forrester found 49% of security decision-makers name agentic AI as a concern, and Gartner expected more than 2,000 "death by AI" legal claims by the end of 2026 because of insufficient AI risk guardrails. So an investor who buys a share of an agent company is buying a share of those risks too.

The evidence an investor wants is mostly what a buyer's security team and a regulator want as well. If you've built it once for sales, you've got most of your diligence ready.

![Matrix of who asks for each diligence item. Investors, buyers and regulators all ask for a passed security review, the approval design and kill switch, logs and decision records, and eval method and failure modes. Model contracts and customer data rights are asked by investors and buyers; revenue by layer by investors; the internal agent inventory by investors and regulators.](https://lowob.com/research/agentic-company-diligence/chart-diligence.svg)

## How will investors test product risk?

Investors will ask what happens when the agent is wrong, and then check that the answer is in the product and not just the pitch. Expect requests for:

- **Evaluation method.** How quality is measured, on what data, how often, and by whom. Evaluations on customers' real work (approval rates, edit types, rejection reasons) carry more weight than public benchmarks. See [The trust tax](https://lowob.com/research/selling-ai-agents-trust-and-security/).
- **Known failure modes.** What the agent handles badly and what it does about it: escalates, refuses, asks a person.
- **Incidents.** Any wrong answers, wrong actions or data exposures in production, how they were found, how fast they were contained and what changed. A short, honest incident log is better than having none. [The AI incident response plan](https://lowob.com/research/ai-incident-response-plan/) covers the structure.
- **Human oversight at scale.** How many outputs a reviewer can credibly check, and how that changes as volume grows. [How many agents can one reviewer supervise?](https://lowob.com/research/how-many-agents-can-one-reviewer-supervise/) covers the evidence.

## What security evidence do investors want?

They want proof that a real buyer's security team accepted the product, and a security pack that passed a regulated buyer's review is worth more in diligence than any claim of being enterprise-ready. These are the items that matter:

| Item | What investors look for |
| --- | --- |
| Independent security report or audit | Current, with scope that covers the agent, or a dated plan |
| Agent identity and access | The agent acts as its own identity, with least-privilege access per channel ([What is agent identity?](https://lowob.com/research/what-is-agent-identity/)) |
| Handling untrusted input | Controls against hijacking through planted instructions, the first risk in the OWASP Top 10 for Agentic Applications |
| Kill switch | Pause per workflow, channel and globally, tested, with records ([What is an AI kill switch?](https://lowob.com/research/what-is-an-ai-kill-switch/)) |
| Logs and decision records | Enough to reconstruct what the agent saw and did ([AI decision records](https://lowob.com/research/ai-decision-records/)) |
| Customer reviews passed | Which buyers reviewed the product, and what they asked for |

## How is model dependency assessed?

Investors ask whether the company could change model providers, and whether it ever has. Menlo Ventures found enterprise API spend shifting quickly between providers in 2026, with Anthropic's share rising from 40% to 55% in a year while Google's fell from 21% to 9%. Menlo runs a fund with Anthropic, so weigh the figure with that in mind. An agent company that's locked to one provider carries that provider's pricing, availability and roadmap risk. Diligence will look for:

- A routing or gateway layer, and evaluations that compare models on the company's own tasks ([What is an LLM gateway?](https://lowob.com/research/what-is-an-llm-gateway/)).
- At least one model switch done in production, with what it did to quality and cost.
- Provider contracts: data use, retention, rate limits, price change notice.
- What happens if the provider ships the same feature. The answer should be the part that stays: data, distribution, workflow depth, or work across systems.

A component list helps here. An AI bill of materials lists the models, datasets and services an agent depends on, and the [**lowob** AI BOM generator](https://lowob.com/research/ai-bom-generator/) builds one.

## What about data rights?

Check your data rights before diligence does. Many early agent contracts say nothing about whether the vendor can use customer data to improve the product, because nobody asked, and investors will read the contracts. If your evaluation or improvement plan depends on customer data, the contracts need to allow it and the privacy terms need to say so. If they don't, fix the template now and note which older contracts differ. **lowob**'s [Raising for an AI company](https://lowob.com/research/raising-for-an-ai-company/) covers this in more detail.

## What governance will investors expect?

Expect investors to want a light version of what your regulated customers expect. Even a seed-stage agent company should be able to show:

- An inventory of the agents it runs for customers and internally, with owners and permissions ([AI inventory template](https://lowob.com/research/ai-inventory-template/)).
- A written approval and autonomy policy: what runs automatically, what needs a person, who can change it.
- An incident process with definitions and notice timelines.
- If it sells to banks or EU buyers, a map to the OCC framework (written for bank examiners, and it sets no new requirements for banks) and the EU AI Act, plus SR 26-2 for any traditional models (it leaves out generative and agentic AI) ([AI model risk crosswalk](https://lowob.com/research/ai-model-risk-crosswalk/) and [Selling AI agents into regulated buyers](https://lowob.com/research/selling-ai-agents-regulated-buyers/)).

Governance at this level is cheap to build early and expensive to add on later, and it also shortens the next round's diligence and the next enterprise sale.

## What is an agent-run company, and why do investors care?

An agent-run company runs much of its own work (research, support, reporting, outbound, finance operations) on agents, with people approving and managing them. Investors care for two reasons. One is that it shows up in efficiency, since ICONIQ found companies with AI fully embedded in sales and marketing generate about 1.7 times the net new ARR per sales and marketing employee (about $640,000 against $370,000). The other is that it's a live test of the product's claims, because if an agent company won't trust agents with its own work, investors will ask why customers should.

Most AI builders are already rethinking how they staff. ICONIQ's 2026 survey found AI had led 78% of companies building AI products to rethink workforce planning; 45% expect a different mix of roles and 33% expect smaller teams.

![Ranked chart from ICONIQ State of AI 2026: 78% of executives at companies building AI products are rethinking workforce planning, 45% expect a different mix of roles and 33% expect smaller teams.](https://lowob.com/research/agentic-company-diligence/chart-workforce.svg)

How to present it in diligence:

| Show | Example |
| --- | --- |
| Which internal work agents do | Daily signal scan for sales, weekly account sweep, support drafts, board reporting, data room upkeep |
| Who approves what | Every outbound message and customer reply approved by a person; reporting reviewed weekly |
| What it changed | Hours saved, response times, ARR per employee against peers |
| The same controls you sell | Inventory, permissions, logs and a kill switch for internal agents too |
| What stays human | Judgment calls, customer relationships, hiring, final decisions |

**lowob** builds and runs this kind of internal agent stack for companies through **lowob** SYNAPSE, and the approach is described in [Nothing sends without a person](https://lowob.com/research/nothing-sends-without-a-person/).

## Diligence checklist for an agent company

| Area | Ready when you have |
| --- | --- |
| Revenue | Revenue by customer and layer; pilot log; retention by cohort ([Part 2](https://lowob.com/research/agentic-company-metrics-investors/)) |
| Margin | Gross margin after inference at list price; cost per task by component ([Part 3](https://lowob.com/research/agentic-company-margins-cost-to-serve/)) |
| Product risk | Eval method, failure modes, incident log, oversight design |
| Security | Security report or plan, agent identity and access, untrusted-input controls, tested kill switch, buyer reviews passed |
| Model dependency | Routing approach, a switch made, provider contracts, the answer to platform risk |
| Data rights | Contract template allowing the use you need; list of contracts that differ |
| Governance | Agent inventory, autonomy policy, incident process, regulatory map if relevant |
| Agent-run company | Internal agents, approvals, results, the same controls you sell |

## Where lowob helps

**lowob** helps agent companies get ready for a raise, including the revenue layers and metrics, the margin story, the narrative and deck, the security and governance evidence, and the internal agent stack that proves the product on the company itself. It doesn't arrange, value or negotiate rounds. For the sales side of the same company, see [Selling AI Agents in 2027](https://lowob.com/research/selling-ai-agents-2027/).

Preparing a raise in 2027? [Book **lowob** READ →](https://lowob.com/contact/?offer=read&topic=raising-agentic&source=agentic-company-diligence) or email [chris@lowob.com](mailto:chris@lowob.com). Every engagement starts with a free one-hour consultation.

**Note.** This is operating guidance, not investment, legal or tax advice. **lowob** advises on narrative, metrics and readiness; it doesn't arrange, value or negotiate rounds.

## Common questions

### What do investors check in due diligence on an AI agent company?

Beyond financials: evaluation method and failure modes, incidents, security evidence including a passed buyer review, model provider dependency and switching ability, customer data rights, and governance such as an agent inventory, autonomy policy and incident process.

### How do investors assess model provider risk?

They look for a routing or gateway layer, evaluations comparing models on the company's own tasks, at least one model switch made in production, provider contract terms, and a clear answer on what stays if the provider ships the same feature.

### What is an agent-run company?

A company that runs much of its own work, such as research, support, reporting and outbound, on agents that people approve and manage. For an agent vendor it shows efficiency and tests the product's claims on itself.

### Does an early-stage AI agent startup need AI governance?

Yes, a light version: an agent inventory, a written approval and autonomy policy, an incident process, and a regulatory map if it sells to banks or EU buyers. It's cheap to build early and costly to add later.

## Sources

- [VentureBeat Research: enterprise AI agent governance](https://venturebeat.com/ai/venturebeat-research-where-enterprise-ai-agent-governance-hasnt-caught-up)
- [Forrester: The State of Agentic AI in 2026](https://forrester.com/blogs/the-state-of-agentic-ai-in-2026-companies-are-chasing-few-are-catching)
- [Gartner: top predictions for 2026 and beyond](https://gartner.com/en/newsroom/press-releases/2025-10-21-gartner-unveils-top-predictions-for-it-organizations-and-users-in-2026-and-beyond)
- [OWASP: Top 10 for Agentic Applications 2026](https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications/)
- [Gend: ICONIQ State of AI 2026 summary](https://www.gend.co/blog/iconiq-ai-report-enterprise-adoption)
- [ICONIQ: the modern GTM org in 2026](https://www.iconiq.com/growth/reports/gtm-org-structure-ai-2026)
- [OCC Bulletin 2026-54](https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-54.html)
- [**lowob**: Raising for an AI company (Menlo Ventures data)](https://lowob.com/research/raising-for-an-ai-company/)
- [**lowob** RESEARCH: AI model risk crosswalk](https://lowob.com/research/ai-model-risk-crosswalk/)
- [**lowob**: AI BOM generator](https://lowob.com/research/ai-bom-generator/)

Using a chart or the data? Credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added the size of the VentureBeat survey and Menlo Ventures' tie to Anthropic.
- December 23, 2026: Clarified that the OCC framework is written for examiners and sets no new requirements for banks, and what ICONIQ's 78% figure measures.
- Dec 9, 2026: Published.
