# How Many AI Agents Can One Reviewer Supervise? What the OCC Asks, What Research Shows, and the Factors That Decide It

Source: https://lowob.com/research/how-many-agents-can-one-reviewer-supervise/
Publisher: lowob (https://lowob.com)
Published: 2026-12-09 · Updated: 2026-12-09

> Summary: No regulator sets a reviewer-to-agent ratio. What the OCC asks about reviewer workload and alert fatigue, what supervision research shows, and what sets it.

No regulator or standard we could find publishes a number. The OCC asks banks to assess **how many agents, accounts, processes, alerts or actions one person can credibly monitor**, and how much time they have to intervene. Research on supervising robots gives a method rather than a ratio, and the answer depends on how long each agent can safely run unwatched.

**IN SHORT:** Work it out per use case. The span depends on neglect time (how long an agent can run before it needs a person), interaction time (how long each check takes), alert volume and its signal-to-noise ratio, and the tier. Measure it, write it down, and lower it after any misfire.

**What this means for 2027:** Examiners may ask for span of control by use case. A bank that can show its measured numbers, and when it lowered them, will have a better conversation than one that quotes a headcount.

This page is research, not legal advice. Check the source text and your counsel before you rely on it.

## Key facts

| Finding | Source and date |
| --- | --- |
| The OCC asks how many agents, accounts, processes, alerts or actions one person can credibly monitor, and the time available to intervene; it sets no number | OCC framework, November 4, 2026 |
| High volumes or bulk approvals may reduce review quality and contribute to alert fatigue | OCC framework |
| Fan-out (robots one operator can control) estimated as neglect time ÷ interaction time + 1 | Crandall and Cummings, IEEE Transactions on Robotics, October 2007, citing Olsen and Goodrich |
| Team performance peaked at 4 to 6 simulated robots per operator in their study | Same |
| Clinicians overrode drug safety alerts in 49% to 96% of cases; alert fatigue was the leading reason | van der Sijs et al., JAMIA, 2006 |
| Clinicians accepted 9.2% of drug interaction alerts across 233,537 alerts | Archives of Internal Medicine, 2009 |
| Checked | December 9, 2026 |

## What does the OCC say?

It names the question and leaves the answer to the bank. Under its human oversight component, banks may assess "how many agents, accounts, processes, alerts, or actions" one person can credibly monitor, and how much time is available to intervene. It warns that high volumes or bulk approvals may reduce review quality and contribute to alert fatigue, and that a misfire, hallucination or control breach may justify temporarily increasing human involvement. Our [OCC human oversight explainer](https://lowob.com/research/occ-human-in-the-loop-human-on-the-loop/) covers the rest of that component.

## What does published research show?

**Supervisory control.** Crandall and Cummings tested ways to predict "fan-out," the number of robots one operator can effectively control. The simplest estimate divides neglect time (how long a robot can be ignored before performance falls below a threshold) by interaction time (how long the operator spends on it) and adds one. In their simulation, team results rose up to six robots and then flattened, with the best teams at four to six. None of the four prediction methods they tested got it right consistently, the robots were simulated, and the task was a maze. The number doesn't transfer to AI agents. The method does.

**Alert fatigue.** The closest real-world evidence comes from medicine. A 2006 review in JAMIA found clinicians overrode drug safety alerts in 49% to 96% of cases, with alert fatigue from a poor signal-to-noise ratio as the leading reason. A 2009 study of 233,537 alerts found clinicians accepted 9.2% of drug interaction alerts. The authors of the 2006 review note that many overrides were justified, and they recommend cutting false positives first and recording override reasons.

## What decides the number for an AI agent?

| Factor | Raises the span | Lowers the span |
| --- | --- | --- |
| Neglect time | Reversible actions, rate limits, hard caps | Irreversible actions; customer-facing output |
| Interaction time | Sources shown next to the output; small, well-scoped tasks | Long outputs to verify; context the reviewer has to look up |
| Alert volume and precision | Few alerts, most of them real | Many alerts, mostly noise |
| Tier | Tier 3 or 4 | Tier 1 or 2 |
| Reviewer | Expertise, information and authority to act | Reviewer can only escalate; review is one task among many |
| Recent incidents | A clean record over weeks | A recent misfire or hallucination |

## Worked example

Illustrative arithmetic, with assumed inputs. Suppose an agent that updates internal records can run 20 minutes before an unnoticed error starts to matter, and checking its recent work takes a reviewer 4 minutes. The fan-out estimate is 20 ÷ 4 + 1 = 6. Cut the neglect time to 8 minutes, because the agent now sends customer emails, and the estimate falls to 3. Add alert noise that doubles interaction time and it falls again. Treat the result as a starting point to test, then compare it with what reviewers actually catch in seeded-error drills.

## What we'd do

For each on-the-loop use, measure the two times, set a span below the estimate, and record it in the inventory. Track alert precision and cut noisy alerts before adding reviewers. Lower the span after any incident and record when it goes back up. For the cost side of review, see [reviewer minutes per useful decision](https://lowob.com/research/reviewer-minutes-per-useful-decision/); for the evidence that a review happened, see [An Approval Without Checking Is Only a Signature](https://lowob.com/research/a-reviewer-who-does-not-verify-is-not-a-control/). The [AI model risk crosswalk](https://lowob.com/research/ai-model-risk-crosswalk/) maps human oversight across four frameworks.

Want this worked for your own numbers? [Book **lowob** READ →](https://lowob.com/contact/?offer=read&topic=model-risk-readiness&source=how-many-agents-can-one-reviewer-supervise)

## Common questions

### Is there a standard ratio of AI agents per human reviewer?

Not that we could find. The OCC asks banks to assess how many agents, accounts, processes, alerts or actions one person can credibly monitor, without setting a number. We found no ratio in the NIST AI RMF Core or the EU AI Act articles we checked.

### What is fan-out in human supervision research?

The number of robots or agents one operator can effectively control. A common estimate is neglect time divided by interaction time, plus one.

### What is alert fatigue?

The state that results from too many alerts consuming time and mental energy, so that important alerts are ignored along with unimportant ones. A 2006 JAMIA review found drug safety alerts overridden in 49% to 96% of cases.

### How do you know if a reviewer has too many agents to supervise?

Watch for falling time per item, rising bulk approvals, missed seeded errors, and incidents noticed by customers before reviewers. The OCC also allows temporarily increasing human involvement after a misfire.

## Sources

* [OCC: Super Intelligence Supervisory Framework (document)](https://www.occ.gov/news-issuances/news-releases/2026/nr-occ-2026-97a.pdf)
* [OCC: Bulletin 2026-54, Super Intelligence: Supervisory Framework](https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-54.html)
* [Crandall and Cummings: Identifying Predictive Metrics for Supervisory Control of Multiple Robots, IEEE Transactions on Robotics, 2007](https://faculty.cs.byu.edu/~crandall/papers/CrandallCummingsTRO2007_Final.pdf)
* [van der Sijs et al.: Overriding of Drug Safety Alerts in Computerized Physician Order Entry, JAMIA, 2006](https://pmc.ncbi.nlm.nih.gov/articles/PMC1447540)
* [Overrides of medication alerts in ambulatory care, Archives of Internal Medicine, 2009](https://pubmed.ncbi.nlm.nih.gov/19204222/)
* [lowob RESEARCH: Reviewer minutes per useful decision](https://lowob.com/research/reviewer-minutes-per-useful-decision/)
* [lowob RESEARCH: AI model risk crosswalk](https://lowob.com/research/ai-model-risk-crosswalk/)

Using a chart or the data? Credit "Source: **lowob** RESEARCH" and link to this page.

Changelog

* 9 Dec 2026: Published.
