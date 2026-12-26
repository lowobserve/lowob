# Keep work and personal AI apart from day one

Source: https://lowob.com/research/personal-os/04-the-firewall/
Publisher: lowob (https://lowob.com/)
Author: lowob CORTEX
Published: 2026-12-03
Updated: 2026-12-23
Function: Strategy

> Summary: Why your personal assistant and your work assistant must never share accounts, memory or connections, and how to set up the four walls and the crossover rules.

Give your work AI and your personal AI separate accounts, memories, connections and browser profiles, so neither one ends up holding data the other side never agreed to share.

*Updated December 23, 2026 · Next review: June 2027*

Destination: your digital twin. Nobody's there yet, and keeping work and home apart is part of how you build toward it.

Read this first

Have you ever pasted something from work into your personal ChatGPT, or the other way round?

**In this chapter:** how to keep your work AI and your personal AI apart.

**You'll leave with:** a short check you can run tonight.

New here? You can start with this chapter. A personal OS is a few short notes and files about your life, kept somewhere you own, that any AI assistant can read and follow.

**IN SHORT:** Your personal OS and your company's brain must never share an account, a memory, a connection or a device profile, and the reason is practical. A personal assistant that has read work email holds your employer's data on terms your employer never agreed to, and a work assistant that knows about your health, money or family holds your life on terms you never agreed to, in an account you'll lose the day you leave. The line is already blurred, and in one security vendor's 2026 study, 64.5% of the activity on personal AI accounts was work. The fix is four walls (accounts, memory, connections, devices) plus a short list of crossover rules for the things that legitimately move between them, like your calendar availability. Build the walls before you connect anything.

**Go deeper:** [The Permission Problem: When Commercial Context Leaks](https://lowob.com/research/the-permission-problem-when-commercial-context-leaks/) shows how leaks happen at work, and [What Is Shadow AI?](https://lowob.com/research/what-is-shadow-ai/) explains why employers care.

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| 64.5% of activity on personal AI accounts was work, and 45.6% of personal AI activity ran on enterprise plans their employers pay for (1.9 million session minutes over seven weeks to April 2026) | May 2026 | [IT Brief, citing Harmonic Security](https://itbrief.com.au/story/employees-use-personal-ai-accounts-for-work-study-finds) |
| 89% of US workers at companies with 500 or more employees and paid AI access had entered company data into AI, 79% had entered something especially sensitive, and 31% had entered login credentials or API keys | Jul 2026 | [Zapier](https://zapier.com/blog/sharing-with-ai/) |
| 38% of 500 US workers surveyed had put work information into a personal AI account their employer doesn't control; only 35.8% said their employer has a clear written AI policy | Jul 2026 | [Kolmogorov Law survey, via KEYT](https://keyt.com/stacker-ai/2026/07/30/nearly-2-in-5-us-workers-have-put-company-information-into-personal-ai-accounts-and-most-dont-know-it-can-be-illegal/) |
| 43% of people using personal AI accounts for work said they wanted to keep that use private from their employer | Jul 2026 | [Zapier survey, via WSB-TV](https://wsbtv.com/news/79-workers-have/YG44FEP3IQ7QZKV6VTUIQY7ZS4) |

![Most activity on personal and free AI accounts is work: 64.5% of activity on personal and free-tier accounts is business use; 45.6% of personal AI activity runs on employer plans; 38% of US workers put work information in personal AI accounts.](https://lowob.com/assets/research/personal-os/04-the-firewall-1.svg)

*Chart: **lowob** RESEARCH. Sources: Harmonic Security, May 2026; Kolmogorov Law, Jul 2026.*

## Why does the firewall come before everything else?

Because the leaks run both ways, and both are hard to undo.

**Work into personal.** When you paste a client email, a deck or a spreadsheet into your personal assistant, that data now sits in an account your employer doesn't control, under terms it never accepted, and the built-in memory may keep pieces of it. Depending on your contract and where you live, that can breach confidentiality terms, and a law firm's 2026 survey found 64.4% of workers didn't know it can sometimes break the law. It's also how a personal assistant ends up confidently mixing a client's details into a note to your family.

**Personal into work.** When you ask the work assistant about a medical result, a loan or a family matter, that history sits in an account your employer administers. Company admins can often see usage, some can see content, and the assistant's memory may bring your private context up in a work draft. And when you leave the company, you lose access to everything you put there, while they may keep it.

The data says this isn't an edge case. Harmonic Security, which sells AI security tools, found that 64.5% of the activity on personal AI accounts was work, and that nearly half of people's personal AI use ran on plans their employer pays for. It's easy to use whichever assistant is open, so the firewall's job is to make sure the open one is the right one.

## The four walls

![The four walls between personal and work: accounts, memory, connections, devices.](https://lowob.com/assets/research/personal-os/04-the-firewall-2.svg)

*Chart: **lowob** RESEARCH.*

### Wall 1: accounts

Anything that holds memory or connects to data gets its own separate sign-in.

- **Assistant:** a personal account on your personal email; the work account on your work email. Never sign in to one with the other's address.
- **Email and calendar:** life admin goes to a personal address. Move bills, banks, insurers, doctors, schools and subscriptions off your work email now, since you'll lose that address when you leave.
- **Drive:** keep personal documents in a personal drive, and not in a "Personal" folder on the work drive.
- **Password manager:** a personal vault for personal accounts. If your employer provides one, that's for work accounts only.

### Wall 2: memory

Each assistant should only remember its own side of your life.

- Read the memory in each account ([Chapter 1](https://lowob.com/research/personal-os/01-your-life-is-a-fingerprint/) asked you to). Delete anything that belongs on the other side.
- Turn off memory in the work assistant for anything personal, or use its temporary or incognito mode for the occasional personal question. It's better still not to ask it personal questions at all.
- Keep your core files ([Chapter 3](https://lowob.com/research/personal-os/03-own-the-core/)) in your personal drive. A work version of your profile, if you want one, is a different, shorter file that says nothing about your private life.

### Wall 3: connections

Each assistant connects only to its own side.

- The personal assistant connects to personal email, calendar, drive and, if you choose, a read-only money view, and it never connects to work email, Slack, CRM or work drive.
- The work assistant connects only to what your employer approves, and never to personal email or bank accounts.
- Check the connected-apps list on both sides now. Remove anything that crosses ([Chapter 8](https://lowob.com/research/personal-os/08-permissions-and-scorecard/)).

### Wall 4: devices and browsers

The browser is the easiest place for the walls to leak.

- Use separate browser profiles for work and personal, each signed in to its own accounts. Assistant extensions and sidebars installed in the work profile only see work; in the personal profile, only personal.
- On a work laptop, assume your employer can see what's on it. Keep personal assistants off it, or at minimum in a separate profile you'd be comfortable with them seeing.
- On your phone, use the separate work profile or app container if your phone and employer support it.

## The crossover rules

Some things do need to cross, so write down exactly what they are and how they get across.

| What crosses | Direction | How | Rule |
| --- | --- | --- | --- |
| Your availability | Personal → work | Free/busy only, from the personal calendar into the work calendar | Show "busy," never the title or details |
| Work hours | Work → personal | A recurring block on the personal calendar | The personal assistant knows when you're working, with no detail on what |
| Expense receipts | Personal → work | Forward the single receipt to the work expense tool | Never connect the personal bank to work tools |
| Your work contacts who are also friends | Both | One entry on each side, each with only its own context | No shared contact database |
| Professional development, job search | Personal only | Personal assistant, personal email | Never on employer systems |
| Self-employed or founder? Company money | Company only | Company accounts, company tools | Personal and business finances never in one view |

That last row is an easy one for founders and the self-employed to get wrong. If you run a company, its books, clients and team belong in the company's systems and get governed the company's way, which is what [**lowob** SYNAPSE](https://lowob.com/synapse/) builds for businesses and why the personal OS is a separate thing. Your personal OS may know that you run a company and when you're busy with it, but it shouldn't hold the company's data.

## What about founders and the self-employed?

When you are the company, the walls can feel artificial, but they're worth building anyway for three reasons.

1. **Clients and partners will ask.** Security questionnaires now ask where client data goes and which AI tools touch it, and "My personal ChatGPT" isn't an answer that'll survive a review.
2. **The company may outlive your role in it.** If you sell it, take on partners or hire a successor, the company's memory needs to go with the company, and your personal account is the wrong home for it.
3. **Taxes and liability.** Mixing personal and business records makes tax season harder and can weaken the separation between you and your company. Talk to your accountant, and know that the firewall makes their job easier.

The setup is the same four walls, with the company as the "work" side: a company domain for business email, company accounts for business AI, company drive for business files.

## What if my employer doesn't give me an AI assistant?

Then you have three honest options. You can ask for one, you can use your personal assistant only for work that contains no company, client or colleague information (general research, learning, drafting from scratch), or you can leave AI out of that work. What you shouldn't do is paste company data into a personal account and hope.

## How to tell your firewall is working

| Test | Pass if |
| --- | --- |
| Ask your personal assistant what it knows about your employer's clients | It knows nothing beyond the company name |
| Ask your work assistant what it knows about your family, health or money | Nothing |
| Check connected apps on your personal Google, Apple or Microsoft account | No work tools |
| Check connected apps on your work account | No personal email, bank or drive |
| Imagine you left your job today | You lose nothing personal |
| Open your personal browser profile | Signed in to personal accounts only |

## What does a leak across the wall actually look like?

It's rarely dramatic, and it's usually one of these:

| Leak | How it happens | The wall that stops it |
| --- | --- | --- |
| A client file in your personal assistant | You pasted it in to get help with a deadline at 11 p.m. | Accounts: work tasks happen in the work assistant or not at all |
| Your health or family details in a work tool | A personal note synced into a work notebook | Memory: no shared history, no shared notes app |
| A personal assistant reading your work inbox | You connected your work email to a personal account "just to try it" | Connections: work email connects only to tools your employer approved |
| Work content on a personal phone backup | A work app's files saved to personal cloud storage | Devices: a work profile, or a separate device |
| Your employer's AI seeing your private life | Personal questions asked in the work assistant | Accounts again: the work assistant is for work |

## What are the red flags that your wall has a gap?

- One email account receives both personal and work mail.
- Your personal assistant suggests something it could only know from work.
- You've pasted work content into a personal tool in the last month.
- Your work laptop syncs to a personal cloud drive.
- You can't say which assistant your employer allows, or whether it keeps your prompts.

## What changes for different kinds of work?

| Your situation | What the wall looks like |
| --- | --- |
| Employee with an approved work assistant | Two assistants, two accounts. Work never enters personal; personal never enters work. |
| Employee with no approved assistant | Don't use a personal assistant for work content. Use it for your own learning and planning, with no client or company data. |
| Self-employed or founder | You own both sides, but the wall still matters: client confidentiality, tax records and audits. Separate workspaces, separate stores. |
| Regulated work (health, finance, law) | Assume no personal tool may touch work data. Check your firm's policy before anything else. |
| Two jobs or a side business | Three spaces, kept apart. Each client or employer gets its own. |

## How long does it take to build the wall?

It takes about an afternoon for most people. In that time you create or confirm separate accounts, move any work files out of personal storage, disconnect work email from personal tools, and set up a work profile on your phone if your employer offers one. Writing the crossover rules takes another half hour.

## How will you know the wall holds?

![The firewall over 90 days: day 30, separate accounts and stores; day 60, a crossover test with made-up data passes; day 90, the quarterly firewall check is booked and nothing has crossed unapproved.](https://lowob.com/assets/research/personal-os/04-the-firewall-3.svg)

*Chart: **lowob** RESEARCH.*

The wall holds if neither assistant can tell you about something you planted on the other side. Make up a client and put it in a work file, make up a family appointment and put it on your personal calendar, then ask your personal assistant about the client and your work assistant about the appointment. The most your work side should ever show is a "busy" block at that time.

## Three ways to build the wall

|  | On your own | With the right tools | With **lowob** |
| --- | --- | --- | --- |
| What it looks like | The firewall check worksheet, once a quarter | A password manager with separate vaults and a phone work profile ([security picks](https://lowob.com/research/lowob-top-picks-2027-security-and-privacy/)) | [**lowob** CORTEX](https://lowob.com/contact/?offer=cortex&source=pos-ch04-ways) sets up the spaces and crossover rules; [**lowob** SYNAPSE](https://lowob.com/synapse/) does the company side |
| Best for | Employees with simple setups | Founders and the self-employed | Anyone handling client or regulated data |

## Tools for this chapter

To compare the apps that do this job, start with these two lists in **lowob** CORTEX. Each one says what the app can read, what it can do on its own and what it costs.

- [The Best Password Managers and Data Removal Services for 2027](https://lowob.com/cortex/stack/passwords-and-privacy/)
- [The Best AI Email and Calendar Apps for 2027](https://lowob.com/cortex/stack/email-and-calendar/)
- [Build your own stack with **lowob** CORTEX](https://lowob.com/cortex/builder/)

## Scenario

Maya, a tax partner, writes one rule at the top of her assistant's profile, which is never to accept anything about a client. The firewall is the reason she can use a personal assistant at all. (Composite example.)

Read the portrait: [A Personal OS for Lawyers and Accountants: Client Secrets Stay Out](https://lowob.com/research/personal-os-for-lawyers-and-accountants/)

## More from lowob RESEARCH

- [What Is an AI Acceptable Use Policy?](https://lowob.com/research/what-is-an-ai-acceptable-use-policy/): what your employer's policy should say.
- [What Is Permission-Aware Retrieval?](https://lowob.com/research/what-is-permission-aware-retrieval/): how company systems decide who sees what.
- [Owners and Permissions](https://lowob.com/research/company-brain/06-owners-and-permissions/): the company side of the wall.
- [What Is Zero Data Retention?](https://lowob.com/research/what-is-zero-data-retention/): what happens to what you type.

## What the research says, in plain English

Three research findings help explain why it's worth the effort to draw a clear line between work and personal AI.

**1. Work and home are different roles, and switching between them takes effort.** Researchers who study daily life describe work and home as roles people move between many times a day, where every switch has a small cost and blurred lines make the switching harder. [1]

What it means for you: with separate accounts and browser profiles the switch happens automatically, and you don't have to think about which assistant you're talking to.

**2. Feeling in control helps.** A study of professionals, some of whom worked from home, found that the ones who felt in control of where, when and how they worked reported less conflict between family and work. [2]

What it means for you: decide your crossover rules on purpose, write them down and stick to them.

**3. Privacy is about information staying where it was shared.** An influential way of thinking about privacy says the problem is information moving out of the setting you shared it in, like a health detail you told your family ending up in a work tool. [3]

What it means for you: for anything that might cross, ask whether the person who shared it would expect it to end up there.

**What isn't known yet.** This research is older than AI assistants that remember. People are only starting to measure how much personal detail drifts into work tools, and the reverse, and it's mostly security companies doing it rather than independent researchers.

## If you already know this:

The walls are boring to set up, but everything you connect later depends on them. You want separate accounts, memories, connections and browser profiles, plus a short written list of what crosses, which for most people is free/busy time, a work-hours block and receipts one at a time. Do it now while each side is small, because separating them later means reading through years of mixed memory.

## What lowob would do

1. **Move every life-admin account off your work email** this week.
2. **Read both assistants' memories** and delete anything from the other side.
3. **Make two browser profiles** and move each assistant's extension to the right one.
4. **Review connected apps** on both your personal and work accounts; remove crossings.
5. **Write your crossover rules** in your Permissions file, using the table above.
6. **Founders:** list the company data you currently hold in personal tools, and move it.

## Worksheet: the firewall check

| Wall | Personal side | Work side | Crossings found | Fixed? |
| --- | --- | --- | --- | --- |
| Accounts |  |  |  |  |
| Memory |  |  |  |  |
| Connections |  |  |  |  |
| Devices and browsers |  |  |  |  |
| Crossover rules written? |  |  |  |  |

## Common questions

**Should I use my personal ChatGPT or Claude for work?** Only if your employer explicitly allows it, and even then keep client and confidential data out. Without that permission, don't put any company, client or colleague information in it. Use the tool your employer provides, or ask for one.

**Can my employer see my AI chats?**
On an employer-provided account, often yes: admins can typically see usage and sometimes content, depending on the plan and settings. Assume they can. Your personal account on your personal email is different, but not if you use it on a work device they monitor.

**What should never cross from work to personal?**
Client, customer, colleague and company data of any kind, including documents, emails, numbers and credentials.

**What can safely cross?** Free/busy availability (like "busy 2 to 3 p.m."), a work-hours block, and individual receipts forwarded for expenses. Approve each kind of thing yourself, never pass raw records, and keep the written list short.

**I'm self-employed. Do I really need two of everything?** Two accounts, yes, with one for the business and one for your life. It protects your clients, makes tax time easier, and means the business can be sold or handed over cleanly.

## Next move

Run the firewall check above, then read [Chapter 8: what your assistant can see](https://lowob.com/research/personal-os/08-permissions-and-scorecard/) and, when you're ready to act, [Chapter 23: what it may do alone](https://lowob.com/research/personal-os/23-guardrails/). For your own life, [book **lowob** CORTEX](https://lowob.com/contact/?offer=cortex&source=pos-ch04). For your company's side of the wall, [book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse&source=pos-ch04), and see [The Company Brain's chapter on owners and permissions](https://lowob.com/research/company-brain/06-owners-and-permissions/) and [its chapter on human gates](https://lowob.com/research/company-brain/20-human-gates/) for the rules there.

*Previous: [Chapter 3: Own the core, rent the parts](https://lowob.com/research/personal-os/03-own-the-core/) · Next: [Chapter 5: The life audit](https://lowob.com/research/personal-os/05-the-life-audit/)*

## Changelog

- December 23, 2026: Stated Harmonic's 64.5% figure the way Harmonic defines it, added the sample behind the 38% survey, and wrote out how to test that the wall holds.
- December 23, 2026: Clarified what the Harmonic and Zapier surveys measured, narrowed a finding about control and work-life conflict, and merged two pairs of overlapping answers.
- **Dec 3, 2026:** Expanded to the full **lowob** RESEARCH chapter template: red flags, household variations, timing, a 90-day chart, three ways to do it, more from **lowob** RESEARCH, new questions and the series pager. Series framed as building your personal OS in 2027.
- **Dec 3, 2026:** Facts and links rechecked; voice pass; chart drawn to the **lowob** RESEARCH style.
- **Dec 3, 2026:** First published as Chapter 4 of The Personal OS.

## References

1. Ashforth, B. E., Kreiner, G. E., & Fugate, M. (2000). All in a day's work: Boundaries and micro role transitions. *Academy of Management Review, 25*(3), 472-491.
2. Kossek, E. E., Lautsch, B. A., & Eaton, S. C. (2006). Telecommuting, control, and boundary management: Correlates of policy use and practice, job control, and work-family effectiveness. *Journal of Vocational Behavior, 68*(2), 347-367.
3. Nissenbaum, H. (2004). Privacy as contextual integrity. *Washington Law Review, 79*(1), 119-157.

## Sources

- [IT Brief: Employees use personal AI accounts for work (Harmonic Security, May 2026)](https://itbrief.com.au/story/employees-use-personal-ai-accounts-for-work-study-finds)
- [SecurityBrief UK: Harmonic Security study details (May 2026)](https://securitybrief.co.uk/story/employees-use-personal-ai-accounts-for-work-study)
- [Zapier: 79% of workers have entered sensitive info into AI (Jul 2026)](https://zapier.com/blog/sharing-with-ai/)
- [WSB-TV: Zapier survey findings (Jul 2026)](https://wsbtv.com/news/79-workers-have/YG44FEP3IQ7QZKV6VTUIQY7ZS4)
- [KEYT: Kolmogorov Law survey on personal AI accounts (Jul 2026)](https://keyt.com/stacker-ai/2026/07/30/nearly-2-in-5-us-workers-have-put-company-information-into-personal-ai-accounts-and-most-dont-know-it-can-be-illegal/)

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** CORTEX (2026). Keep work and personal AI apart from day one. **lowob**. Published December 3, 2026, updated December 23, 2026. [https://lowob.com/research/personal-os/04-the-firewall/](https://lowob.com/research/personal-os/04-the-firewall/)

BibTeX

```
@online{lowob2026thefirewallseparatingper,
  author = {{lowob CORTEX}},
  title = {The firewall: separating personal and professional AI from day one},
  organization = {lowob},
  date = {2026-12-03},
  url = {https://lowob.com/research/personal-os/04-the-firewall/}
}
```

Using a chart? Each chart has its own link (for example https://lowob.com/research/personal-os/04-the-firewall/#figure-1). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.
