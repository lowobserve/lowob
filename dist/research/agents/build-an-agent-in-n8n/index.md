# Build the same agent with no code in n8n

Source: https://lowob.com/research/agents/build-an-agent-in-n8n/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: Build a no-code AI agent in n8n that turns a Search Console export into a weekly digest, with human review before anything is sent.

<section id="answer">

**To build an agent in n8n, add an AI Agent node, connect a chat model and at least one tool to it, paste your instructions as its system message, put a trigger in front and an output step after, and turn on human review for any tool that changes things. The agent below does the same job as **lowob**'s two code builds: it turns a Search Console export into a weekly digest. This workflow hasn't been built or run yet as of December 20, 2026, so treat the recipe as a plan and check node names in your own n8n version.**

</section>

**IN SHORT:** n8n lets you build the agent by dragging boxes onto a canvas instead of writing code. The instructions go in one text field, the model and tools plug into the agent box, and a person approves before anything is sent. It suits a team where the person who owns the job doesn't write code.

## Key facts

| Fact | Detail |
|---|---|
| The node | The AI Agent node needs a chat model and at least one tool sub-node connected ([n8n docs](https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.agent/)) |
| Version note | Since n8n 1.82.0 every AI Agent node works as a Tools Agent; the v1 node is removed in n8n 3.0 ([n8n docs](https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.agent/)) |
| Models | Chat models include OpenAI, Anthropic, Groq and Mistral (partial list, [n8n docs](https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.agent/)) |
| MCP | The MCP Client Tool lets an agent use an outside MCP server's tools; the MCP Server Trigger exposes n8n to other agents ([client](https://docs.n8n.io/integrations/builtin/cluster-nodes/sub-nodes/n8n-nodes-langchain.toolmcp/), [trigger](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-langchain.mcptrigger/)) |
| Human review | Set in the AI Agent node's Tools panel; the run pauses until a reviewer approves or denies; channels include Slack, Gmail, Teams and Telegram ([n8n docs](https://docs.n8n.io/advanced-ai/human-in-the-loop-tools/)) |
| n8n price | EUR 20 a month, billed annually; the Community Edition is free to self-host ([groundcontrol prices](https://lowob.com/research/ground-control/prices/)) |
| Make price | $12 a month at 10,000 credits; its AI Agent app is in open beta ([groundcontrol prices](https://lowob.com/research/ground-control/prices/), [Make help](https://help.make.com/make-ai-agent-new-app)) |
| Zapier price | From $19.99 a month, billed annually ([groundcontrol prices](https://lowob.com/research/ground-control/prices/)) |

## Want this? Copy this skill

This is the same Search Console digest as the code builds, built in n8n with no code. The AI Agent node gets the skill text as its system message. A chat model and one tool plug into it, and a Slack or email node sends the draft for a person to read.

n8n has no native `SKILL.md` loading that **lowob** has confirmed, so you paste the skill body into the node instead of loading a file. Copy this as the system message:

```markdown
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
5. **Human review:** turn it on for any tool that sends or changes things, with approval going to Slack.
6. **Slack (or Gmail):** post the digest as a draft to the marketing channel.

Visual: The n8n canvas, left to right

1. Trigger: Schedule: Monday 7am
2. Input: Load Queries.csv
3. Agent: AI Agent (system message = skill)
4. Person approves: Human review in Slack
5. Output: Slack: draft digest

## Try it in 5 minutes

- **n8n Cloud or self-hosted:** create a workflow and add the nodes above. The Community Edition is free to self-host.
- **First run:** use a Manual Trigger, upload a small `Queries.csv` of about 50 rows, and run it.

## What you should see

Not tested yet. **lowob** had no n8n instance available on December 20, 2026, so there are no screenshots or execution log to show. Before this page is called finished, the workflow will be built, run on the same export as the code builds and check the result against known answers.

The known answers come from a real three-month **lowob** export of 1,000 rows, computed with plain Python on December 20, 2026. 75 queries meet the quick-win rule (at least 10 impressions, position 5 to 20). Your quick-wins table must match, starting with these top five:

| Query | Impressions | Position |
|---|---|---|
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
5. **Human review:** add it to any tool that writes.

## When it goes wrong

The usual failure: the AI Agent node errors because no tool is connected. n8n requires at least one tool sub-node. The one-line fix is to connect one, even a simple one, then check the "Common issues" page linked from the node docs.

## The workflow at a glance

Five boxes: a trigger, a file loader, the AI Agent, a human review step and a Slack post. Only the third one involves AI. That's worth saying out loud, because it answers a question **lowob** gets a lot: is this an agent or a workflow? It's a workflow with one agent step. [Workflow automation vs AI agents](https://lowob.com/research/workflow-automation-vs-ai-agents/) explains the difference.

Think of Quillmoor, a made-up 12-person firm. Their marketing lead doesn't code, so she maintains the n8n version. The ops lead keeps a code version for comparison.

## Trigger and input

The Schedule Trigger fires the workflow every Monday at 07:00. While testing, use a Manual Trigger so you control when it runs. For input, load the CSV and convert it to rows or text. Keep the first test small. A 50-row file shows you whether the wiring works before a 1,000-row file costs you real model spend.

## The AI Agent node: model, tools, system message

The AI Agent node is a box with three things plugged into it. The **system message** holds your instructions. The **Chat Model** sub-node is the brain, and n8n supports OpenAI, Anthropic, Groq and Mistral among others. The **tool** sub-nodes are what the agent can do. At least one must be connected or the node errors.

Visual: What plugs into the AI Agent node

1. AI Agent node: System message
2. Sub-nodes: Chat Model; Tool (at least one); MCP Client Tool; Memory (optional)
Since n8n 1.82.0, every AI Agent node works as a Tools Agent, and the older v1 node goes away in n8n 3.0. If you follow an older tutorial that mentions agent types, expect the screen to look different.

## Human review for risky tools

Human review pauses the workflow before a tool runs, until a person approves or denies. In n8n you open the Tools panel on the AI Agent node, pick an approval channel such as Slack, and connect the tools that need approval ([n8n docs](https://docs.n8n.io/advanced-ai/human-in-the-loop-tools/)). Use it for anything that sends, posts or changes data. **lowob**'s digest only posts a draft, but the habit is the point.

Visual: n8n permissions for this agent

1. Runs alone: Read the export: Input only
2. Needs a person: Post to the team channel: Human review
3. Never: Publish to the site: Out of scope
4. Rule: Human review on every tool that sends.

## Sending the draft

The last node posts the digest to a Slack channel, or sends it by Gmail, as a draft. A person reads it and decides the three actions. Nothing is published automatically.

If you use MCP to reach other apps, n8n's MCP Client Tool node connects to an outside MCP server. You choose which of its tools the agent may use. The MCP Server Trigger does the reverse and exposes your n8n workflows to other agents.

## The same agent in Make and Zapier

**Make.** Make has an AI Agent app, still in open beta, where an agent's tools can be modules, scenarios and MCP tools. Its help page warns that functionality and pricing may change during the beta. **lowob** hasn't confirmed whether it has an approval step, so check before you rely on one. Price: $12 a month at 10,000 credits.

**Zapier.** Zapier Agents are assistants with a trigger, actions and knowledge sources. Zapier's help center lists a limit of 500 messages a day on agent plans. **lowob** hasn't confirmed approval steps or MCP support there. Price: from $19.99 a month, billed annually.

## Code or no code? The three-build comparison

**lowob** builds the same agent three ways so you can pick on facts. The code builds are [Claude Agent SDK](https://lowob.com/research/agents/build-an-agent-with-the-claude-agent-sdk/) and [OpenAI Agents SDK](https://lowob.com/research/agents/build-an-agent-with-the-openai-agents-sdk/).

| | Claude SDK | OpenAI SDK | n8n |
|---|---|---|---|
| Setup time | Not yet timed | Not yet timed | Not yet timed |
| Skills needed | Python | Python | None; drag and paste |
| Control | Highest: allowed tools, `dontAsk`, spend cap | High: you write the tools | Moderate: what the nodes expose |
| Cost basis | API token usage; SDK $0 | Model usage; SDK free | n8n plan plus the chat model's tokens |
| Who maintains it | Someone who codes | Someone who codes | The person who owns the job |


The chart's numbers are samples, not measurements. **lowob** will replace them once the three builds are timed. For the tool lists around this, see [no-code agent builders](https://lowob.com/synapse/stack/no-code-agent-builders/), [workflow automation tools](https://lowob.com/synapse/stack/workflow-automation/) and the [n8n tool card](https://lowob.com/synapse/tools/n8n/).

## What we'd do

1. If the job's owner doesn't code, start here. Prototype in n8n first.
2. Build the workflow with a Manual Trigger and a 50-row file.
3. Check the quick-wins table against the known answers above.
4. Turn on human review for any tool that sends, then switch to the Monday schedule.
5. Measure one real run's model cost, and add the n8n plan price to get a monthly figure.

Want help building your first agent? [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse). Engagements start from a fixed scope.

## Common questions

### Is n8n free?

The Community Edition is free to self-host. n8n Cloud starts at EUR 20 a month, billed annually, per groundcontrol.

### Can n8n use MCP?

Yes. The MCP Client Tool uses outside servers, and the MCP Server Trigger exposes n8n to other agents.

### Can a person approve before it acts?

Yes. Human review on specific tools pauses the run until someone approves or denies it, and Slack is one of the supported channels.

## Sources

- [AI Agent node, n8n docs](https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.agent/)
- [Human review for tools, n8n docs](https://docs.n8n.io/advanced-ai/human-in-the-loop-tools/)
- [MCP Client Tool, n8n docs](https://docs.n8n.io/integrations/builtin/cluster-nodes/sub-nodes/n8n-nodes-langchain.toolmcp/)
- [MCP Server Trigger, n8n docs](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-langchain.mcptrigger/)
- [Make AI Agent app, Make help](https://help.make.com/make-ai-agent-new-app)
- [Zapier Agents, Zapier help](https://help.zapier.com/hc/en-us/articles/24393442652557)
- [groundcontrol prices, **lowob**](https://lowob.com/research/ground-control/prices/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [The Best No-Code AI Agent Builders for 2027](https://lowob.com/synapse/stack/no-code-agent-builders/)
- [n8n Review (2027)](https://lowob.com/synapse/tools/n8n/)
- [Workflow Automation vs AI Agents: Which Do You Need?](https://lowob.com/research/workflow-automation-vs-ai-agents/)
- [The Best Workflow Automation Tools for 2027](https://lowob.com/synapse/stack/workflow-automation/)
- [Make Review (2027)](https://lowob.com/synapse/tools/make/)
- [Zapier Review (2027)](https://lowob.com/synapse/tools/zapier/)
