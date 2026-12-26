# Build your own AI assistant, and never start over

Source: https://lowob.com/research/personal-os/03-own-the-core/
Publisher: lowob (https://lowob.com/)
Author: lowob CORTEX
Published: 2026-12-03
Updated: 2026-12-24
Function: Strategy

> Summary: Build your AI assistant around a core you own: the files to write, the connectors to use, three build levels and what each one costs you in upkeep.

Own the core, rent the parts. Keep the part that's really you in files you own, and plug any assistant into it.

*Updated December 24, 2026 · Next review: June 2027*

Read this first

Worried that changing assistants means starting over from scratch?

**In this chapter:** how to keep the part that's really you in files you own, so any assistant can pick it up.

**You'll leave with:** a folder any assistant can read, and a setup that fits your week.

New here? You don't need the earlier chapters. A personal OS is a few short notes and files about your life, kept somewhere you own, that any AI assistant can read and follow.

**IN SHORT:** Don't move your life into one vendor's assistant. Build a small core you own and plug assistants, models, apps and devices into it. The core is mostly writing, which means a profile, standing rules, your voice, a decision journal, maps of your people, accounts and devices, a permission table, and your records in storage you control. The parts you rent plug in through connectors, ideally the open Model Context Protocol (MCP), so you can replace any one of them without starting over. There are three ways to build it. **Configure:** one assistant reading your files, no code. **Compose:** your files plus several connectors and a store you control, with assistants you can swap. **Build:** your own connectors, a home server and scheduled jobs. Pick the level whose upkeep you'll actually do.

**Go deeper:** [The Company Brain, Chapter 3](https://lowob.com/research/company-brain/03-keep-buy-configure-build/) makes the same keep, buy, configure or build call for a team, and [Buy Context. Own Judgment.](https://lowob.com/research/buy-context-own-judgment-what-to-build-at-each-size/) sets out the principle.

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| ChatGPT is used by 44% of US adults, Gemini 24%, Copilot 17%, Meta AI 14%, Grok 8%, Claude 6% | Feb 2026 | [Pew Research Center](https://www.pewresearch.org/chart/chatgpt-tops-the-list-of-chatbots-americans-use/) |
| The official MCP Registry listed 52,042 servers; 66% offered a hosted endpoint | Oct 28, 2026 | [eSEOspace](https://eseospace.com/blog/mcp-statistics/) |
| MCP's auth and transport rules changed materially in a July 2026 update, so servers not updated since early 2026 may predate them | 2026 | [DEV: the MCP Registry by the numbers](https://dev.to/amareswer/the-mcp-registry-by-the-numbers-38nc) |
| A community Home Assistant MCP server runs on your own hardware, though the home data it passes to a cloud assistant still leaves your network | 2026 | [PyPI: ha-mcp](https://pypi.org/project/ha-mcp/4.14.2/) |
| Claude offers memory import from and export to other assistants | 2026 | [TechRadar](https://www.techradar.com/ai-platforms-assistants/claude-ai-is-catching-up-fast-with-memory-for-pro-users-and-it-plays-nicely-with-chatgpt-and-gemini) |

![The Personal OS stack: the core (profile, rules, voice, reasoning, maps, permissions, records) in the center; connectors in a ring; rented assistants, apps and devices outside; three build levels shaded.](https://lowob.com/assets/research/personal-os/03-own-the-core-1.svg)

*Chart: **lowob** RESEARCH.*

## The day the assistant changed

Sam and Lena are composites built for this series. Sam had used the same assistant every day for two years, and it knew his kids' names, his running schedule, the way he wrote emails and the fact that he hated phone calls before ten. Then three things happened in the space of a month. A newer assistant from a different company was clearly better at the work he cared about, his plan's price went up, and the memory feature got rebuilt, so the list of things it knew about him turned into a background summary he couldn't read line by line.

He wanted to switch, and then realized he couldn't without starting over. Two years of context lived inside one company's product, in a form only that product understood.

His neighbor Lena switched the same month, and it took her an afternoon. Her assistant had always read from a folder in her own drive with a profile, a list of rules, a style guide with examples, a short decision journal and a map of her accounts. She pointed the new assistant at the folder and connected her calendar and email, and by the evening it knew her about as well as the old one had.

That's the whole argument of this chapter. Sam rented everything, while Lena owned the core and only rented the parts.

## Why not just pick the best assistant?

Because "best" doesn't last, and your life does.

- **Models leapfrog.** The assistant that's best at the thing you care about today may not be the best one in a few months.
- **Products change under you.** Memory systems get rebuilt, plans get repriced, features get retired, companies get bought.
- **No one product covers your fingerprint.** Even the most connected assistant doesn't reach your kids' school app, your dog's collar or your car. You're going to use several tools whatever you do, so the question is whether they share a picture of you.
- **Concentration is a risk.** If one vendor holds your email, money, health and family logistics, you've got one set of terms, one breach surface and one company deciding what you can take with you.

You still need a main assistant, and it matters that you choose it well (see below). Think of it as the engine, and of your core as the vault.

## What's in the core

Keep it in a folder in storage you control, called something like Personal OS/. Use plain documents or Markdown, so any assistant can read them and you can still read them in ten years.

| File | What it holds | Chapter |
| --- | --- | --- |
| **Profile** | Who you are, who's in your life, what you're working toward, how you like to be helped | [10](https://lowob.com/research/personal-os/10-profile-rules-voice/) |
| **Rules** | Your standing rules, one per line | [10](https://lowob.com/research/personal-os/10-profile-rules-voice/) |
| **Voice** | How you write, with three real examples | [10](https://lowob.com/research/personal-os/10-profile-rules-voice/) |
| **Decisions** | The decision journal, plus the prediction log that feeds the twin | [11](https://lowob.com/research/personal-os/11-decision-journal/) |
| **People** | Who matters, how you know them, dates, last contact | [16](https://lowob.com/research/personal-os/16-people/) |
| **Accounts** | Which account pays which bill, renewal dates, how to cancel. Never passwords or account numbers | [17](https://lowob.com/research/personal-os/17-bills-and-spending/) |
| **Devices** | Every device and sensor, what it collects, which app it reports to | [7](https://lowob.com/research/personal-os/07-devices-and-sensors/) |
| **Connectors** | What's connected to what, with what access, since when | [12](https://lowob.com/research/personal-os/12-connectors-and-mcp/) |
| **Permissions** | What any part may read, draft or do; the never-list; the firewall rules | [23](https://lowob.com/research/personal-os/23-guardrails/) |

And alongside the files, **your records**: a personal email address, a calendar and a document store you control, with a simple folder structure ([Chapter 9](https://lowob.com/research/personal-os/09-the-record/)).

You'll know the core is good if your main assistant could disappear tomorrow and you'd lose some convenience but none of the knowledge.

## What you rent, and how it plugs in

Everything outside the core is a part, and each one plugs in through a door. Some doors are better than others, so here they are in order of preference:

1. **An official connector or MCP server** from the app or a well-maintained open-source project. This is the best one, since it's standard, scoped and revocable.
2. **An export or API** you can pull on a schedule.
3. **Email forwarding:** many apps that won't connect will still email you, and email is a door every assistant can read.
4. **A phone automation** (Shortcuts on iPhone, the equivalents on Android) that moves data from an app to your store.
5. **Manual capture:** a photo, a scan, a note. Still a door, and sometimes the right one.

[Chapter 12](https://lowob.com/research/personal-os/12-connectors-and-mcp/) covers the first two, and if an app has no door at all, [Chapter 13](https://lowob.com/research/personal-os/13-build-your-own-connectors/) covers what to do.

MCP is worth a note, because it's the reason building your own is realistic in 2027. With a common protocol your assistant can reach your notes, files, calendar and even your smart home through the same kind of connection, and you can swap the assistant without rewiring. It also means more doors to watch. In a September 2026 count of the public registry, 62% of servers had only ever published one version, and about 36% had no update in three months or no date to check ([DEV](https://dev.to/amareswer/the-mcp-registry-by-the-numbers-38nc)). The protocol's security rules changed in July 2026 too, so check that a server is maintained before you trust it with anything personal.

## The three build levels

![Three build levels compared on setup time, weekly upkeep, swappability and reach.](https://lowob.com/assets/research/personal-os/03-own-the-core-2.svg)

*Chart: **lowob** RESEARCH.*

|  | **Level 1: Configure** | **Level 2: Compose** | **Level 3: Build** |
| --- | --- | --- | --- |
| **What it is** | One main assistant reading your core files; connected to personal email and calendar | Core files plus a store you control, several connectors (MCP where possible), a second assistant you could switch to tomorrow | Level 2 plus your own connectors, a home server (for example Home Assistant), scheduled jobs, maybe a local model |
| **Code** | None | Little to none | Some, or help from a coding assistant |
| **Setup** | A weekend | Two to four weekends | One to three months to get it running, then ongoing |
| **Weekly upkeep** | 15-minute review | 15-minute review, monthly connector check | Review, connector updates, fixing what breaks |
| **Swap the assistant** | An afternoon | About an hour | About an hour |
| **Reach** | Email, calendar, documents | Plus money views, family, pets, health, home | Anything with a door, including ones you made |
| **Good for** | Most people starting out | Busy professionals, parents, the self-employed | People who enjoy building, or whose life has unusual parts |

To be honest about it, start at Level 1, even if you plan to get to Level 3. The core files are the same at every level, and you'll write better rules after a month of living with them. Move up when a specific area is costing you time and the door to it needs more than Level 1 offers.

Take the upkeep row seriously. Every connector you add is something that can break, change its terms or get bought, and a Level 3 build you stop maintaining is worse than a Level 1 setup you check every Sunday.

## Choosing the main assistant

You need one assistant as the engine. Choose it on these four questions, then score it on [the ten-question scorecard](https://lowob.com/research/personal-os/08-permissions-and-scorecard/):

1. **Can it read your core?** Projects, files or standing instructions it reads every time.
2. **Can you read and edit what it remembers,** and turn memory off for a conversation?
3. **Can you leave with your history,** through conversation and memory export?
4. **Does it speak MCP** or have connectors to the places your life happens?

Where your life already lives still matters, since Google's assistant has the shortest path into a Google account, and Apple's and Microsoft's have the shortest into theirs. With a core you own, though, that's a convenience you can drop at any time.

**One main assistant.** Having a second you could switch to is healthy, but if you use three every day, that's three partial memories of you held by three companies.

## Three worked builds

Daniel, Priya and Marcus are composites built for this series, one for each level.

### Daniel, the shift worker (Level 1)

- **Core:** profile, rules (the rota is the master calendar; dad's pharmacy calls the landline), voice, accounts map.
- **Connected:** personal email and calendar, read-only.
- **Rented:** one assistant; a password manager.
- **Routine:** a brief after each shift; Sunday review.
- **Later:** a shared view of his father's appointments, with his father's agreement.

### Priya, agency owner with kids and a dog (Level 2)

- **Core:** all nine files; a family section in the profile; a strict firewall to the agency.
- **Store:** her personal drive, with folders for kids, dog, home, money.
- **Connected:** personal email and calendar; school emails forwarded from the address she never opens; the dog's vet portal emails; a read-only spending view.
- **Rented:** a main assistant, plus a family app for the school stream, both reading from and writing to her calendar.
- **Swap test:** she moved assistants once, in about an hour.

### Marcus, who likes to tinker (Level 3)

- **Core and store** as Priya's, plus a home server running Home Assistant with its MCP server, so the house itself runs locally. Whatever a cloud assistant reads through that server still goes to its provider, so he only exposes the devices he's fine sharing.
- **His own connectors:** a script that pulls his car's service reminders from email into his store; a Shortcut that files receipts from photos.
- **Scheduled jobs:** a Sunday-night sweep that drafts his weekly review.
- **Upkeep:** a weekly review plus about an hour a month of fixes, and he knows it.

## The traps

**Letting the assistant write your core.** What the vendor's memory has on you is a useful draft, but your files are the source of truth.

**Building at Level 3 on day one.** You'll spend the first month on plumbing when you could be writing rules, and the rules are what make it good.

**Connecting every MCP server you find.** Each one is a door. Prefer official or well-maintained ones, scope them tightly, and write each one into your connectors file.

**Keeping passwords or account numbers in the core.** Those belong in a password manager, never in a file an assistant reads ([Chapter 23](https://lowob.com/research/personal-os/23-guardrails/)).

**Forgetting the wall.** A core you own still needs a firewall from work ([Chapter 4](https://lowob.com/research/personal-os/04-the-firewall/)).

## What does a swap actually look like?

You know you own your core if you can switch your main assistant without losing anything that matters. Here's how that afternoon goes, step by step.

1. **Export what the old assistant remembers.** Read it, keep anything true that isn't already in your files, and add it to Profile or Rules.
2. **Load your core files into the new assistant**: Profile, Rules, Voice, Permissions, and the maps (People, Accounts, Devices, Connectors).
3. **Reconnect the doors** that belong to the assistant (email, calendar, files), read-only, one at a time. Doors you built yourself (forwarding, exports, your own MCP servers) don't change.
4. **Run the same morning brief** in both for three days and compare.
5. **Revoke the old assistant's connections** and delete what it holds, once you're happy.

Leave out the three days of comparing briefs, and if any other step takes more than an hour, part of your core is still living with the vendor and not in your files.

## Where do people lock themselves in without noticing?

- **Custom instructions that only live in one app.** Copy them into your Rules file and paste from there.
- **Projects full of uploaded files with no copy elsewhere.** Your store is the original; the project holds copies.
- **Automations built inside one assistant's tool.** Fine, as long as the logic is written down in your Connectors file.
- **A voice the assistant learned but you never wrote.** Write the Voice file; that's portable.
- **A finance or health area you can't export from.** Use it read-only and keep your own records ([Chapters 17](https://lowob.com/research/personal-os/17-bills-and-spending/) and [21](https://lowob.com/research/personal-os/21-health-and-body/)).

## Which level should you pick?

| If you... | Aim for |
| --- | --- |
| Want it working this month and don't code | Level 1: configure |
| Run a household or a business from your phone, and want money, family and home in one view | Level 2: compose |
| Enjoy building, run a home server, or have parts of life no app covers | Level 3: build |

Whichever level you're aiming for, start with a Level 1 setup and move up one area at a time. Nobody needs Level 3 everywhere.

## How long does each level take to set up and keep running?

|  | Level 1 | Level 2 | Level 3 |
| --- | --- | --- | --- |
| Setup | A weekend | Two to four weekends | One to three months, then ongoing |
| Weekly upkeep | 15 minutes | 15 minutes plus a monthly connector check | 15 minutes, plus about an hour a month of fixes |
| Monthly cost | $0 to about $25 | About $25 to $60 | About $25 to $60, plus any hosting and hardware |

These are planning ranges from the plans and tools in this series, not quotes ([Chapter 24](https://lowob.com/research/personal-os/24-running-it/)).

It's easier to see the gap between levels over a year. Fifteen minutes a week comes to 13 hours whichever level you choose. Level 2's monthly check, at about half an hour, adds another 6, and Level 3's hour of fixes a month adds 12, so you're looking at roughly 13, 19 and 25 hours a year. The software costs $300 a year at most on Level 1 and somewhere between $300 and $720 on the other two, before any hosting or hardware.

So before you move up, name the job the next level would take off your hands. If going to Level 2 won't save you more than the half hour a month it adds, stay at Level 1 and put that time into writing better rules.

## How will you know the core is really yours?

The core is yours when a second assistant can do the same job from the same files. By day 30 your files should be written and loaded into your main assistant, by day 60 a second assistant should pass the same morning brief, and by day 90 you should be able to make the full switch in an afternoon without losing anything.

![Owning the core over 90 days: day 30, files written and loaded; day 60, a second assistant passes the same brief; day 90, a full swap test in an afternoon.](https://lowob.com/assets/research/personal-os/03-own-the-core-3.svg)

*Chart: **lowob** RESEARCH.*

## Three ways to own the core

|  | On your own | With the right tools | With **lowob** |
| --- | --- | --- | --- |
| What it looks like | The core and parts worksheet, then the swap test | [Notes and store picks](https://lowob.com/research/lowob-top-picks-2027-personal-notes/) and the [Personal OS builder](https://lowob.com/cortex/builder/) | [**lowob** CORTEX](https://lowob.com/contact/?offer=cortex&source=pos-ch03-ways) writes and tests your core with you |
| Best for | Anyone with an afternoon | People choosing a store and an assistant | People switching assistants or starting over |

## Tools for this chapter

To compare the apps that do this job, start with these two lists in **lowob** CORTEX. Each one says what the app can read, what it can do on its own and what it costs.

- [The Best AI Personal Assistants for 2027](https://lowob.com/cortex/stack/ai-personal-assistants/)
- [The Best Notes Apps and Document Tools for 2027](https://lowob.com/cortex/stack/notes-and-documents/)
- [Build your own stack with **lowob** CORTEX](https://lowob.com/cortex/builder/)

## Scenario

Ana, a composite, switches AI assistants twice a year as new models ship. Because her profile and notes live in files she owns, each switch takes an afternoon.

Read the portrait: [A Personal OS for Founders and Investors](https://lowob.com/research/personal-os-for-founders-and-investors/)

## More from lowob RESEARCH

- [Which AI Assistant, Which Seats](https://lowob.com/research/which-ai-assistant-which-seats/): how ChatGPT, Claude, Gemini and Copilot differ.
- [AI Assistant Pricing Compared for 2027: Copilot, ChatGPT, Claude and Gemini for Business](https://lowob.com/research/ai-assistant-pricing-compared-2026/): the plans and tiers.
- [Ownership and Exit: The Vendor Test](https://lowob.com/research/company-brain/08-ownership-and-exit/): the company version of the swap test.
- [Mem0 vs Zep vs Supermemory](https://lowob.com/research/mem0-vs-zep-vs-supermemory/): memory layers for people who build.
- [**lowob** top picks for 2027: personal AI assistants](https://lowob.com/research/lowob-top-picks-2027-personal-assistants/)

## What the research says, in plain English

Three findings explain why the notes about you should live with you, outside any one company's app.

**1. The harder it is to leave, the more a company can get away with.** Economists call the time, money and hassle of moving to a new provider switching costs. When those are high, providers can raise prices or let quality slip, because customers stay anyway. Years of your history locked inside one assistant is a switching cost. [1]

*What it means for you:* keep your profile, rules and notes in your own files, so leaving is an afternoon's work.

**2. The same AI can change, and you may not know when.** Researchers tested the same two ChatGPT models a few months apart. On one task, telling prime numbers from composite ones, GPT-4 went from 84% to 51% accuracy between March and June 2023. The authors call it opaque when and how these models get updated. [2]

*What it means for you:* if your assistant suddenly starts getting things wrong, it may not be you. Keep a few test questions you can rerun.

**3. In some places you have a legal right to take your data with you.** European data law gives people the right to get their personal data from a company in a common, machine-readable format, and to move it elsewhere. Similar rights are spreading, unevenly, in US states. [3]

*What it means for you:* use the export button before you need it, and check that it includes your history and what the assistant remembers about you.

**What isn't known yet.** None of these sources measures what it costs ordinary people to switch personal AI assistants after years of use, though the economics suggests that cost will only grow.

More on the method in [Building the Stack in 2027](https://lowob.com/research/building-the-stack-2027/).

## If you already know this:

The asset is the core, and assistants come and go. That means nine short files and a store you control, written once and kept current at the weekly review. Everything else is a part with a door, a scope and an owner, and you should be able to replace it in an hour. MCP makes that realistic, and your upkeep is what makes it last.

## What lowob would do

1. **Create the *Personal OS/* folder** in storage you control.
2. **Write Profile and Rules this week.** The rest can follow.
3. **Choose your level,** honestly, by the upkeep you'll do.
4. **Name your main assistant** and point it at the folder.
5. **Run the swap test** in a month: give the folder to a second assistant and see how well it knows you.

## Worksheet: core and parts

| Item | Core (own) or part (rent)? | Where it lives | Door type | Can I replace it in an hour? |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |

## Common questions

**Should I build my own AI assistant or use ChatGPT, Claude or Gemini?** Both. Use one of them as the engine, and build the core it reads from, which is your profile, rules, voice, reasoning, maps and records in storage you control. Then you can replace the assistant and you aren't locked in.

**Do I need to code?**
Not for Levels 1 or 2. Level 3 involves some scripting, which a coding assistant can help with.

**What is MCP, and do I need it?** It's an open standard that lets assistants connect to tools and data the same way. You don't need to understand it, but go for assistants and apps that support it, because it keeps your parts swappable.

**Isn't one big provider simpler?** It's simpler to start with, but it's harder to leave, and riskier if that provider changes its terms or has a breach. A core you own costs you a weekend and protects everything after that.

**How do I avoid lock-in?**
Keep the core outside any one assistant, prefer connectors that use open standards, test exports, and run the swap test every few months.

**What if my assistant's memory is better than my files?** Then copy whatever's true in it into your files. Memory you can't export is memory you're only renting.

**Can I use two assistants at once?** Yes. You might use one for writing and one for a specific area like money or health, and the core files keep them consistent.

## Next move

Create the folder and write your profile. Then read [Chapter 4: the firewall](https://lowob.com/research/personal-os/04-the-firewall/). For the company version of this decision, see [The Company Brain, Chapter 3](https://lowob.com/research/company-brain/03-keep-buy-configure-build/) and [The 2027 Stack Audit](https://lowob.com/research/the-2027-stack-audit/). To build yours with help, [book **lowob** CORTEX](https://lowob.com/contact/?offer=cortex&source=pos-ch03).

*Previous: [Chapter 2: The four layers](https://lowob.com/research/personal-os/02-the-four-layers/) · Next: [Chapter 4: The firewall](https://lowob.com/research/personal-os/04-the-firewall/)*

## Changelog

- December 24, 2026: Matched the finding on model updates to what the study says, and named the model and task behind the 84% and 51%.
- December 23, 2026: Added what each build level costs in hours and dollars over a year, and cleared up that everyone starts at Level 1 whichever level they're aiming for.
- December 23, 2026: Corrected what stays on your own network with a Home Assistant server, matched the upkeep, cost and swap times to the chart and Chapter 24, and gave a dated count of how many registry servers go without updates.
- **Dec 3, 2026:** Expanded to the full **lowob** RESEARCH chapter template: red flags, household variations, timing, a 90-day chart, three ways to do it, more from **lowob** RESEARCH, new questions and the series pager. Series framed as building your personal OS in 2027.
- **Dec 3, 2026:** Facts and links rechecked; voice pass; chart drawn to the **lowob** RESEARCH style.
- **Dec 3, 2026:** First published as Chapter 3 of The Personal OS.

## References

1. Farrell, J., & Klemperer, P. (2007). Coordination and lock-in: Competition with switching costs and network effects. In M. Armstrong & R. Porter (Eds.), *Handbook of Industrial Organization* (Vol. 3, pp. 1967-2072). Elsevier.
2. Chen, L., Zaharia, M., & Zou, J. (2024). How is ChatGPT's behavior changing over time? *Harvard Data Science Review, 6*(2). [https://doi.org/10.1162/99608f92.5317da47](https://doi.org/10.1162/99608f92.5317da47)
3. Regulation (EU) 2016/679 (General Data Protection Regulation), Article 20: Right to data portability. *Official Journal of the European Union*, L 119, May 4, 2016.

## Sources

- [Pew Research Center: ChatGPT tops the list of chatbots Americans use (Feb 2026 survey)](https://www.pewresearch.org/chart/chatgpt-tops-the-list-of-chatbots-americans-use/)
- [eSEOspace: MCP statistics 2026 (Oct 2026)](https://eseospace.com/blog/mcp-statistics/)
- [DEV: The MCP Registry by the numbers](https://dev.to/amareswer/the-mcp-registry-by-the-numbers-38nc)
- [PyPI: ha-mcp, the Home Assistant MCP server](https://pypi.org/project/ha-mcp/4.14.2/)
- [Home Assistant: Model Context Protocol Server](https://www.home-assistant.io/integrations/mcp%5Fserver/)
- [TechRadar: Claude memory, with import and export](https://www.techradar.com/ai-platforms-assistants/claude-ai-is-catching-up-fast-with-memory-for-pro-users-and-it-plays-nicely-with-chatgpt-and-gemini)

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** CORTEX (2026). Build your own AI assistant, and never start over. **lowob**. Published December 3, 2026, updated December 24, 2026. [https://lowob.com/research/personal-os/03-own-the-core/](https://lowob.com/research/personal-os/03-own-the-core/)

BibTeX

```
@online{lowob2026ownthecorerentthepartsho,
  author = {{lowob CORTEX}},
  title = {Own the core, rent the parts: how to build your own AI assistant},
  organization = {lowob},
  date = {2026-12-03},
  url = {https://lowob.com/research/personal-os/03-own-the-core/}
}
```

Using a chart? Each chart has its own link (for example https://lowob.com/research/personal-os/03-own-the-core/#figure-1). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.
