---
title: "Bing Splits AI Training and AI Answer Opt-Outs, Honored From February 1, 2027"
seo_title: "Bing Splits AI Training and AI Answer Opt-Outs | lowob"
slug: bing-ai-training-answers-opt-out
type: news-analysis
url: https://lowob.com/news/bing-ai-training-answers-opt-out/
published: 2026-12-13
updated: 2026-12-13
checked: 2026-12-13
author: Chris Wells
hub: NEWSDESK
tags: [bing, microsoft, ai-search, geo, robots-txt, publishers, ai-training]
summary: "Bing will honor separate AI training and AI grounding opt-outs from February 1, 2027. Temporary Webmaster Tools settings open December 15, 2026."
key_dates:
  - date: 2026-12-15
    event: "Temporary grounding preferences open in Bing Webmaster Tools for sites using NoArchive or NoCache"
    tag: CONFIRMED
  - date: 2027-02-01
    event: "Microsoft begins honoring the new AI training and grounding preferences as it crawls"
    tag: CONFIRMED
  - date: 2027-03-01
    event: "Deadline for NoArchive and NoCache sites to complete the transition"
    tag: CONFIRMED
  - date: 2027-09-30
    event: "Temporary grounding preferences expire"
    tag: CONFIRMED
sources:
  - title: "Microsoft Advertising blog, GEO in 2026: What's changed, what still works (December 9, 2026)"
    url: https://about.ads.microsoft.com/en/blog/post/december-2026/geo-in-2026-whats-changed-what-still-works
    tag: CONFIRMED
    read: 2026-12-13
  - title: "Bing Blog, Your content, your choice: clearer preferences for training and grounding (October 30, 2026)"
    url: https://blogs.bing.com/search/2026/10/your-content-your-choice-clearer-preferences-for-training-and-grounding/
    tag: CONFIRMED
    read: 2026-12-13
---

# Bing Splits AI Training and AI Answer Opt-Outs, Honored From February 1, 2027

**IN SHORT:** Microsoft will let sites refuse AI model training and AI answer grounding separately, and it starts honoring those choices on February 1, 2027. Temporary settings open in Bing Webmaster Tools on December 15, 2026. Microsoft says opting out of grounding means "reduced or no brand visibility in AI experiences."

## What happened

A December 9, 2026 Microsoft Advertising post restated controls Bing first announced on October 30, 2026. Training can be refused site-wide with the robots.txt user agent `__usage_ai-training`, or per page with `ai-training:disallow` in a Bingbot meta tag or X-Robots-Tag header. Grounding, the use of a page to inform AI answers, is set per page only. Bing says "there is no site-wide robots.txt grounding preference." The three grounding options are Allow (the default), DisallowExtended, which keeps content in Microsoft products such as Copilot but out of third-party grounding services, and Disallow. Traditional Bing search eligibility is unaffected by either choice.

## Why it matters

Microsoft states the trade in plain terms: blocking grounding costs AI visibility, and allowing it guarantees nothing. Its post says Allow "doesn't guarantee inclusion, citations, or traffic." Sites that rely on NoArchive or NoCache to limit AI use must move to the new controls by March 1, 2027.

## What **lowob** would do

1. Decide training and grounding as two policies. Most brands selling a product gain from grounding and have less reason to allow training.
2. Leave grounding on Allow for product, pricing and comparison pages that should appear in AI answers. The [**lowob** research on what gets cited by AI search](https://lowob.com/research/ai-search-citations-2027/) covers which pages earn citations.
3. Add the `__usage_ai-training` rule to robots.txt if training is refused, then check the file in Bing Webmaster Tools.
4. Record Copilot citations for core queries before February 1, 2027, to measure any change.

## If you already know this

Temporary grounding preferences in Bing Webmaster Tools apply only to sites using NoArchive or NoCache as of December 15, 2026. They expire by September 30, 2027.

## Sources

- [Microsoft Advertising blog, GEO in 2026: What's changed, what still works (December 9, 2026)](https://about.ads.microsoft.com/en/blog/post/december-2026/geo-in-2026-whats-changed-what-still-works)
- [Bing Blog, Your content, your choice: clearer preferences for training and grounding (October 30, 2026)](https://blogs.bing.com/search/2026/10/your-content-your-choice-clearer-preferences-for-training-and-grounding/)

*Checked December 13, 2026. Written by Chris Wells for **lowob** NEWSDESK.*
