# Where to run an agent: your laptop, a schedule or a Cloudflare Worker

Source: https://lowob.com/research/agents/where-to-run-an-agent/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: Four places to run an agent, from your laptop to a Cloudflare Worker on a schedule, with copy-ready cron and Worker code, costs and which fits where.

**Run an agent on your laptop while you test it. Once it works, move it to a scheduled server if it's a full agent script, or to a Cloudflare Worker if it's one model call on a timer. Use a stateful host, such as Cloudflare's Agents SDK or Claude Managed Agents, only when the agent has to remember things between runs or wait hours for a person. The laptop and Worker code is below. The Worker passes a type check, but lowob hasn't deployed it yet.**

**IN SHORT:** "Where it runs" is a separate decision from "what it does". For a weekly job, a laptop is fine for two weeks, and after that you want something that doesn't need your lid open. For a single model call on a schedule, a Worker with a cron trigger is a good low-cost home, since Cloudflare's free plan allows 5 of them.

## Key facts

| Fact | Detail |
| --- | --- |
| Cron Triggers | Map a cron expression to a Worker's `scheduled()` handler, and run on UTC ([Cloudflare docs](https://developers.cloudflare.com/workers/configuration/cron-triggers/)) |
| Cloudflare price | The free plan allows 5 cron triggers per account, with 10 ms of CPU each. The paid plan is $5 a month minimum ([Cloudflare pricing docs](https://developers.cloudflare.com/workers/platform/pricing/), [groundcontrol prices](https://lowob.com/research/ground-control/prices/)) |
| Cloudflare AI Gateway | Free on all plans; 5% fee on credits bought through Unified Billing ([groundcontrol prices](https://lowob.com/research/ground-control/prices/)) |
| Cloudflare Agents | Persistent, stateful agents built on Durable Objects; `npm install agents`, version 0.37.1 on December 17, 2026 ([GitHub](https://github.com/cloudflare/agents), [npm](https://www.npmjs.com/package/agents)) |
| Agent scheduling | Runs callbacks after a delay, at a date, from a cron expression or at an interval ([Cloudflare docs](https://developers.cloudflare.com/agents/)) |
| Managed agents | Claude token rates plus $0.08 per session-hour ([groundcontrol tools](https://lowob.com/research/ground-control/tools/)) |
| Vercel | On the free Hobby plan a cron job can run once a day at most ([Vercel docs](https://vercel.com/docs/cron-jobs/usage-and-pricing)). Pro is $20 per developer seat a month plus usage ([groundcontrol prices](https://lowob.com/research/ground-control/prices/)) |
| Worker CPU limit | On the paid plan, a Cron Trigger can use up to 15 minutes of CPU when its interval is one hour or more ([Cloudflare pricing docs](https://developers.cloudflare.com/workers/platform/pricing/)) |

## Want this? Copy the code

Want your agent to run every Monday without you? Here are two copy-ready options. A one-line laptop schedule runs the Claude SDK agent from [the Claude Agent SDK build](https://lowob.com/research/agents/build-an-agent-with-the-claude-agent-sdk/). A Cloudflare Worker with a cron trigger runs a single model step and posts a draft to Slack.

**Option A: your laptop or a small server.** Add this line with `crontab -e` on macOS or Linux. It runs every Monday at 07:00 on your machine's clock. In ordinary cron, `1` means Monday.

```
# Option A - your laptop or a small server (macOS/Linux crontab): every Monday at 07:00
0 7 * * 1  cd /path/to/project && /path/to/venv/bin/python digest_claude.py Queries.csv >> cron.log 2>&1
```

**Option B: a Cloudflare Worker on a cron trigger.** Cloudflare counts days differently, and `1` means Sunday there, so this uses `MON`. First `wrangler.jsonc`:

```
{
  "name": "weekly-digest-agent",
  "main": "src/index.ts",
  "compatibility_date": "2026-12-01",
  // Runs every Monday at 07:00 UTC
  "triggers": { "crons": ["0 7 * * MON"] }
}
```

Then `src/index.ts`:

```
// A scheduled agent step on Cloudflare Workers.
// Secrets: run `npx wrangler secret put ANTHROPIC_API_KEY` and `npx wrangler secret put SLACK_WEBHOOK_URL`.
export interface Env {
  ANTHROPIC_API_KEY: string;
  SLACK_WEBHOOK_URL: string;
  SKILL_TEXT?: string; // paste your SKILL.md body here as a plain-text variable, or hard-code it below
}

const SKILL = `Summarise the input into: what changed, why it matters, what to do this week. Under 150 words.`;

export default {
  async scheduled(controller: ScheduledController, env: Env, ctx: ExecutionContext): Promise<void> {
    // 1. Input: replace with your own data source (an API, a sheet export, a feed).
    const input = await (await fetch("https://example.com/weekly-data.csv")).text();

    // 2. Model step: one call, the skill text as the system prompt.
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "x-api-key": env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
        "content-type": "application/json",
      },
      body: JSON.stringify({
        model: "claude-sonnet-5-5",
        max_tokens: 1024,
        system: env.SKILL_TEXT ?? SKILL,
        messages: [{ role: "user", content: input.slice(0, 50_000) }],
      }),
    });
    const data: any = await res.json();
    const text = data?.content?.find((b: any) => b.type === "text")?.text ?? `Model call failed: ${res.status}`;

    // 3. Output: post a draft for a person to read. Nothing is published automatically.
    ctx.waitUntil(fetch(env.SLACK_WEBHOOK_URL, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ text: `Weekly digest (draft, cron ${controller.cron}):\n${text}` }),
    }));
  },
};
```

The Worker calls the model once per run, which makes it a scheduled step and not a multi-turn agent. For a full multi-turn agent with state on Cloudflare, use the Agents SDK (`npm install agents`) with its Scheduler.

## Try it in 5 minutes

- **Laptop:** run `crontab -e`, paste the line and fix the two paths. Your laptop must be awake at 07:00 Monday.
- **Cloudflare:** run `npm create cloudflare@latest`, replace the files, run `npx wrangler secret put ANTHROPIC_API_KEY` and `npx wrangler secret put SLACK_WEBHOOK_URL`, then `npx wrangler deploy`.
- **Test locally first:** start `npx wrangler dev`, then request the local scheduled route, `http://localhost:8787/cdn-cgi/local/scheduled`. Cloudflare's docs describe this route, with optional `cron` and `time` query parameters. Use the port your dev server prints.
- **First live test:** set the cron to a time about 20 minutes ahead, deploy, watch Slack, then change it back. Cloudflare says a new or changed trigger can take up to 15 minutes to reach its network, and a run due before then can be missed ([Cloudflare docs](https://developers.cloudflare.com/workers/configuration/cron-triggers/)).

## What you should see

On Monday you should get a Slack message that starts "Weekly digest (draft", followed by the summary. **lowob** has checked that `src/index.ts` type-checks with `tsc --strict` against Cloudflare's Workers types. It hasn't been deployed yet, so do the local test above before you rely on it.

Two things to check before you deploy:

- **The time.** Cloudflare runs cron on UTC, so `0 7 * * MON` means 07:00 UTC. In New York that's 2 a.m. in winter and 3 a.m. in summer.
- **The model and API version.** The code calls `claude-sonnet-5-5`, and `claude-sonnet-5-6`, released December 21, 2026, is newer at the same price. It sends `anthropic-version: 2023-06-01`. The newest version is 2026-10-21, which rejects `temperature`, `top_p` and `top_k`. This code sends none of those, but read [Anthropic's version notes](https://platform.claude.com/docs/en/api/versioning) before you change that line.

## Make it yours

1. **The cron expression:** your day and time, in UTC.
2. **The input `fetch(...)` URL:** your data source, such as a sheet export, an API or a feed.
3. **`SKILL`:** paste your skill body, or set `SKILL_TEXT` as a variable.
4. **The model:** a smaller one for cost.
5. **The output:** a Slack webhook, email, or saving to R2 or KV.

## When it goes wrong

On a laptop, the usual failure is that cron runs with a bare environment, so `python` or your API key isn't found. The one-line fix is to use full paths and load the key from a `.env` file that only your user can read (`chmod 600 .env`). Don't type the key into the crontab itself, and keep the `.env` file out of anything you share or commit.

On a Worker, the usual failure is a 401 from the model API because the secret isn't set in production. Re-run `wrangler secret put`. If Slack says "Model call failed: 200", the call worked but no text came back. The model may have spent its whole allowance thinking, so raise `max_tokens` above 1024.

## Four places to run an agent

| Where | Good for | State | Cost basis | Setup effort |
| --- | --- | --- | --- | --- |
| Laptop | Testing | Files on disk | Model tokens only | Minutes |
| Scheduled server or CI job | An SDK agent as it is | Files, or your own store | Server or CI plan plus tokens | An hour or two |
| Cloudflare Worker + cron | One model step on a timer | None unless you add KV or Durable Objects | Free plan within its limits, or $5 a month minimum, plus tokens | An hour |
| Cloudflare Agents SDK or a managed host | State, long tasks | Built in | Managed agents: Claude token rates plus $0.08 per session-hour | More |

![Four places, side by side. An architecture map joining the parts left to right.](https://lowob.com/assets/agents/where-to-run-an-agent-3.svg)

The options map.

Text version of this visual

1. Laptop: crontab
2. Server / CI: Agent SDK script
3. Worker: scheduled()
4. Stateful: Durable Object agent; Managed agent

Quillmoor, a made-up 12-person firm, runs its Search Console agent on the ops lead's laptop for two weeks. Then it moves the summary step to a Worker that posts to Slack every Monday.

## Laptop: when it's fine, and when it isn't

A laptop is the right place to test. You see everything, there's nothing to deploy, and the agent can use files on your machine. It stops being fine the first time the lid is closed on Monday morning, so if a job matters and runs on a schedule, move it.

## A scheduled server or job

Once the agent works, a small server running cron, or a scheduled job in your CI tool, runs the same script with no changes. That's the right home for an SDK agent that bundles a command-line program, because it needs a real process to run in. Put the API key in the server's secret store and keep the log file.

## Cloudflare Worker + cron: one step on a timer

A Worker with a cron trigger is a cheap way to run one model call on a schedule. The free plan allows 5 cron triggers per account with 10 ms of CPU each, and the paid plan is $5 a month minimum. For a weekly run that fits the free plan, model tokens are all you pay for.

The catch is that this is one step and not an agent loop, and the **Claude Agent SDK can't run inside a Worker**. That's **lowob**'s inference from two facts: the SDK's Python package bundles a command-line program, and Workers run JavaScript and WebAssembly. Call the model's API directly from `scheduled()`, as the code above does, or use Cloudflare's own Agents SDK.

![The Worker trap. A before and after comparison, with the changes listed.](https://lowob.com/assets/agents/where-to-run-an-agent-4.svg)

SDKs that bundle a CLI need a real process.

Text version of this visual

1. Before (Won't work): Import the Claude Agent SDK into a Worker
2. After (Works): Call the model API from scheduled(), or use Cloudflare's Agents SDK

![The Worker, every Monday. Steps: Cron: 0 7 * * MON (UTC); fetch weekly data; One model call with the skill; Slack: draft digest; Marketing lead reads.](https://lowob.com/assets/agents/where-to-run-an-agent-2.svg)

What the code does.

Text version of this visual

1. Trigger: Cron: 0 7 * * MON (UTC)
2. Input: fetch weekly data
3. Agent step: One model call with the skill
4. Output: Slack: draft digest
5. Person approves: Marketing lead reads

## Stateful agents: Cloudflare Agents SDK and managed hosts

When an agent must remember things between runs, wait for a person for hours, or run a long task, you need state. Cloudflare Agents are persistent and built on Durable Objects: each has its own identity, local SQL storage and scheduled work, and costs nothing while idle. Its scheduler handles delays, dates, cron expressions and intervals. The other route is a managed host, where the vendor runs the loop: Claude Managed Agents bill Claude token rates plus $0.08 per session-hour, counted only while a session is running, and can start runs on a cron schedule through [scheduled deployments](https://platform.claude.com/docs/en/managed-agents/scheduled-deployments), which are in beta. **lowob** hasn't tested either.

## Secrets, logs and failure alerts

Keep API keys in secrets, never in code. On Cloudflare, that's `wrangler secret put`. On a server, use its secret store. Then make failure visible: the Worker above posts "Model call failed" with the status code into Slack, so a bad run is noticed. For the laptop, `cron.log` is your record. Whatever you pick, set the agent's spend limits too. For what a run costs, see [how much an AI agent costs](https://lowob.com/research/how-much-does-an-ai-agent-cost/).

## The decision tree

Start at the top. If you're still testing, use your laptop. If it's one model step on a timer, use a Worker plus cron. If it needs state or long runs, go with the Cloudflare Agents SDK or a managed host, and otherwise a scheduled server or CI job. If you already know you need a host, **lowob**'s [comparison of seven of them](https://lowob.com/research/agents/where-to-host-ai-agents-compared/) covers price, timers, logs and isolation.

![Where should this agent run?. A decision tree that ends in a recommendation for each branch.](https://lowob.com/assets/agents/where-to-run-an-agent-1.svg)

The decision tree.

Text version of this visual

- Question: Still testing?
- If yes: Answer: Your laptop
- If no: Question: One model step on a timer?
- If yes: Answer: Cloudflare Worker + cron
- If no: Question: Needs state or long runs?
- If yes: Answer: Cloudflare Agents SDK or a managed host
- If no: Answer: Scheduled server or CI job

For hosting an MCP server rather than an agent, see [remote vs local MCP servers](https://lowob.com/research/remote-vs-local-mcp-servers/) and [what it costs to run one](https://lowob.com/research/what-it-costs-to-run-an-mcp-server/). More on [Cloudflare](https://lowob.com/synapse/tools/cloudflare/) and [hosting tools](https://lowob.com/synapse/stack/hosting-and-deploy/).

## What lowob would do

1. Run the agent on your laptop for two weeks and fix what breaks.
2. If it's a script that needs a real process, move it to a scheduled server or CI job.
3. If it's one model call on a timer, deploy the Worker. Test with the local scheduled route before the first live run.
4. Make failures loud: send errors to the same Slack channel as the draft.
5. Keep a person reading the output. The Worker only posts a draft, and nothing is published.

## Common questions

### Can the Claude Agent SDK run on Cloudflare Workers?

Not as it is. It bundles a command-line process, and Workers run JavaScript and WebAssembly. Call the model API from the Worker, or use Cloudflare's Agents SDK.

### What does Cloudflare cost?

The free Workers plan allows 5 cron triggers per account. The paid plan has a $5 a month minimum. A weekly run adds model token costs on top.

### Do I need a server for a weekly job?

No. A Worker cron or a scheduled CI job is enough.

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

Take the agent you still start by hand and ask one question: is it a single model call, or a full script? That decides between the Worker and the server. If you'd like help building it, **lowob** SYNAPSE starts with a free one-hour call, then an audit from $1,000.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-where-to-run-an-agent) Starts with a free one-hour consultation.

## Sources

- [Cron Triggers, Cloudflare docs](https://developers.cloudflare.com/workers/configuration/cron-triggers/)
- [Workers pricing, Cloudflare docs](https://developers.cloudflare.com/workers/platform/pricing/)
- [Cloudflare Agents docs](https://developers.cloudflare.com/agents/)
- [cloudflare/agents, GitHub](https://github.com/cloudflare/agents)
- [agents package, npm](https://www.npmjs.com/package/agents)
- [Claude Agent SDK, GitHub](https://github.com/anthropics/claude-agent-sdk-python)
- [groundcontrol prices, **lowob**](https://lowob.com/research/ground-control/prices/)
- [groundcontrol tools, **lowob**](https://lowob.com/research/ground-control/tools/)
- [API versions, Claude docs](https://platform.claude.com/docs/en/api/versioning), read December 23, 2026
- [Scheduled deployments, Claude docs](https://platform.claude.com/docs/en/managed-agents/scheduled-deployments), read December 23, 2026

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Where to run an agent: your laptop, a schedule or a Cloudflare Worker. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/where-to-run-an-agent/](https://lowob.com/research/agents/where-to-run-an-agent/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added what Vercel's free plan allows, and made clear that the 15-minute CPU limit is for Cloudflare's paid plan.
- December 23, 2026: Fixed the live test for Cloudflare's cron delay, moved the API key out of the crontab, and confirmed the newest Claude model and API version.
- December 20, 2026: First published.
