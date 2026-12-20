# How to write a skill (SKILL.md), with a working "humanize AI drafts" example

Source: https://lowob.com/research/agents/how-to-write-a-skill/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: Copy a working "humanize AI drafts" skill, then learn the SKILL.md rules: folder, name, description, steps, output and tests. An open format.

<section id="answer">

**A skill is a folder with a SKILL.md file: a short header with a name and a description of when to use it, then plain-language steps, an output format and rules, which an AI agent loads only when a task matches.** The example below rewrites AI-sounding drafts while keeping every fact, and it passed the reference validator. Copy it, then use the rules on this page to write your own.

</section>

**IN SHORT:** A skill is a reusable set of instructions the agent reads only when it needs them. The `description` line decides whether it ever loads, so write that line first. Keep the file short and test it on three real inputs.

## Key facts

| Fact | Detail |
|---|---|
| What a skill is | A folder containing at least a `SKILL.md` file, with optional `scripts/`, `references/` and `assets/` folders ([Agent Skills specification](https://agentskills.io/specification)) |
| Required fields | `name` (1 to 64 characters; lowercase letters, numbers and hyphens; must match the folder name) and `description` (1 to 1,024 characters) ([specification](https://agentskills.io/specification)) |
| Optional fields | `license`, `compatibility` (500 characters at most), `metadata` and `allowed-tools` (experimental, support varies) ([specification](https://agentskills.io/specification)) |
| How it loads | Name and description at startup (about 100 tokens), the body when the skill is used (under 5,000 tokens recommended), other files only as needed ([specification](https://agentskills.io/specification)) |
| Size advice | Keep `SKILL.md` under 500 lines and file references one level deep ([specification](https://agentskills.io/specification)) |
| Who made it | Anthropic created the format and released it as an open standard ([agentskills on GitHub](https://github.com/agentskills/agentskills)) |
| Claude's extra rules | `name` can't contain "anthropic" or "claude", and `description` can't contain XML tags ([Claude docs](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview)) |
| Syncing | Custom skills don't sync between Claude surfaces ([Claude docs](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview)) |
| Validator | `pip install skills-ref` installs a command named `agentskills`, used as `agentskills validate <dir>`; the spec text says `skills-ref validate` ([specification](https://agentskills.io/specification), checked by **lowob** December 20, 2026) |

## The opening five

### Want this? Copy this skill

Want your AI drafts to sound like a person wrote them? Copy this skill. It is a valid Agent Skills `SKILL.md`, checked with the reference validator, that rewrites an AI draft while keeping every fact. It also serves as the worked example for how to write any skill.

````markdown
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
````

For a fuller guide to humanizing drafts, a longer **lowob** piece on that topic is planned for the content-skills module.

### Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest route is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `humanize-ai-drafts`, ZIP the folder, and upload it under Customize > Skills > + > "Upload a skill". This needs code execution switched on ([Claude support](https://support.claude.com/en/articles/12512180)). Menu names move, so check the current label.
- **Claude Code:** save it to `.claude/skills/humanize-ai-drafts/SKILL.md` in a project, or `~/.claude/skills/humanize-ai-drafts/SKILL.md` for every project. Then type `/humanize-ai-drafts` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI Academy](https://openai.com/academy/skills)). Which ChatGPT plans have skills is not confirmed as of December 20, 2026.
- **First message:** "Humanize this draft:" followed by any AI-written paragraph.

### What you should see

Tested by **lowob** on December 20, 2026, using the template text exactly. Your output will differ in wording. **lowob** hasn't yet re-run it in each app.

*Before (a sample AI draft):*

```text
In today's fast-paced digital landscape, it's no secret that businesses need to leverage AI to stay competitive. Our new reporting dashboard offers a robust, seamless and scalable solution that unlocks powerful insights. Not only does it save time, but it also empowers teams to make data-driven decisions. It's important to note that setup takes just 15 minutes. In conclusion, this game-changing tool is a must-have for any modern team.
```

*After:*

```text
Our new reporting dashboard saves your team time and helps them make decisions from data. Setup takes 15 minutes.
```

*Changed:*
- Cut the stock opener about the fast-paced digital world.
- Cut the stack of three adjectives and the phrase "game-changing".
- Replaced "not only… but also" with one plain sentence.
- Cut the "In conclusion" summary.

*Check:*
- The draft promises "powerful" results but never says which. Add one real example (a report it replaces, or a time saved), or leave it out.

The rewrite is short because the original held two real facts. The skill refused to pad it, and that is the behavior you want.

Visual: An AI draft, before and after the skill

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

The usual failure is that the skill adds facts or examples that weren't in the draft, to make the copy livelier. The one-line fix: keep "Do not add new ones" in "What to keep", and add this to Output: "List any sentence you added that isn't in the original." Then test it on five drafts.

## What is a skill, and what isn't it?

A skill is a how-to the agent reads on demand. It isn't a tool (which does things), a model setting, or a standing instruction. Instructions run on every task. A skill sits on the shelf until a task matches its description.

That on-demand loading is the point. The agent sees only each skill's name and description at startup, about 100 tokens per skill. The body loads when the skill is used, and extra files only when needed. So you can keep dozens of skills installed without paying for all of them on every message.

Visual: How a skill loads

1. Agent step: Startup: name + description only: about 100 tokens (S8)
2. Person: You ask: "humanize this"
3. Agent step: Description matches
4. Data: Full SKILL.md loads
5. Output: Rewritten draft
A skill also isn't an agent framework. If you're weighing the two, see [what an agent framework is](https://lowob.com/research/what-is-an-agent-framework/).

## What goes in the folder and the file?

One folder, one required file. The folder name must match the `name` in the header.

```
humanize-ai-drafts/
  SKILL.md          required
  references/       optional: longer notes the skill links to
  scripts/          optional: code it can run
  assets/           optional: templates, images
```

Visual: Inside a skill folder

1. Required: SKILL.md
2. Optional: references/; scripts/; assets/
3. Link 1: SKILL.md to references/, one level deep
`SKILL.md` is a short YAML header (the block between the two `---` lines) followed by ordinary Markdown. Keep the file under 500 lines, and keep any file it points to one level deep. If you're writing more than that, you're probably describing two skills.

| Field | Required? | Limit | Plain meaning |
|---|---|---|---|
| `name` | Yes | 1 to 64 characters | The skill's ID. Lowercase letters, numbers and single hyphens. Matches the folder. |
| `description` | Yes | 1 to 1,024 characters | What it does and when to use it. |
| `license` | No | none stated | Licensing for shared skills. |
| `compatibility` | No | 500 characters | Environment needs. Most skills don't need it. |
| `metadata` | No | none stated | Extra key-value notes. |
| `allowed-tools` | No | none stated | Pre-approved tools. Experimental. |

Source: [Agent Skills specification](https://agentskills.io/specification).

## What are the rules for the name field?

Use lowercase letters, numbers and hyphens only, up to 64 characters. No hyphen at the start or end, no double hyphens, and match the folder name exactly. `humanize-ai-drafts` works. `Humanize_AI Drafts` doesn't.

Claude adds two rules of its own: the name can't contain "anthropic" or "claude". So `claude-email-helper` will be refused in Claude, even though it is valid in the open spec.

## How do you write a description that triggers?

Say what the skill does, then say when to use it, in the words a person would actually type. The description is the only part the agent sees before deciding to load the skill. A vague one means the skill never fires.

| Won't trigger | Triggers |
|---|---|
| `Helps with writing.` | `Rewrites an AI-written draft so it reads like a specific person wrote it, keeping every fact and claim. Use when the user asks to humanize, de-AI, tighten or "make this sound like me" for a blog post, email, LinkedIn post or page copy.` |

Visual: A description that triggers vs one that doesn't

1. Before (Won't trigger): description: Helps with writing.
2. After (Triggers): description: Rewrites an AI-written draft… Use when the user asks to humanize, de-AI… or "make this sound like me".
Claude also bars XML tags in descriptions, so skip angle brackets there.

## What goes in the body?

Steps, an output format and rules, in that order, in plain sentences. Look at the example: "What to keep" says what's off limits, "What to change" is eight numbered steps, "Voice" says whose rules win, and "Output" fixes the shape of the answer. Numbered steps are easier to test than paragraphs.

Write for a smart colleague who has never seen your work. If a step needs a long reference (a 4-page style guide, a product list), move it to `references/` and link it.

## How do you check it?

Run the validator, then try three real inputs. The validator checks format, not quality. It will tell you the name is too long. It won't tell you the skill gives bad rewrites.

```
pip install skills-ref
agentskills validate ./humanize-ai-drafts
```

The spec text shows the command as `skills-ref validate`, but the package **lowob** installed on December 20, 2026 provides `agentskills`. If one name fails, try the other. The example on this page passed.

Then test with three inputs: one typical, one where the skill should do almost nothing (a draft that is already good), and one that tempts it to invent facts. In **lowob**'s run, the skill kept a two-fact draft short instead of padding it.

## Where do skills work today?

| Where | Status as of December 20, 2026 | Source |
|---|---|---|
| Claude apps (claude.ai) | Custom skills listed for Pro, Max, Ultra, Team and Enterprise with code execution on; the support article also lists Free, so treat Free as pre-built skills only until checked | [Claude docs](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview), [Claude support](https://support.claude.com/en/articles/12512180) |
| Claude Code | Reads skills from `.claude/skills/` and `~/.claude/skills/`; call one with `/skill-name` | [Claude Code docs](https://code.claude.com/docs/en/skills) |
| Claude API | Needs the code execution tool | [Claude docs](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview) |
| OpenAI API | Same format, uploaded as multipart form data or a ZIP (from a stored copy of the page) | [OpenAI docs](https://developers.openai.com/api/docs/guides/tools-skills) |
| ChatGPT | Has skills, described as reusable workflows; plans and menu paths not confirmed | [OpenAI Academy](https://openai.com/academy/skills) |

Custom skills don't sync across Claude surfaces. A skill uploaded to claude.ai isn't in the API or Claude Code. Install it in each place you use it.

One safety point: use skills only from sources you trust, and treat installing one like installing software. A skill is text that steers an agent, and it can tell the agent to run scripts.

## What we'd do

1. Pick one task you repeat weekly and write down the steps you follow.
2. Write the `description` first, with the words you'd type to ask for it.
3. Add steps, an output format and three rules, in that order.
4. Name the folder to match the `name`, then run the validator.
5. Test on three real inputs, including one that should barely change.
6. Install it in every app where you'll use it, because skills don't sync.

**lowob**'s own house-style rules (plain English, no hype words) are the seed of this skill's "What to change" list. For a mid-size team example, imagine a fictional 12-person firm called Quillmoor, where marketing gets AI first drafts from three people. They install the skill once and add the founder's voice sample under "Voice".

Want help building your first agent? **lowob** SYNAPSE engagements start from a fixed scope. [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### Do skills work outside Claude?

Yes. The format is an open standard that Anthropic released, and OpenAI's API documents the same format. ChatGPT describes skills too, though its plan details aren't confirmed.

### How long can a skill be?

Keep `SKILL.md` under 500 lines and move long reference text into files. The spec recommends under 5,000 tokens for the body.

### Will my skill sync from claude.ai to Claude Code?

No. Custom skills don't sync across Claude surfaces, so install it in each place.

### Is it safe to install skills from the internet?

Only from sources you trust. Read the file first, the same way you would before installing software.

## Sources

- [Agent Skills specification](https://agentskills.io/specification)
- [agentskills on GitHub](https://github.com/agentskills/agentskills)
- [Claude docs: Agent Skills overview](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview)
- [Claude support: skills](https://support.claude.com/en/articles/12512180)
- [Claude Code docs: skills](https://code.claude.com/docs/en/skills)
- [OpenAI API docs: skills](https://developers.openai.com/api/docs/guides/tools-skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- **lowob** test run and validator check, December 20, 2026

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [What Is an Agent Framework?](https://lowob.com/research/what-is-an-agent-framework/)
- [The First AI Agent Should Be Boring](https://lowob.com/research/the-first-ai-agent-should-be-boring/)
- [Claude Review (2027)](https://lowob.com/synapse/tools/claude/)
- [Claude Code Review (2027)](https://lowob.com/synapse/tools/claude-code/)
- [The Best AI Writing and Research Assistants for 2027](https://lowob.com/synapse/stack/writing-and-research-assistants/)
