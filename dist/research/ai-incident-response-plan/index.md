# AI Incident Response Plan: Hallucination, Misfire, Drift and Manipulation, From First Alert to Customer Remediation

Source: https://lowob.com/research/ai-incident-response-plan/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-09
Updated: 2026-12-23

> Summary: How to write an AI incident response plan from the OCC's 2026 framework: incident terms, who to tell and how fast, containment and customer remediation.

An AI incident response plan names four kinds of failure (hallucination, misfire, drift and manipulation), sets who must be told and how fast, and runs three tracks: contain, continue, recover. The OCC sets **no notification deadline** for AI incidents and leaves that to the bank. The legal clocks sit elsewhere: 36 hours to tell a US bank regulator about a qualifying cyber incident, and 15 days to report a serious incident with a high-risk system under the EU AI Act, once those duties start on December 2, 2027.

**IN SHORT:** The OCC's point is that an agent can stay available while doing the wrong thing, so resilience covers incorrect operation as well as outages. When an error reaches customers, the framework suggests a separate remediation workstream, with independent verification that every affected customer was found and fixed. The framework is a resource for examiners, and the [OCC says](https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-54.html) it sets no supervisory expectations for banks.

**What this means for 2027:** Banks are likely to start writing AI incident terms into vendor contracts, and vendors that publish their own incident definitions and clocks give the bank something to sign.

This page is research, not legal advice. Check the source text and your counsel before you rely on it.

## Key facts

| Item | Detail | Source and date |
| --- | --- | --- |
| Incident vocabulary | Hallucination, misfire, drift, manipulation | OCC framework, November 4, 2026 |
| AI incident notification deadline | None set by the OCC; a bank may define timelines with its providers | OCC framework |
| Bank cyber incident notice | 36 hours to the primary federal regulator | Interagency rule, November 18, 2021; compliance from May 1, 2022 |
| EU high-risk serious incidents | 15 days; 2 days for widespread cases; 10 days for a death. Duties start December 2, 2027 for Annex III uses | EU AI Act Art. 73 |
| Customer remediation | May run as a separate workstream with independent verification | OCC framework |
| Checked | December 9, 2026 |  |

## What counts as an AI incident?

The OCC framework says a bank may choose to agree a vocabulary with its providers covering hallucination, misfire, drift and manipulation. The OCC's Lexicon only defines two of the four directly, so write your own working definitions and put them in the contract.

| Term | OCC Lexicon | Working definition for your plan |
| --- | --- | --- |
| Hallucination | Output that is erroneous or flawed yet presented as a convincing narrative; can happen even when the underlying data is sound | A stated fact, figure or source that is wrong or does not exist |
| Drift | Defined as SI drift or decay: performance degrades when real-world conditions differ from training and testing | A measured fall in a monitored metric past its threshold |
| Misfire | Used in the framework; not defined in the Lexicon | The system takes or proposes an action outside its permitted use, or the wrong action |
| Manipulation | Not defined as such; related entries cover adversarial SI and system exploitation | Someone steers the system, for example through prompt injection or poisoned data |

The Compliance component also gives a concrete case worth planning for, which is hallucinations about fees, rates, account status or policies.

## Who must be told, and how fast?

Under the OCC framework, escalation and notification thresholds may rest on severity, duration, customer impact, financial exposure, legal requirements and potential systemic effects. Existing clocks set the outer limits. The EU rows apply once the high-risk duties start, which is December 2, 2027 for Annex III uses and August 2, 2028 for Annex I.

| Clock | Who | Deadline | Applies when |
| --- | --- | --- | --- |
| OCC SI framework | Bank and its AI providers | None set: the bank may define timelines with each provider | Any SI incident the bank has defined |
| Interagency computer-security incident rule (2021) | Bank to its primary federal regulator | No later than 36 hours after determining a notification incident occurred | A cyber incident that materially affects, or is reasonably likely to affect, operations |
| Same rule | Bank service provider to affected bank customers | "As soon as possible" | An incident that has materially affected those customers, or is likely to, for four or more hours |
| EU AI Act Art. 73(2) | Provider of a high-risk system to the market surveillance authority | Not later than 15 days after becoming aware | A serious incident |
| EU AI Act Art. 73(3) | Same | Not later than 2 days | Widespread infringement or the incidents in Art. 3(49)(b) |
| EU AI Act Art. 73(4) | Same | Not later than 10 days | Death of a person |
| EU AI Act Art. 26(5) | Deployer | Inform the provider first, then importer or distributor and authorities | A serious incident identified by the deployer |

## How do you contain and recover?

