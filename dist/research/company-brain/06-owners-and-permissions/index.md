# Who should own each AI tool, and who can see what?

Source: https://lowob.com/research/company-brain/06-owners-and-permissions/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-02
Updated: 2026-12-23

> Summary: AI tool access control for small teams: name owners, map who can see what, close wide access and handle shadow AI with an approved list.

Name an owner for every tool, and write down which people and AI agents can read and act on its data.

*Updated December 23, 2026 · Next review: June 2027*

Read this first

Could you say right now who in your company can see every client file?

**In this chapter:** who owns each tool, and who can see what.

**You'll leave with:** a simple table of owners and access, with the gaps to close first.

New here? You don't need the earlier chapters. A company brain is what your company knows and how it decides, written down somewhere you own, so any AI tool can read it.

The 60-second version

Every AI tool should have one named owner, a current employee who relies on it and has time to look after it, with a backup for core systems. AI tool access control means that owner is named, and there's a written answer to who can see the tool's data and who, or what, can act with it. It's easy to lose track of both, because tools stick around long after the people who set them up, AI features can read more than anyone intended, and about half of workers in two 2026 surveys said they use AI tools their employer hasn't approved. This pass fixes that in four steps, where you name owners, map access, close what's too wide, and bring shadow AI into the open with a short approved list instead of a ban. You come out with an ownership table and an access map, and those become the foundation for the agent permission table in [Chapter 15](https://lowob.com/research/company-brain/15-the-actions-layer/).

**Do this first:** **Name an owner and backup** for every memory-holding tool this week.

