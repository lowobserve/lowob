# A Day in the Life of One AI Request

Source: https://lowob.com/research/a-day-in-the-life-of-one-ai-request/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-01
Updated: 2026-12-23
Function: Synapse

> Summary: Follow one AI request from login to answer. Note each step's owner, evidence and time, and keep the permission checks in place when you speed the request up.

**In short:** Follow one AI request as a series of steps you can observe. Record who owns each handoff, what evidence was used and where time went, without exposing sensitive content.

Three seconds feels long when you're waiting, and a trace can show whether the model, the retrieval or a required check used that time. So follow one request all the way back to the source it relied on.

**If you already know this:** steps that run at the same time overlap, so adding their durations overstates how long the user waited, and cutting a slow-looking step that isn't on the critical path changes nothing for the user.

An account manager asks a simple question before a renewal call, and three seconds later the assistant answers with a number and no obvious date. Speed and where the number came from travel along the same path, so the owner needs to find both the step that used the time and the evidence that made the answer usable.

| Illustrative sequential span | Latency |
| --- | --- |
| Identity and routing | 200 ms |
| Retrieval | 500 ms |
| Generation | 1,200 ms |
| Validation | 700 ms |
| Rendering | 400 ms |
| Total observed sequential time | 3,000 ms |

![The illustrative request spends 200 ms on identity, 500 ms on retrieval, 1,200 ms on generation, 700 ms on validation and 400 ms on rendering.](https://lowob.com/assets/research/dec26/a-day-in-the-life-of-one-ai-request-1.svg)

*Chart:* ***lowob*** *RESEARCH. Source: illustrative worked example (not client data).*

## Tell elapsed time apart from a sum of steps

A span is one unit of work in a trace, and a correlation ID links those units across components. The worked case runs in sequence, so the measured durations add up to three seconds. Calls that run at the same time can overlap, though. A cache lookup and a database lookup might both do work while the time the user waits reflects only the slower one plus the steps around it. So look at start and end times before you use a total to pick something to speed up. [OpenTelemetry traces](https://opentelemetry.io/docs/concepts/signals/traces/)

**What overlap does to the numbers.** Say the 500 ms of retrieval in the table is two lookups running at the same time, one taking 500 ms and the other 300 ms. Add up every step and you get 3,300 ms, but the person still waited 3,000. If you cut the shorter lookup from 300 ms to 100, nobody notices, because the longer one is still running. If you cut the longer one from 500 ms to 200, the wait drops to 2,800 ms and not 2,700, because now the 300 ms lookup is the one holding things up. So before you spend a week on a step, check what would be slowest once it's faster.

## Record the evidence at each handoff

At each handoff something should get recorded. Identity works out what the requester is allowed to see, retrieval records which versioned sources were picked, and generation records the route and the relevant request details. Validation checks the result against its business rule, and if a renewal value goes beyond the facts supplied, the output can give a narrower answer or flag the gap. Keep customer content, credentials and unnecessary personal data out of the shared trace. Use references with access controls, and decide which details you're allowed to keep. The generative AI conventions from OpenTelemetry (an open standard for recording how software requests move between systems) give specific span and attribute guidance. They now live in their own repository, and they were still at Development status when [**lowob** checked in December 2026](https://lowob.com/research/opentelemetry-genai-migration-checklist/), so check the version you implement. [OpenTelemetry GenAI semantic conventions](https://github.com/open-telemetry/semantic-conventions-genai)

## Make traces useful to the owner

Show one request that worked and one that failed. Compare timings for the same type of task before you change routing. If validation takes 700 ms because a scope or permission check is doing required work, any speed-up has to keep that check. A source ID with a timestamp also gives the account owner a way to chase down a stale number without asking an engineer to read raw logs.

## Read the trace like a business receipt

Start with the request, the intended role and the source period. If two retrieval steps run at the same time, keep their start and end times, because adding both durations can overstate the wait even though both were billed work. A team can remove a slow-looking step and find the user sees no improvement, since that step wasn't on the critical path. Say what the trace measures. In the sequential example, generation and validation together take 1,900 of 3,000 milliseconds, but that doesn't make either one a good thing to cut before you've looked at the work it does.

For a questionable renewal figure, follow the references to whoever owns the number. Keep IDs and approved references in ordinary telemetry, and reserve sensitive content for evidence with proper access controls. OpenTelemetry specifically warns that telemetry can capture sensitive information by accident. Review what your instrumented workflow sends out before you widen access to troubleshooting data. [OpenTelemetry on handling sensitive data](https://opentelemetry.io/docs/security/handling-sensitive-data/)

## What lowob would do

**lowob** would follow one request end to end before trying to speed anything up, because waiting time and working time aren't the same.

1. **List each step,** who owns it and its start and end times.
2. **Mark steps that overlap** so you don't add them twice.
3. **Record the evidence used** at each handoff.
4. **Fix the slowest step the user waits on,** and keep any scope or permission check it does.

## Common questions

### Do you need to record every input and output?

No. Store what the diagnostic task justifies, with approved access and retention. You can trace many problems using identities, status and versioned references.

### Which step should we speed up first?

Start with the slowest step the user actually waits on, once you've checked that the time isn't being spent on a permission check or other work you need. Steps that run alongside others may look slow, but cutting them often doesn't shorten the wait.

### Who should own each step?

The team that can change it. Name an owner for every handoff, so when a step is slow or fails, someone's responsible for fixing it.

## Sources and notes

- [OpenTelemetry traces](https://opentelemetry.io/docs/concepts/signals/traces/)
- [OpenTelemetry GenAI semantic conventions](https://github.com/open-telemetry/semantic-conventions-genai)
- [OpenTelemetry on handling sensitive data](https://opentelemetry.io/docs/security/handling-sensitive-data/)
- Worked examples, tables and charts marked illustrative are composites built for this article. They are not client data.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). A Day in the Life of One AI Request. **lowob**. Published December 1, 2026, updated December 23, 2026. [https://lowob.com/research/a-day-in-the-life-of-one-ai-request/](https://lowob.com/research/a-day-in-the-life-of-one-ai-request/)

BibTeX

```
@online{lowob2026adayinthelifeofoneairequ,
  author  = {{lowob RESEARCH}},
  title   = {A Day in the Life of One AI Request},
  organization = {lowob},
  date    = {2026-12-01},
  url     = {https://lowob.com/research/a-day-in-the-life-of-one-ai-request/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added a worked example of what overlapping steps do to the time a person waits.
- December 23, 2026: Updated the OpenTelemetry link, because its generative AI conventions moved to their own repository, and added their current status.
- Dec 1, 2026: First published.

## Next move

Mark which spans overlap and distinguish a slow operation from the time the person waited.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=dec26-082) · [Or start with a commercial audit: **lowob** READ →](https://lowob.com/the-read/)
