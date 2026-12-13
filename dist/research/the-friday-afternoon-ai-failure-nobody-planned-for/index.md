# The Friday Afternoon AI Failure Nobody Planned For

*By [Chris Wells](https://lowob.com/about/#chris) · Published 3 December 2026 · 4-minute read · AI*


The vendor is back online. Thirty tickets are still waiting, and some wrong drafts may already have gone out. The incident is over when the business has accounted for the work. A green status light only says the system is running.

**IN SHORT:** Plan the fallback before an AI workflow fails. Stop anything that could do damage, confirm what was affected, and restart only when the known failure and normal work both pass review.

**If you already know this:** recovery speed depends on the surplus. Total capacity matters less. If restored handling barely beats arrivals, a small backlog can take most of an evening to clear.

The status page turns green on Friday at five. Support still has thirty more tickets than it can handle right away, and doesn't know which drafts reached customers. Recovery starts with the business queue once the service is back.

## Keep containment, backlog and recovery separate

Decide who can stop publishing or other affected actions, and name the manual route for the work. Keep approved request references, output status and evidence of what reached customers. Separate confirmed impact from what nobody has reviewed yet. If drafts already went out, give someone the job of checking them and handling corrections under company procedures. The incident log should record decisions and status as they happened, rather than rewriting the story afterward. [US National Institute of Standards and Technology SP 800-61 Revision 3](https://csrc.nist.gov/pubs/sp/800/61/r3/final)

| Illustrative support recovery | Tickets per hour |
|---|---:|
| Incoming workload | 60 |
| Manual handling during downtime | 45 |
| Shortfall during outage | 15 |
| Restored total capacity | 75 |
| Net capacity to clear backlog | 15 |

![At 60 arrivals per hour and 45 handled manually, a two-hour outage adds 30 tickets. Restored 75-per-hour capacity clears fifteen per hour above arrivals.](/assets/research/dec26/the-friday-afternoon-ai-failure-nobody-planned-for-1.svg)

*Chart: **lowob** RESEARCH. Source: illustrative worked example (not client data).* [Link to this chart](#figure-1)

Two hours at a shortfall of fifteen tickets an hour builds a thirty-ticket backlog, assuming steady arrivals and available staff. Once recovered, clearing fifteen tickets an hour more than arrive would clear it in two hours under this model. Don't promise that before you've checked the real workload, the urgent cases and the cover left outside business hours.

## Restart on evidence people can inspect

Find the first wrong result you can see, and the smallest approved test that reproduces it without touching customers. Rerun a typical case and an exception for each part you restart. Check authorization and side effects, because replaying uncertain work can repeat actions. Restore service in steps where it makes sense, and record who can stop it again. Make sure people know whether to use the assistant, hand off by hand or wait for an update.

## Review the operating cost afterward

Include delayed service, manual recovery, repeated work and decisions made on wrong outputs. Follow the incident through to the affected business records. If the first alert came from a customer, find an earlier signal you could measure and give it an owner. Review fallback staffing while the details are fresh. A written recovery exercise can turn up missing authority and contact details before the next Friday outage. [**lowob** commercial decision records](https://lowob.com/research/the-commercial-decisions-worth-recording/)

## Price the first hour of a slow restart

If restored handling only reaches 65 tickets an hour while sixty arrive, the same thirty-ticket backlog takes six hours in steady conditions. Tell the queue owner which urgent cases can jump ahead and which actions have to stay on hold. Keep staff availability and customer notices in the plan. A recovery estimate based on a normal weekday can be impossible on a Friday evening. Don't count a request as recovered just because it left the failed queue.

Give the person restarting the workflow a clear acceptance record. Show which known failure was tested, which downstream actions were checked and what's still manual. If earlier drafts may have reached users, reconcile and correct those records under the right procedures. Review Monday's service results alongside the system status. A system can be running again while the business still has late or wrong work to put right.

## What we'd do

We'd plan the manual fallback before the workflow fails, because Friday afternoon is a bad time to design one.

1. **Name who can stop affected outputs** and the manual route.
2. **Record what reached customers** and what didn't.
3. **Restart only on evidence people can inspect.**
4. **Check who staffs the fallback** and how affected customers are made whole.

## Common questions

### Does service health mean the incident is closed?

It establishes one part of recovery. Close once business impact, backlogs and affected outputs have an accountable disposition.

### What should the fallback plan include?

Who can stop the affected outputs, the manual route, who staffs it, how you record what reached customers and how affected customers are made whole. Write it before the first failure.

### When is it safe to restart?

When the known failure and a sample of normal work both pass review, and the backlog has a plan. Restored capacity has to beat incoming work by enough to clear the queue.

## Related research

- [The Ten Commercial Decisions Worth Recording](https://lowob.com/research/the-commercial-decisions-worth-recording/)
- [The Automation Incident Log Nobody Wants Until Something Breaks](https://lowob.com/research/the-automation-incident-log-nobody-wants-until-something-breaks/)
- [Your Team Has AI. Does It Have More Time?](https://lowob.com/research/your-team-has-ai-does-it-have-more-time/)
- [Your AI Assistant Stopped Working. Where Do You Look First?](https://lowob.com/research/your-ai-assistant-stopped-working-where-do-you-look-first/)

## Next move

Check who can staff the fallback and when the customers affected by the incident will be made whole.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=dec26-088)

Starts with a stack audit.

[Or start with a commercial audit: **lowob** READ →](https://lowob.com/the-read/)

## Sources and notes

- [US National Institute of Standards and Technology SP 800-61 Revision 3](https://csrc.nist.gov/pubs/sp/800/61/r3/final)
- Worked examples, tables and charts marked illustrative are composites built for this article. They are not client data.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

Cite as: Wells, C. (2026). The Friday Afternoon AI Failure Nobody Planned For. **lowob** RESEARCH. Published 3 December 2026. https://lowob.com/research/the-friday-afternoon-ai-failure-nobody-planned-for/

```bibtex
@online{lowob2026thefridayafternoonaifailurenobodyplanned,
  author  = {Wells, Chris},
  title   = {The Friday Afternoon AI Failure Nobody Planned For},
  organization = {lowob},
  date    = {2026-12-03},
  urldate = {2026-12-03},
  url     = {https://lowob.com/research/the-friday-afternoon-ai-failure-nobody-planned-for/}
}
```

Each chart has its own link (for example https://lowob.com/research/the-friday-afternoon-ai-failure-nobody-planned-for/#figure-1). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- 3 December 2026: First published.
