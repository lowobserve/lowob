# How to write video and podcast scripts from your articles with AI

Source: https://lowob.com/research/agents/write-video-and-podcast-scripts/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Distribution

> Summary: Copy a skill that turns an article into a spoken script: a hook, short lines, a beat table with timing and a list of claims to check before you record.

**To write a video or podcast script from an article, open with the result or the question, write sentences a person can say in one breath, lay them out in timed beats and list every claim to check before you record. The skill below does all four, uses only facts from your source, and never publishes or uploads anything.**

**IN SHORT:** A script is different from an article read aloud. It's short spoken lines in a few beats, with a time estimate and a list of every number the speaker should double-check before the camera or mic goes on.

## Key facts

| Fact | Detail |
| --- | --- |
| What a skill is | A folder holding a `SKILL.md` file, plus optional folders for scripts and references ([Agent Skills spec](https://agentskills.io/specification)) |
| How to install this one | claude.ai: ZIP the folder and upload it under Plugins, or Customize > Skills on the older menu ([Claude help](https://support.claude.com/en/articles/12512180)). Claude Code: `.claude/skills/<name>/SKILL.md` or `~/.claude/skills/<name>/SKILL.md` ([Claude Code docs](https://code.claude.com/docs/en/skills)). ChatGPT describes skills as reusable workflows ([OpenAI Academy](https://openai.com/academy/skills)); which plans include them is not confirmed as of December 20, 2026 |
| Shorts length | YouTube Shorts can be up to 3 minutes long ([YouTube help](https://support.google.com/youtube/answer/10059070)) |
| Disclosure on YouTube | YouTube asks creators to disclose realistic altered or synthetic content. Using generative AI to create or improve a script, outline, title or thumbnail is exempt. The page **lowob** read carried no date, so recheck it ([YouTube help](https://support.google.com/youtube/answer/14328491)) |
| Telling audiences how it was made | Google suggests telling readers how content was created, and asks whether AI use is clear to visitors ([Google: AI content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content), [Google Search Central](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)) |
| Scaled content | Google's spam policy targets many pages made mainly to manipulate rankings, not one script per article ([Google: spam policies](https://developers.google.com/search/docs/essentials/spam-policies)) |
| Speaking pace | The skill assumes about 150 spoken words a minute. That's **lowob**'s rule of thumb, not a sourced fact. Time your own speaker |
| Prices (groundcontrol) | Claude: $20 a month, or $17 on annual billing ($200). ChatGPT Go: $8 a month ([Claude](https://lowob.com/synapse/tools/claude/), [ChatGPT](https://lowob.com/cortex/tools/chatgpt/)). Descript: $24 a person a month, $16 annual ([Descript](https://lowob.com/synapse/tools/descript/)). ElevenLabs: $6 a month ([ElevenLabs](https://lowob.com/synapse/tools/elevenlabs/)). Opus Clip: $15 a month on Starter, or $174 a year on Pro ([Opus Clip](https://lowob.com/synapse/tools/opus-clip/)). HeyGen: $29 a month, $24 annual ([HeyGen](https://lowob.com/synapse/tools/heygen/)). Synthesia: from $19 a month, $14 billed yearly ([Synthesia](https://lowob.com/synapse/tools/synthesia/)). Riverside: listed at $35 a month on groundcontrol, not confirmed on Riverside's own page ([groundcontrol tools](https://lowob.com/research/ground-control/tools/)) |
| Cost to run | A chat plan covers the script. Audio and video tools add their own prices |

## Want this? Copy this skill

If you want a spoken script from an article, this is the skill to copy. It writes a hook, short sentences you can say in one breath, a beat table with timing, on-screen text or sound cues, and a "check before recording" list of every claim the speaker should verify. It's a new skill from **lowob**, and it passed the reference validator (agentskills validate) on December 20, 2026.

```
---
name: write-video-podcast-script
description: "Turns an article, notes or an outline into a spoken script for a short video or a podcast segment: a hook in the first line, short spoken sentences, a timing estimate, on-screen text or sound cues, and a closing action. Uses only facts from the source and marks anything a speaker must verify. Use when asked to write a video script, a YouTube or Shorts script, a podcast segment or a talking-head outline from existing content."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
---
# Write a video or podcast script

## Input
1. The source (article, notes or outline).
2. Format: short video (under 60 seconds), long video (3 to 8 minutes) or podcast segment.
3. The speaker's name and role, and the one thing the listener should do at the end.

## Rules
- Spoken English. Sentences a person can say in one breath. Contractions are fine.
- Hook in the first line: the result or the question, not a greeting.
- One idea per beat. A short video has 3 beats. A long video or segment has up to 6.
- Use only facts in the source. Put numbers in words the way a person would say them ("about a third", not "33.3 percent") only when the source is exact; otherwise read the figure as written.
- Time estimate: about 150 spoken words a minute. Show the word count and the estimate.

## Output (a table)
Beat / seconds / spoken line / on-screen text or sound cue (video: text and visuals; podcast: sound cues and pauses).
Then:
1. Word count and estimated length.
2. "Check before recording": every number, name and claim the speaker should verify.
3. Disclosure note: if the video uses a realistic AI voice, AI avatar or edited footage of a real person, remind the user to check the platform's disclosure rules.
Do not publish or upload anything.
```

## Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `write-video-podcast-script`, ZIP the folder, and upload it under Plugins (Add, then "Upload plugin"), or at Customize > Skills > + > Create skill > "Upload a skill" if your sidebar still shows that. This needs code execution turned on. Menu names move, so check Claude's current help article.
- **Claude Code:** save it to `.claude/skills/write-video-podcast-script/SKILL.md` in a project, or `~/.claude/skills/write-video-podcast-script/SKILL.md` for every project. Then type `/write-video-podcast-script`.
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered. **lowob** hasn't confirmed which ChatGPT plans include skills as of December 20, 2026, so check OpenAI's [Skills in ChatGPT](https://help.openai.com/en/articles/20001066-skills-in-chatgpt) article.
- **First message:** Paste the article, then: "Write a short video script. Speaker: [name, role]. Action: [what viewers should do]."

## What you should see

**lowob** ran this once, on December 20, 2026, following the skill text exactly. The source is one sentence of Google's Gmail sender rules, and the format is a short video, spoken by Sam, a head of marketing. Your output will differ in wording.

*Input:* Source: "Gmail's rules for senders of more than 5,000 messages a day: SPF, DKIM and DMARC set up; one-click unsubscribe on marketing mail; spam rate under 0.30%." Format: short video. Speaker: Sam, head of marketing. Action: check your sender setup.

*Output:*

```
| Beat | Seconds | Spoken line | On-screen text |
|---|---|---|---|
| 1 Hook | 0 to 6 | "Three Gmail rules to check if you send more than five thousand emails a day." | "5,000+ a day" |
| 2 Rules | 6 to 16 | "Set up SPF, DKIM and DMARC. Add one-click unsubscribe to marketing mail. And keep your spam rate under point three percent." | Three-line checklist |
| 3 Action | 16 to 20 | "Check your sender setup this week." | "Check your setup" |

Word count: 41 words. Spoken length: about 16 seconds at 150 words a minute; the beat timings leave room for pauses and on-screen text.
Check before recording: the 5,000 figure and the three rules against Google's sender page; the page states requirements, not penalties, so the script claims none.
Disclosure: if you use an AI voice or avatar for realistic speech, check the platform's disclosure rule.
```

The sample says 41 words, but a recount gives 42, and at 150 words a minute that's about 17 seconds. It's a small miss and a good reason to count for yourself. The first draft of the hook said senders "can get blocked", and the skill took that line out because the source states no penalty.

![A real before and after for this skill.](https://lowob.com/assets/agents/write-video-and-podcast-scripts-3.svg)

From a paragraph to timed spoken beats

Text version of this visual

1. Before (Article): A written article paragraph with long sentences.
2. After (Script (real run)): Three spoken beats with a hook, timing and on-screen text.
3. Change: Split into short spoken lines
4. Change: Added timing
5. Change: Removed a penalty claim the source didn't make

## Make it yours

1. Set your speaking pace (the skill uses about 150 words a minute).
2. Add a standard intro or sign-off line.
3. For a podcast segment, ask for sound cues and pauses instead of on-screen text.
4. The `description`: add the formats you use, such as "Shorts" or "LinkedIn video".

## When it goes wrong

The usual failure is a script that sounds like a written article read aloud, and the one-line fix is to say: "Rewrite every line so one person can say it in one breath. Split any line over 20 words."

## How is a script different from an article?

A reader can go back and reread, but a listener can't. So a script uses spoken English, with short sentences, contractions, one idea per beat, and a first line that gives the result or asks the question instead of greeting people. Numbers get read the way a person would say them, but only when the source is exact. Otherwise the figure is read as written.

## What is a beat table?

A beat table lays the script out one idea at a time, with timing and a cue for each. A short video gets three beats. A long video or podcast segment gets up to six.

| Beat | Seconds | Spoken line | On-screen text |
| --- | --- | --- | --- |
| Hook | 0 to 6 | The result or the question | One short phrase |
| Body | 6 to 16 | The one idea, in a breath | A checklist or a number |
| Action | 16 to 20 | What to do next | A call to action |

For a podcast segment, the last column becomes sound cues and pauses.

![The skill scripts it and lists what to check; you record](https://lowob.com/assets/agents/write-video-and-podcast-scripts-1.svg)

The skill scripts it and lists what to check; you record

Text version of this visual

1. Input: Article + speaker + action
2. Agent step: Write the hook
3. Agent step: Beat table with timing
4. Agent step: List claims to check
5. Person approves: You check and record
6. Output: Script ready to record

## How long should a short video be?

Under 60 seconds is the skill's default for a short video, and 3 to 8 minutes for a long one. YouTube Shorts themselves can run up to 3 minutes, so the thing that limits you is your viewer's patience and not the platform. At 150 words a minute, 60 seconds is about 150 words, though that pace is **lowob**'s rule of thumb and hasn't been timed against a real speaker yet. At Quillmoor, a made-up 12-person company, the founder records a 45-second video each week from the latest article's script, which comes to about 110 words.

## How do you check facts before recording?

Each script ends with a "check before recording" list of every number, name and claim the speaker should verify against the source. In the sample, it listed the 5,000 figure and the three rules, and noted that the page states requirements and not penalties, so the script claims none. It's better still to only script from articles that have been fact-checked first.

## When do you need to disclose AI?

It depends on the platform, and the rules move. YouTube asks creators to [disclose altered or synthetic content that looks realistic](https://support.google.com/youtube/answer/14328491), and repeatedly skipping it can bring a manual label, removal or suspension from its Partner Program. It exempts using generative AI to write or improve a script, outline, title or thumbnail. The skill reminds you to check the disclosure rule whenever the video uses a realistic AI voice, an AI avatar or edited footage of a real person. Never create content that imitates a real person without their consent.

## Which tools turn scripts into audio or video?

Tools such as ElevenLabs (voice), HeyGen and Synthesia (avatars), Descript and Riverside (recording and editing) and Opus Clip (clipping) pick up where the script ends. Prices are in the table above, and **lowob**'s stack pages cover the field: [video generation and avatars](https://lowob.com/synapse/stack/video-generation-and-avatars/), [voice, music and podcast](https://lowob.com/synapse/stack/voice-music-and-podcast/) and [editing, clipping and presentations](https://lowob.com/synapse/stack/editing-clipping-and-presentations/). These haven't been tested against each other, so no winner is named.

![The five parts of this agent and which ones it uses.](https://lowob.com/assets/agents/write-video-and-podcast-scripts-2.svg)

The five parts of this agent

Text version of this visual

1. Model, used. A chat model writes the script.
2. Instructions, used. Speaker, format, action.
3. Skills, used. write-video-podcast-script
4. Tools, not used
5. Memory, not used

## How do you reuse one script across formats?

You change the beats and keep the facts as they are. A 20-second video script can become a longer segment by adding beats, up to six, and a podcast version swaps on-screen text for sound cues and pauses. The same article can also feed a week of social posts, so see [turn one article into five posts](https://lowob.com/research/agents/repurpose-one-article-into-five-posts/).

## Where does a person step in?

A person reviews the script and the check list, then records, or approves any AI voice or avatar. Nothing is published or uploaded by the agent.

![What the agent does alone, what a person approves, and what it never does.](https://lowob.com/assets/agents/write-video-and-podcast-scripts-4.svg)

The skill writes the script; a person records or approves

Text version of this visual

1. Runs alone: Write the script: Drafts only
2. Needs a person: Record or approve a voice or avatar: Speaker
3. Needs a person: Disclose AI use where required: Publisher
4. Never: Publish a video: Public
5. Rule: A person is on camera or approves who is.

## What lowob would do

1. Pick one fact-checked article and decide the one action you want viewers or listeners to take.
2. Run the skill for a short video first.
3. Read the script aloud with a stopwatch. Compare the time to the estimate and note your own pace.
4. Verify everything on the check list against the source.
5. Record, review, and publish it yourself.

If you'd like a content routine that goes from article to script to clip, [book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse). Engagements start from a fixed scope.

## Common questions

### How long can a YouTube Short be?

Up to 3 minutes.

### Do I have to disclose AI use on YouTube?

For realistic altered or synthetic content, yes. Using AI to write a script or outline is exempt. The page **lowob** read carried no date, so check the current rule.

### Can AI record it?

Tools can generate voices or avatars, and **lowob**'s stack pages list them. A person approves what is published.

### How many words per minute?

The skill assumes about 150. Time your own speaker.

In this series · **lowob** AGENTS · Module 2: Content skills

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [How to humanize AI drafts without changing the facts](https://lowob.com/research/agents/humanize-ai-drafts/) Content skills
- [How to make AI write in your brand voice (voice card + skill)](https://lowob.com/research/agents/write-in-your-brand-voice/) Content skills
- [How to research with AI and get citations you can check](https://lowob.com/research/agents/research-with-citations/) Content skills
- [How to write a content brief with AI (copy this skill)](https://lowob.com/research/agents/write-a-content-brief/) Content skills
- [How to outline an article from search data (copy this skill)](https://lowob.com/research/agents/outline-from-search-data/) Content skills
- [How to draft long-form content with AI, one section at a time](https://lowob.com/research/agents/draft-long-form-in-sections/) Content skills
- [How to tighten a draft with AI (and keep every fact)](https://lowob.com/research/agents/edit-and-tighten-a-draft/) Content skills
- [How to fact-check an AI draft against your sources](https://lowob.com/research/agents/fact-check-a-draft-against-sources/) Content skills
- [How to turn one article into five social posts with AI](https://lowob.com/research/agents/repurpose-one-article-into-five-posts/) Content skills
- [How to write a newsletter from your notes with AI](https://lowob.com/research/agents/write-the-newsletter/) Content skills
- [How to make charts from a draft with AI (without inventing data)](https://lowob.com/research/agents/make-charts-and-visuals-from-a-draft/) Content skills

## Next move

Turn your latest fact-checked article into a short video script and read it aloud with a stopwatch before you plan any recording. If it runs long or still sounds like an article, bring the script to a call, along with the one thing you want viewers to do.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-write-video-and-podcast-scripts) Starts with a free one-hour consultation.

## Sources

- [Agent Skills specification](https://agentskills.io/specification)
- [Claude help: upload a skill](https://support.claude.com/en/articles/12512180)
- [Claude Code docs: skills](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- [YouTube help: Shorts](https://support.google.com/youtube/answer/10059070)
- [YouTube help: disclosing altered or synthetic content](https://support.google.com/youtube/answer/14328491)
- [Google: using generative AI content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content)
- [Google: creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- [Google: spam policies](https://developers.google.com/search/docs/essentials/spam-policies)
- [**lowob**: Claude](https://lowob.com/synapse/tools/claude/)
- [**lowob**: ChatGPT](https://lowob.com/cortex/tools/chatgpt/)
- [**lowob**: Descript](https://lowob.com/synapse/tools/descript/)
- [**lowob**: ElevenLabs](https://lowob.com/synapse/tools/elevenlabs/)
- [**lowob**: Opus Clip](https://lowob.com/synapse/tools/opus-clip/)
- [**lowob**: HeyGen](https://lowob.com/synapse/tools/heygen/)
- [**lowob**: Synthesia](https://lowob.com/synapse/tools/synthesia/)
- [**lowob**: groundcontrol tools](https://lowob.com/research/ground-control/tools/)
- [**lowob**: video generation and avatars](https://lowob.com/synapse/stack/video-generation-and-avatars/)
- [**lowob**: voice, music and podcast](https://lowob.com/synapse/stack/voice-music-and-podcast/)
- [**lowob**: editing, clipping and presentations](https://lowob.com/synapse/stack/editing-clipping-and-presentations/)
- [**lowob**: creator, podcast, community events 2027](https://lowob.com/research/creator-podcast-community-events-2027/)

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). How to write video and podcast scripts from your articles with AI. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/write-video-and-podcast-scripts/](https://lowob.com/research/agents/write-video-and-podcast-scripts/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Corrected the sample's word count, added Opus Clip's annual plan, and updated where Claude's skill upload sits.
- December 20, 2026: First published.
