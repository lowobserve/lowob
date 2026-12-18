# Who should own each AI tool, and who can see what?

Source: https://lowob.com/research/company-brain/06-owners-and-permissions/
Publisher: lowob (https://lowob.com)
Published: 2026-12-02 · Updated: 2026-12-08

> Summary: AI tool access control for small teams: name owners, map who can see what, close wide access and handle shadow AI with an approved list.

*Updated 8 December 2026 · Next review: June 2027*

Read this first

Could you say right now who in your company can see every client file?

**In this chapter:** who owns each tool, and who can see what.

**You'll leave with:** a simple table of owners and access, with the gaps to close first.

New here? You don't need the earlier chapters. A company brain is what your company knows and how it decides, written down somewhere you own, so any AI tool can read it.

The 60-second version

AI tool access control means every tool has a named owner and a written answer to who can see its data and who, or what, can act with it. Most companies can't answer either. Tools outlive the people who set them up, AI features read more than anyone intended, and roughly half of workers use AI tools their employer hasn't approved. This pass fixes that in four steps: name owners, map access, close what's too wide, and bring shadow AI into the open with a short approved list rather than a ban. The output is an ownership table and an access map, which become the foundation for the agent permission table in [Chapter 15](https://lowob.com/research/company-brain/15-the-actions-layer/).

**Do this first:** **Name an owner and backup** for every memory-holding tool this week.

Short on time? Start with [how to build a company brain in 5 steps](https://lowob.com/research/build-your-company-brain/).

> **Run this pass with the free workbook.** [The 2027 Stack Audit workbook](https://lowob.com/downloads/lowob-2027-stack-audit.pdf) has the blank ownership and permission tables.

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| 49% of workers said they use AI tools their employer hasn't approved (survey of 2,000 UK and US employees) | Jan 2026 | [BlackFog via IT Brief](https://itbrief.com.au/story/shadow-ai-use-surges-as-staff-trade-security-for-speed) |
| 90% of executives were confident in their visibility of AI tools, while 52% of knowledge workers admitted using unapproved ones; 16% had given those tools their login credentials | May 2026 | [The Register](https://www.theregister.com/ai-ml/2026/05/27/bosses-blinded-by-confidence-about-shadow-ai-use-by-workers/5247275) |
| 65% of decision-makers used unapproved AI tools, against 31% of employees below them | May 2026 | [Help Net Security, on TrustedTech](https://www.helpnetsecurity.com/2026/05/25/trustedtech-workplace-shadow-ai-use-report/) |
| 46% of UK GenAI users use free tools at work; 17% pay for their own | Jun 2026 | [Deloitte GenAI Workforce Survey 2026](https://www.deloitte.com/uk/en/issues/generative-ai/genai-workforce-survey-shadow-ai.html) |

Chart: **lowob** RESEARCH. Source: The Register, May 2026. [Link to this chart](#figure-1)

## Why do owners and permissions come second?

The inventory ([Chapter 5](https://lowob.com/research/company-brain/05-tool-inventory/)) tells you what you have. This pass tells you who's responsible for it and who it exposes. Without it:

* Tools drift. Settings change after updates, integrations break quietly, and nobody notices until a customer does.
* Access spreads. Every new hire, contractor and connected app widens who can see customer data.
* AI features read everything a user can. An assistant switched on inside your workspace can usually read every file the person asking can read, which in many small companies is every file.
* Nobody can answer a security questionnaire. "Who has access to our data in your systems?" becomes a week of guessing.

There's also a gap between what leaders believe and what's happening. In one 2026 survey, 90% of executives said they were confident in their visibility of AI tools while more than half of knowledge workers admitted using unapproved ones, and 16% had handed those tools their login credentials. Another found decision-makers were the heaviest users of unapproved tools. This isn't a junior-staff problem, and a policy alone won't fix it.

Chart: **lowob** RESEARCH. [Link to this chart](#figure-2)

## Step 1: name an owner for every tool

**What an owner does:**

| Responsibility | How often |
| --- | --- |
| Knows what the tool is for and who uses it | Always |
| Reviews seats and access | Quarterly |
| Checks settings after major updates, especially AI features | When updates ship |
| Watches cost against the cap ([Chapter 9](https://lowob.com/research/company-brain/09-tool-scorecard/), question 9) | Monthly |
| Tests export ([Chapter 8](https://lowob.com/research/company-brain/08-ownership-and-exit/)) | Twice a year |
| Decides on renewals | Before each notice date |
| Is the person called when it breaks | Always |

**The rules:**

1. **One owner, by name.** Not "marketing," not "the team." A person.
2. **One backup.** For core systems (CRM, workspace, memory store), name a second person who could take over for a month.
3. **Protected time.** A core system needs about two hours a week. A simple tool may need an hour a month. Write it down; if nobody has the time, that's a finding.
4. **Owners are current employees.** When someone leaves, ownership moves before their last day ([Chapter 24](https://lowob.com/research/company-brain/24-running-it/)).

**What usually turns up:** tools owned by someone who left, tools "owned" by whoever pays the invoice but managed by nobody, and one person who owns twelve things and has time for three. In the illustrative 22-person agency example from [Chapter 5](https://lowob.com/research/company-brain/05-tool-inventory/), four tools had owners who'd left, including the automation that synced leads to the CRM. It had been duplicating every inbound lead for months.

## Step 2: map who can see and do what

For each tool that holds memory, fill in an access map. Keep it to four levels.

| Level | Can |
| --- | --- |
| **Admin** | Change settings, add people, connect apps, export everything |
| **Edit** | Create and change records |
| **View** | Read records |
| **Connected** | Apps, integrations and AI features with access via API or sign-in grant |

The fourth row is the one teams miss. An app granted access to company email through a "sign in with" button can often read every message, indefinitely, even after the person who connected it stops using it. Your workspace admin console lists these grants. Review them in this step, every one.

**A simple access map for one tool:**

| Tool | Admins | Edit | View | Connected apps and AI features | Data exposed |
| --- | --- | --- | --- | --- | --- |
| CRM | 2 named | Sales team (6) | Leadership (3) | Notetaker, email sync, enrichment tool, CRM's own AI assistant | All contacts, deals, call notes |

Do this for every memory-holding tool. For a 10 to 50 person team it's usually eight to fifteen rows.

## Step 3: close access that's wider than it should be

Work through the map with one principle: each person, app and agent gets the least access it needs to do its job, and no more. Security teams call this least privilege. For a small company it comes down to six checks.

| Check | What to look for | Fix |
| --- | --- | --- |
| **Too many admins** | More than two or three people with admin rights on a core system | Reduce to the owner and backup |
| **Former staff and contractors** | Accounts still active after someone left | Remove the same day; make it part of offboarding |
| **Stale connected apps** | Apps nobody recognizes or uses, with read access to email, calendar or files | Revoke |
| **Shared logins** | One account used by several people | Individual accounts, so actions can be traced |
| **AI features reading too much** | An assistant that can read every file anyone can read | Tighten the underlying file sharing first; then limit the assistant's scope where the tool allows |
| **Training on your data** | AI features that use your content to train vendor models | Turn off where your contracts or policy require; record the setting |

The fifth row needs care. AI assistants inside workspace suites usually respect existing file permissions, which means they inherit years of loose sharing. "Anyone with the link" and "everyone in the company" settings that were harmless when files were hard to find become a real exposure when an assistant can surface them in a sentence. Fix the sharing as well as the assistant.

## Step 4: bring shadow AI into the open

Shadow AI is AI used for work without the company knowing or approving it. The 2026 surveys agree it's common: around half of workers in several large studies, and Deloitte found 46% of UK GenAI users using free tools at work and 17% paying for their own.

A ban rarely works. People use these tools because they help, and a ban pushes them further out of sight. What works for small teams:

1. **Ask without punishment.** The inventory question from [Chapter 5](https://lowob.com/research/company-brain/05-tool-inventory/), with the promise that nothing gets canceled for being listed.
2. **Publish a short approved list.** One general assistant, one notetaker, one writing tool, with a business account for each. Cover the jobs people were using shadow tools for.
3. **Say what data may never go into an unapproved tool.** Customer data, financials, contracts, credentials, anything under NDA. Three lines are enough.
4. **Give a fast route to approval.** A one-line request to the tool's would-be owner, answered within a week, using the scorecard ([Chapter 9](https://lowob.com/research/company-brain/09-tool-scorecard/)).
5. **Make leaders go first.** If decision-makers are the heaviest users of unapproved tools, as one 2026 study found, the approved list has to cover what they actually use.
6. **Re-ask quarterly.** New tools appear every month.

## The ownership table

The output of this pass is one table. It joins the inventory and the scorecard in the workbook.

| Tool | Owner | Backup | Hours/month | Admins | Edit | View | Connected apps and AI | Access issues found | Fixed? |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |  |  |  |  |

## From people to agents

Everything in this chapter applies to agents too, and that's where it leads. An agent is a new kind of user: it needs an owner, it should get the least access its job needs, and its actions need to be traceable. [Chapter 15](https://lowob.com/research/company-brain/15-the-actions-layer/) turns the access map into an agent permission table (what each agent may do alone, what needs a person's approval, and what only a person may do), and [Chapter 20](https://lowob.com/research/company-brain/20-human-gates/) covers how to keep those approvals meaningful.

Two rules carry straight across:

* **Every agent has a named human owner,** just like every tool.
* **No agent uses a person's login.** Agents get their own accounts or keys, so you can see what the agent did and switch it off without locking a person out.

## A worked example: the consultancy's permission rules

The four-partner consultancy we built a company brain for in 2026 (details changed) had a permissions problem that was about people before it was about software. Each partner brought decades of relationships. Merging them into one system was the point, and also the risk.

Chart: **lowob** RESEARCH. [Link to this chart](#figure-3)

The rules they agreed:

| Rule | Why |
| --- | --- |
| Every contact has one owner, the partner with the strongest relationship | No target hears from two partners in the same week |
| Each partner chooses how much of their network the others can see: all, names only, or private | Visibility needs consent |
| Agents can read everything for ranking, but drafts only go to the contact's owner | The system can spot an opportunity without exposing the relationship |
| Nothing sends automatically | Every message leaves from a partner's own inbox |
| Corrections to contact data need the owner's approval | Partners trust records they control |

The first rule was the one that made partners comfortable sharing at all. The second became the first stage 2 trigger ([Chapter 4](https://lowob.com/research/company-brain/04-stage-1-to-stage-2/)), because stage 1's dashboard couldn't enforce row-level privacy.

## The offboarding checklist

Most ownership and access problems start the day someone leaves. Add these to your offboarding, and do them before the last day:

| # | Step |
| --- | --- |
| 1 | Transfer ownership of every tool they own to a named person |
| 2 | Transfer ownership of their contacts and open deals in the CRM |
| 3 | Remove their accounts from every tool on the inventory, including free ones |
| 4 | Revoke connected apps they authorized with company email or files |
| 5 | Move any customer conversations on personal channels into the shared inbox |
| 6 | Transfer ownership of any agents, automations or scheduled tasks they set up |
| 7 | Record the reasons behind open decisions they made ([Chapter 13](https://lowob.com/research/company-brain/13-capturing-reasoning/)) |
| 8 | Confirm in the ownership table that nothing still lists them |

Step 6 is the newest, and the one most often missed. Automations and agents keep running after their creator leaves, with nobody watching what they do.

## How does this change by type of business?

| Business | The permission question that matters most | Typical rule |
| --- | --- | --- |
| **Consultancy or agency** | Who can see whose relationships? | One owner per contact; consented visibility |
| **B2B software** | Who can see product usage and support data alongside deals? | Sales sees summaries; support sees detail |
| **Community-led product** | What can moderators and bots do? | Bots read and draft; moderators approve; admins are two named people |
| **Fintech or regulated** | What may leave the company, and to which model? | Data classes enforced in the gateway ([Chapter 22](https://lowob.com/research/company-brain/22-model-gateway-and-mcp/)) |
| **Service business** | Who can see customer messages on staff phones? | Company numbers and a shared inbox |

## The approved list, worked example

What a short, workable approved list looks like for a 20-person company:

| Job | Approved tool | Account type | Never put in |
| --- | --- | --- | --- |
| General assistant | One named assistant | Business plan, training off | Customer data unless the tool is approved for it |
| Meeting notes | One notetaker | Company account, connected to CRM | Calls without consent |
| Writing and editing | The assistant above |  |  |
| Design | One design suite | Company seats | Unreleased client work in free tools |
| Automation | One automation tool | Owner-managed | Credentials in plain text |

Plus three rules everyone can remember: no customer data in unapproved tools; no company credentials in any AI tool; ask the owner before connecting anything to company email or files.

## Where do owners and permissions fit in the company brain?

People's access comes first; agents inherit the same rules.

| Direction | Chapter | Why |
| --- | --- | --- |
| Needs | [Chapter 5: The tool inventory](https://lowob.com/research/company-brain/05-tool-inventory/) | The inventory to assign owners to |
| Feeds | [Chapter 15: The actions layer](https://lowob.com/research/company-brain/15-the-actions-layer/) | Agent permissions built on the access map |
| Feeds | [Chapter 20: Human gates](https://lowob.com/research/company-brain/20-human-gates/) | Where agents stop for a person's approval |
| Feeds | [Chapter 14: Connections](https://lowob.com/research/company-brain/14-connections/) | Contact ownership |
| Feeds | [Chapter 24: Running it](https://lowob.com/research/company-brain/24-running-it/) | Offboarding and handovers |

## How do you know the ownership map is working?

Chart: **lowob** RESEARCH. [Link to this chart](#figure-4)

| By day | You should see | If you don't |
| --- | --- | --- |
| 30 | Owner and backup for every memory tool; stale connected apps revoked | Admin lists still long: cut to owner and backup |
| 60 | Approved list published; shadow tools moving onto it | People still using personal accounts: the list doesn't cover their job |
| 90 | Offboarding checklist used at least once; nothing still listed under a leaver | Orphaned automations found: add step 6 to offboarding |

## Why do teams push back on this pass?

**"Locking things down will slow people down."** Least privilege removes access nobody uses. The approved list gives people the tools they need with business accounts.

**"We trust our team."** Trust isn't the issue. Former staff, stale apps and assistants that read everything are.

**"Shadow AI is harmless."** It's where customer data leaves without anyone knowing. Bring it into the open; don't ban it.

**"We're too small for offboarding checklists."** Small teams lose the most when one person leaves with their tools, contacts and automations.

## What do the first two weeks look like?

Ten working days is enough to put a name and an access level on every tool.

| Day | Do | Output |
| --- | --- | --- |
| 1 | Name an owner for every memory tool | Owners |
| 2 | Name backups for core systems | Backups |
| 3 | Agree protected hours | Calendars |
| 4 | Build the access map for each memory tool | Access map |
| 5 | Revoke stale connected apps | Exposure cut |
| 6 | Cut admins to owner and backup | Fewer admins |
| 7 | Remove former staff and contractors | Clean accounts |
| 8 | Review file sharing before widening any assistant | Sharing tightened |
| 9 | Publish the approved list and three data rules | Shadow AI addressed |
| 10 | Add offboarding steps | Checklist live |

## Three ways to map owners and permissions

| Approach | What you do | Best when | Start here |
| --- | --- | --- | --- |
| **On your own** | Follow this chapter's steps and fill in the matching table in the free workbook | You have an owner with a few hours a week and a team of under 20 | [The 2027 Stack Audit workbook](https://lowob.com/downloads/lowob-2027-stack-audit.pdf) |
| **With the right tools** | Use the tool categories that do this job well, and score each tool before you commit ([Chapter 9](https://lowob.com/research/company-brain/09-tool-scorecard/)) | You know the job and want the tooling right | [Security and governance](https://lowob.com/synapse/stack/#dir-gov) in the **lowob** SYNAPSE directory, and our [2027 picks](https://lowob.com/research/lowob-top-picks-2027-ai-governance/) |
| **With us** | We run it with you as part of **lowob** SYNAPSE: audit, pilot, build or run | You'd rather move faster, or nobody has the time | [Book a free one-hour consultation](https://lowob.com/contact/?offer=synapse&source=brain-ch06-ways) |

Not sure which tools you need at all? The [2027 stack builder](https://lowob.com/synapse/stack/) asks seven questions and gives you a starting stack by layer.

## More from **lowob** RESEARCH

* [The permission problem when commercial context leaks](https://lowob.com/research/the-permission-problem-when-commercial-context-leaks/)
* [AI governance framework template](https://lowob.com/research/ai-governance-framework-template/)
* [What is shadow AI?](https://lowob.com/research/what-is-shadow-ai/)
* [What is AI governance?](https://lowob.com/research/what-is-ai-governance/)

## If you already know this:

Two findings matter most and are fast to fix: connected apps with read access to company email or files, and AI assistants inheriting loose file sharing. Revoke the first and tighten the second before anything else. Then write ownership into offboarding, so the "owner left" finding never recurs.

## What we'd do

1. **Name an owner and backup** for every memory-holding tool this week.
2. **Export the connected-apps list** from your workspace admin console and revoke anything unrecognized.
3. **Cut admins** on core systems to the owner and backup.
4. **Review file sharing** before switching on or widening any workspace AI assistant.
5. **Publish the approved list** and the three-line "never put this into an unapproved tool" rule.
6. **Add ownership transfer and access removal** to your offboarding checklist.

## Common questions

**Who should own AI tools in a small company?**
A named person for each tool, usually whoever relies on it most, with protected time and a backup for core systems. One person can own several tools, but not more than they have time for.

**What is least privilege?**
Giving each person, app and agent only the access its job needs. For small companies it mostly means fewer admins, fewer connected apps and tighter file sharing.

**How do we handle shadow AI?**
Ask without punishment, publish a short approved list that covers the jobs people need, say clearly what data may never go into unapproved tools, and approve new tools quickly.

**Do AI assistants see everything in our workspace?**
They usually see what the person using them can see. If your file sharing is loose, the assistant inherits that. Tighten sharing before widening access.

**Should agents use a person's account?**
No. Give agents their own accounts or keys so their actions are traceable and they can be switched off without locking a person out.

## Next move

Export your connected-apps list today and revoke what nobody recognizes. Then read [Chapter 7: trace one handoff end to end](https://lowob.com/research/company-brain/07-trace-one-handoff/). The [workbook](https://lowob.com/downloads/lowob-2027-stack-audit.pdf) has the ownership table. To run it with us, [book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse&source=brain-ch06)Starts with a free one-hour consultation..

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)Starts with a free one-hour consultation.[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

Previous: [Chapter 5: Inventory every tool](https://lowob.com/research/company-brain/05-tool-inventory/) · Next: [Chapter 7: Trace one handoff](https://lowob.com/research/company-brain/07-trace-one-handoff/)

## Sources

* [IT Brief: Shadow AI use surges as staff trade security for speed (BlackFog, Jan 2026)](https://itbrief.com.au/story/shadow-ai-use-surges-as-staff-trade-security-for-speed)
* [The Register: Bosses blinded by confidence about shadow AI use (May 2026)](https://www.theregister.com/ai-ml/2026/05/27/bosses-blinded-by-confidence-about-shadow-ai-use-by-workers/5247275)
* [Help Net Security: Turns out the C-suite loves shadow AI (TrustedTech, May 2026)](https://www.helpnetsecurity.com/2026/05/25/trustedtech-workplace-shadow-ai-use-report/)
* [Deloitte: GenAI Workforce Survey 2026, shadow AI](https://www.deloitte.com/uk/en/issues/generative-ai/genai-workforce-survey-shadow-ai.html)

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Who owns each tool, and who can see what. **lowob** RESEARCH. Published 2 December 2026, updated 2 December 2026. [https://lowob.com/research/company-brain/06-owners-and-permissions/](https://lowob.com/research/company-brain/06-owners-and-permissions/)

BibTeX

```
@online{lowob202606ownersandpermissions,
  author  = {{lowob SYNAPSE}},
  title   = {Owners and permissions: who owns each tool, and who can see what},
  organization = {lowob},
  date    = {2026-12-02},
  urldate = {2026-12-02},
  url     = {https://lowob.com/research/company-brain/06-owners-and-permissions/}
}
```

Using a chart? Each chart has its own link (for example [https://lowob.com/research/company-brain/06-owners-and-permissions/#figure-1](https://lowob.com/research/company-brain/06-owners-and-permissions/#figure-1)). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

Changelog

* 2 Dec 2026: First published.

[All Research](https://lowob.com/research/#all)

## Content List

1. [Key facts](#key-facts)
2. [Why do owners and permissions come second?](#why-do-owners-and-permissions-come-second)
3. [Step 1: name an owner for every tool](#step-1-name-an-owner-for-every-tool)
4. [Step 2: map who can see and do what](#step-2-map-who-can-see-and-do-what)
5. [Step 3: close access that's wider than it should be](#step-3-close-access-thats-wider-than-it-should-be)
6. [Step 4: bring shadow AI into the open](#step-4-bring-shadow-ai-into-the-open)
7. [The ownership table](#the-ownership-table)
8. [From people to agents](#from-people-to-agents)
9. [A worked example: the consultancy's permission rules](#a-worked-example-the-consultancys-permission-rules)
10. [The offboarding checklist](#the-offboarding-checklist)
11. [How does this change by type of business?](#how-does-this-change-by-type-of-business)
12. [The approved list, worked example](#the-approved-list-worked-example)
13. [Where do owners and permissions fit in the company brain?](#where-do-owners-and-permissions-fit-in-the-company-brain)
14. [How do you know the ownership map is working?](#how-do-you-know-the-ownership-map-is-working)
15. [Why do teams push back on this pass?](#why-do-teams-push-back-on-this-pass)
16. [What do the first two weeks look like?](#what-do-the-first-two-weeks-look-like)
17. [Three ways to map owners and permissions](#three-ways-to-map-owners-and-permissions)
18. [More from lowob RESEARCH](#more-from-lowob-research)
19. [If you already know this:](#if-you-already-know-this)
20. [What we'd do](#what-wed-do)
21. [Common questions](#common-questions)
22. [Next move](#next-move)
23. [Sources](#sources)
24. [How to cite this](#cite-this-heading)
