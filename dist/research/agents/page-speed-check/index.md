# How to check and fix page speed with an agent

Source: https://lowob.com/research/agents/page-speed-check/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Growth

> Summary: Turn a PageSpeed Insights report into a ranked fix list: what fails, what causes it and who fixes it. Free skill, with the Web Vitals limits.

**To check page speed, run PageSpeed Insights on your key pages, check that Largest Contentful Paint is 2.5 seconds or less, Interaction to Next Paint 200 milliseconds or less and Cumulative Layout Shift 0.1 or less, then give the report to an agent to turn into a ranked fix list. A person applies each fix. Google judges these three numbers at the 75th percentile of page loads, so the target is what three out of four visits get or better.**

**IN SHORT:** A speed report tells you what's slow but doesn't say who should fix it. An agent can read the report, tell you which of the three vitals fails, rank the fixes and name an owner for each one. It never touches the site, and it never promises a ranking change.

## Want this? Copy this skill

This skill reads a PageSpeed Insights report and returns a fix list in plain English: which Core Web Vital fails, what usually causes it, who fixes it and how big the job is. It never edits the site. It's the groundcontrol page-speed skill with five added rules at the bottom.

```
---
name: page-speed-triage
description: "Reads a PageSpeed Insights or Lighthouse report (Core Web Vitals LCP, INP, CLS plus opportunities and diagnostics) and produces a prioritized fix list in plain English, with the likely owner (content editor, designer, developer, hosting or CMS setting) and the expected effect. Use when a site feels slow, Core Web Vitals fail in Search Console, or a speed report is hard to read."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.1"
  source: https://lowob.com/research/ground-control/skills/page-speed-triage/
---
# Triage a slow page

## Step 1: Read the vitals
Report each Core Web Vital against Google's "good" thresholds:
- **LCP** (largest content shows up): good at 2.5 s or less.
- **INP** (page responds to taps and clicks): good at 200 ms or less.
- **CLS** (layout doesn't jump): good at 0.1 or less.
Say whether the numbers are field data (real users) or lab data (one test). Field data is what search uses; lab data helps diagnose.

## Step 2: Map opportunities to causes
Group the report's suggestions under the vital they affect. Typical causes:
- LCP: large hero image, slow server response, render-blocking CSS or scripts, web fonts.
- INP: heavy JavaScript, third-party scripts (chat, tag managers, trackers), long tasks.
- CLS: images or embeds without size set, late-loading banners, font swaps.

## Step 3: Prioritize
Order fixes by: fails a vital first, then estimated savings in the report, then effort. For each fix: what to do in plain words, who usually does it, effort (small, medium, large).

## Output
1. Vitals table with pass/fail.
2. Top five fixes, ordered.
3. "Don't bother yet": items with tiny savings.
Don't promise ranking changes. Speed is one signal among many.

## Added rules for this piece
- Say which numbers are field data (real users, the previous 28 days from the Chrome User Experience Report) and which are lab data (one simulated Lighthouse run). If the page has no field data, say so and rely on lab data only as a guide.
- Core Web Vitals are judged at the 75th percentile of page loads.
- A performance score of 90 or more is good; below 50 is poor. Never promise a ranking change.
- Never lazy-load the largest image or anything visible without scrolling. Every image needs width and height so the layout does not jump.
- Lab scores vary run to run. Ask for several runs and use the middle one.
```

## Try it in 5 minutes

