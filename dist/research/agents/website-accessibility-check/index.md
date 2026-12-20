# How to run an accessibility check on your website with an agent

Source: https://lowob.com/research/agents/website-accessibility-check/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: A quick WCAG 2.2 AA check you can run with an AI: alt text, headings, labels, contrast and the new 2.2 rules. Free skill. Not a legal certificate.

<section id="answer">

**To check your site's accessibility with an agent, give it your page HTML and a WCAG 2.2 AA checklist, let it list the problems with fixes, and then test the page yourself with a keyboard and a screen reader, because automated checks find only part of the issues.** WCAG (the Web Content Accessibility Guidelines) is the standard most rules point to, and AA is the level most people aim for. The skill below is a quick check. It isn't a full audit and it isn't a legal certificate.

</section>

**IN SHORT:** An agent can read code and catch the common problems: missing alt text, skipped headings, unlabeled form fields, weak contrast. It can't tell you whether a screen reader user can finish your checkout. So the agent covers the first half, and a person with a keyboard covers the second.

## Key facts

| Fact | Detail |
|---|---|
| WCAG 2.2 | A W3C Recommendation dated December 12, 2024. It adds 9 success criteria (including Focus Not Obscured, Dragging Movements, Target Size (Minimum), Consistent Help, Redundant Entry and Accessible Authentication) and removes 4.1.1 Parsing ([W3C](https://www.w3.org/TR/WCAG22/)) |
| Target Size (Minimum) | 2.5.8 is listed as a Level AA criterion. The pixel size was not on the part of the page **lowob** read, so **lowob** isn't printing it ([W3C](https://www.w3.org/TR/WCAG22/)) |
| What automation finds | axe-core is an open-source rules engine (MPL-2.0) covering WCAG 2.0, 2.1 and 2.2. Its README says it finds on average 57% of WCAG issues automatically. That's the vendor's claim, from a copy read November 6, 2026 ([axe-core](https://github.com/dequelabs/axe-core)) |
| ADA Title II | ADA.gov's first-steps page, read December 20, 2026, gives April 26, 2027 for state and local governments with populations of 50,000 or more, and April 26, 2028 for smaller ones and special districts. The April 2026 interim final rule set those dates, one year later than before ([ADA.gov](https://www.ada.gov/resources/web-rule-first-steps/); [Federal Register, April 20, 2026](https://www.govinfo.gov/content/pkg/FR-2026-04-20/html/2026-07663.htm)). It doesn't cover private sites |
| European Accessibility Act | Its application dates and any microenterprise exemption are not confirmed as of December 20, 2026. The page **lowob** read lists e-commerce among covered services ([European Commission](https://commission.europa.eu/strategy-and-policy/policies/justice-and-fundamental-rights/disability/union-equality-strategy-rights-persons-disabilities-2021-2030/european-accessibility-act_en)) |
| **lowob**'s pilot | All 11 saved groundcontrol pages have a `lang` attribute and exactly one H1; none has an `img` tag, so there were no alt-text issues to find (**lowob** count, December 20, 2026) |

## The opening five

### Want this? Copy this skill

This skill reviews page HTML against the common WCAG 2.2 AA problems (alt text, headings, link names, form labels, contrast, language, keyboard) and returns fixes. It's a quick check, not a full audit and not a legal certificate. This is version 1.1 of the groundcontrol library's accessibility skill; the section "Added rules for this piece" covers what changed in WCAG 2.2.

````markdown
---
name: accessibility-quick-check
description: "Runs a quick accessibility review of page HTML against common WCAG 2.2 AA issues: image alt text, heading order, link and button text, form labels, color contrast (computed when colors are given), language attribute and keyboard traps. Outputs issues with the fixed code. Not a full audit or a legal compliance certificate. Use for pre-launch checks, template reviews and quick fixes."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.1"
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

## Added rules for this piece (WCAG 2.2)
- Say "WCAG 2.2 AA" at the top. 4.1.1 Parsing was removed in 2.2: do not report duplicate IDs or unclosed tags as WCAG failures (report them as code quality).
- Also check the nine criteria new in 2.2 that you can see in code: focus not obscured by a sticky header or banner (2.4.11); dragging movements have a click or tap alternative (2.5.7); target size (2.5.8: say "target size minimum, check the standard for the pixel size" until confirmed); help in the same place on every page (3.2.6); do not ask for the same information twice in one process (3.3.7); no sign-in step that depends on solving a puzzle or remembering text (3.3.8).
- Say how much an automated check can find. Deque says its engine finds on average 57% of WCAG issues, so a clean result is not a pass.
- Never claim legal compliance.
````

### Try it in 5 minutes

1. Add the skill using the steps below, or paste it into a new chat.
2. Send this prompt. It includes a short sample, so you can see the skill work before you use your own page.
3. Compare what you get with the result under "What you should see", then swap in your own HTML.

```text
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

- **Claude (claude.ai or desktop):** save the block as `SKILL.md` inside a folder named `accessibility-quick-check`, ZIP the folder, and upload it at Customize > Skills > + > "Upload a skill" ([Claude help](https://support.claude.com/en/articles/12512180)). This needs code execution turned on.
- **Claude Code:** save it to `.claude/skills/accessibility-quick-check/SKILL.md`, then type `/accessibility-quick-check` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input ([OpenAI Academy](https://openai.com/academy/skills)). Plan availability is not confirmed as of December 20, 2026.

### What you should see

Tested by **lowob** on December 20, 2026. The output below is what came back when the original library version (1.0) was followed strictly on this made-up sample. Version 1.1's added rules haven't been re-run on it yet, so expect the same shape plus the WCAG 2.2 checks. Your wording will differ.

```text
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

The contrast ratios come from the WCAG formula, not a guess. #777777 misses 4.5:1 by a hair, and #767676 is the lightest gray that passes on white. The alt text is a placeholder because nobody told the skill what the image shows.


### Make it yours

- Add your brand colors, so every check computes contrast for your real palette.
- Run it on each template, not each page. Fixing the template fixes every page that uses it.
- Add your platform's quirks, for example "our CMS adds empty headings in cards".
- Add the pages that matter most: home, pricing, sign-up and contact.
- If you serve US state or local government, the ADA Title II rule requires WCAG 2.1 AA from April 26, 2027 (populations of 50,000 or more). A 2.2 AA check covers it.

### When it goes wrong

| What you see | What to do |
|---|---|
| It writes alt text guessing what the image shows. | Give it a one-line description of each image, or keep the placeholder and fill it in. |
| Contrast numbers look estimated. | Ask it to show the calculation, or check in a contrast checker. |
| Someone treats this as legal sign-off. | It isn't. For compliance, commission a full audit. |
| It says the site "is WCAG compliant". | Added rule 4 says never. Only people testing with a keyboard and a screen reader can say that. |

## What can an automated check find, and what can't it?

It finds problems you can see in code, and it misses the rest. Deque, the maker of axe-core, says its engine finds on average 57% of WCAG issues automatically ([axe-core](https://github.com/dequelabs/axe-core)). That's a vendor claim, but the point stands: a clean result isn't a pass. The check can see a missing label. It can't tell whether your focus order makes sense or your error message helps.

Visual: A quick check finds the code problems; a person tests the rest

1. Input: Page HTML
2. Agent step: Check against WCAG 2.2 AA
3. Agent step: List problems with fixes
4. Person approves: A person reviews the fixes
5. Agent step: Keyboard and screen-reader test
6. Output: Fixed page

## What changed in WCAG 2.2?

Nine success criteria were added and one was removed. The removed one is 4.1.1 Parsing, so duplicate IDs and unclosed tags are now code quality issues, not WCAG failures ([W3C](https://www.w3.org/TR/WCAG22/)). The skill checks the new criteria it can see in code. **lowob**'s read on each:

| New in 2.2 | What to look for | Can an agent see it in code? |
|---|---|---|
| 2.4.11 Focus Not Obscured | A sticky header or banner covering the focused item | Partly: it can spot sticky elements, not test focus |
| 2.5.7 Dragging Movements | A click or tap alternative to dragging | Partly |
| 2.5.8 Target Size (Minimum) | Controls big enough to hit; pixel size not confirmed by **lowob** | Partly |
| 3.2.6 Consistent Help | Help in the same place on every page | Only across several pages |
| 3.3.7 Redundant Entry | Asking for the same information twice in one process | Partly |
| 3.3.8 Accessible Authentication | No sign-in step that depends on solving a puzzle or remembering text | Partly |

The remaining three of the nine aren't covered by the skill, so a person checks them.

## Who is legally covered?

It depends on who you are and where, and **lowob** can't say if a rule reaches you. This is general information, not legal advice. In the US, the ADA Title II web rule applies to state and local governments and requires WCAG 2.1 AA from April 26, 2027 for populations of 50,000 or more, and from April 26, 2028 for smaller ones and special districts ([ADA.gov](https://www.ada.gov/resources/web-rule-first-steps/)). It doesn't cover private sites. That page, read December 20, 2026, shows the dates after the April 2026 interim final rule moved them back a year. Dates can move, so check the current page. For the European Accessibility Act, **lowob** hasn't confirmed the application dates or any exemptions, so ask a specialist.

| Rule | Who | Dates | Status |
|---|---|---|---|
| ADA Title II web rule | US state and local governments | April 26, 2027 (50,000+) and April 26, 2028 (smaller) | ADA.gov first-steps page, read December 20, 2026 |
| European Accessibility Act | Not confirmed | Not confirmed | Not confirmed as of December 20, 2026 |

## How do you run the quick check on one page?

Paste the page's HTML (view source, not the inspector) and tell the skill the text and background colors. **lowob** hasn't run the skill on its own pages yet. A plain count of the 11 saved groundcontrol pages found a language attribute and exactly one H1 on all of them, and no images at all. That says nothing about contrast or forms. At Quillmoor, a made-up 12-person firm with a WordPress site, the marketing lead runs it each month and before each launch.

## What are the common five fixes?

Alt text, headings, labels, link text and contrast. Alt text describes what the image shows or does, and decorative images get an empty `alt=""`. Headings go in order without skipping levels for styling. Every input gets a visible label tied to it, not just a placeholder. Links say where they go. Normal text needs a 4.5:1 contrast ratio, and large text needs 3:1.

## What must a person test?

A person tests with a keyboard and a screen reader. Tab through the page: can you reach every control, see where you are and get out of every menu? Then listen to it. Quillmoor has a contractor do that once a year. The agent changes no page, a person approves each code fix, and a person signs off.

Visual: The agent reviews code; a person tests and signs off

1. Runs alone: Read page HTML: Read only
2. Runs alone: List issues and fixes: Text
3. Needs a person: Apply fixes: Developer
4. Needs a person: Manual keyboard and screen-reader test: Tester
5. Never: Claim legal compliance: Only a person can
6. Never: Edit the live site: Out of scope
7. Rule: Quick check only; people test.
The five parts: Claude reads the HTML, the instructions are the library skill plus the WCAG 2.2 rules, the tools are the page HTML in and, optionally, an axe-core run, and there's no memory.

Visual: The accessibility check is one skill and one file in

1. Model, used. Claude reads the HTML.
2. Instructions, used. Library skill plus WCAG 2.2 rules.
3. Skills, used. accessibility-quick-check v1.1.
4. Tools, used. Page HTML in; optional axe-core run.
5. Memory, not used

## What does a monthly routine look like?

Run the check on each template, apply the fixes through a change pack, and keep the dates. **lowob**'s own rule: every change is a change pack applied by a person. See [how to build a change pack with undo copies](https://lowob.com/research/agents/site-change-pack-with-undo/). The tools are free: axe-core is open source, and Lighthouse is free, plus tokens for the run. Neither is in groundcontrol yet, so **lowob** isn't printing prices for them. From groundcontrol by **lowob**, read December 20, 2026: Webflow is $15 a month billed yearly, Framer is $10 a month, WordPress.org is free and open source, Squarespace is from $19 a month billed annually ($25 monthly), Wix is from $17 a month billed yearly and Cloudflare is $5 a month minimum. See [Webflow](https://lowob.com/synapse/tools/webflow/), [Framer](https://lowob.com/synapse/tools/framer/), [SEO platforms and crawlers](https://lowob.com/synapse/stack/seo-platforms-and-crawlers/) and [making your site readable by AI agents](https://lowob.com/research/how-to-make-your-site-readable-by-ai-agents/).

## What we'd do

1. Pick your three most important templates: home, pricing and sign-up.
2. Run the skill on each, with your brand colors.
3. Fix the table's top five, through a change pack.
4. Have someone do a keyboard-only pass and a screen-reader pass.
5. Put it on the calendar for each month and before each launch.
6. Want an accessibility review process for your site? **lowob** SYNAPSE engagements start from a fixed scope. [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### Does a clean check mean we comply?

No. Deque says its engine finds on average 57% of WCAG issues, so manual testing is still needed.

### What is the ADA Title II rule?

It requires US state and local governments to meet WCAG 2.1 AA, from April 26, 2027 or 2028 depending on population, per ADA.gov. This is general information, not legal advice.

### Was 4.1.1 Parsing removed?

Yes, in WCAG 2.2.

## Sources

- [W3C: WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- [ADA.gov: web rule first steps](https://www.ada.gov/resources/web-rule-first-steps/)
- [European Commission: European Accessibility Act](https://commission.europa.eu/strategy-and-policy/policies/justice-and-fundamental-rights/disability/union-equality-strategy-rights-persons-disabilities-2021-2030/european-accessibility-act_en)
- [axe-core on GitHub](https://github.com/dequelabs/axe-core)
- [Agent Skills specification](https://agentskills.io/specification)
- [Claude help: skills](https://support.claude.com/en/articles/12512180) and [Claude Code: skills](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- groundcontrol by **lowob**, tool entries read December 20, 2026
- **lowob** pilot count on 11 saved groundcontrol pages, December 20, 2026

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [The Best SEO Tools for 2027](https://lowob.com/synapse/stack/seo-platforms-and-crawlers/)
- [How to Make Your Website Readable by AI Agents](https://lowob.com/research/how-to-make-your-site-readable-by-ai-agents/)
- [Microsoft Clarity Review (2027)](https://lowob.com/synapse/tools/microsoft-clarity/)
- [Webflow Review (2027)](https://lowob.com/synapse/tools/webflow/)
- [Framer Review (2027)](https://lowob.com/synapse/tools/framer/)
