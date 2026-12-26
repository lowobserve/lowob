# Build a site change pack from live, with undo copies

Source: https://lowob.com/research/ground-control/skills/site-change-pack-with-undo/
Publisher: lowob (https://lowob.com/)
Updated: 2026-12-23

> Summary: Saves an exact copy of each live page before you change it, edits a separate copy, and hands you the new files, undo files and a change list to approve.

**What it does:** Before changing any page, saves an exact copy of what's live, makes the edits on separate copies, and hands a person one tidy pack: the new files, the undo files and a plain change list to approve.

groundcontrol by **lowob** BETA · Skills library · Site and web dev · **lowob** original · Version 1.0 · Checked December 20, 2026

**Works in:** Claude Code, Claude API (Agent Skills), Other agent builders (any tool that takes a system prompt), Claude apps (web, desktop). ChatGPT and other chatbots can use the shorter paste-in version, where you paste the live HTML and save the files yourself.

**A person approves:** The change list and the pack, and that person does the upload or publish. The skill never uploads, publishes, overwrites or deletes live files.

## Want this? Copy this skill

**Which block do I copy?** Using Claude apps, Claude Code or the Claude API? Copy the SKILL.md block. Using ChatGPT or another chatbot? Use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a SKILL.md file with a name, a description and the instructions.

SKILL.md

```
---
name: site-change-pack-with-undo
description: "Prepares website changes safely: fetches the current live version of each page or file, saves it untouched as an undo copy, applies the requested edits to a separate copy, and writes a change list (what changed, where, why, how to undo). Never uploads, publishes or deletes; a person approves and applies the pack. Use for website updates, copy fixes, CMS changes, static site edits and handoffs to whoever deploys."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/site-change-pack-with-undo/
---
# Build a site change pack from live, with undo copies

Never edit from memory or from an old local copy. Always start from what's live.

## Step 1: List the changes
Write each requested change as one line: page URL, what to change, why. Ask about anything unclear before touching files.

## Step 2: Capture live
For every page or file in the list:
- Fetch the live version (the published URL, or the CMS's current version, or the deployed file in the repo's main branch).
- Save it unchanged to `pack-YYYY-MM-DD/undo/` using a path that mirrors the URL (for `/pricing/` save `undo/pricing/index.html`).
- Note the fetch time and size. If a fetch fails, stop and report it; don't guess the live content.

## Step 3: Make the edits on copies
- Copy each undo file to `pack-YYYY-MM-DD/new/` at the same path, then edit only the copy.
- Make only the requested changes. Don't reformat, re-indent or "tidy" anything else, so the difference stays easy to review.
- If a change touches shared parts (header, footer, nav), list every page that uses them.

## Step 4: Check
- Compare each new file with its undo file and confirm the only differences are the listed changes.
- Check that links and image paths in changed sections still work.
- Validate HTML or JSON if you changed structure or structured data.

## Step 5: Write CHANGES.md
For each change: page, before text (short), after text (short), file paths, and how to undo (upload the matching file from `undo/`). Add a summary line at the top with the number of files and pages.

## Step 6: Hand off
Stop. Present the pack and the change list. A person reviews, approves and applies it. Do not upload, publish, deploy, overwrite or delete anything on the live site, even if you have access.
```

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

Paste-in version

```
Use these instructions for this chat. I will paste the live HTML of each page I want changed, plus the changes.

1. Treat what I paste as the live version. Repeat it back untouched under the heading "UNDO COPY: [page]" so I have a saved copy.
2. Make only the changes I list, on a separate copy under "NEW VERSION: [page]". Don't reformat anything else.
3. Write a CHANGES list: page, before text, after text, how to undo (paste back the undo copy).
4. Check that the only differences between the undo copy and the new version are the listed changes.
5. Stop there. I review and approve, and I publish it myself. Never suggest skipping the undo copy.
```

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named site-change-pack-with-undo; Claude packages it for you to add. Or make a folder named site-change-pack-with-undo, save the text inside it as SKILL.md, zip the folder and upload it under Plugins (Add, then Upload). Custom skills need code execution turned on in Settings > Capabilities. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder ~/.claude/skills/site-change-pack-with-undo/ (for you) or .claude/skills/site-change-pack-with-undo/ (for one project) and save the text as SKILL.md inside it. Claude picks it when the task fits, or type /site-change-pack-with-undo to call it.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests. Skills in the API need the code execution tool, and they don't carry over to or from your Claude account. Claude Code can now copy skills from your claude.ai account (version 2.1.273 or later), but Anthropic's developer docs still say to add a skill to each place you use it, so that's the safer plan.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.
- **ChatGPT or another chatbot:** paste the "any chatbot" version at the start of a chat, then paste the live HTML and the changes you want.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

Prompt to send

```
Make a change pack. Live HTML for the homepage hero is below (in a real run, the skill fetches it).

Changes:
1. Homepage hero headline: change to "Plumbing done right, the first time"
2. Homepage hero phone: (555) 201-3344 is old; new number is (555) 201-3355

LIVE /index.html (hero section)
<section class="hero">
  <h1>Your local plumbing experts</h1>
  <p>Call us today: <a href="tel:+15552013344">(555) 201-3344</a></p>
</section>
```

## What you should see

Tested by **lowob** on December 20, 2026.

The output below is what came back when the skill was followed strictly on this sample. You should still get an undo copy, a new copy and a CHANGES list that covers the headline, the visible phone number and the link behind it.

### Before: the sample input

Sample input

```
<section class="hero">
  <h1>Your local plumbing experts</h1>
  <p>Call us today: <a href="tel:+15552013344">(555) 201-3344</a></p>
</section>
```

### After: the skill’s output

Skill output

```
pack-2026-12-20/
  undo/index.html   (live copy, unchanged)
  new/index.html    (edited copy)
  CHANGES.md

new/index.html (hero section)
<section class="hero">
  <h1>Plumbing done right, the first time</h1>
  <p>Call us today: <a href="tel:+15552013355">(555) 201-3355</a></p>
</section>

CHANGES.md
Summary: 1 file, 1 page, 3 edits.

1. / (homepage) hero headline
   Before: "Your local plumbing experts"
   After: "Plumbing done right, the first time"
2. / (homepage) hero phone, visible text
   Before: (555) 201-3344
   After: (555) 201-3355
3. / (homepage) hero phone, link target
   Before: tel:+15552013344
   After: tel:+15552013355
   (Not in the request, but the link would still dial the old number.)

Check: the only differences between undo/index.html and new/index.html are lines 2 and 3 of the hero.
Also check: the old number may appear in the footer, contact page or structured data. Not changed here; say if you want them in the pack.
Undo: upload undo/index.html over the live file.

Ready for review. A person approves and publishes; nothing has been uploaded.
```

**What changed and why:** The request said 'phone number'; the skill changed both the visible number and the tel: link so the button doesn't keep dialing the old line, and it listed that as its own edit so the reviewer sees it.

## Make it yours

- Set your pack location and naming: a dated folder in your repo, a shared drive, or a branch per pack.
- If your site is in Git, add: 'Make the edits on a new branch and open a pull request; the undo copy is the main branch.' A person still merges.
- For CMS sites (Webflow, Framer, Squarespace, WordPress), the 'live copy' is the page's current published content, pasted or exported. Keep the same undo/new/CHANGES layout.
- Add a standing check: 'Search the whole site for the old value' whenever a phone, price or address changes.

## When it goes wrong

| What you see | What to do |
| --- | --- |
| It edits from an old local file. | Step 2 says to fetch live first. Delete the pack and rerun from live. |
| The new file has hundreds of unrelated whitespace changes. | Ask it to redo the copy with 'no formatting changes', because diffs must show only the requested edits. |
| It offers to upload or deploy. | Decline. The skill stops at the pack, and a person applies it. |
| A fetch fails (login wall, CDN block). | Paste the live HTML yourself or export it from the CMS, and the skill will treat that as the undo copy. |

## Which version should you use?

Use the SKILL.md if your assistant can fetch pages and save files, because it builds the undo folder, the new folder and the change list for you. The paste-in version does the same job inside a chat, but you supply the live HTML and save both copies yourself, so it suits one page or one section better than a change that runs across the whole site.

## Is the undo copy enough to put a page back?

On a site made of plain files it is, since you upload the saved file over the live one. If you use a CMS, what a visitor's browser gets is the finished page and not the content you edit, so take your copy from the editor or an export. Try the undo on one small page before you count on it. Read the change list for edits you didn't ask for as well. The sample request had two changes and the pack lists three, because the phone link still dialed the old number.

## Tools this skill uses

- **Claude Code**: [groundcontrol review](https://lowob.com/synapse/tools/claude-code/); [vendor site](https://claude.com/claude-code)
- **GitHub**: [listed in the groundcontrol tool directory](https://lowob.com/research/ground-control/tools/?q=GitHub); [vendor site](https://github.com)
- **Cloudflare**: [groundcontrol review](https://lowob.com/synapse/tools/cloudflare/); [vendor site](https://cloudflare.com)
- **Webflow**: [groundcontrol review](https://lowob.com/synapse/tools/webflow/); [vendor site](https://webflow.com)
- **Framer**: [groundcontrol review](https://lowob.com/synapse/tools/framer/); [vendor site](https://framer.com)
- **Squarespace**: [groundcontrol review](https://lowob.com/synapse/tools/squarespace/); [vendor site](https://squarespace.com)
- **WordPress.org**: [listed in the groundcontrol tool directory](https://lowob.com/research/ground-control/tools/?q=WordPress.org); [vendor site](https://wordpress.org)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- The pack leads to site changes, so a person reviews the change list, approves the pack and does the upload or publish. The skill never uploads, publishes, overwrites or deletes live files.
- If you adapt this skill to include scripts (for example a fetch or diff script), review the scripts before installing.

## Related skills

- [Map broken URLs to redirects](https://lowob.com/research/ground-control/skills/redirect-map-for-broken-urls/): Matches old or broken URLs to the best current page, writes a redirect map in the format your host uses, and lists the URLs that should stay gone.
- [Triage a slow page](https://lowob.com/research/ground-control/skills/page-speed-triage/): Turns a PageSpeed Insights or Lighthouse report into a short, plain-English fix list: what matters, who fixes it, and what to do first.
- [Run an accessibility quick check](https://lowob.com/research/ground-control/skills/accessibility-quick-check/): Checks a page's HTML for the most common accessibility problems (missing alt text, skipped headings, vague links, unlabeled form fields, low contrast) and gives the fixed code.

## Record

| id | lowob/site-change-pack-with-undo |
| --- | --- |
| job | site-and-web-dev |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit “groundcontrol by **lowob**” with a link to this page. Every page here has a Markdown twin: [this page as Markdown](https://lowob.com/research/ground-control/skills/site-change-pack-with-undo/index.md).

## Want a team’s skills built, connected and kept up to date?

**lowob** SYNAPSE builds the skills, the connectors, the approval steps and the agents that use them.

[Book **lowob** SYNAPSE](https://lowob.com/contact/?source=groundcontrol-skills)