![Three tracks of AI incident response from the OCC framework: contain (circuit breakers, rate limits, least privilege, kill switch), continue (trained staff or a narrower fallback), recover (rollback, data correction, root cause, controlled return). Customer remediation runs alongside.](https://lowob.com/research/ai-incident-response-plan/chart-incident-tracks.svg)

**Contain.** The framework lists monitoring, observability, control agents, deterministic rules, circuit breakers, rate limits, least-privilege permissions and kill switches. A misfire, hallucination or control breach may also justify temporarily putting more people in the loop. The [kill switch explainer](https://lowob.com/research/what-is-an-ai-kill-switch/) covers the layers.

**Continue.** Test whether the process can carry on through trained staff, a narrower fallback agent or another approved process. If it turns out nobody remembers how to do the work by hand, that's your finding.

**Recover.** This covers rollback, data correction, restoring decision support, root-cause analysis, a model-risk review and a controlled return to service. The framework says monitoring thresholds may trigger a review, re-validation, reduced autonomy or suspension, and it leaves the thresholds to the bank. **lowob** would tie reduced autonomy or suspension to the threshold itself on anything that acts on a customer's account, so it doesn't wait for someone to notice an alert.

## What does customer remediation involve?

The OCC framework describes a separate workstream that a bank may set up when a misfire affects customers. It has four steps, which are to identify the full affected population, assess harm to each customer, give notice or a correction and verify completion independently. Finding the full population is the hard part. Without decision records you can only find the customers who complained.

## Worked example

This example is illustrative. Say a service agent quotes an outdated overdraft fee to customers for three days before a complaint reaches a supervisor. To contain it, you switch the fee topic to a fixed, approved answer and rate-limit the agent, and to keep service going you route fee questions to staff. Recovery means correcting the retrieval source, rerunning tests and returning with sampling raised. For remediation, pull every conversation that mentioned the fee from the logs, send corrections, refund where a customer acted on it and have someone outside the team check the list. Then the incident goes in the [incident log](https://lowob.com/research/the-automation-incident-log-nobody-wants-until-something-breaks/).

Now check that example against the clocks above. A wrong fee quote isn't a cyber incident that threatens the bank's operations, so the 36-hour rule probably never starts, and answering fee questions isn't a use you'd expect to find on the EU's high-risk list. That leaves the clock you wrote yourself. If you didn't write one, nothing says when compliance, the vendor or the customers have to hear about it. It also took three days and a complaint to surface, so set a time for the first internal alert as well as for the notices that go outside.

## What lowob would do

Write the four definitions, a severity scale and a clock for each level, and agree them with every AI provider. Then run one tabletop exercise per quarter on a Tier 1 or Tier 2 use, and map the plan to the [AI model risk crosswalk](https://lowob.com/research/ai-model-risk-crosswalk/) row on kill switches and incident response.

Want this worked for your own numbers? [Book **lowob** READ →](https://lowob.com/contact/?offer=read&topic=model-risk-readiness&source=ai-incident-response-plan)

## Common questions

### What is an AI misfire?

It's the framework's term for incorrect operation, such as an agent taking a wrong action, but its Lexicon doesn't define it. The framework says a bank may agree a definition with its providers as part of an incident vocabulary.

### How quickly must a bank report an AI incident?

There is no OCC deadline for AI incidents. If an incident is also a qualifying computer-security incident, the 2021 interagency rule requires notice to the primary federal regulator within 36 hours.

### What is customer remediation after an AI error?

Customer remediation is the work of finding everyone affected, assessing individual harm, giving notice or a correction and independently verifying that it's complete. The OCC framework says a bank may set up a separate workstream for it.

### Does the EU AI Act require AI incident reporting?

For high-risk systems, yes, once high-risk duties apply (December 2, 2027 for Annex III uses, August 2, 2028 for Annex I). Article 73 requires providers to report serious incidents to the market surveillance authority within 15 days, or 2 days or 10 days in specific cases. Deployers inform the provider first under Article 26(5).

## Sources

- [OCC: Bulletin 2026-54, Super Intelligence: Supervisory Framework](https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-54.html)
- [OCC: Super Intelligence Supervisory Framework (document)](https://www.occ.gov/news-issuances/news-releases/2026/nr-occ-2026-97a.pdf)
- [Federal Reserve: computer-security incident notification rule, November 18, 2021](https://www.federalreserve.gov/newsevents/pressreleases/bcreg20211118a.htm)
- [EU AI Act, Article 73: Reporting of serious incidents](https://artificialintelligenceact.eu/article/73/)
- [EU AI Act, Article 26: Obligations of deployers of high-risk AI systems](https://artificialintelligenceact.eu/article/26/)
- [**lowob** RESEARCH: What is an AI kill switch?](https://lowob.com/research/what-is-an-ai-kill-switch/)
- [**lowob** RESEARCH: The automation incident log](https://lowob.com/research/the-automation-incident-log-nobody-wants-until-something-breaks/)
- [**lowob** RESEARCH: AI model risk crosswalk](https://lowob.com/research/ai-model-risk-crosswalk/)

Using a chart or the data? Credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added when the EU incident reporting duties start, what triggers a service provider's notice under the US rule, and how the worked example measures up against each deadline.
- December 23, 2026: Corrected how the OCC framework is described: an incident vocabulary, a separate remediation workstream and threshold triggers are things a bank may do, not things it has to do.
- Dec 9, 2026: Published.
