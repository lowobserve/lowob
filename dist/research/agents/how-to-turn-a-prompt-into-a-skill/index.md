# How to turn a prompt you already use into a skill

Source: https://lowob.com/research/agents/how-to-turn-a-prompt-into-a-skill/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: Copy a skill that converts any prompt you reuse into a valid SKILL.md, then see the real before and after and the five things a good conversion fixes.

<section id="answer">

**To turn a prompt into a skill, split it into a name, a description that says when to use it, numbered steps, an output format and rules, then save it as SKILL.md in a folder with the same name.** The skill below does that split for you. **lowob** ran it on a real LinkedIn-ghostwriter prompt, and the result passed the reference validator.

</section>

**IN SHORT:** If you paste the same prompt every week, a skill saves you the paste and makes the result more consistent. Keep the steps, the format and the rules. Drop the role-play line and anything that only made sense for one past chat.

## Key facts

| Fact | Detail |
|---|---|
| `name` rule | 1 to 64 characters; lowercase letters, numbers and hyphens; no hyphen at the start or end; must match the folder name ([Agent Skills specification](https://agentskills.io/specification)) |
| `description` rule | 1 to 1,024 characters; says what the skill does and when to use it ([specification](https://agentskills.io/specification)) |
| Length | Keep `SKILL.md` under 500 lines ([specification](https://agentskills.io/specification)) |
| Validator | The converted skill passed `agentskills validate`, the command installed by `pip install skills-ref` (**lowob** check, December 20, 2026; the spec text calls it `skills-ref validate`) |
| Claude's own route | Claude's help center has an article titled "How to create a skill with Claude through conversation"; **lowob** saw its title in search results and did not read it ([Claude support](https://support.claude.com/en/articles/12599426)) |

## The opening five

### Want this? Copy this skill

Got a prompt you paste every week? This skill turns it into a valid SKILL.md, with a proper name, a description that triggers, steps, an output format and rules.

````markdown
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
````

### Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest route is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `prompt-to-skill`, ZIP the folder, and upload it under Customize > Skills > + > "Upload a skill". This needs code execution switched on ([Claude support](https://support.claude.com/en/articles/12512180)). Menu names move, so check the current label.
- **Claude Code:** save it to `.claude/skills/prompt-to-skill/SKILL.md` in a project, or `~/.claude/skills/prompt-to-skill/SKILL.md` for every project. Then type `/prompt-to-skill` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI Academy](https://openai.com/academy/skills)). Which ChatGPT plans have skills is not confirmed as of December 20, 2026.
- **First message:** "Use prompt-to-skill on this prompt:" followed by a prompt you reuse.

### What you should see

Tested by **lowob** on December 20, 2026, using the template text exactly. Your output will differ in wording. **lowob** hasn't yet re-run it in each app. The output below then passed `agentskills validate`.

The input prompt:

```text
You are an expert LinkedIn ghostwriter. Take my notes and write a LinkedIn post under 200 words, hook first line, no hashtags, end with a question. Use short paragraphs.
```

The output, a complete SKILL.md:

````markdown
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
````

It also gave the folder name, `linkedin-post-from-notes`, and a test message: "Turn these notes into a LinkedIn post: …".

Two things changed. First, the "expert ghostwriter" line is gone, because it adds nothing a step doesn't. Second, the skill added one rule the original prompt never had: "Use only facts that are in the notes." That is the one thing it added, and it's a judgment call. The converter's rules allow adding an output format, not a new rule, so read the result before you accept it. **lowob** kept it because it protects the output.

Visual: The real conversion

1. Before (Prompt): You are an expert LinkedIn ghostwriter. Take my notes and write a LinkedIn post under 200 words…
2. After (Skill): name: linkedin-post-from-notes · description: …Use when the user pastes notes… · Steps 1 to 4 · Output · Rules
### Make it yours

1. **Step 1:** if you never have an example output, delete "Ask for one real example".
2. **Step 5:** point the "move long reference text" rule at your team's shared style file.
3. **Rules:** add "Write the description in our team's words" and list those words.
4. **Tests:** add a step that also writes three test inputs, if you want ready-made tests. **lowob**'s [test-with-20-tasks guide](https://lowob.com/research/agents/how-to-test-an-agent-with-20-real-tasks/) shows how to use them.

### When it goes wrong

The usual failure is a description that says only what the skill does and not when to use it, so it never triggers. The one-line fix: tell the converter "Rewrite the description to start with what it does and include 'Use when…' with three phrases I'd actually type."

## How is a prompt different from a skill?

A prompt is one message you send. A skill is a saved procedure the agent can load when a task matches. The content is similar, but a skill adds a name and a description so the agent can find it, and it asks you to separate steps, format and rules.

| Prompt part | Skill part |
|---|---|
| "You are an expert ghostwriter" | Dropped |
| "Write X under N words" | An output rule |
| "Take my notes and…" | A numbered step |
| "No hashtags, end with a question" | Output format and rules |
| Details from one past conversation | Dropped |
| (nothing) | A `description` with "Use when…" |

A prompt maps onto only two of the five parts of an agent (model, instructions, skills, tools, memory): the steps and rules become instructions, and the packaged whole becomes a skill.

Visual: Where each part of a prompt goes

1. Model, not used
2. Instructions, used. Steps + rules
3. Skills, used. name + description + body
4. Tools, not used
5. Memory, not used
For a made-up example, picture a 12-person firm called Quillmoor. Its founder keeps a LinkedIn prompt in a notes app. The converter turns it into `linkedin-post-from-notes`, and now the whole marketing team can use it. A person reviews the generated skill before it's shared.

## What should you strip from a prompt, and what should you add?

Five fixes are worth making on almost any prompt. They are **lowob**'s view, not a vendor rule.

1. **Role theater.** "You are an expert…" adds little that a clear step doesn't.
2. **One-off context.** "Like we discussed yesterday" means nothing next month.
3. **Missing triggers.** A prompt doesn't need a "use when" line. A skill does, or it never loads.
4. **No output shape.** If the prompt never said what the answer should look like, add a format.
5. **No rules.** Limits you keep in your head ("never invent a quote") need to be written down.

**lowob** converted its own news-roundup prompt into a skill this way before automating it.

## How do you write a description that triggers?

Start with what the skill does, then add "Use when…" and three phrases you would really type. The description is the only text the agent sees before it decides to load the skill, so it carries the whole job of being found. Compare `Helps with writing` with the converted one above, which names notes, bullet points, a LinkedIn post and "turn this into a post".

## How do you test the converted skill?

Run the validator, then send the test message the converter gave you, plus two more. The validator checks format only. It tells you the name is legal, not that the post is any good.

```
pip install skills-ref
agentskills validate ./linkedin-post-from-notes
```

Then try three inputs: a normal one, one with very thin notes, and one where the notes contain no real point. A good skill should stay short on the thin one, and should refuse to invent facts on the last.

## When should you keep it as a prompt?

Keep it a prompt if you use it less than weekly, or if the steps change each time. A skill pays off when the steps stay the same. If you're still changing the steps every run, settle them first.

Visual: Should this prompt become a skill?

- Question: Used weekly or more?
-   If yes: Question: Same steps each time?
-     If yes: Answer: Make it a skill
-     If no: Answer: Keep it as a prompt for now: Settle the steps first.
-   If no: Answer: Keep it as a prompt

## What we'd do

1. List the prompts you paste more than once a week.
2. Pick the one whose steps never change.
3. Run it through `prompt-to-skill` and read the result line by line.
4. Check the `description` has a "Use when…" with phrases you'd type.
5. Save it in a folder named exactly like the `name`, then validate it.
6. Test three inputs, then share it with the team.

Want help building your first agent? **lowob** SYNAPSE engagements start from a fixed scope. [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### Is every prompt worth turning into a skill?

No. Only ones you reuse at least weekly, with steps that stay the same.

### Can Claude make the skill for me?

Yes, the skill above does it. Claude's help center also has a guided route (see Key facts), which **lowob** hasn't read or tested.

### Does a converted skill work in ChatGPT?

The format is shared, since OpenAI documents the same Agent Skills format, but test it there. Which ChatGPT plans include skills isn't confirmed as of December 20, 2026.

## Sources

- [Agent Skills specification](https://agentskills.io/specification)
- [Claude support: skills](https://support.claude.com/en/articles/12512180)
- [Claude Code docs: skills](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- **lowob** test run and validator check, December 20, 2026

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [The First AI Agent Should Be Boring](https://lowob.com/research/the-first-ai-agent-should-be-boring/)
- [Claude Review (2027)](https://lowob.com/synapse/tools/claude/)
- [The Best AI Writing and Research Assistants for 2027](https://lowob.com/synapse/stack/writing-and-research-assistants/)
- [What AI Agents Can Do: A Task Directory for Commercial Teams](https://lowob.com/research/what-ai-agents-can-do-task-directory/)
