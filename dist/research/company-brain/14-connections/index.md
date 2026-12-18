# Who knows whom? How to map your relationships

Source: https://lowob.com/research/company-brain/14-connections/
Publisher: lowob (https://lowob.com)
Published: 2026-12-02 · Updated: 2026-12-08

> Summary: Relationship mapping for small teams: link people, companies, deals and outcomes, set one owner per contact, and find the warmest path in.

*Updated 8 December 2026 · Next review: June 2027*

The 60-second version

Relationship mapping records who in your company knows whom, how well, and who owns each relationship, so you can find the warmest path into any organization. It turns "we have 4,000 contacts" into "three of us know someone at this target, and the warmest path is through a former client who moved there in June." Build it from the clean record ([Chapter 12](https://lowob.com/research/company-brain/12-clean-data/)) by adding five kinds of link, a relationship strength for each person-to-contact pair, and two rules once more than one person shares it: one owner per contact, and consented visibility. You don't need a graph database to start; your CRM's links plus a strength field and an ownership field cover most teams under 50 people. The payoff comes in [Chapter 16](https://lowob.com/research/company-brain/16-relationship-intelligence/), where this map drives the first module most companies build.

**Do this first:** **Clean the record first** ([Chapter 12](https://lowob.com/research/company-brain/12-clean-data/)).

Short on time? Start with [how to build a company brain in 5 steps](https://lowob.com/research/build-your-company-brain/).

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| Atlassian said its Teamwork Graph of over 200 billion objects makes agents up to 44% more accurate with 48% fewer tokens (vendor-reported) | Aug 2026 | [Nasdaq, Atlassian Q4 call](https://www.nasdaq.com/articles/atlassian-q4-earnings-call-highlights) |
| B2B sellers estimated 32% of CRM contact and account records are inaccurate, incomplete or outdated | Sep 2026 | [PPC Land, on Firmable](https://ppc.land/b2b-sales-teams-estimate-32-of-their-crm-data-is-flawed-firmable-finds/) |

Chart: **lowob** RESEARCH. [Link to this chart](#figure-1)

## Why are connections worth building?

Most of what wins work for a small company is relational: a warm introduction, a former client in a new role, a partner who knows the buyer. That knowledge sits in people's heads and LinkedIn networks, and it's invisible to the business as a whole. When someone leaves, their network leaves too ([the transitions that break the brain](https://lowob.com/research/company-brain/01-what-a-company-brain-is/)).

Connections also make agents better. An agent that knows how things relate wastes less effort guessing. Large platforms invest heavily in graphs for this reason; Atlassian, for example, says its graph makes agents more accurate with fewer tokens. Treat vendor figures with care, but the direction holds at any size.

## The five kinds of link

| Link | Example | Where it usually lives |
| --- | --- | --- |
| **Person → organization** | Dana is CFO at a target university (since June) | CRM, LinkedIn |
| **Our person → contact** | Our partner Sam has known Dana for eight years, strong | People's heads, LinkedIn |
| **Organization → deal or project** | The university: proposal sent, phase-one program | CRM, project tool |
| **Deal or project → similar past work** | Like the program we delivered for a comparable university in 2025 | People's heads |
| **Decision → outcome** | Phased start proposed → phase one signed | Decision log ([Chapter 13](https://lowob.com/research/company-brain/13-capturing-reasoning/)) |

The first and third are usually in the CRM already. The second and fourth are the valuable ones and usually missing. The fifth comes from the decision log.

## Relationship strength

For every link between one of your people and a contact, record a strength. Keep it simple:

| Level | Meaning | Example |
| --- | --- | --- |
| **3: Strong** | Would take a call or make an introduction today | Former colleague; long-time client |
| **2: Warm** | Knows you, would reply | Met several times; worked together once |
| **1: Light** | Knows of you | Met at an event; connected online |
| **0: None** | No real relationship | Imported contact |

Who sets it: the person who has the relationship. Agents can suggest a level from interaction history (meetings, emails, recency), but the person confirms it. Strength decays without contact ([Chapter 12](https://lowob.com/research/company-brain/12-clean-data/)): a strong relationship with no contact in a year drops to warm.

## The two rules once more than one person shares the map

Merging networks is the point, and also the risk. Two rules made it work for the four-partner consultancy we built a company brain for in 2026, and they apply to any team.

### Rule 1: one owner per contact

Every contact has one owner: the person with the strongest relationship. The owner decides who reaches out and when. Nobody else contacts them without talking to the owner first.

Why: without it, a target hears from two of your people in the same week, each thinking they're helping. It's the fastest way to look disorganized to the people who matter most.

Ownership moves when relationships change, or when someone leaves ([Chapter 6](https://lowob.com/research/company-brain/06-owners-and-permissions/) has the offboarding checklist).

### Rule 2: consented visibility

Chart: **lowob** RESEARCH. [Link to this chart](#figure-2)

Each person chooses how much of their network the others can see:

| Setting | Others see |
| --- | --- |
| **Open** | The contact, the strength and the history |
| **Names only** | That a relationship exists, and the owner to ask |
| **Private** | Nothing; the system can still use it for ranking, and suggests "ask Sam" without saying why |

Why: people won't share networks they can't control. In the consultancy build, the consent setting was what made partners willing to merge decades of relationships. It was also the trigger for moving to stage 2 ([Chapter 4](https://lowob.com/research/company-brain/04-stage-1-to-stage-2/)), because enforcing it needs row-level permissions.

## Finding the warmest path

Chart: **lowob** RESEARCH. [Link to this chart](#figure-3)

The question connections answer best: "what's our warmest path into this organization?" The method:

1. **Find everyone at the target** in your record, including people who used to work there (they often still know who decides).
2. **For each, find your people's links** and strengths.
3. **Add second-degree paths:** contacts who know someone at the target (a former client who moved there; a partner who works with them).
4. **Rank paths** by strength, recency and relevance (is the contact close to the decision?).
5. **Respect visibility:** private paths show as "ask [owner]."

A worked output for one target:

| Rank | Path | Strength | Last contact | Owner |
| --- | --- | --- | --- | --- |
| 1 | Sam → Dana (CFO, joined in June; worked together at previous institution) | Strong | 3 months | Sam |
| 2 | Priya → former client now on the target's board | Warm | 6 months | Priya |
| 3 | Event contact in the target's operations team | Light | 14 months | Alex |

## Linking to similar past work

The fourth kind of link, deal or project to similar past work, is the one that makes proposals better and faster. For each new opportunity, the system should find the two or three most similar past projects. Similarity can come from:

* Sector and size of organization.
* The problem stated.
* Scope and price band.
* Outcome (won, lost, delivered well, delivered badly).

At stage 1, tag past projects with a few fields (sector, size, problem, scope, outcome) and let an agent match on them. At stage 2, add search by meaning over project documents. Either way, the decision log adds the reasoning: what you did for a similar client, why you did it, and how it went.

## How agents use connections

| Use | Example |
| --- | --- |
| **Choosing who reaches out** | A signal at a target goes to the contact's owner, never to whoever the agent happens to run for |
| **Warm-path briefs** | Before outreach, the brief lists the top paths, their strength and when each was last used |
| **Precedent in proposals** | The draft cites the two closest past projects and the decision records behind them |
| **Relationship risk** | A key client contact with no touch in 90 days is flagged to the owner |
| **Move detection** | A former client's new role at a target is spotted and routed to whoever knew them best |

Two guardrails apply to every one of these. The agent respects visibility settings, so private relationships surface only as "ask the owner." And the agent never contacts anyone; it prepares the owner to.

## Keeping the map current

Connections go stale faster than any other layer, because people change jobs and relationships cool. Three habits keep it honest:

1. **Move detection:** a weekly sweep checks known contacts for role changes and flags them ([Chapter 19](https://lowob.com/research/company-brain/19-outside-signals/)).
2. **Strength decay:** strong relationships with no contact for a year drop a level automatically, and the owner can restore them.
3. **Quarterly owner review:** each person spends 20 minutes on their top 50 relationships: confirm strength, hand off what they no longer own.

## Do you need a graph database?

Not to start. For most teams under 50 people:

| Need | Enough |
| --- | --- |
| People, organizations, deals | CRM links |
| Your people's relationships and strength | A strength field and owner on a contact-to-user link, or a simple relationships table |
| Similar past work | Tags on projects, plus an agent to match |
| Warmest path | A query or agent over the above |

Consider a graph layer when questions about relationships become slow or impossible: many hops, thousands of people, several teams. Until then, the CRM plus two tables does the job, and stays exportable as plain files.

## A worked example: merging four networks

From the consultancy build (details changed, figures illustrative):

| Step | Result |
| --- | --- |
| Imported four partners' contacts | About 11,000 rows |
| Merged and deduplicated | About 6,500 unique people |
| Found overlaps | About 900 people known by two or more partners |
| Set owners | Strongest relationship wins; ties decided by the partners |
| Set visibility | Each partner chose open, names only or private by group |
| Tagged past projects | Sector, size, problem, scope, outcome |

The overlaps were the surprise. Partners had been contacting the same people independently for years. The ownership rule stopped that in the first week.

## What changes for consultancies, software, communities and service firms?

| Business | The connection that wins work | Where to start |
| --- | --- | --- |
| **Consultancy or agency** | Partner relationships with buyers; similar past projects | Merge networks with consent; tag past projects |
| **B2B software** | Champions who move companies; users at target accounts | Track champions' role changes ([Chapter 19](https://lowob.com/research/company-brain/19-outside-signals/)) |
| **Community-led product** | Ambassadors and key members; partners' communities | Link key members to accounts and owners |
| **Service business** | Repeat customers and referrers | Record who referred whom |
| **Ecommerce** | Creators, wholesale buyers, repeat customers | Link creators to sales they drove |

## Introductions: asking well

Finding the warm path is half the work. Asking for the introduction is the other half:

1. **The owner asks,** never the agent and never someone who doesn't own the relationship.
2. **Make it easy:** a short forwardable note explaining who you are and why it's relevant to them.
3. **Give them an out:** a connector who feels obliged is a connector you lose.
4. **Close the loop:** tell the connector what happened, and record the outcome ([Chapter 13](https://lowob.com/research/company-brain/13-capturing-reasoning/)).
5. **Return the favor:** good networks are reciprocal. Track introductions you make as well as ones you ask for.

The agent's job is to draft the forwardable note and remind the owner to close the loop.

## What does relationship mapping depend on, and what does it feed?

Connections turn a contact list into a map of who can open which door.

| Direction | Chapter | Why |
| --- | --- | --- |
| Needs | [Chapter 12: Clean data](https://lowob.com/research/company-brain/12-clean-data/) | Merged, clean contacts |
| Needs | [Chapter 6: Owners and permissions](https://lowob.com/research/company-brain/06-owners-and-permissions/) | Ownership and visibility rules |
| Feeds | [Chapter 16: Relationship intelligence](https://lowob.com/research/company-brain/16-relationship-intelligence/) | Warmest paths in relationship intelligence |
| Feeds | [Chapter 19: Outside signals](https://lowob.com/research/company-brain/19-outside-signals/) | Role changes from outside signals |
| Feeds | [Chapter 20: Human gates](https://lowob.com/research/company-brain/20-human-gates/) | Gates for data sharing between people |

## How will you tell if relationship mapping is paying off?

Chart: **lowob** RESEARCH. [Link to this chart](#figure-4)

| By day | You should see | If you don't |
| --- | --- | --- |
| 30 | Strength and owner set for each person's top contacts; visibility agreed | People won't share: start with names-only visibility |
| 60 | Warmest-path test answered in under a minute for five targets | Paths missing: tag past projects and add second-degree links |
| 90 | Introductions requested and closed through the system | Double contacts still happening: enforce one owner |

## Why do teams resist relationship mapping?

**"Partners won't share their networks."** Start with names-only visibility and one owner per contact. People share more once they see it protects their relationships.

**"Relationship strength is subjective."** It is, which is why the person who has the relationship sets it. Four levels are enough.

**"This sounds like surveillance."** Use professional, public information and your own interaction history; let people choose visibility; honor opt-outs.

**"We need a graph database."** Not until simple queries are slow. CRM links plus a strength field and project tags cover most teams under 50 people.

**"Our CRM already has this."** It has contact-to-company links. It rarely has your people's relationship strength, ownership rules or similar past work.

## What do the first two weeks look like?

Here's the plan for a team merging several people's networks.

| Day | Do | Output |
| --- | --- | --- |
| 1 | Agree strength levels, ownership and visibility rules | Rules written |
| 2 | Each person exports their contacts | Raw lists |
| 3 | Merge and dedupe | One list |
| 4 | Find overlaps | Overlap list |
| 5 | Settle owners for overlaps | One owner each |
| 6 | Each person sets visibility | Consent recorded |
| 7 | Each person sets strength for their top 50 | Strength on key relationships |
| 8 | Tag past projects: sector, size, problem, scope, outcome | Precedent ready |
| 9 | Run the warmest-path test on five targets | Test results |
| 10 | Fix the gaps the test found | Map usable |

## A closer look: second-degree paths

Most valuable introductions come through someone who isn't at the target: a former client, an investor, a partner firm, a board member. To find them:

| Source | How |
| --- | --- |
| **Former employees of the target** | Contacts whose past roles include the target |
| **Shared boards and advisers** | Contacts on the target's board or advisory list |
| **Partners and suppliers** | Firms that work with the target and with you |
| **Investors** | Shared investors, for venture-backed targets |
| **Events** | Contacts who spoke alongside the target's people |

Rank second-degree paths below strong direct ones and above light direct ones, and always route the ask through the owner of the first link.

## Which approach fits your team?

| Approach | What you do | Best when | Start here |
| --- | --- | --- | --- |
| **On your own** | Follow this chapter's steps and fill in the matching table in the free workbook | You have an owner with a few hours a week and a team of under 20 | [The 2027 Stack Audit workbook](https://lowob.com/downloads/lowob-2027-stack-audit.pdf) |
| **With the right tools** | Use the tool categories that do this job well, and score each tool before you commit ([Chapter 9](https://lowob.com/research/company-brain/09-tool-scorecard/)) | You know the job and want the tooling right | [CRM](https://lowob.com/synapse/stack/#dir-crm), [Buying signals](https://lowob.com/synapse/stack/#dir-intent) in the **lowob** SYNAPSE directory, and our [2027 picks](https://lowob.com/research/lowob-top-picks-2027-sales/) |
| **With us** | We run it with you as part of **lowob** SYNAPSE: audit, pilot, build or run | You'd rather move faster, or nobody has the time | [Book a free one-hour consultation](https://lowob.com/contact/?offer=synapse&source=brain-ch14-ways) |

Not sure which tools you need at all? The [2027 stack builder](https://lowob.com/synapse/stack/) asks seven questions and gives you a starting stack by layer.

## More from **lowob** RESEARCH

* [Account planning for the top twenty](https://lowob.com/research/account-planning-for-the-top-twenty/)
* [What is account planning?](https://lowob.com/research/what-is-account-planning/)

## If you already know this:

Two fields do most of the work: relationship strength on each person-to-contact link, and an owner per contact. Add consented visibility before merging anyone's network, and tag past projects so new opportunities can find their closest precedents. Skip the graph database until simple queries get slow.

## What we'd do

1. **Clean the record first** ([Chapter 12](https://lowob.com/research/company-brain/12-clean-data/)).
2. **Add a strength field** for each of your people's contacts, set by the person.
3. **Set one owner per contact.**
4. **Agree visibility settings** before merging networks.
5. **Tag past projects** with five fields.
6. **Test with five targets:** can you find the warmest path and the closest past project in under a minute?

## Worksheet: connections setup

| Item | Your setting |
| --- | --- |
| Strength levels |  |
| Who sets strength |  |
| Decay rule |  |
| Ownership rule |  |
| Visibility options |  |
| Project tags |  |
| Warmest-path test results |  |

## Common questions

**What is relationship mapping?**
Recording how your people are connected to contacts and organizations, how strong each relationship is, and who owns it, so the business can find warm paths into target organizations.

**How do we find warm introductions to a company?**
List everyone at the target in your record (including former employees), find your people's links and strengths, add second-degree paths, and rank by strength, recency and closeness to the decision.

**Who should own a contact?**
The person with the strongest relationship. One owner per contact, so nobody hears from two of your people at once.

**Do people have to share their whole network?**
No. Each person chooses open, names only or private. The system can still suggest "ask the owner" without exposing details.

**Do we need a knowledge graph?**
Not at first. CRM links plus a relationship-strength field and project tags cover most teams under 50 people.

## Next move

Run the warmest-path test on one target this week. Then read [Chapter 15: the actions layer](https://lowob.com/research/company-brain/15-the-actions-layer/). To build it with us, [book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse&source=brain-ch14)Starts with a free one-hour consultation..

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)Starts with a free one-hour consultation.[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

Previous: [Chapter 13: Capturing reasoning](https://lowob.com/research/company-brain/13-capturing-reasoning/) · Next: [Chapter 15: The actions layer](https://lowob.com/research/company-brain/15-the-actions-layer/)

## Sources

* [Nasdaq: Atlassian Q4 earnings call highlights (Aug 2026)](https://www.nasdaq.com/articles/atlassian-q4-earnings-call-highlights)
* [PPC Land: B2B sales teams estimate 32% of their CRM data is flawed (Firmable, Sep 2026)](https://ppc.land/b2b-sales-teams-estimate-32-of-their-crm-data-is-flawed-firmable-finds/)

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Who knows whom: mapping your company's relationships. **lowob** RESEARCH. Published 2 December 2026, updated 2 December 2026. [https://lowob.com/research/company-brain/14-connections/](https://lowob.com/research/company-brain/14-connections/)

BibTeX

```
@online{lowob202614connections,
  author  = {{lowob SYNAPSE}},
  title   = {Connections: people, companies, deals and outcomes},
  organization = {lowob},
  date    = {2026-12-02},
  urldate = {2026-12-02},
  url     = {https://lowob.com/research/company-brain/14-connections/}
}
```

Using a chart? Each chart has its own link (for example [https://lowob.com/research/company-brain/14-connections/#figure-1](https://lowob.com/research/company-brain/14-connections/#figure-1)). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

Changelog

* 2 Dec 2026: First published.

[All Research](https://lowob.com/research/#all)

## Content List

1. [Key facts](#key-facts)
2. [Why are connections worth building?](#why-are-connections-worth-building)
3. [The five kinds of link](#the-five-kinds-of-link)
4. [Relationship strength](#relationship-strength)
5. [The two rules once more than one person shares the map](#the-two-rules-once-more-than-one-person-shares-the-map)
6. [Finding the warmest path](#finding-the-warmest-path)
7. [Linking to similar past work](#linking-to-similar-past-work)
8. [How agents use connections](#how-agents-use-connections)
9. [Keeping the map current](#keeping-the-map-current)
10. [Do you need a graph database?](#do-you-need-a-graph-database)
11. [A worked example: merging four networks](#a-worked-example-merging-four-networks)
12. [What changes for consultancies, software, communities and service firms?](#what-changes-for-consultancies-software-communities-and-service-firms)
13. [Introductions: asking well](#introductions-asking-well)
14. [What does relationship mapping depend on, and what does it feed?](#what-does-relationship-mapping-depend-on-and-what-does-it-feed)
15. [How will you tell if relationship mapping is paying off?](#how-will-you-tell-if-relationship-mapping-is-paying-off)
16. [Why do teams resist relationship mapping?](#why-do-teams-resist-relationship-mapping)
17. [What do the first two weeks look like?](#what-do-the-first-two-weeks-look-like)
18. [A closer look: second-degree paths](#a-closer-look-second-degree-paths)
19. [Which approach fits your team?](#which-approach-fits-your-team)
20. [More from lowob RESEARCH](#more-from-lowob-research)
21. [If you already know this:](#if-you-already-know-this)
22. [What we'd do](#what-wed-do)
23. [Worksheet: connections setup](#worksheet-connections-setup)
24. [Common questions](#common-questions)
25. [Next move](#next-move)
26. [Sources](#sources)
27. [How to cite this](#cite-this-heading)
