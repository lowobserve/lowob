# Customer Health Score: Formula, Weights and an Example

Source: https://lowob.com/research/what-is-customer-health-scoring/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-09-18
Updated: 2026-12-23
Function: Revenue

> Summary: A customer health score is a weighted average of measures scored 0 to 100. See the formula, real weights, a fully scored account and how to test yours.

**A customer health score is one number or color per account, calculated as a weighted average. Score each measure from 0 to 100, multiply it by its weight, add the results and divide by the sum of the weights. In the illustrative account on this page, group scores of 61 for usage, 75 for relationship, 40 for support and 100 for commercial, at weights of 40%, 25%, 20% and 15%, give 24.40 + 18.75 + 8.00 + 15.00 = 66.15, which is Yellow on a 50 to 74 band. No public benchmark shows how accurately a health score anticipates churn, so you have to test your own.**

**IN SHORT:** The arithmetic takes ten minutes and the vendors document it, but the weights are a judgment call, and nobody publishes evidence that one set beats another. What earns a score any trust is a back-test, where you rebuild last year's scores as they stood 90 days before each renewal and count what happened in each band. In the illustrative back-test below, on 200 invented accounts, the score passes, and its Red band still catches only a third of the accounts that churned.

## Key facts

| Fact | Detail |
| --- | --- |
| Formula | Sum of (measure score × weight), divided by the sum of the weights ([Gainsight documentation](https://support.gainsight.com/gainsight_nxt/05Scorecards/02Admin_Guides/Calculation_of_Group_Scores_and_Overall_Scores)) |
| Gainsight's own example | Weights 20, 15, 22 and scores 47, 59, 21 give (940 + 885 + 462) / 57 = 40.12, shown as 40 |
| Two designs in vendor documentation | A weighted average of measure scores (Gainsight); points added and subtracted, with caps and decay ([HubSpot](https://knowledge.hubspot.com/help-desk/customize-a-health-score-in-the-customer-success-workspace)) |
| A real published set of weights | GitLab: Product 50%, Risk 25%, Outcomes 10%, Voice of customer 5%, Engagement 10% ([GitLab handbook](https://handbook.gitlab.com/handbook/customer-success/customer-health-scoring/), page last modified September 24, 2026) |
| GitLab's bands | Green 75 to 100, Yellow 50 to 74, Red 0 to 49 |
| GitLab's override | A Red CSM sentiment forces the overall score to Red |
| Missing data | Gainsight and GitLab both redistribute the weight of a measure that has no score |
| Worked example on this page (illustrative) | 66.15, Yellow; the same account scores 72.69 if its support data is missing |
| Accuracy benchmark | None found. No public study with a named sample shows how well health scores anticipate churn |
| Retention context | Median net revenue retention 102% at $25,000 to $50,000 annual contract value; top quartile 111%, bottom quartile 97% ([SaaS Capital](https://www.saas-capital.com/research/saas-retention-benchmarks-for-private-b2b-companies/), 2025 survey) |
| Last checked | December 13, 2026 |

## What is a customer health score?

A customer health score is a single number, letter or color per account that summarizes how the relationship is going. It combines measures such as product usage, support history, sponsor engagement and payment record. You'll also see it called an account health score or a customer health index.

The job of the score is to tell a customer success manager (CSM), the person who looks after accounts once the sale closes, where to look first. Someone with a large book of accounts can't review each one every week, so the score sorts them.

The reason to bother is retention. SaaS Capital's 2025 retention benchmarks for private B2B software companies put median **net revenue retention** at 102% for companies with $25,000 to $50,000 in annual contract value, with a top quartile of 111% and a bottom quartile of 97% ([SaaS Capital](https://www.saas-capital.com/research/saas-retention-benchmarks-for-private-b2b-companies/)). Net revenue retention (NRR) is this year's recurring revenue from last year's customers, divided by last year's recurring revenue from them. **Gross revenue retention** (GRR) is the same calculation with upsell, cross-sell and price increases taken out. In that sample the median company grew 24%, and companies with NRR of 110% or more grew faster than the median ([SaaS Capital](https://www.saas-capital.com/research/saas-retention-benchmarks-for-private-b2b-companies/)). The full definition is in [what net revenue retention is](https://lowob.com/research/what-is-net-revenue-retention/).

Gartner made a similar point about large accounts in an [October 26, 2021 release](https://www.gartner.com/en/newsroom/press-releases/gartner-survey-shows-95--of-chief-sales-officers-expect-higher-g). In its survey, 95% of chief sales officers expected a higher growth rate from key accounts than from other accounts, and Gartner recommended systematically monitoring key-account relationship health. The same release says 58% of B2B sales organizations miss quota on key accounts, without naming the source of that figure. Keep the sample in mind too, which was 69 sales chiefs, five years ago.

One thing a health score has not been shown to be is a forecast. This page uses "signal" for what a tested score carries and doesn't claim that a score predicts churn, because **lowob** found no published accuracy figures. There's more on that in the testing section.

## How do you calculate a customer health score?

To calculate a customer health score, use a weighted average. Gainsight's documentation gives the formula for a group of measures on a numeric scale, which is to multiply each measure's score by its weight, add the results, and divide by the sum of the weights ([Gainsight](https://support.gainsight.com/gainsight_nxt/05Scorecards/02Admin_Guides/Calculation_of_Group_Scores_and_Overall_Scores)).

**Group score = sum of (measure score × measure weight) ÷ sum of the measure weights**

Gainsight's own example uses three measures with weights of 20, 15 and 22 and scores of 47, 59 and 21. That works out to (940 + 885 + 462) / 57 = 40.12, which the product shows as 40.

The overall score repeats the step one level up. Each group, or each measure that sits outside a group, has a percentage contribution to the overall score, so you multiply each score by its percentage, add them up, and divide by 100.

**Overall score = sum of (group score × group percentage) ÷ 100**

Two details in the documentation are easy to get wrong. Gainsight says each set of weights can total at most 100%, so they don't have to reach it, and the group formula divides by whatever the weights sum to ([Gainsight measure weights](https://support.gainsight.com/Gainsight_NXT/05Scorecards/02Admin_Guides/Measure_Weights_in_Scorecards)). And a measure with a weight of 0%, or no weight, is left out of the overall score but keeps its own score, which is a handy way to trial a new measure without letting it move anything.

HubSpot documents a different design, where the health score is built from groups of events or properties whose criteria add or subtract points. Each group has a maximum-points cap so one category can't dominate, and score decay lowers the score as events age ([HubSpot](https://knowledge.hubspot.com/help-desk/customize-a-health-score-in-the-customer-success-workspace), page last updated June 15, 2026; checked December 13, 2026). In **lowob**'s view the weighted average is easier to explain to a sales leader in one sentence, while points with decay handle "nothing has happened lately" better, because silence lowers the score by itself. The rest of this page uses the weighted average.

## What does a scored account look like?

Here's one account scored from raw measures to a band. Everything in it is illustrative, and the measures, weights and scores are invented to show the method.

The setup has four groups whose weights add to 100%, and every measure is scored 0 to 100.

| Group (weight) | Measure (weight in group) | Measure score | Group score | Points toward total |
| --- | --- | --- | --- | --- |
| Usage (40%) | Weekly active users vs licensed seats (60%) | 55 | 55 × 0.6 + 70 × 0.4 = 61 | 61 × 0.40 = 24.40 |
|  | Core features used (40%) | 70 |  |  |
| Relationship (25%) | Executive sponsor engaged (50%) | 50 | 50 × 0.5 + 100 × 0.5 = 75 | 75 × 0.25 = 18.75 |
|  | Champion still in role (50%) | 100 |  |  |
| Support (20%) | Severity-1 tickets, last 90 days (100%) | 40 | 40 | 40 × 0.20 = 8.00 |
| Commercial (15%) | Invoices paid on time (100%) | 100 | 100 | 100 × 0.15 = 15.00 |
| **Total** |  |  |  | **66.15** |

24.40 + 18.75 + 8.00 + 15.00 = 66.15. On the bands GitLab publishes (Green 75 to 100, Yellow 50 to 74, Red 0 to 49), that is Yellow.

![Usage is the biggest gap in this account's 66.15 score. Illustrative bars of points earned against points available per group: usage 24.40 of 40, relationship 18.75 of 25, support 8 of 20, commercial 15 of 15.](https://lowob.com/assets/research/batch-b/what-is-customer-health-scoring-1.svg)

*Chart:* ***lowob*** *RESEARCH. Source:* ***lowob*** *worked example (illustrative); bands as published in GitLab's handbook*

The breakdown tells you more than the total does. Usage earned 24.40 of a possible 40 points, so it lost 15.6, while support earned 8 of 20 and lost 12. Relationship lost 6.25 and commercial lost nothing. A CSM reading this account should start with seat adoption, then the severity-1 tickets, and a report that shows 66 and a yellow dot hides both.

### What happens when a measure has no data?

The weight of the missing measure is spread across the others. Gainsight's documentation says that when measures have no score, the percentage is redistributed in proportion to the existing percentages, though the page words this at the level of groups and doesn't spell out what happens between measures inside one group. GitLab's handbook says the same of its own setup, where a missing measure's weight goes to the completed measures.

Take the support measure out of the example account. Its 20% is shared across the remaining 80%, so usage becomes 0.40 / 0.80 = 50%, relationship 0.25 / 0.80 = 31.25% and commercial 0.15 / 0.80 = 18.75%. The score is 61 × 0.50 + 75 × 0.3125 + 100 × 0.1875 = 30.5 + 23.44 + 18.75 = 72.69.

So the account went from 66.15 to 72.69 because data disappeared, and it disappeared from the weakest group. **lowob** treats redistribution as the right default, since it stops a new customer from scoring badly for having no history, but it also means a broken data feed can improve a score. Show the count of missing measures next to every score.

### Two more accounts on the same weights

The same four weights separate a healthy account from one in trouble. These two are also illustrative.

| Group (weight) | Account A | Account B |
| --- | --- | --- |
| Usage (40%) | 85 × 0.6 + 70 × 0.4 = 79 | 40 × 0.6 + 55 × 0.4 = 46 |
| Relationship (25%) | 80 × 0.5 + 100 × 0.5 = 90 | 20 × 0.5 + 0 × 0.5 = 10 |
| Support (20%) | 90 | 60 |
| Commercial (15%) | 100 | 100 |
| **Overall** | 79 × 0.40 + 90 × 0.25 + 90 × 0.20 + 100 × 0.15 = **87.1, Green** | 46 × 0.40 + 10 × 0.25 + 60 × 0.20 + 100 × 0.15 = **47.9, Red** |

Account B pays every invoice on time, so a finance report shows nothing wrong with it, but its champion has gone and its usage score is 46.

## Which signals belong in the score, and with what weights?

Start from the signals you can collect for every account, group them, and give the most weight to the groups that move first. No public study with a named sample says what the weights should be, so what you have to go on is vendor documentation and one company that publishes its full configuration.

That company is GitLab, which runs its score on Gainsight and documents it in a [public handbook](https://handbook.gitlab.com/handbook/customer-success/customer-health-scoring/) (page last modified September 24, 2026; checked December 13, 2026). It's a real configuration, but read it as one company's choices and not as a benchmark.

| GitLab group | Weight | What is in it |
| --- | --- | --- |
| Product | 50% | Use-case adoption, license utilization, user engagement |
| Risk | 25% | CSM sentiment, set by hand |
| Outcomes | 10% | Success-plan return on investment (not applied to scale and tech-touch accounts) |
| Engagement | 10% | Meeting cadence 50%, persona engagement 50% |
| Voice of customer | 5% | Support issues |

Half the score is product data and a quarter is one human judgment, and the measures have written thresholds. Support tickets per month are Green at 1 to 5, Yellow at 5 to 15 and Red above 15. That's how the handbook prints it, so 5 sits in two bands and it doesn't say how an account with no tickets is scored, and if you copy the idea you'll want to settle both. A separate emergency-ticket measure, which carries no weight, goes Red while one is open. Meeting cadence for top-priority accounts is Green within 35 days, Yellow at 36 to 60 and Red beyond 60.

GitLab scores usage against how long the account has been a customer. In its [usage scoring page](https://handbook.gitlab.com/handbook/customer-success/product-usage-data/use-case-adoption/) (page last modified September 24, 2026, checked December 23, 2026), license utilization is billable users divided by licensed users, and above 75% is Green in every age band it lists while below 10% is Red. The middle tightens as the customer ages, so 51% to 75% is Green at two to six months, Yellow at six to nine and Red after nine. User engagement is unique active users over 28 days divided by billable users, with Red under 50%, Yellow from 50% to under 80% and Green at 80% or more.

Other documented signals, for comparison:

- **HubSpot's five pre-defined groups** are 1:1 engagement, 1:1 call engagement, support tickets, CSM sentiment and NPS (Net Promoter Score, a survey measure).
- **Gainsight's Staircase AI score** runs 0 to 100 from four components, which are sentiment, engagement, open items and response time. Each inbound customer message is labeled green, yellow or red, and recent ones count more. Gainsight doesn't publish the component weights. Its documentation says the default is a statistical model it recommends keeping ([Gainsight Staircase AI](https://support.gainsight.com/Staircase_AI/Configurations/Staircase_AI_Health_Score)).
- **Staircase lifecycle modifiers** are published ([Gainsight Staircase AI](https://support.gainsight.com/Staircase_AI/Configurations/Staircase_AI_Health_Score)). A renewal adds 40, a churn-risk flag subtracts 30 and a churn notification subtracts 100, and each one halves from day 45 and drops out at day 90. Multi-threading adds 10 and doesn't decay.

You don't need product usage data to start. A [Gainsight blog post from March 20, 2019](https://www.gainsight.com/blog/3-ways-to-structure-your-customer-health-score-no-usage-data-required/) describes three of its customers, and one of them, an on-premise business with no usage data, scored on CSM score, partner score, finance metrics, support cases, product requests, product status and software version. A consumption business used credit drawdown as a stand-in for usage, plus a 1-to-10 happiness survey. A third ran one score for high-touch accounts and an automated one for everyone else. It's a vendor writing about its own customers, and the article contains no statistics.

For a first score, **lowob** would go with five to seven measures in three or four groups, with more weight on signals that move early (a champion leaving, seats going unused) than on ones that move late (an unpaid invoice). That range is a recommendation, and Gainsight's FAQ gives no number and says only that too many measures dilute the important ones.

## What does a health score look like over a year?

A health score is most useful as a trend, so here's one illustrative account over twelve months on the same 40/25/20/15 weights, where overall = 0.40 × usage + 0.25 × relationship + 0.20 × support + 0.15 × commercial. Scores in the chart and table are rounded to one decimal, with halves rounded up, which is why November's exact 84.25 shows as 84.3 and August's 62.45 as 62.5.

![A champion leaving moved this account from Green to Yellow in May. Illustrative line chart of one account's monthly score: 88.3 in January, 73.9 in May, a low of 62.5 in August and 87.5 at renewal in December.](https://lowob.com/assets/research/batch-b/what-is-customer-health-scoring-3.svg)

*Chart:* ***lowob*** *RESEARCH. Source:* ***lowob*** *worked example (illustrative); bands as published in GitLab's handbook*

| Month | Usage | Relationship | Support | Commercial | Overall | Band | Event |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Jan | 82 | 90 | 90 | 100 | 88.3 | Green |  |
| Feb | 82 | 90 | 90 | 100 | 88.3 | Green |  |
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

Commercial sat at 100 all year, so anyone watching invoices saw nothing. By April, two severity-1 tickets had pulled support from 90 to 60, which at a 20% weight is 6 points, and the account was still Green at 80.7. When the champion left in May, the relationship score went from 90 to 50, and that's 10 points at a 25% weight, enough to move the account to Yellow. The low came three months later, in August, at 62.5, after usage had slid and the sponsor had missed a review.

If a sponsor skips the [quarterly business review](https://lowob.com/research/what-is-a-quarterly-business-review/), the score should pick that up. In this example it took the relationship score to 25, the lowest reading of the year.

## Which scale and bands should you use?

Calculate in numbers and display in colors. Gainsight's [scorecard overview](https://support.gainsight.com/Gainsight_NXT/05Scorecards/01About/Scorecards_Overview) says an admin chooses a numeric, letter or color grading scheme. Its calculation page shows how a color scheme works underneath: in the example there, Red covers 0 to 50 and Yellow 50 to 80, a color displays the midpoint of its range, and the calculated number still drives the overall score.

GitLab's published bands for the overall score are below.

| Band | Overall score | Documented behavior |
| --- | --- | --- |
| Green | 75 to 100 |  |
| Yellow | 50 to 74 | A drop from Green to Yellow creates a follow-up task for the CSM |
| Red | 0 to 49 | A drop to Red creates a follow-up task; a Red CSM sentiment forces the overall score to Red until sentiment returns to Yellow or Green |

The override is the detail worth copying, because a weighted average can average away the one thing a person knows, such as a sponsor who has said the contract is under review. GitLab lets a Red human judgment overrule the math.

GitLab's handbook also shows that cut points are choices. Its measure groups use Red 0 to 50, Yellow 51 to 75 and Green 76 to 100, which differ by a point from the bands for the overall score. Neither set comes with evidence that churn changes at those lines, and the handbook admits the follow-up tasks include some false positives.

You also need rules for when data goes stale. In GitLab's setup most measures are empty for the first 30 days of onboarding, with CSM sentiment the exception. Usage measures become "not applicable" after 60 days without data and support measures after 30, while CSM sentiment is flagged stale after 90 days and drops out after 120. HubSpot leaves the bands to you, and its page says you set the threshold, color and label for each band but lists no defaults.

Copy GitLab's structure if you like, but its thresholds belong to GitLab. Yours should sit where your own renewal rates change, and the next section shows how to find that.

## How do you check whether the score predicts churn?

To check whether the score predicts churn, back-test it against renewals that have already happened. You have to do this yourself, because no public study with a named sample was found that reports how accurately health scores anticipate churn, what a "good" score is, or what typical weights are. GitLab's handbook pages report no validation of its score against renewal or churn outcomes. The usage page says only that engagement "should prove" useful for renewal risk.

The method below is **lowob**'s. No source prescribes the 90-day mark, so treat it as a choice that leaves time to act.

1. List every account that came up for renewal in the last 12 months, with the outcome.
2. Rebuild each account's score as it stood 90 days before its renewal date, using only data that existed then.
3. Put each account in a band.
4. Count renewals and churn per band, and calculate an interval around each rate.

Here is what that produces on an illustrative dataset of 200 invented accounts. It is a demonstration of the method and must not be quoted as a benchmark.

| Band 90 days before renewal | Accounts | Renewed | Churned | Renewal rate | 95% interval (Wilson) |
| --- | --- | --- | --- | --- | --- |
| Green (75 to 100) | 120 | 111 | 9 | 92.5% | 86.4% to 96.0% |
| Yellow (50 to 74) | 60 | 47 | 13 | 78.3% | 66.4% to 86.9% |
| Red (0 to 49) | 20 | 9 | 11 | 45.0% | 25.8% to 65.8% |
| All | 200 | 167 | 33 | 83.5% |  |

![Illustrative back-test: Red caught 11 of 33 churned accounts. Two panels from 200 invented accounts: renewal rate of 92.5% Green, 78.3% Yellow and 45.0% Red with 95% intervals; churned accounts were 9 Green, 13 Yellow, 11 Red.](https://lowob.com/assets/research/batch-b/what-is-customer-health-scoring-2.svg)

*Chart:* ***lowob*** *RESEARCH. Source:* ***lowob*** *illustrative dataset, not a benchmark*

The good news first, keeping in mind that every number in this table comes from invented data. The bands separate, at 92.5%, 78.3% and 45.0%. Red accounts churned at 55% (11 of 20), which is 3.3 times the overall churn rate of 16.5% (33 of 200), and the lowest plausible Green rate, 86.4%, sits above the highest plausible Red rate, 65.8%. That gives you a workable pass rule: the score has signal if the renewal rate falls band by band and the Green and Red intervals don't overlap.

The less comfortable part is how much it missed. Red caught 11 of the 33 churned accounts, which is 33%, so two thirds of the churn came from accounts that were not Red 90 days out. Red and Yellow together caught 24 of 33, or 73%, and the other nine churned accounts, 27% of the total, were Green.

The flags are noisy in the other direction as well. Of the 80 accounts flagged Red or Yellow, 24 churned, which is 30%, so 70% of flags landed on accounts that renewed.

The sample is also thin where it matters. With 20 Red accounts, the Red renewal rate could plausibly be anywhere from about 26% to 66%, and a small book of accounts can't prove much in one year.

A score can pass the test, then, and still miss most churn in its top-risk band. Passing makes it useful for deciding which accounts to look at first, but it doesn't make it a forecast, and a board slide claiming the health score predicts churn needs this table behind it.

Three checks keep the back-test honest:

- **No hindsight.** Use only information that existed at the 90-day mark.
- **Manual scores.** If CSMs set sentiment by hand, confirm it wasn't updated after the outcome was known.
- **Rescues.** If the team intervened on Red accounts, the Red renewal rate is the rate after rescue attempts, so it understates how risky Red was.

## What is a customer health scorecard?

A customer health scorecard is the configuration, and the score is its output. In Gainsight's words, a scorecard is a collection of measures and measure groups, with each measure tracking one dimension of customer health. The scorecard also holds the grading scheme and the weights.

It records how each measure gets its value. Gainsight sets scores manually or automatically through its Rules Engine, and end users can change only the measures configured as manual. So a scorecard has three kinds of input: a person's judgment, a rule on data, and in products like Staircase AI a model reading messages.

One scorecard rarely fits every customer. GitLab leaves the Outcomes group out for scale and tech-touch accounts, and one of the companies in Gainsight's 2019 post ran a separate automated score for its lower-touch customers. HubSpot allows up to 50 health scores, each applied to up to five segments.

If you're writing one down for the first time, the [customer health score template](https://lowob.com/research/customer-health-score-template/) is a good place to start.

## Spreadsheet or software: when do you need a platform?

Prove the score in a spreadsheet, and buy software when keeping it current by hand has become the problem. The formula on this page is a SUMPRODUCT, and a spreadsheet is quicker to change, which helps while you're learning because you'll change the weights more than once. If your team hasn't yet agreed what Red means or who acts on it, a platform is the wrong purchase.

|  | Spreadsheet or CRM fields | Customer success platform |
| --- | --- | --- |
| Fits | A first score; a book one person can review | Many data sources; scores that must refresh without anyone remembering |
| Cost | Your time | Subscription plus setup |
| What you get | Weights you can change in a minute | Automatic rules, history, tasks triggered by a band change |
| What goes wrong | Manual updates slip | Buying the tool before the score has passed a back-test |

What the platforms add is set out in their documentation. Gainsight snapshots scores daily, at 11:30 PM UTC by default, which gives you the history a back-test needs ([Gainsight scorecard FAQ](https://support.gainsight.com/gainsight_nxt/05Scorecards/FAQs/Scorecard_FAQs)). HubSpot's health scores sit in its customer success workspace, which requires Service Hub Professional or Enterprise and a Service seat (checked December 13, 2026). Other vendors' scoring was not reviewed for this page. The tools are set side by side in [customer success platforms compared](https://lowob.com/research/customer-success-platforms-compared/), and [AI agents in customer success and account management](https://lowob.com/research/ai-agents-in-customer-success-and-account-management/) covers AI in the account team.

## What goes wrong with health scores?

In **lowob**'s view most failures are about upkeep and ownership, and the arithmetic is rarely the problem.

- **Nobody acts on a color.** If a list of Red accounts has no owner and no deadline, it changes nothing. GitLab's setup creates a task for the CSM when a score drops a band.
- **Too many measures.** Gainsight's FAQ says too many dilute the important ones.
- **Weights nobody tested.** Weights chosen in a workshop are a guess until a back-test says otherwise.
- **Stale manual inputs.** A sentiment score set in spring and never touched still counts in autumn unless you add a staleness rule like GitLab's 90 and 120 days.
- **Missing data that flatters.** The example account gained 6.54 points when its support data vanished.
- **One score for every segment.** A self-serve account and a large enterprise account generate different signals.
- **Pay tied to the score.** If CSMs are paid on Green, expect hand-set measures to drift Green.

For an inaccurate score, Gainsight's FAQ says to adjust measures, thresholds or weights, check automated measures for data problems, confirm manual measures are being updated, remove inaccurate measures, and tie calls to action to scores.

A suggested set of plays, which is **lowob**'s and not any vendor's default:

| Band | Play | Owner | Deadline |
| --- | --- | --- | --- |
| Red | Executive call, recovery plan, confirm who the champion is | Account owner and a manager | Within 5 working days |
| Yellow | Usage review, training offer, sponsor check-in | CSM | Within 2 weeks |
| Green | Expansion conversation, reference request | CSM or account executive | Next quarterly review |

Record each intervention and the renewal outcome, because next year's back-test needs both. The [account plan](https://lowob.com/research/what-is-account-planning/) is a sensible place to keep them.

## What lowob would do

1. Write the scorecard on one page: five to seven measures, three or four groups, weights, a scoring rule for each measure and a staleness rule.
2. Score ten accounts by hand with the formula above, and show the breakdown next to the total.
3. Run the back-test on every renewal from the last 12 months, with scores rebuilt as of 90 days before each date.
4. Keep the score if renewal rates fall band by band and the Green and Red intervals don't overlap. If they overlap, change the measures or weights and run it again.
5. Report two numbers with the score every quarter: the share of churned accounts each band caught, and the share of flagged accounts that renewed anyway.
6. Add a human override for Red, and a play with an owner and a deadline for each band.

## Common questions

### What is a customer health score?

A customer health score is one number, letter or color per account, calculated from weighted measures such as product usage, support history, sponsor engagement and payment record. It tells an account team where to spend time first.

### What is the customer health score formula?

Multiply each measure's score by its weight, add the results, and divide by the sum of the weights. Gainsight's documented example is (20 × 47 + 15 × 59 + 22 × 21) / 57 = 40.12.

### How do you calculate a customer health score, with an example?

Score each measure 0 to 100, roll measures into groups, then weight the groups. In the illustrative account above, 61 × 0.40 + 75 × 0.25 + 40 × 0.20 + 100 × 0.15 = 66.15, which is Yellow on a 50 to 74 band.

### What weights should a customer health score use?

No public study says what the weights should be. GitLab publishes its own, which are Product 50%, Risk 25%, Outcomes 10%, Engagement 10% and Voice of customer 5%. Treat any set of weights as a starting guess and test it against your past renewals.

### What is a good customer health score?

It depends on your bands. In GitLab's published setup, Green is 75 to 100, Yellow 50 to 74 and Red 0 to 49. No public benchmark defines a good score across companies.

### Does a customer health score predict churn?

No public study with a named sample shows that it does, or how accurately. In the illustrative back-test above, built on 200 invented accounts, Red accounts renewed at 45.0% (95% interval 25.8% to 65.8%) against 83.5% overall, yet the Red band caught only 11 of 33 churned accounts. Test your own score before claiming anything.

### What is a customer health scorecard?

It's the configuration behind the score, which covers the measures, their groups, the weights, the grading scheme and the rules for setting each measure. Gainsight defines a scorecard as a collection of measures and measure groups.

### Can you build a health score without product usage data?

Yes. A 2019 Gainsight post describes an on-premise business scoring on CSM score, partner score, finance metrics, support cases, product requests, product status and software version, and a consumption business using credit drawdown as a stand-in for usage.

### How often should a health score update?

A health score should update as often as its inputs change, and Gainsight snapshots scores daily by default. Hand-set measures need a staleness rule. GitLab, for one, flags CSM sentiment as stale after 90 days and drops it after 120.

### Do you need software like Gainsight to run a health score?

No. The weighted average runs in a spreadsheet or in CRM fields. A platform adds automatic rules, daily history and tasks triggered by band changes, which matter once manual updates start slipping.

## Next move

Pull last year's renewals, rebuild your score as of 90 days before each one, and count how many churned accounts each band caught. If the answer is awkward, that's the most useful thing the score has told you so far.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=batchb-bb-r09) · [Or book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=batchb-bb-r09)

[Start with a free one-hour consultation, then book **lowob** READ](https://lowob.com/contact/?offer=read&source=batchb-bb-r09) (2 to 3 weeks, from $2,000) to audit your score, weights and back-test, or [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse&source=batchb-bb-r09) to connect the tools that feed it. Mapping the rest of your stack? Try the free [stack builder](https://lowob.com/synapse/stack/).

Building a tool that belongs here? [Suggest it for review](mailto:chris@lowob.com?subject=Tool%20review).

## Sources

- [Gainsight: Scorecards overview](https://support.gainsight.com/Gainsight_NXT/05Scorecards/01About/Scorecards_Overview)
- [Gainsight: Calculation of group scores and overall scores](https://support.gainsight.com/gainsight_nxt/05Scorecards/02Admin_Guides/Calculation_of_Group_Scores_and_Overall_Scores)
- [Gainsight: Measure weights in scorecards](https://support.gainsight.com/Gainsight_NXT/05Scorecards/02Admin_Guides/Measure_Weights_in_Scorecards)
- [Gainsight: Scorecard FAQs](https://support.gainsight.com/gainsight_nxt/05Scorecards/FAQs/Scorecard_FAQs)
- [Gainsight: Staircase AI health score](https://support.gainsight.com/Staircase_AI/Configurations/Staircase_AI_Health_Score)
- [Gainsight blog: 3 ways to structure your customer health score, no usage data required (March 20, 2019)](https://www.gainsight.com/blog/3-ways-to-structure-your-customer-health-score-no-usage-data-required/)
- [HubSpot Knowledge Base: Customize a health score in the customer success workspace (updated June 15, 2026)](https://knowledge.hubspot.com/help-desk/customize-a-health-score-in-the-customer-success-workspace)
- [GitLab Handbook: Customer health scoring (modified September 24, 2026)](https://handbook.gitlab.com/handbook/customer-success/customer-health-scoring/)
- [GitLab Handbook: Use case adoption and usage scoring (modified September 24, 2026)](https://handbook.gitlab.com/handbook/customer-success/product-usage-data/use-case-adoption/)
- [SaaS Capital: 2025 B2B SaaS retention benchmarks (September 18, 2025)](https://www.saas-capital.com/research/saas-retention-benchmarks-for-private-b2b-companies/)
- [SaaS Capital: 2025 B2B SaaS Retention Benchmarks, full report (PDF)](https://www.saas-capital.com/wp-content/uploads/2025/09/RB32WS1-2025-B2B-SaaS-Retention-Benchmarks.pdf)
- [Gartner: Survey shows 95% of chief sales officers expect higher growth from key accounts (October 26, 2021)](https://www.gartner.com/en/newsroom/press-releases/gartner-survey-shows-95--of-chief-sales-officers-expect-higher-g)

Last checked December 13, 2026. The GitLab, Staircase AI and SaaS Capital pages were rechecked December 23, 2026. Written by **lowob** RESEARCH.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Customer Health Score: Formula, Weights and an Example. **lowob**. Published September 18, 2026, updated December 23, 2026. [https://lowob.com/research/what-is-customer-health-scoring/](https://lowob.com/research/what-is-customer-health-scoring/)

BibTeX

```
@online{lowob2026whatiscustomerhealthscoring,
  author  = {{lowob RESEARCH}},
  title   = {Customer Health Score: Formula, Weights and an Example},
  year    = {2026},
  publisher = {lowob RESEARCH},
  url     = {https://lowob.com/research/what-is-customer-health-scoring/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected how Staircase AI's lifecycle modifiers decay, noted the gaps in GitLab's published support-ticket thresholds and updated the date on GitLab's usage page.
- December 13, 2026: Retention context corrected: the 101% NRR and 91% GRR medians could not be found in SaaS Capital's text and were replaced with its published $25,000 to $50,000 ACV band (median NRR 102%, top quartile 111%, bottom quartile 97%). The ~101% and ~90% figures belong to the KeyBanc and Sapphire Ventures survey (October 2024).
- December 13, 2026: Rebuilt around the formula and a fully scored account. Retitled from "Build a Score That Predicts Churn" because no public evidence was found that health scores predict churn. Added Gainsight's documented formula and example, HubSpot's points design, GitLab's group weights, thresholds, override and staleness rules, a missing-data example, a 12-month account, an illustrative back-test with intervals, a scorecard section and three charts. Removed the Reichheld profit figure, which its source does not support with data. Added the sample size to the Gartner survey and replaced an unsourced retention claim with SaaS Capital's 2025 medians. Corrected the weights rule (each set totals at most 100%) and the grading-scheme description, and removed a table column that attributed wording to GitLab.
- November 28, 2026: Added a worked weighted-score example, scales and bands with GitLab's published thresholds, the three ways to set a measure, a play for each color, common failure modes, a spreadsheet-versus-software comparison and four more common questions.
- November 17, 2026: Updated.
- September 18, 2026: First published.
