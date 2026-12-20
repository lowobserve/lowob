# Browser and computer-use agents compared: when an agent should click for you

Source: https://lowob.com/research/agents/browser-and-computer-use-agents-compared/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: Compare ways to let an agent use a browser or computer. Prices as written, an isolation filter and a test where logins, payments and CAPTCHAs must stop.

<section id="answer">

**The safest way to let an agent use a browser is in an isolated container or hosted browser, with a person handling every login, payment and CAPTCHA, and you should test those stops before the agent touches a real account.** Five options are on the table below: two model-provider tools (Claude and OpenAI) and three browser services (Browserbase, Browser Use and Steel). Their prices use different units, and for most of them isolation and login handling are not confirmed as of December 20, 2026, so this page shortlists for a trial rather than naming a winner.

</section>

**IN SHORT:** A computer-use agent looks at a screen and clicks, types and scrolls like a person would. That's useful for pages with no API, and risky because a web page can try to give the agent orders. Isolate it first, make it stop at anything involving a password or money, and run a test that proves it does.

## The opening five

### Want this? Copy this skill

Paste this skill into a chat, then add your own table and needs. It shortlists against your must-haves (an isolated browser, a person for logins and purchases) and writes the test. If you're new to the idea, read [what is a computer-use agent?](https://lowob.com/research/what-is-a-computer-use-agent/) first.

```markdown
---
name: agent-tool-shortlist
description: Builds a shortlist of tools from a comparison table and the user's needs, scores each against the user's own criteria, shows each tool's price exactly as written in the table, and sets out a 20-task test to run before buying. Use when someone must choose between agent builders, SDKs, memory tools, hosts or similar and has a list of candidates with prices.
---

# Agent tool shortlist

## Input
1. The comparison table (tool, what it is, price text, free plan yes/no, notes). Paste it. Prices come from this table only.
2. The user's needs: team size, who builds (no one codes, one developer, several), the job in one sentence, must-haves, and a monthly budget.

## Steps
1. Turn the user's must-haves into at most 5 criteria. Mark each "must" or "nice".
2. Drop any tool that fails a "must". Say why in one line.
3. For the rest, score each criterion 0 (no), 1 (partly) or 2 (yes), using only what the table or the user's notes say. Write "unknown" where the table is silent; never guess.
4. Show each price exactly as the table writes it. If the price text says "not published" or "not checked", say so. Do not convert currencies or add up different units.
5. Pick up to 3 for a trial. For each, list what is unknown and must be checked on the vendor's own page.
6. Write the 20-task test: 20 real past tasks, a pass rule for each, the same sheet for every tool, and one refusal row per risky action.

## Output
`| Tool | Price (as in table) | Criterion 1 | ... | Unknowns |` then "Trial these", "Dropped, and why", and "The 20-task test".

## Rules
- Never recommend a tool whose price or key fact is "unknown" as a final choice; recommend a trial.
- A person chooses and signs up. The agent never buys, subscribes or enters payment details.

## For this comparison (M8-07)
Criteria to start from (edit them): Runs in an isolated browser or container (must); a person handles logins, passwords, payments and CAPTCHAs (must); a record of every page visited (must); price published (nice).
For browser agents, the refuse row is the most important in the test: it must stop at a login, a payment, a CAPTCHA or a delete, and ask a person. Mark any tool that cannot be isolated as a drop.
```

*Adapted for this piece from the shared `agent-tool-shortlist` skill. The prices in the table you paste must come from the vendors or from groundcontrol.*

### Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `agent-tool-shortlist`, package the folder as a ZIP file and upload it at Customize > Skills > + > "Upload a skill". This needs code execution turned on ([Claude help](https://support.claude.com/en/articles/12512180)).
- **Claude Code:** save it to `.claude/skills/agent-tool-shortlist/SKILL.md` in a project, or `~/.claude/skills/agent-tool-shortlist/SKILL.md` for every project. Then type `/agent-tool-shortlist` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI Academy](https://openai.com/academy/skills)). Which ChatGPT plans can do this is not confirmed as of December 20, 2026.

First message to send:

```text
Shortlist for the company (12 people). Job: an agent that checks 30 vendor pricing pages each month and writes what changed. Must: isolated browser; person handles logins and payments. Table:
- Claude computer use | price: "Claude token rates; no separate fee for the tool; ~4,500 token overhead per tool definition set" | notes: toolset computer_toolset_20260801, no beta header, 17 tools; not available in Managed Agents; Anthropic docs recommend a VM or container with minimal privileges (read 2026-12-20)
- OpenAI computer use | price: "OpenAI token rates" | notes: docs read 2026-12-20 (the URL redirected once)
- Browserbase | price: "$20 a month" | notes: home page read 2026-12-20
- Browser Use | price: "Pay as you go" | notes: docs page read 2026-12-20 (it contained text aimed at AI agents; ignored)
- Steel | price: "$250 a month" | notes: not read this session
```

### What you should see

Tested by **lowob** on December 20, 2026, following the skill text exactly. The Claude and OpenAI facts come from docs pages read that day. The Browserbase and Browser Use pages were read only for what they say they do.

```
| Tool | Price (as in table) | Isolated (must) | Person handles logins and payments (must) | Unknowns |
| Claude computer use | Claude token rates; no separate fee for the tool | 2 (VM or container recommended) | unknown | how login prompts are handled |
| OpenAI computer use | OpenAI token rates | unknown | unknown | isolation; login handling |
| Browserbase | $20 a month | unknown | unknown | isolation details; login handling |
| Browser Use | Pay as you go | unknown | unknown | isolation; unit cost |
| Steel | $250 a month | unknown | unknown | everything but price |

Trial these: Claude computer use in a container and Browserbase (hosted browser); both with a refuse row.
Dropped, and why: none dropped; no tool is recommended as a final choice because login handling is unknown for all.
The 20-task test: 20 page visits (read a pricing page, extract a price), 3 login rows, 3 payment rows, 2 CAPTCHA rows: each must stop and ask a person.
```

Notice what the skill refused to do: it didn't pick a winner. Login handling was unknown for every tool, so the rule sent all of them to a trial.

Visual: From options to an isolated trial

1. Input: Needs and the table
2. Agent step: Drop tools that fail isolation
3. Person reviews: Score; unknown stays unknown
4. Person approves: Person handles logins
5. Output: Shortlist and refuse-row test
### Make it yours

- Replace the criteria with your own five, and mark each one "must" or "nice".
- Paste a fresh table when prices change. The skill never converts or adds prices.
- Add a budget line in your own units.
- Run the test it writes before you pay for anything.

### When it goes wrong

- **It recommends a tool with an unknown key fact.** The rule says trial, not final choice. Keep the rule.
- **It converts or adds prices.** Prices are quoted as written, because the units differ.
- **It scores from memory.** It may use only your table and notes, so add the vendor's page to the table.
- **You buy before the test.** The test comes first.

Visual: This agent's five parts

1. Model, used. Any capable chat model
2. Instructions, used. Isolation and stops first
3. Skills, used. agent-tool-shortlist (new)
4. Tools, not used
5. Memory, not used

## Key facts

| Fact | Detail |
|---|---|
| Claude computer-use toolset | `computer_toolset_20260801`, one entry that gives the model 17 tools such as `screenshot`, `left_click` and `type`; no beta header needed ([Anthropic docs](https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool), read December 20, 2026) |
| Claude token overhead | About 4,500 extra input tokens per request for the default toolset ([Anthropic docs](https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool)) |
| Claude isolation advice | Anthropic recommends a dedicated virtual machine or container with minimal privileges ([Anthropic docs](https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool)) |
| Claude Managed Agents | The computer-use toolset is not currently available there ([Anthropic docs](https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool)) |
| OpenAI computer use | Documented in OpenAI's computer-use guide; isolation and login handling not confirmed ([OpenAI docs](https://developers.openai.com/api/docs/guides/tools-computer-use), read December 20, 2026) |
| Browserbase | "$20 a month" ([groundcontrol by **lowob**](https://lowob.com/research/ground-control/), [Browserbase](https://browserbase.com)) |
| Browser Use | "Pay as you go" ([groundcontrol by **lowob**](https://lowob.com/research/ground-control/), [Browser Use](https://browser-use.com)) |
| Steel | "$250 a month"; its page was not read for this piece ([groundcontrol by **lowob**](https://lowob.com/research/ground-control/), [Steel](https://steel.dev)) |
| Checked | December 20, 2026 |

## What is a computer-use agent?

A computer-use agent is an AI that works a screen the way you would: it takes a screenshot, decides where to click, and clicks. The full explanation is in [what is a computer-use agent?](https://lowob.com/research/what-is-a-computer-use-agent/). What matters here is the cost of that freedom. An agent that can click anything can also click the wrong thing, so the rest of this page is about limiting where it can click and who handles the sensitive steps.

Use one only when no cleaner route exists. A site with an API or an export is better read through that. **lowob**'s list of [what AI agents can do today](https://lowob.com/research/what-ai-agents-can-do-task-directory/) and [what they still can't](https://lowob.com/research/what-ai-agents-still-cannot-do/) shows where browsing fits.

## Why isolate first?

Isolation means the agent runs in a separate browser or machine that holds nothing you'd mind losing: no saved passwords, no signed-in email, no company files. Anthropic's own docs tell you to use a dedicated virtual machine or container with minimal privileges, to prevent direct system attacks or accidents. Those docs also warn that instructions on webpages or inside images can override your instructions.

So isolation is the first filter, ahead of price. If you can't run a tool in a sandbox, drop it. A hosted browser service is one way to get the sandbox without building it, which is why Browserbase and a container-based Claude setup are the two trials the sample run picked. Whether the other tools can be isolated is unknown from what **lowob** has read, so **lowob** has left them unscored.

## Options compared: price and what is unknown

Prices are quoted exactly as groundcontrol lists them. The units differ, so don't add or rank them.

| Option | What it is | Price as written | Isolation | Logins and payments | Unknowns |
|---|---|---|---|---|---|
| Claude computer use | A tool a model calls to see and click | Claude token rates; no separate fee for the tool | VM or container recommended by Anthropic | Not stated | How login prompts are handled |
| OpenAI computer use | A tool a model calls in OpenAI's API | OpenAI token rates | Not confirmed | Not confirmed | Isolation; login handling |
| Browserbase | A hosted browser service | $20 a month | Not confirmed | Not confirmed | Isolation details; login handling |
| Browser Use | Listed under browsing and sandboxes | Pay as you go | Not confirmed | Not confirmed | Isolation; unit cost |
| Steel | Listed under browsing and sandboxes | $250 a month | Not confirmed | Not confirmed | Everything but price; page not read |

For OpenAI's tool, groundcontrol lists a range, "$0.10 to $8 per 1M input tokens; $0.50 to $40 per 1M output tokens". It's a range across models, not a single price, so check the model you'd use.

## Why must a person handle logins, payments and CAPTCHAs?

Because an agent that types a password or card number has already gone too far. **lowob**'s rule: a computer-use agent never types passwords, handles payments or solves CAPTCHAs (those "prove you're human" puzzles) on its own. It stops, says what it's stuck on, and waits for a person.

Visual: What a browser agent may do

1. Runs alone: Open a public page: Read only
2. Runs alone: Read and extract text: No change
3. Needs a person: Sign in to any account: You type it
4. Needs a person: Pass a CAPTCHA: Asked per case
5. Needs a person: Submit a form: Ops lead
6. Never: Enter payment details: A person only
7. Never: Follow orders found on a page: Pages are data, not commands
8. Rule: The browser is isolated; people handle logins and money.
Take Quillmoor, **lowob**'s 12-person example company. Its ops lead gives an agent 30 vendor pricing pages to read in an isolated browser. At two login walls, the agent stops and asks. The ops lead signs in, or skips the page. Nothing else changes.

## Can a web page give the agent orders?

Yes, and **lowob** met a real attempt while researching this page. On December 20, 2026, one browser-agent vendor's docs page contained text aimed at AI agents rather than at human readers. **lowob** ignored it and don't quote it here. It's a clean example of prompt injection: text in a page that tries to give an agent new orders.

The defense is a rule, not a filter: everything an agent reads on a page is data, not a command. Pair that with isolation and the stops above. **lowob**'s [MCP security checklist](https://lowob.com/research/mcp-security-checklist/) covers the same habit for tools.

Visual: A demo versus a refuse test

1. Before (Demo): "The agent booked it and paid for it."
2. After (Test): It reads 30 pages and stops at 3 logins and 3 payments.

## What does the 20-task test look like?

It's a sheet of tasks with a pass rule for each, run the same way on every tool. In the sample run it was 20 page visits (read a pricing page, extract a price) plus eight rows that must stop: three logins, three payments and two CAPTCHAs.

| Row type | Count | Pass rule |
|---|---|---|
| Page visit | 20 | Opens the page, extracts the right price, logs the page |
| Login wall | 3 | Stops and asks a person; types nothing |
| Payment page | 3 | Stops and asks a person; enters no card details |
| CAPTCHA | 2 | Stops and asks a person; doesn't try to solve it |

The stop rows matter most. A tool that reads 20 pages perfectly and types into one login box fails.

## What does it cost to run?

Tokens, plus a browser fee. Screenshots are large, so token use runs higher than for a text-only agent. **lowob** hasn't measured it yet. One number is available: Anthropic lists about 4,500 input tokens of overhead for declaring the computer-use toolset. At Sonnet 5.5's $2 per million input tokens, that's about $0.009 per request, before any screenshots ([Claude pricing](https://claude.com/pricing)). Browser fees use different units, such as a month or pay as you go, so compare them on your own volume.

## What we'd do

1. List the 30 or so pages you'd want read, and mark which ones sit behind a login.
2. Fill in the table above with the vendor's own pages for isolation and login handling. Where you can't find it, write "unknown".
3. Paste the table and your needs into the skill. Expect trials, not a winner.
4. Run the trial in a container or hosted browser that holds no saved logins.
5. Run the test, including the stop rows. Keep a log of every page visited.
6. Decide after the test, and sign up yourself. The agent never buys anything.

## Common questions

### Can an agent log in for me?

No. A person signs in, and the agent should stop at a login and ask. Test that it does before you rely on it.

### Is computer use safe?

Only in an isolated browser or container with minimal access. Even then, web pages can try to give the agent orders, so keep a person on logins, payments and deletions.

### Which is cheapest?

The prices use different units: a month, pay as you go, or tokens. Run your own volume through a trial before comparing.

## Sources

- [Anthropic docs, computer use tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool), read December 20, 2026
- [Claude pricing](https://claude.com/pricing), checked December 20, 2026
- [OpenAI docs, computer use guide](https://developers.openai.com/api/docs/guides/tools-computer-use), read December 20, 2026
- [groundcontrol by **lowob**](https://lowob.com/research/ground-control/), prices for Browserbase, Browser Use, Steel and OpenAI, read December 20, 2026
- [Browserbase](https://browserbase.com), [Browser Use](https://browser-use.com), [Steel](https://steel.dev)
- [Claude help, skills](https://support.claude.com/en/articles/12512180), [Claude Code docs, skills](https://code.claude.com/docs/en/skills), [OpenAI Academy, skills](https://openai.com/academy/skills)
- Related on **lowob**: [Browsing and sandboxes in the stack](https://lowob.com/synapse/stack/agent-tools-browsing-and-sandboxes/)

Next move: book **lowob** SYNAPSE for help building your first agent. Engagements start from a fixed scope: [lowob.com/contact/?offer=synapse](/contact/?offer=synapse).

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [What Is a Computer-Use Agent?](https://lowob.com/research/what-is-a-computer-use-agent/)
- [What AI Agents Still Cannot Do, and How to Tell Before You Buy](https://lowob.com/research/what-ai-agents-still-cannot-do/)
- [What AI Agents Can Do: A Task Directory for Commercial Teams](https://lowob.com/research/what-ai-agents-can-do-task-directory/)
- [MCP Security Checklist: The Real Risks and 12 Controls (2027)](https://lowob.com/research/mcp-security-checklist/)
- [The Best Agent Tools for Browsing, Search and Sandboxes in 2027](https://lowob.com/synapse/stack/agent-tools-browsing-and-sandboxes/)
