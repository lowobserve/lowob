# Where to run an agent: your laptop, a schedule or a Cloudflare Worker

Source: https://lowob.com/research/agents/where-to-run-an-agent/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: Four places to run an agent, from your laptop to a Cloudflare Worker on a schedule, with copy-ready cron and Worker code, costs and which fits where.

<section id="answer">

**Run an agent on your laptop while you test it, on a scheduled server or job once it works, on a Cloudflare Worker when it is one model step on a timer, and on a stateful platform such as Cloudflare's Agents SDK or a managed agent host when it must keep state and run long tasks. The code below gives you the first three: a one-line laptop schedule, and a Worker that calls a model every Monday and posts a draft to Slack. The Worker type-checks, but **lowob** hasn't deployed or run it as of December 20, 2026.**

</section>

**IN SHORT:** "Where it runs" is a separate decision from "what it does". For a weekly job, a laptop is fine for two weeks, and after that you want something that doesn't need your lid open. The cheapest grown-up home for a single scheduled model call is a Worker with a cron trigger.

## Key facts

| Fact | Detail |
|---|---|
| Cron Triggers | Map a cron expression to a Worker's `scheduled()` handler, and run on UTC ([Cloudflare docs](https://developers.cloudflare.com/workers/configuration/cron-triggers/)) |
| Cloudflare price | $5 a month minimum ([groundcontrol prices](https://lowob.com/research/ground-control/prices/)) |
| Cloudflare AI Gateway | Free on all plans; 5% fee on credits bought through Unified Billing ([groundcontrol prices](https://lowob.com/research/ground-control/prices/)) |
| Cloudflare Agents | Persistent, stateful agents built on Durable Objects; `npm install agents`, version 0.37.1 on December 17, 2026 ([GitHub](https://github.com/cloudflare/agents), [npm](https://www.npmjs.com/package/agents)) |
| Agent scheduling | Runs callbacks after a delay, at a date, from a cron expression or at an interval ([Cloudflare docs](https://developers.cloudflare.com/agents/)) |
| Managed agents | Claude token rates plus $0.08 per session-hour ([groundcontrol prices](https://lowob.com/research/ground-control/prices/)) |
| Vercel | $20 per developer seat a month plus usage ([groundcontrol prices](https://lowob.com/research/ground-control/prices/)) |
| Worker CPU limit | A Cron Trigger can use up to 15 minutes of CPU when its interval is one hour or more ([Cloudflare pricing docs](https://developers.cloudflare.com/workers/platform/pricing/)) |

## Want this? Copy this skill

Want your agent to run every Monday without you? Here are two copy-ready options. A one-line laptop schedule runs the Claude SDK agent from [the Claude Agent SDK build](https://lowob.com/research/agents/build-an-agent-with-the-claude-agent-sdk/). A Cloudflare Worker with a cron trigger runs a single model step and posts a draft to Slack.

**Option A: your laptop or a small server.** Add this line with `crontab -e` on macOS or Linux. It runs every Monday at 07:00.

```markdown
# Option A - your laptop or a small server (macOS/Linux crontab): every Monday at 07:00
0 7 * * 1  cd /path/to/project && /path/to/venv/bin/python digest_claude.py Queries.csv >> cron.log 2>&1
```

**Option B: a Cloudflare Worker on a cron trigger.** First `wrangler.jsonc`:

```jsonc
{
  "name": "weekly-digest-agent",
  "main": "src/index.ts",
  "compatibility_date": "2026-12-01",
  // Runs every Monday at 07:00 UTC
  "triggers": { "crons": ["0 7 * * 1"] }
}
```

Then `src/index.ts`:

```ts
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
    const text = data?.content?.[0]?.text ?? `Model call failed: ${res.status}`;

    // 3. Output: post a draft for a person to read. Nothing is published automatically.
    ctx.waitUntil(fetch(env.SLACK_WEBHOOK_URL, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ text: `Weekly digest (draft, cron ${controller.cron}):\n${text}` }),
    }));
  },
};
```

The Worker calls the model once per run. That's a scheduled step, not a multi-turn agent. For a full multi-turn agent with state on Cloudflare, use the Agents SDK (`npm install agents`) with its Scheduler.

## Try it in 5 minutes

- **Laptop:** run `crontab -e`, paste the line and fix the two paths. Your laptop must be awake at 07:00 Monday.
- **Cloudflare:** run `npm create cloudflare@latest`, replace the files, run `npx wrangler secret put ANTHROPIC_API_KEY` and `npx wrangler secret put SLACK_WEBHOOK_URL`, then `npx wrangler deploy`.
- **Test locally first:** start `npx wrangler dev`, then request the local scheduled route, `http://localhost:8787/cdn-cgi/local/scheduled`. Cloudflare's docs describe this route, with optional `cron` and `time` query parameters. Use the port your dev server prints.
- **First live test:** change the cron to run in five minutes, then watch Slack.

## What you should see

The Worker's `src/index.ts` type-checks with `tsc --strict` against Cloudflare's Workers types. That's all **lowob** has verified. It hasn't been deployed and no Slack message has been seen, so there is no real output yet. When there is, the Slack message and the Worker log line will be added.

Two details to confirm yourself before you deploy. Cron Triggers run on UTC, which Cloudflare's docs state, so `0 7 * * 1` means 07:00 UTC every Monday, not 07:00 where you live. And **lowob** couldn't confirm the `anthropic-version: 2023-06-01` header value on Anthropic's docs page on December 20, 2026, so check it against the current API reference. The model ID `claude-sonnet-5-5` is Claude Sonnet 5.5's ID in the model records used here; check it too.

## Make it yours

1. **The cron expression:** your day and time, in UTC.
2. **The input `fetch(...)` URL:** your data source, such as a sheet export, an API or a feed.
3. **`SKILL`:** paste your skill body, or set `SKILL_TEXT` as a variable.
4. **The model:** a smaller one for cost.
5. **The output:** a Slack webhook, email, or saving to R2 or KV.

## When it goes wrong

On a laptop, the usual failure is that cron runs with a bare environment, so `python` or your API key isn't found. The fix in one line: use full paths, and put `ANTHROPIC_API_KEY=...` on the line before the schedule in crontab, or source a `.env` file.

On a Worker, the usual failure is a 401 from the model API because the secret isn't set in production. Re-run `wrangler secret put`.

## Four places to run an agent

| Where | Good for | State | Cost basis | Setup effort |
|---|---|---|---|---|
| Laptop | Testing | Files on disk | Model tokens only | Minutes |
| Scheduled server or CI job | An SDK agent as it is | Files, or your own store | Server or CI plan plus tokens | An hour or two |
| Cloudflare Worker + cron | One model step on a timer | None unless you add KV or Durable Objects | $5 a month minimum plus tokens | An hour |
| Cloudflare Agents SDK or a managed host | State, long tasks | Built in | Managed agents: Claude token rates plus $0.08 per session-hour | More |

Visual: Four places, side by side

1. Laptop: crontab
2. Server / CI: Agent SDK script
3. Worker: scheduled()
4. Stateful: Durable Object agent; Managed agent
Quillmoor, a made-up 12-person firm, runs its Search Console agent on the ops lead's laptop for two weeks. Then it moves the summary step to a Worker that posts to Slack every Monday.

## Laptop: when it's fine, and when it isn't

A laptop is the right place to test. You see everything, there's nothing to deploy, and the agent can use files on your machine. It stops being fine the first time the lid is closed on Monday morning. If a job matters on a schedule, move it.

## A scheduled server or job

Once the agent works, a small server running cron, or a scheduled job in your CI tool, runs the same script with no changes. That's the right home for an SDK agent that bundles a command-line program, because it needs a real process to run in. Put the API key in the server's secret store and keep the log file.

## Cloudflare Worker + cron: one step on a timer

A Worker with a cron trigger is the cheapest way to run one model call on a schedule. A weekly run is far inside the paid plan's included usage, so your cost is mostly model tokens, plus the $5 a month minimum.

The catch: this is one step, not an agent loop. And the **Claude Agent SDK can't run inside a Worker**. That's **lowob**'s inference from two facts: the SDK's Python package bundles a command-line program, and Workers run JavaScript and WebAssembly. Call the model's API directly from `scheduled()`, as the code above does, or use Cloudflare's own Agents SDK.

Visual: The Worker trap

1. Before (Won't work): Import the Claude Agent SDK into a Worker
2. After (Works): Call the model API from scheduled(), or use Cloudflare's Agents SDK
Visual: The Worker, every Monday

1. Trigger: Cron: 0 7 * * 1 (UTC)
2. Input: fetch weekly data
3. Agent step: One model call with the skill
4. Output: Slack: draft digest
5. Person approves: Marketing lead reads

## Stateful agents: Cloudflare Agents SDK and managed hosts

When an agent must remember things between runs, wait for a person for hours, or run a long task, you need state. Cloudflare Agents are persistent and built on Durable Objects: each has its own identity, local SQL storage and scheduled work, and costs nothing while idle. Its scheduler handles delays, dates, cron expressions and intervals. The other route is a managed host, where the vendor runs the loop: Claude Managed Agents bill Claude token rates plus $0.08 per session-hour. **lowob** hasn't tested either.

## Secrets, logs and failure alerts

Keep API keys in secrets, never in code. On Cloudflare, that's `wrangler secret put`. On a server, use its secret store. Then make failure visible: the Worker above posts "Model call failed" with the status code into Slack, so a bad run is noticed. For the laptop, `cron.log` is your record. Whatever you pick, set the agent's spend limits too. For what a run costs, see [how much an AI agent costs](https://lowob.com/research/how-much-does-an-ai-agent-cost/).

## The decision tree

Start at the top: still testing? Laptop. Is it one model step on a timer? Worker plus cron. Does it need state or long runs? Cloudflare Agents SDK or a managed host. Otherwise, a scheduled server or CI job.

Visual: Where should this agent run?

- Question: Still testing?
-   If yes: Answer: Your laptop
-   If no: Question: One model step on a timer?
-     If yes: Answer: Cloudflare Worker + cron
-     If no: Question: Needs state or long runs?
-       If yes: Answer: Cloudflare Agents SDK or a managed host
-       If no: Answer: Scheduled server or CI job
For hosting an MCP server rather than an agent, see [remote vs local MCP servers](https://lowob.com/research/remote-vs-local-mcp-servers/) and [what it costs to run one](https://lowob.com/research/what-it-costs-to-run-an-mcp-server/). More on [Cloudflare](https://lowob.com/synapse/tools/cloudflare/) and [hosting tools](https://lowob.com/synapse/stack/hosting-and-deploy/).

## What we'd do

1. Run the agent on your laptop for two weeks and fix what breaks.
2. If it's a script that needs a real process, move it to a scheduled server or CI job.
3. If it's one model call on a timer, deploy the Worker. Test with the local scheduled route before the first live run.
4. Make failures loud: send errors to the same Slack channel as the draft.
5. Keep a person reading the output. The Worker only posts a draft; nothing is published.

Want help building your first agent? [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse). Engagements start from a fixed scope.

## Common questions

### Can the Claude Agent SDK run on Cloudflare Workers?

Not as it is. It bundles a command-line process, and Workers run JavaScript and WebAssembly. Call the model API from the Worker, or use Cloudflare's Agents SDK.

### What does Cloudflare cost?

The paid Workers plan has a $5 a month minimum, per groundcontrol. A weekly run adds model token costs on top.

### Do I need a server for a weekly job?

No. A Worker cron or a scheduled CI job is enough.

## Sources

- [Cron Triggers, Cloudflare docs](https://developers.cloudflare.com/workers/configuration/cron-triggers/)
- [Workers pricing, Cloudflare docs](https://developers.cloudflare.com/workers/platform/pricing/)
- [Cloudflare Agents docs](https://developers.cloudflare.com/agents/)
- [cloudflare/agents, GitHub](https://github.com/cloudflare/agents)
- [agents package, npm](https://www.npmjs.com/package/agents)
- [Claude Agent SDK, GitHub](https://github.com/anthropics/claude-agent-sdk-python)
- [groundcontrol prices, **lowob**](https://lowob.com/research/ground-control/prices/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [Cloudflare Review (2027)](https://lowob.com/synapse/tools/cloudflare/)
- [The Best Web Hosting and Deploy Platforms for 2027](https://lowob.com/synapse/stack/hosting-and-deploy/)
- [Remote vs local MCP servers: which to use, with a table](https://lowob.com/research/remote-vs-local-mcp-servers/)
- [What it costs to run an MCP server: a worked monthly bill](https://lowob.com/research/what-it-costs-to-run-an-mcp-server/)
- [How Much Does an AI Agent Cost? Build, Buy and Run Costs for 2027 Budgets](https://lowob.com/research/how-much-does-an-ai-agent-cost/)
