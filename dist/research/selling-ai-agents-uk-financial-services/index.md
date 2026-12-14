# Selling AI Agents Into UK Financial Services After the FCA's Agentic AI Paper

Source: https://lowob.com/research/selling-ai-agents-uk-financial-services/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-11-29
Updated: 2026-12-08
Function: Revenue

> Summary: The FCA's Nov 24, 2026 agentic AI page says calling yourself a tech provider won't avoid authorization. Map what your agent does, then pick a route.

<section id="answer">

**The FCA's agentic AI page, published November 24, 2026, adds no new rules but makes one thing plain: if your agent pays, promotes, brokers credit or advises for UK users, you may need authorization, whatever you call yourself.** Map each agent action to a regulated activity before launch, then pick a route: your own permission, a regulated partner, or none at all.

</section>

**IN SHORT:** The FCA is applying existing law to agents. It isn't writing new law. That means the question for a vendor is mechanical: what does the agent actually do? For banks buying your agent, the FCA says responsibility stays with them and their senior managers, so expect harder diligence and tougher contracts.

For the 2027 playbook, including US banks and the EU AI Act, see [Selling AI Agents in 2027](https://lowob.com/research/selling-ai-agents-2027/).

## Key facts

| | |
|---|---|
| FCA publication | "Our approach to Agentic AI," November 24, 2026 |
| New rules? | None; existing rules and the Consumer Duty apply |
| Activities the FCA flags for providers | Payment services, financial promotions, authorized information services, credit broking or intermediation, financial advice |
| Who's responsible when a firm buys AI | The firm and its senior managers |
| Related joint statement | DRCF (CMA, FCA, ICO, Ofcom), October 30, 2026 |
| FCA indicative authorization time | 6 months (FSMA firm), 3 months (payments or e-money), up to 12 months if incomplete |
| Payment agent registration decision | Within 2 months of a complete application (PSRs 2017, reg 34) |
| Next step from the FCA | A planned Agentic Policy Sprint; no dates published as of November 28, 2026 |

![Key numbers: "Our approach to Agentic AI," November 24, 2026; None; existing rules and the Consumer Duty apply; Payment services, financial promotions, authorized information services, credit broking or intermediation; The firm and its senior managers](https://lowob.com/assets/research/visuals/selling-ai-agents-uk-financial-services-at-a-glance.svg)

*Chart: **lowob** RESEARCH. Source: the key facts in this piece.* [Link to this chart](#figure-1)

## What did the FCA actually say?

The FCA said agentic products can blur the line between regulated and unregulated activity, and that some may need regulation at launch or come into it as they evolve. As AI moves from giving information to initiating transactions, moving money, arranging borrowing or making investment decisions, firms must know which activities need authorization.

It split its expectations in two:

- **For regulated firms** (banks, payment institutions, investment firms, insurers): you stay responsible for compliance whether you build the AI or buy it. Senior managers must understand the risks, provide oversight, challenge deployments and have controls that work in real time and under stress. The Consumer Duty applies, including avoiding foreseeable harm.
- **For technology providers and social media platforms**: work out whether your agent carries on regulated activities, and contact the FCA. The FCA says describing yourself as a technology provider doesn't mean you avoid authorization, and that Parliament sets the boundary. The FCA doesn't.

It also said AI providers should give clear, proportionate and consistent disclaimers about the limits of AI-generated financial information and advice, backed by working safeguards. And it said it can and will act against regulated services offered without authorization. For the first read of the page, see [the FCA's agentic AI approach](https://lowob.com/news/fca-agentic-ai-approach/).

## Does your agent need authorization? The activity map

Start with verbs. Product names come later. List every action your agent can take for a UK user, then check each against this table. This is a starting map, not legal advice: the FCA itself says these questions are complex, and that personalized context in some models adds to the complexity.

| What your agent does | Possible regulated activity | Where it comes from | Typical route |
|---|---|---|---|
| Tells the user's bank to pay a merchant | Payment initiation service | Payment Services Regulations 2017 (PSRs), Sch 1 para 1(g), per Bratby Law's analysis | Authorized payment institution, or partner with one |
| Pulls balances and transactions from several bank accounts | Account information service | PSRs 2017, Sch 1 para 1(h) | Registration as an account information service provider, or partner |
| Receives the user's money and passes it on | Possibly money remittance | PSRs 2017, Sch 1 para 1(f), depending on structure | Payment institution, or redesign so you never hold funds |
| Introduces the user to a lender or fills in a credit application | Credit broking | Regulated Activities Order, art 36A | Own permission, or appointed representative |
| Invites or induces the user to take a financial product | Financial promotion | FSMA s21 | Promotion approved by an authorized firm with approver permission |
| Recommends a specific product to a specific person | Financial advice | FCA lists "facilitating or offering financial advice" | Own permission or a regulated advice partner; or design the agent to inform without recommending |
| Explains general concepts, no recommendation, no action | Likely outside the perimeter | FCA expects clear disclaimers and safeguards | Disclaimers, testing, records |

**If you already know this:** the payment rows are where agent startups get caught. Bratby Law notes that the PSRs' technical services exclusion doesn't cover payment initiation or account information providers, and that a small payment institution can't offer payment initiation. "We only send an API call" is not a defense.

## What are the authorization paths?

You have six realistic options. Pick by speed, cost of compliance and how much of the customer relationship you want to own.

| Route | What it means | Time and effort | Good for | Catch |
|---|---|---|---|---|
| **Your own permission** | Apply to the FCA for the activities you need | FCA indicative 6 months (FSMA) or 3 months (payments, e-money) from a complete application; up to 12 months if incomplete | Companies building a long-term regulated business | Capital, people, systems and ongoing supervision |
| **Appointed representative (AR)** | Carry on regulated activity under an authorized principal's responsibility | Principal must notify the FCA at least 30 days before the appointment | Credit broking, some intermediation | The principal sets your scope, reviews you at least every 12 months, and can end it |
| **Introducer AR** | A narrower AR status | Same notice process | Making introductions and distributing financial promotions only | Can't do more than introduce and distribute |
| **Agent of a payment institution** | Provide payment services through a payment institution, registered on the FCA register | FCA must decide within 2 months of a complete application (reg 34) | Payment initiation or account information under a partner's license | The institution must make sure the agent tells users about the arrangement, and must tell the FCA about changes |
| **Approved promotions** | Your promotion is approved by an authorized firm with approver permission (required since February 7, 2024) | Per promotion | Agents that market financial products | Each approval is the approver's risk, so expect fees and edits |
| **Stay outside** | Redesign the agent so it informs and hands off, with no action of its own | Product work, with no licensing needed | Early pilots | Less useful product, and you still need disclaimers and safeguards |

Before you apply, use the FCA's pre-application support service (PASS) and its innovation services. The FCA's AI Lab offers help to develop and test agentic products, and the FCA is inviting expressions of interest for a dedicated Agentic Policy Sprint.

## Which partner model fits?

For most early-stage agent companies, partnering is faster than a license. Three patterns:

1. **License-holder as principal.** A regulated firm takes you on as an AR for credit broking or intermediation. You get to market in weeks to months; the principal gets a distribution channel and takes on oversight duties.
2. **Payment institution partnership.** You're registered as its agent, or you build on its regulated payment initiation rails so your agent instructs payments through its permissions.
3. **Sell to the regulated firm.** You don't serve consumers directly. The bank deploys your agent under its own permissions, and you become a third-party supplier. This is the cleanest route for perimeter risk, but it puts you in procurement, where the FCA's point about senior manager responsibility shows up in every question.

**lowob** would pick model 3 for enterprise vendors and model 1 or 2 for consumer-facing agents. For a wider view of how trust drives distribution in fintech, see the [fintech go-to-market guide](https://lowob.com/research/fintech-gtm-trust-distribution/).

## What objections will UK buyers raise?

Because the FCA says responsibility stays with the firm and its senior managers, the buyer's risk team will try to understand your system as well as their own. Expect these:

| Objection | What's behind it | What to bring |
|---|---|---|
| "Who's accountable when the agent gets it wrong?" | Senior managers own AI in their area, in-house or bought | A responsibility matrix, incident process and named contacts |
| "How autonomous is it?" | The FCA expects firms to understand autonomy and risk | A list of every action, its limits and its approval step |
| "How do we know it's the customer, not an agent?" | Firms should establish when they're dealing with an agent and what consents exist | Consent records, permission scopes, agent identification |
| "Will it cause foreseeable harm?" | Consumer Duty | Outcome testing, vulnerable customer handling, complaint routes |
| "What happens under stress?" | Controls must work in real time and under stress; operational resilience of partners | Load tests, failure modes, kill switch, uptime history |
| "Are you regulated?" | Perimeter risk passes to them if you're not | Your activity map and legal opinion |
| "What do your disclaimers say?" | FCA expects clear, proportionate, consistent disclaimers | The exact wording and where it appears |

The DRCF statement adds a useful checklist for consumer agents: transparency about when an agent acts, how authority is granted, how data is used, any commercial influence on recommendations, who's accountable, and how users get redress. The case for why regulators focus on the full chain of responsibility is in [Regulators Want the Chain of Decisions](https://lowob.com/research/regulators-want-the-chain-not-the-model/).

## Worked example: a bill-paying agent

This example is illustrative. A startup's consumer agent reads a user's bank accounts, spots a bill and pays it, and suggests a cheaper energy tariff.

- Reading several accounts: account information service.
- Paying the bill from the user's bank: payment initiation service.
- Suggesting the tariff: not a financial product, so probably not a financial promotion, but if it later suggests a credit card, that's a promotion and possibly credit broking.

Fastest path: partner with an authorized payment institution for the first two, register as its agent, and keep credit products out of scope until you have an AR principal or your own permission.

## What **lowob** would do

1. Write down every action your agent can take for a UK user, as verbs, this week.
2. Mark each against the activity map above and flag anything that touches money, credit, promotions or recommendations.
3. Get a UK regulatory lawyer to confirm the flags; budget for it before you build the sales deck.
4. Pick a route per flagged action: own permission, AR, payment agent, approved promotions, or redesign.
5. Book a PASS call and register interest in the Agentic Policy Sprint.
6. Build the buyer pack: activity map, responsibility matrix, consent design, disclaimers, stress tests.

## Common questions

### What did the FCA publish on agentic AI?

A page called Our approach to Agentic AI, published November 24, 2026. It sets expectations for regulated firms, technology providers and social media platforms, adds no new rules, and says the FCA will update it regularly.

### Does an AI agent company need FCA authorization?

It depends on what the agent does. What the company calls itself doesn't change it. The FCA says describing yourself as a technology provider doesn't remove the need for authorization if you carry on regulated activities such as payment services, credit broking or advice.

### Which agent activities does the FCA flag?

Payment services, issuing financial promotions, providing an authorized information service, credit broking or intermediation, and facilitating or offering financial advice.

### Can a bank blame the AI vendor if an agent goes wrong?

No. The FCA says responsibility for compliance stays with the regulated firm and its senior managers, whether the AI is built in-house or bought from a third party. Expect buyers to push that risk back into your contract.

### How long does FCA authorization take?

The FCA's indicative timescales are 6 months for a FSMA firm and 3 months for a payments or e-money firm, from a complete application, and up to 12 months if the application is incomplete.

### Can I launch through a regulated partner instead?

Often, yes. Routes include becoming an appointed representative of an authorized principal, registering as an agent of a payment institution, or having an authorized approver sign off your financial promotions. Each puts limits on what you can do.

### What is the FCA Agentic Policy Sprint?

A planned FCA session to bring together firms, policymakers and technology providers on agentic AI. The FCA is inviting expressions of interest but hadn't published dates as of November 28, 2026.

### Does a payment-initiating AI agent count as a technical service provider?

No. The technical services exclusion in the Payment Services Regulations doesn't cover payment initiation or account information services, so an agent that instructs payments or reads bank accounts can't rely on it. You need a license, a registration or a regulated partner.

On the calendar · **groundcontrol**

- Nov 30, 2026 [AWS re:Invent](https://lowob.com/research/ground-control/events/#aws-re-invent) Event
- Dec 1, 2026 [INSEAD AI Founder Sprint 2027 applications close](https://lowob.com/research/ground-control/deadlines/#2026-12-01-insead-ai-founder-sprint-2027-applications-close) Deadline
- Dec 2, 2026 [EU AI Act: new prohibitions and synthetic-content marking apply](https://lowob.com/research/ground-control/regulation/#2-december-2026-under-regulation-eu-2026-1744-article) Rule

[See every date →](https://lowob.com/research/ground-control/)

## Next move

Write your agent's activity map this week and take it to a UK regulatory lawyer. Read [the FCA's agentic AI approach](https://lowob.com/news/fca-agentic-ai-approach/) for the background and [Regulators Want the Chain of Decisions](https://lowob.com/research/regulators-want-the-chain-not-the-model/) for how to present accountability to buyers.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)

[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [FCA: Our approach to Agentic AI, Nov 24, 2026](https://www.fca.org.uk/firms/innovation/ai-approach/agentic-ai)
- [DRCF: Protecting people and businesses in an agentic economy, Oct 30, 2026](https://www.drcf.org.uk/siteassets/drcf/pdf-files/drcf-joint-statement-protecting-people-and-businesses-in-and-agentic-economy2.pdf)
- [FCA: AI in financial services, good practice and areas for improvement, Oct 19, 2026](https://www.fca.org.uk/publications/good-poor-practice/ai-financial-services)
- [FCA: appointed representatives and principals](https://www.fca.org.uk/firms/appointed-representatives-principals)
- [FCA: the authorisation process (indicative timescales)](https://www.fca.org.uk/firms/authorisation/process)
- [FCA: applying to approve financial promotions for unauthorised persons](https://www.fca.org.uk/firms/financial-promotions-adverts/applying-approve-unauthorised-persons)
- [FCA: pre-application support service (PASS)](https://www.fca.org.uk/firms/authorisation/pre-application-support-service)
- [FCA: AI Lab](https://www.fca.org.uk/firms/innovation/ai-lab)
- [legislation.gov.uk: Payment Services Regulations 2017, regulation 34 (use of agents)](https://legislation.gov.uk/uksi/2017/752/regulation/34/data.html)
- [Bratby Law: when does an AI agent business need FCA authorisation?](https://bratby.law/ai-agent-fca-authorisation/) (secondary legal analysis)
- [Freshfields: Agentic AI, the UK FCA sets out expectations for firms and providers](https://www.freshfields.com/en/our-thinking/blogs/risk-and-compliance/agentic-ai-the-uk-fca-sets-out-expectations-for-firms-and-providers-102ob2g) (secondary)

*Last checked November 28, 2026. Written by Chris Wells, **lowob**.*

## Changelog

- Nov 29, 2026: First published.
