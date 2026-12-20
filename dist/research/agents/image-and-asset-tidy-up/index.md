# How to tidy up your website images and assets with an agent

Source: https://lowob.com/research/agents/image-and-asset-tidy-up/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Growth

> Summary: Find oversized, duplicate, unused and badly loaded images and get a fix plan, without the agent deleting anything. Free skill and a tested sample.

<section id="answer">

**To tidy up your website images, list every image with its size, dimensions, page and alt text, give the list to an agent with a size budget, and approve the fix plan it returns: resize, convert, add dimensions, fix alt text and remove unused files. The agent only audits. A person converts, renames and deletes, from a backup.**

</section>

**IN SHORT:** Images are where a page gets heavy, and old sites collect files nobody uses. An agent can check a file list against a budget, spot lazy-loading mistakes and flag duplicates in minutes. It should never convert or delete anything itself, because "unused" only means no page links to the file.

## Want this? Copy this skill

This skill audits your images and asset files from a file list or page HTML and returns a fix plan: files over budget, formats that could be smaller, missing size attributes, wrongly lazy-loaded images, weak alt text, duplicates and files nothing uses. It never converts, renames or deletes anything.

```markdown
---
name: image-asset-audit
description: "Audits a website's images and asset files from a file list or page HTML: flags oversized files, formats that could be smaller, missing width and height, missing or weak alt text, lazy-loading mistakes on above-the-fold images, duplicates and files nothing links to. Writes a fix plan and draft alt text for a person to approve. Never converts, renames or deletes files. Use for page-weight clean-ups and before a redesign."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
---
# Audit images and assets

## Budgets (edit these)
- Any single image: flag over 200 KB.
- A hero or first image: flag over 150 KB.
- Total image weight per page: flag over 1 MB.

## Check each image
1. **Size:** file size against the budgets above. Say how many KB over.
2. **Format:** photos can usually be WebP or AVIF; flat graphics and logos can be SVG. Suggest a format, never convert it.
3. **Dimensions:** the file's pixel width against the largest width it is shown at. Flag a file more than 2x wider than needed.
4. **width and height attributes:** missing means the page can jump while it loads.
5. **Loading:** the first image on the page, or any image visible without scrolling, must not be lazy-loaded. Images lower down should be.
6. **Alt text:** missing, "image", a file name, or longer than 125 characters is a flag. Decorative images should have an empty alt. Draft alt text only from what you are told or can see; mark it [check].
7. **Unused or duplicate:** files no page references, and files with the same name or size in two folders.

## Output
Table: file / page / problem / suggested fix / KB over budget (or the full file size if unused or a duplicate). Then totals: files checked, files flagged, KB over budget or removable. Rank by KB. Do not estimate savings from a conversion you have not run.
End: "Nothing has been converted, renamed or deleted. A person approves each change."
```

## Try it in 5 minutes

