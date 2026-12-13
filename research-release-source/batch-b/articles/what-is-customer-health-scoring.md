---
id: "BB-R09"
title: "Customer Health Score: Formula, Weights and an Example"
slug: "what-is-customer-health-scoring"
author: "Chris Wells"
author_url: "https://lowob.com/about/#chris"
status: "ready-to-publish"
type: "rebuild"
datePublished: "2026-09-18"
dateModified: "2026-12-13"
canonical_candidate: "https://lowob.com/research/what-is-customer-health-scoring/"
primary_section: "Revenue"
search_query: "customer health score"
secondary_queries: ["customer health scoring", "customer health scorecard", "customer health score formula", "customer health score example", "customer health index", "account health scorecard"]
seo_title: "Customer Health Score: Formula, Weights and an Example"
meta_description: "A customer health score is a weighted average of 0 to 100 measures. See the formula, a real set of weights, a fully scored account and how to test your own."
aeo_question: "What is a customer health score and how do you calculate it?"
ai_summary: "A customer health score is one number or color per account, calculated as a weighted average of measures such as usage, relationship, support and payment. Gainsight documents the formula: multiply each measure's score by its weight, add up, divide by the sum of the weights. An illustrative account with group scores of 61, 75, 40 and 100 at weights of 40%, 25%, 20% and 15% scores 66.15. No public benchmark shows how accurately health scores anticipate churn, so each team has to back-test its own score against past renewals."
social_description: "The health score formula, a real published set of weights, one account scored step by step, and an illustrative back-test where the Red band caught only 11 of 33 churned accounts."
visual_alt: "Usage is the biggest gap in this account's 66.15 score. Illustrative bar chart of points earned against points available: usage 24.40 of 40, relationship 18.75 of 25, support 8 of 20, commercial 15 of 15."
robots: "index,follow"
language: "en-US"
reading_time: "14-minute read"
pillar: "Revenue"
charts: ["/assets/research/batch-b/what-is-customer-health-scoring-1.svg", "/assets/research/batch-b/what-is-customer-health-scoring-2.svg", "/assets/research/batch-b/what-is-customer-health-scoring-3.svg"]
related_services: ["lowob READ", "lowob SYNAPSE"]
cta_source: "batchb-bb-r09"
---

# Customer health score: formula, weights and an example

