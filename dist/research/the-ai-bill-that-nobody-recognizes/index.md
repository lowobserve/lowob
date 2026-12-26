# The AI Bill That Nobody Recognizes

Source: https://lowob.com/research/the-ai-bill-that-nobody-recognizes/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-27
Updated: 2026-12-23
Function: Revenue

> Summary: If your AI bill went up but finished work didn't, split the invoice into commitments, usage and retries, then match each part to the work it paid for.

**In short:** Match the AI invoice to the work it paid for, and separate reserved capacity, usage, retries and human review before you try to lower the total.

Say your AI invoice went up but the number of jobs that got done didn't. Before you cut a budget line that might still be paying for useful work, figure out which service used up the difference.

**If you already know this:** don't count review twice. If correction work is already billed in the usage line, adding internal review on top will overstate your cost per task. Trace one accepted job end to end before you trust a blended rate.

Picture close day. Finance opens the AI invoice and asks what the extra money bought, and the person who owns the workflow has the same number of finished jobs as last month. Volume stayed flat while one commitment went unused and another queue took more attempts to finish the same work.

| Illustrative invoice allocation | Amount |
| --- | --- |
| Allocated productive usage and other billed work | $1,200 |
| Unused committed capacity | $900 |
| Retry usage, separately identified | $300 |
| Billed total | $2,400 |

![$2,400 includes $1,200 in productive usage and other billed work, $900 in unused capacity and $300 in separately identified retries.](https://lowob.com/assets/research/dec26/the-ai-bill-that-nobody-recognizes-1.svg)

*Chart:* ***lowob*** *RESEARCH. Source: illustrative worked example (not client data).*

## Build the reconciliation from two records

Start with what the vendor bills, by period and currency, and mark the lines for minimum commitments, usage, overages and adjustments. Then use approved workflow records to assign usage to job type, owner and attempt. Some invoices only show one combined line, so split it only where the operating evidence supports the split, and keep anything unexplained visible. The figures above assume the three buckets reconcile without overlapping.

If the team accepted 800 finished tasks, the billed cost is $3 per accepted task. Say review and exception handling took another $480 of staff time. The full delivery cost then rises to $3.60 per accepted task. Work out both numbers on the same group of tasks. If tasks can take longer than the billing period to finish, write down how you assign the cost and when the comparison is complete. [**lowob** AI credit economics](https://lowob.com/research/ai-credits-explained/)

## Give each cost driver its own fix

If the unused commitment reflects a lasting drop in volume, review the renewal and the minimum term. If repeat calls cluster in a few kinds of work, look at why those cases fail and whether a fallback or manual route would be cheaper. Be careful with a blanket cap, which can block useful work while the contract cost stays exactly where it was. And agree who can pause a type of task, reduce assigned capacity or approve spending outside the budget.

It also helps to put the drivers in order of size. Spread over the 800 accepted tasks in the example above, the unused commitment works out to about $1.13 a task and the retries to about $0.38, so even if you got rid of every retry, the billed cost would only drop from $3 to about $2.63. The commitment is three times bigger, but you may not be able to change it until renewal. So put the renewal and notice dates in the calendar first, then work on the retries, since that's the part you can start fixing now.

When you forecast next month, show committed cost and usage on separate lines. How the vendor treats prepaid credits, renewals and overage depends on its plan and your contract. Microsoft's setup guidance, for example, describes prepaid and pay-as-you-go options and how they work together, but check your own terms in your vendor's documents. [Microsoft Copilot Credits setup](https://learn.microsoft.com/microsoft-365/copilot/usage-based-billing-copilot-credits-setup)

At the close meeting, turn the reconciliation into named changes. The person who owns the workflow can test a smaller retry allowance on repeatable cases, while procurement checks whether the commitment can be resized without losing a useful discount. Finance can set a threshold for unexplained spend and send it to the team that can investigate. Then compare results next period on the same workload and acceptance rules before you claim a saving.

## Trace one task before you trust the blended rate

Take one accepted job from an expensive category. Find the first run, the second attempt, the retrieval work and the human correction. Assign them all to the same task, and separate costs already in the invoice from costs the business paid elsewhere. If the $480 of review was internal staff time, it belongs in the full delivery view. If it was already billed in the usage line, adding it again would overstate the cost. If some billed work can't be linked to a task, show the unassigned amount and ask who can check it.

At the close, ask what the next $100 should buy. If it would buy more attempts in the same failing category, the first spend may need to go on a fix or a narrower route. If a committed block is about to expire, its unused balance and contract term are procurement's job. The FinOps Foundation describes a shift from cost per token toward the economics of business units, such as completed actions, and that only helps when you can reproduce both the denominator (the bottom of the fraction) and the costs you included. [FinOps Foundation unit economics](https://www.finops.org/framework/capabilities/unit-economics/)

## What lowob would do

**lowob** would trace the bill back to the work it paid for before cutting anything, because the line that looks wasteful may be funding the jobs that finish.

1. **Sort invoice lines into commitments, usage, overages** and adjustments.
2. **Match usage to the tasks it funded,** and keep unexplained amounts visible.
3. **Reconcile one accepted job** attempt by attempt.
4. **Name who can pause a class of task** or approve spend outside the budget.

## Common questions

### Should I divide the invoice by API requests?

Only if you want to know what a request costs. To judge the economics of the business workflow, divide agreed full costs by accepted outcomes.

### Where should the reconciliation start?

With two records: the invoice lines and the log of tasks the usage paid for. Match them, and keep anything you can't explain as its own visible line.

### Who should be able to pause spending?

A named owner for each class of task, with authority to pause it or approve spend outside the budget. An alert nobody acts on doesn't control cost.

## Sources and notes

- [Microsoft Copilot Credits setup](https://learn.microsoft.com/microsoft-365/copilot/usage-based-billing-copilot-credits-setup)
- [FinOps Foundation unit economics](https://www.finops.org/framework/capabilities/unit-economics/)
- Worked examples, tables and charts marked illustrative are composites built for this article. They are not client data.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). The AI Bill That Nobody Recognizes. **lowob**. Published November 27, 2026, updated December 23, 2026. [https://lowob.com/research/the-ai-bill-that-nobody-recognizes/](https://lowob.com/research/the-ai-bill-that-nobody-recognizes/)

BibTeX

```
@online{lowob2026theaibillthatnobodyrecog,
  author  = {{lowob RESEARCH}},
  title   = {The AI Bill That Nobody Recognizes},
  organization = {lowob},
  date    = {2026-11-27},
  url     = {https://lowob.com/research/the-ai-bill-that-nobody-recognizes/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added the cost per task of unused capacity and retries, and which one to deal with first.
- Nov 27, 2026: First published.

## Next move

Find one accepted job on the invoice line that varies the most, and reconcile every attempt it used.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=dec26-071) · [Or start with a commercial audit: **lowob** READ →](https://lowob.com/the-read/)
