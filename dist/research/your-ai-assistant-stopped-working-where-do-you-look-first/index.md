# Your AI Assistant Stopped Working. Where Do You Look First?

Source: https://lowob.com/research/your-ai-assistant-stopped-working-where-do-you-look-first/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-30
Function: Synapse

> Summary: When an AI assistant gives wrong answers, compare a bad answer with a good one and find where they split. The model is rarely the first culprit.

<section id="answer">

**In short:** Start with one failed answer and a similar answer that worked. Find the first point where the source, the permissions, the retrieved material or the generated answer goes different.

</section>

The assistant quotes a sentence that really exists. It comes from the policy you retired last week. That's enough to give the operator a concrete place to start looking.

**If you already know this:** check permissions before calling it inconsistent. Two people can rightly get different answers if they're entitled to different policies. And an old version can still be correct for a question about the past.

On Friday the support assistant points staff to the right escalation policy. On Monday it quotes the old one with total confidence. A real sentence from the wrong version is the first clue. Before anyone changes models, the team needs to find where that source got into the answer.

## Compare two requests before you change the workflow

Keep the answer, the source it cited, the time of the request and the user's role. Work from approved records, and redact data in any diagnostic summary. Compare it with the most recent successful case of the same kind. A different department may be entitled to a different policy. Check that both users were allowed to see the same source before you call it inconsistent.

| Diagnostic boundary | Check on this case |
|---|---|
| Source | Which policy version was authoritative for the question and date? |
| Access | Was the request entitled to retrieve the current version? |
| Retrieval | Which document versions were eligible, selected and passed forward? |
| Answer | Did the generated response follow the supplied evidence? |
| Delivery | Did the user see the current result or a cached response? |

![Of 100 illustrative briefs, 15 failed on stale records, ten on retrieval filters and five on unsupported output.](https://lowob.com/assets/research/dec26/your-ai-assistant-stopped-working-where-do-you-look-first-1.svg)

*Chart: **lowob** RESEARCH. Source: illustrative worked example (not client data).* [Link to this chart](#figure-1)

Gather enough evidence to confirm where they first split. If the current document was never indexed, changing the model won't fix the missing source. If the right evidence was retrieved but the answer distorted it, test the wording and answer rules against the same example. The successful request still matters, because it rules out everything that stayed the same. [OpenTelemetry trace concepts](https://opentelemetry.io/docs/concepts/signals/traces/)

## Contain the impact while you fix the cause

If a wrong policy could change decisions, point staff to the approved document while you work out the scope. In an illustrative sample of 100 account briefs, say 15 fail on stale records, ten on wrong retrieval filters and five on unsupported output. Half of the thirty failures come from stale records. Record that split and fix the boundary responsible. Before widening any filter, check whether it's enforcing a legitimate access rule.

Restore the workflow once approved test cases show the current policy can be reached, restricted information stays out of reach and the known failure is gone. Retest a case that worked before, so the fix doesn't break the rest of the workflow. Track how many real requests were affected and who'll send corrections if they're needed. [US National Institute of Standards and Technology incident response guidance](https://csrc.nist.gov/pubs/sp/800/61/r3/final)

## Follow the mistake to the people who used it

If the old document was retrieved, check which policy was in force when the request came in, and whether that user should have seen the replacement. An old version can still be right for a question about the past. The problem is that this answer claimed the wrong scope for a current task. Keep the source and filter version with the example. Find out who got the answer, and whether any case relied on it, before you move users to the approved document.

The worked sample finds thirty failed briefs across three causes. Pick a fix and retest the other categories too, beyond the visible error. If the old policy disappears but the change exposes a document that role should never see, the fix has failed. Let a named owner approve the restart based on normal answers, permission exceptions and the incident itself. Keep any unresolved effects open for customer or staff follow-up, instead of marking everything resolved because the index looks healthy.

## What **lowob** would do

Compare the failed answer with one that worked before changing anything, because the first difference usually points to the cause.

1. **Save the bad answer, its source, the time** and the user's role.
2. **Find a recent good answer** to the same kind of request.
3. **Check both users could see the same source** before calling it a bug.
4. **Tell the people who used the bad answer** while you fix it.

## Common questions

### Should you swap models first?

Start with the first observable divergence. Compare a model change only when the evidence suggests the generated result is the failing step.

### What should we record when an answer goes wrong?

The bad answer, the source it used, the time, the user's role and what they did with it. Without that record, you can't compare it with a good answer or tell who was affected.

### How do we tell a permissions issue from a bug?

Check whether both users could see the same source. If they're entitled to different material, different answers may both be correct.

## Sources and notes

- [OpenTelemetry trace concepts](https://opentelemetry.io/docs/concepts/signals/traces/)
- [US National Institute of Standards and Technology incident response guidance](https://csrc.nist.gov/pubs/sp/800/61/r3/final)
- Worked examples, tables and charts marked illustrative are composites built for this article. They are not client data.

## Changelog

- Nov 30, 2026: First published.

## Related research

- [A Day in the Life of One AI Request](https://lowob.com/research/a-day-in-the-life-of-one-ai-request/)
- [The Friday Afternoon AI Failure Nobody Planned For](https://lowob.com/research/the-friday-afternoon-ai-failure-nobody-planned-for/)
- [When the Company Forgets What It Knows](https://lowob.com/research/company-brain/01-what-a-company-brain-is/)

## Next move

Compare the failed request with a good one and show the first point at which their evidence diverges.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=dec26-081)

[Or start with a commercial audit: **lowob** READ →](https://lowob.com/the-read/)
