# How to write schema markup with AI (JSON-LD, tested)

Source: https://lowob.com/research/agents/write-schema-markup/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Distribution

> Summary: Copy a skill that writes JSON-LD from visible page facts, lists missing data and gives test steps. Google no longer shows FAQ or HowTo rich results.

**To write schema markup, pick the most specific schema.org type for the page, fill it only from facts visible on the page, output JSON-LD, then test it in the Rich Results Test before a person adds it. The skill below does the first three steps and lists any data it had to leave out. It never invents a rating, a price or an address.**

**IN SHORT:** Schema markup is a block of code that tells machines what a page is about, such as a business, an article or a product. JSON-LD (JavaScript Object Notation for Linked Data) is the format Google recommends. A chat assistant can draft it from your page text, and a person tests and approves it before it goes live.

## Want this? Copy this skill

If you want structured data for a page and don't want to guess at it, copy this skill. It picks the right schema.org type, fills it only from facts visible on the page, lists what's missing and tells you how to test it, and a person approves before it goes live.

```
---
name: write-schema-markup
description: "Generates schema.org JSON-LD structured data (Organization, LocalBusiness and subtypes, Article, Product, BreadcrumbList, Event, Person, plus FAQPage and HowTo for machine-readable description only) from page content, using only facts shown on the page. Picks the right type, fills required and recommended properties, flags missing data, and gives testing steps. Use when adding structured data, rich results markup or machine-readable facts for search engines and AI answers."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/write-schema-markup/
---
# Write schema markup

## Step 1: Pick the type
Read the page content. Choose the most specific schema.org type that fits (for example Plumber rather than LocalBusiness, NewsArticle or BlogPosting rather than Article when it fits). If the page has several things (an article with a FAQ), you may output a `@graph` with each.

## Step 2: Fill from the page only
- Use only facts visible on the page or given by the user. Never invent ratings, reviews, prices, opening hours, addresses or authors.
- Fill required properties first, then recommended ones where the data exists.
- Use full URLs. Use ISO 8601 dates and times. Use E.164-style phone numbers where possible (+1-555-...).
- If something important is missing, leave it out and list it under "Missing data".

## Step 3: Output
1. One `<script type="application/ld+json">` block with valid JSON (double quotes, no trailing commas, no comments).
2. "Missing data": properties worth adding if the user can supply them.
3. "Test it": paste the code into Google's Rich Results Test and the Schema Markup Validator; fix every error and review warnings.
4. A note on rich results: markup helps machines read the page, but search engines decide what rich results to show. Google stopped showing FAQ rich results on May 7, 2026, and its search gallery lists no HowTo feature, so neither FAQPage nor HowTo markup earns a rich result in Google. Both can still describe the page to other machine readers. Check each type's current Google documentation before adding it.

## Rules
- Markup must match what a visitor can see. Hidden or misleading markup can earn a manual action.
- Do not add the markup to a live site yourself. A person tests and approves it first.
```

