# The Personal AI Permission Map for a Shared Household

*By [Chris Wells](https://lowob.com/about/#chris) · Published 17 November 2026 · 4-minute read · AI*


A household only needs to know who's doing pickup. It doesn't need to know about the appointment that makes another person unavailable. Share the smallest piece of information that gets the job done.

**IN SHORT:** Give a household assistant access for a specific task, and give each person control over what that task reveals. Check who sees the outputs and how long they last as carefully as you check which accounts are connected.

**If you already know this:** limit what the assistant fetches as well as what it shows. If it only needs free/busy time, don't let it read event descriptions and trust it never to repeat them.

On Monday a household assistant combines pickup times and work calendars into one useful reminder. On Tuesday it names the health appointment that makes one adult unavailable. Nobody asked for a medical summary. The assistant had permission to read the event and assumed it could repeat the title in a shared space. In this illustrative household, the job is coordinating handoffs. That needs availability and a responsible person, nothing more.

## Start with the task and trace the output

Write down the exact decision the household wants to make. "Who can collect the child on Wednesday?" can usually be answered with a pickup time and free/busy blocks. The organizer may need to know who accepted the task. Everyone else may only need to see that it's covered. List what the assistant reads and everywhere its answer can show up, including shared speakers, lock screens, email summaries and chats.

| Household record | Permitted input for this task | Possible output |
|---|---|---|
| Pickup calendar | Time, location and assigned caregiver | Named pickup handoff for authorized members |
| Adult's private calendar | Availability for the relevant interval | Available or unavailable |
| Family bill reminder | Date and authorized household owner | A reminder to the responsible adult |
| Medical or financial documents | Outside this assistant task | No shared details from these records |

![Share pickup details with authorized caregivers, use free/busy for private calendars, route bills to the responsible adult and leave medical records outside the shared task.](/assets/research/dec26/the-personal-ai-permission-map-for-a-shared-household-1.svg)

*Chart: **lowob** RESEARCH. Source: illustrative worked example (not client data).* [Link to this chart](#figure-1)

Give each record an owner who decides how it's used. Where a child's information is involved, think about who can approve access and who can see the result under your family's arrangements. Don't make the household organizer the default owner of everyone else's information. If the approved input is free/busy time, enforce that when the data is fetched, rather than fetching the full description and hoping it never appears in an answer. Fetching it leaves an extra copy in the workflow that nobody needed.

## Make expiry and revocation work in practice

Say one adult shares a temporary work schedule for a thirty-day school transition. The assistant should record what the task covers, which caregiver sees the reminders and when access ends. Before you rely on that setting, test an ordinary event, one that overlaps a private appointment and a calendar whose access was revoked. Open the same notification from two people with different permissions. Check both what's shown and whether the shared history still exposes details generated earlier.

A babysitter might need access for three afternoons. The organizer can approve the pickup details for those dates and confirm the access ends. Each adult keeps control of the free/busy view of their own calendar. Note whether notifications or exports already sent can be removed, and treat cutting off future access separately from erasing old copies. Privacy engineering guidance offers a framework for spotting and managing how systems handle people's data. [US National Institute of Standards and Technology Privacy Framework](https://www.nist.gov/privacy-framework)

## Review the exceptions before you widen access

Try a day with a changed schedule and a family member nobody can reach. If the assistant can't find an approved caregiver, it should flag the gap to the responsible adult. It shouldn't guess who's free or reveal someone's private conflict. Check what happens when a new device joins the shared space or someone leaves the household. One assistant account doesn't automatically give every device in the home the same privacy protections.

## What we'd do

We'd give the household assistant the smallest slice of information each task needs, and check where every answer shows up.

1. **Write the task the household wants done.** List what the assistant reads to do it.
2. **Trace every place the answer can appear:** speakers, lock screens, summaries.
3. **Give each record an owner.** The organizer shouldn't own everyone's data by default.
4. **Test with a private event and a shared reminder** from two accounts.

## Common questions

### Does reading a calendar imply permission to mention its entries?

It depends on the granted scope and intended audience. Make free/busy and permission to reveal event details separate choices.

### Who should own shared household records?

Each person should own their own records, and shared items like a family calendar need a clear owner. The person who sets up the assistant shouldn't own everyone's data by default.

### How do we remove access when someone leaves?

Revoke their connections, check which summaries and reminders still mention them, and test with a question the assistant used to answer from their data. Removal should work in practice as well as in settings.

## Related research

- [The AI Assistant That Knows Too Much](https://lowob.com/research/the-ai-assistant-that-knows-too-much/)
- [A Week With a Personal AI That Stays in Its Lane](https://lowob.com/research/a-week-with-a-personal-ai-that-does-not-take-over-your-life/)
- [A Personal OS That Survives Changing Jobs](https://lowob.com/research/a-personal-os-that-survives-changing-jobs/)

## Next move

Test a shared reminder after adding a private event. Check what each person sees.

[See **lowob** CORTEX →](https://lowob.com/cortex/?source=dec26-041)

Your Personal OS, set up with you.

[Or try the Personal OS Builder →](https://lowob.com/cortex/builder/)

## Sources and notes

- [US National Institute of Standards and Technology Privacy Framework](https://www.nist.gov/privacy-framework)
- Worked examples, tables and charts marked illustrative are composites built for this article. They are not client data.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

Cite as: Wells, C. (2026). The Personal AI Permission Map for a Shared Household. **lowob** RESEARCH. Published 17 November 2026. https://lowob.com/research/the-personal-ai-permission-map-for-a-shared-household/

```bibtex
@online{lowob2026thepersonalaipermissionmapforasharedhous,
  author  = {Wells, Chris},
  title   = {The Personal AI Permission Map for a Shared Household},
  organization = {lowob},
  date    = {2026-11-17},
  urldate = {2026-11-17},
  url     = {https://lowob.com/research/the-personal-ai-permission-map-for-a-shared-household/}
}
```

Each chart has its own link (for example https://lowob.com/research/the-personal-ai-permission-map-for-a-shared-household/#figure-1). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- 17 November 2026: First published.
