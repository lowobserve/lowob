# How to write a skill (SKILL.md), with a working "humanize AI drafts" example

Source: https://lowob.com/research/agents/how-to-write-a-skill/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: Copy a working "humanize AI drafts" skill, then learn the SKILL.md rules: folder, name, description, steps, output and tests. An open format.

**A skill is a folder with a SKILL.md file: a short header with a name and a description of when to use it, then plain-language steps, an output format and rules, which an AI agent loads only when a task matches.** The example below passed the reference validator, and it rewrites AI-sounding drafts with a rule to keep every fact. Copy it, and then use the rules on this page to write your own.

**IN SHORT:** A skill is a reusable set of instructions the agent reads only when it needs them. The `description` line decides whether it ever loads, so write that line first. After that, keep the file short and test it on three real inputs.

## Key facts

| Fact | Detail |
| --- | --- |
| What a skill is | A folder containing at least a `SKILL.md` file, with optional `scripts/`, `references/` and `assets/` folders ([Agent Skills specification](https://agentskills.io/specification)) |
| Required fields | `name` (1 to 64 characters; lowercase letters, numbers and hyphens; must match the folder name) and `description` (1 to 1,024 characters) ([specification](https://agentskills.io/specification)) |
| Optional fields | `license`, `compatibility` (500 characters at most), `metadata` and `allowed-tools` (experimental, support varies) ([specification](https://agentskills.io/specification)) |
| How it loads | Name and description at startup (about 100 tokens), the body when the skill is used (under 5,000 tokens recommended), other files only as needed ([specification](https://agentskills.io/specification)) |
| Size advice | Keep `SKILL.md` under 500 lines and file references one level deep ([specification](https://agentskills.io/specification)) |
| Who made it | Anthropic created the format and released it as an open standard ([agentskills on GitHub](https://github.com/agentskills/agentskills)) |
| Claude's extra rules | `name` can't contain "anthropic" or "claude", and `description` can't contain XML tags ([Claude docs](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview)) |
| Syncing | Skills added in the Claude apps can load in Claude Code (2.1.273 or later) with the same sign-in ([Claude support](https://support.claude.com/en/articles/12512180)), but the API needs its own upload ([Claude docs](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview)) |
| Validator | `pip install skills-ref` installs a command named `agentskills`, used as `agentskills validate <dir>`; the spec text says `skills-ref validate` ([specification](https://agentskills.io/specification), checked by **lowob** December 20, 2026) |

## Copy the skill and try it

### Want this? Copy this skill

If you want your AI drafts to sound like a person wrote them, copy this skill. It's a valid Agent Skills `SKILL.md`, checked with the reference validator, and its first rule is to keep every fact and add no new ones. It doubles as the worked example for how to write any skill.

```
---
name: humanize-ai-drafts
description: Rewrites an AI-written draft so it reads like a specific person wrote it, keeping every fact and claim. Use when the user asks to humanize, de-AI, tighten or "make this sound like me" for a blog post, email, LinkedIn post or page copy.
---

# Humanize an AI draft

## What to keep
- Every fact, number, name, date, link and claim. Do not add new ones.
- The order of the main points, unless a point is repeated.

## What to change
1. Cut throat-clearing openers ("In today's fast-paced world", "Let's dive in", "It's no secret that"). Start with the point.
2. Replace inflated words with plain ones: leverage → use; utilize → use; robust → strong (or cut); seamless → smooth (or cut); delve → look; unlock → get; game-changer → cut it.
3. Remove stacked triplets ("fast, flexible and scalable") unless all three are true and needed. Keep the one that matters.
4. Vary sentence length. Mix short sentences with longer ones. No more than two sentences in a row that start the same way.
5. Turn vague claims into the concrete version the draft already supports. If the draft has no concrete version, keep the claim plain and short. Never invent an example.
6. Cut "not only… but also", "it's important to note", "in conclusion" and summary paragraphs that repeat the post.
7. Use contractions where a person would say them out loud.
8. Remove em-dash chains; use a full stop or a comma.

## Voice
If the user gives a voice sample or rules, follow them over the rules above. If not, write like a clear, direct person explaining something to a smart colleague.

## Output
1. The rewritten draft.
2. A short list headed "Changed" with the 3 to 5 biggest changes.
3. A list headed "Check" with anything you could not keep without a fact the draft lacks.
```

For a fuller guide to humanizing drafts, see **lowob**'s guide, [How to humanize AI drafts without changing the facts](https://lowob.com/research/agents/humanize-ai-drafts/).

### Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest route is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `humanize-ai-drafts`, ZIP the folder, and upload it under Plugins (Add, then Upload plugin), or Customize > Skills if your sidebar still shows Customize. This needs code execution switched on ([Claude support](https://support.claude.com/en/articles/12512180)). Menu names move, so check the current label.
- **Claude Code:** save it to `.claude/skills/humanize-ai-drafts/SKILL.md` in a project, or `~/.claude/skills/humanize-ai-drafts/SKILL.md` for every project. Then type `/humanize-ai-drafts` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI Academy](https://openai.com/academy/skills)). Which ChatGPT plans have skills is not confirmed as of December 20, 2026.
- **First message:** "Humanize this draft:" followed by any AI-written paragraph.

### What you should see

Tested by **lowob** on December 20, 2026, using the template text exactly. Your output will differ in wording. **lowob** hasn't yet re-run it in each app.

*Before (a sample AI draft):*

```
In today's fast-paced digital landscape, it's no secret that businesses need to leverage AI to stay competitive. Our new reporting dashboard offers a robust, seamless and scalable solution that unlocks powerful insights. Not only does it save time, but it also empowers teams to make data-driven decisions. It's important to note that setup takes just 15 minutes. In conclusion, this game-changing tool is a must-have for any modern team.
```

*After:*

```
Our new reporting dashboard saves your team time and helps them make decisions from data. Setup takes 15 minutes.
```

Changed:

- Cut the stock opener about the fast-paced digital world.
- Cut the stack of three adjectives and the phrase "game-changing".
- Replaced "not only… but also" with one plain sentence.
- Cut the "In conclusion" summary.

Check: The draft promises "powerful" results but never says which. Add one real example (a report it replaces, or a time saved), or leave it out.

The original only made three claims worth keeping (it saves time, it helps with decisions and setup takes 15 minutes), so the rewrite is short. The skill refused to pad it, which is the behavior you want.

![An AI draft, before and after the skill. A before and after comparison, with the changes listed.](https://lowob.com/assets/agents/how-to-write-a-skill-2.svg)

The sample run above.

Text version of this visual

1. Before (Before): In today's fast-paced digital landscape, it's no secret that businesses need to leverage AI…
2. After (After): Our new reporting dashboard saves your team time and helps them make decisions from data. Setup takes 15 minutes.
3. Change: Cut the opener
4. Change: Cut stacked adjectives
5. Change: Cut the summary

### Make it yours

1. **"What to change", item 2:** add your own banned words and their plain swaps.
2. **"Voice":** paste three sentences you wrote yourself and add "Match this voice."
3. **"Output":** remove the "Changed" list if you only want the clean draft.
4. **The `description`:** add trigger words your team uses, like "de-AI" or "make it sound like me".
5. **Long style guides:** if your house style runs longer than a page, put it in `references/style.md` and link it from the body.

### When it goes wrong

What usually goes wrong is that the skill adds facts or examples that weren't in the draft, to make the copy livelier. It happened in **lowob**'s test on a longer draft, where the rewrite [added two made-up examples](https://lowob.com/research/agents/humanize-ai-drafts/). The one-line fix is to keep "Do not add new ones" in "What to keep", and add this to Output: "List any sentence you added that isn't in the original." Then test it on five drafts.

## What is a skill, and what isn't it?

A skill is a how-to the agent reads on demand, so it isn't a tool (which does things), a model setting or a standing instruction. Instructions run on every task, while a skill sits on the shelf until a task matches its description.

That on-demand loading is the point. At startup the agent sees only each skill's name and description, which is about 100 tokens per skill. The body loads when the skill is used and extra files only when needed, so you can keep dozens of skills installed without paying for all of them on every message.

![How a skill loads in five steps. The agent starts with only the name and description, about 100 tokens, and loads the full SKILL.md when your request matches the description, then writes the draft.](https://lowob.com/assets/agents/how-to-write-a-skill-1.svg)

Progressive disclosure, in plain words.

Text version of this visual

1. Agent step: Startup: name + description only: about 100 tokens
2. Person: You ask: "humanize this"
3. Agent step: Description matches
4. Data: Full SKILL.md loads
5. Output: Rewritten draft

A skill also isn't an agent framework. If you're weighing the two, see [what an agent framework is](https://lowob.com/research/what-is-an-agent-framework/).

## What goes in the folder and the file?

You need one folder with one required file in it, and the folder name has to match the `name` in the header.

```
humanize-ai-drafts/
  SKILL.md          required
  references/       optional: longer notes the skill links to
  scripts/          optional: code it can run
  assets/           optional: templates, images
```

![Inside a skill folder. An architecture map joining the parts left to right.](https://lowob.com/assets/agents/how-to-write-a-skill-3.svg)

The folder layout.

Text version of this visual

1. Required: SKILL.md
2. Optional: references/; scripts/; assets/
3. Link 1: SKILL.md to references/, one level deep

`SKILL.md` is a short YAML header (the block between the two `---` lines) followed by ordinary Markdown. Keep the file under 500 lines, and keep any file it points to one level deep. If you're writing more than that, you're probably describing two skills.

| Field | Required? | Limit | Plain meaning |
| --- | --- | --- | --- |
| `name` | Yes | 1 to 64 characters | The skill's ID. Lowercase letters, numbers and single hyphens. Matches the folder. |
| `description` | Yes | 1 to 1,024 characters | What it does and when to use it. |
| `license` | No | none stated | Licensing for shared skills. |
| `compatibility` | No | 500 characters | Environment needs. Most skills don't need it. |
| `metadata` | No | none stated | Extra key-value notes. |
| `allowed-tools` | No | none stated | Pre-approved tools. Experimental. |

Source: [Agent Skills specification](https://agentskills.io/specification).

## What are the rules for the name field?

A name can use lowercase letters, numbers and hyphens only, up to 64 characters. It can't start or end with a hyphen or have two in a row, and it has to match the folder name exactly. So `humanize-ai-drafts` works and `Humanize_AI Drafts` doesn't.

Claude adds two rules of its own: the name can't contain "anthropic" or "claude", and the description can't contain XML tags. That means `claude-email-helper` will be refused in Claude, even though it's valid in the open spec.

## How do you write a description that triggers?

Say what the skill does, then say when to use it, in the words a person would actually type. The description is the only part the agent sees before deciding to load the skill, so with a vague one the skill never fires.

| Won't trigger | Triggers |
| --- | --- |
| `Helps with writing.` | `Rewrites an AI-written draft so it reads like a specific person wrote it, keeping every fact and claim. Use when the user asks to humanize, de-AI, tighten or "make this sound like me" for a blog post, email, LinkedIn post or page copy.` |

![A description that triggers vs one that doesn't. A before and after comparison, with the changes listed.](https://lowob.com/assets/agents/how-to-write-a-skill-4.svg)

The description is what makes it load.

Text version of this visual

1. Before (Won't trigger): description: Helps with writing.
2. After (Triggers): description: Rewrites an AI-written draft… Use when the user asks to humanize, de-AI… or "make this sound like me".

Claude also bars XML tags in descriptions, so skip angle brackets there.

## What goes in the body?

The body holds steps, an output format and rules, in plain sentences, and that's a good order to write them in. The example puts its limits first, so "What to keep" says what's off limits, "What to change" is eight numbered steps, "Voice" says whose rules win, and "Output" fixes the shape of the answer. Numbered steps are also easier to test than paragraphs.

Write for a smart colleague who has never seen your work. If a step needs a long reference, like a 4-page style guide or a product list, move it to `references/` and link it.

## How do you check it?

Run the validator, and then try three real inputs. The validator checks format and not quality, so it'll tell you the name is too long but it won't tell you the skill gives bad rewrites.

```
pip install skills-ref
agentskills validate ./humanize-ai-drafts
```

The spec text shows the command as `skills-ref validate`, but the package **lowob** installed on December 20, 2026 provides `agentskills`, so if one name fails, try the other. The example on this page passed.

For the three inputs, use one typical one, one where the skill should do almost nothing (a draft that is already good) and one that tempts it to invent facts. In **lowob**'s run on this page, the skill kept a thin draft short instead of padding it.

## Where do skills work today?

| Where | Status as of December 20, 2026 | Source |
| --- | --- | --- |
| Claude apps (claude.ai) | Custom skills on Free, Pro, Max, Ultra, Team and Enterprise, with code execution on | [Claude docs](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview), [Claude support](https://support.claude.com/en/articles/12512180) |
| Claude Code | Reads skills from `.claude/skills/` and `~/.claude/skills/`; call one with `/skill-name` | [Claude Code docs](https://code.claude.com/docs/en/skills) |
| Claude API | Needs the code execution tool | [Claude docs](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview) |
| OpenAI API | Same format, uploaded as multipart form data or a ZIP of up to 50 MB (from a copy of the page dated December 22, 2026) | [OpenAI docs](https://developers.openai.com/api/docs/guides/tools-skills) |
| ChatGPT | Has skills, described as reusable workflows; plans and menu paths not confirmed | [OpenAI Academy](https://openai.com/academy/skills) |

A skill uploaded to claude.ai isn't in the API, so you'll need to upload it there too. Claude Code 2.1.273 or later can load it when you sign in with the same account ([Claude support](https://support.claude.com/en/articles/12512180)).

One safety point is to use skills only from sources you trust, and to treat installing one like installing software. A skill is text that steers an agent, and it can tell the agent to run scripts.

## What we'd do

1. Pick one task you repeat weekly and write down the steps you follow.
2. Write the `description` first, with the words you'd type to ask for it.
3. Add steps, then an output format, then three rules.
4. Name the folder to match the `name`, then run the validator.
5. Test it on three real inputs, including one that should barely change.
6. Install it everywhere you'll use it, because only Claude Code can pick up skills from the Claude apps.

The "What to change" list in this skill grew out of **lowob**'s own house-style rules (plain English, no hype words). To see how a mid-size team might use it, picture a fictional 12-person firm called Quillmoor, where marketing gets AI first drafts from three people. They install the skill once and add the founder's voice sample under "Voice".

Want help building your first agent? **lowob** SYNAPSE engagements start from a fixed scope. [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### Do skills work outside Claude?

Yes. The format is an open standard that Anthropic released, and OpenAI's API documents the same format. ChatGPT describes skills too, though its plan details aren't confirmed.

### How long can a skill be?

Keep `SKILL.md` under 500 lines and move long reference text into files. For the body, the spec recommends under 5,000 tokens.

### Will my skill sync from claude.ai to Claude Code?

Yes, if you sign in to Claude Code 2.1.273 or later with the same account. The API still needs its own upload.

### Is it safe to install skills from the internet?

Only install ones from sources you trust, and read the file first, the same way you would before installing software.

In this series · **lowob** AGENTS · Module 1: Building agents

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [How to write an AI agent's job description (with a skill that interviews you)](https://lowob.com/research/agents/how-to-write-an-agent-job-description/) Building agents
- [How to write agent instructions that hold up](https://lowob.com/research/agents/how-to-write-agent-instructions/) Building agents
- [How to turn a prompt you already use into a skill](https://lowob.com/research/agents/how-to-turn-a-prompt-into-a-skill/) Building agents
- [How to connect tools through MCP: Drive, Gmail, Slack and a CRM](https://lowob.com/research/agents/how-to-connect-tools-through-mcp/) Building agents
- [How to build your own small MCP server (in about 20 lines of Python)](https://lowob.com/research/agents/how-to-build-a-small-mcp-server/) Building agents
- [How to give an agent memory, and what to make it forget](https://lowob.com/research/agents/how-to-give-an-agent-memory/) Building agents
- [How to give an agent your company's knowledge (and make it cite its sources)](https://lowob.com/research/agents/how-to-give-an-agent-company-knowledge/) Building agents
- [How to set an agent's permissions and approval steps](https://lowob.com/research/agents/how-to-set-agent-permissions-and-approvals/) Building agents
- [How to test an agent with 20 real tasks (and a skill that grades them)](https://lowob.com/research/agents/how-to-test-an-agent-with-20-real-tasks/) Building agents
- [How to log, trace and cost an agent run](https://lowob.com/research/agents/how-to-log-trace-and-cost-an-agent/) Building agents
- [Build your first agent with the Claude Agent SDK](https://lowob.com/research/agents/build-an-agent-with-the-claude-agent-sdk/) Building agents
- [Build the same agent with the OpenAI Agents SDK](https://lowob.com/research/agents/build-an-agent-with-the-openai-agents-sdk/) Building agents

## Next move

Pick one of the jobs you repeat, the kind your tools could do without you retyping anything, and bring it to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-how-to-write-a-skill) Starts with a free one-hour consultation.

## Sources

- [Agent Skills specification](https://agentskills.io/specification)
- [agentskills on GitHub](https://github.com/agentskills/agentskills)
- [Claude docs: Agent Skills overview](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview)
- [Claude support: skills](https://support.claude.com/en/articles/12512180)
- [Claude Code docs: skills](https://code.claude.com/docs/en/skills)
- [OpenAI API docs: skills](https://developers.openai.com/api/docs/guides/tools-skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- **lowob** test run and validator check, December 20, 2026

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). How to write a skill (SKILL.md), with a working "humanize AI drafts" example. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/how-to-write-a-skill/](https://lowob.com/research/agents/how-to-write-a-skill/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Said plainly that this skill has added made-up examples in another lowob test, and confirmed how OpenAI's API takes skill uploads.
- December 23, 2026: Corrected how skills sync: Claude Code can now load skills added in the Claude apps, while the API needs its own upload. Also updated the upload menu.
- December 20, 2026: First published.
