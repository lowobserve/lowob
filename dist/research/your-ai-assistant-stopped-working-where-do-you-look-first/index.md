# Your AI Assistant Stopped Working. Where Do You Look First?

Source: https://lowob.com/research/your-ai-assistant-stopped-working-where-do-you-look-first/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-30
Updated: 2026-12-24
Function: Synapse

> Summary: When an AI assistant gives wrong answers, compare a bad answer with a good one and check the source, access and retrieval before you blame the model.

**In short:** Start with one failed answer and a similar answer that worked, and find the first point where the source, the permissions, the retrieved material or the generated answer goes wrong.

Say the assistant quotes a sentence that really exists, but it comes from the policy you retired last week. That's enough to give the operator a concrete place to start looking.

**If you already know this:** check permissions before calling it inconsistent, because two people can rightly get different answers if they're entitled to different policies. An old version can also still be correct for a question about the past.

On Friday the support assistant points staff to the right escalation policy, and on Monday it quotes the old one with total confidence. A real sentence from the wrong version is your first clue, and before anyone changes models, the team needs to find where that source got into the answer.

## Compare two requests before you change the workflow

Keep the answer, the source it cited, the time of the request and the user's role, working from approved records and redacting data in any diagnostic summary. Then compare it with the most recent successful case of the same kind. A different department may be entitled to a different policy, so check that both users were allowed to see the same source before you call it inconsistent.

| Diagnostic boundary | Check on this case |
| --- | --- |
| Source | Which policy version was authoritative for the question and date? |
| Access | Was the request entitled to retrieve the current version? |
| Retrieval | Which document versions were eligible, selected and passed forward? |
| Answer | Did the generated response follow the supplied evidence? |
| Delivery | Did the user see the current result or a cached response? |

![Of 100 illustrative briefs, 15 failed on stale records, ten on retrieval filters and five on unsupported output.](https://lowob.com/assets/research/dec26/your-ai-assistant-stopped-working-where-do-you-look-first-1.svg)

*Chart:* ***lowob*** *RESEARCH. Source: illustrative worked example (not client data).*

Gather enough evidence to confirm where the two requests first split. If the current document was never indexed, changing the model won't fix the missing source, and if the right evidence was retrieved but the answer distorted it, test the wording and answer rules against the same example. The successful request is still useful after that, because it rules out everything that stayed the same. [OpenTelemetry trace concepts](https://opentelemetry.io/docs/concepts/signals/traces/)

## Contain the impact while you fix the cause

If a wrong policy could change decisions, point staff to the approved document while you work out the scope. In an illustrative sample of 100 account briefs, say 15 fail on stale records, ten on wrong retrieval filters and five on unsupported output, which means half of the thirty failures come from stale records. Record that split and fix the boundary responsible. And before widening any filter, check whether it's enforcing a legitimate access rule.

That split also tells you what to fix first. If each brief failed for one reason only, keeping stale records out would take the failure rate in this sample from 30% to 15%, and fixing the filters as well would bring it down to 5%. A new model, even one that got rid of every unsupported answer, would only take you from 30% to 25%, because the other 25 briefs would still be working from the wrong material. So count your own failures this way before anyone signs off on a model change. If most of them turn out to be answers that had the right source and still got it wrong, that's when trying another model makes sense.

Restore the workflow once approved test cases show that the current policy can be reached, restricted information stays out of reach and the known failure is gone. Retest a case that worked before too, so the fix doesn't break the rest of the workflow. You'll also want to track how many real requests were affected and who'll send corrections if they're needed. [US National Institute of Standards and Technology incident response guidance](https://csrc.nist.gov/pubs/sp/800/61/r3/final)

## Follow the mistake to the people who used it

If the old document was retrieved, check which policy was in force when the request came in, and whether that user should have seen the replacement. Here the assistant used the old version for a current task, and that's what makes the answer wrong. Keep the source and filter version with the example, and before you move users to the approved document, find out who got the answer and whether any case relied on it.

The worked sample finds thirty failed briefs across three causes, so when you pick a fix, retest the other two categories as well as the one you fixed. If the old policy disappears but the change exposes a document that role should never see, the fix has failed. Let a named owner approve the restart based on normal answers, permission exceptions and the incident itself. And don't mark everything resolved just because the index looks healthy. Keep any unresolved effects open for customer or staff follow-up.

## What lowob would do

Compare the failed answer with one that worked before changing anything, because the first difference usually points to the cause.

1. **Save the bad answer, its source, the time** and the user's role.
2. **Find a recent good answer** to the same kind of request.
3. **Check both users could see the same source** before calling it a bug.
4. **Tell the people who used the bad answer** while you fix it.

## Common questions

### Should you swap models first?

No, start with the first place where the bad request and a good one differ. It's only worth comparing a model change when the evidence suggests the generated result is the step that's failing.

### What should we record when an answer goes wrong?

Record the bad answer, the source it used, the time, the user's role and what they did with it. Without that, you can't compare it with a good answer or tell who was affected.

### How do we tell a permissions issue from a bug?

Check whether both users could see the same source. If they're entitled to different material, their answers can differ and both still be correct.

## Sources and notes

- [OpenTelemetry trace concepts](https://opentelemetry.io/docs/concepts/signals/traces/)
- [US National Institute of Standards and Technology incident response guidance](https://csrc.nist.gov/pubs/sp/800/61/r3/final)
- Worked examples, tables and charts marked illustrative are composites built for this article. They are not client data.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Your AI Assistant Stopped Working. Where Do You Look First? **lowob**. Published November 30, 2026, updated December 24, 2026. [https://lowob.com/research/your-ai-assistant-stopped-working-where-do-you-look-first/](https://lowob.com/research/your-ai-assistant-stopped-working-where-do-you-look-first/)

BibTeX

```
@online{lowob2026youraiassistantstoppedwo,
  author  = {{lowob RESEARCH}},
  title   = {Your AI Assistant Stopped Working. Where Do You Look First?},
  organization = {lowob},
  date    = {2026-11-30},
  url     = {https://lowob.com/research/your-ai-assistant-stopped-working-where-do-you-look-first/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Added how to use the split of failures to decide what to fix first.
- Nov 30, 2026: First published.

## Next move

Compare the failed request with a good one, and find the first point where their evidence differs.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=dec26-081) · [Or start with a commercial audit: **lowob** READ →](https://lowob.com/the-read/)
