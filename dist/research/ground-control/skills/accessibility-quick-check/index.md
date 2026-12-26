# Run an accessibility quick check

Source: https://lowob.com/research/ground-control/skills/accessibility-quick-check/
Publisher: lowob (https://lowob.com/)
Updated: 2026-12-23

> Summary: A free skill that checks a page's HTML for missing alt text, skipped headings, vague links, unlabeled fields and low contrast, with fixes.

**What it does:** Checks a page's HTML for the most common accessibility problems (missing alt text, skipped headings, vague links, unlabeled form fields, low contrast) and gives the fixed code.

groundcontrol by **lowob** BETA · Skills library · Site and web dev · **lowob** original · Version 1.0 · Checked December 20, 2026

**Works in:** Claude apps (web, desktop), Claude Code, Claude API (Agent Skills), ChatGPT (Project or custom GPT instructions), Other agent builders (any tool that takes a system prompt).

**A person approves:** None: the skill only reads and drafts.

It looks at seven things: images, headings, links and buttons, forms, contrast, page language, and controls that only work with a mouse. That's handy before a launch or when you're changing a template, but it's a quick check, so a clean result doesn't mean the page meets WCAG or any law.

## Want this? Copy this skill

**Which block do I copy?** Using Claude apps, Claude Code or the Claude API? Copy the SKILL.md block. Using ChatGPT or another chatbot? Use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a SKILL.md file with a name, a description and the instructions.

SKILL.md

```
---
name: accessibility-quick-check
description: "Runs a quick accessibility review of page HTML against common WCAG 2.2 AA issues: image alt text, heading order, link and button text, form labels, color contrast (computed when colors are given), language attribute and keyboard traps. Outputs issues with the fixed code. Not a full audit or a legal compliance certificate. Use for pre-launch checks, template reviews and quick fixes."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/accessibility-quick-check/
---
# Accessibility quick check

This is a quick check, not a full audit. Say so in the output. A full audit needs testing with a keyboard and a screen reader.

## Check these
1. **Images:** meaningful images have alt text that says what the image shows or does; decorative images have `alt=""`. Linked images describe the link destination.
2. **Headings:** one H1; levels don't skip (H2 to H4) for styling.
3. **Links and buttons:** text makes sense out of context. No "click here", "read more" alone, or icon-only buttons without an accessible name.
4. **Forms:** every input has a visible label tied to it (`<label for>`), placeholders aren't the only label, errors are described in text.
5. **Contrast:** if colors are given, compute the WCAG contrast ratio. Normal text needs 4.5:1; large text (24px, or 18.66px bold) needs 3:1. Show the ratio.
6. **Page language:** `<html lang="...">` is set.
7. **Keyboard:** flag anything that looks mouse-only (click handlers on divs, hover-only menus).

## Output
Table: issue / where / why it matters / fix. Then the corrected code snippets. End with: "Quick check only. Test with a keyboard and a screen reader before calling it done."
```

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

Paste-in version

```
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

# Accessibility quick check

This is a quick check, not a full audit. Say so in the output. A full audit needs testing with a keyboard and a screen reader.

## Check these
1. **Images:** meaningful images have alt text that says what the image shows or does; decorative images have `alt=""`. Linked images describe the link destination.
2. **Headings:** one H1; levels don't skip (H2 to H4) for styling.
3. **Links and buttons:** text makes sense out of context. No "click here", "read more" alone, or icon-only buttons without an accessible name.
4. **Forms:** every input has a visible label tied to it (`<label for>`), placeholders aren't the only label, errors are described in text.
5. **Contrast:** if colors are given, compute the WCAG contrast ratio. Normal text needs 4.5:1; large text (24px, or 18.66px bold) needs 3:1. Show the ratio.
6. **Page language:** `<html lang="...">` is set.
7. **Keyboard:** flag anything that looks mouse-only (click handlers on divs, hover-only menus).

## Output
Table: issue / where / why it matters / fix. Then the corrected code snippets. End with: "Quick check only. Test with a keyboard and a screen reader before calling it done."
```

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named accessibility-quick-check; Claude packages it for you to add. Or make a folder named accessibility-quick-check, save the text inside it as SKILL.md, zip the folder and upload it under Plugins (Add, then Upload). Custom skills need code execution turned on in Settings > Capabilities. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder ~/.claude/skills/accessibility-quick-check/ (for you) or .claude/skills/accessibility-quick-check/ (for one project) and save the text as SKILL.md inside it. Claude picks it when the task fits, or type /accessibility-quick-check to call it.
- Claude API: upload the skill folder through the Agent Skills endpoints and attach it to requests; skills in the API need the code execution tool. If you added it in the Claude apps, Claude Code 2.1.273 or later can load it when you sign in with the same account, but the API needs its own upload.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

Prompt to send

```
Quick-check this HTML. Body text color is #777777 on #ffffff, 16px.

<html>
<h1>Spring Sale</h1>
<h3>New arrivals</h3>
<img src="jacket.jpg">
<a href="/sale/">Click here</a>
<input type="email" placeholder="Email">
<div onclick="openMenu()">Menu</div>
</html>
```

## What you should see

Tested by **lowob** on December 20, 2026.

This is what came back when **lowob** followed the skill strictly on the short sample page below. Yours will be worded differently, but expect one row per issue, corrected code you can copy, and a reminder to test with a keyboard and a screen reader.

### Before: the sample input

Sample input

```
<html>
<h1>Spring Sale</h1>
<h3>New arrivals</h3>
<img src="jacket.jpg">
<a href="/sale/">Click here</a>
<input type="email" placeholder="Email">
<div onclick="openMenu()">Menu</div>
</html>
Text color #777777 on #ffffff, 16px.
```

### After: the skill’s output

Skill output

```
| Issue | Where | Why it matters | Fix |
|---|---|---|---|
| No page language | <html> | Screen readers may use the wrong pronunciation | <html lang="en"> |
| Skipped heading level | H1 then H3 | Heading list looks broken to screen reader users | Make "New arrivals" an H2 |
| Missing alt text | jacket.jpg | Screen readers may read the file name | Describe the image |
| Vague link text | "Click here" | Makes no sense when links are listed alone | Say where it goes |
| Placeholder as label | email input | Label disappears when typing; not reliably announced | Add a visible label |
| Mouse-only control | div onclick | Can't be reached or used by keyboard | Use a <button> |
| Low contrast | #777777 on #ffffff | 4.48:1, below 4.5:1 for normal text | Use #767676 (4.54:1) or darker |

Corrected code
<html lang="en">
<h1>Spring Sale</h1>
<h2>New arrivals</h2>
<img src="jacket.jpg" alt="[describe the jacket, e.g. green rain jacket with hood]">
<a href="/sale/">Shop the spring sale</a>
<label for="email">Email</label>
<input type="email" id="email" name="email" autocomplete="email">
<button type="button" onclick="openMenu()">Menu</button>
</html>

Quick check only. Test with a keyboard and a screen reader before calling it done.
```

**What changed and why:** The contrast ratios were computed with the WCAG formula, not estimated: #777777 misses 4.5:1 by a hair, and #767676 is the lightest gray that passes on white. The alt text is a placeholder because the image content wasn't given.

## Make it yours

- Add your brand colors, so it works out contrast for the palette you really use.
- Run it on each template and not on every page, because fixing the template fixes all the pages that use it.
- Add the quirks of your platform, for example 'my CMS adds empty headings in cards'.

## When it goes wrong

| What you see | What to do |
| --- | --- |
| It writes alt text guessing what the image shows. | Give it a one-line description of each image, or keep the placeholder and fill it in. |
| Contrast numbers look estimated. | Ask it to show the calculation, or check in a contrast checker. |
| Someone treats this as legal sign-off. | It isn't. If you need to show compliance, commission a full audit. |

## Can it find keyboard traps?

Not reliably. The skill's description mentions keyboard traps, but its steps only flag controls that look mouse-only, such as a click handler on a div. A trap shows up when somebody tabs through the live page, so do that yourself before you call it done.

## What should you paste in?

Paste the page's HTML along with the text color, the background color and the font size, since contrast is only worked out when you give it the colors. If your site builds its pages with JavaScript, copy the HTML from the browser's inspector, because the page source can leave most of it out. For newer WCAG 2.2 items such as target size, [**lowob**'s longer guide](https://lowob.com/research/agents/website-accessibility-check/) has a version with extra rules, which hasn't been run on this sample yet.

## Tools this skill uses

- **Claude**: [groundcontrol review](https://lowob.com/synapse/tools/claude/); [vendor site](https://claude.ai)
- **Claude Code**: [groundcontrol review](https://lowob.com/synapse/tools/claude-code/); [vendor site](https://claude.com/claude-code)
- **PageSpeed Insights**: [listed in the groundcontrol tool directory](https://lowob.com/research/ground-control/tools/?q=PageSpeed%20Insights); [vendor site](https://pagespeed.web.dev)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It reads and drafts only. It never sends, posts, pays or deletes anything.

## Related skills

- [Build a site change pack from live, with undo copies](https://lowob.com/research/ground-control/skills/site-change-pack-with-undo/): Before changing any page, saves an exact copy of what's live, makes the edits on separate copies, and hands a person one tidy pack: the new files, the undo files and a plain change list to approve.
- [Map broken URLs to redirects](https://lowob.com/research/ground-control/skills/redirect-map-for-broken-urls/): Matches old or broken URLs to the best current page, writes a redirect map in the format your host uses, and lists the URLs that should stay gone.
- [Triage a slow page](https://lowob.com/research/ground-control/skills/page-speed-triage/): Turns a PageSpeed Insights or Lighthouse report into a short, plain-English fix list: what matters, who fixes it, and what to do first.

## Record

| id | lowob/accessibility-quick-check |
| --- | --- |
| job | site-and-web-dev |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit “groundcontrol by **lowob**” with a link to this page. Every page here has a Markdown twin: [this page as Markdown](https://lowob.com/research/ground-control/skills/accessibility-quick-check/index.md).

## Want a team’s skills built, connected and kept up to date?

**lowob** SYNAPSE builds the skills, the connectors, the approval steps and the agents that use them.

[Book **lowob** SYNAPSE](https://lowob.com/contact/?source=groundcontrol-skills)
