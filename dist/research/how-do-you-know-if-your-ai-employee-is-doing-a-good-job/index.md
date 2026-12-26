# How Do You Know if Your AI Employee Is Doing a Good Job?

Source: https://lowob.com/research/how-do-you-know-if-your-ai-employee-is-doing-a-good-job/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-01
Updated: 2026-12-23
Function: Synapse

> Summary: Judge an AI agent on accepted work, the review it leaves and its worst mistake. A 90% pass rate can still hide a failure that ends the pilot.

**In short:** Judge an AI worker on the work that gets accepted, the review it leaves behind and the most serious failure it can produce, since a good average doesn't tell you whether it's ready to release.

Twenty-seven good answers can make a pilot look like a success, but you still need to know what the other three did, and whether anyone could catch the serious one before it reached a customer.

**If you already know this:** supervision isn't free. Three extra minutes of review on a hundred cases a day is five hours of someone's time, so figure out who's supplying it before you choose draft mode.

Say the service manager points to twenty-seven acceptable answers out of thirty, and the reviewer points to one case that should've been escalated and wasn't. Both numbers belong on the scorecard, and the missed escalation changes which work can go live.

| Illustrative first-pass review | Cases |
| --- | --- |
| Accepted | 27 |
| Rework required, low severity | 2 |
| Required escalation missed | 1 |

![The thirty-case trial had 27 accepted results, two low-severity revisions and one required escalation missed.](https://lowob.com/assets/research/dec26/how-do-you-know-if-your-ai-employee-is-doing-a-good-job-1.svg)

*Chart:* ***lowob*** *RESEARCH. Source: illustrative worked example (not client data).*

## Score the work the way the recipient sees it

Start by deciding whether the workflow produces a finished result, a useful draft or an escalation, and set the quality bar for each. For triage, staff might need the recommended destination, the evidence and the priority, and a correct message that changes a case without authority is still a failure. Keep review time, objections and correction effort next to the accepted count. Some results only become usable after manual work, so say whether your metric measures first-pass or final accepted output.

The 90% rate in the example applies to the cases you looked at, and it isn't a live rate for rare harm. Review the serious case on its own. Stop the affected part of the release, work out whether it was the data, the policy, the review step or the execution that failed, and retest that condition with approved examples. Then decide which kinds of task can go ahead under supervision and which still need a person. [US National Institute of Standards and Technology Generative AI Profile](https://doi.org/10.6028/NIST.AI.600-1)

Thirty cases is also a small sample. If those thirty were picked at random, a standard 95% range (the Wilson interval) puts the true acceptance rate anywhere from about 74% to 97%, and the rate of missed escalations anywhere from about 1% to 17%. At a hundred cases a day, one miss in thirty works out to about three a day, and the range runs from roughly one every other day to 17 a day. That's too wide to approve unsupervised work on, so use the thirty to find the kinds of failure you have, then run a bigger sample of just the cases that should be escalated before you quote a rate to anyone.

## Run the release meeting on evidence

Give whoever's approving it a packet with typical successes, known failures, reviewer workload and the conditions that are still open. Keeping the system in draft mode can keep it useful while a reviewer owns anything that matters. If it earns wider use, record the limits, the monitoring and who can pause it, and recheck acceptance and correction effort after any real change to data, model or workflow. Once teams start using it, measure the operating result, such as work completed at acceptable quality and how long people wait.

Compare it with the real alternative. If your staff already make the same mistakes by hand, look at whether a well-designed assisted workflow reduces the risk or just moves the review to someone else. The example doesn't justify lowering a mandatory escalation standard. [**lowob** commercial decision records](https://lowob.com/research/the-commercial-decisions-worth-recording/)

## Give the reviewer a real alternative to yes

Say what's allowed while an error type hasn't cleared. Draft mode can still be worth it if a trained reviewer catches the problem at a reasonable cost, but check that the reviewer sees the relevant evidence and has time to decide.

Test fixes on new examples of the same failure, plus a sample of routine work. Ask two reviewers to settle one disputed score using the written rubric, and if they disagree about what counts as a permitted escalation, tighten the rule before you read anything into a later percentage. The release owner needs the denominator (the bottom of the fraction), the severity and the operating burden together. That's what makes it possible to choose the scope, whether that's a limited approval, another test or a hold.

## What lowob would do

**lowob** would judge an AI worker on accepted work and its worst failure, since a good average can hide the miss that matters.

1. **Define a good result,** a good draft and a good escalation.
2. **Track review time and corrections** beside accepted work.
3. **Review the most serious failure on its own.**
4. **Show the approver that case** before the average score.

## Common questions

### Is a high score enough to ship?

A high score isn't enough on its own. The release owner also needs evidence that the workflow meets its critical permission and safety requirements.

### What should we measure besides accuracy?

Look at accepted work, the review time and corrections it needs, and the most serious failure it produced. Review time is a real cost, so budget the people who supply it.

### Who should approve the release?

It should be someone who's seen the worst failure case as well as the average score, and who has a real option to say no or to release it in draft mode only.

## Sources and notes

- [US National Institute of Standards and Technology Generative AI Profile](https://doi.org/10.6028/NIST.AI.600-1)
- Worked examples, tables and charts marked illustrative are composites built for this article. They are not client data.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). How Do You Know if Your AI Employee Is Doing a Good Job?. **lowob**. Published December 1, 2026, updated December 23, 2026. [https://lowob.com/research/how-do-you-know-if-your-ai-employee-is-doing-a-good-job/](https://lowob.com/research/how-do-you-know-if-your-ai-employee-is-doing-a-good-job/)

BibTeX

```
@online{lowob2026howdoyouknowifyouraiempl,
  author  = {{lowob RESEARCH}},
  title   = {How Do You Know if Your AI Employee Is Doing a Good Job?},
  organization = {lowob},
  date    = {2026-12-01},
  url     = {https://lowob.com/research/how-do-you-know-if-your-ai-employee-is-doing-a-good-job/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added how much a thirty-case trial can and can't tell you.
- Dec 1, 2026: First published.

## Next move

Put the missed escalation in front of the approval owner before you show them the average score.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=dec26-084) · [Or start with a commercial audit: **lowob** READ →](https://lowob.com/the-read/)
