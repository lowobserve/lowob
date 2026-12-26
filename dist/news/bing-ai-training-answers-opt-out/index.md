# Bing Splits AI Training and AI Answer Opt-Outs, Honored From February 1, 2027

Source: https://lowob.com/news/bing-ai-training-answers-opt-out/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-13
Updated: 2026-12-23

> Summary: Bing will honor separate AI training and AI grounding opt-outs from February 1, 2027. Temporary Webmaster Tools settings open December 15, 2026.

**IN SHORT:** Microsoft will let sites refuse AI model training and AI answer grounding separately, and it starts honoring those choices on February 1, 2027. Temporary settings open in Bing Webmaster Tools on December 15, 2026. Microsoft says opting out of grounding means "reduced or no brand visibility in AI experiences."

## What happened

A December 9, 2026 Microsoft Advertising post restated controls Bing first announced on October 30, 2026. Training can be refused site-wide with the robots.txt user agent `__usage_ai-training`, or per page with `ai-training:disallow` in a Bingbot meta tag or X-Robots-Tag header. Grounding, the use of a page to inform AI answers, is set per page only. Bing says "there is no site-wide robots.txt grounding preference." The three grounding options are Allow (the default), DisallowExtended, which keeps content in Microsoft products such as Copilot but out of third-party grounding services, and Disallow. Traditional Bing search eligibility is unaffected by either choice.

## Why it matters

Microsoft is plain about the trade-off, which is that blocking grounding costs you AI visibility and allowing it guarantees nothing. Its post says Allow "doesn't guarantee inclusion, citations, or traffic." If your site relies on NoArchive or NoCache to limit AI use, you must move to the new controls by March 1, 2027.

The part most likely to catch people out is what happens to the old tags. Bing says that once it detects one of the new training or grounding preferences on a site, it ignores any NoArchive or NoCache tags left on that site. So if you add only the training rule to robots.txt and rely on NoCache to limit grounding, you could switch your grounding limit off without meaning to. After March 1, 2027 the old tags stop counting for either one.

| If you want to | Training | Grounding |
| --- | --- | --- |
| Appear in AI answers but stay out of training | robots.txt rule for `__usage_ai-training` | Nothing to add, Allow is the default |
| Stay in Microsoft's own AI products only | Your choice | `ai-grounding:disallowextended` on each page |
| Stay out of AI answers | Your choice | `ai-grounding:disallow` on each page |

Grounding tags go on the page itself, so Bing has to crawl each page again before it sees them. If you used NoArchive or NoCache, publish the page tags and set the temporary preference in Webmaster Tools as well, because without it those pages go back to Allow after March 1 until they're recrawled.

## What lowob would do

1. Treat training and grounding as two separate decisions. Most brands selling a product gain from grounding and have less reason to allow training.
2. Leave grounding on Allow for product, pricing and comparison pages that should appear in AI answers. The [**lowob** research on what gets cited by AI search](https://lowob.com/research/ai-search-citations-2027/) covers which pages earn citations.
3. Add the `__usage_ai-training` rule to robots.txt if you're refusing training, then check the file in Bing Webmaster Tools. If you've relied on NoArchive or NoCache to limit grounding, put the new grounding tags on those pages first, because Bing ignores the old tags once it sees the new rule.
4. Record Copilot citations for core queries before February 1, 2027, to measure any change.

## If you already know this

Temporary grounding preferences in Bing Webmaster Tools apply only to sites using NoArchive or NoCache as of December 15, 2026. They expire by September 30, 2027.

## Sources

- [Microsoft Advertising blog, GEO in 2026: What's changed, what still works (December 9, 2026)](https://about.ads.microsoft.com/en/blog/post/december-2026/geo-in-2026-whats-changed-what-still-works)
- [Bing Blog, Your content, your choice: clearer preferences for training and grounding (October 30, 2026)](https://blogs.bing.com/search/2026/10/your-content-your-choice-clearer-preferences-for-training-and-grounding/)

*Checked December 13, 2026. Written by* ***lowob*** *NEWSDESK.*