*By [Chris Wells](https://lowob.com/about/#chris) · Published September 18, 2026 · Updated December 13, 2026 · 14-minute read · Revenue*

<section id="answer">

**A customer health score is one number or color per account, calculated as a weighted average. Score each measure from 0 to 100, multiply it by its weight, add the results and divide by the sum of the weights. In the illustrative account on this page, group scores of 61 for usage, 75 for relationship, 40 for support and 100 for commercial, at weights of 40%, 25%, 20% and 15%, give 24.40 + 18.75 + 8.00 + 15.00 = 66.15, which is Yellow on a 50 to 74 band. No public benchmark shows how accurately a health score anticipates churn, so you have to test your own.**

</section>

**IN SHORT:** The arithmetic takes ten minutes and is documented by the vendors. The weights are a judgment call, and nobody publishes evidence that one set beats another. What earns a score any trust is a back-test: rebuild last year's scores as they stood 90 days before each renewal and count what happened in each band. In the illustrative back-test below, on 200 invented accounts, the score passes, and its Red band still catches only a third of the accounts that churned.

## Key facts

| Fact | Detail |
|---|---|
| Formula | Sum of (measure score × weight), divided by the sum of the weights ([Gainsight documentation](https://support.gainsight.com/gainsight_nxt/05Scorecards/02Admin_Guides/Calculation_of_Group_Scores_and_Overall_Scores)) |
| Gainsight's own example | Weights 20, 15, 22 and scores 47, 59, 21 give (940 + 885 + 462) / 57 = 40.12, shown as 40 |
| Two designs in vendor documentation | A weighted average of measure scores (Gainsight); points added and subtracted, with caps and decay ([HubSpot](https://knowledge.hubspot.com/help-desk/customize-a-health-score-in-the-customer-success-workspace)) |
| A real published set of weights | GitLab: Product 50%, Risk 25%, Outcomes 10%, Voice of customer 5%, Engagement 10% ([GitLab handbook](https://handbook.gitlab.com/handbook/customer-success/customer-health-scoring/), page last modified September 24, 2026) |
| GitLab's bands | Green 75 to 100, Yellow 50 to 74, Red 0 to 49 |
| GitLab's override | A Red CSM sentiment forces the overall score to Red |
| Missing data | Gainsight and GitLab both redistribute the weight of a measure that has no score |
| Worked example on this page (illustrative) | 66.15, Yellow; the same account scores 72.69 if its support data is missing |
| Accuracy benchmark | None found. No public study with a named sample shows how well health scores anticipate churn |
| Retention context | Median net revenue retention 101%, median gross revenue retention 91% ([SaaS Capital](https://www.saas-capital.com/research/saas-retention-benchmarks-for-private-b2b-companies/), 2025 survey) |
| Last checked | December 13, 2026 |

## What is a customer health score?

A customer health score is a single number, letter or color per account that summarizes how the relationship is going. It combines measures such as product usage, support history, sponsor engagement and payment record. You'll also see it called an account health score or a customer health index.

The job of the score is to tell a customer success manager (CSM), the person who looks after accounts once the sale closes, where to look first. Someone with a large book of accounts can't review each one every week. A score sorts the book.

The reason to bother is retention. SaaS Capital's 2025 survey of more than 1,000 private B2B software companies put median **net revenue retention** at 101% and median **gross revenue retention** at 91% ([SaaS Capital](https://www.saas-capital.com/research/saas-retention-benchmarks-for-private-b2b-companies/)). Net revenue retention (NRR) is this year's recurring revenue from last year's customers, divided by last year's recurring revenue from them. Gross revenue retention (GRR) is the same calculation with upsell, cross-sell and price increases taken out. In that sample the median company grew 24%, and companies with NRR of 110% or more grew faster than the median. The full definition is in [what net revenue retention is](/research/what-is-net-revenue-retention/).

Gartner made a similar point about large accounts in an [October 26, 2021 release](https://www.gartner.com/en/newsroom/press-releases/gartner-survey-shows-95--of-chief-sales-officers-expect-higher-g). In its survey, 95% of chief sales officers expected a higher growth rate from key accounts relative to other accounts, and 58% of B2B sales organizations reported missing quota for key accounts. Gartner recommended systematically monitoring key-account relationship health. Read that with its sample in mind, which was 69 sales chiefs, five years ago.

One thing a health score has not been shown to be is a forecast. This page uses "signal" for what a tested score carries and never says a score "predicts" churn, because the research for this rebuild found no published accuracy figures. More on that in the testing section.

## How do you calculate a customer health score?

Use a weighted average. Gainsight's documentation gives the formula for a group of measures on a numeric scale: multiply each measure's score by its weight, add the results, and divide by the sum of the weights ([Gainsight](https://support.gainsight.com/gainsight_nxt/05Scorecards/02Admin_Guides/Calculation_of_Group_Scores_and_Overall_Scores)).

**Group score = sum of (measure score × measure weight) ÷ sum of the measure weights**

Gainsight's own example uses three measures with weights of 20, 15 and 22 and scores of 47, 59 and 21. That is (940 + 885 + 462) / 57 = 40.12, which the product shows as 40.

The overall score repeats the step one level up. Each group, or each measure that sits outside a group, has a percentage contribution to the overall score. Multiply each score by its percentage, add up, and divide by 100.

**Overall score = sum of (group score × group percentage) ÷ 100**

Two details in the documentation are easy to get wrong. Gainsight says each set of weights can total at most 100%, so they don't have to reach it, and the group formula divides by whatever the weights sum to ([Gainsight measure weights](https://support.gainsight.com/Gainsight_NXT/05Scorecards/02Admin_Guides/Measure_Weights_in_Scorecards)). And a measure with a weight of 0%, or no weight, is left out of the overall score but keeps its own score, which is a handy way to trial a new measure without letting it move anything.

HubSpot documents a different design. Its health score is built from groups of events or properties whose criteria add or subtract points. Each group has a maximum-points cap so one category can't dominate, and score decay lowers the score as events age ([HubSpot](https://knowledge.hubspot.com/help-desk/customize-a-health-score-in-the-customer-success-workspace), page last updated June 15, 2026; checked December 13, 2026). In **lowob**'s view the weighted average is easier to explain to a sales leader in one sentence, and points with decay handle "nothing has happened lately" better, because silence lowers the score by itself. The rest of this page uses the weighted average.

## What does a scored account look like?

Here is one account scored from raw measures to a band. Everything in it is illustrative: the measures, weights and scores are invented to show the method.

The setup has four groups whose weights add to 100%, and every measure is scored 0 to 100.

| Group (weight) | Measure (weight in group) | Measure score | Group score | Points toward total |
|---|---|---|---|---|
| Usage (40%) | Weekly active users vs licensed seats (60%) | 55 | 55 × 0.6 + 70 × 0.4 = 61 | 61 × 0.40 = 24.40 |
| | Core features used (40%) | 70 | | |
| Relationship (25%) | Executive sponsor engaged (50%) | 50 | 50 × 0.5 + 100 × 0.5 = 75 | 75 × 0.25 = 18.75 |
| | Champion still in role (50%) | 100 | | |
| Support (20%) | Severity-1 tickets, last 90 days (100%) | 40 | 40 | 40 × 0.20 = 8.00 |
| Commercial (15%) | Invoices paid on time (100%) | 100 | 100 | 100 × 0.15 = 15.00 |
| **Total** | | | | **66.15** |

24.40 + 18.75 + 8.00 + 15.00 = 66.15. On the bands GitLab publishes (Green 75 to 100, Yellow 50 to 74, Red 0 to 49), that is Yellow.

![Usage is the biggest gap in this account's 66.15 score. Illustrative bars of points earned against points available per group: usage 24.40 of 40, relationship 18.75 of 25, support 8 of 20, commercial 15 of 15.](/assets/research/batch-b/what-is-customer-health-scoring-1.svg)
*Chart: **lowob** RESEARCH. Source: **lowob** worked example (illustrative); bands as published in GitLab's handbook*

The total tells you less than the breakdown does. Usage earned 24.40 of a possible 40 points, so it lost 15.6. Support earned 8 of 20 and lost 12. Relationship lost 6.25 and commercial lost nothing. A CSM reading this account should start with seat adoption, then the severity-1 tickets. A report that shows 66 and a yellow dot hides both.

### What happens when a measure has no data?

The weight of the missing measure is spread across the others. Gainsight's documentation says that when measures have no score, the percentage is redistributed in proportion to the existing percentages. The page words this at the level of groups and doesn't spell out what happens between measures inside one group. GitLab's handbook says the same of its own setup, where a missing measure's weight goes to the completed measures.

Take the support measure out of the example account. Its 20% is shared across the remaining 80%, so usage becomes 0.40 / 0.80 = 50%, relationship 0.25 / 0.80 = 31.25% and commercial 0.15 / 0.80 = 18.75%. The score is 61 × 0.50 + 75 × 0.3125 + 100 × 0.1875 = 30.5 + 23.44 + 18.75 = 72.69.

So the account went from 66.15 to 72.69 because data disappeared, and it disappeared from the weakest group. **lowob** treats redistribution as the right default, since it stops a new customer from scoring badly for having no history. It also means a broken data feed can improve a score. Show the count of missing measures next to every score.

### Two more accounts on the same weights

The same four weights separate a healthy account from one in trouble. These two are also illustrative.

| Group (weight) | Account A | Account B |
|---|---|---|
| Usage (40%) | 85 × 0.6 + 70 × 0.4 = 79 | 40 × 0.6 + 55 × 0.4 = 46 |
| Relationship (25%) | 80 × 0.5 + 100 × 0.5 = 90 | 20 × 0.5 + 0 × 0.5 = 10 |
| Support (20%) | 90 | 60 |
| Commercial (15%) | 100 | 100 |
| **Overall** | 79 × 0.40 + 90 × 0.25 + 90 × 0.20 + 100 × 0.15 = **87.1, Green** | 46 × 0.40 + 10 × 0.25 + 60 × 0.20 + 100 × 0.15 = **47.9, Red** |

Account B pays every invoice on time, so a finance report shows nothing wrong with it. Its champion has gone and its usage score is 46.

## Which signals belong in the score, and with what weights?

Start from the signals you can collect for every account, group them, and give the most weight to the groups that move first. No public study with a named sample says what the weights should be. What exists is vendor documentation and one company that publishes its full configuration.

That company is GitLab, which runs its score on Gainsight and documents it in a [public handbook](https://handbook.gitlab.com/handbook/customer-success/customer-health-scoring/) (page last modified September 24, 2026; checked December 13, 2026). It is a real configuration and should be read as one company's choices. It is not a benchmark.

| GitLab group | Weight | What is in it |
|---|---|---|
| Product | 50% | Use-case adoption, license utilization, user engagement |
| Risk | 25% | CSM sentiment, set by hand |
| Outcomes | 10% | Success-plan return on investment (not applied to scale and tech-touch accounts) |
| Engagement | 10% | Meeting cadence 50%, persona engagement 50% |
| Voice of customer | 5% | Support issues |

Half the score is product data and a quarter is one human judgment. The measures have written thresholds. Support tickets per month are Green at 1 to 5, Yellow at 5 to 15 and Red above 15, and an open emergency ticket turns the measure Red. Meeting cadence for top-priority accounts is Green within 35 days, Yellow at 36 to 60 and Red beyond 60.

Usage is scored against tenure. In GitLab's [usage scoring page](https://handbook.gitlab.com/handbook/customer-success/product-usage-data/use-case-adoption/) (page modified August 27, 2026; read from a stored copy dated September 24, 2026), license utilization is billable users divided by licensed users. Above 75% is Green at any age and below 10% is Red. The middle tightens as the customer ages, so 51% to 75% is Green at two to six months, Yellow at six to nine and Red after nine. User engagement is unique active users over 28 days divided by billable users, with Red under 50%, Yellow from 50% to under 80% and Green at 80% or more.

Other documented signals, for comparison:

- **HubSpot's five pre-defined groups** are 1:1 engagement, 1:1 call engagement, support tickets, CSM sentiment and NPS (Net Promoter Score, a survey measure).
- **Gainsight's Staircase AI score** runs 0 to 100 from four components, which are sentiment, engagement, open items and response time. Each inbound customer message is labeled green, yellow or red, and recent ones count more. Gainsight doesn't publish the component weights. Its documentation says the default is a statistical model it recommends keeping ([Gainsight Staircase AI](https://support.gainsight.com/Staircase_AI/Configurations/Staircase_AI_Health_Score)).
- **Staircase lifecycle modifiers** are published: a renewal adds 40, a churn-risk flag subtracts 30, a churn notification subtracts 100 and multi-threading adds 10, decaying over 90 days.

You don't need product usage data to start. A [Gainsight blog post from March 20, 2019](https://www.gainsight.com/blog/3-ways-to-structure-your-customer-health-score-no-usage-data-required/) describes three of its customers. An on-premise business with no usage data scored on CSM score, partner score, finance metrics, support cases, product requests, product status and software version. A consumption business used credit drawdown as a stand-in for usage, plus a 1-to-10 happiness survey. A third ran one score for high-touch accounts and an automated one for everyone else. It's a vendor writing about its own customers, and the article contains no statistics.

**lowob**'s advice for a first score is five to seven measures in three or four groups, with more weight on signals that move early (a champion leaving, seats going unused) than on ones that move late (an unpaid invoice). That range is a recommendation. Gainsight's FAQ gives no number and says only that too many measures dilute the important ones.

## What does a health score look like over a year?

A score earns its keep as a trend. Here is one illustrative account over twelve months on the same 40/25/20/15 weights, where overall = 0.40 × usage + 0.25 × relationship + 0.20 × support + 0.15 × commercial. Scores in the chart and table are rounded to one decimal, with halves rounded up: November's exact 84.25 shows as 84.3 and August's 62.45 as 62.5.

![A champion leaving moved this account from Green to Yellow in May. Illustrative line chart of one account's monthly score: 88.3 in January, 73.9 in May, a low of 62.5 in August and 87.5 at renewal in December.](/assets/research/batch-b/what-is-customer-health-scoring-3.svg)
*Chart: **lowob** RESEARCH. Source: **lowob** worked example (illustrative); bands as published in GitLab's handbook*

| Month | Usage | Relationship | Support | Commercial | Overall | Band | Event |
|---|---|---|---|---|---|---|---|
| Jan | 82 | 90 | 90 | 100 | 88.3 | Green | |
| Feb | 82 | 90 | 90 | 100 | 88.3 | Green | |
| Mar | 80 | 90 | 70 | 100 | 83.5 | Green | Severity-1 outage ticket opened |
| Apr | 78 | 90 | 60 | 100 | 80.7 | Green | Second severity-1 ticket |
| May | 76 | 50 | 80 | 100 | 73.9 | Yellow | Champion leaves; sponsor still engaged |
| Jun | 70 | 50 | 90 | 100 | 73.5 | Yellow | Usage slides without the champion |
| Jul | 61 | 50 | 90 | 100 | 69.9 | Yellow | Seats unused after team change |
| Aug | 58 | 25 | 90 | 100 | 62.5 | Yellow | Sponsor misses the business review |
| Sep | 60 | 60 | 90 | 100 | 72.0 | Yellow | New champion named; recovery plan agreed |
| Oct | 68 | 75 | 90 | 100 | 79.0 | Green | Training for new users |
| Nov | 75 | 85 | 90 | 100 | 84.3 | Green | Usage back above 70 |
| Dec | 80 | 90 | 90 | 100 | 87.5 | Green | Renewal signed |

Check May by hand: 76 × 0.40 + 50 × 0.25 + 80 × 0.20 + 100 × 0.15 = 30.4 + 12.5 + 16 + 15 = 73.9.

Commercial sat at 100 all year, so anyone watching invoices saw nothing. By April, two severity-1 tickets had pulled support from 90 to 60, which at a 20% weight is 6 points, and the account was still Green at 80.7. The champion leaving in May cut the relationship score from 90 to 50. That is 10 points at a 25% weight, enough to move the account to Yellow. The low came three months later, in August, at 62.5, after usage had slid and the sponsor had missed a review.

A sponsor who skips the [quarterly business review](/research/what-is-a-quarterly-business-review/) is a signal the score should carry. In this example it took the relationship score to 25, the lowest reading of the year.

## Which scale and bands should you use?

Calculate in numbers and display in colors. Gainsight's [scorecard overview](https://support.gainsight.com/Gainsight_NXT/05Scorecards/01About/Scorecards_Overview) says an admin chooses a numeric, letter or color grading scheme. Its calculation page shows how a color scheme works underneath: in the example there, Red covers 0 to 50 and Yellow 50 to 80, a color displays the midpoint of its range, and the calculated number still drives the overall score.

GitLab's published bands for the overall score are below.

| Band | Overall score | Documented behavior |
|---|---|---|
| Green | 75 to 100 | |
| Yellow | 50 to 74 | A drop from Green to Yellow creates a follow-up task for the CSM |
| Red | 0 to 49 | A drop to Red creates a follow-up task; a Red CSM sentiment forces the overall score to Red until sentiment returns to Yellow or Green |

The override is the detail worth copying. A weighted average can average away the one thing a person knows, such as a sponsor who has said the contract is under review. GitLab lets a Red human judgment overrule the math.

GitLab's handbook also shows that cut points are choices. Its measure groups use Red 0 to 50, Yellow 51 to 75 and Green 76 to 100, which differ by a point from the bands for the overall score. Neither set comes with evidence that churn changes at those lines, and the handbook admits the follow-up tasks include some false positives.

Staleness needs rules too. In GitLab's setup most measures are empty for the first 30 days of onboarding, with CSM sentiment the exception. Usage measures become "not applicable" after 60 days without data and support measures after 30. CSM sentiment is flagged stale after 90 days and drops out after 120. HubSpot leaves the bands to you: its page says you set the threshold, color and label for each band, and lists no defaults.

Copy GitLab's structure if you like. Its thresholds belong to GitLab, and yours should sit where your own renewal rates change, which the next section shows how to find.

## How do you check whether the score predicts churn?

Back-test it against renewals that have already happened. You have to do this yourself, because the research for this page found no public study with a named sample that reports how accurately health scores anticipate churn, what a "good" score is, or what typical weights are. GitLab's handbook pages report no validation of its score against renewal or churn outcomes. The usage page says only that engagement "should prove" useful for renewal risk.

The method below is **lowob**'s. No source prescribes the 90-day mark; it's a choice that leaves time to act.

1. List every account that came up for renewal in the last 12 months, with the outcome.
2. Rebuild each account's score as it stood 90 days before its renewal date, using only data that existed then.
3. Put each account in a band.
4. Count renewals and churn per band, and calculate an interval around each rate.

Here is what that produces on an illustrative dataset of 200 invented accounts. It is a demonstration of the method and must not be quoted as a benchmark.

| Band 90 days before renewal | Accounts | Renewed | Churned | Renewal rate | 95% interval (Wilson) |
|---|---|---|---|---|---|
| Green (75 to 100) | 120 | 111 | 9 | 92.5% | 86.4% to 96.0% |
| Yellow (50 to 74) | 60 | 47 | 13 | 78.3% | 66.4% to 86.9% |
| Red (0 to 49) | 20 | 9 | 11 | 45.0% | 25.8% to 65.8% |
| All | 200 | 167 | 33 | 83.5% | |

![Illustrative back-test: Red caught 11 of 33 churned accounts. Two panels from 200 invented accounts: renewal rate of 92.5% Green, 78.3% Yellow and 45.0% Red with 95% intervals; churned accounts were 9 Green, 13 Yellow, 11 Red.](/assets/research/batch-b/what-is-customer-health-scoring-2.svg)
*Chart: **lowob** RESEARCH. Source: **lowob** illustrative dataset, not a benchmark*

The good news comes first, and like every number in this table it comes from invented data. The bands separate, at 92.5%, 78.3% and 45.0%. Red accounts churned at 55% (11 of 20), which is 3.3 times the overall churn rate of 16.5% (33 of 200). The lowest plausible Green rate, 86.4%, sits above the highest plausible Red rate, 65.8%. That gives a workable pass rule: the score has signal if the renewal rate falls band by band and the Green and Red intervals don't overlap.

Now the uncomfortable part. Red caught 11 of the 33 churned accounts, which is 33%. Two thirds of the churn came from accounts that were not Red 90 days out. Red and Yellow together caught 24 of 33, or 73%. Nine churned accounts, 27% of the total, were Green.

The flags are noisy in the other direction as well. Of the 80 accounts flagged Red or Yellow, 24 churned. That's 30%, so 70% of flags landed on accounts that renewed.

And the sample is thin where it matters. With 20 Red accounts, the Red renewal rate could plausibly be anywhere from about 26% to 66%. A small book of accounts can't prove much in one year.

A score can pass the test, then, and still miss most churn in its top-risk band. Passing makes the score useful for ranking attention. It doesn't make it a forecast, and a board slide claiming the health score predicts churn needs this table behind it.

Three checks keep the back-test honest:

- **No hindsight.** Use only information that existed at the 90-day mark.
- **Manual scores.** If CSMs set sentiment by hand, confirm it wasn't updated after the outcome was known.
- **Rescues.** If the team intervened on Red accounts, the Red renewal rate is the rate after rescue attempts, so it understates how risky Red was.

## What is a customer health scorecard?

A scorecard is the configuration and the score is its output. In Gainsight's words, a scorecard is a collection of measures and measure groups, with each measure tracking one dimension of customer health. The scorecard also holds the grading scheme and the weights.

It records how each measure gets its value. Gainsight sets scores manually or automatically through its Rules Engine, and end users can change only the measures configured as manual. So a scorecard has three kinds of input: a person's judgment, a rule on data, and in products like Staircase AI a model reading messages.

One scorecard rarely fits every customer. GitLab leaves the Outcomes group out for scale and tech-touch accounts, and one of the companies in Gainsight's 2019 post ran a separate automated score for its lower-touch customers. HubSpot allows up to 50 health scores, each applied to up to five segments.

If you are writing one down for the first time, start from the [customer health score template](/research/customer-health-score-template/).

## Spreadsheet or software: when do you need a platform?

Prove the score in a spreadsheet, and buy software when keeping it current by hand has become the problem. The formula on this page is a SUMPRODUCT. A spreadsheet is also quicker to change, and you'll change the weights more than once while you learn. A platform is the wrong purchase for a team that hasn't yet agreed what Red means or who acts on it.

| | Spreadsheet or CRM fields | Customer success platform |
|---|---|---|
| Fits | A first score; a book one person can review | Many data sources; scores that must refresh without anyone remembering |
| Cost | Your time | Subscription plus setup |
| What you get | Weights you can change in a minute | Automatic rules, history, tasks triggered by a band change |
| What goes wrong | Manual updates slip | Buying the tool before the score has passed a back-test |

What the platforms add is documented. Gainsight snapshots scores daily, at 11:30 PM UTC by default, which gives you the history a back-test needs ([Gainsight scorecard FAQ](https://support.gainsight.com/gainsight_nxt/05Scorecards/FAQs/Scorecard_FAQs)). HubSpot's health scores sit in its customer success workspace, which requires Service Hub Professional or Enterprise and a Service seat (checked December 13, 2026). Other vendors' scoring was not reviewed for this page. The tools are compared in [customer success platforms compared](/research/customer-success-platforms-compared/), and [AI agents in customer success and account management](/research/ai-agents-in-customer-success-and-account-management/) is the related read on AI in the account team.

## What goes wrong with health scores?

In **lowob**'s view most failures are about upkeep and ownership, and the arithmetic is rarely the problem.

- **Nobody acts on a color.** A list of Red accounts with no owner and no deadline changes nothing. GitLab's setup creates a task for the CSM when a score drops a band.
- **Too many measures.** Gainsight's FAQ says too many dilute the important ones.
- **Weights nobody tested.** Weights chosen in a workshop are a guess until a back-test says otherwise.
- **Stale manual inputs.** A sentiment score set in spring and never touched still counts in autumn unless you add a staleness rule like GitLab's 90 and 120 days.
- **Missing data that flatters.** The example account gained 6.54 points when its support data vanished.
- **One score for every segment.** A self-serve account and a large enterprise account generate different signals.
- **Pay tied to the score.** If CSMs are paid on Green, expect hand-set measures to drift Green.

Gainsight's FAQ lists the repairs for an inaccurate score: adjust measures, thresholds or weights, check automated measures for data problems, confirm manual measures are being updated, remove inaccurate measures, and tie calls to action to scores.

A suggested set of plays, which is **lowob**'s and not any vendor's default:

| Band | Play | Owner | Deadline |
|---|---|---|---|
| Red | Executive call, recovery plan, confirm who the champion is | Account owner and a manager | Within 5 working days |
| Yellow | Usage review, training offer, sponsor check-in | CSM | Within 2 weeks |
| Green | Expansion conversation, reference request | CSM or account executive | Next quarterly review |

Record each intervention and the renewal outcome. Next year's back-test needs both, and the [account plan](/research/what-is-account-planning/) is a sensible place to keep them.

## What we'd do

1. Write the scorecard on one page: five to seven measures, three or four groups, weights, a scoring rule for each measure and a staleness rule.
2. Score ten accounts by hand with the formula above, and show the breakdown next to the total.
3. Run the back-test on every renewal from the last 12 months, with scores rebuilt as of 90 days before each date.
4. Keep the score if renewal rates fall band by band and the Green and Red intervals don't overlap. If they overlap, change the measures or weights and run it again.
5. Report two numbers with the score every quarter: the share of churned accounts each band caught, and the share of flagged accounts that renewed anyway.
6. Add a human override for Red, and a play with an owner and a deadline for each band.

## Common questions

### What is a customer health score?
One number, letter or color per account, calculated from weighted measures such as product usage, support history, sponsor engagement and payment record. It tells an account team where to spend time first.

### What is the customer health score formula?
Multiply each measure's score by its weight, add the results, and divide by the sum of the weights. Gainsight's documented example is (20 × 47 + 15 × 59 + 22 × 21) / 57 = 40.12.

### How do you calculate a customer health score, with an example?
Score each measure 0 to 100, roll measures into groups, then weight the groups. In the illustrative account above, 61 × 0.40 + 75 × 0.25 + 40 × 0.20 + 100 × 0.15 = 66.15, which is Yellow on a 50 to 74 band.

### What weights should a customer health score use?
No public study says. GitLab publishes its own: Product 50%, Risk 25%, Outcomes 10%, Engagement 10%, Voice of customer 5%. Treat any set of weights as a starting guess and test it against your past renewals.

### What is a good customer health score?
It depends on your bands. In GitLab's published setup, Green is 75 to 100, Yellow 50 to 74 and Red 0 to 49. No public benchmark defines a good score across companies.

### Does a customer health score predict churn?
No public study with a named sample shows that it does, or how accurately. In the illustrative back-test above, built on 200 invented accounts, Red accounts renewed at 45.0% (95% interval 25.8% to 65.8%) against 83.5% overall, yet the Red band caught only 11 of 33 churned accounts. Test your own score before claiming anything.

### What is a customer health scorecard?
The configuration behind the score: the measures, their groups, the weights, the grading scheme and the rules for setting each measure. Gainsight defines a scorecard as a collection of measures and measure groups.

### Can you build a health score without product usage data?
Yes. A 2019 Gainsight post describes an on-premise business scoring on CSM score, partner score, finance metrics, support cases, product requests, product status and software version, and a consumption business using credit drawdown as a stand-in for usage.

### How often should a health score update?
As often as its inputs change. Gainsight snapshots scores daily by default. Hand-set measures need a staleness rule; GitLab flags CSM sentiment as stale after 90 days and drops it after 120.

### Do you need software like Gainsight to run a health score?
No. The weighted average runs in a spreadsheet or in CRM fields. A platform adds automatic rules, daily history and tasks triggered by band changes, which matter once manual updates start slipping.

## Next move

Pull last year's renewals and rebuild your score as of 90 days before each one. Count how many churned accounts each band caught. If the answer is awkward, that is the most useful thing the score has told you so far.

[Book **lowob** READ](/contact/?offer=read&source=batchb-bb-r09) for a one-hour look at your score, your weights and your back-test, or [Book **lowob** SYNAPSE](/contact/?offer=synapse&source=batchb-bb-r09) to connect the tools that feed it. Mapping the rest of your stack? Try the free [stack builder](/synapse/stack/).

Building a tool that belongs here? [Suggest it for review](/contact/?offer=review&source=batchb-bb-r09).

## Related research

- [Customer health score template](/research/customer-health-score-template/)
- [Customer success platforms compared](/research/customer-success-platforms-compared/)
- [What is a quarterly business review?](/research/what-is-a-quarterly-business-review/)
- [What is net revenue retention?](/research/what-is-net-revenue-retention/)
- [What is account planning?](/research/what-is-account-planning/)
- [AI agents in customer success and account management](/research/ai-agents-in-customer-success-and-account-management/)
- [What is customer churn?](/research/what-is-customer-churn/)
- [Marketing Funnel: Stages, Metrics and B2B Benchmarks](/research/what-is-a-marketing-funnel/)

## Sources

- [Gainsight: Scorecards overview](https://support.gainsight.com/Gainsight_NXT/05Scorecards/01About/Scorecards_Overview)
- [Gainsight: Calculation of group scores and overall scores](https://support.gainsight.com/gainsight_nxt/05Scorecards/02Admin_Guides/Calculation_of_Group_Scores_and_Overall_Scores)
- [Gainsight: Measure weights in scorecards](https://support.gainsight.com/Gainsight_NXT/05Scorecards/02Admin_Guides/Measure_Weights_in_Scorecards)
- [Gainsight: Scorecard FAQs](https://support.gainsight.com/gainsight_nxt/05Scorecards/FAQs/Scorecard_FAQs)
- [Gainsight: Staircase AI health score](https://support.gainsight.com/Staircase_AI/Configurations/Staircase_AI_Health_Score)
- [Gainsight blog: 3 ways to structure your customer health score, no usage data required (March 20, 2019)](https://www.gainsight.com/blog/3-ways-to-structure-your-customer-health-score-no-usage-data-required/)
- [HubSpot Knowledge Base: Customize a health score in the customer success workspace (updated June 15, 2026)](https://knowledge.hubspot.com/help-desk/customize-a-health-score-in-the-customer-success-workspace)
- [GitLab Handbook: Customer health scoring (modified September 24, 2026)](https://handbook.gitlab.com/handbook/customer-success/customer-health-scoring/)
- [GitLab Handbook: Use case adoption and usage scoring (modified August 27, 2026)](https://handbook.gitlab.com/handbook/customer-success/product-usage-data/use-case-adoption/)
- [SaaS Capital: 2025 B2B SaaS retention benchmarks (September 18, 2025)](https://www.saas-capital.com/research/saas-retention-benchmarks-for-private-b2b-companies/)
- [SaaS Capital: 2025 B2B SaaS Retention Benchmarks, full report (PDF)](https://www.saas-capital.com/wp-content/uploads/2025/09/RB32WS1-2025-B2B-SaaS-Retention-Benchmarks.pdf)
- [Gartner: Survey shows 95% of chief sales officers expect higher growth from key accounts (October 26, 2021)](https://www.gartner.com/en/newsroom/press-releases/gartner-survey-shows-95--of-chief-sales-officers-expect-higher-g)

## Changelog

- December 13, 2026: Rebuilt around the formula and a fully scored account. Retitled from "Build a Score That Predicts Churn" because no public evidence was found that health scores predict churn. Added Gainsight's documented formula and example, HubSpot's points design, GitLab's group weights, thresholds, override and staleness rules, a missing-data example, a 12-month account, an illustrative back-test with intervals, a scorecard section and three charts. Removed the Reichheld profit figure, which its source does not support with data. Added the sample size to the Gartner survey and replaced an unsourced retention claim with SaaS Capital's 2025 medians. Corrected the weights rule (each set totals at most 100%) and the grading-scheme description, and removed a table column that attributed wording to GitLab.
- November 28, 2026: Added a worked weighted-score example, scales and bands with GitLab's published thresholds, the three ways to set a measure, a play for each color, common failure modes, a spreadsheet-versus-software comparison and four more common questions.
- November 17, 2026: Updated.
- September 18, 2026: First published.

*Last checked December 13, 2026. Written by Chris Wells, **lowob**.*