HowTo markup stopped earning a rich result in 2023. Google [limited it to desktop in August](https://developers.google.com/search/blog/2023/08/howto-faq-changes) that year, and [dropped it there too on September 13](https://searchengineland.com/google-search-stops-showing-how-to-rich-results-desktop-431947), as Search Engine Land reported. **lowob** read [Google's search gallery](https://developers.google.com/search/docs/appearance/structured-data/search-gallery) on December 20, 2026 (page last updated October 16, 2026), and it lists 25 features with neither FAQ nor HowTo among them. Check Google's page for any type before you add it.

## Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then add your input. To install it instead, save it as `SKILL.md` inside a folder named `write-schema-markup`, ZIP the folder, and upload it under Plugins (Add, then "Upload plugin"), or at Customize > Skills > + > Create skill > "Upload a skill" if your sidebar still shows that ([Anthropic](https://support.claude.com/en/articles/12512180)). Custom skills need code execution turned on. Skills are on every Claude plan, Free included, as of December 23, 2026, and menu names move.
- **Claude Code:** save it to `.claude/skills/write-schema-markup/SKILL.md` in a project, or `~/.claude/skills/write-schema-markup/SKILL.md` for every project. Then type `/write-schema-markup` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI](https://openai.com/academy/skills)). **lowob** hasn't confirmed which ChatGPT plans include skills as of December 20, 2026, so check OpenAI's [Skills in ChatGPT](https://help.openai.com/en/articles/20001066-skills-in-chatgpt) article.
- **First message:** Paste the page's text and URL, then write: "Write schema markup for this page."

## What you should see

**lowob** ran the skill on December 20, 2026 against the made-up example below, following its text exactly. Expect your assistant to word things differently, and keep in mind that the skill hasn't been rerun in every app yet.

```
Page: https://example-plumbing.com/
Business: Riverside Plumbing Co.
Phone: (555) 201-3344
Address: 18 Mill Street, Riverside, CA 92501
Hours: Mon-Fri 7am-6pm, Sat 8am-2pm
Serves: Riverside, Moreno Valley, Corona
Logo: https://example-plumbing.com/logo.png
Services listed: leak repair, water heaters, drain cleaning
```

And the output:

```
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Plumber",
  "@id": "https://example-plumbing.com/#business",
  "name": "Riverside Plumbing Co.",
  "url": "https://example-plumbing.com/",
  "logo": "https://example-plumbing.com/logo.png",
  "image": "https://example-plumbing.com/logo.png",
  "telephone": "+1-555-201-3344",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "18 Mill Street",
    "addressLocality": "Riverside",
    "addressRegion": "CA",
    "postalCode": "92501",
    "addressCountry": "US"
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "07:00",
      "closes": "18:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Saturday",
      "opens": "08:00",
      "closes": "14:00"
    }
  ],
  "areaServed": [
    {"@type": "City", "name": "Riverside"},
    {"@type": "City", "name": "Moreno Valley"},
    {"@type": "City", "name": "Corona"}
  ],
  "makesOffer": [
    {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "Leak repair"}},
    {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "Water heaters"}},
    {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "Drain cleaning"}}
  ]
}
</script>

Missing data
- geo (latitude and longitude) for the address.
- priceRange, if the page shows one.
- sameAs links to the business's official profiles (Google Business Profile, Yelp, social).
- No reviews or ratings added: the page didn't show any.

Test it
Paste the block into Google's Rich Results Test and the Schema Markup Validator. Fix errors, review warnings, then a person approves before it goes on the live page.
```

Two things are worth noticing here. The page showed no reviews, so the skill added none and said so, and the missing-data list (geo coordinates, price range, official profile links) tells you what to gather instead of letting the assistant guess.

## Make it yours

1. Keep a facts sheet for your organization (legal name, logo URL, profiles) in the skill, so every page uses the same `@id` and `sameAs` list.
2. For blogs, add your standard author and publisher block to Step 2 so Article markup is consistent.
3. In Claude Code, add a step that writes the block into the page template on a branch, never straight to production.
4. Edit the `description`: add the trigger words your team types, so the skill loads when it should.

## When it goes wrong

- **It adds reviews or star ratings you don't have.** Step 2 forbids it, so delete them. Markup the page doesn't show breaks Google's visible-content rule.
- **The validator says invalid JSON.** Usually a trailing comma, or curly quotes from a word processor. Paste the code through a plain-text editor.
- **It picks a generic type.** Tell it the exact kind of business or page, so it can choose the more specific one.

## Key facts

| Fact | Detail |
| --- | --- |
| Preferred format | Google recommends JSON-LD for structured data if your site's setup allows it ([Google](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data)) |
| Must match the page | Markup must describe visible content ([Google](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data)) |
| Testing | Use the Rich Results Test and URL Inspection ([Google](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data)) |
| Search gallery | Lists 25 features, including Article, Breadcrumb, Local business, Organization, Product and Event; FAQ and HowTo are not listed ([Google](https://developers.google.com/search/docs/appearance/structured-data/search-gallery), read December 20, 2026) |
| FAQ rich result | No longer appears in Google Search from May 7, 2026; its documentation was removed June 15, 2026 ([Google](https://developers.google.com/search/docs/appearance/structured-data/faqpage)) |
| AI features | Google says no special files, AI text files, markup or Markdown are needed to appear in them ([Google](https://developers.google.com/search/docs/appearance/ai-features)) |
| AI optimization guide | Normal SEO still applies; structured data is not required ([Google](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)) |
| Eligibility | A page must be indexed and eligible to show with a snippet to appear in AI Overviews and AI Mode ([Google](https://developers.google.com/search/docs/appearance/ai-features)) |

## What is structured data for?

It describes a page in a form machines can read without guessing: this is a business, here's its phone number, here are its hours. Search engines may use it for rich results (extras shown in search listings), but they decide what to show, and markup doesn't guarantee a result.

That's why **lowob** treats it as clean labeling and not as a ranking trick. Good markup makes a page easier for a machine to read, and that's the only promise.

## Which format should you use?

Use JSON-LD. Google recommends it if your site's setup allows it, and it sits in one `<script>` block instead of being threaded through your HTML. The skill gives you one block of valid JSON, with double quotes, no trailing commas and no comments.

## How do you pick the type?

Choose the most specific schema.org type that fits: Plumber rather than LocalBusiness, or BlogPosting rather than Article when it fits. If a page holds several things, such as an article with a FAQ, the skill may output a `@graph` with each.

You can use the table below to choose. The status column comes from [Google's search gallery](https://developers.google.com/search/docs/appearance/structured-data/search-gallery), which **lowob** read on December 20, 2026.

| Page kind | Likely type | Google rich result status |
| --- | --- | --- |
| A local business | The business's own subtype (Plumber in the sample) | Listed in the gallery as Local business |
| A blog post | BlogPosting or NewsArticle | Listed in the gallery as Article |
| A page of questions and answers | FAQPage | Ended May 7, 2026. No rich result; still describes the Q&A content to other machines |
| Step-by-step instructions | HowTo | Ended September 13, 2023. No rich result; still describes the steps to other machines |

![Facts from the page become JSON-LD, tested before it goes live](https://lowob.com/assets/agents/write-schema-markup-1.svg)

Facts from the page become JSON-LD, tested before it goes live

Text version of this visual

1. Input: Page text + URL
2. Agent step: Pick the schema type
3. Agent step: Fill from visible facts only
4. Agent step: List missing data
5. Person approves: You test and approve
6. Output: JSON-LD on the page

## What changed for FAQ markup?

Google stopped showing the FAQ rich result on May 7, 2026, and removed the documentation on June 15, 2026. FAQPage markup no longer earns a rich result in Google, and neither does HowTo, which ended on September 13, 2023. The markup can still describe the page for other readers, but don't add it expecting your listing to change, and be wary of any guide that still promises that.

## How do you test it?

Paste the block into Google's Rich Results Test and the Schema Markup Validator, fix every error, and review the warnings. Google also names URL Inspection for checking a live page. Only then does a person add it to the site, ideally on a branch before production.

## Does AI search need schema?

Not according to Google. Its AI-features page says you don't need new machine-readable files, AI text files, markup or Markdown to appear in AI features, and its optimization guide says structured data isn't required. To appear, a page must be indexed and eligible for a snippet.

The same Google page says Google Search ignores [llms.txt](https://lowob.com/research/what-is-llms-txt/), so creating one neither helps nor harms Google visibility. Other services may use it, and **lowob** covers it separately. For making a site readable by other agents, see [how to make your site readable by AI agents](https://lowob.com/research/how-to-make-your-site-readable-by-ai-agents/).

## What mistakes cause manual actions?

The mistakes to watch for are marking up things a visitor can't see and inventing things that aren't there. Google says markup must describe visible content, and markup that doesn't can earn a manual action. Check star ratings, review counts and prices first, and take out any the page doesn't show.

## Where does a person step in?

A person tests the markup and approves it before it's added. The skill never edits the live page.

![The five parts of this agent and which ones it uses.](https://lowob.com/assets/agents/write-schema-markup-2.svg)

The five parts of this agent

Text version of this visual

1. Model, used. A chat model writes JSON-LD.
2. Instructions, used. Page text and URL.
3. Skills, used. write-schema-markup
4. Tools, not used
5. Memory, not used

![What the agent does alone, what a person approves, and what it never does.](https://lowob.com/assets/agents/write-schema-markup-4.svg)

The skill writes the markup; a person tests and adds it

Text version of this visual

1. Runs alone: Draft JSON-LD: Facts only
2. Needs a person: Test and add to the site: Site owner
3. Never: Add markup to the live site: Needs testing
4. Never: Invent ratings or reviews: Manual action risk
5. Rule: Test first. A person adds it.

A chat plan covers the run, and the validators are free. Claude is $20 a month or $17 on annual billing ($200), ChatGPT Go is $8 a month. WordPress plugins can add markup too: Rank Math is $8.99 a month billed yearly and Yoast SEO is $9.90 a month billed yearly, and [Google Search Console](https://lowob.com/synapse/tools/google-search-console/) is free (all per groundcontrol by **lowob**, checked December 20, 2026). **lowob** hasn't tested the plugins' markup. See the [SEO platforms and crawlers stack](https://lowob.com/synapse/stack/seo-platforms-and-crawlers/) and [what SEO is now](https://lowob.com/research/what-seo-is-now/). The rule at **lowob** is simple: mark up only what a visitor can see.

Quillmoor is a made-up 12-person company (2 founders, 3 in sales, 2 in marketing, 2 in client delivery, an ops lead, a finance person and a support person, on a WordPress site). Its web owner adds Organization and Article markup to its main pages and tests each one.

## What lowob would do

1. Pick one page and paste its text and URL into the skill.
2. Test the output in the Rich Results Test and the Schema Markup Validator.
3. Fill what you can from the missing-data list, and delete anything the page doesn't show.
4. Add it to the template on a branch, and recheck after your next CMS update.

## Common questions

### Which format does Google prefer?

JSON-LD, if your site's setup allows it.

### Do FAQ or HowTo rich results still appear?

No. HowTo rich results ended September 13, 2023, and FAQ ones on May 7, 2026, so don't expect one from either.

### Do I need schema for AI Overviews?

Google says structured data isn't required for its generative AI search, and no special files or markup are needed.

### How do I test it?

Use the Rich Results Test, URL Inspection and the Schema Markup Validator.

In this series · **lowob** AGENTS · Module 3: SEO and AI search skills

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [How to analyze Search Console data with AI (copy this skill)](https://lowob.com/research/agents/analyze-search-console/) SEO and AI search skills
- [How to cluster Search Console queries into topics with AI](https://lowob.com/research/agents/cluster-queries-into-topics/) SEO and AI search skills
- [How to find content gaps against the results page with AI](https://lowob.com/research/agents/find-content-gaps-against-the-results-page/) SEO and AI search skills
- [How to run an on-page SEO audit with AI (12 checks)](https://lowob.com/research/agents/on-page-seo-audit/) SEO and AI search skills
- [How to check your sitemap and canonicals with AI (technical SEO)](https://lowob.com/research/agents/technical-seo-audit-crawl-canonicals-sitemaps/) SEO and AI search skills
- [How to write meta titles and descriptions in bulk with AI](https://lowob.com/research/agents/write-meta-titles-and-descriptions/) SEO and AI search skills
- [How to suggest internal links with AI (find orphans first)](https://lowob.com/research/agents/suggest-internal-links/) SEO and AI search skills
- [How to track AI answer citations (ChatGPT, Perplexity, AI Overviews)](https://lowob.com/research/agents/track-ai-answer-citations/) SEO and AI search skills
- [How to make your pages readable by AI agents (without the llms.txt hype)](https://lowob.com/research/agents/make-pages-readable-by-ai-agents/) SEO and AI search skills
- [How to refresh decaying pages with AI (diagnose first)](https://lowob.com/research/agents/refresh-decaying-pages/) SEO and AI search skills
- [How to watch competitors' content with AI (a weekly report)](https://lowob.com/research/agents/competitor-content-watch/) SEO and AI search skills

## Next move

Paste the text of one important page into the skill and test what comes back in the Rich Results Test. If the page already has markup for ratings or prices a visitor can't see, take that out first, and bring anything you can't fix yourself to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-write-schema-markup) Starts with a free one-hour consultation.

## Sources

- [Google: Structured data introduction](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data)
- [Google: Search gallery of structured data features, read December 20, 2026](https://developers.google.com/search/docs/appearance/structured-data/search-gallery)
- [Google: FAQ structured data](https://developers.google.com/search/docs/appearance/structured-data/faqpage)
- [Google: AI features and your website](https://developers.google.com/search/docs/appearance/ai-features)
- [Google: AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [Anthropic: add a custom skill](https://support.claude.com/en/articles/12512180)
- [Claude Code docs: skills](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- groundcontrol by **lowob** tool data, read December 20, 2026

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). How to write schema markup with AI (JSON-LD, tested). **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/write-schema-markup/](https://lowob.com/research/agents/write-schema-markup/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added the date HowTo rich results ended, September 13, 2023.
- December 23, 2026: Updated where Claude's skill upload sits, and explained the evidence that HowTo rich results have ended.
- December 20, 2026: First published.
