# The Model Gateway Economics Spreadsheet

Source: https://lowob.com/research/the-model-gateway-economics-spreadsheet/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-15
Updated: 2026-12-23
Function: Synapse

> Summary: A cheaper AI route can cost more once someone fixes its output. Compare routes on cost per accepted task, with review time included.

**In short:** Compare model gateways on cost per accepted task, speed, coverage and the failures you won't tolerate, and keep routing, fallbacks, retries and human review in the same worksheet. In the illustrative example below, the route with the smaller API bill ends up at $0.45 per accepted task against $0.33 for the other one, because more of its work needs review and less of it gets accepted.

The cheaper request can turn into the more expensive job once a reviewer has fixed it. Budget for the finished workflow, and keep retries, slow cases and repair costs in plain view.

**If you already know this:** price per request can fall while the bill rises, because harder cases slide into fallbacks and review. Split the panel by task type before you trust any average.

Say a finance director sees a lower request price in a gateway proposal, but the workflow team knows some document classifications need a second model or a human reviewer to reach acceptable quality. The new route can keep routine work cheap, yet the total bill can still rise if harder cases move into the fallbacks. A worksheet priced only by API calls (an API is a connection that lets software pull data from another system) can't show which result the business is paying for.

## Put one complete workflow on each row

Use one task ID even when several requests go into the result. Record the task type, first route, fallback, time taken, metered cost, review time, whether it was accepted and how serious any failure was. Run both routes on the same task panel with the same acceptance rule. If a human repair brings a result up to standard, say whether your accepted count includes it, and charge the repair to that route. Count unresolved attempts as outcomes that cost money.

| Illustrative workload | Fixed route | Candidate route |
| --- | --- | --- |
| Comparable tasks attempted | 1,000 | 1,000 |
| Accepted under common quality rule | 900 | 600 |
| API and routing costs | $300 | $180 |
| Additional review cost in model | $0 | $90 |
| Included cost per accepted task | $0.33 | $0.45 |

![The fixed route costs about 33 cents per accepted task. The candidate appears to cost 30 cents before review and rises to 45 cents after review.](https://lowob.com/assets/research/dec26/the-model-gateway-economics-spreadsheet-1.svg)

*Chart:* ***lowob*** *RESEARCH. Source: illustrative worked example (not client data).*

The fixed route costs about 33 cents per accepted task. The candidate looks like 30 cents per accepted task before extra review, but add $90 of review and it rises to 45 cents. For the candidate to match the fixed route on this cost basis while handling 600 accepted items, its total budget is $200, which leaves just $20 of room for extra review. Or, if it keeps spending $270, it needs 810 accepted tasks instead of 600 to match. A lower acceptance rate can also cost the business more than the worksheet shows, if unresolved work has to move to another team.

## Test the mix of work that could change the answer

Split the table into routine classifications, ambiguous records and exceptions that trigger an approved fallback. Look at the slowest cases in each group and the share that hits any time limit. One average can hide a slow group the product depends on. Count savings from cached answers only where the workload and retention rules make caching available. When you model a change in traffic, price how more ambiguous tasks change review time, and how more fallbacks change speed and spend.

Track how much demand the route can handle without loosening any hard requirement. A cheap route can help with routine work if it passes evaluation there. Keep tasks that fail confidentiality, required review or quality limits under a separate policy. Before you switch live work over, compare performance on a held-out set and, where it makes sense, in a shadow run or a capped trial. The held-out set and the shadow run let you measure the new route before anyone relies on its output, and the cap limits the damage if the trial goes badly.

## Check real bills against the worksheet

Tag cost records by business workflow, and include platform subscriptions, gateway charges and any fees in the view you've chosen. Keep unallocated costs visible until their owner can reconcile them. Use the vendor's current price list, not a model price you remember. [OpenTelemetry traces](https://opentelemetry.io/docs/concepts/signals/traces/) can keep routing and fallback details next to metering and timing, and if a vendor bills in credits, [**lowob**'s comparison of AI credit prices](https://lowob.com/research/ai-credits-explained/) helps you turn those into dollars.

## What lowob would do

**lowob** would compare gateways on the cost of an accepted task, because the cheapest request can become the most expensive result.

1. **Put one whole workflow on each row,** with retries, fallbacks and review time.
2. **Run both routes on the same task panel** and acceptance rule.
3. **Split the results by task type** and look at the slowest cases.
4. **Check real bills against the sheet every month.** Use the vendor's current published prices.

## Common questions

### When does cheaper inference justify a route change?

Cheaper inference justifies a route change when the same task class clears your evaluation and latency requirements and also brings down the total cost per acceptable result, fallback and review included.

### How big should the test panel be?

Big enough to include every task type that could change the answer, hard cases especially. A panel of easy tasks makes every route look cheap.

### How often should we rerun the comparison?

Rerun it when a vendor changes prices or models, and in any case every month against real bills, using the vendor's current price sheets.

## Sources and notes

- [OpenTelemetry traces](https://opentelemetry.io/docs/concepts/signals/traces/)
- Worked examples, tables and charts marked illustrative are composites built for this article. They are not client data.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). The Model Gateway Economics Spreadsheet. **lowob**. Published November 15, 2026, updated December 23, 2026. [https://lowob.com/research/the-model-gateway-economics-spreadsheet/](https://lowob.com/research/the-model-gateway-economics-spreadsheet/)

BibTeX

```
@online{lowob2026themodelgatewayeconomics,
  author  = {{lowob RESEARCH}},
  title   = {The Model Gateway Economics Spreadsheet},
  organization = {lowob},
  date    = {2026-11-15},
  url     = {https://lowob.com/research/the-model-gateway-economics-spreadsheet/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected what a shadow run and a capped trial protect, and added the acceptance rate the cheaper route would need to break even.
- Nov 15, 2026: First published.

## Next move

Ask what the cheaper route costs once the reviewer has turned the output into accepted work.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=dec26-036) · [Or start with a commercial audit: **lowob** READ →](https://lowob.com/the-read/)
