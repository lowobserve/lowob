# lowob AGENTS: build AI agents one job at a time

Source: https://lowob.com/research/agents/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23

> Summary: A free course on AI agents plus copy-ready skills: what agents are, how to build them in Claude, OpenAI or n8n, what they cost, and where a person approves.

**lowob AGENTS is a free course and a library of copy-ready skills for building AI agents one job at a time.** It has 100 pieces in nine modules, from "what is an agent" to agent teams and tool comparisons. Every piece in Modules 1 to 8 gives you something to copy (a skill in 85 of them, and code or instructions in the other five), a five-minute test, what you should see, how to make it yours and what goes wrong, and a person approves the risky steps.

**IN SHORT:** If agents are new to you, start with Agents 101. If they aren't, copy a skill and try it today. Nothing is a download. Every skill is text you paste into Claude, ChatGPT or your own setup, and each piece says which parts of an agent it uses.

Facts checked December 20, 2026.

## Start here

- [**New to agents** Read *What an AI agent is*, then the rest of Agents 101 in order. Ten short lessons.](https://lowob.com/research/agents/what-an-agent-is/)
- [**Ready to build today** Your first build in one hour: copy a skill, try it in five minutes, see what you get.](https://lowob.com/research/agents/your-first-build-in-one-hour/)
- [**A developer** Build the same agent with the Claude Agent SDK, then add permissions, logs and a place to run it.](https://lowob.com/research/agents/build-an-agent-with-the-claude-agent-sdk/)

## The five-part frame

An agent is five parts working together: a model, instructions, skills, tools and memory. Every piece on this hub uses this frame, and its card shows which parts that piece covers. Lesson two, [the five parts of an agent](https://lowob.com/research/agents/the-five-parts-of-an-agent/), explains each one.

![The five parts of an AI agent, all in use: a model that decides, instructions, skills, tools and memory. Each piece's own card shows which parts it covers.](https://lowob.com/assets/agents/agents-hub-1.svg)

Every piece on this hub names which of the five parts it covers.

Text version of this visual

1. Model, used. Reasons and decides the next step.
2. Instructions, used. The job, rules and when to stop.
3. Skills, used. Know-how loaded when a task matches.
4. Tools, used. Email, files, CRM: what it can reach.
5. Memory, used. What carries over between runs.

![A decision tree. New to agents: read Agents 101 in order. Ready to build today: copy a skill and run it in an hour. A developer: start with the Claude Agent SDK piece.](https://lowob.com/assets/agents/agents-hub-2.svg)

Three starting points, one path for each.

Text version of this visual

- Question: Where are you starting?
- If new to agents: Answer: Agents 101: Ten short lessons, read in order.
- If ready to build today: Answer: Your first build in one hour: Copy a skill and try it in five minutes.
- If a developer: Answer: Build with the Claude Agent SDK: Then permissions, logs and where to run it.

## The nine modules

Every piece stands alone, so you can start anywhere. Module 0 is the only one meant to be read in order.

### Module 0: Agents 101 (10 pieces)

These ten short lessons get you up to speed on agents. Read them in order, and you'll find three questions at the end of each.

1. [What an AI agent is, in one page](https://lowob.com/research/agents/what-an-agent-is/) An AI agent is a model that picks its own next step and uses tools in a loop until a job is done. The one-page version, with a test you can apply today.
2. [The five parts of an AI agent: model, instructions, skills, tools and memory](https://lowob.com/research/agents/the-five-parts-of-an-agent/) Model, instructions, skills, tools and memory: what each part of an AI agent does, what goes wrong without it, and where it lives in real agent builders.
3. [How the agent loop works: one example task traced step by step](https://lowob.com/research/agents/how-the-loop-works/) Follow one example agent task through every turn of the loop: plan, call a tool, check, repeat, stop for approval. Plus the brakes on runaway loops.
4. [Agent, workflow, chatbot or skill: how to pick the right one](https://lowob.com/research/agents/agent-vs-workflow-vs-chatbot-vs-skill/) Four ways to automate a task with AI. A decision tree and 11 worked jobs show when you need an agent, and when a skill or workflow is enough.
5. [Tools and connectors: how agents use APIs and MCP](https://lowob.com/research/agents/tools-and-connectors-apis-and-mcp/) How an AI agent reaches email, files and your CRM: built-in tools, functions and MCP servers. Plain English, and current to the July 2026 MCP spec.
6. [Agent memory explained: what an agent remembers, and what it should forget](https://lowob.com/research/agents/memory-explained/) The four kinds of agent memory in plain English, what each costs, and simple rules for what an agent should keep, update and forget.
7. [Agent guardrails: permissions, approvals and what to do when it fails](https://lowob.com/research/agents/guardrails-permissions-approvals-and-failure/) How to stop an AI agent doing the wrong thing: tool permissions, approval steps for risky actions, limits on loops and spend, and what to do on failure.
8. [How to tell if an agent is working: tests and logs](https://lowob.com/research/agents/how-to-tell-if-an-agent-is-working/) Two checks anyone can run: a 20-task test sheet before launch and a five-line weekly log review after, with links to deeper evaluation guides.
9. [What AI agents cost to run, and why](https://lowob.com/research/agents/what-agents-cost-to-run/) Why an agent's running cost grows: tokens, turns, context, tools and people's time. A simple formula, a worked example and the settings that cap spend.
10. [Your first agent build: a one-hour exercise with a template](https://lowob.com/research/agents/your-first-build-in-one-hour/) Copy a working skill that turns meeting notes into actions and a follow-up email, try it in five minutes, then make it yours. No code needed.

### Module 1: Building agents (15 pieces)

This is where you write, connect, test, log and run your own agent, and each guide stands alone.

- [How to write an AI agent's job description (with a skill that interviews you)](https://lowob.com/research/agents/how-to-write-an-agent-job-description/) Write the one-page job description an AI agent needs before you build: job, trigger, tools, limits and approvals. Copy a skill that interviews you.
- [How to write agent instructions that hold up](https://lowob.com/research/agents/how-to-write-agent-instructions/) A complete, tested instruction block for an inbox-triage agent, and the six-part pattern behind it: role, job, fixed choices, output, table and rules.
- [How to write a skill (SKILL.md), with a working "humanize AI drafts" example](https://lowob.com/research/agents/how-to-write-a-skill/) Copy a working "humanize AI drafts" skill, then learn the SKILL.md rules: folder, name, description, steps, output and tests. An open format.
- [How to turn a prompt you already use into a skill](https://lowob.com/research/agents/how-to-turn-a-prompt-into-a-skill/) Copy a skill that converts any prompt you reuse into a valid SKILL.md, then see the real before and after and the five things a good conversion fixes.
- [How to connect tools through MCP: Drive, Gmail, Slack and a CRM](https://lowob.com/research/agents/how-to-connect-tools-through-mcp/) Connect Gmail, Drive, Slack and a CRM to an agent through MCP, read-only first. Copy a deal follow-up skill plus config for Claude, OpenAI and n8n.
- [How to build your own small MCP server (in about 20 lines of Python)](https://lowob.com/research/agents/how-to-build-a-small-mcp-server/) A complete 20-line MCP server that lets an agent look up your own price list, tested on the current Python SDK. Copy it, connect it, make it yours.
- [How to give an agent memory, and what to make it forget](https://lowob.com/research/agents/how-to-give-an-agent-memory/) Give an agent memory with one plain file and a skill that decides what to keep, update and forget, and refuses to store passwords and private details.
- [How to give an agent your company's knowledge (and make it cite its sources)](https://lowob.com/research/agents/how-to-give-an-agent-company-knowledge/) Give an agent your own documents with one folder, an index and a skill that cites the file and heading for every answer, and says so when it doesn't know.
- [How to set an agent's permissions and approval steps](https://lowob.com/research/agents/how-to-set-agent-permissions-and-approvals/) Copy an approval-policy skill, then enforce it with real permission settings in Claude, OpenAI and n8n, so risky actions wait for a person.
- [How to test an agent with 20 real tasks (and a skill that grades them)](https://lowob.com/research/agents/how-to-test-an-agent-with-20-real-tasks/) Build a 20-task test sheet from real past work, write a pass rule for each, and copy a grader skill that scores the results and names the fix to try next.
- [How to log, trace and cost an agent run](https://lowob.com/research/agents/how-to-log-trace-and-cost-an-agent/) Copy a small helper that logs every tool call and records each run's turns, time and cost to a spreadsheet, then see when to move to an observability tool.
- [Build your first agent with the Claude Agent SDK](https://lowob.com/research/agents/build-an-agent-with-the-claude-agent-sdk/) A complete Claude Agent SDK agent that turns a Search Console export into a weekly digest: one skill, about 50 lines of Python, locked tools, a spend cap.
- [Build the same agent with the OpenAI Agents SDK](https://lowob.com/research/agents/build-an-agent-with-the-openai-agents-sdk/) The Search Console digest agent rebuilt with the OpenAI Agents SDK: same skill, two function tools, a turn limit and built-in tracing, set beside Claude.
- [Build the same agent with no code in n8n](https://lowob.com/research/agents/build-an-agent-in-n8n/) Build a no-code AI agent in n8n that turns a Search Console export into a weekly digest, with human review before anything is sent.
- [Where to run an agent: your laptop, a schedule or a Cloudflare Worker](https://lowob.com/research/agents/where-to-run-an-agent/) Four places to run an agent, from your laptop to a Cloudflare Worker on a schedule, with copy-ready cron and Worker code, costs and which fits where.

### Module 2: Content skills (12 pieces)

These are the writing skills, covering voice, research, editing and repurposing.

- [How to humanize AI drafts without changing the facts](https://lowob.com/research/agents/humanize-ai-drafts/) Copy a skill that rewrites stiff AI drafts in plain, human language and flags what needs a real example. Works in Claude and ChatGPT, but check the result, since it slipped in **lowob**'s own test.
- [How to make AI write in your brand voice (voice card + skill)](https://lowob.com/research/agents/write-in-your-brand-voice/) Copy a voice-card skill that writes in your brand voice, then scores the draft against each trait. Build the card from three samples. Works in Claude.
- [How to research with AI and get citations you can check](https://lowob.com/research/agents/research-with-citations/) Copy a skill that writes a one-page research brief with a source on every finding, flags weak evidence and lists what is still unknown.
- [How to write a content brief with AI (copy this skill)](https://lowob.com/research/agents/write-a-content-brief/) Copy a skill that writes a one-page content brief: intent, angle, outline, sources, links and a success measure. Includes a facts-to-confirm list.
- [How to outline an article from search data (copy this skill)](https://lowob.com/research/agents/outline-from-search-data/) Copy a skill that turns Search Console queries into an article outline, shows the data behind each heading and marks any heading that has none. Free.
- [How to draft long-form content with AI, one section at a time](https://lowob.com/research/agents/draft-long-form-in-sections/) Copy a skill that drafts a long article one section at a time from your outline and facts, flags gaps instead of guessing, and avoids repeats.
- [How to tighten a draft with AI (and keep every fact)](https://lowob.com/research/agents/edit-and-tighten-a-draft/) Copy a skill that cuts a draft to your word count in a fixed order, protects every number and name, and reports what was removed.
- [How to fact-check an AI draft against your sources](https://lowob.com/research/agents/fact-check-a-draft-against-sources/) Copy a skill that checks every claim in a draft against your sources, labels each one and quotes the line. It never uses outside facts.
- [How to turn one article into five social posts with AI](https://lowob.com/research/agents/repurpose-one-article-into-five-posts/) Copy a skill that turns one article into five different social posts: takeaway, how-to, myth, number and story. Drafts only; a person approves.
- [How to write a newsletter from your notes with AI](https://lowob.com/research/agents/write-the-newsletter/) Copy a skill that drafts your newsletter from rough notes: subject lines, a lead item, short items and one call to action. A person approves and sends.
- [How to write video and podcast scripts from your articles with AI](https://lowob.com/research/agents/write-video-and-podcast-scripts/) Copy a skill that turns an article into a spoken script: a hook, short lines, a beat table with timing and a list of claims to check before you record.
- [How to make charts from a draft with AI (without inventing data)](https://lowob.com/research/agents/make-charts-and-visuals-from-a-draft/) Copy a skill that finds the numbers in your draft worth charting and writes a brief for each: title, exact data, source, alt text. Never invents data.

### Module 3: SEO and AI search skills (12 pieces)

The search skills cover Search Console, audits, schema and AI answer checks.

- [How to analyze Search Console data with AI (copy this skill)](https://lowob.com/research/agents/analyze-search-console/) Copy a skill that reads your Search Console export and lists what to fix first: unclicked queries, near-page-one pages and fallers. Tested on real data.
- [How to cluster Search Console queries into topics with AI](https://lowob.com/research/agents/cluster-queries-into-topics/) Copy a skill that groups your Search Console queries into topics, totals clicks and impressions, and gives each cluster one action. Real example.
- [How to find content gaps against the results page with AI](https://lowob.com/research/agents/find-content-gaps-against-the-results-page/) Copy a skill that compares your headings with the top results and sorts what's missing: table stakes, differentiators, your edge and open gaps.
- [How to run an on-page SEO audit with AI (12 checks)](https://lowob.com/research/agents/on-page-seo-audit/) Copy a skill that audits one page on 12 on-page items, gives each a pass or fix and writes the replacement title, description, H1 and opening.
- [How to check your sitemap and canonicals with AI (technical SEO)](https://lowob.com/research/agents/technical-seo-audit-crawl-canonicals-sitemaps/) Copy a skill that checks your sitemap against a crawl: redirects, errors, noindex, wrong canonicals and duplicates. Gives exact fixes and a clean list.
- [How to write schema markup with AI (JSON-LD, tested)](https://lowob.com/research/agents/write-schema-markup/) Copy a skill that writes JSON-LD from visible page facts, lists missing data and gives test steps. Google no longer shows FAQ or HowTo rich results.
- [How to write meta titles and descriptions in bulk with AI](https://lowob.com/research/agents/write-meta-titles-and-descriptions/) Copy a skill that writes titles and descriptions for many pages at once, with character counts and no duplicates. Google may rewrite weak titles.
- [How to suggest internal links with AI (find orphans first)](https://lowob.com/research/agents/suggest-internal-links/) Copy a skill that reads a crawl export, finds orphan pages and vague anchors, and suggests new internal links with anchor text. A person approves each one.
- [How to track AI answer citations (ChatGPT, Perplexity, AI Overviews)](https://lowob.com/research/agents/track-ai-answer-citations/) Copy a skill that logs whether ChatGPT, Perplexity and AI Overviews mention or cite you, using a fixed question set and free Google and Bing reports.
- [How to make your pages readable by AI agents (without the llms.txt hype)](https://lowob.com/research/agents/make-pages-readable-by-ai-agents/) Copy a skill that checks AI crawler access, whether your text is in the HTML, Markdown copies and llms.txt, and says what is proven and what isn't.
- [How to refresh decaying pages with AI (diagnose first)](https://lowob.com/research/agents/refresh-decaying-pages/) Copy a skill that diagnoses a page losing traffic from two Search Console exports, names the pattern and writes a refresh plan. Checks update dates first.
- [How to watch competitors' content with AI (a weekly report)](https://lowob.com/research/agents/competitor-content-watch/) Copy a skill that compares weekly snapshots of rivals' public pages and reports what is new, changed or removed, with a short labeled read.

### Module 4: Site management and web (10 pieces)

These skills keep a site healthy by looking after changes, links, checks and alerts.

- [How to build a website change pack from live, with undo copies](https://lowob.com/research/agents/site-change-pack-with-undo/) Make a change pack the safe way: start from the live page, remove code your host adds on the way out, never change a count you cannot verify, and keep undo copies. Free skill.
- [How to deploy a website through GitHub and Cloudflare Pages with an agent](https://lowob.com/research/agents/deploy-github-cloudflare-pages/) Let an agent prepare the deploy while a person merges: branch, pull request, preview checks and a rollback plan for GitHub and Cloudflare Pages.
- [How to check links and watch for 404s with an agent](https://lowob.com/research/agents/link-checker-and-404-watch/) Find broken links and 404s with a free checker, then let an agent propose redirects, 404s or 410s for a person to approve. Free skill, weekly routine.
- [How to recheck your data on a schedule: the groundcontrol recheck, step by step](https://lowob.com/research/agents/scheduled-data-rechecks/) How **lowob** rechecks 321 records against source pages: the rules, the real results, and the person who approves each change. Includes a free skill.
- [How to get a weekly analytics report written for you](https://lowob.com/research/agents/weekly-analytics-report-agent/) Turn GA4 and Search Console numbers into a two-minute weekly report: what moved, possible reasons, odd data and one action. Free skill and a real example.
- [How to route website form leads to the right person with an agent](https://lowob.com/research/agents/website-forms-and-lead-routing/) Sort every contact-form message into sales, support, partner or spam, name an owner and draft a reply. A person approves both. Free skill, tested.
- [How to run an accessibility check on your website with an agent](https://lowob.com/research/agents/website-accessibility-check/) A quick WCAG 2.2 AA check you can run with an AI: alt text, headings, labels, contrast and the new 2.2 rules. Free skill. Not a legal certificate.
- [How to check and fix page speed with an agent](https://lowob.com/research/agents/page-speed-check/) Turn a PageSpeed Insights report into a ranked fix list: what fails, what causes it and who fixes it. Free skill, with the Web Vitals limits.
- [How to tidy up your website images and assets with an agent](https://lowob.com/research/agents/image-and-asset-tidy-up/) Find oversized, duplicate, unused and badly loaded images and get a fix plan, without the agent deleting anything. Free skill and a tested sample.
- [How to watch your website for downtime and unexpected changes](https://lowob.com/research/agents/website-uptime-and-change-alerts/) Monitors find the problem. This skill reads the alert, says what is real and how urgent, and what to check first. Free tools and a free skill.

### Module 5: Commercial agents (14 pieces)

Here you'll find agents for sales, support and marketing, with a person approving what leaves the building.

- [How to triage your inbox with an agent that drafts but never sends](https://lowob.com/research/agents/inbox-triage/) Sort your inbox, draft the urgent replies and list your tasks with an agent that cannot send. Includes the Gmail permission gotcha and a free skill.
- [How to score and route inbound leads with an agent](https://lowob.com/research/agents/lead-scoring-and-routing/) Score leads on fit and engagement separately, show the points, pick an owner and keep a person in charge of the CRM. A free skill and a tested sample.
- [How to research a prospect with an agent](https://lowob.com/research/agents/ai-prospect-research/) A skill that builds a sourced one-page prospect brief: what they do, recent news, likely priorities and three openers. Free skill and privacy rules.
- [How to write outreach emails with an agent while a person approves each one](https://lowob.com/research/agents/outreach-drafts-with-approval/) Write cold-email drafts from a sourced brief and keep a person in charge of who gets them. US and UK rules as a checklist. Free skill.
- [How to get a meeting prep brief before every call](https://lowob.com/research/agents/meeting-prep-brief/) Get a 250-word brief before every meeting: who is there, open items, decisions needed and three questions. Read-only calendar access. Free skill.
- [How to turn call notes into CRM updates without typing them in](https://lowob.com/research/agents/call-notes-to-crm-updates/) Turn call notes into CRM fields with a quote for every field and "unknown" where nothing was said. A person approves before anything is saved. Free.
- [How to keep CRM data clean with an agent](https://lowob.com/research/agents/crm-hygiene-agent/) Find duplicates, fix formats and flag junk in a CRM export, on a copy, with a person approving every merge. HubSpot merges cannot be undone. Free skill.
- [How to watch competitor pricing pages with an agent](https://lowob.com/research/agents/competitor-pricing-watch/) Snapshot rivals' public pricing pages, compare each with the last and get a change report. Free skill, free tools, and the legal caveat.
- [How to get a weekly ad performance summary from an agent](https://lowob.com/research/agents/ad-performance-summary/) Turn a weekly Meta and Google Ads export into a plain read: what is on target, what is not, and three proposals. It never changes budgets. Free skill.
- [How to turn a campaign brief into ad variants that fit each platform](https://lowob.com/research/agents/campaign-brief-to-ad-variants/) Turn a brief into ad variants across five angles, with character counts against Google and Meta limits and a proof check. A person approves. Free skill.
- [How to triage support tickets and draft replies with an agent](https://lowob.com/research/agents/support-triage-and-reply-drafts/) Sort support tickets by category, urgency and route, flag security issues and draft internal replies. The agent never answers the customer. Free skill.
- [How to moderate a community and keep an FAQ current with an agent](https://lowob.com/research/agents/community-moderation-and-faq/) A weekly digest, rule-cited flags for a moderator and FAQ candidates for Discord or Telegram. The agent never bans or deletes. Free skill.
- [How to prepare a QBR and a renewal with an agent](https://lowob.com/research/agents/qbr-and-renewal-prep/) Write a quarterly business review from your numbers, add a renewal risk list and start 90 days out. It never promises price or terms. Free skill.
- [How to track partners and affiliates and check payouts with an agent](https://lowob.com/research/agents/partner-and-affiliate-tracking/) Build a monthly partner statement from your referral log: commission with the math shown, and flags for duplicates and self-referrals. Free skill.

### Module 6: Research, data and operations (9 pieces)

This module is for research, spreadsheets, spend and planning work.

- [How to get a market research brief you can trust from an AI agent](https://lowob.com/research/agents/how-to-run-a-market-research-brief-with-an-ai-agent/) Get a market research brief where every claim has a source, evidence is graded and gaps are listed. Copy the skill, test it in 5 minutes, see the cost.
- [How to analyze a spreadsheet with an AI agent (and check its math)](https://lowob.com/research/agents/how-to-analyze-a-spreadsheet-with-an-ai-agent/) Copy a skill that explains what changed in your numbers, works from a file and checks every figure two ways. Includes a 5-minute test and a worked example.
- [How to write the weekly story behind your dashboard with an AI agent](https://lowob.com/research/agents/how-to-write-a-dashboard-narrative-with-an-ai-agent/) Copy a skill that turns two weeks of dashboard numbers into five plain lines: headline, traffic, conversions, main driver and one action. With a sample.
- [How to sort invoices and expenses with an AI agent (that never pays or posts)](https://lowob.com/research/agents/how-to-sort-invoices-and-expenses-with-an-ai-agent/) Copy a skill that sorts a month of expenses and invoices, flags duplicates and missing receipts, and stops before anything is posted or paid.
- [How to audit your software subscriptions with an AI agent](https://lowob.com/research/agents/how-to-audit-your-software-subscriptions-with-an-ai-agent/) Copy a skill that finds every recurring charge, totals the monthly and yearly cost, flags price rises and overlaps, and gives a keep-or-cancel list.
- [How to pull the key terms out of a contract with AI (not legal advice)](https://lowob.com/research/agents/how-to-summarize-contract-key-terms-with-ai/) Copy a skill that lists a contract's key terms with the clause for each, marks what is not found and ends with dates. Not legal advice. Includes a test.
- [How to track policy and compliance dates with an AI agent (without invented deadlines)](https://lowob.com/research/agents/how-to-track-policy-and-compliance-dates-with-an-agent/) Copy a skill that turns rule text into a dated tracker with owners and reminders, and writes "date not shown" instead of inventing a deadline.
- [How to write a job description and screening notes with AI (without ranking people)](https://lowob.com/research/agents/how-to-write-a-job-description-and-screening-notes-with-ai/) Copy a skill that drafts a job description, removes biased phrases and writes evidence-based screening notes. It never ranks anyone. Not legal advice.
- [How to plan your week from your calendar with an AI agent](https://lowob.com/research/agents/how-to-plan-your-week-from-your-calendar-with-an-ai-agent/) Copy a skill that turns your calendar and three priorities into a one-page weekly plan with focus time and conflicts. Read-only: it never moves an event.

### Module 7: Agent teams and orchestration (8 pieces)

These pieces are about several agents working together, with a lead agent and shared memory.

- [From one agent to a team: the five patterns, and which one you need](https://lowob.com/research/agents/from-one-agent-to-a-team-the-patterns/) Answer seven questions and get the simplest agent set-up that works: one agent, a workflow, a lead with helpers, a checker pair or shared state.
- [The chief-of-staff agent: one agent that briefs five specialists](https://lowob.com/research/agents/chief-of-staff-agent/) Copy the instructions for a lead agent that splits one brief across five specialists, shows a plan first, holds every send for you and reports once.
- [Handoffs between agents: write the note the next agent needs](https://lowob.com/research/agents/handoffs-between-agents/) Copy a skill that writes a handoff note the next agent can use: goal, inputs, what to return and what not to do. A fixed return shape you can check.
- [Shared memory for an agent team: one file, one owner per section](https://lowob.com/research/agents/shared-memory-for-an-agent-team/) Copy a skill that keeps one shared memory file for a team of agents: source and date on every fact, one owner per section, stale and private facts removed.
- [How to schedule an agent team to run on its own (without losing control)](https://lowob.com/research/agents/how-to-schedule-an-agent-team-to-run-on-its-own/) Copy a skill that turns your agent jobs into a schedule with UTC cron lines, spend caps, alerts, owners and approvals, and flags jobs not to automate yet.
- [How to review agent work at scale: grade by rule, spot-check by hand](https://lowob.com/research/agents/how-to-review-agent-work-at-scale/) Copy a skill that grades agent results against pass rules and a review rhythm that has a person open every failure and a random sample of passes.
- [Security and governance for agent teams: one policy table, one approver per action](https://lowob.com/research/agents/security-and-governance-for-agent-teams/) Copy a skill that checks every agent action against a policy table: allowed, needs a named approver or never. With a log, a test and a weekly review.
- [What we learned running **lowob** on agents](https://lowob.com/research/agents/what-we-learned-running-lowob-on-agents/) A real case study: parallel research briefs, a two-reads price rule, scheduled rechecks, change packs with undo copies and a person approving every upload.

### Module 8: Best options (10 pieces)

If you're figuring out which builder, SDK, memory, observability or security tool to pick, start here. Prices are included where they're published.

- [No-code AI agent builders compared: what a 12-person team can build without a developer](https://lowob.com/research/agents/no-code-ai-agent-builders-compared/) Compare no-code agent builders by your must-haves: approval step, Workspace link, no code. Prices as written and a 20-task test to run before you pay.
- [Agent SDKs for small teams: what to pick when one developer builds](https://lowob.com/research/agent-sdks-compared/) Pick an agent SDK by what keeps a small team in control: approval step, spend cap, tracing. Prices as written, plus a 20-task test.
- [Best MCP servers for content, SEO and site work: what a small team can connect safely](https://lowob.com/research/agents/best-mcp-servers-for-content-seo-and-site-work/) Which MCP servers can an agent safely use for SEO, content and site work? Read-only first, prices as written, and a 20-task test to run before you connect.
- [Best AI models for agents: cost, speed and tool use (and how to test them for your job)](https://lowob.com/research/agents/best-ai-models-for-agents-cost-speed-and-tool-use/) Compare AI models for agents by what 20 tasks cost and whether they pass. Prices per million tokens as published, arithmetic shown, plus a tool-use test.
- [Agent memory tools compared: what to try after a plain text file](https://lowob.com/research/the-5-agent-memory-layers-worth-testing-and-how-to-test-them/) Compare agent memory tools after a text file stops being enough. Prices as written and a test for recall, forgetting and refusing to store secrets.
- [Agent observability tools compared: tracing, cost and review for small teams](https://lowob.com/research/top-5-llm-observability-and-evaluation-platforms/) Compare LLM and agent observability tools for a small team: tracing, cost per run, price as written and a replay test.
- [Browser and computer-use agents compared: when an agent should click for you](https://lowob.com/research/agents/browser-and-computer-use-agents-compared/) Compare ways to let an agent use a browser or computer. Prices as written, an isolation filter and a test where logins, payments and CAPTCHAs must stop.
- [Where to host AI agents compared: a table for small teams](https://lowob.com/research/agents/where-to-host-ai-agents-compared/) Compare where to host AI agents: Cloudflare, Railway, Fly.io, Modal and managed agents. Prices as written, the unit behind your bill, and a run test.
- [What a small agent team costs each month: an illustrative bill of materials](https://lowob.com/research/agents/what-a-small-agent-team-costs-each-month/) An illustrative monthly bill for five scheduled agent jobs: tokens, web search, host and tracing. Published prices, arithmetic shown, assumptions marked.
- [Agent security tools for small teams: what to add after a policy table](https://lowob.com/research/llm-guardrails-tools/) Compare agent security tools for a small team: guardrails, injection tests, identity. Prices as written, unpriced tools flagged, plus a refuse-row test.

## Skills library: I want to…

This library has 89 links to 71 different skills, because some skills are used in more than one piece. Each link takes you to the page with the skill text, ready to copy, and the only file you handle is the one you make by pasting.

### Module 0: Agents 101

- [agent-job-description](https://lowob.com/research/agents/agent-vs-workflow-vs-chatbot-vs-skill/) Interviews the user and writes a one-page job description for an AI agent before anything is built - the job, inputs, outputs, tools, limits, approvals and how...
- [approval-policy](https://lowob.com/research/agents/guardrails-permissions-approvals-and-failure/) Checks a proposed agent action against the team's approval policy and says whether it can run, needs a named person to approve, or is never allowed - before the...
- [meeting-notes-to-actions](https://lowob.com/research/agents/your-first-build-in-one-hour/#want-this-copy-this-skill) Turns raw meeting notes or a transcript into decisions, action items with owners and dates, and open questions, then drafts the follow-up email.

### Module 1: Building agents

- [agent-job-description](https://lowob.com/research/agents/how-to-write-an-agent-job-description/#want-this-copy-this-skill) Interviews the user and writes a one-page job description for an AI agent before anything is built - the job, inputs, outputs, tools, limits, approvals and how...
- [humanize-ai-drafts](https://lowob.com/research/agents/how-to-write-a-skill/) Rewrites an AI-written draft so it reads like a specific person wrote it, with instructions to keep every fact and claim.
- [linkedin-post-from-notes](https://lowob.com/research/agents/how-to-turn-a-prompt-into-a-skill/) Turns rough notes into a LinkedIn post under 200 words with a strong first line, short paragraphs, no hashtags and a closing question.
- [prompt-to-skill](https://lowob.com/research/agents/how-to-turn-a-prompt-into-a-skill/) Converts a prompt the user already reuses into a valid Agent Skills SKILL.md file with a name, a trigger-rich description, steps, an output format and rules.
- [crm-follow-up-check](https://lowob.com/research/agents/how-to-connect-tools-through-mcp/) Checks open deals in the CRM against recent email and lists deals with no contact in 14 days, each with a drafted follow-up.
- [remember-and-forget](https://lowob.com/research/agents/how-to-give-an-agent-memory/) Maintains the agent's memory file - decides what is worth keeping from a finished task, writes it in a fixed shape, and removes facts that are stale, private or wrong.
- [company-knowledge-answers](https://lowob.com/research/agents/how-to-give-an-agent-company-knowledge/) Answers questions about how the company works using only the documents in the knowledge folder, and cites the file and heading for every claim.
- [approval-policy](https://lowob.com/research/agents/how-to-set-agent-permissions-and-approvals/) Checks a proposed agent action against the team's approval policy and says whether it can run, needs a named person to approve, or is never allowed - before the...
- [agent-test-grader](https://lowob.com/research/agents/how-to-test-an-agent-with-20-real-tasks/) Grades an agent's answers against a test sheet of real tasks, each with a pass rule, and produces a scorecard with pass rate, failures by type and the one fix to try...
- [gsc-digest](https://lowob.com/research/agents/build-an-agent-with-the-claude-agent-sdk/#want-this-copy-this-skill) Turns a Google Search Console Queries.csv export into a one-page weekly digest of query clusters and quick wins.
- [gsc-digest](https://lowob.com/research/agents/build-an-agent-with-the-openai-agents-sdk/#want-this-copy-this-skill) Turns a Google Search Console Queries.csv export into a one-page weekly digest of query clusters and quick wins.

### Module 2: Content skills

- [humanize-ai-drafts](https://lowob.com/research/agents/humanize-ai-drafts/#want-this-copy-this-skill) Rewrites an AI-written draft so it reads like a specific person wrote it, with instructions to keep every fact and claim.
- [write-in-brand-voice](https://lowob.com/research/agents/write-in-your-brand-voice/#want-this-copy-this-skill) Writes and rewrites copy in a specific brand voice using a voice card (traits, do and don't lists, word bank, example lines).
- [research-brief-with-citations](https://lowob.com/research/agents/research-with-citations/#want-this-copy-this-skill) Researches a question from supplied sources (or a connected search tool) and writes a one-to-two-page brief: the answer in three sentences, key findings each with a...
- [write-a-content-brief](https://lowob.com/research/agents/write-a-content-brief/#want-this-copy-this-skill) Creates a one-page content brief from a topic, audience and goal: working title, the reader's real question, search intent, angle, outline with H2s, questions to...
- [outline-from-search-data](https://lowob.com/research/agents/outline-from-search-data/#want-this-copy-this-skill) Builds an article outline from search data you supply: Search Console queries for the topic plus the headings of the top-ranking pages.
- [draft-long-form-in-sections](https://lowob.com/research/agents/draft-long-form-in-sections/#want-this-copy-this-skill) Drafts a long article one section at a time from an approved outline and a fact sheet, so each section is checked before the next starts.
- [tighten-to-length](https://lowob.com/research/agents/edit-and-tighten-a-draft/#want-this-copy-this-skill) Edits a draft down to a target word count or percentage while keeping every key fact, name, number and the main argument.
- [fact-check-against-sources](https://lowob.com/research/agents/fact-check-a-draft-against-sources/#want-this-copy-this-skill) Checks a draft's factual claims against supplied sources only.
- [one-article-to-five-posts](https://lowob.com/research/agents/repurpose-one-article-into-five-posts/#want-this-copy-this-skill) Repurposes one article, transcript or report into five distinct social posts (LinkedIn, X, Threads or similar), each with its own hook and angle: a takeaway, a...
- [newsletter-from-notes](https://lowob.com/research/agents/write-the-newsletter/#want-this-copy-this-skill) Drafts an email newsletter issue from rough notes and links: three subject line options, a preview line, a lead item, three to five short items with why-it-matters...
- [write-video-podcast-script](https://lowob.com/research/agents/write-video-and-podcast-scripts/#want-this-copy-this-skill) Turns an article, notes or an outline into a spoken script for a short video or a podcast segment: a hook in the first line, short spoken sentences, a timing...
- [charts-from-a-draft](https://lowob.com/research/agents/make-charts-and-visuals-from-a-draft/#want-this-copy-this-skill) Reads a draft article, finds the numbers that deserve a chart or table, and writes a brief for each: the chart type, a title that states the point, the exact data...

### Module 3: SEO and AI search skills

- [analyze-search-console](https://lowob.com/research/agents/analyze-search-console/#want-this-copy-this-skill) Analyzes a Google Search Console export and says what to fix first: queries that show up but rarely get clicked, pages stuck just off page one, pages and queries...
- [cluster-search-console-queries](https://lowob.com/research/agents/cluster-queries-into-topics/#want-this-copy-this-skill) Clusters Google Search Console (or Bing Webmaster Tools) query exports by topic and intent, totals clicks and impressions, computes impression-weighted average...
- [find-content-gaps-serp](https://lowob.com/research/agents/find-content-gaps-against-the-results-page/#want-this-copy-this-skill) Finds content gaps by comparing your page's outline with the top-ranking results for a query: subtopics most results cover that you don't, questions they answer,...
- [audit-on-page-seo](https://lowob.com/research/agents/on-page-seo-audit/#want-this-copy-this-skill) Audits a single web page's on-page SEO: title tag, meta description, H1 and heading structure, intro and answer-first section, keyword and topic coverage, internal...
- [sitemap-and-canonical-check](https://lowob.com/research/agents/technical-seo-audit-crawl-canonicals-sitemaps/#want-this-copy-this-skill) Audits an XML sitemap against crawl data: status codes, canonical tags, noindex, protocol (http vs https), host (www vs non-www) and trailing-slash consistency.
- [write-schema-markup](https://lowob.com/research/agents/write-schema-markup/#want-this-copy-this-skill) Generates schema.org JSON-LD structured data (Organization, LocalBusiness and subtypes, Article, Product, BreadcrumbList, Event, Person, plus FAQPage and HowTo for...
- [write-meta-titles-descriptions](https://lowob.com/research/agents/write-meta-titles-and-descriptions/#want-this-copy-this-skill) Writes SEO title tags and meta descriptions in bulk: one title (about 60 characters or less) and one description (about 155 characters or less) per page,...
- [check-internal-links](https://lowob.com/research/agents/suggest-internal-links/#want-this-copy-this-skill) Analyzes a site's internal links from a crawl export or a pasted page-to-link list: counts inbound links per page, finds orphan pages and broken internal targets,...
- [track-ai-answer-citations](https://lowob.com/research/agents/track-ai-answer-citations/#want-this-copy-this-skill) Sets up and runs AI search visibility tracking: builds a fixed prompt set of real buyer questions, logs answers from assistants like ChatGPT, Claude, Gemini,...
- [check-ai-agent-readability](https://lowob.com/research/agents/make-pages-readable-by-ai-agents/) Checks whether AI crawlers and AI agents can read a site: which AI user agents robots.txt allows or blocks, whether the main content is in the HTML or only appears...
- [refresh-a-decaying-page](https://lowob.com/research/agents/refresh-decaying-pages/) Diagnoses content decay for one page from a Search Console date comparison (clicks, impressions, position by query) plus the page outline and last updated date, then...
- [competitor-content-watch](https://lowob.com/research/agents/competitor-content-watch/) Compares a dated snapshot of a competitor's public pages (titles, headings, publish or update dates, page list) with the last snapshot and reports what is new,...

### Module 4: Site management and web

- [site-change-pack-with-undo](https://lowob.com/research/agents/site-change-pack-with-undo/) Prepares website changes safely: fetches the current live version of each page or file, saves it untouched as an undo copy, applies the requested edits to a separate...
- [pages-deploy-plan](https://lowob.com/research/agents/deploy-github-cloudflare-pages/) Turns an approved site change pack into a safe deploy plan for a site hosted from GitHub on Cloudflare Pages: a branch name, the exact files to commit, a pull...
- [redirect-map-for-broken-urls](https://lowob.com/research/agents/link-checker-and-404-watch/) Builds a 301 redirect map from a list of 404 or old URLs (from Search Console, a crawler or a site migration) and the current page list: best match for each, reason,...
- [scheduled-data-recheck](https://lowob.com/research/agents/scheduled-data-rechecks/) Rechecks a list of data records against their official source pages and reports what changed, with the exact evidence, for a person to approve.
- [weekly-analytics-summary](https://lowob.com/research/agents/weekly-analytics-report-agent/) Writes a plain-English weekly website or product analytics summary from Google Analytics, PostHog, Plausible or similar exports: computes week-over-week changes for...
- [form-lead-routing](https://lowob.com/research/agents/website-forms-and-lead-routing/) Reads a website form submission and routes it: classifies it (sales lead, support, partnership, press, job, vendor pitch, spam), picks an owner from your routing...
- [accessibility-quick-check](https://lowob.com/research/agents/website-accessibility-check/) Runs a quick accessibility review of page HTML against common WCAG 2.2 AA issues: image alt text, heading order, link and button text, form labels, color contrast...
- [page-speed-triage](https://lowob.com/research/agents/page-speed-check/#want-this-copy-this-skill) Reads a PageSpeed Insights or Lighthouse report (Core Web Vitals LCP, INP, CLS plus opportunities and diagnostics) and produces a prioritized fix list in plain...
- [image-asset-audit](https://lowob.com/research/agents/image-and-asset-tidy-up/#want-this-copy-this-skill) Audits a website's images and asset files from a file list or page HTML: flags oversized files, formats that could be smaller, missing width and height, missing or...
- [uptime-alert-triage](https://lowob.com/research/agents/website-uptime-and-change-alerts/#want-this-copy-this-skill) Reads website uptime, certificate and page-change alerts, decides which are real, rates severity, says what to check first and who to tell, and drafts the message.

### Module 5: Commercial agents

- [triage-an-inbox](https://lowob.com/research/agents/inbox-triage/#want-this-copy-this-skill) Triages email: sorts messages into Reply today, This week, Waiting on others, Read later, Archive candidates and Suspicious (possible phishing), writes short draft...
- [lead-score-and-route](https://lowob.com/research/agents/lead-scoring-and-routing/#want-this-copy-this-skill) Scores an inbound lead on fit and on engagement separately, shows the points for each rule, assigns a tier (A, B or C) and an owner from your routing table, and...
- [research-a-prospect](https://lowob.com/research/agents/ai-prospect-research/#want-this-copy-this-skill) Researches a B2B prospect company and writes a one-page account brief: what they do, size and growth signals, recent dated news, tech or tools in use if public,...
- [cold-email-first-draft](https://lowob.com/research/agents/outreach-drafts-with-approval/#want-this-copy-this-skill) Writes first-touch outbound sales emails under 90 words from a prospect brief: a specific reason for reaching out tied to a sourced fact, one relevant outcome, one...
- [meeting-prep-brief](https://lowob.com/research/agents/meeting-prep-brief/#want-this-copy-this-skill) Builds a one-page meeting prep brief from the invite, attendee roles, past meeting notes, email threads and shared documents: the meeting's purpose, what each...
- [call-notes-to-crm-update](https://lowob.com/research/agents/call-notes-to-crm-updates/#want-this-copy-this-skill) Converts sales or discovery call notes and transcripts into structured CRM fields: deal stage, next step and date, contacts and roles, pain, budget, decision...
- [clean-crm-records](https://lowob.com/research/agents/crm-hygiene-agent/#want-this-copy-this-skill) Cleans CRM contact and company exports: standardizes names, titles, phone and country formats, finds likely duplicate contacts and companies with a proposed record...
- [watch-competitor-pricing](https://lowob.com/research/agents/competitor-pricing-watch/#want-this-copy-this-skill) Monitors competitor pricing pages over time: captures a dated text snapshot of plans, prices, billing terms, limits and feature lists, compares each new capture with...
- [weekly-ad-performance-read](https://lowob.com/research/agents/ad-performance-summary/#want-this-copy-this-skill) Analyzes a weekly paid media export (Google Ads, Meta, LinkedIn or mixed): computes CTR, CPC, CPA and ROAS per campaign and in total, compares against targets or...
- [ad-copy-variants](https://lowob.com/research/agents/campaign-brief-to-ad-variants/#want-this-copy-this-skill) Writes paid ad copy variants for Google Ads responsive search ads (headlines up to 30 characters, descriptions up to 90), Meta ads (primary text, headline,...
- [triage-support-tickets](https://lowob.com/research/agents/support-triage-and-reply-drafts/#want-this-copy-this-skill) Triages support tickets and messages: assigns a category (billing, bug, how-to, account access, feature request, security, other), urgency (urgent, high, normal,...
- [weekly-community-digest](https://lowob.com/research/agents/community-moderation-and-faq/#want-this-copy-this-skill) Summarizes a week of community activity from Discord, Slack, Telegram or forum exports into a digest: most-asked questions with answered or unanswered status, bug...
- [write-a-qbr](https://lowob.com/research/agents/qbr-and-renewal-prep/#want-this-copy-this-skill) Writes a quarterly business review (QBR) for a customer or internal account: one-paragraph executive summary, goals vs results with changes computed, wins, issues...
- [partner-referral-statement](https://lowob.com/research/agents/partner-and-affiliate-tracking/#want-this-copy-this-skill) Builds a monthly statement for affiliates, referral partners and resellers from a referral log and your commission terms: referrals, qualified leads, closed deals...

### Module 6: Research, data and operations

- [research-brief-with-citations](https://lowob.com/research/agents/how-to-run-a-market-research-brief-with-an-ai-agent/#want-this-copy-this-skill) Researches a question from supplied sources (or a connected search tool) and writes a one-to-two-page brief: the answer in three sentences, key findings each with a...
- [explain-a-metric-change](https://lowob.com/research/agents/how-to-analyze-a-spreadsheet-with-an-ai-agent/#want-this-copy-this-skill) Diagnoses why a KPI changed (conversion rate, revenue, churn, CPA, average order value) by splitting it across segments such as device, channel, country or plan,...
- [weekly-analytics-summary](https://lowob.com/research/agents/how-to-write-a-dashboard-narrative-with-an-ai-agent/#want-this-copy-this-skill) Writes a plain-English weekly website or product analytics summary from Google Analytics, PostHog, Plausible or similar exports: computes week-over-week changes for...
- [categorize-business-expenses](https://lowob.com/research/agents/how-to-sort-invoices-and-expenses-with-an-ai-agent/) Categorizes small-business transactions from a bank, card or accounting export into standard expense categories (software, advertising, travel, meals, office,...
- [monthly-subscription-audit](https://lowob.com/research/agents/how-to-audit-your-software-subscriptions-with-an-ai-agent/) Audits personal or small-business subscriptions from bank, card or money app exports (Rocket Money, Monarch, Copilot): detects recurring charges, groups them by...
- [summarize-contract-key-terms](https://lowob.com/research/agents/how-to-summarize-contract-key-terms-with-ai/) Summarizes contracts (MSAs, SOWs, NDAs, vendor and SaaS agreements, leases, freelance contracts) into a key terms table with clause references: parties, effective...
- [compliance-date-tracker](https://lowob.com/research/agents/how-to-track-policy-and-compliance-dates-with-an-agent/) Turns pasted text about laws, rules, policies, licenses or contracts into a dated tracker with the exact source wording, who it applies to, an owner, reminder dates...
- [job-description-and-screening-notes](https://lowob.com/research/agents/how-to-write-a-job-description-and-screening-notes-with-ai/) Drafts a plain-language job description from a role brief, then, when given a resume and the must-have criteria, writes screening notes that quote evidence for each...
- [plan-week-from-calendar](https://lowob.com/research/agents/how-to-plan-your-week-from-your-calendar-with-an-ai-agent/) Plans a work week from a calendar and task list: totals meeting time and free time per day, estimates task hours, places focus blocks for the top priorities before...

### Module 7: Agent teams and orchestration

- [agent-pattern-picker](https://lowob.com/research/agents/from-one-agent-to-a-team-the-patterns/) Interviews the user about a job they want automated, one question at a time, then recommends the simplest set-up that will work (one agent, a fixed workflow, a lead...
- [chief-of-staff-router](https://lowob.com/research/agents/chief-of-staff-agent/) Instructions for a lead agent that receives one brief, splits it into tasks, assigns each task to the right specialist agent from a routing table, writes a clear...
- [write-an-agent-brief](https://lowob.com/research/agents/handoffs-between-agents/) Writes a build-ready brief for an AI agent or automation from a recurring job: goal and success measure, trigger or schedule, inputs, tools and connectors with...
- [remember-and-forget](https://lowob.com/research/agents/shared-memory-for-an-agent-team/) Maintains the agent's memory file - decides what is worth keeping from a finished task, writes it in a fixed shape, and removes facts that are stale, private or wrong.
- [agent-schedule-planner](https://lowob.com/research/agents/how-to-schedule-an-agent-team-to-run-on-its-own/#want-this-copy-this-skill) Turns a list of agent jobs into a run schedule with a cron line in UTC, a spend cap, a time limit, a failure alert, an owner, an output location and a person who...
- [agent-test-grader](https://lowob.com/research/agents/how-to-review-agent-work-at-scale/#want-this-copy-this-skill) Grades an agent's answers against a test sheet of real tasks, each with a pass rule, and produces a scorecard with pass rate, failures by type and the one fix to try...
- [approval-policy](https://lowob.com/research/agents/security-and-governance-for-agent-teams/#want-this-copy-this-skill) Checks a proposed agent action against the team's approval policy and says whether it can run, needs a named person to approve, or is never allowed - before the...
- [two-reads-price-check](https://lowob.com/research/agents/what-we-learned-running-lowob-on-agents/#want-this-copy-this-skill) Compares two independent readings of a vendor's price and decides whether the price can be published.

### Module 8: Best options

- [agent-tool-shortlist](https://lowob.com/research/agents/no-code-ai-agent-builders-compared/#want-this-copy-this-skill) Builds a shortlist of tools from a comparison table and the user's needs, scores each against the user's own criteria, shows each tool's price exactly as written in...
- [agent-tool-shortlist](https://lowob.com/research/agent-sdks-compared/#want-this-copy-this-skill) Builds a shortlist of tools from a comparison table and the user's needs, scores each against the user's own criteria, shows each tool's price exactly as written in...
- [agent-tool-shortlist](https://lowob.com/research/agents/best-mcp-servers-for-content-seo-and-site-work/#want-this-copy-this-skill) Builds a shortlist of tools from a comparison table and the user's needs, scores each against the user's own criteria, shows each tool's price exactly as written in...
- [agent-tool-shortlist](https://lowob.com/research/agents/best-ai-models-for-agents-cost-speed-and-tool-use/#want-this-copy-this-skill) Builds a shortlist of tools from a comparison table and the user's needs, scores each against the user's own criteria, shows each tool's price exactly as written in...
- [agent-tool-shortlist](https://lowob.com/research/the-5-agent-memory-layers-worth-testing-and-how-to-test-them/#want-this-copy-this-skill) Builds a shortlist of tools from a comparison table and the user's needs, scores each against the user's own criteria, shows each tool's price exactly as written in...
- [agent-tool-shortlist](https://lowob.com/research/top-5-llm-observability-and-evaluation-platforms/#want-this-copy-this-skill) Builds a shortlist of tools from a comparison table and the user's needs, scores each against the user's own criteria, shows each tool's price exactly as written in...
- [agent-tool-shortlist](https://lowob.com/research/agents/browser-and-computer-use-agents-compared/) Builds a shortlist of tools from a comparison table and the user's needs, scores each against the user's own criteria, shows each tool's price exactly as written in...
- [agent-tool-shortlist](https://lowob.com/research/agents/where-to-host-ai-agents-compared/) Builds a shortlist of tools from a comparison table and the user's needs, scores each against the user's own criteria, shows each tool's price exactly as written in...
- [agent-tool-shortlist](https://lowob.com/research/agents/what-a-small-agent-team-costs-each-month/) Builds a shortlist of tools from a comparison table and the user's needs, scores each against the user's own criteria, shows each tool's price exactly as written in...
- [agent-tool-shortlist](https://lowob.com/research/llm-guardrails-tools/) Builds a shortlist of tools from a comparison table and the user's needs, scores each against the user's own criteria, shows each tool's price exactly as written in...

## Go deeper

Longer explainers and comparisons from **lowob** RESEARCH and **lowob** SYNAPSE that sit around these lessons.

### Go deeper: what agents are

- [What Is an AI Agent, and Where Does It Fit in the Brain?](https://lowob.com/research/what-is-an-ai-agent/)
- [What Is Agentic AI?](https://lowob.com/research/what-is-agentic-ai/)
- [Agentic AI vs Generative AI: What Changes When the Model Can Act](https://lowob.com/research/agentic-ai-vs-generative-ai/)
- [AI Agent vs Chatbot: The Difference That Matters to a Buyer](https://lowob.com/research/ai-agent-vs-chatbot/)
- [AI Copilot vs AI Agent: What Is the Difference?](https://lowob.com/research/ai-copilot-vs-ai-agent/)
- [What Is an Agent Loop?](https://lowob.com/research/what-is-an-agent-loop/)
- [What Is an Agent Framework?](https://lowob.com/research/what-is-an-agent-framework/)
- [What Is Agent Memory?](https://lowob.com/research/what-is-agent-memory/)
- [What Is a Multi-Agent System?](https://lowob.com/research/what-is-a-multi-agent-system/)
- [What Is a Computer-Use Agent?](https://lowob.com/research/what-is-a-computer-use-agent/)
- [What Is Agent Identity and an Agent Registry?](https://lowob.com/research/what-is-agent-identity/)
- [What Is Agent Washing?](https://lowob.com/research/what-is-agent-washing/)
- [Workflow Automation vs AI Agents: Which Do You Need?](https://lowob.com/research/workflow-automation-vs-ai-agents/)

### Connect and protect: MCP and safety

- [MCP vs API Integrations: What Changes and What Does Not](https://lowob.com/research/mcp-vs-api-integrations/)
- [MCP vs A2A: How the Two Agent Protocols Fit Together](https://lowob.com/research/mcp-vs-a2a/)
- [What Is the Agent2Agent (A2A) Protocol?](https://lowob.com/research/what-is-the-agent2agent-protocol/)
- [Remote vs local MCP servers: which to use, with a table](https://lowob.com/research/remote-vs-local-mcp-servers/)
- [MCP Security Checklist: The Real Risks and 12 Controls (2027)](https://lowob.com/research/mcp-security-checklist/)
- [What it costs to run an MCP server: a worked monthly bill](https://lowob.com/research/what-it-costs-to-run-an-mcp-server/)
- [The best MCP servers for small business (2027), by job](https://lowob.com/research/best-mcp-servers-for-small-business/)
- [The Best MCP Servers for Sales and Marketing Teams](https://lowob.com/research/best-mcp-servers-for-gtm/)
- [What an AI Sales Agent Must Never Be Allowed to Do](https://lowob.com/research/what-an-ai-sales-agent-must-never-be-allowed-to-do/)
- [How to Set an Escalation Threshold for an AI Agent Task](https://lowob.com/research/agent-task-escalation-threshold/)

### Test, watch and cost an agent

- [How to Evaluate an AI Agent: Tests, Metrics and Graders](https://lowob.com/research/how-to-evaluate-an-ai-agent/)
- [Agent Evaluation With Twenty Real Commercial Tasks](https://lowob.com/research/agent-evaluation-with-twenty-real-commercial-tasks/)
- [A golden dataset for a support agent: 25 scored tasks](https://lowob.com/research/golden-dataset-for-a-support-agent/)
- [What to log from an AI agent, and what to leave out](https://lowob.com/research/what-to-log-from-an-ai-agent/)
- [How to Count Spans, Model Calls and Scores per Agent Run Before You Buy Observability](https://lowob.com/research/how-to-count-spans-per-agent-run/)
- [How Long to Keep AI Agent Traces: Retention by Tool, and What Regulators Expect](https://lowob.com/research/how-long-to-keep-agent-traces/)
- [OpenTelemetry for AI agents: a setup guide](https://lowob.com/research/opentelemetry-for-ai-agents-setup-guide/)
- [LLM observability for multi-step agents: what to trace and why](https://lowob.com/research/llm-observability-multi-step-agents/)
- [How to Monitor AI Agents in Production: Drift, Cost, Failures and Escalations, Mapped to OCC and NIST](https://lowob.com/research/how-to-monitor-ai-agents-in-production/)
- [AI Agent Monitoring Checklist: What to Watch in Production](https://lowob.com/research/ai-agent-monitoring-checklist/)
- [How Much Does an AI Agent Cost? Build, Buy and Run Costs for 2027 Budgets](https://lowob.com/research/how-much-does-an-ai-agent-cost/)
- [How to Track the Cost of Each AI Agent Run](https://lowob.com/research/ai-agent-cost-per-run/)
- [How Many AI Agents Can One Reviewer Supervise? What the OCC Asks, What Research Shows, and the Factors That Decide It](https://lowob.com/research/how-many-agents-can-one-reviewer-supervise/)

### Choosing tools

- [Agent SDKs for small teams: what to pick when one developer builds](https://lowob.com/research/agent-sdks-compared/)
- [Claude Agent SDK Review: What It Is Good For in Commercial Teams](https://lowob.com/research/claude-agent-sdk-review/)
- [Top 5 Agent Frameworks for Production, by State Model and Cloud](https://lowob.com/research/top-5-agent-frameworks-for-production-by-state-model-and-cloud/)
- [How to Choose an AI Agent Platform: A Buyer's Checklist](https://lowob.com/research/how-to-choose-an-ai-agent-platform/)
- [Enterprise AI Agent Platforms: Price, Controls, Lock-In](https://lowob.com/research/enterprise-ai-agent-platforms-compared/)
- [Build vs Buy AI Agents: A Decision Guide for Mid-Size Firms](https://lowob.com/research/build-vs-buy-ai-agents/)
- [Enterprise Search for AI Agents: Glean and Alternatives Compared](https://lowob.com/research/enterprise-search-for-ai-agents/)
- [The Top 100 AI Agent Infrastructure Tools for 2027](https://lowob.com/research/top-100-ai-agent-infrastructure-2027/)

### Agents at work in a business

- [The First AI Agent Should Be Boring](https://lowob.com/research/the-first-ai-agent-should-be-boring/)
- [What AI Agents Can Do: A Task Directory for Commercial Teams](https://lowob.com/research/what-ai-agents-can-do-task-directory/)
- [What AI Agents Still Cannot Do, and How to Tell Before You Buy](https://lowob.com/research/what-ai-agents-still-cannot-do/)
- [AI Agents for Small Business: What Works Now and What to Skip](https://lowob.com/research/ai-agents-for-small-business/)
- [AI Agents in Sales: What They Can Do Now, Task by Task](https://lowob.com/research/ai-agents-in-sales-what-they-can-do-now/)
- [AI Agents in Marketing: What They Can Do Now, Task by Task](https://lowob.com/research/ai-agents-in-marketing-what-they-can-do-now/)
- [AI Agents in Customer Success and Account Management](https://lowob.com/research/ai-agents-in-customer-success-and-account-management/)
- [AI Agents in Commercial Operations: The RevOps Tasks Worth Handing Over](https://lowob.com/research/ai-agents-in-commercial-operations/)
- [How to Pick One Sales Workflow for an AI Agent Pilot](https://lowob.com/research/pick-sales-workflow-agent-pilot/)
- [Why AI Agent Projects Fail: The Evidence and How to Avoid It](https://lowob.com/research/why-ai-agent-projects-fail/)

## The worked example

The pieces follow one fictional company, Quillmoor, a 12-person B2B services firm that builds its agents one job at a time. Quillmoor is made up, so its numbers show how a piece works and are not results from a real client. Where they apply, the pieces also show where a person approves, what the agent costs to run and which options exist for the job.

## Common questions

### What is an AI agent skill?

A skill is a folder with a SKILL.md file: a name, a one-line description and plain instructions an AI loads when a task matches. On this hub every skill sits on its page as text you can copy.

### Do I need to code?

Most pieces need no code, since they use Claude, ChatGPT or n8n. The SDK pieces in Module 1 are for developers.

### Is it free, and is there anything to download?

It's free to read, and there's nothing to download. You copy text from the page and paste it where you work.

### Where does a person approve?

A person approves before an agent sends, posts, pays, deletes or changes live data. The [guardrails lesson](https://lowob.com/research/agents/guardrails-permissions-approvals-and-failure/) has an approval map that sorts actions into what runs alone, what needs a person and what is never done, and [this guide](https://lowob.com/research/agents/how-to-set-agent-permissions-and-approvals/) shows how to enforce it in Claude, OpenAI and n8n.

## Sources

Each piece lists its own sources and says what was checked. Some comparison pieces quote prices without rereading vendor pages.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a definition, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). **lowob** AGENTS: build AI agents one job at a time. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/](https://lowob.com/research/agents/)

## Changelog

- December 23, 2026: Noted that the skill for humanizing drafts slipped in lowob's own test, so its result needs a check.
- December 23, 2026: Corrected what you can copy: 85 of the 90 pieces in Modules 1 to 8 come with a skill, and the other five give you code or instructions.
- December 23, 2026: Corrected the skill count to 71 different skills across 89 links, and which modules come with a skill to copy.
- December 20, 2026: First published.
