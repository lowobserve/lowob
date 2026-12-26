# The life audit: everything AI can now help with

Source: https://lowob.com/research/personal-os/05-the-life-audit/
Publisher: lowob (https://lowob.com/)
Author: lowob CORTEX
Published: 2026-12-03
Updated: 2026-12-23
Function: Strategy

> Summary: Map all 14 domains of your life that AI can now reach, from email and money to kids, health and home, and pick the three to start with. Takes two evenings.

Fourteen areas, from email and money to kids, pets and health, and how to pick the three to start with.

*Updated December 23, 2026 · Next review: June 2027*

Destination: your digital twin. Nobody's there yet, and a map of your own life is one of the things you'll need to build toward it.

Read this first

You might think your life has a dozen moving parts, but it can easily be sixty.

**In this chapter:** how to list every part of your life an assistant could help with.

**You'll leave with:** the three areas to start with.

New here? It's fine to start with this audit. A personal OS is a small set of notes and files about your life that you keep somewhere you own, and any AI assistant can read and follow them.

**IN SHORT:** It's hard to build a personal OS around a life you haven't mapped, so start with the life audit. It walks through 14 domains, from email and calendars to money, kids, pets, health, home, the car, documents and the people who matter, and asks the same five questions of each: what are the **sources** (apps, accounts, devices, documents, people), what **signals** do they produce, what **doors** let an assistant in, how much **pain** does the domain cause you, and how much **risk** does it carry if something goes wrong. You end up with one table that tells you which three domains to wire first, which to keep manual, and which an assistant should never touch. Plan on two evenings, and expect to find more moving parts than you thought.

> **Run this with the worksheet at the end.** It has a row for each of the 14 domains, ready to copy and fill in.

**Go deeper:** [The Company Brain, Chapter 5](https://lowob.com/research/company-brain/05-tool-inventory/) runs the same audit for a business, and [The 2027 Stack Audit](https://lowob.com/research/the-2027-stack-audit/) has the company workbook.

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| About half of US adults (49%) use AI chatbots; about a third (35%) have a smart speaker | Feb 2026 | [Pew Research Center](https://www.pewresearch.org/internet/2026/06/17/americans-and-ai-2026-chatbots-smart-devices-and-views-on-impact/?stream=top) |
| Parents used AI daily at nearly twice the rate of non-parents (29% vs. 15%); managing childcare was the top use case | 2025 | [Menlo Ventures](https://menlovc.com/wp-content/uploads/2025/11/menlo_ventures_consumer_ai_report-2025.pdf) |
| NordPass users surveyed had 120 personal passwords on average, down from a peak of 168 in 2024, though their number of accounts hasn't fallen | 2026 | [Compare the Cloud, citing NordPass](https://www.comparethecloud.net/news/password-counts-fall-for-the-first-time-in-six-years-as-passkeys-and-single-sign-on-gain-ground) |
| One family-assistant founder reported more than 40 kid-related emails a week, plus 10 WhatsApp groups | Sep 2026 | [PR Newswire via Webull](https://www.webull.com/news/15503345659143168) |
| Assistants can now connect to Apple Health and medical records, bank accounts, and smart homes through official connectors | 2026 | [OpenAI](https://openai.com/index/health-in-chatgpt/); [Home Assistant](https://www.home-assistant.io/integrations/mcp%5Fserver/) |

![The 14 domains of a life around one person, each marked by door type: connector, export, forwarding, phone automation or manual.](https://lowob.com/assets/research/personal-os/05-the-life-audit-1.svg)

*Chart: **lowob** RESEARCH.*

## Two evenings at the kitchen table

When Priya started her audit, she expected to list a dozen things, like email, calendar, the bank, the school and the vet.

By the end of the first evening she had 61 rows. Two school platforms (one for announcements, one for payments). A soccer app, a swim school app, and three WhatsApp groups. The dog's vet portal, a pet insurer, a pet-food subscription and a microchip registry she'd forgotten existed. Four streaming services. A car app that had been recording her driving since the day she bought the car. A doorbell camera. Two health apps and a patient portal. The utility, the water company, the home insurer, a warranty registration for the dishwasher. Her mother's pharmacy, which texts *her* because she's the emergency contact.

None of it was surprising on its own, but seeing it all together was. That's what the audit is for, since it's hard to design a system for a life you've only ever seen one slice at a time. (Composite example.)

## Why audit first?

It's the same reason companies audit their stack before buying tools ([The Company Brain, Chapter 5](https://lowob.com/research/company-brain/05-tool-inventory/)): every later decision depends on knowing what you have.

- **[Chapter 3](https://lowob.com/research/personal-os/03-own-the-core/)'s core** needs the people, accounts and devices maps the audit produces.
- **[Chapter 4](https://lowob.com/research/personal-os/04-the-firewall/)'s firewall** needs to know which sources are work and which are personal.
- **[Chapter 12](https://lowob.com/research/personal-os/12-connectors-and-mcp/)** needs to know which doors exist.
- **Part IV's domain chapters** each start from the domain's rows in your audit.

The audit also turns things up along the way, like subscriptions you forgot ([Chapter 6](https://lowob.com/research/personal-os/06-accounts-and-digital-trail/)), devices sharing more than you knew ([Chapter 7](https://lowob.com/research/personal-os/07-devices-and-sensors/)), and the places your life depends on one person's memory, which is usually yours.

## The five questions, for every domain

| Question | What you're listing | Example (pets) |
| --- | --- | --- |
| **1. Sources** | Every app, account, device, document and person in the domain | Vet portal, pet insurer, food subscription, GPS collar app, microchip registry, dog walker, sitter |
| **2. Signals** | What each source produces, and where it lands | Vaccine reminders by email; collar alerts as notifications; invoices as PDFs; walker updates by text |
| **3. Doors** | How an assistant could reach each signal, best first: connector or MCP, export or API, email forwarding, phone automation, manual | Vet portal: email only. Collar: its own app, no connector. Insurer: PDF claims by email |
| **4. Pain** | How much this domain cost you in time, stress or money in the last three months (1 to 3) | 2: a missed booster, a duplicate food order |
| **5. Risk** | How bad it is if an assistant gets something wrong here (1 to 3) | 1: low, except medication timing |

Pain tells you where to start, and risk tells you how tight the rules need to be. A domain with high pain and low risk, like school logistics or bills, is a great first build. When pain and risk are both high (health, money movement), stick to read-only views and strict rules, and something with low pain and high risk can stay manual.

## The 14 domains

Work through them in this order. The first six are the obvious ones, and the rest are where most people find the surprises.

### 1. Email and messages

**Sources:** every inbox (personal, old addresses, iCloud or Outlook accounts you forgot), text messages, WhatsApp and other group chats, social DMs.
**Look for:** old addresses still receiving bills; group chats that carry real logistics (schedule changes, payment requests).
**Typical doors:** official email connectors; forwarding from old addresses; chat exports. → [Chapter 14](https://lowob.com/research/personal-os/14-email-and-messages/)

### 2. Time and calendar

**Sources:** your calendar(s), your partner's, the family calendar, work hours (as free/busy only), booking confirmations.
**Look for:** calendars nobody else can see; appointments that live only in confirmation emails.
**Typical doors:** calendar connectors; email parsing for bookings. → [Chapter 15](https://lowob.com/research/personal-os/15-time-travel-errands/)

### 3. Travel and errands

**Sources:** airline and hotel accounts, loyalty programs, trip apps, delivery and grocery apps, returns.
**Look for:** expiring points, return windows, passport and visa dates.
**Typical doors:** confirmation emails; trip apps; manual. → [Chapter 15](https://lowob.com/research/personal-os/15-time-travel-errands/)

### 4. People

**Sources:** phone contacts, social networks, birthdays, the people who rely on you (kids, parents, a partner) and the people you rely on (doctor, accountant, sitter, neighbor with a key).
**Look for:** people you'd call in an emergency who aren't written down anywhere.
**Typical doors:** contacts sync; manual. → [Chapter 16](https://lowob.com/research/personal-os/16-people/)

### 5. Bills and spending

**Sources:** bank and card accounts, utilities, insurance, subscriptions, app-store subscriptions, buy-now-pay-later.
**Look for:** subscriptions billed to old cards; annual renewals; trials that converted.
**Typical doors:** read-only aggregators; statements; email receipts. → [Chapters 6](https://lowob.com/research/personal-os/06-accounts-and-digital-trail/) and [17](https://lowob.com/research/personal-os/17-bills-and-spending/)

### 6. Goals, savings and taxes

**Sources:** savings, retirement and brokerage accounts; tax documents; loans; any business you own (on the other side of the wall).
**Look for:** documents scattered across email and drawers at tax time.
**Typical doors:** read-only views; a tax folder; never anything that can move money. → [Chapter 18](https://lowob.com/research/personal-os/18-goals-and-tax-season/)

### 7. Kids and family

**Sources:** school email and newsletters, school apps (often two or three), activity and sports apps, class group chats, caregivers and grandparents, kids' devices, medical and dental for each child.
**Look for:** the streams only one parent sees; forms buried in newsletters; schedule changes announced only in group chats.
**Typical doors:** email forwarding to one address; family-assistant apps; shared calendars. **Rule:** this is the parent's logistics, with no profile of the child. → [Chapter 19](https://lowob.com/research/personal-os/19-kids-and-family/)

### 8. Pets

**Sources:** vet portals and reminders, medication schedules, pet insurance, food and supply subscriptions, GPS and health collars, smart feeders and cameras, walkers and sitters, microchip registration.
**Look for:** the medication nobody else knows the schedule for; a microchip still registered to an old phone number.
**Typical doors:** vet reminder emails; collar apps (some now read vet records you upload); manual. → [Chapter 20](https://lowob.com/research/personal-os/20-pets/)

### 9. Health and body

**Sources:** wearables, fitness and sleep apps, Apple Health or Health Connect, patient portals, pharmacy, insurance, appointments, and anyone you manage care for.
**Look for:** the same data in three apps; refills that depend on memory; portals you can't log into.
**Typical doors:** Apple Health or Health Connect as a hub; official health connectors; local-first where possible. **Rule:** organize, don't diagnose. → [Chapter 21](https://lowob.com/research/personal-os/21-health-and-body/)

### 10. Home

**Sources:** smart devices (speakers, thermostat, cameras, doorbell, lights, locks), utilities, home or renter's insurance, warranties and manuals, contractors, maintenance schedules, the lease or mortgage.
**Look for:** warranties you can't find; filters and services nobody tracks; devices you forgot are online.
**Typical doors:** Home Assistant and its MCP server; manufacturer apps; a manuals-and-receipts folder. → [Chapter 22](https://lowob.com/research/personal-os/22-home-and-car/)

### 11. Car and transport

**Sources:** the car's app, service records, insurance, registration, tolls, parking, fuel or charging apps.
**Look for:** what the car is reporting, and to whom ([Chapter 7](https://lowob.com/research/personal-os/07-devices-and-sensors/)); renewal dates.
**Typical doors:** the car app; service emails; a documents folder. → [Chapter 22](https://lowob.com/research/personal-os/22-home-and-car/)

### 12. Documents and identity

**Sources:** passport, licenses, birth and marriage certificates, insurance policies, contracts, wills, deeds, titles.
**Look for:** expiry dates; originals with no scan; scans with no original.
**Typical doors:** scans in your own store, indexed by date and type. **Rule:** never in an assistant's memory, and numbers never in any file an assistant reads ([Chapter 23](https://lowob.com/research/personal-os/23-guardrails/)). → [Chapter 9](https://lowob.com/research/personal-os/09-the-record/)

### 13. Learning, interests and community

**Sources:** courses, reading, hobbies, clubs, volunteering, faith community, giving.
**Look for:** commitments that recur (a rota, a monthly meeting) and live only in one group chat.
**Typical doors:** notes; calendar; manual. → [Chapter 10](https://lowob.com/research/personal-os/10-profile-rules-voice/)

### 14. Work (the other side of the wall)

**Sources:** work email, calendar, tools.
**Look for:** personal things that live in work accounts (bills, doctors, banks), and work things in personal ones.
**Door:** none. Only free/busy crosses ([Chapter 4](https://lowob.com/research/personal-os/04-the-firewall/)).

## Two rows people always miss

**The people who depend on you.** If you manage anything for a parent, a child or a partner, their appointments, refills and bills belong in the audit too. List them under your domains, note who else should know, and get their agreement before anything about them is connected.

**Your digital legacy.** What happens to your accounts if you can't manage them? Apple and Google both have a setting for this, and they work differently. Apple's [Legacy Contact](https://support.apple.com/102631) can ask for your photos, messages, notes and files after you die, using the access key you gave them and a death certificate, but your saved passwords aren't included. Google's [Inactive Account Manager](https://support.google.com/accounts/answer/3036546) goes by how long your account has been quiet, so once it passes the limit you set, it notifies the people you named (up to 10) and shares the data you picked. Neither one is built for a sudden illness, so set them up during the audit, then write down where the instructions are and who should have them.

## A worked audit: Priya's top rows

![Bills and family had the most sources and the most pain in Priya's audit: bills and spending 14 sources, kids and family 11, both scored 3 for pain.](https://lowob.com/assets/research/personal-os/05-the-life-audit-2.svg)

*Chart: **lowob** RESEARCH.*

| Domain | Sources | Main signals | Best door | Pain | Risk | Decision |
| --- | --- | --- | --- | --- | --- | --- |
| Kids and family | 11 | Newsletters, two school apps, three chats | Forward school email to one address; family app writes to calendar | 3 | 2 | Wire first |
| Bills and spending | 14 | Statements, renewals, receipts | Read-only spending view; receipts by email | 3 | 2 | Wire first (read-only) |
| Email and messages | 4 | Three inboxes, chats | Email connector on personal inbox; old address forwarded | 2 | 2 | Wire first |
| Pets | 7 | Vet emails, collar alerts, invoices | Vet emails forwarded; collar stays in its app | 2 | 1 | Month 2 |
| Health | 5 | Wearable, portal, pharmacy | Apple Health hub; portal stays separate | 1 | 3 | Read-only, later |
| Home | 9 | Device apps, utility bills, warranties | Manuals folder; smart home stays in its app for now | 1 | 1 | Month 3 |
| Documents and identity | 8 | Paper | Scans in her drive | 1 | 3 | Scan only; never connected |
| Work | n/a | n/a | None | n/a | n/a | Behind the wall |

These rows add up to 58 sources, and another three sit in domains not shown here, such as the car app, which makes 61. Priya ends up with three domains to wire first, two to wire in months two and three, two to keep tightly limited and one to keep entirely apart.

## How to choose your first three

1. **Rank domains by pain,** meaning the ones that cost you most in the last three months.
2. **Drop any with risk 3** from the first round, unless the first step is read-only.
3. **Prefer domains with a good door.** A domain whose signals already arrive by email is far easier than one locked inside an app.
4. **Pick three.** If you take on more, you'll spend the month on plumbing.
5. **Write the rest down** with a target month, so the audit works as a plan with dates on it.

## What do people always underestimate?

Mostly the number of sources, since Priya expected a dozen and found 61. These are the usual surprises:

- **Payment apps for one activity.** A school lunch account, a swim school portal, a parking app.
- **Accounts in someone else's name.** A streaming service on a parent's card, a utility in a former partner's name.
- **Paper that never became digital.** Warranties, the house closing folder, the car title.
- **Devices that report somewhere.** The doorbell, the thermostat, the pet's collar, the car ([Chapter 7](https://lowob.com/research/personal-os/07-devices-and-sensors/)).
- **People as sources.** The sitter who texts, the neighbor with a key, the teacher who only uses one app.

## What are the red flags in an audit?

- **A domain with more than ten sources and pain of 3.** Wire it first, read-only.
- **A source you can't name the owner of.** Find out whose account it is before anything connects to it.
- **A domain with risk 3 and no door.** This one looks like a gap, but it's fine to leave it manual. Documents and identity usually belong here.
- **Anything work-related in a personal domain.** Move it behind the wall ([Chapter 4](https://lowob.com/research/personal-os/04-the-firewall/)).

## How does the audit change by household?

| Household | Domains that usually score highest | Watch for |
| --- | --- | --- |
| Parents of young kids | Kids and family, time, money | Group chats; caregivers who need a slice of the plan |
| Self-employed | Money, goals and taxes, email | The wall between client work and personal |
| Living alone | Money, people, home | Social life slipping; renewals |
| Caring for a parent | Health (theirs), time, documents | Their consent for every source you add |
| Pet owners | Pets, money, time | Medication timing; a sitter sheet |

## How long does the audit take?

Plan on two evenings of about two hours each. On the first you list sources for every domain, and on the second you score pain and risk, pick the best door and make the decision. If you try to do it in one sitting, it's easy to run out of energy after email and money.

## How will you know the audit paid off?

The audit has paid off when you run it again and nothing new surprises you. By day 30 you should have your first three domains chosen and one of them wired read-only, by day 60 the other two should be wired and at least one forgotten subscription canceled, and day 90 is a good time for the second run.

![After the audit: day 30, the first three domains chosen and the first one wired; day 60, the next two wired and at least one forgotten subscription canceled; day 90, the audit re-run with nothing new surprising you.](https://lowob.com/assets/research/personal-os/05-the-life-audit-3.svg)

*Chart: **lowob** RESEARCH.*

## How do you run the audit in two weeks?

If you can't find two free evenings, spread the same work over the first week. The second week goes a step further than the audit itself, with a closer look at your accounts and devices and the first domain wired.

| Days | Do |
| --- | --- |
| 1 to 2 | List sources for all 14 domains, fast and messy |
| 3 to 4 | Score pain and risk for each domain |
| 5 | Mark the best door for each source |
| 6 to 7 | Pick your first three domains |
| 8 to 10 | Accounts pass ([Chapter 6](https://lowob.com/research/personal-os/06-accounts-and-digital-trail/)) and device pass ([Chapter 7](https://lowob.com/research/personal-os/07-devices-and-sensors/)) |
| 11 to 14 | Wire the first domain, read-only |

## Three ways to run the audit

|  | On your own | With the right tools | With **lowob** |
| --- | --- | --- | --- |
| What it looks like | The master audit worksheet below | The [Personal OS builder](https://lowob.com/cortex/builder/) turns ten answers into your first three domains and their doors | [**lowob** CORTEX](https://lowob.com/contact/?offer=cortex&source=pos-ch05-ways) runs the audit with you in one session |
| Best for | Thorough people with two free evenings | People who want a fast starting point | Busy households |

## Tools for this chapter

To compare the apps that do this job, start with these two lists in **lowob** CORTEX. Each one says what the app can read, what it can do on its own and what it costs.

- [The Best AI Personal Assistants for 2027](https://lowob.com/cortex/stack/ai-personal-assistants/)
- [The Best Personal Automation Tools for 2027](https://lowob.com/cortex/stack/personal-automation/)
- [Build your own stack with **lowob** CORTEX](https://lowob.com/cortex/builder/)

## Scenario

Priya and Tom run the life audit together and find the school paperwork costs them more hours than anything else, so that's where they start. (Composite example.)

Read the portrait: [A Personal OS for Parents of Young Kids](https://lowob.com/research/personal-os-for-parents-of-young-kids/)

## More from lowob RESEARCH

- [The 2027 Stack Audit](https://lowob.com/research/the-2027-stack-audit/): the company version, with a [workbook](https://lowob.com/research/the-2027-stack-audit/workbook/).
- [AI Tool Audit Checklist](https://lowob.com/research/company-brain/05-tool-inventory/): every tool, seat and hidden AI feature.
- [What Is Shadow AI?](https://lowob.com/research/what-is-shadow-ai/): the AI features you didn't know you'd switched on.

## What the research says, in plain English

Three research findings help explain why it's easier to do everything else once you've mapped your life.

**1. Listing the parts of a job helps you estimate it.** People reliably underestimate how long things will take, even tasks they've done before, and their estimates get more realistic when they break a job into its parts first. The life audit does the same for your whole life. [1, 2]

What it means for you: list every source, including the less obvious ones, and expect the total to come out higher than your first guess.

**2. Unfinished tasks nag at you until you make a plan.** Experiments found that loose ends keep popping into people's minds and get in the way of other work, and making a specific plan for them quiets that, even before anything gets done. [3]

What it means for you: you don't have to fix every domain at once, and just writing down when you'll deal with each one already takes some of the weight off.

**3. Running a household is invisible work, and it usually lands on one person.** A study of couples found that the thinking part of housework, noticing what's needed, finding options, deciding and checking it got done, was split unevenly: women did more of the anticipating and monitoring, while decisions were shared about equally. [4]

*What it means for you:* the audit makes that work visible, which is the first step to sharing it, with your partner or with your assistant.

**What isn't known yet.** These studies support the idea behind a full life audit, but none of them tested one. Two evenings is **lowob**'s own estimate of how long it takes, and no study has tested that either.

## If you already know this:

Count sources and not just apps, because the paper, the people and the group chats carry a lot of it. How hard a domain is comes down to how many separate places its signals land, and the fix is usually to route them to one place (often one email address) before any AI is involved. Score pain and risk separately, since pain picks the order and risk sets the rules.

## What lowob would do

1. **Evening one:** list sources for all 14 domains, plus the people who depend on you and your digital legacy.
2. **Evening two:** mark the signals and doors for every source, score pain and risk, then pick three domains.
3. **Send the audit to [Chapter 6](https://lowob.com/research/personal-os/06-accounts-and-digital-trail/)** (accounts and money) and **[Chapter 7](https://lowob.com/research/personal-os/07-devices-and-sensors/)** (devices) for the deeper passes.

## Worksheet: the master life audit

| Domain | Sources (count and list) | Main signals | Best door | Pain (1 to 3) | Risk (1 to 3) | Decision and month |
| --- | --- | --- | --- | --- | --- | --- |
| Email and messages |  |  |  |  |  |  |
| Time and calendar |  |  |  |  |  |  |
| Travel and errands |  |  |  |  |  |  |
| People |  |  |  |  |  |  |
| Bills and spending |  |  |  |  |  |  |
| Goals, savings and taxes |  |  |  |  |  |  |
| Kids and family |  |  |  |  |  |  |
| Pets |  |  |  |  |  |  |
| Health and body |  |  |  |  |  |  |
| Home |  |  |  |  |  |  |
| Car and transport |  |  |  |  |  |  |
| Documents and identity |  |  |  |  |  |  |
| Learning and community |  |  |  |  |  |  |
| Work |  |  |  |  |  |  |

## Common questions

**How do I use AI to organize my life?** Map your life first, which means going through 14 domains, every source in each and how its information reaches you. Then route each domain's signals to one place, write your rules, and connect an assistant to the three domains that cost you the most.

**What parts of my life can AI help with now?** Email, messages, calendars, travel, bills and spending views, school and family logistics, pet care records, health data organization, smart homes and household documents. What matters more than how far it can reach is what you let it do in each one.

**Should I connect everything at once?** No. Start with three domains, keep them read-only where risk is high, and then add one domain a month.

**What should an assistant never touch?** Identity documents and their numbers, anything that can move money, and anything on the work side of the wall. Keep health information read-only. For kids, let it handle the family's logistics, such as adding school dates to the calendar, but never build a profile of the child ([Chapter 19](https://lowob.com/research/personal-os/19-kids-and-family/)).

**What if my audit finds more than I can handle?** Pick three domains and ignore the rest for a month. The audit is there as a map, and the to-do list can come later.

**Should my partner do their own audit?**
Yes, for their own domains. Shared domains (family, home, travel) are best audited together.

## Next move

Do the audit over two evenings. Then run the money and accounts pass in [Chapter 6](https://lowob.com/research/personal-os/06-accounts-and-digital-trail/). To do it with help, [book **lowob** CORTEX](https://lowob.com/contact/?offer=cortex&source=pos-ch05).

*Previous: [Chapter 4: The firewall](https://lowob.com/research/personal-os/04-the-firewall/) · Next: [Chapter 6: Accounts, subscriptions and your digital trail](https://lowob.com/research/personal-os/06-accounts-and-digital-trail/)*

## Changelog

- December 23, 2026: Explained how Apple's and Google's legacy settings differ and what each one needs, showed how the two-week plan fits the two evenings, and removed a mention of a workbook that isn't available.
- December 23, 2026: Corrected who the password survey covered, made the two-evening plan consistent, showed how the example adds up to 61 sources and named the legacy settings at Apple and Google.
- **Dec 3, 2026:** Expanded to the full **lowob** RESEARCH chapter template: red flags, household variations, timing, a 90-day chart, three ways to do it, more from **lowob** RESEARCH, new questions and the series pager. Series framed as building your personal OS in 2027.
- **Dec 3, 2026:** Facts and links rechecked; voice pass; chart drawn to the **lowob** RESEARCH style.
- **Dec 3, 2026:** First published as Chapter 5 of The Personal OS.

## References

1. Buehler, R., Griffin, D., & Ross, M. (1994). Exploring the "planning fallacy": Why people underestimate their task completion times. *Journal of Personality and Social Psychology, 67*(3), 366-381.
2. Kruger, J., & Evans, M. (2004). If you don't want to be late, enumerate: Unpacking reduces the planning fallacy. *Journal of Experimental Social Psychology, 40*(5), 586-598.
3. Masicampo, E. J., & Baumeister, R. F. (2011). Consider it done! Plan making can eliminate the cognitive effects of unfulfilled goals. *Journal of Personality and Social Psychology, 101*(4), 667-683.
4. Daminger, A. (2019). The cognitive dimension of household labor. *American Sociological Review, 84*(4), 609-633. [https://doi.org/10.1177/0003122419859007](https://doi.org/10.1177/0003122419859007)

## Sources

- [Pew Research Center: Americans and AI 2026 (Jun 2026)](https://www.pewresearch.org/internet/2026/06/17/americans-and-ai-2026-chatbots-smart-devices-and-views-on-impact/)
- [Menlo Ventures: 2025 State of Consumer AI](https://menlovc.com/wp-content/uploads/2025/11/menlo_ventures_consumer_ai_report-2025.pdf)
- [Compare the Cloud: password counts fall for the first time in six years (NordPass, 2026)](https://www.comparethecloud.net/news/password-counts-fall-for-the-first-time-in-six-years-as-passkeys-and-single-sign-on-gain-ground)
- [PR Newswire via Webull: Fambot launch (Sep 2026)](https://www.webull.com/news/15503345659143168)
- [OpenAI: Launching Health in ChatGPT (Jul 2026)](https://openai.com/index/health-in-chatgpt/)
- [Home Assistant: Model Context Protocol Server](https://www.home-assistant.io/integrations/mcp%5Fserver/)

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** CORTEX (2026). The life audit: everything AI can now help with. **lowob**. Published December 3, 2026, updated December 23, 2026. [https://lowob.com/research/personal-os/05-the-life-audit/](https://lowob.com/research/personal-os/05-the-life-audit/)

BibTeX

```
@online{lowob2026thelifeauditeverypartofy,
  author = {{lowob CORTEX}},
  title = {The life audit: every part of your life AI can now touch},
  organization = {lowob},
  date = {2026-12-03},
  url = {https://lowob.com/research/personal-os/05-the-life-audit/}
}
```

Using a chart? Each chart has its own link (for example https://lowob.com/research/personal-os/05-the-life-audit/#figure-1). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.
