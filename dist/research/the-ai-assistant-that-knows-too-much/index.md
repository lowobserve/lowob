# The AI Assistant That Knows Too Much

Source: https://lowob.com/research/the-ai-assistant-that-knows-too-much/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-02
Function: Cortex

> Summary: Give an AI assistant only what each task needs and match outputs to who's listening. Test with a private event and check revocation works.

**In short:** Give an assistant only the context its task needs, and match what it can say to who'll read it. When you revoke access, test what happens to existing copies as well as the next answer.

Say the client asked for a time to meet, and the assistant added an explanation that belonged in a private calendar. You want the job designed so that availability alone is enough to answer the request.

**If you already know this:** an instruction to "be discreet" is not a boundary, because an assistant that can read the event title can repeat it somewhere. Give it a source that only returns availability.

Picture a client asking for a meeting, where the assistant offers another time and explains that the original slot clashes with a medical appointment. It read the calendar correctly, but it also exposed something the client didn't need to know and the owner never meant to share.

| Task or audience | Appropriate output in the example |
| --- | --- |
| Personal planning | Owner's own calendar information within authorized scope |
| Work scheduling | Free/busy status and suitable offered times |
| External client | Approved proposed times and relevant meeting details |
| Shared logs and notifications | Minimal authorized scheduling metadata |

![The owner, work scheduler and client each need a different scope for the same calendar event.](https://lowob.com/assets/research/dec26/the-ai-assistant-that-knows-too-much-1.svg)

*Chart:* ***lowob*** *RESEARCH. Source: illustrative worked example (not client data).*

## Keep unnecessary context out of the workflow

Start by working out the purpose and the data a good answer needs. For scheduling, a confirmed busy block is enough without the title, the attendee list or the attachments, so use a restricted source or an interface built around that scope. Check what connected services can see as well as what appears in the final message, since prompts and generated summaries can carry more than the screen shows. Set permissions at the file, account or operation where the policy has to hold. [US National Institute of Standards and Technology Privacy Framework](https://www.nist.gov/privacy-framework)

Your organization may have its own rules for customer documents or personal information. Ask which environment owns the record, where its output can be used and who can approve sharing. Keeping personal and company accounts separate helps, but the permissions still have to enforce it. [**lowob** CORTEX](https://lowob.com/cortex/) · [**lowob** SYNAPSE](https://lowob.com/synapse/)

## Check the output and what happens afterward

Test it with made-up examples, such as a private event, a public event and an event whose access was revoked. Look at the generated draft, any shared notification and whether a cached summary still carries earlier information. Revoking access can stop future reads without deleting copies already sent or kept, so write down the real scope and what cleanup to expect, and don't promise erasure beyond what the system controls.

If the assistant can't get a safe availability answer, let it ask the owner or suggest options from approved data. Keep track of which requests need richer context, and only widen access for a specific purpose and an approved audience. Easier personalization isn't a good reason to open up entire calendars or private documents to connected workflows.

## Test the boundary after the calendar changes

Use a made-up appointment and check the work calendar view, the client draft, the lock-screen notification and the activity history. If the event title shows up anywhere outside its intended scope, fix the data boundary instead of adding a written instruction to be discreet. A source that can only return availability leaves fewer places for private context to linger. The owner should also have a practical way to withdraw permission and to confirm which future updates stop.

Then check the old copies under their own rules, because a digest generated earlier might still reveal information after future reads are cut off. The owner needs to know which copies the system controls and which it can't reach. What you're after is the smallest design that gets the meeting scheduled, with outputs and stored records that the right people can review.

## What lowob would do

**lowob** would give the assistant only what the task needs, because it can't leak what it never saw.

1. **Write the purpose** and the data a good answer needs.
2. **Use a restricted source** built around that scope.
3. **Check what each recipient sees,** including connected services.
4. **Revoke access** and confirm the next draft changes.

## Common questions

### Can an assistant remember something it should not share?

Yes. Remembering something, using it and telling someone are different permissions, so keep them distinct in your design, and run a limited test to see where the boundary really sits.

### How do we limit what an assistant can see?

Give it a source built for the task, such as availability without event details. Telling it to be discreet doesn't stop it from seeing or repeating what it can read.

### What happens to copies after we revoke access?

Check the summaries, exports and connected services that already hold the information. Revoking access changes the next answer, but it doesn't delete what was already shared.

## Sources and notes

- [US National Institute of Standards and Technology Privacy Framework](https://www.nist.gov/privacy-framework)
- Worked examples, tables and charts marked illustrative are composites built for this article. They are not client data.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). The AI Assistant That Knows Too Much. **lowob**. Published December 2, 2026. [https://lowob.com/research/the-ai-assistant-that-knows-too-much/](https://lowob.com/research/the-ai-assistant-that-knows-too-much/)

BibTeX

```
@online{lowob2026theaiassistantthatknowst,
  author  = {{lowob RESEARCH}},
  title   = {The AI Assistant That Knows Too Much},
  organization = {lowob},
  date    = {2026-12-02},
  url     = {https://lowob.com/research/the-ai-assistant-that-knows-too-much/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

Dec 2, 2026: First published.

## Next move

Test what the recipient sees after a private calendar event and whether revocation changes the next draft.

[See **lowob** CORTEX →](https://lowob.com/cortex/?source=dec26-087) · [Or try the Personal OS Builder →](https://lowob.com/cortex/builder/)
