# Run Your GTM Workflows Through Claude

Source: https://lowob.com/research/claude-gtm-operating-system/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-07-01
Updated: 2026-12-23
Function: Strategy

> Summary: Use Claude as a GTM operating layer: a maintained context pack in a Project, named workflows as Skills, connectors with approvals, and people on every decision.

Keep a context pack up to date, turn named workflows into Skills, connect your systems with approvals, and have a person on every decision.

If you open a blank AI chat every day, you end up with a lot of disconnected drafts. It works much better to give Claude maintained product facts, named commercial workflows and a clear rule for human review. As documented in December 2026, Claude's Projects hold shared knowledge and instructions, Skills package repeatable procedures, and connectors reach company systems with approval settings for each tool. Those features make the model an operating layer that knows your context, and since your competitors can use the same model, the lasting advantage is the context and procedures that are specific to your company.

![Steps: Context before prompts. A short, owned, current context pack in a shared Project.; Name the workflows. Input, sequence, output and approval point, packaged so every seller runs the same one.; Set approvals in the connector. Read tools allowed; write tools need approval.; Write outcomes back. The loop is the hardest part for competitors to copy.](https://lowob.com/assets/research/visuals/claude-gtm-operating-system-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the steps in this piece.*

Claude gets a lot more useful when you treat it as a context-aware operating layer, meaning a system that works from the same commercial source material, follows repeatable procedures, produces standard outputs and knows when a person needs to approve. This isn't specific to Claude. McKinsey's 2025 State of AI survey found the organizations getting the most value from AI were nearly three times as likely as others to have redesigned individual workflows, and more likely to have defined when outputs need human validation. The features below are how one assistant supports that work, and [Which AI assistant, which seats](https://lowob.com/research/which-ai-assistant-which-seats/) covers choosing the tool.

## Start with a GTM context pack

What it all rests on is a set of company knowledge that someone keeps up to date, rather than a clever prompt.

**Company and product facts.** Write down what the business does, who it serves, what the product can and can't do, and which claims are approved.

**Customers and positioning.** Keep your priority segments, buying triggers, objections, qualification criteria, competitor alternatives and evidence in one place that gets maintained.

**Commercial operations.** Document pipeline stages, handoffs, content voice, source rules and required approvals, as short, current records a teammate can verify.

Keep each piece short enough that you'll actually maintain it, and eight precise documents that reflect the business today are more useful than a stale 80-page brand book. The **lowob** explainer on [context engineering](https://lowob.com/research/what-is-context-engineering/) covers why what you select matters more than how much.

In Claude, this pack lives in a Project. Anthropic's help center describes Projects as "self-contained workspaces with their own chat histories and knowledge bases", each with its own instructions. On paid plans, retrieval expands project knowledge "by up to 10x" when content nears the context limit. On Team and Enterprise plans, you can share a project with named people or the whole organization, with "can view" or "can edit" rights. That last part matters, since only the people who own the facts should be able to change them. Check which version you're on first, because Anthropic is rolling out a new beta version of Projects, and as of December 23, 2026 its projects couldn't be shared with other members.

| Context pack component | Where it lives in Claude | Owner | Review cadence |
| --- | --- | --- | --- |
| Product facts and approved claims | Project knowledge | Product lead | On every release |
| Segments, triggers, objections, evidence | Project knowledge | Commercial lead | Monthly |
| Pipeline stages and handoffs | Project knowledge | Revenue operations | Quarterly |
| Voice, source rules, approval rules | Project instructions | Marketing lead | Quarterly |
| Named workflows | Skills | Workflow owner | When the output changes |

Feature descriptions are as documented by Anthropic on December 23, 2026. Plan availability changes, so check the current help center before rollout.

## Turn repeated work into named workflows

Once the context is stable, look for the tasks your team does over and over. Give each workflow a name, a required input, a sequence, a defined output and an approval point.

A good place to start is the work that comes around every week, like a market signal brief, an account research dossier, sales-call prep or analysis of customer conversations. Campaign reviews and competitor changes can use the same approach once your first workflows are reliable.

For a priority account dossier, telling Claude to "research the account" isn't enough, so the workflow needs to spell out what matters.

| Dossier field | What it contains | Verification |
| --- | --- | --- |
| Company priorities | Stated goals from filings, results or leadership statements | Source link required |
| Current initiatives | Projects, launches, hiring patterns | Source link required |
| Relevant executives | Names and roles tied to the likely problem | Checked against the company's own site |
| Likely problem and buying trigger | The hypothesis, labeled as one | Marked "inference" |
| Existing stack and partner overlap | Known tools and shared partners | Source or "unknown" |
| Risk factors | Reasons the account may not buy | Required, even if short |
| Opening thesis | One sentence the account owner could test | Approved by the account owner |
| Open questions | What needs verifying before outreach | Listed from the source, with nothing guessed |

With that consistency, you can compare accounts and the whole team can use the output.

Claude's Skills feature is built for this. Anthropic describes skills as "folders of instructions, scripts, and resources that Claude loads dynamically", loaded by progressive disclosure so only the relevant skill enters the context. On Team and Enterprise plans, owners can provision a skill for every member, which means the dossier runs the same way for every seller. Skills require code execution to be enabled.

## Separate generation from decision-making

An operating system like this needs boundaries.

| Claude can | A person decides |
| --- | --- |
| Propose priority accounts | A commercial lead approves the prioritization |
| Draft outbound language | The account owner verifies the premise and sends it |
| Identify patterns in calls | The team decides whether they justify repositioning |
| Produce a campaign brief | A person approves claims, budget and audience |

The rule of thumb is simple.

Automate the preparation and pattern recognition before you automate any consequential decisions.

This keeps the system fast without letting plausible but unverified output go out to the market as fact. On **lowob**'s autonomy dial, most GTM work belongs at level 1 (draft) or level 2 (act with approval), and [Nothing sends without a person](https://lowob.com/research/nothing-sends-without-a-person/) sets out the rule.

Connectors are where you enforce the boundary. Anthropic's documentation says connectors "let Claude access your apps and services, retrieve your data, and take actions", and custom connectors can reach services that run a remote Model Context Protocol server. Claude "inherits each person's permissions from the connected service", so it can't see a CRM record the user can't. The exception is a custom connector built on a shared credential, which can reach whatever that credential can. On Team and Enterprise plans, owners can set each tool to always allow, always ask (it used to be called needs approval) or blocked, with read-only and write or delete tools grouped separately, and users can't override those limits. A sensible default is to allow read-only tools and set every write tool to always ask. The **lowob** explainer on [AI connectors](https://lowob.com/research/what-is-an-ai-connector/) covers the security questions.

> Your competitors can get Claude too. What lasts is the context, the procedures and the learning loop you build around it.

## Connect the commercial loop

The most valuable design connects the work into a loop, instead of leaving you with a pile of separate prompts.

Say market research picks up a new buying signal, and that changes which accounts come first. Conversations with those accounts produce objections and language, which update the messaging system, and the revised message feeds into content and campaigns. How those campaigns and the pipeline perform gives you new evidence, and that evidence updates the next market brief.

Claude can help keep this loop continuous, since it can do more than draft. It can compare new inputs with the established context, flag contradictions, point out missing evidence and prepare the next decision. But the loop only works if someone writes outcomes back into the project knowledge, and a context pack that never gets updated turns into the stale brand book it replaced.

## The minimum viable Claude GTM system

A small company can start with four workflows, each one a Skill working from the same Project.

| When | Workflow | Output | Approved by |
| --- | --- | --- | --- |
| Monday | Market and account signal brief | One page of changes, each with a source | Commercial lead |
| Before calls | Standard preparation dossier | The dossier fields above | Account owner |
| After calls | Notes to objections, next steps and CRM-ready fields | Structured fields plus messaging insights | Account owner, before CRM write |
| Friday | What changed in market, pipeline and customer language | Recommended experiments | Team review |

That alone can improve the quality and continuity of a small GTM team's work, without pretending the model should run the business on its own. The **lowob** piece on [the commercial operating rhythm](https://lowob.com/research/the-commercial-operating-rhythm/) shows how the weekly cadence connects to monthly and quarterly reviews.

## What lowob would do

- **Context before prompts.** A short, owned, current context pack in a shared Project.
- **Name the workflows.** Input, sequence, output and approval point, packaged so every seller runs the same one.
- **Set approvals in the connector.** Allow the read tools, and require approval for write tools.
- **Write outcomes back.** The loop is the part that's hardest for competitors to copy, because it's made of your own results.

## Common questions

### How do I use Claude for go-to-market work?

Put a maintained context pack of product facts, positioning and commercial rules in a Claude Project, package recurring tasks such as account dossiers as Skills, and keep claims, prioritization, spend and outreach approvals with people.

### What is the difference between Claude Projects and Skills?

Projects are workspaces with their own knowledge and instructions, while Skills are packaged procedures with instructions and scripts that Claude loads when a task needs them. A project holds what your team knows, and a skill holds how a task gets done.

### Is it safe to connect Claude to a CRM?

It can be, if you set the limits first. Connectors inherit each user's permissions in the source system, and on Team and Enterprise plans owners can make Claude ask before any write action. Start with read-only access, then add write tools with approval required.

### Should Claude send outbound emails automatically?

Not as a starting point. Let it draft and prepare, and have the account owner verify the premise and send. Automate the preparation before any consequential decisions.

## Sources and notes

- [Anthropic, What are projects?](https://support.claude.com/en/articles/9517075), help center article, accessed December 23, 2026. Vendor documentation; plan details change.
- [Anthropic, What are skills?](https://support.claude.com/en/articles/12512176-what-are-skills), help center article, accessed December 23, 2026. Vendor documentation.
- [Anthropic, About connectors](https://support.claude.com/en/articles/11176164), help center article, accessed December 23, 2026. Vendor documentation.
- [McKinsey, The state of AI in 2025: Agents, innovation, and transformation](https://www.mckinsey.com/featured-insights/artificial-intelligence/the-state-of-ai-2025), November 5, 2025. 1,993 respondents; self-reported; consultancy research.
- The context pack, dossier specification and weekly system are **lowob**'s method.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Run Your GTM Workflows Through Claude. **lowob**. Published July 1, 2026, updated December 23, 2026. [https://lowob.com/research/claude-gtm-operating-system/](https://lowob.com/research/claude-gtm-operating-system/)

BibTeX

```
@online{lowob2026claudegtmoperatingsystem,
  author  = {{lowob RESEARCH}},
  title   = {Run Your GTM Workflows Through Claude},
  organization = {lowob},
  date    = {2026-07-01},
  urldate = {2026-07-01},
  url     = {https://lowob.com/research/claude-gtm-operating-system/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Rechecked Anthropic's help pages: the connector setting is now called always ask, and the new beta version of Projects can't be shared yet.
- Jul 1, 2026: First published.

## Next move

Write the documents in your context pack this week, one page each, with a named owner on every one, and put them in a single shared Project before you build any workflow.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