**Install it once.** In the Claude app, save the block as `SKILL.md` inside a folder named `page-speed-triage`, ZIP the folder and upload it under Plugins (Add, then Upload plugin), or under Customize > Skills if your sidebar still shows that. Custom skills are available on every Claude plan, including Free, once code execution is turned on, though a Team or Enterprise owner can switch them off ([Anthropic's skills article](https://support.claude.com/en/articles/12512180)). In Claude Code, save it to `.claude/skills/page-speed-triage/SKILL.md` for one project or `~/.claude/skills/page-speed-triage/SKILL.md` for all projects, then type `/page-speed-triage` ([Claude Code docs](https://code.claude.com/docs/en/skills)). In ChatGPT, paste the block with your input, or ask it to build you a skill from the text ([OpenAI](https://openai.com/academy/skills)). **lowob** hasn't confirmed which ChatGPT plans include skills, so check yours.

Start a new chat and send this prompt. It carries a short sample, so you can watch the skill work before you use your own report.

```
Triage this PageSpeed Insights mobile report for our homepage.

Field data: LCP 4.1 s, INP 180 ms, CLS 0.24
Opportunities: Properly size images (est. savings 1.8 s); Eliminate render-blocking resources (0.6 s); Reduce unused JavaScript (0.4 s); Serve images in next-gen formats (1.2 s)
Diagnostics: Image elements do not have explicit width and height; Avoid large layout shifts (cookie banner); Third-party code blocked the main thread for 320 ms (chat widget)
```

## What you should see

**lowob** ran the skill on the sample above on December 20, 2026, and this is the fix list it returned. Your report will read a bit differently, though the shape shouldn't change. This run used the library version of the skill, before the five added rules, so with them you should also see the field-versus-lab label and the "several runs, take the middle one" advice.

```
Vitals (field data, real users)
| Vital | Value | Good at | Result |
|---|---|---|---|
| LCP | 4.1 s | 2.5 s or less | Fail |
| INP | 180 ms | 200 ms or less | Pass |
| CLS | 0.24 | 0.1 or less | Fail |

Top five fixes
1. Resize and compress the homepage images, especially the hero (LCP; report estimates 1.8 s). Who: content editor or designer. Effort: small.
2. Serve images as WebP or AVIF (LCP; 1.2 s, overlaps with fix 1). Who: CMS setting or developer. Effort: small to medium.
3. Set width and height on images (CLS). Who: developer or theme setting. Effort: small.
4. Stop the cookie banner pushing content down: show it as an overlay or reserve its space (CLS). Who: developer or the consent tool's settings. Effort: small.
5. Cut render-blocking CSS and scripts in the page head (LCP; 0.6 s). Who: developer. Effort: medium.

Don't bother yet
- Unused JavaScript (0.4 s): worth doing after the above.
- Chat widget (320 ms main thread): INP passes today; load the widget after the page settles if INP starts slipping.

Savings estimates overlap, so they don't add up. Re-test after fixes 1 to 4; field data takes about four weeks to update.
```

The skill wouldn't add the savings together, because estimates overlap. Fixing one oversized image, for instance, shrinks what you'd gain from converting its format.

## Make it yours

- Tell it your platform ("we're on Shopify") so the owners and fixes match what you can actually change.
- Run it on your top five templates (home, category, product, article, landing), not just the homepage. If yours is a company site with no shop, home, pricing and one article page are a good place to start.
- Set a budget, for example a home page under 1 MB of images.
- Pair it with the site change pack skill from the library, so the fixes go out safely and can be undone.

## When it goes wrong

| What you see | What to do |
| --- | --- |
| It adds up the savings into a promise. | The skill says estimates overlap. Ignore any total. |
| Lab and field numbers disagree. | Field data counts for search. Lab data is a single test. Fix toward field. |
| Fixes assume developer access you don't have. | Tell it your platform and your access level. |
| One run says 62 and the next says 71. | Added rule 5: run it several times and use the middle value. |

## Key facts

| Fact | Detail |
| --- | --- |
| Good thresholds | LCP 2.5 s or less, INP 200 ms or less, CLS 0.1 or less, at the 75th percentile ([web.dev](https://web.dev/articles/vitals)) |
| Field and lab data | PageSpeed Insights shows field data from the Chrome User Experience Report (previous 28 days) and lab data from Lighthouse ([Google](https://developers.google.com/speed/docs/insights/v5/about)) |
| Score bands | 90 or more is good; below 50 is poor ([Google](https://developers.google.com/speed/docs/insights/v5/about)) |
| Lazy loading | Don't lazy-load images likely to be in view on load, especially the largest one; add width and height to every image so the layout doesn't jump ([web.dev](https://web.dev/articles/browser-level-image-lazy-loading)) |
| Lighthouse CI | Apache-2.0 tool that runs Lighthouse, saves results and checks them against performance budgets. Its README lists running Lighthouse many times to reduce variance, with no number given ([GitHub](https://github.com/GoogleChrome/lighthouse-ci)) |

## What do the three Core Web Vitals measure?

They measure how fast the main content appears, how quickly the page reacts, and whether the layout stays still.

| Vital | Plain meaning | Good at | As of |
| --- | --- | --- | --- |
| LCP (Largest Contentful Paint) | The biggest thing on screen has shown up | 2.5 s or less | Dec 20, 2026 |
| INP (Interaction to Next Paint) | The page responds to taps and clicks | 200 ms or less | Dec 20, 2026 |
| CLS (Cumulative Layout Shift) | Things don't jump around while loading | 0.1 or less | Dec 20, 2026 |

All three are judged at the 75th percentile, which is the value that 75% of page loads meet or beat, so one fast visit on your laptop doesn't pass a page.

## Field data or lab data?

Field data is what real visitors got over the previous 28 days, while lab data is one simulated Lighthouse run. Search uses field data, so that's what you fix toward. Lab data is still useful for diagnosis, because you can test a change today instead of waiting four weeks.

If a page doesn't get enough traffic to have field data, the report won't show any. Say so in your notes and treat the lab numbers only as a guide.

## How do you read a PageSpeed Insights report?

Start with the three vitals and leave the score for after. A performance score of 90 or more is good and below 50 is poor, but a page can score well and still fail a vital. Then read the list of suggested fixes and the diagnostics (what it found wrong). Older reports, like the sample here, call the suggestions opportunities. Lighthouse 13, announced in October 2025, moved many of them into insights, so image sizing and image formats now sit together under image delivery ([Chrome](https://developer.chrome.com/blog/lighthouse-13-0)). Each suggestion maps to one vital, and the skill groups them that way whatever the report calls them.

The same causes keep coming up. For LCP it's a large hero image, a slow server, render-blocking CSS or scripts, or web fonts. For INP it's heavy JavaScript and third-party scripts such as chat widgets and trackers, and for CLS it's images and embeds without a set size, late banners and font swaps.

![A speed report becomes a ranked fix list, and a person applies the fixes. Steps: Monthly check; Run PageSpeed Insights; Report for each key page; Pass or fail each vital; Rank fixes with an owner; A person approves the fixes; Change pack (M4-01).](https://lowob.com/assets/agents/page-speed-check-1.svg)

The agent ranks; people fix.

Text version of this visual

1. Trigger: Monthly check
2. Tool call: Run PageSpeed Insights
3. Input: Report for each key page
4. Agent step: Pass or fail each vital
5. Agent step: Rank fixes with an owner
6. Person approves: A person approves the fixes
7. Output: Change pack

## Who fixes what?

The owner column is the reason to have a fix list at all. A content editor can resize an image, but only a developer can untangle a render-blocking script.

| Fix | Usual owner | Effort |
| --- | --- | --- |
| Resize and compress images | Content editor or designer | Small |
| Serve WebP or AVIF | CMS setting or developer | Small to medium |
| Set width and height on images | Developer or theme setting | Small |
| Stop a banner pushing content down | Developer or the consent tool's settings | Small |
| Cut render-blocking CSS and scripts | Developer | Medium |

Here's how it plays out at Quillmoor, a made-up 12-person firm with a WordPress site. The site slowed down after a new hero video went up, and the agent's list put the video first. The marketing lead swapped it for an image, and a developer fixed the script that was blocking the page.

![The speed agent reads reports; it never edits. The five parts of an agent and which ones are used here.](https://lowob.com/assets/agents/page-speed-check-2.svg)

The speed agent reads reports; it never edits

Text version of this visual

1. Model, used. Claude reads the report.
2. Instructions, used. Library skill plus 5 added rules.
3. Skills, used. page-speed-triage v1.1.
4. Tools, used. A PageSpeed Insights JSON file; read-only.
5. Memory, not used

## Which fixes usually matter first?

Fix the vital that fails before anything else, then go by the report's estimated savings, then by effort. In the sample, that put image work on top, meaning resize the hero, serve a modern format and set image sizes. Next came the cookie banner that pushed the page down, then render-blocking scripts. The chat widget and the unused JavaScript went under "don't bother yet", because INP already passed and the savings were small.

One rule matters more than the rest, which is to never lazy-load the largest image or anything visible without scrolling. Lazy loading helps images lower down the page, but it hurts the one that decides LCP.

![Reading reports is automatic; changing the site is a person. What runs alone, what needs a person, and what is never done.](https://lowob.com/assets/agents/page-speed-check-4.svg)

Speed is one signal among many.

Text version of this visual

1. Runs alone: Read the report: Read only
2. Runs alone: Rank fixes: Text
3. Needs a person: Apply fixes: Developer or editor
4. Needs a person: Re-run and confirm: Owner
5. Never: Promise a ranking change: Unprovable
6. Never: Edit the site: Out of scope
7. Rule: A person applies every fix.

## How do you test after the fix?

Run it several times and use the middle result. Lab scores move from run to run, which is how one test gives 62 and the next gives 71. Lighthouse CI can help here, since it's built to run Lighthouse many times to reduce that variance and to check the results against a budget ([GitHub](https://github.com/GoogleChrome/lighthouse-ci)). Field data takes about four weeks to catch up, because it covers the previous 28 days.

## How do you set a monthly check and a budget?

Put a monthly reminder on the calendar, and when it comes up, run PageSpeed Insights on your key pages, save the reports, run the skill and hand the list to the people who own each fix. A budget gives the check a pass or fail, so pick one number, like a home page under 1 MB of images, and hold it.

If fixes go out through a host, here are the plan prices from groundcontrol on December 20, 2026: Cloudflare Workers "$5 a month minimum", Vercel "$20 per developer seat a month plus usage", Netlify "$9 a month" for one person, or "$20 a month" on Pro with unlimited members ([groundcontrol](https://lowob.com/research/ground-control/tools/)). The skill runs in the Claude app on any plan, including Free, and Claude Code comes with the $20 a month plan ($17 on annual billing). PageSpeed Insights and Lighthouse are free.

## What lowob would do

1. Run PageSpeed Insights on your five most important pages and save the reports.
2. Give one report to the skill, using the prompt above, and read the vitals table first.
3. Hand each fix to its owner, with the effort noted.
4. Set one budget number and write it on the page where the team sees it.
5. Re-test three times after the fixes, take the middle run, and check field data again in four weeks.

For the heaviest common fix, see [how to tidy up your website images and assets with an agent](https://lowob.com/research/agents/image-and-asset-tidy-up/). For hosting trade-offs, see [hosting and deploy](https://lowob.com/synapse/stack/hosting-and-deploy/).

## Common questions

### What is a good PageSpeed score?

Google calls 90 or more good and below 50 poor. A good score doesn't guarantee the three vitals pass, so check them separately.

### What is the 75th percentile?

Core Web Vitals are judged on what 75% of visits get or better, which stops a few fast visits from hiding a slow experience for everyone else.

### Should every image be lazy-loaded?

No. Don't lazy-load the largest image or any image visible when the page loads. Do lazy-load images further down.

In this series · **lowob** AGENTS · Module 4: Site management and web

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [How to build a website change pack from live, with undo copies](https://lowob.com/research/agents/site-change-pack-with-undo/) Site management and web
- [How to deploy a website through GitHub and Cloudflare Pages with an agent](https://lowob.com/research/agents/deploy-github-cloudflare-pages/) Site management and web
- [How to check links and watch for 404s with an agent](https://lowob.com/research/agents/link-checker-and-404-watch/) Site management and web
- [How to recheck your data on a schedule: the groundcontrol recheck, step by step](https://lowob.com/research/agents/scheduled-data-rechecks/) Site management and web
- [How to get a weekly analytics report written for you](https://lowob.com/research/agents/weekly-analytics-report-agent/) Site management and web
- [How to route website form leads to the right person with an agent](https://lowob.com/research/agents/website-forms-and-lead-routing/) Site management and web
- [How to run an accessibility check on your website with an agent](https://lowob.com/research/agents/website-accessibility-check/) Site management and web
- [How to tidy up your website images and assets with an agent](https://lowob.com/research/agents/image-and-asset-tidy-up/) Site management and web
- [How to watch your website for downtime and unexpected changes](https://lowob.com/research/agents/website-uptime-and-change-alerts/) Site management and web

## Next move

Run PageSpeed Insights on your home page and write down which of the three vitals fails, if any, before you look at the score. If something fails and it isn't clear who on your side can fix it, bring the report to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-page-speed-check) Starts with a free one-hour consultation.

## Sources

- [web.dev, Web Vitals](https://web.dev/articles/vitals)
- [Google, PageSpeed Insights about](https://developers.google.com/speed/docs/insights/v5/about)
- [web.dev, Browser-level image lazy loading](https://web.dev/articles/browser-level-image-lazy-loading)
- [GoogleChrome, Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci)
- [groundcontrol tools](https://lowob.com/research/ground-control/tools/)
- Related on **lowob**: [hosting and deploy](https://lowob.com/synapse/stack/hosting-and-deploy/), [SEO platforms and crawlers](https://lowob.com/synapse/stack/seo-platforms-and-crawlers/), [Cloudflare](https://lowob.com/synapse/tools/cloudflare/), [Vercel](https://lowob.com/synapse/tools/vercel/), [how to make your site readable by AI agents](https://lowob.com/research/how-to-make-your-site-readable-by-ai-agents/)

Want a site-health routine for your team? **lowob** SYNAPSE engagements start from a fixed scope. [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

Checked December 20, 2026, with Lighthouse CI and Anthropic's skills article rechecked December 23, 2026. By **lowob** SYNAPSE.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). How to check and fix page speed with an agent. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/page-speed-check/](https://lowob.com/research/agents/page-speed-check/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Explained the new names that PageSpeed Insights reports use since Lighthouse 13, reworded what Lighthouse CI does, and updated the steps for adding the skill to Claude.
- December 20, 2026: First published.
