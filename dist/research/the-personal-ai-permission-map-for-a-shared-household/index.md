# The Personal AI Permission Map for a Shared Household

Source: https://lowob.com/research/the-personal-ai-permission-map-for-a-shared-household/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-17
Updated: 2026-12-23
Function: Cortex

> Summary: Set up a household AI one task at a time and let each person control what it reveals. Test by adding a private event and checking who sees what.

**In short:** Give a household assistant access for a specific task, and let each person control what that task reveals about them. Check who sees the outputs and how long they last as carefully as you check which accounts are connected.

The household needs to know who's doing pickup, but it doesn't need to know about the appointment that makes someone else unavailable. So share the smallest piece of information that gets the job done.

**If you already know this:** limit what the assistant fetches as well as what it shows. If all it needs is free/busy time, don't let it read event descriptions and then trust it never to repeat them.

Say a household assistant combines pickup times and work calendars into one useful reminder on Monday, and on Tuesday it names the health appointment that makes one adult unavailable. Nobody asked for a medical summary. The assistant had permission to read the event and assumed it could repeat the title in a shared space. In this illustrative household the job is coordinating handoffs, and all that takes is availability and a responsible person.

## Start with the task and trace the output

Write down the exact decision the household wants to make. A question like "Who can collect the child on Wednesday?" can usually be answered with a pickup time and free/busy blocks. The organizer may need to know who accepted the task, while everyone else may only need to see that it's covered. Then list what the assistant reads and everywhere its answer can show up, including shared speakers, lock screens, email summaries and chats.

| Household record | Permitted input for this task | Possible output |
| --- | --- | --- |
| Pickup calendar | Time, location and assigned caregiver | Named pickup handoff for authorized members |
| Adult's private calendar | Availability for the relevant interval | Available or unavailable |
| Family bill reminder | Date and authorized household owner | A reminder to the responsible adult |
| Medical or financial documents | Outside this assistant task | No shared details from these records |

![Share pickup details with authorized caregivers, use free/busy for private calendars, route bills to the responsible adult and leave medical records outside the shared task.](https://lowob.com/assets/research/dec26/the-personal-ai-permission-map-for-a-shared-household-1.svg)

*Chart:* ***lowob*** *RESEARCH. Source: illustrative worked example (not client data).*

Give each record an owner who decides how it's used. Where a child's information is involved, think about who can approve access and who can see the result under your family's arrangements, and don't make the household organizer the default owner of everyone else's information. If the approved input is free/busy time, enforce that when the data is fetched. If you fetch the full description and just hope it never appears in an answer, you've left an extra copy in the workflow that nobody needed.

## Make expiry and revocation work in practice

Say one adult shares a temporary work schedule for a thirty-day school transition. The assistant should record what the task covers, which caregiver sees the reminders and when access ends. Before you rely on that setting, test an ordinary event, one that overlaps a private appointment and a calendar whose access was revoked, and open the same notification from two people with different permissions. You're checking both what's shown and whether the shared history still exposes details generated earlier.

Or a babysitter might need access for three afternoons, where the organizer approves the pickup details for those dates and confirms the access ends. Each adult keeps control of the free/busy view of their own calendar. Note whether notifications or exports that already went out can be removed, and treat cutting off future access separately from erasing old copies. If you want a fuller method, the [US National Institute of Standards and Technology Privacy Framework](https://www.nist.gov/privacy-framework) is built for spotting and managing how systems handle people's data.

## Review the exceptions before you widen access

Try a day with a changed schedule and a family member nobody can reach. If the assistant can't find an approved caregiver, it should flag the gap to the responsible adult, and it shouldn't guess who's free or reveal someone's private conflict. Check what happens when a new device joins the shared space or someone leaves the household, since one assistant account doesn't automatically give every device in the home the same privacy protections.

You may not need an assistant for this at all. If pickups are the only job, a free shared calendar covers it, and both Cozi's free tier and Google Family calendar give you one (**lowob** compares them in [family organizers](https://lowob.com/cortex/stack/family-organizers/)). Put the time, the place and who's going on the shared calendar, and keep everything else on your own. An assistant starts to make sense when the answer depends on calendars people don't want to share, because something has to turn a private appointment into a plain "unavailable", and that's exactly where you want the free/busy limit in place first.

## What lowob would do

Give the household assistant the smallest slice of information each task needs, and check where every answer shows up.

1. **Write the task the household wants done.** List what the assistant reads to do it.
2. **Trace every place the answer can appear:** speakers, lock screens, summaries.
3. **Give each record an owner.** The organizer shouldn't own everyone's data by default.
4. **Test with a private event and a shared reminder** from two accounts.

## Common questions

### Does reading a calendar imply permission to mention its entries?

Not by itself. It depends on the granted scope and intended audience, so treat free/busy and permission to reveal event details as separate choices.

### Who should own shared household records?

Each person should own their own records, and shared items like a family calendar need a clear owner. The person who sets up the assistant shouldn't own everyone's data by default.

### How do we remove access when someone leaves?

Revoke their connections, check which summaries and reminders still mention them, and test with a question the assistant used to answer from their data. Removal should work in practice as well as in settings.

## Sources and notes

- [US National Institute of Standards and Technology Privacy Framework](https://www.nist.gov/privacy-framework)
- Worked examples, tables and charts marked illustrative are composites built for this article. They are not client data.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). The Personal AI Permission Map for a Shared Household. **lowob**. Published November 17, 2026, updated December 23, 2026. [https://lowob.com/research/the-personal-ai-permission-map-for-a-shared-household/](https://lowob.com/research/the-personal-ai-permission-map-for-a-shared-household/)

BibTeX

```
@online{lowob2026thepersonalaipermissionm,
  author  = {{lowob RESEARCH}},
  title   = {The Personal AI Permission Map for a Shared Household},
  organization = {lowob},
  date    = {2026-11-17},
  url     = {https://lowob.com/research/the-personal-ai-permission-map-for-a-shared-household/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added when a free shared calendar is enough and when an assistant starts to make sense.
- Nov 17, 2026: First published.

## Next move

Add a private event, then test a shared reminder and check what each person sees.

[See **lowob** CORTEX →](https://lowob.com/cortex/?source=dec26-041) · [Or try the Personal OS Builder →](https://lowob.com/cortex/builder/)
