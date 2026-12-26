# How to connect tools through MCP: Drive, Gmail, Slack and a CRM

Source: https://lowob.com/research/agents/how-to-connect-tools-through-mcp/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-24
Function: Strategy

> Summary: Connect Gmail, Drive, Slack and a CRM to an agent through MCP, read-only first. Copy a deal follow-up skill plus config for Claude, OpenAI and n8n.

**To connect a tool through MCP, add the app's MCP server to your agent (as a connector in a chat app, or as a server entry in code), sign in with the narrowest access it allows, and tell the agent which of its tools it may use.** Start read-only, run it for two weeks, and then widen access only if the results earned it. The skill below is a good first test, since it checks your open deals against recent email and needs two connections.

**IN SHORT:** MCP (Model Context Protocol) is the standard plug that lets an agent use an app's data and actions. You connect each app once, give it read access first, and list the exact tools the agent may call. Writes, like saving a draft, come later and go through a person.

## Key facts

| Fact | Detail |
| --- | --- |
| Two transports | stdio (a program your client launches on your machine) and Streamable HTTP (a POST to one endpoint) ([MCP spec, transports](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports)) |
| Sign-in | Authorization is optional; HTTP servers should follow the OAuth 2.1-based flow, and stdio servers should take credentials from the environment instead ([MCP spec, authorization](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization)) |
| Claude Agent SDK | An MCP server is one entry in `mcp_servers`, and tools are named `mcp__<server>__<tool>` ([Claude Agent SDK](https://pypi.org/project/claude-agent-sdk/)) |
| Allow rules | Server-scoped globs like `mcp__crm__*` are allowed in Claude's allow rules; a bare `mcp__*` is ignored ([Claude Agent SDK permissions](https://code.claude.com/docs/en/agent-sdk/permissions)) |
| OpenAI Agents SDK | `MCPServerStreamableHttp` for remote servers and `MCPServerStdio` for local ones ([OpenAI Agents SDK docs](https://openai.github.io/openai-agents-python/mcp/)) |
| n8n | The MCP Client Tool node can expose all tools, selected tools, or all except some ([n8n docs](https://docs.n8n.io/integrations/builtin/cluster-nodes/sub-nodes/n8n-nodes-langchain.toolmcp)) |
| MCP Registry | Still in preview; breaking changes or data resets may happen ([MCP Registry docs](https://modelcontextprotocol.io/registry/about)) |
| Gmail server | `https://gmailmcp.googleapis.com/mcp/v1`. It has 30 tools, including ones that send and trash mail. A second address, `https://gmailmcp.googleapis.com/mcp/v1self`, leaves out send, reply and forward. The two this job needs are `search_threads` and `get_thread` ([Google's reference](https://developers.google.com/workspace/gmail/api/reference/mcp)) |
| HubSpot server | `https://mcp.hubspot.com`, with OAuth sign-in ([HubSpot docs](https://developers.hubspot.com/docs/build-with-ai/remote-mcp-server)) |
| Google rule | From February 1, 2027, external AI agents that read Gmail, Calendar or Drive must use Google's Workspace MCP servers or CLI. Agents a company runs for its own use can be exempt if a Workspace administrator certifies them ([**lowob** RESEARCH](https://lowob.com/research/google-workspace-mcp-rule-feb-2027/)) |

## The skill, and how to run it

### Want this? Copy this skill

This skill checks your open deals against recent email and lists the ones that have gone quiet, each with a drafted follow-up. It only reads, unless you say "save drafts". It needs two connections, a CRM (HubSpot or Attio) and Gmail, and the steps below show how to connect both.

```
---
name: crm-follow-up-check
description: Checks open deals in the CRM against recent email and lists deals with no contact in 14 days, each with a drafted follow-up. Read-only - never changes the CRM or sends email. Use when the user asks which deals have gone quiet, for a pipeline follow-up list, or for a Monday deal check.
---

# CRM follow-up check

## Tools this skill expects
- A CRM connector (for example HubSpot or Attio through MCP) with read access to deals and contacts.
- An email connector (for example Gmail) with read access and draft creation.

## Steps
1. From the CRM, list open deals (not closed won or closed lost). Keep: deal name, stage, amount, owner, main contact email.
2. For each deal, search email for the main contact's address in the last 14 days, in both directions.
3. Mark a deal "quiet" if there is no email either way in 14 days.
4. For each quiet deal, write a 3-sentence follow-up that refers to the last real thread (quote its subject line). If there is no thread at all, say so and don't draft.
5. Save the drafts as email drafts only if the user says "save drafts". Otherwise show them in the reply.

## Output
A table: deal, stage, owner, days since last email, last subject. Then the drafts under each deal name.

## Never
- Never send an email.
- Never change a CRM record, stage or owner.
- Never include a deal amount in an email draft.
```

**Connect the tools (pick one path):**

- **Claude apps:** add the Gmail and CRM connectors from Claude's connector directory, then install the skill as in the next block. Menu names change, so follow the label you see in the app.
- **Claude Agent SDK (code):** an MCP server is one entry in `mcp_servers`:

```
options = ClaudeAgentOptions(
    mcp_servers={
        "crm": {"type": "http", "url": "<your CRM's MCP URL from its docs>"},   # remote server
        "gmail": {"type": "http", "url": "https://gmailmcp.googleapis.com/mcp/v1"},  # email, read access
    },
    allowed_tools=["mcp__crm__<list_deals_tool>", "mcp__crm__<get_contact_tool>", "mcp__gmail__search_threads", "mcp__gmail__get_thread"],   # read tools only; mcp__crm__* would also allow writes
    permission_mode="dontAsk",
)
```

Fill in your CRM's address and tool names. HubSpot's address is `https://mcp.hubspot.com`, and for Attio you'll want to take the address from its own docs. Gmail's is already in the box, but go through Google's [setup guide](https://developers.google.com/workspace/gmail/api/guides/configure-mcp-server) first.

The allowed list has to name the read tools on both servers. For Gmail, those are the two already in the box, `mcp__gmail__search_threads` and `mcp__gmail__get_thread`. In `dontAsk` mode anything missing from the list is refused, so without those two the agent can't check email at all.

Using another builder?

- **OpenAI Agents SDK:** use `MCPServerStreamableHttp` for remote servers and `MCPServerStdio` for local ones, and pass a `tool_filter` that names only the read tools.
- **n8n:** use the MCP Client Tool node, with "Tools to Include" set to "Selected" so only the read tools are exposed.

### Try it in 5 minutes

- **Claude:** with the Gmail and CRM connectors on, paste the skill block into a chat, then send the first message.
- **Claude Code:** save the skill to `.claude/skills/crm-follow-up-check/SKILL.md`, add the two MCP servers, then type `/crm-follow-up-check`.
- **First message:** "Run the CRM follow-up check. Don't save drafts, just show them."

### What you should see

You should get a table of quiet deals, then a drafted follow-up under each deal name. **lowob** hasn't run this one yet, because it needs a live CRM and a live mailbox.

You can test it in a few minutes. Set up a test HubSpot or Attio account with five sample deals, two quiet and three active. A correct run lists exactly two quiet deals, quotes the last subject line for each, and puts no deal amount in any draft (the skill's "Never" rule).

### Make it yours

1. **"14 days"** in steps 2 and 3: set your own follow-up window.
2. **Step 1's fields:** add "next step date" if your CRM tracks it.
3. **Step 4:** change the draft length and tone, or point it at your [humanize skill](https://lowob.com/research/agents/how-to-write-a-skill/).
4. **"Tools this skill expects":** name your actual CRM.

### When it goes wrong

One likely failure is that the agent can't find emails because it searched the contact's name instead of their address. Step 2 already says "main contact's address", so keep that and make sure the CRM returns an email field. If it doesn't, add "If a deal has no contact email, list it under 'Missing email'."

## What does "connecting a tool" actually do?

It gives the agent a list of named actions it can call, such as "list deals" or "search email". Nothing is copied into the model. When the agent decides it needs email, it calls the Gmail server's search tool, gets the result back, and reads it like any other text.

In MCP's terms, the app that runs the model is the host, the connector inside it is the client, and the app's side is the server. You'll hear all three. In practice you connect a server and decide which of its tools the agent may use.

![Monday deal check. Steps: Monday, or you ask; CRM: list open deals; Gmail: search each contact, 14 days; Mark quiet deals; Draft follow-ups; Sales lead: save drafts?; Table + drafts.](https://lowob.com/assets/agents/how-to-connect-tools-through-mcp-1.svg)

The cross-tool job.

Text version of this visual

1. Trigger: Monday, or you ask
2. Tool call: CRM: list open deals
3. Tool call: Gmail: search each contact, 14 days
4. Agent step: Mark quiet deals
5. Agent step: Draft follow-ups
6. Person approves: Sales lead: save drafts?
7. Output: Table + drafts

## Should you use a local or a remote server?

Use remote for services you sign in to, and local for files on your own machine. A local (stdio) server is a program your agent launches on your computer, and it reads credentials from the environment. A remote server sits on the vendor's side, and you sign in with OAuth, the "Sign in with…" flow that grants limited access without sharing your password.

![Where each connection lives. An architecture map joining the parts left to right.](https://lowob.com/assets/agents/how-to-connect-tools-through-mcp-2.svg)

Local vs remote.

Text version of this visual

1. Agent: Skill; Model
2. Remote MCP (OAuth): CRM server; Gmail server
3. Local MCP (stdio): Files server

Most business apps offer remote servers or connectors, so you usually don't need to run anything yourself. For the trade-offs, see **lowob**'s guide to [remote vs local MCP servers](https://lowob.com/research/remote-vs-local-mcp-servers/).

## How should you sign in: OAuth and scopes?

Choose the narrowest access the sign-in screen offers, and if you can pick read-only, pick it. A scope is a permission the app asks for, like "read mail" or "send mail". The exact names differ by vendor, so check each vendor's page and don't copy them from a blog.

| Tool | First two weeks | Later, if it earned it | Needs a person to approve? |
| --- | --- | --- | --- |
| CRM (HubSpot, Attio) | Read deals and contacts | Nothing in this job | Any change to a record |
| Gmail | Read and search | Create drafts | Saving drafts; sending is never done by the agent |
| Drive | Read files | Nothing in this job | Sharing outside the company |
| Slack | Read the channels the job needs | Post to one channel | Anything that posts in public |

This table is **lowob**'s recommendation, not a vendor setting.

## Why read-only first, for two weeks?

Because you can't see what an agent will do with write access until you've watched it read. Run the skill every Monday with read-only connections and check each list by hand. If it keeps finding the right quiet deals, add draft creation, with a named person approving.

![What this agent may do. What runs alone, what needs a person, and what is never done.](https://lowob.com/assets/agents/how-to-connect-tools-through-mcp-3.svg)

Scopes as an approval map.

Text version of this visual

1. Runs alone: Read deals: No change
2. Runs alone: Search email: No change
3. Needs a person: Save drafts: Sales lead, after two weeks
4. Never: Send email: A person sends
5. Never: Edit the CRM: Out of scope
6. Rule: Read-only for the first two weeks.

Picture a fictional 12-person firm called Quillmoor. Its sales team runs the check each Monday. In week one it finds four quiet deals (an illustrative number). After two read-only weeks, the sales lead allows "save drafts".

![Week 1 vs week 3 permissions. A before and after comparison, with the changes listed.](https://lowob.com/assets/agents/how-to-connect-tools-through-mcp-4.svg)

Widen access only after it earns trust.

Text version of this visual

- Before (Weeks 1 to 2): CRM read · Gmail read
- After (Week 3+): CRM read · Gmail read + create drafts (approved)

**lowob**'s own agents connect to Drive and Gmail read-only. Writes go through a person.

## How do you set this up in Claude, OpenAI and n8n?

| Builder | How you add a server | How you limit tools |
| --- | --- | --- |
| Claude apps | Add the connector from the directory | Set its write tools to [ask first](https://lowob.com/research/how-to-connect-claude-or-chatgpt-to-hubspot/), or block them |
| Claude Agent SDK | An entry in `mcp_servers` | Name each read tool in `allowed_tools`, plus `permission_mode="dontAsk"` |
| OpenAI Agents SDK | `MCPServerStreamableHttp` or `MCPServerStdio` | `tool_filter` with an allowed list, plus `require_approval` for anything that writes ([docs](https://openai.github.io/openai-agents-python/mcp/)) |
| n8n | MCP Client Tool node | Tools to Include: Selected |

In the Claude SDK, name the read tools one by one. A wildcard such as `mcp__crm__*` works, but it approves every tool on that server, including the ones that write. `dontAsk` then refuses anything you didn't name ([permissions docs](https://code.claude.com/docs/en/agent-sdk/permissions)).

Drive and Slack go in the same way when a job needs them. Google hosts a Drive server alongside the Gmail one, and Slack's official server is at `mcp.slack.com/mcp`, where you sign in through a registered Slack app and a workspace admin can approve which clients connect. The deal check doesn't use either one, so leave them out for now. **lowob**'s [list of MCP servers for sales and marketing](https://lowob.com/research/best-mcp-servers-for-gtm/) covers what each one can read and write.

## Which tools should you expose, and which should you hide?

Expose only what the job reads, which for the deal check means "list deals" and "get contact" in the CRM, plus `search_threads` and `get_thread` in Gmail. Hide every write tool, because both servers have them. HubSpot's can create and update records, and Gmail's can send, forward and trash mail. For a second lock on Gmail, connect to `https://gmailmcp.googleapis.com/mcp/v1self`, which has no send, reply or forward tool at all, though it can still trash mail ([Google's reference](https://developers.google.com/workspace/gmail/api/reference/mcp)). A shorter list also leaves the model less to get confused by and less text to load on every call.

For which servers are worth connecting, see [best MCP servers for small business](https://lowob.com/research/best-mcp-servers-for-small-business/) and the [MCP security checklist](https://lowob.com/research/mcp-security-checklist/). **lowob**'s guide on [MCP versus API integrations](https://lowob.com/research/mcp-vs-api-integrations/) covers when a plain API is the better fit. Treat the official MCP Registry with care: it is in preview, and the spec's own docs say host apps aren't meant to read it directly.

## What is Google's February 2027 Workspace rule?

From February 1, 2027, external AI agents that read or act on Gmail, Calendar or Drive data must go through Google's Workspace MCP servers or the Workspace command-line tool. Agents a company runs for its own use can be exempt under Google's new addendum, if a Workspace administrator certifies them for internal use. Per **lowob** RESEARCH, the free tier is capped at 5,000 requests a day per project per product, and billing for the paid tier starts April 1, 2027. Moving to the paid tier means giving up the free allowance, so Gmail, Calendar and Drive calls are charged from the first one.

The setup above already fits the rule, because it uses Google's own Gmail server. If you add Drive, use Google's server for that too and not a homemade connector. Read **lowob**'s [full piece on the rule](https://lowob.com/research/google-workspace-mcp-rule-feb-2027/) and the [news item](https://lowob.com/news/google-workspace-mcp-servers-feb-2027/) before you build the Gmail side.

## What it costs

MCP itself is a free, open protocol with no license fee, so what you pay for is the apps and the model. HubSpot is $20 a seat a month at list, and every seat includes access from AI tools. Attio is free for up to 3 seats, then $50 a month with one seat ($40 on annual billing), but **lowob** hasn't confirmed that its free plan can use the MCP server, so check that first. The paid prices come from groundcontrol by **lowob**, read December 20, 2026, and there's more in the [Attio review](https://lowob.com/synapse/tools/attio/).

Google's free tier covers 5,000 requests a day for each project and product. One run reads every open deal and searches email once per deal, so 40 open deals means about 40 Gmail searches. Google counts each `search_threads` call as 10 requests, so that's 400, and `get_thread` counts as one ([Google](https://developers.google.com/workspace/guides/quota-pricing)). Even if it opens a thread for every deal, the run comes to 440 requests, or 8.8% of the daily free tier. Tool results also add model tokens, so check that cost on your test run.

## What lowob would do

1. Pick one cross-tool job, like the Monday deal check.
2. Connect each app with read-only access and list the exact tools the agent may use.
3. Install the skill and run it on a test account with five sample deals.
4. Check the output by hand every Monday for two weeks.
5. If it holds, let the sales lead switch on "save drafts". In the Claude SDK that means moving from `dontAsk` to `default` mode with an approval callback, because `dontAsk` never asks anyone ([how to set approvals](https://lowob.com/research/agents/how-to-set-agent-permissions-and-approvals/)). Keep sending with a person.
6. If you use Gmail or Drive, plan for February 1, 2027 now.

## Common questions

### Do I need to run a server myself?

Usually not, since most apps offer remote MCP servers or connectors. You only run one yourself for local files or your own data.

### Can I limit which tools the agent sees?

Yes. In the Claude SDK, name the allowed tools and refuse the rest. In OpenAI's SDK, set a `tool_filter`. In n8n, set "Tools to Include" to "Selected". Either way, expose reads only at first.

### Is it safe?

It's safer when access is read-only and a person approves every write. Only use connectors from sources you trust, and have a look at the [MCP security checklist](https://lowob.com/research/mcp-security-checklist/).

In this series · **lowob** AGENTS · Module 1: Building agents

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [How to write an AI agent's job description (with a skill that interviews you)](https://lowob.com/research/agents/how-to-write-an-agent-job-description/) Building agents
- [How to write agent instructions that hold up](https://lowob.com/research/agents/how-to-write-agent-instructions/) Building agents
- [How to write a skill (SKILL.md), with a working "humanize AI drafts" example](https://lowob.com/research/agents/how-to-write-a-skill/) Building agents
- [How to turn a prompt you already use into a skill](https://lowob.com/research/agents/how-to-turn-a-prompt-into-a-skill/) Building agents
- [How to build your own small MCP server (in about 20 lines of Python)](https://lowob.com/research/agents/how-to-build-a-small-mcp-server/) Building agents
- [How to give an agent memory, and what to make it forget](https://lowob.com/research/agents/how-to-give-an-agent-memory/) Building agents
- [How to give an agent your company's knowledge (and make it cite its sources)](https://lowob.com/research/agents/how-to-give-an-agent-company-knowledge/) Building agents
- [How to set an agent's permissions and approval steps](https://lowob.com/research/agents/how-to-set-agent-permissions-and-approvals/) Building agents
- [How to test an agent with 20 real tasks (and a skill that grades them)](https://lowob.com/research/agents/how-to-test-an-agent-with-20-real-tasks/) Building agents
- [How to log, trace and cost an agent run](https://lowob.com/research/agents/how-to-log-trace-and-cost-an-agent/) Building agents
- [Build your first agent with the Claude Agent SDK](https://lowob.com/research/agents/build-an-agent-with-the-claude-agent-sdk/) Building agents
- [Build the same agent with the OpenAI Agents SDK](https://lowob.com/research/agents/build-an-agent-with-the-openai-agents-sdk/) Building agents

## Next move

Pick two apps your team copies between every week, and connect both read-only. If you'd like help building it, **lowob** SYNAPSE starts with a free one-hour call, then an audit from $1,000.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-how-to-connect-tools-through-mcp) Starts with a free one-hour consultation.

## Sources

- [MCP specification 2026-07-28: transports](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports)
- [MCP specification 2026-07-28: authorization](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization)
- [MCP Registry: about](https://modelcontextprotocol.io/registry/about)
- [Claude Agent SDK on PyPI](https://pypi.org/project/claude-agent-sdk/)
- [Claude Agent SDK permissions](https://code.claude.com/docs/en/agent-sdk/permissions)
- [OpenAI Agents SDK: MCP](https://openai.github.io/openai-agents-python/mcp/)
- [n8n MCP Client Tool node](https://docs.n8n.io/integrations/builtin/cluster-nodes/sub-nodes/n8n-nodes-langchain.toolmcp)
- [**lowob** RESEARCH: Google's Feb 1 Workspace rule](https://lowob.com/research/google-workspace-mcp-rule-feb-2027/)
- [Gmail MCP reference, Google](https://developers.google.com/workspace/gmail/api/reference/mcp)
- [Configure the Gmail MCP server, Google](https://developers.google.com/workspace/gmail/api/guides/configure-mcp-server)
- [HubSpot remote MCP server](https://developers.hubspot.com/docs/build-with-ai/remote-mcp-server)
- groundcontrol by **lowob**, tool entries read December 20, 2026

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). How to connect tools through MCP: Drive, Gmail, Slack and a CRM. **lowob**. Published December 20, 2026, updated December 24, 2026. [https://lowob.com/research/agents/how-to-connect-tools-through-mcp/](https://lowob.com/research/agents/how-to-connect-tools-through-mcp/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 24, 2026: Corrected how much of Google's free tier a run uses, because each Gmail search counts as 10 requests.
- December 23, 2026: Added where the Drive and Slack servers are, Attio's free plan, and what changes if you move to Google's paid tier.
- December 23, 2026: Corrected who is exempt from Google's February 2027 rule and how to limit tools in OpenAI's SDK, and added Google's Gmail address that has no send tool.
- December 20, 2026: First published.
