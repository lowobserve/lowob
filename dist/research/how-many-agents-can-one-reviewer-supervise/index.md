# How Many AI Agents Can One Reviewer Supervise? What the OCC Asks, What Research Shows, and the Factors That Decide It

Source: https://lowob.com/research/how-many-agents-can-one-reviewer-supervise/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-09
Updated: 2026-12-23

> Summary: No regulator sets a reviewer-to-agent ratio. What the OCC asks about reviewer workload and alert fatigue, what supervision research shows, and what sets it.

No regulator or standard found in this research publishes a number, but there's a way to estimate one. Research on supervising robots divides how long an agent can safely run unwatched by how long each check takes, then adds one, so an agent that can run for 20 minutes and takes 4 to check comes out at about six per reviewer, and you'd set your own number below that. In the US, the Office of the Comptroller of the Currency (OCC) asks banks to assess **how many agents, accounts, processes, alerts or actions one person can credibly monitor**, and how much time they have to intervene.

**IN SHORT:** Work it out for each use case. The span depends on neglect time (how long an agent can run before it needs a person), interaction time (how long each check takes), alert volume and its signal-to-noise ratio, and the use's risk tier, where Tier 1 is the most critical and Tier 4 the least. So measure it, write it down, and lower it after any misfire.

**What this means for 2027:** Examiners may ask for span of control by use case. If your bank can show its measured numbers, and when it lowered them, you'll have a better conversation than a bank that quotes a headcount.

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

