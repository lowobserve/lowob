# AI Incident Response Plan: Hallucination, Misfire, Drift and Manipulation, From First Alert to Customer Remediation

Source: https://lowob.com/research/ai-incident-response-plan/
Publisher: lowob (https://lowob.com)
Published: 2026-12-09 · Updated: 2026-12-09

> Summary: How to write an AI incident response plan to the OCC's 2026 framework: incident vocabulary, notification clocks, containment, recovery and customer remediation.

An AI incident response plan names four kinds of failure (hallucination, misfire, drift and manipulation), sets who must be told and how fast, and runs three tracks: contain, continue, recover. The OCC sets **no notification deadline** for AI incidents; the bank defines them, inside clocks that already exist for cyber events and EU high-risk systems.

**IN SHORT:** The OCC's point is that an agent can stay available while doing the wrong thing, so resilience covers incorrect operation as well as outages. Customer remediation runs as its own workstream, with independent verification that every affected customer was found and fixed.

**What this means for 2027:** Banks will start writing AI incident terms into vendor contracts. Vendors that publish their own incident definitions and clocks give the bank something to sign.

This page is research, not legal advice. Check the source text and your counsel before you rely on it.

## Key facts

| Item | Detail | Source and date |
| --- | --- | --- |
| Incident vocabulary | Hallucination, misfire, drift, manipulation | OCC framework, November 4, 2026 |
| AI incident notification deadline | None set by the OCC; banks define timelines with providers | OCC framework |
| Bank cyber incident notice | 36 hours to the primary federal regulator | Interagency rule, November 18, 2021; compliance from May 1, 2022 |
| EU high-risk serious incidents | 15 days; 2 days for widespread cases; 10 days for a death | EU AI Act Art. 73 |
| Customer remediation | Separate workstream with independent verification | OCC framework |
| Checked | December 9, 2026 |  |

## What counts as an AI incident?

Banks and providers are asked to agree a vocabulary covering hallucination, misfire, drift and manipulation. Its Lexicon defines only two of the four directly, so write your own working definitions and put them in the contract.

| Term | OCC Lexicon | Working definition for your plan |
| --- | --- | --- |
| Hallucination | Output that is erroneous or flawed yet presented as a convincing narrative; can happen even when the underlying data is sound | A stated fact, figure or source that is wrong or does not exist |
| Drift | Defined as SI drift or decay: performance degrades when real-world conditions differ from training and testing | A measured fall in a monitored metric past its threshold |
| Misfire | Used in the framework; not defined in the Lexicon | The system takes or proposes an action outside its permitted use, or the wrong action |
| Manipulation | Not defined as such; related entries cover adversarial SI and system exploitation | Someone steers the system, for example through prompt injection or poisoned data |

The Compliance component gives a concrete case worth planning for: hallucinations about fees, rates, account status or policies.

## Who must be told, and how fast?

Under the OCC framework, escalation and notification thresholds may rest on severity, duration, customer impact, financial exposure, legal requirements and potential systemic effects. Existing clocks set the outer limits.

| Clock | Who | Deadline | Applies when |
| --- | --- | --- | --- |
| OCC SI framework | Bank and its AI providers | None set: the bank defines timelines with each provider | Any SI incident the bank has defined |
| Interagency computer-security incident rule (2021) | Bank to its primary federal regulator | No later than 36 hours after determining a notification incident occurred | A cyber incident that materially affects, or is reasonably likely to affect, operations |
| Same rule | Bank service provider to affected bank customers | "As soon as possible" | Qualifying incidents at the provider |
| EU AI Act Art. 73(2) | Provider of a high-risk system to the market surveillance authority | Not later than 15 days after becoming aware | A serious incident |
| EU AI Act Art. 73(3) | Same | Not later than 2 days | Widespread infringement or the incidents in Art. 3(49)(b) |
| EU AI Act Art. 73(4) | Same | Not later than 10 days | Death of a person |
| EU AI Act Art. 26(5) | Deployer | Inform the provider first, then importer or distributor and authorities | A serious incident identified by the deployer |

## How do you contain and recover?

**Contain.** The framework lists monitoring, observability, control agents, deterministic rules, circuit breakers, rate limits, least-privilege permissions and kill switches. A misfire, hallucination or control breach may also justify temporarily putting more people in the loop. Our [kill switch explainer](https://lowob.com/research/what-is-an-ai-kill-switch/) covers the layers.

**Continue.** Test whether the process can carry on through trained staff, a narrower fallback agent or another approved process. If nobody remembers how to do the work by hand, that is the finding.

**Recover.** Rollback, data correction, restoring decision support, root-cause analysis, a model-risk review and a controlled return to service. Monitoring thresholds should trigger re-validation, reduced autonomy or suspension, without waiting for a person to decide.

## What does customer remediation involve?

Four steps, run by a separate workstream: identify the full affected population, assess harm to each customer, give notice or a correction, and verify completion independently. The full population is the hard part. Without decision records you can only find the customers who complained.

## Worked example

Illustrative. A service agent quotes an outdated overdraft fee to customers for three days before a complaint reaches a supervisor. Containment: switch the fee topic to a fixed, approved answer and rate-limit the agent. Continuity: route fee questions to staff. Recovery: correct the retrieval source, rerun tests, return with sampling raised. Remediation: pull every conversation that mentioned the fee from the logs, send corrections, refund where a customer acted on it, and have someone outside the team check the list. Then the incident goes in the [incident log](https://lowob.com/research/the-automation-incident-log-nobody-wants-until-something-breaks/).

## What we'd do

Write the four definitions, a severity scale and a clock for each level, and agree them with every AI provider. Run one tabletop exercise per quarter on a Tier 1 or Tier 2 use. Map the plan to the [AI model risk crosswalk](https://lowob.com/research/ai-model-risk-crosswalk/) row on kill switches and incident response.

Want this worked for your own numbers? [Book **lowob** READ →](https://lowob.com/contact/?offer=read&topic=model-risk-readiness&source=ai-incident-response-plan)

## Common questions

### What is an AI misfire?

It is the framework's term for incorrect operation, such as an agent taking a wrong action, but its Lexicon does not define it. Banks are asked to agree a definition with providers as part of an incident vocabulary.

### How quickly must a bank report an AI incident?

There is no OCC deadline for AI incidents. If an incident is also a qualifying computer-security incident, the 2021 interagency rule requires notice to the primary federal regulator within 36 hours.

### What is customer remediation after an AI error?

A separate workstream that identifies everyone affected, assesses individual harm, gives notice or correction, and independently verifies that the work is complete.

### Does the EU AI Act require AI incident reporting?

For high-risk systems, yes. Article 73 requires providers to report serious incidents to the market surveillance authority within 15 days, or 2 days or 10 days in specific cases. Deployers inform the provider first under Article 26(5).

## Sources

* [OCC: Bulletin 2026-54, Super Intelligence: Supervisory Framework](https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-54.html)
* [OCC: Super Intelligence Supervisory Framework (document)](https://www.occ.gov/news-issuances/news-releases/2026/nr-occ-2026-97a.pdf)
* [Federal Reserve: computer-security incident notification rule, November 18, 2021](https://www.federalreserve.gov/newsevents/pressreleases/bcreg20211118a.htm)
* [EU AI Act, Article 73: Reporting of serious incidents](https://artificialintelligenceact.eu/article/73/)
* [EU AI Act, Article 26: Obligations of deployers of high-risk AI systems](https://artificialintelligenceact.eu/article/26/)
* [lowob RESEARCH: What is an AI kill switch?](https://lowob.com/research/what-is-an-ai-kill-switch/)
* [lowob RESEARCH: The automation incident log](https://lowob.com/research/the-automation-incident-log-nobody-wants-until-something-breaks/)
* [lowob RESEARCH: AI model risk crosswalk](https://lowob.com/research/ai-model-risk-crosswalk/)

Using a chart or the data? Credit "Source: **lowob** RESEARCH" and link to this page.

Changelog

* 9 Dec 2026: Published.
