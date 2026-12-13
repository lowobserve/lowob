# The AI Assistant That Knows Too Much

*By [Chris Wells](https://lowob.com/about/#chris) · Published 2 December 2026 · 4-minute read · AI*


The client asked for a time to meet. The assistant added an explanation that belonged in a private calendar. Design the job so that availability alone is enough to answer it.

**IN SHORT:** Give an assistant only the context its task needs, and match what it can say to who'll read it. Test what happens to existing copies when you revoke access, as well as the next answer.

**If you already know this:** an instruction to "be discreet" is not a boundary. If the assistant can read the event title, it can repeat it somewhere. Give it a source that only returns availability.

A client asks for a meeting. The assistant offers another time and explains that the original slot clashes with a medical appointment. It read the calendar correctly. It also exposed something the client didn't need to know and the owner never meant to share.

| Task or audience | Appropriate output in the example |
|---|---|
| Personal planning | Owner's own calendar information within authorized scope |
| Work scheduling | Free/busy status and suitable offered times |
| External client | Approved proposed times and relevant meeting details |
| Shared logs and notifications | Minimal authorized scheduling metadata |

![The owner, work scheduler and client each need a different scope for the same calendar event.](/assets/research/dec26/the-ai-assistant-that-knows-too-much-1.svg)

*Chart: **lowob** RESEARCH. Source: illustrative worked example (not client data).* [Link to this chart](#figure-1)

## Keep unnecessary context out of the workflow

Work out the purpose and the data a good answer needs. A confirmed busy block is enough for scheduling without the title, the attendee list or the attachments. Use a restricted source, or an interface built around that scope. Check what connected services can see as well as what appears in the final message. Prompts and generated summaries can carry more than the screen shows. Set permissions at the file, account or operation where the policy has to hold. [US National Institute of Standards and Technology Privacy Framework](https://www.nist.gov/privacy-framework)

Your organization may have its own rules for customer documents or personal information. Keep personal and company accounts separate. Ask which environment owns the record, where its output can be used and who can approve sharing. **lowob** describes CORTEX as personal context and SYNAPSE as the organizational layer. That product split reflects a useful boundary, but the setup still has to enforce it. [**lowob** CORTEX](https://lowob.com/cortex/) · [**lowob** SYNAPSE](https://lowob.com/synapse/)

## Check the output and what happens afterward

Use made-up examples: a private event, a public event and an event whose access was revoked. Look at the generated draft, any shared notification and whether a cached summary still carries earlier information. Revoking access can stop future reads without deleting copies already sent or kept. Write down the real scope and what cleanup to expect, and don't promise erasure beyond what the system controls.

If the assistant can't get a safe availability answer, let it ask the owner or suggest options from approved data. Track which requests need richer context, and only widen access for a specific purpose and an approved audience. Easier personalization isn't a good reason to open entire calendars or private documents to connected workflows.

## Test the boundary after the calendar changes

Use a made-up appointment and check the work calendar view, the client draft, the lock-screen notification and the activity history. If the event title shows up anywhere outside its intended scope, fix the data boundary instead of adding a written instruction to be discreet. A source that can only return availability leaves fewer places for private context to linger. Give the owner a practical way to withdraw permission and to confirm which future updates stop.

Then check the old copies under their own rules. A digest generated earlier might still reveal information after future reads are cut off. The owner needs to know which copies the system controls and which it can't reach. The useful design is the smallest one that gets the meeting scheduled, with outputs and stored records that the right people can review.

## What we'd do

We'd give the assistant only what the task needs, because it can't leak what it never saw.

1. **Write the purpose** and the data a good answer needs.
2. **Use a restricted source** built around that scope.
3. **Check what each recipient sees,** including connected services.
4. **Revoke access** and confirm the next brief changes.

## Common questions

### Can an assistant remember something it should not share?

Memory, activation and disclosure are different permissions. Keep them distinct in the design and verify the actual boundary with a limited test.

### How do we limit what an assistant can see?

Give it a source built for the task, such as availability without event details. Instructions to be discreet don't stop it from seeing or repeating what it can read.

### What happens to copies after we revoke access?

Check summaries, exports and connected services that already hold the information. Revoking access changes the next answer. It doesn't delete what was already shared.

## Related research

- [The Personal AI Permission Map for a Shared Household](https://lowob.com/research/the-personal-ai-permission-map-for-a-shared-household/)
- [A Personal OS That Survives Changing Jobs](https://lowob.com/research/a-personal-os-that-survives-changing-jobs/)
- [A Week With a Personal AI That Stays in Its Lane](https://lowob.com/research/a-week-with-a-personal-ai-that-does-not-take-over-your-life/)

## Next move

Test what the recipient sees after a private calendar event and whether revocation changes the next brief.

[See **lowob** CORTEX →](https://lowob.com/cortex/?source=dec26-087)

Your Personal OS, set up with you.

[Or try the Personal OS Builder →](https://lowob.com/cortex/builder/)

## Sources and notes

- [US National Institute of Standards and Technology Privacy Framework](https://www.nist.gov/privacy-framework)
- Worked examples, tables and charts marked illustrative are composites built for this article. They are not client data.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

Cite as: Wells, C. (2026). The AI Assistant That Knows Too Much. **lowob** RESEARCH. Published 2 December 2026. https://lowob.com/research/the-ai-assistant-that-knows-too-much/

```bibtex
@online{lowob2026theaiassistantthatknowstoomuch,
  author  = {Wells, Chris},
  title   = {The AI Assistant That Knows Too Much},
  organization = {lowob},
  date    = {2026-12-02},
  urldate = {2026-12-02},
  url     = {https://lowob.com/research/the-ai-assistant-that-knows-too-much/}
}
```

Each chart has its own link (for example https://lowob.com/research/the-ai-assistant-that-knows-too-much/#figure-1). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- 2 December 2026: First published.
