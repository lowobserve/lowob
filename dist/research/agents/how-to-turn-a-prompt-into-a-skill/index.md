# How to turn a prompt you already use into a skill

Source: https://lowob.com/research/agents/how-to-turn-a-prompt-into-a-skill/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: Copy a skill that converts any prompt you reuse into a valid SKILL.md, then see the real before and after and the five things a good conversion fixes.

**To turn a prompt into a skill, split it into a name, a description that says when to use it, numbered steps, an output format and rules, then save it as SKILL.md in a folder with the same name.** The skill below does that split for you, and when **lowob** ran it on a LinkedIn-ghostwriter prompt, the result passed the reference validator.

**IN SHORT:** If you paste the same prompt every week, a skill saves you the paste and makes the result more consistent. Keep the steps, the format and the rules, and drop the role-play line along with anything that only made sense for one past chat.

## Key facts

| Fact | Detail |
| --- | --- |
| `name` rule | 1 to 64 characters; lowercase letters, numbers and hyphens; no hyphen at the start or end; must match the folder name ([Agent Skills specification](https://agentskills.io/specification)) |
| `description` rule | 1 to 1,024 characters; says what the skill does and when to use it ([specification](https://agentskills.io/specification)) |
| Length | Keep `SKILL.md` under 500 lines ([specification](https://agentskills.io/specification)) |
| Validator | The converted skill passed `agentskills validate`, the command installed by `pip install skills-ref` (**lowob** check, December 20, 2026; the spec text calls it `skills-ref validate`) |
| Claude's own route | Claude's help center has an article titled "How to create a skill with Claude through conversation", which **lowob** hasn't read or tested ([Claude support](https://support.claude.com/en/articles/12599426)) |

## Copy the skill and try it

### Want this? Copy this skill

If there's a prompt you paste every week, this skill turns it into a valid SKILL.md, with a proper name, a description that triggers, steps, an output format and rules.

```
---
name: prompt-to-skill
description: Converts a prompt the user already reuses into a valid Agent Skills SKILL.md file with a name, a trigger-rich description, steps, an output format and rules. Use when the user pastes a prompt they use often and asks to turn it into a skill, or asks how to make a skill from a prompt.
---

# Turn a prompt into a skill

## Steps
1. Ask for the prompt if the user hasn't pasted it. Ask for one real example of input and the output they liked, if they have one.
2. Find the parts of the prompt: the job, the steps, the format of the answer, and the rules.
3. Write a `name`: lowercase letters, numbers and single hyphens, at most 64 characters, no hyphen at the start or end.
4. Write a `description` of at most 1,024 characters that says what the skill does **and** when to use it, with the words a user would actually type.
5. Write the body with these headings: the steps, the output format, the rules. Move any long reference text (style guides, product lists) to a note saying "put this in references/ and link it".
6. Remove anything that only made sense for one past conversation.

## Output
- The full SKILL.md in one code block, starting with `---`.
- The folder name to save it in (it must match `name`).
- One test message the user can send to check the skill triggers.

## Rules
- Keep the SKILL.md under 500 lines.
- Do not add steps the original prompt didn't have, except an output format if it had none.
```

### Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest route is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `prompt-to-skill`, ZIP the folder, and upload it under Plugins (Add, then Upload plugin), or Customize > Skills if your sidebar still shows Customize. This needs code execution switched on ([Claude support](https://support.claude.com/en/articles/12512180)). Menu names move, so check the current label.
- **Claude Code:** save it to `.claude/skills/prompt-to-skill/SKILL.md` in a project, or `~/.claude/skills/prompt-to-skill/SKILL.md` for every project. Then type `/prompt-to-skill` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI Academy](https://openai.com/academy/skills)). Which ChatGPT plans have skills is not confirmed as of December 20, 2026.
- **First message:** "Use prompt-to-skill on this prompt:" followed by a prompt you reuse.

### What you should see

Tested by **lowob** on December 20, 2026, using the template text exactly. Your output will differ in wording. **lowob** hasn't yet re-run it in each app. The output below then passed `agentskills validate`.

The input prompt:

```
You are an expert LinkedIn ghostwriter. Take my notes and write a LinkedIn post under 200 words, hook first line, no hashtags, end with a question. Use short paragraphs.
```

The output, a complete SKILL.md:

```
---
name: linkedin-post-from-notes
description: Turns rough notes into a LinkedIn post under 200 words with a strong first line, short paragraphs, no hashtags and a closing question. Use when the user pastes notes or bullet points and asks for a LinkedIn post, a LinkedIn draft or "turn this into a post".
---

# LinkedIn post from notes

## Steps
1. Read the notes. Find the one point worth a post.
2. Write a first line that states that point or a surprising fact from the notes. No question as the first line.
3. Write the body in short paragraphs of 1 to 2 sentences.
4. End with one question that invites a reply.

## Output format
The post only, ready to paste. Then one line: "Words: N".

## Rules
- Under 200 words.
- No hashtags.
- Use only facts that are in the notes.
```

Along with that it gave the folder name, `linkedin-post-from-notes`, and a test message: "Turn these notes into a LinkedIn post: …".

A few things changed. The "expert ghostwriter" line is gone, because it adds nothing a step doesn't. The skill also added a word-count line, a rule against opening with a question, and a rule the original prompt never had: "Use only facts that are in the notes." The converter's own rules only let it add an output format, so those two new rules went further than it was told to, which is a good reason to read the result before you accept it. **lowob** kept the facts rule because it protects the output.

![The real conversion. A before and after comparison, with the changes listed.](https://lowob.com/assets/agents/how-to-turn-a-prompt-into-a-skill-2.svg)

The conversion above.

Text version of this visual

1. Before (Prompt): You are an expert LinkedIn ghostwriter. Take my notes and write a LinkedIn post under 200 words…
2. After (Skill): name: linkedin-post-from-notes · description: …Use when the user pastes notes… · Steps 1 to 4 · Output · Rules

### Make it yours

1. **Step 1:** if you never have an example output to give it, delete "Ask for one real example".
2. **Step 5:** point the "move long reference text" rule at your team's shared style file.
3. **Rules:** add "Write the description in our team's words" and list those words.
4. **Tests:** if you want ready-made tests, add a step that also writes three test inputs. **lowob**'s [test-with-20-tasks guide](https://lowob.com/research/agents/how-to-test-an-agent-with-20-real-tasks/) shows how to use them.

### When it goes wrong

What usually goes wrong is a description that says only what the skill does and not when to use it, so it never triggers. The one-line fix is to tell the converter "Rewrite the description to start with what it does and include 'Use when…' with three phrases I'd actually type."

![Prompt in, skill out. Steps: Your reused prompt; Find job, steps, format, rules; Write name + description; SKILL.md; Validate + test 3 inputs.](https://lowob.com/assets/agents/how-to-turn-a-prompt-into-a-skill-1.svg)

The conversion.

Text version of this visual

1. Input: Your reused prompt
2. Agent step: Find job, steps, format, rules
3. Agent step: Write name + description
4. Output: SKILL.md
5. Person reviews: Validate + test 3 inputs

## How is a prompt different from a skill?

A prompt is one message you send, while a skill is a saved procedure the agent can load when a task matches. The content is similar, but a skill adds a name and a description so the agent can find it, and it asks you to separate steps, format and rules.

| Prompt part | Skill part |
| --- | --- |
| "You are an expert ghostwriter" | Dropped |
| "Write X under N words" | An output rule |
| "Take my notes and…" | A numbered step |
| "No hashtags, end with a question" | A rule and the last numbered step |
| Details from one past conversation | Dropped |
| (nothing) | A `description` with "Use when…" |

If you think of an agent as five parts (model, instructions, skills, tools, memory), a prompt maps onto only two of them. The steps and rules become instructions, and the packaged whole becomes a skill.

![Where each part of a prompt goes. The five parts of an agent and which ones are used here.](https://lowob.com/assets/agents/how-to-turn-a-prompt-into-a-skill-4.svg)

A prompt maps onto two of the five parts.

Text version of this visual

1. Model, not used
2. Instructions, used. Steps + rules
3. Skills, used. name + description + body
4. Tools, not used
5. Memory, not used

For a made-up example, picture a 12-person firm called Quillmoor. Its founder keeps a LinkedIn prompt in a notes app. The converter turns it into `linkedin-post-from-notes`, and now the whole marketing team can use it. A person reviews the generated skill before it's shared.

## What should you strip from a prompt, and what should you add?

There are five fixes worth making on almost any prompt, and they're **lowob**'s view and not a vendor rule.

1. **Role theater.** A line like "You are an expert…" adds little that a clear step doesn't.
2. **One-off context.** Something like "Like we discussed yesterday" means nothing next month.
3. **Missing triggers.** A prompt doesn't need a "use when" line, but a skill does, or the agent won't know when to load it.
4. **No output shape.** If the prompt never said what the answer should look like, add a format.
5. **No rules.** Limits you keep in your head ("never invent a quote") need to be written down.

Before automating its own news-roundup prompt, **lowob** converted it into a skill this way.

## How do you write a description that triggers?

Start with what the skill does, then add "Use when…" and three phrases you would really type. The description is the only text the agent sees before it decides to load the skill, so it carries the whole job of being found. Compare `Helps with writing` with the converted one above, which names notes, bullet points, a LinkedIn post and "turn this into a post".

## How do you test the converted skill?

Run the validator, then send three test messages. The validator only checks format, so it can tell you the name is legal but not that the post is any good.

```
pip install skills-ref
agentskills validate ./linkedin-post-from-notes
```

Start with the test message the converter gave you, using normal notes. Then try one with very thin notes, and one where the notes contain no real point. A good skill should stay short on the thin one and should refuse to invent facts on the last.

## When should you keep it as a prompt?

Keep it a prompt if you use it less than weekly, or if the steps change each time. A skill pays off when the steps stay the same, so if you're still changing them every run, settle them first.

![Should this prompt become a skill?. A decision tree that ends in a recommendation for each branch.](https://lowob.com/assets/agents/how-to-turn-a-prompt-into-a-skill-3.svg)

Not every prompt qualifies.

Text version of this visual

- Question: Used weekly or more?
- If yes: Question: Same steps each time?
- If yes: Answer: Make it a skill
- If no: Answer: Keep it as a prompt for now: Settle the steps first.
- If no: Answer: Keep it as a prompt

## What we'd do

1. List the prompts you paste at least once a week.
2. Out of those, pick the one whose steps never change.
3. Run it through `prompt-to-skill` and read the result line by line.
4. Check the `description` has a "Use when…" with phrases you'd type.
5. Save it in a folder named exactly like the `name`, then validate it.
6. Test three inputs, and then share it with the team.

Want help building your first agent? **lowob** SYNAPSE engagements start from a fixed scope. [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### Is every prompt worth turning into a skill?

No, only the ones you reuse at least weekly, with steps that stay the same.

### Can Claude make the skill for me?

Yes, the skill above does it. There's also a guided route in Claude's help center (see Key facts), which **lowob** hasn't read or tested.

### Does a converted skill work in ChatGPT?

The format is shared, since [OpenAI's API docs](https://developers.openai.com/api/docs/guides/tools-skills) describe the same Agent Skills format, but you should still test it there. It isn't confirmed which ChatGPT plans include skills as of December 20, 2026.

In this series · **lowob** AGENTS · Module 1: Building agents

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [How to write an AI agent's job description (with a skill that interviews you)](https://lowob.com/research/agents/how-to-write-an-agent-job-description/) Building agents
- [How to write agent instructions that hold up](https://lowob.com/research/agents/how-to-write-agent-instructions/) Building agents
- [How to write a skill (SKILL.md), with a working "humanize AI drafts" example](https://lowob.com/research/agents/how-to-write-a-skill/) Building agents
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

Is there a prompt-sized job here that your tools could take over, so you're not retyping anything? Pick one and bring it to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-how-to-turn-a-prompt-into-a-skill) Starts with a free one-hour consultation.

## Sources

- [Agent Skills specification](https://agentskills.io/specification)
- [Claude support: skills](https://support.claude.com/en/articles/12512180)
- [Claude Code docs: skills](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- **lowob** test run and validator check, December 20, 2026

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). How to turn a prompt you already use into a skill. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/how-to-turn-a-prompt-into-a-skill/](https://lowob.com/research/agents/how-to-turn-a-prompt-into-a-skill/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Corrected where the closing question goes in the prompt-to-skill table.
- December 23, 2026: Corrected the list of what the converter changed in the sample, and updated where to upload a skill in the Claude app.
- December 20, 2026: First published.
