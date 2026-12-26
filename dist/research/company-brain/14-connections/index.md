# Who knows whom? How to map your relationships

Source: https://lowob.com/research/company-brain/14-connections/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-02
Updated: 2026-12-23

> Summary: Relationship mapping for small teams: link people, companies, deals and outcomes, set one owner per contact, and find the warmest path in.

Write down who on your team knows someone at each company, how well they know them and the warmest way in.

*Updated December 23, 2026 · Next review: June 2027*

The 60-second version

Relationship mapping records who in your company knows whom, how well, and who owns each relationship, so you can find the warmest path into any organization. It turns "we have 4,000 contacts" into "three of us know someone at this target, and the warmest path is through a former client who moved there in June." You build it from the clean record ([Chapter 12](https://lowob.com/research/company-brain/12-clean-data/)) by adding five kinds of link and a relationship strength for each person-to-contact pair, plus two rules once more than one person shares it, which are one owner per contact and consented visibility. You don't need a graph database to start, since your CRM's links with a strength field and an ownership field cover most teams under 50 people. The payoff comes in [Chapter 16](https://lowob.com/research/company-brain/16-relationship-intelligence/), where this map drives relationship intelligence, one of the two first modules this series suggests.

**Do this first:** **Clean the record** ([Chapter 12](https://lowob.com/research/company-brain/12-clean-data/)).

Short on time? Start with [how to build a company brain in 5 steps](https://lowob.com/research/build-your-company-brain/).

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| Atlassian said its Teamwork Graph of over 200 billion objects and connections can make agents' answers up to 44% more accurate with 48% fewer tokens (vendor-reported) | Aug 2026 | [Nasdaq, Atlassian Q4 call](https://www.nasdaq.com/articles/atlassian-q4-earnings-call-highlights) |
| 222 B2B sales professionals estimated that 32% of their CRM contact and account records are inaccurate, incomplete or outdated (self-reported, vendor survey) | Sep 2026 | [PPC Land, on Firmable](https://ppc.land/b2b-sales-teams-estimate-32-of-their-crm-data-is-flawed-firmable-finds/) |

![The five kinds of link in the connections layer.](https://lowob.com/assets/research/company-brain/14-connections-1.svg)

Chart: **lowob** RESEARCH.

## Why are connections worth building?

For a small company, a lot of the work you win comes through relationships, like a warm introduction, a former client in a new role or a partner who knows the buyer. That knowledge sits in people's heads and LinkedIn networks, where the business as a whole can't see it, and when someone leaves, their network goes with them (see [what a company brain is](https://lowob.com/research/company-brain/01-what-a-company-brain-is/)).

Connections also make agents better, because an agent that knows how things relate has less to guess. That's one reason large platforms invest in graphs. Atlassian, for example, says its graph makes agents more accurate with fewer tokens. Treat vendor figures with care, but the idea makes sense for a small team too.

## The five kinds of link

| Link | Example | Where it usually lives |
| --- | --- | --- |
| **Person → organization** | Dana is CFO at a target university (since June) | CRM, LinkedIn |
| **Our person → contact** | Our partner Sam has known Dana for eight years, strong | People's heads, LinkedIn |
| **Organization → deal or project** | The university: proposal sent, phase-one program | CRM, project tool |
| **Deal or project → similar past work** | Like the program we delivered for a comparable university in 2025 | People's heads |
| **Decision → outcome** | Phased start proposed → phase one signed | Decision log ([Chapter 13](https://lowob.com/research/company-brain/13-capturing-reasoning/)) |

The first and third are usually in the CRM already. The second and fourth are the valuable ones, and they're usually the ones missing, while the fifth comes from the decision log.

## Relationship strength

Record a strength for every link between one of your people and a contact, and keep the scale simple:

| Level | Meaning | Example |
| --- | --- | --- |
| **3: Strong** | Would take a call or make an introduction today | Former colleague; long-time client |
| **2: Warm** | Knows you, would reply | Met several times; worked together once |
| **1: Light** | Knows of you | Met at an event; connected online |
| **0: None** | No real relationship | Imported contact |

The person who has the relationship sets it. Agents can suggest a level from interaction history (meetings, emails, recency), but that person confirms it. Strength also decays without contact ([Chapter 12](https://lowob.com/research/company-brain/12-clean-data/)), so a strong relationship with no contact in a year drops to warm.

## The two rules once more than one person shares the map

Merging networks is the whole point, and it's also where the risk is. Two rules made it work when **lowob** built a company brain for a four-partner consultancy in 2026 (details changed), and they're a good place to start for any team.

### Rule 1: one owner per contact

Every contact has one owner, who is the person with the strongest relationship. The owner decides who reaches out and when, and nobody else contacts them without talking to the owner first.

The reason is that without it, a target hears from two of your people in the same week, each thinking they're helping, and it's the fastest way to look disorganized to the people who matter most.

Ownership moves when relationships change or when someone leaves, and [Chapter 6](https://lowob.com/research/company-brain/06-owners-and-permissions/) has the offboarding checklist.

### Rule 2: consented visibility

![Visibility settings: open, names only, private, and what others and the system can see.](https://lowob.com/assets/research/company-brain/14-connections-2.svg)

Chart: **lowob** RESEARCH.

Each person chooses how much of their network the others can see:

| Setting | Others see |
| --- | --- |
| **Open** | The contact, the strength and the history |
| **Names only** | That a relationship exists, and the owner to ask |
| **Private** | No contact details or history; the system can still suggest "ask Sam" without saying why |

People won't share networks they can't control, which is why this matters. In the consultancy build, the consent setting was what made partners willing to merge decades of relationships. It's also the trigger expected to move that firm to stage 2 first ([Chapter 4](https://lowob.com/research/company-brain/04-stage-1-to-stage-2/)), because enforcing it needs row-level permissions.

## Finding the warmest path

![The warmest path into one target, ranked by strength and recency.](https://lowob.com/assets/research/company-brain/14-connections-3.svg)

Chart: **lowob** RESEARCH.

The question connections answer best is "what's our warmest path into this organization?" Here's how to work it out:

1. **Find everyone at the target** in your record, including people who used to work there (they often still know who decides).
2. **For each, find your people's links** and strengths.
3. **Add second-degree paths:** contacts who know someone at the target (an investor you share, or a partner firm that works with them).
4. **Rank paths** by strength, recency and relevance (is the contact close to the decision?).
5. **Respect visibility:** private paths show as "ask [owner]."

Here's what the result could look like for one target.

| Rank | Path | Strength | Last contact | Owner |
| --- | --- | --- | --- | --- |
| 1 | Sam → Dana (CFO, joined in June; worked together at previous institution) | Strong | 3 months | Sam |
| 2 | Priya → former client now on the target's board | Warm | 6 months | Priya |
| 3 | Event contact in the target's operations team | Light | 14 months | Alex |

## Linking to similar past work

The fourth kind of link, from a deal or project to similar past work, is the one that makes proposals better and faster. For each new opportunity, the system should find the two or three past projects most like it, and it can judge that from:

- Sector and size of organization.
- The problem stated.
- Scope and price band.
- Outcome (won, lost, delivered well, delivered badly).

At stage 1, you can tag past projects with a few fields (sector, size, problem, scope, outcome) and let an agent match on them. At stage 2, you add search by meaning over project documents. Either way, the decision log supplies the reasoning, meaning what you did for a similar client, why you did it and how it went.

## How agents use connections

| Use | Example |
| --- | --- |
| **Choosing who reaches out** | A signal at a target goes to the contact's owner, never to whoever the agent happens to run for |
| **Warm-path briefs** | Before outreach, the brief lists the top paths, their strength and when each was last used |
| **Precedent in proposals** | The draft cites the two closest past projects and the decision records behind them |
| **Relationship risk** | A key client contact with no touch in 90 days is flagged to the owner |
| **Move detection** | A former client's new role at a target is spotted and routed to whoever knew them best |

Two guardrails apply to all of these. The agent respects visibility settings, so private relationships only ever show up as "ask the owner." It also never contacts anyone, and its job is to get the owner ready to reach out.

## Keeping the map current

Connections go stale quickly, since people change jobs and relationships cool. Three habits keep the map honest:

1. **Move detection:** a weekly sweep checks known contacts for role changes and flags them ([Chapter 19](https://lowob.com/research/company-brain/19-outside-signals/)).
2. **Strength decay:** strong relationships with no contact for a year drop a level automatically, and the owner can restore them.
3. **Quarterly owner review:** each person spends 20 minutes on their top 50 relationships, confirming strength and handing off what they no longer own.

## Do you need a graph database?

You don't need one to start. Here's what's enough for most teams under 50 people:

| Need | Enough |
| --- | --- |
| People, organizations, deals | CRM links |
| Your people's relationships and strength | A strength field and owner on a contact-to-user link, or a simple relationships table |
| Similar past work | Tags on projects, plus an agent to match |
| Warmest path | A query or agent over the above |

Think about a graph layer when questions about relationships get slow or impossible to answer, with many hops, thousands of people or several teams. Until then the CRM plus two tables does the job, and you can still export it all as plain files.

## A worked example: merging four networks

These are the pieces of the consultancy build, with details changed and figures that are illustrative. The table shows what was done and not the order to do it in. For the order, use the two-week plan further down, where everyone sets their visibility before anything is merged.

| Step | Result |
| --- | --- |
| Imported four partners' contacts | About 11,000 rows |
| Merged and deduplicated | About 6,500 unique people |
| Found overlaps | About 900 people known by two or more partners |
| Set owners | Strongest relationship wins; ties decided by the partners |
| Set visibility | Each partner chose open, names only or private by group |
| Tagged past projects | Sector, size, problem, scope, outcome |

Nobody expected the overlaps. Partners had been contacting the same people independently for years, and the ownership rule stopped that in the first week.

The numbers also show where the time goes. About 900 of the 6,500 people were known by more than one partner, which is roughly one in seven, and those are the only ones where an owner had to be chosen. The other 5,600 or so had one partner who knew them, so that partner is the owner by default. If you're putting off a merge because settling thousands of contacts sounds like too much work, count your overlaps first, since that's the real size of the job.

## What changes for consultancies, software, communities and service firms?

| Business | The connection that wins work | Where to start |
| --- | --- | --- |
| **Consultancy or agency** | Partner relationships with buyers; similar past projects | Merge networks with consent; tag past projects |
| **B2B software** | Champions who move companies; users at target accounts | Track champions' role changes ([Chapter 19](https://lowob.com/research/company-brain/19-outside-signals/)) |
| **Community-led product** | Ambassadors and key members; partners' communities | Link key members to accounts and owners |
| **Service business** | Repeat customers and referrers | Record who referred whom |
| **Ecommerce** | Creators, wholesale buyers, repeat customers | Link creators to sales they drove |

## Introductions: asking well

Finding the warm path only gets you halfway, and the rest is asking for the introduction well:

1. **The owner asks,** never the agent and never someone who doesn't own the relationship.
2. **Make it easy:** a short forwardable note explaining who you are and why it's relevant to them.
3. **Give them an out:** make it easy to say no, because someone who feels obliged is less likely to help next time.
4. **Close the loop:** tell the connector what happened, and record the outcome ([Chapter 13](https://lowob.com/research/company-brain/13-capturing-reasoning/)).
5. **Return the favor:** good networks are reciprocal. Track introductions you make as well as ones you ask for.

Where the agent helps is drafting the forwardable note and reminding the owner to close the loop.

## What does relationship mapping depend on, and what does it feed?

With connections in place, a contact list becomes a map of who can open which door.

| Direction | Chapter | Why |
| --- | --- | --- |
| Needs | [Chapter 12: Clean data](https://lowob.com/research/company-brain/12-clean-data/) | Merged, clean contacts |
| Needs | [Chapter 6: Owners and permissions](https://lowob.com/research/company-brain/06-owners-and-permissions/) | Ownership and visibility rules |
| Feeds | [Chapter 16: Relationship intelligence](https://lowob.com/research/company-brain/16-relationship-intelligence/) | Warmest paths in relationship intelligence |
| Feeds | [Chapter 19: Outside signals](https://lowob.com/research/company-brain/19-outside-signals/) | Role changes from outside signals |
| Feeds | [Chapter 20: Human gates](https://lowob.com/research/company-brain/20-human-gates/) | Gates for data sharing between people |

## How will you tell if relationship mapping is paying off?

![What good looks like for relationship mapping at 30, 60 and 90 days: Day 30: Strength and owner set for each person's top contacts; Day 60: Warmest-path test answered in under a minute for five targets; Day 90: Introductions requested and closed through the system.](https://lowob.com/assets/research/company-brain/14-connections-4.svg)

Chart: **lowob** RESEARCH.

| By day | You should see | If you don't |
| --- | --- | --- |
| 30 | Strength and owner set for each person's top contacts; visibility agreed | People won't share: start with names-only visibility |
| 60 | Warmest-path test answered in under a minute for five targets | Paths missing: tag past projects and add second-degree links |
| 90 | Introductions requested and closed through the system | Double contacts still happening: enforce one owner |

## Why do teams resist relationship mapping?

**"Partners won't share their networks."** Start with names-only visibility and one owner per contact, and people share more once they see it protects their relationships.

**"Relationship strength is subjective."** It is, which is why the person who has the relationship is the one who sets it. Four levels are enough.

**"This sounds like surveillance."** Stick to professional, public information and your own interaction history, let people choose their visibility and honor opt-outs. If any of your contacts are in the EU, check the map against GDPR before you merge anyone's network.

**"We need a graph database."** Not until simple queries are slow. For most teams under 50 people, CRM links with a strength field and project tags are enough.

**"Our CRM already has this."** Your CRM links contacts to companies, but it rarely holds your people's relationship strength, ownership rules or similar past work.

## What do the first two weeks look like?

This is the plan for a team that's merging several people's networks.

| Day | Do | Output |
| --- | --- | --- |
| 1 | Agree strength levels, ownership and visibility rules | Rules written |
| 2 | Each person exports their contacts | Raw lists, not shared yet |
| 3 | Each person sets visibility | Consent recorded |
| 4 | Merge and dedupe | One list |
| 5 | Find overlaps | Overlap list |
| 6 | Each person sets strength for their top 50 and any overlaps | Strength on key relationships |
| 7 | Settle owners for overlaps | One owner each |
| 8 | Tag past projects: sector, size, problem, scope, outcome | Precedent ready |
| 9 | Run the warmest-path test on five targets | Test results |
| 10 | Fix the gaps the test found | Map usable |

## A closer look: second-degree paths

Many useful introductions come through someone who isn't at the target, such as a former client, an investor, a partner firm or a board member. Here's where to find them.

| Source | How |
| --- | --- |
| **Former employees of the target** | Contacts whose past roles include the target |
| **Shared boards and advisers** | Contacts on the target's board or advisory list |
| **Partners and suppliers** | Firms that work with the target and with you |
| **Investors** | Shared investors, for venture-backed targets |
| **Events** | Contacts who spoke alongside the target's people |

Rank second-degree paths about level with warm direct ones, so below strong and above light, and always send the ask through whoever owns the first link.

## Which approach fits your team?

| Approach | What you do | Best when | Start here |
| --- | --- | --- | --- |
| **On your own** | Follow this chapter's steps and fill in the matching table in the free workbook | You have an owner with a few hours a week and a team of under 20 | [The 2027 Stack Audit workbook](https://lowob.com/downloads/lowob-2027-stack-audit.pdf) |
| **With the right tools** | Use the tool categories that do this job well, and score each tool before you commit ([Chapter 9](https://lowob.com/research/company-brain/09-tool-scorecard/)) | You know the job and want the tooling right | [CRM](https://lowob.com/synapse/stack/#dir-crm), [Buying signals](https://lowob.com/synapse/stack/#dir-intent) in the **lowob** SYNAPSE directory, and the [2027 picks](https://lowob.com/research/lowob-top-picks-2027-sales/) |
| **Done with you** | Run with you as part of **lowob** SYNAPSE: audit, pilot, build or run | You'd rather move faster, or nobody has the time | [Book a free one-hour consultation](https://lowob.com/contact/?offer=synapse&source=brain-ch14-ways) |

Not sure which tools you need at all? The [2027 stack builder](https://lowob.com/synapse/builder/) asks ten questions and gives you a starting stack by layer.

## More from lowob RESEARCH

- [Account planning for the top twenty](https://lowob.com/research/account-planning-for-the-top-twenty/)
- [What is account planning?](https://lowob.com/research/what-is-account-planning/)

## If you already know this:

Two fields do most of the work, which are relationship strength on each person-to-contact link and an owner for each contact. Add consented visibility before you merge anyone's network, and tag past projects so new opportunities can find their closest precedents. You can skip the graph database until simple queries get slow.

## What lowob would do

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

**What is relationship mapping?** Relationship mapping is recording how your people are connected to contacts and organizations, how strong each relationship is and who owns it, so the business can find warm paths into target organizations.

**How do we find warm introductions to a company?**
List everyone at the target in your record (including former employees), find your people's links and strengths, add second-degree paths, and rank by strength, recency and closeness to the decision.

**Who should own a contact?** The person with the strongest relationship. Keep it to one owner per contact, so nobody hears from two of your people at once.

**Do people have to share their whole network?** No. Each person chooses open, names only or private, and the system can still suggest "ask the owner" without exposing details.

**Do we need a knowledge graph?**
Not at first. CRM links plus a relationship-strength field and project tags cover most teams under 50 people.

## Next move

Run the warmest-path test on one target this week. Then read [Chapter 15: the actions layer](https://lowob.com/research/company-brain/15-the-actions-layer/). To have it built for you, [book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse&source=brain-ch14) and start with a free one-hour consultation.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

Previous: [Chapter 13: Capturing reasoning](https://lowob.com/research/company-brain/13-capturing-reasoning/) · Next: [Chapter 15: The actions layer](https://lowob.com/research/company-brain/15-the-actions-layer/)

## Sources

- [Nasdaq: Atlassian Q4 earnings call highlights (Aug 2026)](https://www.nasdaq.com/articles/atlassian-q4-earnings-call-highlights)
- [PPC Land: B2B sales teams estimate 32% of their CRM data is flawed (Firmable, Sep 2026)](https://ppc.land/b2b-sales-teams-estimate-32-of-their-crm-data-is-flawed-firmable-finds/)

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Who knows whom: mapping your company's relationships. **lowob**. Published December 2, 2026, updated December 23, 2026. [https://lowob.com/research/company-brain/14-connections/](https://lowob.com/research/company-brain/14-connections/)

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

## Changelog

- December 23, 2026: Reordered the two-week plan so everyone sets their visibility before networks are merged, corrected the example of a second-degree path, and added what the example says about how much work a merge takes.
- December 23, 2026: Corrected the number of questions the stack builder asks, which is ten.
- December 23, 2026: Added who was surveyed for the CRM data figure, matched the Atlassian figures to the earnings call, and corrected how the consultancy example describes its move to stage 2.
- Dec 2, 2026: First published.
