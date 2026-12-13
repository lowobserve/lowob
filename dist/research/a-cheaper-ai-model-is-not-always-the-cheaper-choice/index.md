# When a Cheaper AI Model Costs More

*By [Chris Wells](https://lowob.com/about/#chris) · Published 30 November 2026 · 4-minute read · AI*


The cheaper model can put a bigger repair bill on someone else's desk. Count the job when it's accepted, and ask which kinds of work still make sense on each route.

**IN SHORT:** Compare models on the total cost of an accepted result. Include retries and repairs, then check that each route meets your speed, coverage and safety requirements on the same work.

**If you already know this:** there's a crossover repair cost where the ranking flips. Below it one model is cheaper, above it the other. Work it out for your own case mix rather than trusting headline unit prices.

The candidate model halves the cost of the first pass. A week later, reviewers have spent longer fixing its output than the buyer saved on inference (the cost of running the AI each time it answers). The cheaper unit bought harder work further down the line.

| Illustrative paired task panel | Model A | Model B |
|---|---:|---:|
| Requests | 500 | 500 |
| Initial model cost | $100 | $200 |
| Cases requiring repair | 100 | 30 |
| Repair cost at $2 each | $200 | $60 |
| Included total | $300 | $260 |

![Model A costs $100 up front and $300 after repairs. Model B costs $200 up front and $260 after repairs.](/assets/research/dec26/a-cheaper-ai-model-is-not-always-the-cheaper-choice-1.svg)

*Chart: **lowob** RESEARCH. Source: illustrative worked example (not client data).* [Link to this chart](#figure-1)

If every repair succeeds, cost per accepted result is $0.60 against $0.52. If repairs fail, record the accepted count and the remaining costs. For a shared repair cost, the price where the two cross is $100 divided by 70 extra repairs on A, or about $1.43. Above that repair cost, B has the lower modeled total spend for this mix of cases. Below it, A does. That's a comparison under stated conditions. It doesn't rank models across unrelated tasks.

## Test the cases that drive the difference

Pick a representative test set and give both models the same inputs, evaluation and deadlines. Flag urgent tasks and serious errors separately from style issues. A cheaper route can work where it meets the same acceptance and speed rules. One severe failure can rule it out of a route, however good the averages look. Count failed attempts and staff review in the cost, and watch for unresolved work that lands somewhere else. [**lowob** research on model routing](https://lowob.com/research/what-is-model-routing/) · [OpenTelemetry traces](https://opentelemetry.io/docs/concepts/signals/traces/)

## Confirm the operating result before you change the default

Check subscription, storage and tool costs where they differ in ways that matter. Repeat the comparison on a held-out set and review the hard cases at realistic volume. Keep results by task type in the decision, so a model approved for routine work doesn't end up handling a workflow it hasn't passed. Say who can change the routing and how the team will find out if quality slips.

Look at the examples that only passed after repair. The cost gap could change if senior reviewers take longer than the logs show, or if the cheaper model can be kept away from expensive cases without more policy violations. Selective routing is its own proposal with its own comparison. Use evidence from running the real workflow. Two unit prices can't predict the result.

## Decide whether to switch one type of work instead of the whole queue

Keep the paired results by task type. Model A might be excellent on routine records and poor on ambiguous ones. A selective route can save money if the system can tell the difference before acting, and the extra routing cost is worth it. Compare its full result with the fixed route on a representative set. Include cases that go through both models, staff repair and time to an accepted result.

The $1.43 crossover assumes one shared repair price and the same number of cases. If a failure only Model A makes needs a specialist, the two routes have different repair costs. Confirm severity before you trust a blended rate. Test a controlled change with approved work, keep the decision reversible and give reviewers a clear way to reject a poor result. A good route earns a small part of the workflow first, and only expands when the evidence holds at normal volume.

## What we'd do

We'd compare models on the cost of an accepted result, because a cheap model that needs repair can cost more.

1. **Give both models the same test set** and deadlines.
2. **Count failed attempts and staff review** in the cost.
3. **Flag serious errors** apart from style issues.
4. **Switch one task type** before changing the default route.

## Common questions

### Does the lower-cost model ever win?

Yes. Compare the same accepted work and use lower-cost routes where requirements are met and the expected review burden is supported.

### How do we test models fairly?

Give both the same test set, deadlines and acceptance rule, and count failed attempts and review time in the cost. Flag serious errors apart from style issues.

### Should we switch everything at once?

No. Move one task type first and confirm the operating result before changing the default route. Different task types can favor different models.

## Related research

- [What Is Model Routing?](https://lowob.com/research/what-is-model-routing/)
- [The Model Gateway Economics Spreadsheet](https://lowob.com/research/the-model-gateway-economics-spreadsheet/)
- [How Do You Know if Your AI Employee Is Doing a Good Job?](https://lowob.com/research/how-do-you-know-if-your-ai-employee-is-doing-a-good-job/)
- [Agent Evaluation With Twenty Real Commercial Tasks](https://lowob.com/research/agent-evaluation-with-twenty-real-commercial-tasks/)

## Next move

Review the model that needed most repair on the case class causing it before replacing the default route.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=dec26-079)

Starts with a stack audit.

[Or start with a commercial audit: **lowob** READ →](https://lowob.com/the-read/)

## Sources and notes

- [OpenTelemetry traces](https://opentelemetry.io/docs/concepts/signals/traces/)
- Worked examples, tables and charts marked illustrative are composites built for this article. They are not client data.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

Cite as: Wells, C. (2026). When a Cheaper AI Model Costs More. **lowob** RESEARCH. Published 30 November 2026. https://lowob.com/research/a-cheaper-ai-model-is-not-always-the-cheaper-choice/

```bibtex
@online{lowob2026acheaperaimodelisnotalwaysthecheaperchoi,
  author  = {Wells, Chris},
  title   = {When a Cheaper AI Model Costs More},
  organization = {lowob},
  date    = {2026-11-30},
  urldate = {2026-11-30},
  url     = {https://lowob.com/research/a-cheaper-ai-model-is-not-always-the-cheaper-choice/}
}
```

Each chart has its own link (for example https://lowob.com/research/a-cheaper-ai-model-is-not-always-the-cheaper-choice/#figure-1). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- 30 November 2026: First published.