**Install it once.** In the Claude app, save the block as `SKILL.md` inside a folder named `image-asset-audit`, ZIP the folder and upload it at Customize > Skills > + > "Upload a skill" (code execution needs to be on; see [Anthropic's skills article](https://support.claude.com/en/articles/12512180)). In Claude Code, save it to `.claude/skills/image-asset-audit/SKILL.md` for one project or `~/.claude/skills/image-asset-audit/SKILL.md` for all projects, then type `/image-asset-audit` ([Claude Code docs](https://code.claude.com/docs/en/skills)). In ChatGPT, paste the block with your input, or ask it to build you a skill from the text ([OpenAI](https://openai.com/academy/skills)). Which plans can add custom skills isn't confirmed for every app, so check yours.

For your first message, send "Audit these image files" and paste the sample below (file, page, size, pixel width, shown width, format, size attributes, position, loading, alt). Then swap in your own list.

```text
hero.jpg    | / | 640 KB | 3200 px wide, shown 1200 | jpg | no width/height | first image | lazy-loaded | alt "image"
team.png    | /about/ | 310 KB | 1600 px, shown 800 | png | has width/height | below the fold | lazy | alt "The team at the 2026 offsite"
chart-q3.jpg| /research/q3/ | 180 KB | 1200 px, shown 1200 | jpg | no width/height | below the fold | lazy | alt "chart-q3.jpg"
logo.svg    | / | 6 KB | svg | has width/height | header | eager | alt "" (decorative)
old-banner.png | referenced by no page | 420 KB
/assets/old/team.png | referenced by no page | 310 KB | same name and size as team.png
```

## What you should see

Tested by **lowob** on December 20, 2026, following the skill text exactly. Your wording will differ. The shape shouldn't.

```text
File | Problem | Suggested fix | KB over budget / removable
hero.jpg | 640 KB (budget 150 for a hero); 2.7x wider than shown; no width/height; lazy-loaded above the fold; alt is "image" | Resize to about 1200 px, try WebP, add width/height, remove lazy loading, write real alt text [check] | 490
old-banner.png | Not used by any page | Candidate to remove after a person checks | 420 (full file)
/assets/old/team.png | Duplicate of team.png, unused | Candidate to remove | 310 (full file)
team.png | 310 KB (budget 200); a photo as PNG | Try WebP | 110
chart-q3.jpg | No width/height; alt is a file name | Add attributes; alt like "Bar chart of Q3 signups" [check] | 0
logo.svg | none | none | 0

Totals: 6 files checked, 5 flagged. 600 KB over budget on files in use (hero 490, team 110); 730 KB removable if confirmed unused (banner 420, duplicate 310).
Nothing has been converted, renamed or deleted. A person approves each change.
```

It ranked the problems by kilobytes, refused to promise a saving from a conversion it hadn't run, and left the decorative logo alone. The totals add up: the hero (490) and the team photo (110) make 600 KB over budget on files in use, and the old banner (420) and the duplicate (310) make 730 KB removable if a person confirms nothing uses them.

## Make it yours

1. **Budgets.** Set your own KB limits for any image, for the hero image and for total weight per page.
2. **Formats.** Name the formats your host and CMS support. Check before you ask for AVIF.
3. **Alt text.** Decide who writes it. The skill only drafts, and marks every draft `[check]`.
4. **Inputs.** Feed it a folder listing from your repo plus a crawl of the page HTML, so it can see which files pages actually use.

## When it goes wrong

- **It suggests deleting a file a page does use.** "Unused" only means no page HTML references it. Check CSS, emails and PDFs before removing anything.
- **It lazy-loads the first image.** Rule 5 forbids it, and the check flags it.
- **It promises a size saving.** The skill reports KB over budget, not a saving. Convert one file and measure.

## Key facts

| Fact | Detail |
|---|---|
| Lazy loading | Don't lazy-load images likely to be in view on load, especially the largest one; add width and height to every image to avoid layout shift ([web.dev](https://web.dev/articles/browser-level-image-lazy-loading)) |
| Core Web Vitals | Good at the 75th percentile: LCP 2.5 s or less, INP 200 ms or less, CLS 0.1 or less ([web.dev](https://web.dev/articles/vitals)) |
| Speed scores | PageSpeed Insights: 90 or more is good, below 50 is poor ([Google](https://developers.google.com/speed/docs/insights/v5/about)) |
| TinyPNG API | First 500 compressions a month free; formats include AVIF, JPEG XL, WebP, PNG and JPEG ([TinyPNG](https://tinypng.com/developers)) |
| Cloudflare Images | 5,000 unique transformations a month at no cost; paid rates are on the vendor page, not printed here ([Cloudflare](https://developers.cloudflare.com/images/pricing/)) |
| Cloudflare Pages Free | 500 builds a month, 20,000 files per site, 25 MiB per file, so a very large image fails to deploy ([Cloudflare](https://developers.cloudflare.com/pages/platform/limits/)) |

## Why are images usually the heaviest part of a page?

Nobody notices when a 3200-pixel photo is squeezed into a 1200-pixel slot, but the page downloads every pixel anyway. That is the first item in the sample: a 640 KB hero, 2.7 times wider than it's shown.

Weight feeds straight into the largest-image number that Google's Core Web Vitals use. For what that number is and how to read it, see [how to check and fix page speed with an agent](https://lowob.com/research/agents/page-speed-check/).

## How do you set an image budget?

Pick three numbers and write them down. These are **lowob**'s defaults, labeled as defaults and not standards, so change them.

| Budget | Default |
|---|---|
| Any single image | Flag over 200 KB |
| Hero or first image | Flag over 150 KB |
| All images on one page | Flag over 1 MB |

The skill says how many KB each file is over, which gives you a ranked list instead of a vague feeling that the site is heavy.

## What are the seven checks?

The skill runs the same seven checks on each file.

1. **Size** against the budget.
2. **Format.** Photos can usually be WebP or AVIF, and flat graphics and logos can be SVG. It suggests a format and never converts.
3. **Dimensions.** A file more than twice as wide as the widest place it's shown gets flagged.
4. **Width and height attributes.** Missing ones let the page jump while it loads.
5. **Loading.** The first image, and anything visible without scrolling, must not be lazy-loaded.
6. **Alt text.** Missing, "image", a file name or longer than 125 characters is a flag. Decorative images get an empty alt.
7. **Unused or duplicate.** Files no page references, and files with the same name or size in two folders.

Visual: The agent lists the image problems; a person approves each fix

1. Trigger: Quarterly
2. Input: Image list and page HTML
3. Agent step: Check size, format, dimensions
4. Agent step: Check loading and alt text
5. Agent step: Find unused and duplicate files
6. Person approves: A person approves the plan
7. Output: Change pack with undo copies

## Which files are really unused?

Treat "unused" as "no page HTML links to it". A file can still be the background in a stylesheet, an image in a sent email or a picture inside a PDF. So the skill lists removal candidates and a person checks before anything goes. In the sample, the old banner and a copy of the team photo in an old folder came back as candidates for exactly that reason.

## What should you lazy-load, and what never?

Lazy-load the images lower on the page, so the browser loads them when someone scrolls near. Never lazy-load the first image or anything visible when the page opens. That image decides how quickly the page looks ready, and delaying it makes the page feel slower.

## Why are alt text drafts a person's job?

The skill can only describe what you tell it or what it can see, so every draft is marked `[check]`. "Bar chart of Q3 signups" is a decent draft for a file called chart-q3.jpg. A person confirms it matches the chart.

Visual: The image audit is a skill over a list; nothing is converted

1. Model, used. Claude reads the list.
2. Instructions, used. The skill with editable budgets.
3. Skills, used. image-asset-audit.
4. Tools, used. A file list or crawl in; read-only.
5. Memory, not used

## How do you do the work safely?

Put the approved changes into a change pack with an undo copy of every file, then apply it. At **lowob**, file removals go through a change pack with undo copies. A person approves every conversion, rename and removal. If your host is Cloudflare Pages, remember its 25 MiB per-file ceiling when you decide what to keep.

For Quillmoor, a made-up 12-person firm with a WordPress marketing site and four years of uploads, the routine is quarterly. The audit finds the oversized and unused files, and the marketing lead approves each removal.

Visual: The agent audits; a person converts and deletes

1. Runs alone: Read the file list: Read only
2. Runs alone: Draft alt text: Marked [check]
3. Needs a person: Convert or resize files: Editor
4. Needs a person: Remove unused files: Ops lead
5. Never: Delete files itself: Irreversible
6. Never: Promise a saving: Not measured
7. Rule: Nothing is changed without a person.

## What we'd do

1. Export a list of your images with page, size, pixel width and alt text, or crawl your pages for it.
2. Set your three budgets and run the skill on the first 100 files.
3. Pick the biggest offender and convert that one file. Measure it before you trust any estimate.
4. Make a backup of the upload folder before anything is removed.
5. Add the audit to your calendar for next quarter.

For site hosting and image tools, see [hosting and deploy](https://lowob.com/synapse/stack/hosting-and-deploy/) and [image and design](https://lowob.com/synapse/stack/image-and-design/).

## Common questions

### Which format is smallest?

Photos are usually smaller as WebP or AVIF, and flat graphics as SVG. Test one file before converting all of them. TinyPNG lists WebP and AVIF among its supported formats.

### Can I lazy-load every image?

No. Not the largest image, and not any image visible when the page loads (web.dev).

### Is there a free compressor?

TinyPNG's API gives you 500 compressions a month free, per its own page. Cloudflare Images also includes 5,000 unique transformations a month at no cost.

## Sources

- [web.dev, Browser-level image lazy loading](https://web.dev/articles/browser-level-image-lazy-loading)
- [web.dev, Web Vitals](https://web.dev/articles/vitals)
- [Google, PageSpeed Insights about](https://developers.google.com/speed/docs/insights/v5/about)
- [TinyPNG, developers](https://tinypng.com/developers)
- [Cloudflare, Images pricing](https://developers.cloudflare.com/images/pricing/)
- [Cloudflare, Pages limits](https://developers.cloudflare.com/pages/platform/limits/)
- Related on **lowob**: [hosting and deploy](https://lowob.com/synapse/stack/hosting-and-deploy/), [image and design](https://lowob.com/synapse/stack/image-and-design/), [Cloudflare](https://lowob.com/synapse/tools/cloudflare/), [Webflow](https://lowob.com/synapse/tools/webflow/), [Framer](https://lowob.com/synapse/tools/framer/)

Want help with a site clean-up? **lowob** SYNAPSE engagements start from a fixed scope. [Book **lowob** SYNAPSE](/contact/?offer=synapse).

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [The Best Web Hosting and Deploy Platforms for 2027](https://lowob.com/synapse/stack/hosting-and-deploy/)
- [The Best AI Image and Design Tools for 2027](https://lowob.com/synapse/stack/image-and-design/)
- [Cloudflare Review (2027)](https://lowob.com/synapse/tools/cloudflare/)
- [Webflow Review (2027)](https://lowob.com/synapse/tools/webflow/)
- [Framer Review (2027)](https://lowob.com/synapse/tools/framer/)