Short on time? Start with [how to build a company brain in 5 steps](https://lowob.com/research/build-your-company-brain/).

> **Run this pass with the free workbook.** [The 2027 Stack Audit workbook](https://lowob.com/downloads/lowob-2027-stack-audit.pdf) has the blank ownership and permission tables.

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| 49% of 2,000 UK and US employees, at companies with more than 500 people, said they use AI tools their employer hasn't approved | Jan 2026 | [BlackFog via IT Brief](https://itbrief.com.au/story/shadow-ai-use-surges-as-staff-trade-security-for-speed) |
| 90% of 292 executives were confident in their organization's visibility into AI tools, while 52% of 492 knowledge workers said they use unapproved ones; 16% listed login credentials and passwords among the data employees routinely share with AI tools | Mar 2026 | [Okta](https://www.okta.com/newsroom/articles/ai-agents-at-work-2026-agentic-enterprise-security/) |
| 65% of decision-makers said they use unapproved AI tools, against 31% of employees below that level (US and UK respondents) | May 2026 | [Help Net Security, on TrustedTech](https://www.helpnetsecurity.com/2026/05/25/trustedtech-workplace-shadow-ai-use-report/) |
| 46% of UK GenAI users use free tools at work; 17% pay for their own (survey of 25,000 UK workers) | May to Jun 2026 | [Deloitte GenAI Workforce Survey 2026](https://www.deloitte.com/uk/en/issues/generative-ai/genai-workforce-survey-shadow-ai.html) |

![In Okta's March 2026 survey, 90% of executives were confident in their visibility into AI tools, while 52% of knowledge workers said they use unapproved ones. 16% listed login credentials and passwords among the data employees routinely share with AI tools.](https://lowob.com/assets/research/company-brain/06-owners-and-permissions-1.svg)

Chart: **lowob** RESEARCH. Source: Okta, March 2026.

## Why do owners and permissions come second?

The inventory ([Chapter 5](https://lowob.com/research/company-brain/05-tool-inventory/)) tells you what you have, and this pass tells you who's responsible for it and who it exposes. If you skip it:

- Tools drift, because settings change after updates and integrations break quietly, and nobody notices until a customer does.
- Access spreads, with every new hire, contractor and connected app widening who can see customer data.
- AI features read everything a user can. An assistant switched on inside your workspace can usually read any file the person asking can read, and in a small company with loose sharing that can be every file.
- Nobody can answer a security questionnaire, so "Who has access to our data in your systems?" turns into a week of guessing.

There's also a gap between what leaders believe and what's going on. In a March 2026 survey for Okta, 90% of executives said they were confident in their organization's visibility into AI tools, while 52% of knowledge workers said they use unapproved ones, and 16% listed login credentials and passwords among what gets shared with AI tools. Okta sells identity software, so take it as a sign and not proof. A TrustedTech report found that decision-makers were about twice as likely as the employees below them to use unapproved tools (65% against 31%), which means this isn't only a junior-staff problem. A policy alone won't fix it.

![Four steps: name owners, map access, close what's too wide, open up shadow AI.](https://lowob.com/assets/research/company-brain/06-owners-and-permissions-2.svg)

Chart: **lowob** RESEARCH.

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

1. **One owner, by name.** That means a person, not "marketing" or "the team."
2. **One backup.** For core systems like your CRM, workspace and memory store, name a second person who could take over for a month. For any other tool that holds memory, it's enough to write down who'd step in.
3. **Protected time.** A core system needs about two hours a week, and a simple tool may need an hour a month. Write it down, and if nobody has the time, that's a finding.
4. **Owners are current employees.** When someone leaves, ownership moves before their last day ([Chapter 24](https://lowob.com/research/company-brain/24-running-it/)).

**What to look for:** tools owned by someone who's left, tools "owned" by whoever pays the invoice but managed by nobody, and one person who owns twelve things and has time for three. In the illustrative 22-person agency example from [Chapter 5](https://lowob.com/research/company-brain/05-tool-inventory/), four tools had owners who'd left, including the automation that synced leads to the CRM, which turned out to be duplicating every inbound lead.

## Step 2: map who can see and do what

For each tool that holds memory, fill in an access map, and keep it to four levels.

| Level | Can |
| --- | --- |
| **Admin** | Change settings, add people, connect apps, export everything |
| **Edit** | Create and change records |
| **View** | Read records |
| **Connected** | Apps, integrations and AI features with access via API or sign-in grant |

The fourth row is easy to miss. An app that's been granted access to company email through a "sign in with" button can often keep that access until someone revokes it, even after the person who connected it has stopped using it. Your workspace admin console lists these grants. Review every one of them in this step.

**A simple access map for one tool:**

| Tool | Admins | Edit | View | Connected apps and AI features | Data exposed |
| --- | --- | --- | --- | --- | --- |
| CRM | 2 named | Sales team (6) | Leadership (3) | Notetaker, email sync, enrichment tool, CRM's own AI assistant | All contacts, deals, call notes |

Do this for every tool that holds memory, which for a team of 10 to 50 is usually eight to fifteen rows.

## Step 3: close access that's wider than it should be

Work through the map with one principle in mind, which is that each person, app and agent gets the least access it needs to do its job and no more. Security teams call this least privilege, and for a small company it comes down to six checks.

| Check | What to look for | Fix |
| --- | --- | --- |
| **Too many admins** | More than two or three people with admin rights on a core system | Reduce to the owner and backup |
| **Former staff and contractors** | Accounts still active after someone left | Remove the same day; make it part of offboarding |
| **Stale connected apps** | Apps nobody recognizes or uses, with read access to email, calendar or files | Revoke |
| **Shared logins** | One account used by several people | Individual accounts, so actions can be traced |
| **AI features reading too much** | An assistant that can read every file anyone can read | Tighten the underlying file sharing first; then limit the assistant's scope where the tool allows |
| **Training on your data** | AI features that use your content to train vendor models | Turn off where your contracts or policy require; record the setting |

The fifth row needs some care. AI assistants inside workspace suites usually respect your existing file permissions, so they inherit years of loose sharing. "Anyone with the link" and "everyone in the company" settings were harmless when files were hard to find, but they're a real exposure once an assistant can surface a file in a sentence. Fix the sharing as well as the assistant.

## Step 4: bring shadow AI into the open

Shadow AI is AI used for work without the company knowing or approving it, and the 2026 surveys suggest it's common. In the BlackFog and Okta surveys, about half of workers said they use AI tools their employer hasn't approved, though BlackFog only asked people at companies with more than 500 staff, so yours may look different. Deloitte found that 46% of UK GenAI users use free tools at work and 17% pay for their own, and some of those tools will have been approved.

A ban on its own is unlikely to work, since people use these tools because they help. In the [TrustedTech report](https://www.helpnetsecurity.com/2026/05/25/trustedtech-workplace-shadow-ai-use-report/), nearly a third of respondents said they'd keep using AI tools even if the rules prohibited them and they could be disciplined for it. Here's what to do instead in a small team:

1. **Ask without punishment.** Use the inventory question from [Chapter 5](https://lowob.com/research/company-brain/05-tool-inventory/), and promise that nothing gets canceled for being listed.
2. **Publish a short approved list.** For most small teams that's one general assistant that also covers writing and one notetaker, each on a business account, plus whatever covers the other jobs people were using shadow tools for.
3. **Say what data may never go into an unapproved tool.** That's customer data, financials, contracts and anything under NDA, and credentials shouldn't go into any AI tool, approved or not. Three lines are enough to say it.
4. **Give a fast route to approval.** Someone sends a one-line request to the person who'd own the tool and gets an answer within a week, using the scorecard ([Chapter 9](https://lowob.com/research/company-brain/09-tool-scorecard/)).
5. **Make leaders go first.** If your decision-makers use unapproved tools more than their teams do, as the TrustedTech report found, the approved list has to cover what they actually use.
6. **Re-ask quarterly,** because new tools appear every month.

## The ownership table

This pass gives you one table, with the access map built into it, and it sits next to the inventory and the scorecard.

| Tool | Owner | Backup | Hours/month | Admins | Edit | View | Connected apps and AI | Access issues found | Fixed? |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |  |  |  |  |

## From people to agents

Everything in this chapter applies to agents too, and that's where it's heading. An agent is a new kind of user. It needs an owner, it should get the least access its job needs, and you need to be able to trace what it does. [Chapter 15](https://lowob.com/research/company-brain/15-the-actions-layer/) turns the access map into an agent permission table (what each agent may do alone, what needs a person's approval, and what only a person may do), and [Chapter 20](https://lowob.com/research/company-brain/20-human-gates/) covers how to keep those approvals meaningful.

Two rules carry straight across:

- **Every agent has a named human owner,** just like every tool.
- **No agent uses a person's login.** Give agents their own accounts or keys, so you can see what the agent did and switch it off without locking a person out.

## A worked example: the consultancy's permission rules

The four-partner consultancy **lowob** built a company brain for in 2026 (details changed) had a permissions problem that was about people before it was about software. Each partner brought decades of relationships, and merging them into one system was both the point and the risk.

![Five permission rules four partners agreed, with the reason for each.](https://lowob.com/assets/research/company-brain/06-owners-and-permissions-3.svg)

Chart: **lowob** RESEARCH.

The rules they agreed:

| Rule | Why |
| --- | --- |
| Every contact has one owner, the partner with the strongest relationship | No target hears from two partners in the same week |
| Each partner chooses how much of their network the others can see: all, names only, or private | Visibility needs consent |
| Agents can read everything for ranking, but drafts only go to the contact's owner | The system can spot an opportunity without exposing the relationship |
| Nothing sends automatically | Every message leaves from a partner's own inbox |
| Corrections to contact data need the owner's approval | Partners trust records they control |

The second rule is what made partners willing to share at all. It's also the trigger expected to move the firm to stage 2 first ([Chapter 4](https://lowob.com/research/company-brain/04-stage-1-to-stage-2/)), because stage 1's dashboard couldn't enforce row-level privacy.

## The offboarding checklist

A lot of ownership and access problems start the day someone leaves. Add these steps to your offboarding, with the transfers done before the person's last day and their access removed on it:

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

Step 6 is the newest one, and it's easy to miss. Automations and agents can keep running after the person who created them leaves, with nobody watching what they do.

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

Add three rules everyone can remember: no customer data in unapproved tools, no company credentials in any AI tool, and ask the owner before connecting anything to company email or files.

## Where do owners and permissions fit in the company brain?

Sort out people's access first, and agents then inherit the same rules.

| Direction | Chapter | Why |
| --- | --- | --- |
| Needs | [Chapter 5: The tool inventory](https://lowob.com/research/company-brain/05-tool-inventory/) | The inventory to assign owners to |
| Feeds | [Chapter 15: The actions layer](https://lowob.com/research/company-brain/15-the-actions-layer/) | Agent permissions built on the access map |
| Feeds | [Chapter 20: Human gates](https://lowob.com/research/company-brain/20-human-gates/) | Where agents stop for a person's approval |
| Feeds | [Chapter 14: Connections](https://lowob.com/research/company-brain/14-connections/) | Contact ownership |
| Feeds | [Chapter 24: Running it](https://lowob.com/research/company-brain/24-running-it/) | Offboarding and handovers |

## How do you know the ownership map is working?

![What good looks like for owners and permissions at 30, 60 and 90 days: Day 30: Owner and backup for every memory tool; Day 60: Approved list published; Day 90: Offboarding checklist used at least once.](https://lowob.com/assets/research/company-brain/06-owners-and-permissions-4.svg)

Chart: **lowob** RESEARCH.

| By day | You should see | If you don't |
| --- | --- | --- |
| 30 | Owner and backup for every memory tool; stale connected apps revoked | Admin lists still long: cut to owner and backup |
| 60 | Approved list published; shadow tools moving onto it | People still using personal accounts: the list doesn't cover their job |
| 90 | Offboarding checklist used at least once; nothing still listed under a leaver | Orphaned automations found: add step 6 to offboarding |

## Why do teams push back on this pass?

**"Locking things down will slow people down."** Least privilege only takes away access people don't need for their job, and the approved list gives people the tools they need on business accounts.

**"We trust our team."** That's fair, but trust isn't the issue here. Former staff, stale apps and assistants that read everything are.

**"Shadow AI is harmless."** It's how customer data can leave without anyone knowing. Bring it into the open instead of banning it.

**"We're too small for offboarding checklists."** A small team feels it more when one person walks out with their tools, contacts and automations.

## What do the first two weeks look like?

Ten working days is enough to put a name and an access level on each of your tools.

| Day | Do | Output |
| --- | --- | --- |
| 1 | Name an owner for every memory tool | Owners |
| 2 | Name backups, core systems first | Backups |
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
| **With the right tools** | Use the tool categories that do this job well, and score each tool before you commit ([Chapter 9](https://lowob.com/research/company-brain/09-tool-scorecard/)) | You know the job and want the tooling right | [Security and governance](https://lowob.com/synapse/stack/#dir-gov) in the **lowob** SYNAPSE directory, and the [2027 picks](https://lowob.com/research/lowob-top-picks-2027-ai-governance/) |
| **Done with you** | Run with you as part of **lowob** SYNAPSE: audit, pilot, build or run | You'd rather move faster, or nobody has the time | [Book a free one-hour consultation](https://lowob.com/contact/?offer=synapse&source=brain-ch06-ways) |

Still working out which tools you need? Answer the ten questions in the [2027 stack builder](https://lowob.com/synapse/builder/) and you'll get a starting stack by layer.

## More from lowob RESEARCH

- [The permission problem when commercial context leaks](https://lowob.com/research/the-permission-problem-when-commercial-context-leaks/)
- [AI governance framework template](https://lowob.com/research/ai-governance-framework-template/)
- [What is shadow AI?](https://lowob.com/research/what-is-shadow-ai/)
- [What is AI governance?](https://lowob.com/research/what-is-ai-governance/)

## If you already know this:

The two findings to fix first are connected apps that can read company email or files, and AI assistants that inherit loose file sharing. Revoke the apps and tighten the sharing, then write ownership into offboarding so you don't end up with tools whose owner has left again.

## What lowob would do

1. **Name an owner and backup** for every memory-holding tool this week.
2. **Export the connected-apps list** from your workspace admin console and revoke anything unrecognized.
3. **Cut admins** on core systems to the owner and backup.
4. **Review file sharing** before switching on or widening any workspace AI assistant.
5. **Publish the approved list** and the three-line "never put this into an unapproved tool" rule.
6. **Add ownership transfer and access removal** to your offboarding checklist.

## Common questions

**Who should own AI tools in a small company?** Each tool should have a named owner, usually whoever relies on it most, with protected time and a backup for core systems. One person can own several tools, but not more than they've got time for.

**What is least privilege?** Least privilege means giving each person, app and agent only the access its job needs. For a small company that's mostly fewer admins, fewer connected apps and tighter file sharing.

**How do we handle shadow AI?** Ask about it without punishing anyone, publish a short approved list that covers the jobs people need done, say clearly what data may never go into unapproved tools, and approve new tools quickly.

**Do AI assistants see everything in our workspace?** They usually see whatever the person using them can see, so if your file sharing is loose, the assistant inherits that. Tighten sharing before you widen access.

**Should agents use a person's account?**
No. Give agents their own accounts or keys so their actions are traceable and they can be switched off without locking a person out.

## Next move

Export your connected-apps list today and revoke what nobody recognizes. Then read [Chapter 7: trace one handoff end to end](https://lowob.com/research/company-brain/07-trace-one-handoff/). The [workbook](https://lowob.com/downloads/lowob-2027-stack-audit.pdf) has the ownership table. For help running it, [book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse&source=brain-ch06) and start with a free one-hour consultation.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

Previous: [Chapter 5: Inventory every tool](https://lowob.com/research/company-brain/05-tool-inventory/) · Next: [Chapter 7: Trace one handoff](https://lowob.com/research/company-brain/07-trace-one-handoff/)

## Sources

- [IT Brief: Shadow AI use surges as staff trade security for speed (BlackFog, Jan 2026)](https://itbrief.com.au/story/shadow-ai-use-surges-as-staff-trade-security-for-speed)
- [Okta: AI Agents at Work 2026 (survey of March 2026)](https://www.okta.com/newsroom/articles/ai-agents-at-work-2026-agentic-enterprise-security/)
- [Help Net Security: Turns out the C-suite loves shadow AI (TrustedTech, May 2026)](https://www.helpnetsecurity.com/2026/05/25/trustedtech-workplace-shadow-ai-use-report/)
- [Deloitte: GenAI Workforce Survey 2026, shadow AI](https://www.deloitte.com/uk/en/issues/generative-ai/genai-workforce-survey-shadow-ai.html)

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Who owns each tool, and who can see what. **lowob**. Published December 2, 2026, updated December 23, 2026. [https://lowob.com/research/company-brain/06-owners-and-permissions/](https://lowob.com/research/company-brain/06-owners-and-permissions/)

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

## Changelog

- December 23, 2026: Corrected which rule made the consultancy's partners willing to share their networks, and made the backup, approved-list and offboarding advice consistent.
- December 23, 2026: Matched the shadow AI figures to the original surveys, with sample sizes and dates, and corrected how the login credentials and decision-maker findings are described.
- Dec 2, 2026: First published.
