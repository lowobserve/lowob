# Turn a prompt you keep pasting into a skill

Source: https://lowob.com/research/ground-control/skills/turn-a-prompt-into-a-skill/
Publisher: lowob (https://lowob.com/)
Updated: 2026-12-23

> Summary: Rewrites a prompt you keep pasting as a proper Agent Skill, with a valid name, a description that triggers, clear steps, an example and edge cases.

**What it does:** Takes the long prompt you paste into chats over and over and rewrites it as a proper Agent Skill: a valid name, a description that triggers at the right time, clear steps, an example and the edge cases.

groundcontrol by **lowob** BETA · Skills library · Agents and orchestration · **lowob** original · Version 1.0 · Checked December 20, 2026

**Works in:** Claude apps (web, desktop), Claude Code, Claude API (Agent Skills), ChatGPT (Project or custom GPT instructions), Other agent builders (any tool that takes a system prompt).

**A person approves:** Nothing to sign off, because the skill only reads and drafts.

## Want this? Copy this skill

**Which block do I copy?** Using Claude apps, Claude Code or the Claude API? Copy the SKILL.md block. Using ChatGPT or another chatbot? Use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a SKILL.md file with a name, a description and the instructions.

SKILL.md

```
---
name: turn-a-prompt-into-a-skill
description: "Converts a reusable prompt, checklist or set of instructions into an Agent Skills SKILL.md: a valid lowercase hyphenated name, a description under 1,024 characters that says what it does and when to use it, numbered steps, output format, rules, an example and edge cases, kept under 500 lines. Checks the name and description against the open spec. Use when creating skills for Claude, ChatGPT or other agents, or tidying a messy prompt library."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/turn-a-prompt-into-a-skill/
---
# Turn a prompt you keep pasting into a skill

## Step 1: Understand the prompt
What job does it do, what does it need as input, what does good output look like, what keeps going wrong when you use it?

## Step 2: Name and description
- **name:** lowercase letters, numbers and hyphens; 1 to 64 characters; no hyphen at the start or end; no double hyphens; it must match the skill's folder name. Avoid the words "claude" and "anthropic" (Claude reserves them).
- **description:** under 1,024 characters, no XML tags. Say what it does and when to use it, with the words a person would actually type ("Use when asked to...").

## Step 3: Body
- A short title.
- Numbered steps, one action each.
- Output format.
- Rules (what never to do), including approval steps if the skill touches sending, posting, paying or deleting.
- One short example of input and output.
- Edge cases.
Keep it under 500 lines; move long reference material into a separate file the skill points to.

## Step 4: Check
Validate the name against the rules in Step 2. Count the description's characters. Confirm the description says when to use it.

## Output
The full SKILL.md (frontmatter and body) and a one-line note on where to save it.
```

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

Paste-in version

```
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

# Turn a prompt you keep pasting into a skill

## Step 1: Understand the prompt
What job does it do, what does it need as input, what does good output look like, what keeps going wrong when you use it?

## Step 2: Name and description
- **name:** lowercase letters, numbers and hyphens; 1 to 64 characters; no hyphen at the start or end; no double hyphens; it must match the skill's folder name. Avoid the words "claude" and "anthropic" (Claude reserves them).
- **description:** under 1,024 characters, no XML tags. Say what it does and when to use it, with the words a person would actually type ("Use when asked to...").

## Step 3: Body
- A short title.
- Numbered steps, one action each.
- Output format.
- Rules (what never to do), including approval steps if the skill touches sending, posting, paying or deleting.
- One short example of input and output.
- Edge cases.
Keep it under 500 lines; move long reference material into a separate file the skill points to.

## Step 4: Check
Validate the name against the rules in Step 2. Count the description's characters. Confirm the description says when to use it.

## Output
The full SKILL.md (frontmatter and body) and a one-line note on where to save it.
```

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named turn-a-prompt-into-a-skill; Claude packages it for you to add. Or make a folder named turn-a-prompt-into-a-skill, save the text inside it as SKILL.md, zip the folder and upload it under Plugins (Add, then Upload). Custom skills need code execution turned on in Settings > Capabilities. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder ~/.claude/skills/turn-a-prompt-into-a-skill/ (for you) or .claude/skills/turn-a-prompt-into-a-skill/ (for one project) and save the text as SKILL.md inside it. Claude picks it when the task fits, or type /turn-a-prompt-into-a-skill to call it.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests. Skills in the API need the code execution tool, and they don't carry over to or from your Claude account. Claude Code can now copy skills from your claude.ai account (version 2.1.273 or later), but Anthropic's developer docs still say to add a skill to each place you use it, so that's the safer plan.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

Prompt to send

```
Turn my prompt into a skill:

"ok so I need you to look at this product description and make it better for our shopify store, keep it under 120 words, use bullets for features, don't make up specs, our tone is friendly not salesy, and give me a title too under 70 characters, and an SEO description"
```

## What you should see

Tested by **lowob** on December 20, 2026.

The output below is what came back when the skill was followed strictly on this sample. You should still get a valid name, a description that says when to use the skill, numbered steps, rules, an example and edge cases.

### Before: the sample input

Sample input

```
"ok so I need you to look at this product description and make it better for our shopify store, keep it under 120 words, use bullets for features, don't make up specs, our tone is friendly not salesy, and give me a title too under 70 characters, and an SEO description"
```

### After: the skill’s output

Skill output

```
---
name: shopify-product-description
description: Rewrites product descriptions for an online store: a product title under 70 characters, a friendly (not salesy) description under 120 words with features as bullets, and an SEO meta description, using only the specs provided. Use when asked to write, improve or rewrite a product description, product page copy or Shopify listing.
---
# Rewrite a product description

## Steps
1. Read the current description and any specs the user gives. List every spec; these are the only facts you may use.
2. Write a product title under 70 characters.
3. Write the description: one or two friendly sentences on who it's for and why, then features as bullets. Under 120 words total.
4. Write an SEO meta description under 155 characters.
5. Count the title, description words and meta characters.

## Output
Title (characters), description (word count), meta description (characters).

## Rules
- Never invent specs, materials, sizes or claims. If something is missing, write [missing: what].
- Friendly, not salesy: no "amazing", "must-have", exclamation marks.

## Example
Input: "Ceramic mug. 12 oz. Dishwasher safe. Matte glaze in sage."
Output title: "Sage Matte Ceramic Mug, 12 oz" (29)

## Edge cases
- No specs given: ask for them before writing.
- Several variants (colors, sizes): list them in one bullet.

Save as shopify-product-description/SKILL.md.
Checks: name is valid (lowercase, hyphens, 27 characters, matches the folder); description is 330 characters and says when to use it.
```

**What changed and why:** The name avoids the reserved words, and the description's 330 characters were counted and not estimated.

## Make it yours

- Run it over your saved prompts one by one to build a team skill library.
- Add your house sections (approval rules, tone card link) so every skill you make includes them.
- If you work in code, check the finished skill with [skills-ref](https://github.com/agentskills/agentskills/tree/main/skills-ref), the open spec's reference validator.

## When it goes wrong

| What you see | What to do |
| --- | --- |
| The description is vague ('Helps with products'). | Ask for the 'Use when...' sentence with real trigger words. |
| Name has capitals or spaces. | Ask it to recheck the name against the rules in Step 2. |
| The skill won't load, or the frontmatter shows an error. | Put double quotes around the whole description. A colon followed by a space breaks it otherwise. |
| Skill too long. | Move reference material into a separate file the skill links to, and keep the main file under 500 lines. |

## What do you need to fix in the sample before you save it?

Put double quotes around the description. It has a colon partway through ("for an online store: a product title"), and without quotes that breaks the YAML at the top of the file. A YAML parser rejected the sample's frontmatter as written when it was checked on December 23, 2026, and quoting the description clears that error. The skill's own checks cover the name and the length but not this, so look for it in every skill you make.

## Which prompts are worth turning into skills?

The ones you paste often, where the rules stay the same and only the material changes. The store prompt in the sample is a good candidate, since the word limit, the tone and the rule about made-up specs apply to every product. A question you'll ask once can stay a prompt. Read the result for rules you didn't write as well, because the sample came back with a 155-character limit on the SEO description that the original prompt never asked for.

## Tools this skill uses

- **Claude**: [groundcontrol review](https://lowob.com/synapse/tools/claude/); [vendor site](https://claude.ai)
- **Claude Code**: [groundcontrol review](https://lowob.com/synapse/tools/claude-code/); [vendor site](https://claude.com/claude-code)
- **ChatGPT**: [groundcontrol review](https://lowob.com/cortex/tools/chatgpt/); [vendor site](https://chatgpt.com)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It reads and drafts only. It never sends, posts, pays or deletes anything.

## Related skills

- [Write an agent brief](https://lowob.com/research/ground-control/skills/write-an-agent-brief/): Turns a job you do over and over into a clear brief for an AI agent: goal, trigger, tools with the least access needed, steps, where a person approves, what it hands back, and tests.
- [Turn a walkthrough into an SOP](https://lowob.com/research/ground-control/skills/write-an-sop/): Turns a rambling explanation, a screen-recording transcript or messy notes into a clean standard operating procedure: trigger, owner, numbered steps, checks and what to do when it goes wrong.
- [Cluster Search Console queries](https://lowob.com/research/ground-control/skills/cluster-search-console-queries/): Groups a Search Console query export into topic clusters, totals clicks and impressions for each, and says which page should own each cluster and what to do next.

## Record

| id | lowob/turn-a-prompt-into-a-skill |
| --- | --- |
| job | agents-and-orchestration |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit “groundcontrol by **lowob**” with a link to this page. Every page here has a Markdown twin: [this page as Markdown](https://lowob.com/research/ground-control/skills/turn-a-prompt-into-a-skill/index.md).

## Want a team’s skills built, connected and kept up to date?

**lowob** SYNAPSE builds the skills, the connectors, the approval steps and the agents that use them.

[Book **lowob** SYNAPSE](https://lowob.com/contact/?source=groundcontrol-skills)
