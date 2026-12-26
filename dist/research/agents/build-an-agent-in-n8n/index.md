# Build the same agent with no code in n8n

Source: https://lowob.com/research/agents/build-an-agent-in-n8n/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: Build a no-code AI agent in n8n that turns a Search Console export into a weekly digest, with human review before anything is sent.

**Build it as five steps in n8n, which are a Monday trigger, a step that loads your Search Console export, an AI Agent node with a chat model and one tool, a Slack approval that waits for a person, and a Slack post. Nobody writes code, and n8n is EUR 20 a month billed annually or free if you host it yourself, plus the model's tokens. The agent turns the export into a weekly digest, which is the same job lowob's two code builds do. lowob hasn't run this workflow yet, so treat it as a recipe and check the node names in your own version of n8n.**

**IN SHORT:** With n8n you build the agent by dragging boxes onto a canvas instead of writing code. The instructions go in one text field, the model and tools plug into the agent box, and a person approves before anything gets sent. It's a good fit for a team where the person who owns the job doesn't write code.

## Key facts

| Fact | Detail |
| --- | --- |
| The node | The AI Agent node needs a chat model and at least one tool sub-node connected ([n8n docs](https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.agent/)) |
| Version note | Since n8n 1.82.0 every AI Agent node works as a Tools Agent; the v1 node will be removed in n8n 3.0 ([n8n docs](https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.agent/)) |
| Models | Chat model nodes include OpenAI, Anthropic, Groq and Mistral (partial list, [n8n source code](https://github.com/n8n-io/n8n/tree/master/packages/%40n8n/nodes-langchain/nodes/llms)) |
| MCP | The MCP Client Tool lets an agent use an outside MCP server's tools; the MCP Server Trigger exposes n8n to other agents ([client](https://docs.n8n.io/integrations/builtin/cluster-nodes/sub-nodes/n8n-nodes-langchain.toolmcp/), [trigger](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-langchain.mcptrigger/)) |
| Human review | Set in the AI Agent node's Tools panel; the run pauses until a reviewer approves or denies; channels include Slack, Gmail, Teams and Telegram ([n8n docs](https://docs.n8n.io/advanced-ai/human-in-the-loop-tools/)) |
| n8n price | EUR 20 a month, billed annually; the Community Edition is free to self-host ([groundcontrol tools](https://lowob.com/research/ground-control/tools/)) |
| Make price | $12 a month at 10,000 credits, billed annually; its AI Agent app is in open beta ([groundcontrol tools](https://lowob.com/research/ground-control/tools/), [Make help](https://help.make.com/make-ai-agent-new-app)) |
| Zapier price | From $19.99 a month, billed annually ([groundcontrol tools](https://lowob.com/research/ground-control/tools/)) |

## Want this? Copy this skill

It's the same Search Console digest as the code builds, only you put it together in n8n without writing any code. The AI Agent node takes the skill text as its system message (n8n's name for standing instructions), and a chat model and one tool plug into it. Slack then asks a person to approve the draft before anything gets posted.

Copy this as the system message. You're pasting it in by hand since **lowob** hasn't found a way for n8n to load a `SKILL.md` skill file directly:

```
# Search Console weekly digest

## Input
A Search Console "Queries.csv" export with the columns: Top queries, Clicks, Impressions, CTR, Position.

## Steps
1. Read the whole file. Ignore rows with fewer than 3 impressions.
2. Group the queries into 5 to 10 clusters by what the searcher wants (not by shared words alone). Name each cluster in plain words.
3. For each cluster give: total impressions, total clicks, the best (lowest) average position, and up to 5 example queries.
4. List "quick wins": queries with at least 10 impressions and an average position between 5 and 20. Sort by impressions.
5. List "gaps": clusters where no query ranks better than position 30.

## Output
Write the digest as Markdown with these headings, in this order:
- `## Clusters` (a table: cluster, impressions, clicks, best position, example queries)
- `## Quick wins` (a table: query, impressions, position)
- `## Gaps` (bullets)
- `## Three things to do this week` (three bullets, each naming a page to write or update)

## Rules
- Use only numbers that are in the file. Do not estimate or round impressions.
- If the file is not a Queries export, say so and stop.
- Keep the digest under 400 words, not counting the tables.
```

**Node recipe (build left to right):**

1. **Schedule Trigger:** every Monday at 07:00, or a Manual Trigger while you test.
2. **Read the export:** a node that loads `Queries.csv`. For example, Google Drive's download file followed by Extract from File. The exact node names can differ by n8n version, so check yours.
3. **AI Agent:** paste the text above as the system message. Connect a **Chat Model** sub-node (Anthropic or OpenAI) and at least one **tool** sub-node. If the file is passed in as input, the tool doesn't need to do the reading.
4. **Optional:** an **MCP Client Tool** sub-node to reach other apps, set to include only the tools you select.
5. **Human review:** add a Slack node set to "Send and Wait for Response", with approval as the response type. It sends the draft to your marketing lead, and the workflow waits for the answer. Follow it with an IF node that carries on only if they approved. If they declined, the run ends there. See n8n's page on [Slack approvals](https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.slack/approvals).
6. **Slack (or Gmail):** connect this to the "approved" side of the IF node. It posts the digest to the marketing channel.

![The n8n canvas, left to right. Steps: Schedule: Monday 7am; Load Queries.csv; AI Agent (system message = skill); Human review in Slack; Slack: draft digest.](https://lowob.com/assets/agents/build-an-agent-in-n8n-1.svg)

The whole workflow.

Text version of this visual

1. Trigger: Schedule: Monday 7am
2. Input: Load Queries.csv
3. Agent: AI Agent (system message = skill)
4. Person approves: Human review in Slack
5. Output: Slack: draft digest

## Try it in 5 minutes

- **n8n Cloud or self-hosted:** create a workflow and add the nodes above. The Community Edition is free to self-host.
- **First run:** use a Manual Trigger, upload a small `Queries.csv` of about 50 rows, and run it. Point both Slack steps at yourself until it works.

## What you should see

You should get a Slack message with the draft digest and a way to approve or decline it, and the channel post should only show up after you approve. **lowob** hasn't run it yet, so there's no screenshot to compare yours against.

To check the digest itself, compare its quick-wins table with a filter you run in a spreadsheet for at least 10 impressions and position 5 to 20. As an example of the right answer, **lowob**'s own three-month export of 1,000 rows has 75 queries that meet the rule, and these are the top five by impressions. Yours will be different.

| Query | Impressions | Position |
| --- | --- | --- |
| seobility alternative | 130 | 7.44 |
| better than seobility | 114 | 7.1 |
| what is ai credit overages | 85 | 8.96 |
| zendesk relate 2027 | 83 | 5.94 |
| marketing mix modelling | 68 | 16.13 |

## Make it yours

1. **Schedule:** pick your day and time.
2. **Chat Model:** pick a smaller model for cost.
3. **System message:** it's the skill text, so edit the thresholds there.
4. **Output node:** Slack, email or a Google Doc.
5. **Human review:** keep the Slack approval, and add the Tools panel review to any tool that writes.

## When it goes wrong

One likely failure is that the AI Agent node errors because there's no tool connected. n8n needs at least one tool sub-node, so connect one, even if it's a simple one. If that doesn't fix it, check the "Common issues" page that the node docs link to.

## The workflow at a glance

It's five boxes, which are a trigger, a file loader, the AI Agent, a human review step and a Slack post, and only the third one involves AI. So if you're wondering whether this is an agent or a workflow, it's a workflow with one agent step, and [workflow automation vs AI agents](https://lowob.com/research/workflow-automation-vs-ai-agents/) explains the difference.

Think of Quillmoor, a made-up 12-person firm. Their marketing lead doesn't code, so she looks after the n8n version, and the ops lead keeps a code version to compare it with.

## Trigger and input

The Schedule Trigger starts the workflow every Monday at 07:00, but while you're testing, use a Manual Trigger so you control when it runs. For input, load the CSV and convert it to rows or text. Keep your first test small, because a 50-row file shows you whether the wiring works before a 1,000-row file costs you real model spend.

## The AI Agent node: model, tools, system message

The AI Agent node is a box with three things plugged into it. The **system message** holds your instructions, the **Chat Model** sub-node is the brain (n8n supports OpenAI, Anthropic, Groq and Mistral among others), and the **tool** sub-nodes are what the agent can do. You need at least one tool connected or the node errors.

![What plugs into the AI Agent node. An architecture map joining the parts left to right.](https://lowob.com/assets/agents/build-an-agent-in-n8n-2.svg)

The cluster-node idea.

Text version of this visual

1. AI Agent node: System message
2. Sub-nodes: Chat Model; Tool (at least one); MCP Client Tool; Memory (optional)

Since n8n 1.82.0, every AI Agent node works as a Tools Agent, and the older v1 node goes away in n8n 3.0. If you follow an older tutorial that mentions agent types, expect the screen to look different.

## Two kinds of human review

There are two places in n8n where you can stop for a person, and this workflow needs the second one. The first covers tools the agent calls. You open the Tools panel on the AI Agent node, pick an approval channel such as Slack, and connect the tools that need approval ([n8n docs](https://docs.n8n.io/advanced-ai/human-in-the-loop-tools/)). If the reviewer denies a call, it's canceled and the agent is told. The second covers steps that come after the agent, like the digest's Slack post, which the Tools panel never sees. That's why the recipe puts a separate Slack approval in front of it.

![n8n permissions for this agent. What runs alone, what needs a person, and what is never done.](https://lowob.com/assets/agents/build-an-agent-in-n8n-4.svg)

Human review in practice.

Text version of this visual

1. Runs alone: Read the export: Input only
2. Needs a person: Post to the team channel: Human review
3. Never: Publish to the site: Out of scope
4. Rule: Human review on every tool that sends.

## Sending the draft

The approval step sends the draft to one named person, who reads it and picks the three actions. The last node only posts it to the Slack channel, or sends it by Gmail, after they say yes. Nothing goes on your website.

If you're using MCP to reach other apps, n8n's MCP Client Tool node connects to an outside MCP server, and you choose which of its tools the agent may use. The MCP Server Trigger works the other way round and exposes your n8n workflows to other agents.

## The same agent in Make and Zapier

**Make.** Make has an AI Agent app, which is still in open beta, where an agent's tools can be modules, scenarios and MCP tools. Its help page warns that functionality and pricing may change during the beta. **lowob** hasn't confirmed whether it has an approval step, so check that before you rely on one. It's priced at $12 a month at 10,000 credits on annual billing, or $16 if you pay monthly.

**Zapier.** Zapier Agents are assistants with a trigger, actions and knowledge sources, and Zapier's help center lists a limit of 500 messages a day on agent plans. It also has articles on [adding approval steps to an agent's instructions](https://help.zapier.com/hc/en-us/articles/41776074420493) and on [a Human in the Loop step that pauses a Zap for review](https://help.zapier.com/hc/en-us/articles/38733184458765/). **lowob** has found those two but hasn't read them, so go through them before you rely on either, and it hasn't confirmed whether these agents can use MCP. Pricing starts at $19.99 a month, billed annually.

## Code or no code? The three-build comparison

**lowob** has written up the same job three ways, on this page, in the [Claude Agent SDK build](https://lowob.com/research/agents/build-an-agent-with-the-claude-agent-sdk/) and in the [OpenAI Agents SDK build](https://lowob.com/research/agents/build-an-agent-with-the-openai-agents-sdk/). Choose based on who's going to look after it, and if that person doesn't code, go with n8n.

|  | Claude SDK | OpenAI SDK | n8n |
| --- | --- | --- | --- |
| Skills needed | Python | Python | None; drag and paste |
| Control | Highest: allowed tools, `dontAsk`, spend cap | High: you write the tools | Moderate: what the nodes expose |
| Cost basis | API token usage; SDK $0 | Model usage; SDK free | n8n plan plus the chat model's tokens |
| Who maintains it | Someone who codes | Someone who codes | The person who owns the job |

**lowob** hasn't timed the three builds, so the table leaves out setup time. If you want the tool lists around this, see [no-code agent builders](https://lowob.com/synapse/stack/no-code-agent-builders/), [workflow automation tools](https://lowob.com/synapse/stack/workflow-automation/) and the [n8n tool card](https://lowob.com/synapse/tools/n8n/).

**What the digest is likely to cost.** This is an estimate, since **lowob** hasn't measured a run. It puts a [1,000-row export](https://lowob.com/research/agents/analyze-search-console/) at 20,000 to 30,000 tokens, and Claude Sonnet 5.6 is $2 per million input tokens and $10 per million output, so reading the file once costs $0.04 to $0.06 and a 2,000-token digest adds about $0.02. Over four or five Mondays that's roughly $0.24 to $0.40 a month for the model, and still small if the agent reads the file more than once.

So on n8n Cloud, the EUR 20 plan is nearly the whole bill. Starter covers 2,500 workflow executions a month, and this job uses four or five of them. It makes sense if you have other workflows to put on the same plan. If the digest is the only thing you'd run, host the free Community Edition yourself if you already have a server for it, or have someone who codes look after one of the SDK builds.

## What we'd do

1. If the job's owner doesn't code, start here. Prototype in n8n first.
2. Build the workflow with a Manual Trigger and a 50-row file.
3. Check the quick-wins table against your own spreadsheet filter.
4. Decline one draft on purpose and confirm nothing is posted. Then approve one, and switch to the Monday schedule.
5. Measure one real run's model cost, and add the n8n plan price to get a monthly figure.

## Common questions

### Is n8n free?

The Community Edition is free to self-host. n8n Cloud starts at EUR 20 a month, billed annually, per groundcontrol.

### Can n8n use MCP?

Yes. The MCP Client Tool uses outside servers, and the MCP Server Trigger exposes n8n to other agents.

### Can a person approve before it acts?

Yes, in two ways. Human review on a tool pauses the run until someone approves or denies it, and for anything that happens after the agent, such as the final post, a Slack "Send and Wait for Response" step does the same.

In this series · **lowob** AGENTS · Module 1: Building agents

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [How to write an AI agent's job description (with a skill that interviews you)](https://lowob.com/research/agents/how-to-write-an-agent-job-description/) Building agents
- [How to write agent instructions that hold up](https://lowob.com/research/agents/how-to-write-agent-instructions/) Building agents
- [How to write a skill (SKILL.md), with a working "humanize AI drafts" example](https://lowob.com/research/agents/how-to-write-a-skill/) Building agents
- [How to turn a prompt you already use into a skill](https://lowob.com/research/agents/how-to-turn-a-prompt-into-a-skill/) Building agents
- [How to connect tools through MCP: Drive, Gmail, Slack and a CRM](https://lowob.com/research/agents/how-to-connect-tools-through-mcp/) Building agents
- [How to build your own small MCP server (in about 20 lines of Python)](https://lowob.com/research/agents/how-to-build-a-small-mcp-server/) Building agents
- [How to give an agent memory, and what to make it forget](https://lowob.com/research/agents/how-to-give-an-agent-memory/) Building agents
- [How to give an agent your company's knowledge (and make it cite its sources)](https://lowob.com/research/agents/how-to-give-an-agent-company-knowledge/) Building agents
- [How to set an agent's permissions and approval steps](https://lowob.com/research/agents/how-to-set-agent-permissions-and-approvals/) Building agents
- [How to test an agent with 20 real tasks (and a skill that grades them)](https://lowob.com/research/agents/how-to-test-an-agent-with-20-real-tasks/) Building agents
- [How to log, trace and cost an agent run](https://lowob.com/research/agents/how-to-log-trace-and-cost-an-agent/) Building agents
- [Build your first agent with the Claude Agent SDK](https://lowob.com/research/agents/build-an-agent-with-the-claude-agent-sdk/) Building agents

## Next move

Pick a weekly report someone on your team builds by hand from an export, and swap it into this recipe. If you'd like help building it, **lowob** SYNAPSE starts with a free one-hour call, then an audit from $1,000.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-build-an-agent-in-n8n) Starts with a free one-hour consultation.

## Sources

- [AI Agent node, n8n docs](https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.agent/)
- [Human review for tools, n8n docs](https://docs.n8n.io/advanced-ai/human-in-the-loop-tools/)
- [Slack approvals, n8n docs](https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.slack/approvals)
- [MCP Client Tool, n8n docs](https://docs.n8n.io/integrations/builtin/cluster-nodes/sub-nodes/n8n-nodes-langchain.toolmcp/)
- [MCP Server Trigger, n8n docs](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-langchain.mcptrigger/)
- [Make AI Agent app, Make help](https://help.make.com/make-ai-agent-new-app)
- [Zapier Agents, Zapier help](https://help.zapier.com/hc/en-us/articles/24393442652557)
- [groundcontrol tools, **lowob**](https://lowob.com/research/ground-control/tools/)

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Build the same agent with no code in n8n. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/build-an-agent-in-n8n/](https://lowob.com/research/agents/build-an-agent-in-n8n/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added an estimate of what the weekly digest costs to run, Zapier's articles on approval steps, and the billing terms on Make's price.
- December 23, 2026: Corrected the source for the chat models n8n supports, and made clear that the older AI Agent node will be removed in n8n 3.0.
- December 20, 2026: First published.
