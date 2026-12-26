# What Is llms.txt? A Plain Guide With a Working Example

Source: https://lowob.com/research/what-is-llms-txt/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-29
Updated: 2026-12-23
Function: Distribution

> Summary: llms.txt is a Markdown file telling AI tools what your site covers and where clean text lives. What goes in it, what the evidence says, and an example.

**llms.txt is a Markdown file at your site's root that tells AI tools what your site covers and links to clean, text-only versions of your pages.** Jeremy Howard of Answer.AI proposed it in September 2024. It doesn't control access the way robots.txt does, and it's rarely requested, with Ahrefs finding that 97% of llms.txt files got zero traffic in May 2026. It's cheap enough to be worth keeping, but it won't get you cited.

**IN SHORT:** Web pages are built for people, so they come wrapped in navigation and scripts. llms.txt gives AI tools a short, structured map of what matters and where the plain-text version is. It takes an hour, helps the few tools that look for it and does nothing measurable for AI citations, so write a short one and then spend your time on the pages themselves.

## Key facts

|  |  |
| --- | --- |
| What it is | A Markdown file, usually at `/llms.txt` |
| Proposed by | Jeremy Howard (Answer.AI), September 3, 2024 |
| Current version | v2.1 of the proposal on llmstxt.org (November 2026) |
| Adoption | 28% of 137,210 domains with traffic publish one (Ahrefs, May 2026) |
| Usage | 97% of those files received zero traffic that month |
| Companion files | Markdown copies of pages; an optional `llms-full.txt` is common practice |
| Link relations | `rel="alternate" type="text/markdown"` for a page's Markdown copy; `rel="describedby"` for the llms.txt covering it |
| Effort | Under an hour by hand for a small site; generated automatically for a large one |

