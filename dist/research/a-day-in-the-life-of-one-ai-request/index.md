# A Day in the Life of One AI Request

*By [Chris Wells](https://lowob.com/about/#chris) · Published 1 December 2026 · 4-minute read · AI*


Three seconds feels long when you're waiting. A trace can show whether the model, the retrieval or a required check used that time. Follow one request all the way back to the source it relied on.

**IN SHORT:** Follow one AI request as a series of steps you can observe. Record who owns each handoff, what evidence was used and where time went, without exposing sensitive content.

**If you already know this:** steps that run at the same time overlap. Adding their durations overstates how long the user waited, and cutting a slow-looking step that isn't on the critical path changes nothing for the user.

An account manager asks a simple question before a renewal call. Three seconds later the assistant answers with a number and no obvious date. Speed and where the number came from travel along the same path. The owner needs to find the step that used the time, and the evidence that made the answer usable.

| Illustrative sequential span | Latency |
|---|---:|
| Identity and routing | 200 ms |
| Retrieval | 500 ms |
| Generation | 1,200 ms |
| Validation | 700 ms |
| Rendering | 400 ms |
| Total observed sequential time | 3,000 ms |

![The illustrative request spends 200 ms on identity, 500 ms on retrieval, 1,200 ms on generation, 700 ms on validation and 400 ms on rendering.](/assets/research/dec26/a-day-in-the-life-of-one-ai-request-1.svg)

*Chart: **lowob** RESEARCH. Source: illustrative worked example (not client data).* [Link to this chart](#figure-1)

## Tell elapsed time apart from a sum of steps

A span is one unit of work in a trace. A correlation ID links those units across components. The worked case runs in sequence, so the measured durations add up to three seconds. Calls that run at the same time can overlap. A cache lookup and a database lookup might both do work while the time the user waits reflects only the slower one plus the steps around it. Look at start and end times before using a total to pick something to speed up. [OpenTelemetry traces](https://opentelemetry.io/docs/concepts/signals/traces/)

## Record the evidence at each handoff

Identity works out what the requester is allowed to see. Retrieval records which versioned sources were picked. Generation records the route and the relevant request details. Validation checks the result against its business rule. If a renewal value goes beyond the facts supplied, the output can give a narrower answer or flag the gap. Keep customer content, credentials and unnecessary personal data out of the shared trace. Use references with access controls, and decide which details you're allowed to keep. The generative AI conventions from OpenTelemetry (an open standard for recording how software requests move between systems) give specific span and attribute guidance, with notes on how stable each part is. Check the version you implement. [OpenTelemetry GenAI semantic conventions](https://opentelemetry.io/docs/specs/semconv/gen-ai/)

## Make traces useful to the owner

Show one request that worked and one that failed. Compare timings for the same type of task before you change routing. If validation takes 700 ms because a scope or permission check is doing required work, any speed-up has to keep that check. A source ID with a timestamp also gives the account owner a way to chase down a stale number without asking an engineer to read raw logs.

## Read the trace like a business receipt

Start with the request, the intended role and the source period. If two retrieval steps run at the same time, keep their start and end times. Adding both durations can overstate the wait, even though both were billed work. A team can remove a slow-looking step and find the user sees no improvement, because that step wasn't on the critical path. Say what the trace measures. In the sequential example, generation and validation together take 1,900 of 3,000 milliseconds. That doesn't make either one a good thing to cut before you've looked at the work it does.

For a questionable renewal figure, follow the references to whoever owns the number. Keep IDs and approved references in ordinary telemetry, and reserve sensitive content for evidence with proper access controls. OpenTelemetry specifically warns that telemetry can capture sensitive information by accident. Review what your instrumented workflow sends out before you widen access to troubleshooting data. [OpenTelemetry on handling sensitive data](https://opentelemetry.io/docs/security/handling-sensitive-data/)

## What we'd do

We'd follow one request end to end before trying to speed anything up, because waiting time and working time aren't the same.

1. **List each step,** who owns it and its start and end times.
2. **Mark steps that overlap** so you don't add them twice.
3. **Record the evidence used** at each handoff.
4. **Fix the slowest step the user waits on.**

## Common questions

### Do you need to record every input and output?

No. Store information justified by the diagnostic task, with approved access and retention. Many problems can be traced using identities, status and versioned references.

### Which step should we speed up first?

The slowest step the user actually waits on. Steps that run alongside others may look slow, but cutting them doesn't shorten the wait.

### Who should own each step?

The team that can change it. Name an owner for every handoff, so a slow or failed step has someone responsible for fixing it.

## Related research

- [Your AI Assistant Stopped Working. Where Do You Look First?](https://lowob.com/research/your-ai-assistant-stopped-working-where-do-you-look-first/)
- [The Integration Audit That Finds the Broken Handoff](https://lowob.com/research/the-integration-audit-that-finds-the-broken-handoff/)
- [The Model Gateway Economics Spreadsheet](https://lowob.com/research/the-model-gateway-economics-spreadsheet/)

## Next move

Mark which spans overlap and distinguish a slow operation from the time the person waited.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=dec26-082)

Starts with a stack audit.

[Or start with a commercial audit: **lowob** READ →](https://lowob.com/the-read/)

## Sources and notes

- [OpenTelemetry traces](https://opentelemetry.io/docs/concepts/signals/traces/)
- [OpenTelemetry GenAI semantic conventions](https://opentelemetry.io/docs/specs/semconv/gen-ai/)
- [OpenTelemetry on handling sensitive data](https://opentelemetry.io/docs/security/handling-sensitive-data/)
- Worked examples, tables and charts marked illustrative are composites built for this article. They are not client data.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

Cite as: Wells, C. (2026). A Day in the Life of One AI Request. **lowob** RESEARCH. Published 1 December 2026. https://lowob.com/research/a-day-in-the-life-of-one-ai-request/

```bibtex
@online{lowob2026adayinthelifeofoneairequest,
  author  = {Wells, Chris},
  title   = {A Day in the Life of One AI Request},
  organization = {lowob},
  date    = {2026-12-01},
  urldate = {2026-12-01},
  url     = {https://lowob.com/research/a-day-in-the-life-of-one-ai-request/}
}
```

Each chart has its own link (for example https://lowob.com/research/a-day-in-the-life-of-one-ai-request/#figure-1). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- 1 December 2026: First published.
