# How to get a small business recommended by ChatGPT

Source: https://lowob.com/research/how-to-get-a-small-business-recommended-by-chatgpt/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-14
Updated: 2026-12-23
Function: Distribution

> Summary: No one can buy or guarantee a ChatGPT recommendation. A small business controls four things: a crawlable site, accurate listings, structured data and reviews.

**A small business gets recommended by ChatGPT, Google's AI answers or Microsoft Copilot when the assistant's search system can reach its website, finds business details that agree everywhere they appear, and has evidence from other people that the business is good. OpenAI, Google and Microsoft each document the first part. None of them offers a way to buy or guarantee the result.**

**IN SHORT:** A business controls four things: whether crawlers can read its site, whether its listings are complete and consistent, whether its pages state plain facts in a form machines can parse, and whether real customers leave reviews. It doesn't control which sources an assistant picks on a given day, so be careful with anyone who promises you a place in ChatGPT's answers. Google and Microsoft both say in their own documentation that inclusion isn't guaranteed, and OpenAI's crawler page makes no promise about it.

If you want the research on which pages get cited, the **lowob** guide to [getting cited by ChatGPT and Google's AI](https://lowob.com/research/how-to-get-cited-by-chatgpt/) covers it, and [how answer engines choose sources](https://lowob.com/research/how-llms-choose-sources/) explains how that works. This piece is the version for a local or small business, such as a shop, a clinic, a trades firm or a studio.

## What each company's documentation says

| Company | What it documents | What it says about guarantees | Read |
| --- | --- | --- | --- |
| OpenAI | A crawler, OAI-SearchBot, that surfaces websites in ChatGPT search. A site that disallows it will not appear in ChatGPT search answers, though it can still show as a navigational link. A robots.txt change takes about 24 hours to register | The page recommends allowing the crawler; it makes no statement that doing so produces a result | Dec 14, 2026 |
| Google | A page appears as a supporting link in AI Overviews and AI Mode if it is indexed and eligible to show with a snippet. No AI text files or special markup are needed. Merchant Center feeds and Business Profiles can make products and services visible in AI responses | Meeting the requirements does not guarantee that Google will crawl, index or serve the content. On local results: "There's no way to request or pay for a better local ranking on Google" | Dec 14, 2026 |
| Microsoft | Content is eligible to inform AI responses by default. Bing Webmaster Tools has an AI Performance report covering Copilot, AI summaries in Bing and partner integrations. Its launch post recommends that local businesses register with Bing Places for Business | Allowing grounding "doesn't guarantee inclusion, citations, or traffic" | Dec 14, 2026 |

The OpenAI page read for this piece doesn't describe how ChatGPT chooses among local businesses once it can see them, or which business-listing providers it draws on.

## What a small business controls

### 1. A site the crawlers can read

This is the only step where the answer is a hard yes or no.

- **robots.txt.** OpenAI runs separate agents: OAI-SearchBot for search, GPTBot for content that may be used in training, and ChatGPT-User for visits a person triggers. A site can disallow GPTBot and still allow OAI-SearchBot. Blocking everything from OpenAI removes the site from ChatGPT search answers.
- **The firewall.** If a security plugin or bot filter challenges crawlers, it can have the same effect as a robots.txt block.
- **Indexing.** Google's eligibility test is being indexed with a snippet. Microsoft's December 9, 2026 post points to Bing Webmaster Tools for crawl and index checks and to IndexNow for signaling changes.
- **Text, not pictures of text.** If your hours, prices, service areas or menu sit in a PDF or an image, any system will have a harder time reading them than the same facts in the page.

### 2. Listings that agree with each other

Google's local ranking help page names three factors, which are relevance, distance and prominence. Relevance is how well the Business Profile matches the search, while prominence draws partly on how many sites link to the business and how many reviews it has. The same page says complete and accurate information makes a business more likely to show in local results.

The practical job is dull, and it's keeping the same name, address, phone number, hours and categories on your Google Business Profile, Bing Places for Business, website footer and the main directories for your trade. An assistant putting an answer together from several sources has no way to know which of two phone numbers is right.

### 3. Structured data, for what it is worth

Google's documentation is specific here. It says its AI features need no special schema.org markup, and it recommends keeping structured data because it supports rich results in ordinary search. So for a small business, LocalBusiness markup with the same details as your listings is worth having, but it isn't a lever on its own. An llms.txt file is covered in [the llms.txt explainer](https://lowob.com/research/what-is-llms-txt/), and Google says it doesn't use one.

### 4. Reviews from real customers

Google states that more reviews and positive ratings can help local ranking and that replying shows a business values feedback. Reviews are also the plainest evidence an assistant has to quote about whether a place is any good.

The part you control is asking, with a card at the counter, a link in the receipt email and a reply to each review, but you don't control what gets written. The FTC's Consumer Reviews and Testimonials Rule, in effect since October 21, 2024, prohibits writing, buying or selling fake reviews and bars incentives conditioned on a particular sentiment. This is a description of the rule, not legal advice.

## What nobody outside those companies can promise

- **A position.** Microsoft's own report says citation counts do not show placement within an answer, and that page-level data reflects "how often pages are cited, not page importance, ranking, or placement."
- **Consistency.** The **lowob** piece on [how answer engines choose sources](https://lowob.com/research/how-llms-choose-sources/) cites Ahrefs research finding that half or more of the citations in five AI tools had changed by the next day's answer.
- **Inclusion.** Google and Microsoft both say so in the sentences quoted above.

If a proposal guarantees your business will be "the answer" in ChatGPT, it's selling an outcome that OpenAI doesn't promise and that Google and Microsoft disclaim for their own answers. What an outside firm can honestly sell you is the work in the four sections above and a measurement of whether it moved anything.

## Worked example: measuring before and after

*Illustrative numbers.* A dental practice writes ten questions a new patient might ask, such as who takes emergency appointments nearby, and runs each in three assistants: 10 × 3 = 30 answers.

|  | Before | 60 days after fixing listings and crawler access |
| --- | --- | --- |
| Answers that named the practice | 3 of 30 | 9 of 30 |
| Mention rate | 3 ÷ 30 = 10% | 9 ÷ 30 = 30% |
| Answers that linked the site | 1 of 30 (3.3%) | 5 of 30 (16.7%) |
| Answers that recommended it first | 0 of 30 | 2 of 30 (6.7%) |

The method matters here more than the figures, and it comes down to a fixed question list, the same assistants, a count, and a second count later. With 30 answers, a move from 3 to 9 is worth taking seriously, although a gap that size would still turn up about 10% of the time by chance (Fisher's exact test, p = 0.10), so count a third time before you call it a win. A move from 3 to 4 is noise, because answers vary from day to day. The free [**lowob** AI Visibility Check](https://lowob.com/voice/ai-visibility/) writes the ten questions and works out the rates once you've asked the assistants and ticked what came back, and [How to measure AI search visibility](https://lowob.com/research/how-to-measure-ai-search-visibility/) covers the paid tools.

## A one-afternoon checklist

1. Write ten customer questions and record today's answers as the baseline, before you change anything.
2. Open the site's robots.txt and confirm OAI-SearchBot is not disallowed. Ask whoever runs the site's security plugin whether it challenges crawlers.
3. Verify the site in Google Search Console and Bing Webmaster Tools. Both are free.
4. Claim and complete the Google Business Profile and Bing Places for Business listing. Make the name, address, phone and hours identical to the website.
5. Put prices, hours, service area and the three questions customers ask most on the site as text.
6. Add LocalBusiness structured data that matches the listings.
7. Set up one honest way to ask every customer for a review, and reply to each one.

## Common questions

### Can a business pay to be recommended by ChatGPT?

None of the vendor documentation read for this piece offers a paid route into an assistant's answer. Google states there is no way to request or pay for a better local ranking, and Microsoft says allowing its AI to use a site's content doesn't guarantee inclusion, citations or traffic. Ads are a separate product.

### Does a small business need an llms.txt file?

Not for Google. Its documentation says no AI text files or special markup are needed to appear in its AI features and that Google Search does not use them. Other assistants publish no requirement for one in the pages read here.

### How can a business tell whether assistants mention it?

Ask the assistants directly. Write ten questions a customer would ask, run each in the assistants customers use, and record whether the business was named, linked or recommended. The free **lowob** AI Visibility Check gives you a form for it and works out the rates. Bing Webmaster Tools also reports citations in Microsoft's AI answers.

## Next move

Run the baseline first, which means ten questions, three assistants and thirty answers written down before you change anything. Then work through the checklist and count again in 60 days.

Getting assistants to read you is a data problem before it's a marketing one, since the site, the listings and the feeds have to say the same thing. Visibility in AI search is part of the **lowob** VOICE Retainer, which is from $5,000 a month and starts with a free one-hour consultation.

[Book **lowob** VOICE →](https://lowob.com/voice/)

## Sources

- [OpenAI Developers: Overview of OpenAI Crawlers](https://developers.openai.com/api/docs/bots), accessed December 14, 2026
- [Google Search Central: AI features and your website](https://developers.google.com/search/docs/appearance/ai-features) (last updated December 2, 2026), accessed December 14, 2026
- [Google Business Profile Help: Tips to improve your local ranking on Google](https://support.google.com/business/answer/7091), accessed December 14, 2026
- [Bing Webmaster Blog: Introducing AI Performance in Bing Webmaster Tools Public Preview](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/) (February 10, 2026), page as captured October 27, 2026, read December 14, 2026
- [Microsoft Advertising Blog: GEO in 2026, what's changed and what still works](https://about.ads.microsoft.com/en/blog/post/december-2026/geo-in-2026-whats-changed-what-still-works) (December 9, 2026), accessed December 14, 2026
- [FTC: Consumer Reviews and Testimonials Rule, Questions and Answers](https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers), accessed December 14, 2026
- **lowob** RESEARCH: [How to get your brand cited by ChatGPT and Google's AI in 2027](https://lowob.com/research/how-to-get-cited-by-chatgpt/)

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). How to get a small business recommended by ChatGPT. **lowob**. Published December 14, 2026, updated December 23, 2026. [https://lowob.com/research/how-to-get-a-small-business-recommended-by-chatgpt/](https://lowob.com/research/how-to-get-a-small-business-recommended-by-chatgpt/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.