It names the question and leaves the answer to the bank. Under its human oversight component, banks may assess "how many agents, accounts, processes, alerts, or actions" one person can credibly monitor, and how much time is available to intervene. It also warns that high volumes or bulk approvals may reduce review quality and contribute to alert fatigue, and says a misfire, hallucination or control breach may justify temporarily increasing human involvement. The [OCC human oversight explainer](https://lowob.com/research/occ-human-in-the-loop-human-on-the-loop/) covers the rest of that component.

## What does published research show?

**Supervisory control.** Crandall and Cummings tested ways to predict "fan-out," the number of robots one operator can effectively control. The simplest estimate takes neglect time (how long a robot can be ignored before performance falls below a threshold), divides it by interaction time (how long the operator spends on it) and adds one. In their simulation, team results rose up to six robots and then flattened, with the best teams at four to six. None of the four prediction methods they tested got it right consistently, and this was a maze task with simulated robots. So the method carries over to AI agents, but the number doesn't.

![Statistic chart: team results rose up to 6 simulated robots per operator and then flattened, with the best teams at 4 to 6 (Crandall and Cummings, 2007); clinicians overrode 49% to 96% of drug safety alerts (2006) and accepted 9.2% of drug interaction alerts (2009); fan-out is estimated as neglect time divided by interaction time plus one; the OCC sets no ratio.](https://lowob.com/research/how-many-agents-can-one-reviewer-supervise/chart-reviewer-span.svg)

**Alert fatigue.** The closest real-world evidence comes from medicine. A 2006 review in JAMIA found clinicians overrode drug safety alerts in 49% to 96% of cases, and the leading reason was alert fatigue from a poor signal-to-noise ratio. A 2009 study of 233,537 alerts found clinicians accepted 9.2% of drug interaction alerts. The authors of the 2006 review note that many overrides were justified, and they recommend cutting false positives first and recording override reasons.

## What decides the number for an AI agent?

| Factor | Raises the span | Lowers the span |
| --- | --- | --- |
| Neglect time | Reversible actions, rate limits, hard caps | Irreversible actions; customer-facing output |
| Interaction time | Sources shown next to the output; small, well-scoped tasks | Long outputs to verify; context the reviewer has to look up |
| Alert volume and precision | Few alerts, most of them real | Many alerts, mostly noise |
| Tier, using the [OCC's four example tiers](https://lowob.com/research/occ-ai-risk-tiers/) | Tier 3 (moderate) or 4 (low) | Tier 1 (critical) or 2 (high) |
| Reviewer | Expertise, information and authority to act | Reviewer can only escalate; review is one task among many |
| Recent incidents | A clean record over weeks | A recent misfire or hallucination |

## Worked example

This is illustrative arithmetic with assumed inputs. Suppose an agent that updates internal records can run 20 minutes before an unnoticed error starts to matter, and checking its recent work takes a reviewer 4 minutes. The fan-out estimate is 20 ÷ 4 + 1 = 6. Now say the records it updates feed customer quotes, so you cut the neglect time to 8 minutes, and the estimate falls to 3. If alert noise then doubles the interaction time to 8 minutes, it falls to 2. Treat the result as a starting point to test, and compare it with what reviewers actually catch in seeded-error drills.

The formula also assumes the reviewer does nothing else. Six agents at 4 minutes a check is 24 minutes of checking, and the whole cycle is only 24 minutes long (20 minutes running plus 4 being checked), so there's no room for a hard case, a break or any other work. That's the main reason to set the span below the estimate. If reviewing is half of someone's job, start from three agents and not six, and if one check in the cycle regularly runs long, take another one off.

## What lowob would do

For each on-the-loop use, measure the two times, set a span below the estimate, and record it in the inventory. Keep an eye on alert precision, and cut noisy alerts before you add reviewers. Lower the span after any incident and record when it goes back up. [Reviewer minutes per useful decision](https://lowob.com/research/reviewer-minutes-per-useful-decision/) covers the cost side of review, and [An Approval Without Checking Is Only a Signature](https://lowob.com/research/a-reviewer-who-does-not-verify-is-not-a-control/) covers the evidence that a review happened. The [AI model risk crosswalk](https://lowob.com/research/ai-model-risk-crosswalk/) compares human oversight in the OCC framework, the NIST AI RMF and the EU AI Act, and notes that SR 26-2 doesn't address it.

Want this worked for your own numbers? [Book **lowob** READ →](https://lowob.com/contact/?offer=read&topic=model-risk-readiness&source=how-many-agents-can-one-reviewer-supervise)

## Common questions

### Is there a standard ratio of AI agents per human reviewer?

No, this research didn't find one. The OCC asks banks to assess how many agents, accounts, processes, alerts or actions one person can credibly monitor, but it doesn't set a number, and the NIST AI RMF Core and the EU AI Act articles checked don't give a ratio either.

### What is fan-out in human supervision research?

The number of robots or agents one operator can effectively control. A common estimate is neglect time divided by interaction time, plus one.

### What is alert fatigue?

It's what happens when too many alerts eat up time and mental energy, so that important alerts are ignored along with unimportant ones. A 2006 JAMIA review found drug safety alerts overridden in 49% to 96% of cases.

### How do you know if a reviewer has too many agents to supervise?

Watch for falling time per item, rising bulk approvals, missed seeded errors, and incidents noticed by customers before reviewers. The OCC also says a misfire may justify temporarily increasing human involvement.

## Sources

- [OCC: Super Intelligence Supervisory Framework (document)](https://www.occ.gov/news-issuances/news-releases/2026/nr-occ-2026-97a.pdf)
- [OCC: Bulletin 2026-54, Super Intelligence: Supervisory Framework](https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-54.html)
- [Crandall and Cummings: Identifying Predictive Metrics for Supervisory Control of Multiple Robots, IEEE Transactions on Robotics, 2007](https://faculty.cs.byu.edu/~crandall/papers/CrandallCummingsTRO2007_Final.pdf)
- [van der Sijs et al.: Overriding of Drug Safety Alerts in Computerized Physician Order Entry, JAMIA, 2006](https://pmc.ncbi.nlm.nih.gov/articles/PMC1447540)
- [Overrides of medication alerts in ambulatory care, Archives of Internal Medicine, 2009](https://pubmed.ncbi.nlm.nih.gov/19204222/)
- [**lowob** RESEARCH: Reviewer minutes per useful decision](https://lowob.com/research/reviewer-minutes-per-useful-decision/)
- [**lowob** RESEARCH: AI model risk crosswalk](https://lowob.com/research/ai-model-risk-crosswalk/)

Using a chart or the data? Credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added the estimate to the opening and showed why the formula leaves a reviewer no spare time.
- December 23, 2026: Explained the OCC risk tiers and corrected which frameworks in the crosswalk cover human oversight.
- Dec 9, 2026: Published.
