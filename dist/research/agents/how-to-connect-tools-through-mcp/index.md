# How to connect tools through MCP: Drive, Gmail, Slack and a CRM

Source: https://lowob.com/research/agents/how-to-connect-tools-through-mcp/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: Connect Gmail, Drive, Slack and a CRM to an agent through MCP, read-only first. Copy a deal follow-up skill plus config for Claude, OpenAI and n8n.

<section id="answer">

**To connect a tool through MCP, add the app's MCP server to your agent (as a connector in a chat app, or as a server entry in code), sign in with the narrowest access it allows, and tell the agent which of its tools it may use.** Start read-only. Run it for two weeks, then widen access only if the results earned it. The skill below checks your open deals against recent email, and it needs two connections, so it makes a good first test.

</section>

**IN SHORT:** MCP (Model Context Protocol) is the standard plug that lets an agent use an app's data and actions. You connect each app once, give it read access first, and list the exact tools the agent may call. Writes, like saving a draft, come later and go through a person.

## Key facts

| Fact | Detail |
|---|---|
| Two transports | stdio (a program your client launches on your machine) and Streamable HTTP (a POST to one endpoint) ([MCP spec, transports](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports)) |
| Sign-in | Authorization is optional; HTTP servers should follow the OAuth 2.1-based flow, and stdio servers should take credentials from the environment instead ([MCP spec, authorization](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization)) |
| Claude Agent SDK | An MCP server is one entry in `mcp_servers`, and tools are named `mcp__<server>__<tool>` ([Claude Agent SDK](https://pypi.org/project/claude-agent-sdk/)) |
| Allow rules | Server-scoped globs like `mcp__crm__*` are allowed in Claude's allow rules; a bare `mcp__*` is ignored ([Claude Agent SDK permissions](https://code.claude.com/docs/en/agent-sdk/permissions)) |
| OpenAI Agents SDK | `MCPServerStreamableHttp` for remote servers and `MCPServerStdio` for local ones ([OpenAI Agents SDK docs](https://openai.github.io/openai-agents-python/mcp/)) |
| n8n | The MCP Client Tool node can expose all tools, selected tools, or all except some ([n8n docs](https://docs.n8n.io/integrations/builtin/cluster-nodes/sub-nodes/n8n-nodes-langchain.toolmcp)) |
| MCP Registry | Still in preview; breaking changes or data resets may happen ([MCP Registry docs](https://modelcontextprotocol.io/registry/about)) |
| Google rule | From February 1, 2027, AI tools that read Gmail, Calendar or Drive must use Google's Workspace MCP servers or CLI ([lowob RESEARCH](https://lowob.com/research/google-workspace-mcp-rule-feb-2027/)) |

## The opening five

### Want this? Copy this skill

This skill checks your open deals against recent email and lists the ones that have gone quiet, each with a drafted follow-up. It is read-only by design. It needs two connections, a CRM (HubSpot or Attio) and Gmail, and the next sections show how to connect both.

````markdown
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
````

**Connect the tools (pick one path):**

- **Claude apps:** add the Gmail and CRM connectors from Claude's connector directory, then install the skill as in the next block. The exact menu path isn't confirmed as of December 20, 2026, so follow the label you see in the app.
- **Claude Agent SDK (code):** an MCP server is one entry in `mcp_servers`:

```python
options = ClaudeAgentOptions(
    mcp_servers={
        "crm": {"type": "http", "url": "<your CRM's MCP URL from its docs>"},   # remote server
        "files": {"type": "stdio", "command": "python", "args": ["-m", "your_server"]},  # local server
    },
    allowed_tools=["mcp__crm__*"],   # server-scoped globs are allowed
    permission_mode="dontAsk",
)
```

  The CRM address is a placeholder. **lowob** hasn't confirmed the MCP server URLs for HubSpot or Attio, so read your vendor's docs for the real one.
- **OpenAI Agents SDK:** use `MCPServerStreamableHttp` for remote servers and `MCPServerStdio` for local ones.
- **n8n:** use the MCP Client Tool node, with "Tools to Include" set to "Selected" so only the read tools are exposed.

### Try it in 5 minutes

- **Claude:** with the Gmail and CRM connectors on, paste the skill block into a chat, then send the first message.
- **Claude Code:** save the skill to `.claude/skills/crm-follow-up-check/SKILL.md`, add the two MCP servers, then type `/crm-follow-up-check`.
- **First message:** "Run the CRM follow-up check. Don't save drafts, just show them."

### What you should see

**lowob** has not run this one yet. It needs a live CRM and a live Gmail account, which weren't to hand, so there is no output to show. None will be invented.

Here is what a correct run must show, and how to test it yourself. Set up a test HubSpot or Attio account with five sample deals, two quiet and three active. A correct run lists exactly two quiet deals, quotes the last subject line for each, and puts no deal amount in any draft (the skill's "Never" rule).

### Make it yours

1. **"14 days"** in steps 2 and 3: set your own follow-up window.
2. **Step 1's fields:** add "next step date" if your CRM tracks it.
3. **Step 4:** change the draft length and tone, or point it at your [humanize skill](https://lowob.com/research/agents/how-to-write-a-skill/).
4. **"Tools this skill expects":** name your actual CRM.

### When it goes wrong

The usual failure is that the agent can't find emails because it searched the contact's name instead of their address. Step 2 already says "main contact's address". Keep that, and make sure the CRM returns an email field. If it doesn't, add "If a deal has no contact email, list it under 'Missing email'."

## What does "connecting a tool" actually do?

It gives the agent a list of named actions it can call, such as "list deals" or "search email". Nothing is copied into the model. When the agent decides it needs email, it calls the Gmail server's search tool, gets the result back, and reads it like any other text.

In MCP's terms, the app that runs the model is the host, the connector inside it is the client, and the app's side is the server. You'll hear all three. In practice you connect a server and decide which of its tools the agent may use.

Visual: Monday deal check

1. Trigger: Monday, or you ask
2. Tool call: CRM: list open deals
3. Tool call: Gmail: search each contact, 14 days
4. Agent step: Mark quiet deals
5. Agent step: Draft follow-ups
6. Person approves: Sales lead: save drafts?
7. Output: Table + drafts

## Should you use a local or a remote server?

Use remote for services you sign in to, and local for files on your own machine. A local (stdio) server is a program your agent launches on your computer, and it reads credentials from the environment. A remote server sits on the vendor's side, and you sign in with OAuth, the "Sign in with…" flow that grants limited access without sharing your password.

Visual: Where each connection lives

1. Agent: Skill; Model
2. Remote MCP (OAuth): CRM server; Gmail server
3. Local MCP (stdio): Files server
Most business apps offer remote servers or connectors, so you usually don't need to run anything yourself. For the trade-offs, see **lowob**'s guide to [remote vs local MCP servers](https://lowob.com/research/remote-vs-local-mcp-servers/).

## How should you sign in: OAuth and scopes?

Choose the narrowest access the sign-in screen offers. A scope is a permission the app asks for, like "read mail" or "send mail". If you can pick read-only, pick it. Exact scope names differ by vendor, so check each vendor's page, and don't copy them from a blog.

| Tool | First two weeks | Later, if it earned it | Needs a person to approve? |
|---|---|---|---|
| CRM (HubSpot, Attio) | Read deals and contacts | Nothing in this job | Any change to a record |
| Gmail | Read and search | Create drafts | Saving drafts; sending is never done by the agent |
| Drive | Read files | Nothing in this job | Sharing outside the company |
| Slack | Read the channels the job needs | Post to one channel | Anything that posts in public |

This table is **lowob**'s recommendation, not a vendor setting.

## Why read-only first, for two weeks?

Because you can't see what an agent will do with write access until you've watched it read. Run the skill every Monday with read-only connections. Check each list by hand. If it keeps finding the right quiet deals, then add draft creation, with a named person approving.

Visual: What this agent may do

1. Runs alone: Read deals: No change
2. Runs alone: Search email: No change
3. Needs a person: Save drafts: Sales lead, after two weeks
4. Never: Send email: A person sends
5. Never: Edit the CRM: Out of scope
6. Rule: Read-only for the first two weeks.
Picture a fictional 12-person firm called Quillmoor. Its sales team runs the check each Monday. In week one it finds four quiet deals (an illustrative number). After two read-only weeks, the sales lead allows "save drafts".

Visual: Week 1 vs week 3 permissions

1. Before (Weeks 1 to 2): CRM read · Gmail read
2. After (Week 3+): CRM read · Gmail read + create drafts (approved)
At **lowob**, its own agents connect to Drive and Gmail read-only. Writes go through a person.

## How do you set this up in Claude, OpenAI and n8n?

| Builder | How you add a server | How you limit tools |
|---|---|---|
| Claude apps | Add the connector from the directory | Choose what to enable when you connect |
| Claude Agent SDK | An entry in `mcp_servers` | `allowed_tools=["mcp__crm__*"]` plus `permission_mode="dontAsk"` |
| OpenAI Agents SDK | `MCPServerStreamableHttp` or `MCPServerStdio` | Pass only the servers the agent needs |
| n8n | MCP Client Tool node | Tools to Include: Selected |

The Claude SDK row follows its permissions page: allow rules accept a server-scoped glob, and `dontAsk` turns anything not allowed into a refusal. The "choose what to enable" entry for Claude apps hasn't been checked by **lowob**.

## Which tools should you expose, and which should you hide?

Expose only what the job reads. For the deal check that is "list deals", "get contact" and "search email". Hide every write tool. A shorter tool list also leaves the model less to get confused by, and less text to load on every call.

For which servers are worth connecting, see [best MCP servers for small business](https://lowob.com/research/best-mcp-servers-for-small-business/) and the [MCP security checklist](https://lowob.com/research/mcp-security-checklist/). **lowob**'s guide on [MCP versus API integrations](https://lowob.com/research/mcp-vs-api-integrations/) covers when a plain API is the better fit. Treat the official MCP Registry with care: it is in preview, and the spec's own docs say host apps aren't meant to read it directly.

## What is Google's February 2027 Workspace rule?

From February 1, 2027, AI tools that read or act on Gmail, Calendar or Drive data must go through Google's Workspace MCP servers or the Workspace command-line tool, under a new addendum. Per **lowob** RESEARCH, the free tier is capped at 5,000 requests a day per project per product, and billing for heavier use starts April 1, 2027.

For this skill, that means Gmail and Drive connections should use Google's own servers, not a homemade connector. Read **lowob**'s [full piece on the rule](https://lowob.com/research/google-workspace-mcp-rule-feb-2027/) and the [news item](https://lowob.com/news/google-workspace-mcp-servers-feb-2027/) before you build the Gmail side.

## What it costs

Prices below come from groundcontrol by **lowob**, read December 20, 2026. HubSpot is $20 a seat a month at list. Attio is $50 a month with one seat ($40 on annual billing). Composio is $18 a seat a month (marked coming soon). Zapier is from $19.99 a month, billed annually. MCP itself is a free, open protocol with no license fee. One run reads every open deal and searches email once per deal, so tool results add input tokens. **lowob** hasn't measured it yet, so measure on your test run.

## What we'd do

1. Pick one cross-tool job, like the Monday deal check.
2. Connect each app with read-only access and list the exact tools the agent may use.
3. Install the skill and run it on a test account with five sample deals.
4. Check the output by hand every Monday for two weeks.
5. If it holds, let the sales lead switch on "save drafts". Keep sending with a person.
6. If you use Gmail or Drive, plan for February 1, 2027 now.

Want help building your first agent? **lowob** SYNAPSE engagements start from a fixed scope. [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### Do I need to run a server myself?

Usually not. Most apps offer remote MCP servers or connectors. You only run one yourself for local files or your own data.

### Can I limit which tools the agent sees?

Yes. In Claude, use allow and deny rules. In n8n, set "Tools to Include" to "Selected". Either way, expose reads only at first.

### Is it safe?

It's safer with read-only access and a person approving every write. See the [MCP security checklist](https://lowob.com/research/mcp-security-checklist/). Use connectors only from sources you trust.

## Sources

- [MCP specification 2026-07-28: transports](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports)
- [MCP specification 2026-07-28: authorization](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization)
- [MCP Registry: about](https://modelcontextprotocol.io/registry/about)
- [Claude Agent SDK on PyPI](https://pypi.org/project/claude-agent-sdk/)
- [Claude Agent SDK permissions](https://code.claude.com/docs/en/agent-sdk/permissions)
- [OpenAI Agents SDK: MCP](https://openai.github.io/openai-agents-python/mcp/)
- [n8n MCP Client Tool node](https://docs.n8n.io/integrations/builtin/cluster-nodes/sub-nodes/n8n-nodes-langchain.toolmcp)
- [**lowob** RESEARCH: Google's Feb 1 Workspace rule](https://lowob.com/research/google-workspace-mcp-rule-feb-2027/)
- groundcontrol by **lowob**, tool entries read December 20, 2026

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [The best MCP servers for small business (2027), by job](https://lowob.com/research/best-mcp-servers-for-small-business/)
- [Remote vs local MCP servers: which to use, with a table](https://lowob.com/research/remote-vs-local-mcp-servers/)
- [MCP Security Checklist: The Real Risks and 12 Controls (2027)](https://lowob.com/research/mcp-security-checklist/)
- [Google's Feb 1 Workspace Rule: What AI Notetakers and Agents Must Change](https://lowob.com/research/google-workspace-mcp-rule-feb-2027/)
- [MCP vs API Integrations: What Changes and What Does Not](https://lowob.com/research/mcp-vs-api-integrations/)
- [Model Context Protocol Review (2027)](https://lowob.com/synapse/tools/model-context-protocol/)
