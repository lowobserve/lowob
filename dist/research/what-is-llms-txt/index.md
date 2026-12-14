# What Is llms.txt? A Plain Guide With a Working Example

Source: https://lowob.com/research/what-is-llms-txt/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-11-29
Updated: 2026-12-08
Function: Distribution

> Summary: llms.txt is a Markdown file telling AI tools what your site covers and where clean text lives. What goes in it, what the evidence says, and an example.

<section id="answer">

**llms.txt is a Markdown file at your site's root that tells AI tools what your site covers and links to clean, text-only versions of your pages.** Jeremy Howard of Answer.AI proposed it in September 2024. It doesn't control access the way robots.txt does, and it's rarely requested: Ahrefs found 97% of llms.txt files got zero requests in May 2026. Keep one because it's cheap. It won't get you cited.

</section>

**IN SHORT:** Web pages are built for people, wrapped in navigation and scripts. llms.txt gives AI tools a short, structured map of what matters and where the plain-text version is. It costs an hour, helps the few tools that look for it, and does nothing measurable for AI citations. Write a short one, then spend your time on the pages themselves.

## Key facts

| | |
|---|---|
| What it is | A Markdown file, usually at `/llms.txt` |
| Proposed by | Jeremy Howard (Answer.AI), September 3, 2024 |
| Current version | v2.1 of the proposal on llmstxt.org, last modified November 28, 2026 |
| Adoption | 28% of 137,210 domains with traffic publish one (Ahrefs, May 2026) |
| Usage | 97% of those files received zero requests that month |
| Companion files | Markdown copies of pages; an optional `llms-full.txt` is common practice |
| Link relations | `rel="alternate" type="text/markdown"` for a page's Markdown copy; `rel="describedby"` for the llms.txt covering it |
| Effort | Under an hour by hand for a small site; generated automatically for a large one |

![Key numbers: 28% 28% of 137,210 domains with traffic publish one (Ahrefs, May 2026); 97% 97% of those files received zero requests that month](https://lowob.com/assets/research/visuals/what-is-llms-txt-at-a-glance.svg)

*Chart: **lowob** RESEARCH. Source: the key facts in this piece.* [Link to this chart](#figure-1)

## How does llms.txt work?

An assistant answering a question about your product needs your facts without your menus, cookie banners and scripts. Turning HTML back into clean text is slow and error-prone. llms.txt helps with a predictable file in a predictable place, written in Markdown that both people and programs can read.

The v2.1 proposal says the file can sit at the root or at any path, covering the pages under it. It also recommends two link relations in each page's HTML head, or as HTTP `Link:` headers: one pointing to the page's Markdown version, and one pointing to the llms.txt that covers it. That way a tool that lands on any page can find the clean copy and the map.

## Does it do anything?

Less than its popularity suggests. Ahrefs looked at 137,210 domains that got traffic in May 2026. About 38,000 published an llms.txt, and 97% of those files received no requests of any kind that month. No major AI search product has said it uses llms.txt to decide what to cite. The site's own [2027 outlook on AI search citations](https://lowob.com/research/ai-search-citations-2027/) puts it in the "no effect" column.

The honest case for it is narrow: a developer or an assistant that does fetch it gets a clean map instead of guessing. That's worth an hour.

## What goes in the file?

The format is deliberately simple:

1. **An H1 with the site or project name.** The only required part.
2. **A one-paragraph summary in a blockquote.** What this is and who it's for.
3. **An optional `Base URL:` line**, so relative links resolve.
4. **A few lines of context**, if a reader needs them before the links make sense. H1 and H2 are reserved for structure, so use H3 or lower here.
5. **H2 sections with lists of links**, each link followed by a colon and a short note on what's there.

```markdown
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
|---|---|---|---|
| robots.txt | Says which crawlers may access what | Search and AI crawlers | Yes: a blocked page can't be cited |
| sitemap.xml | Lists every indexable URL | Search engines | Indirectly: pages must be found first |
| llms.txt | Points to what matters, with notes, and to clean text versions | AI tools at the moment of a question | No measured effect |

A sitemap lists everything and usually has no Markdown versions or notes. llms.txt is curated. robots.txt is the one to get right first.

## The **lowob** file, honestly

lowob.com already publishes an llms.txt and a Markdown copy of every research article. Its file is long, about 107,000 characters, because it lists 400+ articles A to Z. It is being cut to a short file grouped by topic hub, with a one-line note per page, because nothing in the evidence justifies maintaining the long version.

## What **lowob** would do

1. Check robots.txt first: make sure the AI crawlers you want to be quoted by are allowed.
2. Write a 10 to 30 line llms.txt by hand: name, summary, your 5 to 10 most important pages with one-line notes.
3. Publish a Markdown copy of each important page at a stable URL, and add the two `` tags.
4. Group links by topic, not alphabetically, once you pass about 50 pages.
5. Then stop. Spend the next hour on the answer block of your most important page.

## Common questions

### Does llms.txt help Google rankings or AI citations?

Not on current evidence. Ahrefs found that 97% of llms.txt files on 137,210 domains received zero requests in May 2026. Treat it as a cheap way to be read correctly by tools that do fetch it. It does nothing for SEO or citations.

### Where does llms.txt go?

At the root of your site, /llms.txt, or at any path, where it covers the pages under that path. A /docs/llms.txt describes everything in /docs/.

### What's the difference between llms.txt and robots.txt?

robots.txt says what crawlers may access. llms.txt says what's worth reading and where the clean version is. They do different jobs, and robots.txt is the one that actually decides whether AI crawlers get in.

### What's llms-full.txt?

A common companion file with the full text of the linked pages in one place, so a tool can load everything at once. Useful for documentation; for a large library, split it by section.

### Who reads llms.txt?

Mostly AI coding and chat assistants that fetch pages on demand, such as a developer pointing a tool at a documentation site. That's a narrow audience, which is why most files get no requests.

### Is it worth the effort?

A hand-written 20-line file takes under an hour, so yes for most sites. A big generated project isn't.

## Next move

Open yoursite.com/robots.txt and check which AI crawlers it allows. Then open yoursite.com/llms.txt; if it's a 404, write the 20-line version and move on.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)

[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [llmstxt.org: The /llms.txt file, v2.1](https://llmstxt.org/)
- [Answer.AI: the original proposal, Sep 3, 2024](https://www.answer.ai/posts/2024-09-03-llmstxt)
- [Ahrefs: llms.txt study (137,210 domains, May 2026)](https://ahrefs.com/blog/llmstxt-study/)
- [lowob llms.txt](https://lowob.com/llms.txt)

*Last checked November 28, 2026. Written by Chris Wells, **lowob**.*

## Changelog

- Nov 29, 2026: First published.
