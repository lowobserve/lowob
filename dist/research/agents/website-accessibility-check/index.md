# How to run an accessibility check on your website with an agent

Source: https://lowob.com/research/agents/website-accessibility-check/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: A quick WCAG 2.2 AA check you can run with an AI: alt text, headings, labels, contrast and the new 2.2 rules. Free skill. Not a legal certificate.

**To check your site's accessibility with an agent, give it your page HTML and a WCAG 2.2 AA checklist, let it list the problems with fixes, and then test the page yourself with a keyboard and a screen reader, because automated checks find only part of the issues.** WCAG (the Web Content Accessibility Guidelines) is the standard most rules point to, and AA is the level most people aim for. The skill below is a quick check, which isn't the same as a full audit or a legal certificate.

**IN SHORT:** An agent can read code and catch the common problems, like missing alt text, skipped headings, unlabeled form fields and weak contrast, but it can't tell you whether a screen reader user can finish your checkout. So the agent covers the first half, and a person with a keyboard covers the second.

## Key facts

| Fact | Detail |
| --- | --- |
| WCAG 2.2 | A W3C Recommendation dated December 12, 2024. It adds 9 success criteria (including Focus Not Obscured, Dragging Movements, Target Size (Minimum), Consistent Help, Redundant Entry and Accessible Authentication) and removes 4.1.1 Parsing ([W3C](https://www.w3.org/TR/WCAG22/)) |
| Target Size (Minimum) | 2.5.8 is listed as a Level AA criterion. Targets must be at least 24 by 24 CSS pixels, with exceptions such as enough spacing ([W3C](https://www.w3.org/TR/WCAG22/)) |
| What automation finds | axe-core is an open-source rules engine (MPL-2.0) covering WCAG 2.0, 2.1 and 2.2. Its README says it finds on average 57% of WCAG issues automatically. That's the vendor's claim, from a copy read November 6, 2026 ([axe-core](https://github.com/dequelabs/axe-core)) |
| ADA Title II | ADA.gov's first-steps page, read December 23, 2026, gives April 26, 2027 for state and local governments with populations of 50,000 or more, and April 26, 2028 for smaller ones and special districts. The April 2026 interim final rule set those dates, one year later than before ([ADA.gov](https://www.ada.gov/resources/web-rule-first-steps/); [Federal Register, April 20, 2026](https://www.govinfo.gov/content/pkg/FR-2026-04-20/html/2026-07663.htm)). It doesn't cover private sites |
| European Accessibility Act | Applies to covered products and services placed on the market after June 28, 2025, including online shops. Service businesses with fewer than 10 employees and under €2 million in turnover are exempt, per the EU's business site ([Your Europe](https://europa.eu/youreurope/business/selling-in-eu/selling-goods-services/accessibility/index_en.htm), [European Commission](https://commission.europa.eu/strategy-and-policy/policies/justice-and-fundamental-rights/disability/union-equality-strategy-rights-persons-disabilities-2021-2030/european-accessibility-act_en)) |
| **lowob**'s pilot | All 11 saved groundcontrol pages have a `lang` attribute and exactly one H1; none has an `img` tag, so there were no alt-text issues to find (**lowob** count, December 20, 2026) |

## The quick check skill

### Want this? Copy this skill

This skill reviews page HTML against the common WCAG 2.2 AA problems (alt text, headings, link names, form labels, contrast, language, keyboard) and returns fixes. It's a quick check, not a full audit and not a legal certificate. This is version 1.1 of the groundcontrol library's accessibility skill; the section "Added rules for this piece" covers what changed in WCAG 2.2.

```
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
- Also check these six of the nine criteria new in 2.2: focus not obscured by a sticky header or banner (2.4.11); dragging movements have a click or tap alternative (2.5.7); target size (2.5.8: say "target size minimum, check the standard for the pixel size" until confirmed); help in the same place on every page (3.2.6); do not ask for the same information twice in one process (3.3.7); no sign-in step that depends on solving a puzzle or remembering text (3.3.8).
- Say how much an automated check can find. Deque says its engine finds on average 57% of WCAG issues, so a clean result is not a pass.
- Never claim legal compliance.
```

### Try it in 5 minutes

1. Add the skill using the steps below, or paste it into a new chat.
2. Send this prompt. It includes a short sample, so you can see the skill work before you use your own page.
3. Compare what you get with the result under "What you should see", then swap in your own HTML.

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

- **Claude (claude.ai or desktop):** save the block as `SKILL.md` inside a folder named `accessibility-quick-check`, ZIP the folder, and upload it under Plugins (Add, then "Upload plugin"), or at Customize > Skills > + > Create skill > "Upload a skill" if your sidebar still shows Customize ([Claude help](https://support.claude.com/en/articles/12512180)). This needs code execution turned on.
- **Claude Code:** save it to `.claude/skills/accessibility-quick-check/SKILL.md`, then type `/accessibility-quick-check` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input ([OpenAI Academy](https://openai.com/academy/skills)). Plan availability is not confirmed as of December 20, 2026.

### What you should see

Tested by **lowob** on December 20, 2026. The output below is what came back when the original library version (1.0) was followed strictly on this made-up sample. Version 1.1's added rules haven't been re-run on it yet, so expect the same shape plus the WCAG 2.2 checks. Your wording will differ.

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

The contrast ratios come from the WCAG formula, not a guess. #777777 misses 4.5:1 by a hair, and #767676 is the lightest gray that passes on white. The alt text is a placeholder because nobody told the skill what the image shows.

### Make it yours

- Add your brand colors, so every check computes contrast for your real palette.
- Run it on each template, not each page. Fixing the template fixes every page that uses it.
- Add your platform's quirks, for example "our CMS adds empty headings in cards".
- Add the pages that matter most: home, pricing, sign-up and contact.
- Give it the target size number. The skill text still says to check the standard for the pixel size, so tell it the WCAG 2.2 minimum is 24 by 24 CSS pixels, with exceptions such as enough spacing.
- If you serve US state or local government, the ADA Title II rule requires WCAG 2.1 AA from April 26, 2027 (populations of 50,000 or more). This quick check covers only part of that standard, so it doesn't show you comply.

### When it goes wrong

| What you see | What to do |
| --- | --- |
| It writes alt text guessing what the image shows. | Give it a one-line description of each image, or keep the placeholder and fill it in. |
| Contrast numbers look estimated. | Ask it to show the calculation, or check in a contrast checker. |
| Someone treats this as legal sign-off. | It isn't. For compliance, commission a full audit. |
| It says the site "is WCAG compliant". | Added rule 4 says never. That takes a full audit, with people testing by keyboard and screen reader. |

## What can an automated check find, and what can't it?

An automated check can find problems that show up in code, and it misses the rest. Deque, the maker of axe-core, says its engine finds on average 57% of WCAG issues automatically ([axe-core](https://github.com/dequelabs/axe-core)). That's a vendor claim, but either way a clean result isn't a pass. The check can see a missing label, but it can't tell whether your focus order makes sense or your error message helps.

![A quick check finds the code problems; a person tests the rest. Steps: Page HTML; Check against WCAG 2.2 AA; List problems with fixes; A person reviews the fixes; Keyboard and screen-reader test; Fixed page.](https://lowob.com/assets/agents/website-accessibility-check-1.svg)

Two halves: automated and human.

Text version of this visual

1. Input: Page HTML
2. Agent step: Check against WCAG 2.2 AA
3. Agent step: List problems with fixes
4. Person approves: A person reviews the fixes
5. Agent step: Keyboard and screen-reader test
6. Output: Fixed page

## What changed in WCAG 2.2?

Nine success criteria were added and one was removed. The removed one is 4.1.1 Parsing, so duplicate IDs and unclosed tags are now code quality issues, not WCAG failures ([W3C](https://www.w3.org/TR/WCAG22/)). The skill checks the new criteria it can see in code. **lowob**'s read on each:

| New in 2.2 | What to look for | Can an agent see it in code? |
| --- | --- | --- |
| 2.4.11 Focus Not Obscured | A sticky header or banner covering the focused item | Partly: it can spot sticky elements, not test focus |
| 2.5.7 Dragging Movements | A click or tap alternative to dragging | Partly |
| 2.5.8 Target Size (Minimum) | Targets at least 24 by **24 CSS pixels, with exceptions** | Partly |
| 3.2.6 Consistent Help | Help in the same place on every page | Only across several pages |
| 3.3.7 Redundant Entry | Asking for the same information twice in one process | Partly |
| 3.3.8 Accessible Authentication | No sign-in step that depends on solving a puzzle or remembering text | Partly |

The remaining three of the nine (2.4.12, 2.4.13 and 3.3.9) are Level AAA, the strictest level, so they sit outside an AA check and the skill doesn't cover them ([W3C](https://www.w3.org/TR/WCAG22/)).

## Who is legally covered?

It depends on who you are and where, and **lowob** can't say if a rule reaches you. This is general information, not legal advice. In the US, the ADA Title II web rule applies to state and local governments and requires WCAG 2.1 AA from April 26, 2027 for populations of 50,000 or more, and from April 26, 2028 for smaller ones and special districts ([ADA.gov](https://www.ada.gov/resources/web-rule-first-steps/)). It doesn't cover private sites. That page, read December 23, 2026, shows the dates after the April 2026 interim final rule moved them back a year. Dates can move, so check the current page.

In the EU, the European Accessibility Act covers products and services placed on the market after June 28, 2025. The EU's business site says service businesses with fewer than 10 employees and under €2 million in turnover are exempt ([Your Europe](https://europa.eu/youreurope/business/selling-in-eu/selling-goods-services/accessibility/index_en.htm)). The exemption is for services and not for products, and the directive itself sets the exact test, so ask a specialist how it applies to you.

| Rule | Who | Dates | Status |
| --- | --- | --- | --- |
| ADA Title II web rule | US state and local governments | April 26, 2027 (50,000+) and April 26, 2028 (smaller) | ADA.gov first-steps page, read December 23, 2026 |
| European Accessibility Act | Covered products and services, including e-commerce; small service firms exempt | Since June 28, 2025 | [Your Europe](https://europa.eu/youreurope/business/selling-in-eu/selling-goods-services/accessibility/index_en.htm), from a copy dated October 30, 2026 |

## How do you run the quick check on one page?

Paste the page's HTML (view source, not the inspector) and tell the skill the text and background colors. **lowob** hasn't run the skill on its own pages yet. A plain count of the 11 saved groundcontrol pages found a language attribute and exactly one H1 on all of them, and no images at all. That says nothing about contrast or forms. At Quillmoor, a made-up 12-person firm with a WordPress site, the marketing lead runs it each month and before each launch.

## What are the common five fixes?

Alt text, headings, labels, link text and contrast. Alt text describes what the image shows or does, and decorative images get an empty `alt=""`. Headings go in order without skipping levels for styling. Every input gets a visible label tied to it, not just a placeholder. Links say where they go. Normal text needs a 4.5:1 contrast ratio, and large text needs 3:1.

## What must a person test?

A person tests with a keyboard and a screen reader. Tab through the page and check that you can reach every control, see where you are and get out of every menu, and then listen to it. Quillmoor has a contractor do that once a year. The agent doesn't change any page, and a person approves each code fix and signs off.

![The agent reviews code; a person tests and signs off. What runs alone, what needs a person, and what is never done.](https://lowob.com/assets/agents/website-accessibility-check-4.svg)

The skill ends with that line.

Text version of this visual

1. Runs alone: Read page HTML: Read only
2. Runs alone: List issues and fixes: Text
3. Needs a person: Apply fixes: Developer
4. Needs a person: Manual keyboard and screen-reader test: Tester
5. Never: Claim legal compliance: Only a person can
6. Never: Edit the live site: Out of scope
7. Rule: Quick check only; people test.

The five parts: Claude reads the HTML, the instructions are the library skill plus the WCAG 2.2 rules, the tools are the page HTML in and, optionally, an axe-core run, and there's no memory.

![The accessibility check is one skill and one file in. The five parts of an agent and which ones are used here.](https://lowob.com/assets/agents/website-accessibility-check-2.svg)

The accessibility check is one skill and one file in

Text version of this visual

1. Model, used. Claude reads the HTML.
2. Instructions, used. Library skill plus WCAG 2.2 rules.
3. Skills, used. accessibility-quick-check v1.1.
4. Tools, used. Page HTML in; optional axe-core run.
5. Memory, not used

## What does a monthly routine look like?

A monthly routine means running the check on each template, applying the fixes through a change pack and keeping the dates. **lowob**'s own rule is that a person applies every change, and you can see [how to build a change pack with undo copies](https://lowob.com/research/agents/site-change-pack-with-undo/). It doesn't cost much, since axe-core and Lighthouse are free and what you pay for is the AI you run the skill in. How you edit a template depends on your platform, so see [Webflow](https://lowob.com/synapse/tools/webflow/), [Framer](https://lowob.com/synapse/tools/framer/), [SEO platforms and crawlers](https://lowob.com/synapse/stack/seo-platforms-and-crawlers/) and [making your site readable by AI agents](https://lowob.com/research/how-to-make-your-site-readable-by-ai-agents/).

## What we'd do

1. Pick your three most important templates: home, pricing and sign-up.
2. Run the skill on each, with your brand colors.
3. Fix the common five (alt text, headings, labels, link text and contrast) through a change pack.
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

In this series · **lowob** AGENTS · Module 4: Site management and web

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [How to build a website change pack from live, with undo copies](https://lowob.com/research/agents/site-change-pack-with-undo/) Site management and web
- [How to deploy a website through GitHub and Cloudflare Pages with an agent](https://lowob.com/research/agents/deploy-github-cloudflare-pages/) Site management and web
- [How to check links and watch for 404s with an agent](https://lowob.com/research/agents/link-checker-and-404-watch/) Site management and web
- [How to recheck your data on a schedule: the groundcontrol recheck, step by step](https://lowob.com/research/agents/scheduled-data-rechecks/) Site management and web
- [How to get a weekly analytics report written for you](https://lowob.com/research/agents/weekly-analytics-report-agent/) Site management and web
- [How to route website form leads to the right person with an agent](https://lowob.com/research/agents/website-forms-and-lead-routing/) Site management and web
- [How to check and fix page speed with an agent](https://lowob.com/research/agents/page-speed-check/) Site management and web
- [How to tidy up your website images and assets with an agent](https://lowob.com/research/agents/image-and-asset-tidy-up/) Site management and web
- [How to watch your website for downtime and unexpected changes](https://lowob.com/research/agents/website-uptime-and-change-alerts/) Site management and web

## Next move

Put your mouse away and try to get through your sign-up page with only the keyboard, because a clean automated check can't tell you whether that works. Note every place you got stuck and bring the list to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-website-accessibility-check) Starts with a free one-hour consultation.

## Sources

- [W3C: WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- [ADA.gov: web rule first steps](https://www.ada.gov/resources/web-rule-first-steps/)
- [European Commission: European Accessibility Act](https://commission.europa.eu/strategy-and-policy/policies/justice-and-fundamental-rights/disability/union-equality-strategy-rights-persons-disabilities-2021-2030/european-accessibility-act_en)
- [Your Europe: accessibility of products and services](https://europa.eu/youreurope/business/selling-in-eu/selling-goods-services/accessibility/index_en.htm)
- [axe-core on GitHub](https://github.com/dequelabs/axe-core)
- [Agent Skills specification](https://agentskills.io/specification)
- [Claude help: skills](https://support.claude.com/en/articles/12512180) and [Claude Code: skills](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- **lowob** pilot count on 11 saved groundcontrol pages, December 20, 2026

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). How to run an accessibility check on your website with an agent. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/website-accessibility-check/](https://lowob.com/research/agents/website-accessibility-check/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added the target size to give the skill, and removed website builder prices that had nothing to do with the routine.
- December 23, 2026: Added the Create skill step to the older menu path for uploading a skill to Claude.
- December 23, 2026: Confirmed the European Accessibility Act's start date and small-business exemption, rechecked the ADA dates, and explained which new WCAG 2.2 criteria fall outside an AA check.
- December 20, 2026: First published.