![28% of 137,210 domains with traffic publish an llms.txt file (Ahrefs, May 2026), and 97% of those files received zero traffic that month.](https://lowob.com/assets/research/visuals/what-is-llms-txt-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the key facts in this piece.*

## How does llms.txt work?

An assistant answering a question about your product needs your facts without your menus, cookie banners and scripts, and turning HTML back into clean text is slow and error-prone. llms.txt helps by putting a predictable file in a predictable place, written in Markdown that both people and programs can read.

The v2.1 proposal says the file can sit at the root or at any path, covering the pages under it. It also recommends two link relations in each page's HTML head, or as HTTP `Link:` headers: one pointing to the page's Markdown version, and one pointing to the llms.txt that covers it. That way a tool that lands on any page can find the clean copy and the map.

## Does it do anything?

It does less than its popularity suggests. Ahrefs looked at 137,210 domains that got traffic in May 2026, and about 38,000 of them had published an llms.txt. Of those files, 97% received no requests of any kind that month. Google says its Search [ignores the file](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), and **lowob**'s [2027 outlook on AI search citations](https://lowob.com/research/ai-search-citations-2027/) also puts it in the "no effect" column.

The honest case for it is narrow. A developer or an assistant that does fetch it gets a clean map and doesn't have to guess, and that's worth an hour.

## What goes in the file?

The format is deliberately simple, with these parts:

1. **An H1 with the site or project name.** The only required part.
2. **A one-paragraph summary in a blockquote.** What this is and who it's for.
3. **An optional `Base URL:` line**, so relative links resolve.
4. **A few lines of context**, if a reader needs them before the links make sense. H1 and H2 are reserved for structure, so use H3 or lower here.
5. **H2 sections with lists of links**, each link followed by a colon and a short note on what's there.

```
# lowob

> lowob is a commercial growth practice for AI, Web3, fintech and media companies. Research articles are available as Markdown.

## Core pages
- [lowob READ](https://lowob.com/the-read/): a paid marketing and commercial audit
- [groundcontrol by lowob BETA](https://lowob.com/research/ground-control/): 2027 deadlines, events and rules

## Research: AI pricing
- [AI credits explained](https://lowob.com/research/ai-credits-explained/index.md): what a credit costs and how credits burn
```

## llms.txt vs robots.txt vs sitemap.xml

| File | Job | Reader | Matters for AI citations? |
| --- | --- | --- | --- |
| robots.txt | Says which crawlers may access what | Search and AI crawlers | Yes: a crawler that respects a block won't read the page |
| sitemap.xml | Lists every indexable URL | Search engines | Indirectly: pages must be found first |
| llms.txt | Points to what matters, with notes, and to clean text versions | AI tools at the moment of a question | No measured effect |

A sitemap lists everything and usually has no Markdown versions or notes, while llms.txt is curated. Of the three, robots.txt is the one to get right first.

## The lowob file, honestly

lowob.com already publishes an llms.txt and a Markdown copy of every research article. The file is long, about 105,000 characters, with links grouped by section and a short note on each. It should be much shorter, because nothing in the evidence justifies keeping a long one.

## What lowob would do

1. Check robots.txt first, and make sure the AI crawlers you want to be quoted by are allowed.
2. Write a 10 to 30 line llms.txt by hand: name, summary, your 5 to 10 most important pages with one-line notes.
3. Publish a Markdown copy of each important page at a stable URL, and add the two link tags from the key facts table, `rel="alternate"` and `rel="describedby"`.
4. If yours is a documentation site that needs more than about 50 links, group them by topic, not alphabetically.
5. Then stop, and spend the next hour on the answer block of your most important page.

## Common questions

### Does llms.txt help Google rankings or AI citations?

Not on current evidence. Google says its Search [ignores llms.txt](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), so having one won't help or hurt you there, and Ahrefs found that 97% of llms.txt files on 137,210 domains received zero traffic in May 2026. Treat it as a cheap way to be read correctly by the tools that do fetch it.

### Where does llms.txt go?

It goes at the root of your site, at /llms.txt, or at any path, where it covers the pages under that path. So a /docs/llms.txt describes everything in /docs/.

### What's the difference between llms.txt and robots.txt?

robots.txt says what crawlers may access, and llms.txt says what's worth reading and where the clean version is. They do different jobs, and robots.txt is the one that crawlers that follow the rules check before they come in.

### What's llms-full.txt?

It's a common companion file with the full text of the linked pages in one place, so a tool can load everything at once. That's useful for documentation, but if you have a large library, split it by section.

### Who reads llms.txt?

Mostly AI coding and chat assistants that fetch pages on demand, such as a developer pointing a tool at a documentation site. That's a narrow audience, which is probably why most files get no requests.

### Is it worth the effort?

For most sites, yes, since a hand-written 20-line file takes under an hour. A big project to build and maintain a long one isn't worth it.

## Next move

Open yoursite.com/robots.txt and check which AI crawlers it allows. Then open yoursite.com/llms.txt, and if it's a 404, write the 20-line version and move on.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [llmstxt.org: The /llms.txt file, v2.1](https://llmstxt.org/)
- [Answer.AI: the original proposal, Sep 3, 2024](https://www.answer.ai/posts/2024-09-03-llmstxt)
- [Ahrefs: llms.txt study (137,210 domains, May 2026)](https://ahrefs.com/blog/llmstxt-study/)
- [**lowob** llms.txt](https://lowob.com/llms.txt)

*Last checked November 28, 2026. Written by **lowob** RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is llms.txt? A Plain Guide With a Working Example. **lowob**. Published November 29, 2026, updated December 23, 2026. [https://lowob.com/research/what-is-llms-txt/](https://lowob.com/research/what-is-llms-txt/)

BibTeX

```
@online{lowob2026whatisllmstxt,
  author  = {{lowob RESEARCH}},
  title   = {What Is llms.txt? A Plain Guide With a Working Example},
  organization = {lowob},
  date    = {2026-11-29},
  urldate = {2026-11-29},
  url     = {https://lowob.com/research/what-is-llms-txt/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added Google's statement that its Search ignores llms.txt, and removed an unsourced line about other AI search products.
- Nov 29, 2026: First published.
