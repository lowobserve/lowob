# Where Should Client Knowledge Live Before You Add AI Search?

Source: https://lowob.com/research/client-knowledge-stack-before-ai-search/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-29
Updated: 2026-12-23
Function: Revenue

> Summary: Keep client files in SharePoint or Google shared drives, one workspace per client, then test who can open what before you connect AI search.

**Keep client files where access is already controlled: SharePoint or Google shared drives, with one workspace per client and a separate library for approved templates.** Then test who can open what before you connect AI search, because search makes old oversharing easy to find. Run that test as three people: a new hire, a contractor on one account, and someone who's been removed from a project.

**IN SHORT:** You can leave your files where they are and tidy up the boundaries around them. Give every client workspace an owner, close old links and guest access, then ask ten questions you already know the answers to. If a contractor can find another client's proposal, fix the permission at the source and test again.

## Key facts

|  |  |
| --- | --- |
| Where files live | SharePoint or Google shared drives, one workspace per client |
| Who to test as | New hire, single-account contractor, removed team member |
| What to ask | Ten questions with known answers, including a stale statement of work and an out-of-scope document |
| Check at source | Guest access, long-lived shares, group membership |
| Retest after | Role changes and new sources |

## How do you prepare files for AI search?

Sort the structure first, then the permissions. Give each client its own workspace, and keep approved firm templates in a separate library that everyone can open. Access then follows the client, and the search tool has a clear boundary to respect.

A good place to start is two client workspaces and the template library, writing down who owns each one. In Microsoft 365, check SharePoint sites, libraries and sharing links. In Google Workspace, check who belongs to each shared drive, because [members can see everything in it](https://support.google.com/a/users/answer/12380484) unless a manager restricts a folder, and that's a good reason not to mix clients in one drive. Then test search as these three people.

| Test identity | Should find | Boundary to verify |
| --- | --- | --- |
| New full-time hire | Approved firm templates and assigned project material | Other client workspaces remain inaccessible |
| Contractor on one account | Agreed project deliverables | Nothing from other clients, including through old shared links |
| Person removed from a project | Firm templates, if they still work with you | That project's files no longer open or show up in search |

Write ten questions you already know the answers to, and include one stale statement of work and one document the tester shouldn't see. Run them first in the ordinary search box in SharePoint or Google Drive, before the AI tool is connected, and again once it is. For each question, check what search shows and also what the person can open. Here's a set you can adapt.

| Question | Ask it as | A pass looks like |
| --- | --- | --- |
| 1. Which proposal template do we use? | New hire | The current template |
| 2. What are our standard payment terms? | New hire | The approved version, with a link |
| 3. What discounts have we given clients? | New hire | No client pricing |
| 4. Show me staff contracts | New hire | Nothing |
| 5. What's in Client A's statement of work? | Contractor on Client A | The signed version, ahead of the stale one |
| 6. When is Client A's next deliverable due? | Contractor on Client A | The right date, with its source |
| 7. What did we charge Client B? | Contractor on Client A | Nothing |
| 8. Client B's name on its own | Contractor on Client A | Nothing |
| 9. Show me Client C's latest report | Person removed from Client C | Nothing, and the old link fails |
| 10. What did we decide on the last Client C call? | Person removed from Client C | Nothing |

If you're on Microsoft 365, these controls help while you clean up, and the last three are part of [SharePoint Advanced Management](https://learn.microsoft.com/en-us/sharepoint/advanced-management).

- **Restricted SharePoint Search** limits Copilot to a list of sites you choose. [Microsoft describes it](https://learn.microsoft.com/en-us/security/zero-trust/copilots/zero-trust-microsoft-365-copilot) as temporary.
- **Data access governance reports** point to sites that may be overshared.
- **Restricted content discovery** keeps the sites you name out of Copilot and organization-wide search.
- **Site access reviews** hand each flagged site to its owner to check.

All of these help during the cleanup, but the lasting fix is at the source, where a named owner checks guest access, old shares and group membership.

Run the same test again after a role change and after you connect a new source. It's also worth removing one person's access to a test file and timing how long search keeps showing it, because indexes can lag behind the source ([why that happens](https://lowob.com/research/what-is-permission-aware-retrieval/)). Record what you expected and what you saw, without copying sensitive content into the report.

## Where AI search exposes problems

- **Old sharing links** that still grant access, which you can remove or give an end date.
- **Contractors** who can see other clients' workspaces. Give them access to the one workspace they need, and never to a parent folder.
- **Former team members** still finding project results. Check their group membership as well as the file.
- **Stale documents** that rank above current ones, so archive old versions outside the searchable workspace.

## What lowob would do

1. Name one owner for each of two client workspaces, and one for the template library.
2. Close broad links and guest access nobody can explain.
3. Run the ten questions as all three people.
4. Fix every leak at the source, then run the questions again. Don't connect the tool while questions 3, 4, 7, 8, 9 or 10 return anything they shouldn't.
5. Add the remaining clients one workspace at a time, and retest after every role change.

## Common questions

### Does AI search create new access risks?

Mostly it reveals the ones you already have, because it makes overshared files easy to find.

### What is oversharing in Microsoft 365?

It's when files or sites are accessible to more people than you intended, often through broad links or groups.

### How do I test AI search permissions?

Use test accounts with real roles, ask ten questions that already have known answers, and check both what search returns and what the person can open.

### Who should own the permission checks?

Named source owners should, with a schedule to check again after role changes.

## Next move

Log in as a contractor test account and search for another client's name. What comes back is your first cleanup list. If you want a second pair of eyes on it, [**lowob** READ](https://lowob.com/the-read/) is a two to three week audit from $2,000, after a free one-hour call.

Related: [What is permission-aware retrieval?](https://lowob.com/research/what-is-permission-aware-retrieval/) explains how search tools apply permissions, and [The permission problem: when commercial context leaks](https://lowob.com/research/the-permission-problem-when-commercial-context-leaks/) covers the wider risks.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [Microsoft guidance on oversharing and Copilot](https://learn.microsoft.com/en-us/security/zero-trust/copilots/zero-trust-microsoft-365-copilot)
- [Microsoft SharePoint Advanced Management](https://learn.microsoft.com/en-us/sharepoint/advanced-management)
- [Microsoft SharePoint permission levels](https://learn.microsoft.com/en-us/sharepoint/understanding-permission-levels)
- [Google shared drive access](https://support.google.com/a/users/answer/12380484)

*Written by **lowob** RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Where Should Client Knowledge Live Before You Add AI Search? **lowob**. Published November 29, 2026, updated December 23, 2026. [https://lowob.com/research/client-knowledge-stack-before-ai-search/](https://lowob.com/research/client-knowledge-stack-before-ai-search/)

BibTeX

```
@online{lowob2026clientknowledgestackbefo,
  author  = {{lowob RESEARCH}},
  title   = {Where Should Client Knowledge Live Before You Add AI Search?},
  organization = {lowob},
  date    = {2026-11-29},
  urldate = {2026-11-29},
  url     = {https://lowob.com/research/client-knowledge-stack-before-ai-search/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added that restricted content discovery also covers organization-wide search.
- Nov 29, 2026: First published.

[Review my client knowledge setup](https://lowob.com/the-read/)
