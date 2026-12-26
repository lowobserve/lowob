# How to make your pages readable by AI agents (without the llms.txt hype)

Source: https://lowob.com/research/agents/make-pages-readable-by-ai-agents/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Growth

> Summary: Copy a skill that checks AI crawler access, whether your text is in the HTML, Markdown copies and llms.txt, and says what is proven and what isn't.

**To make pages readable by AI agents, let the right crawlers in through robots.txt, make sure the text is in the HTML, optionally offer a clean Markdown copy, and treat llms.txt as an optional extra, since Google says its Search ignores it.** Fix them in that order. The first two decide whether an agent can read you at all. The last two are nice to have, and nobody has proven they raise your visibility.

**IN SHORT:** An AI crawler can only quote a page it is allowed to fetch and can actually read. So check access first, then check that your words are in the page source and not built later by scripts. Markdown copies and llms.txt come last, and Google has said plainly that it doesn't need either.

## Key facts

| Fact | Detail |
| --- | --- |
| Google, special files | Google says you don't need new machine-readable files, AI text files, markup or Markdown to appear in its AI features (page updated December 2, 2026) ([Google](https://developers.google.com/search/docs/appearance/ai-features)) |
| Google and llms.txt | Google Search ignores llms.txt, so creating one will neither harm nor help your visibility there; other services may use it ([Google](https://developers.google.com/search/docs/appearance/ai-features)) |
| llms.txt | A proposal by Jeremy Howard (page dated September 3, 2024): a Markdown file at /llms.txt with an H1, a summary and link lists. Not an official standard ([llmstxt.org](https://llmstxt.org/)) |
| OpenAI crawlers | OAI-SearchBot surfaces sites in ChatGPT search; GPTBot is for training; ChatGPT-User fetches pages when a user asks, and robots.txt rules may not apply to it. Changes take about 24 hours ([OpenAI](https://developers.openai.com/api/docs/bots)) |
| Anthropic crawlers | ClaudeBot (training), Claude-User (user requests) and Claude-SearchBot (search quality) honor robots.txt; Crawl-delay is supported as a non-standard extension (page shows November 4, 2026) ([Anthropic](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler)) |
| Perplexity crawlers | PerplexityBot surfaces and links sites in Perplexity search and is not used for model training. Perplexity-User fetches a page when a user asks and generally ignores robots.txt ([Perplexity](https://docs.perplexity.ai/guides/bots)) |
| robots.txt | It is not a way to keep a page out of Google (use noindex). Google reads at most 500 KiB, the file must sit at the top level of the site, and path rules are case-sensitive (page updated December 4, 2026) ([Google](https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt)) |
| Cloudflare Markdown for Agents | Returns Markdown when a client sends an Accept header with text/markdown. No cost on Pro, Business and Enterprise ([docs](https://developers.cloudflare.com/fundamentals/reference/markdown-for-agents/)). It launched in beta in February 2026, when Cloudflare said its own page fell from 16,180 tokens (HTML) to 3,150 (Markdown) ([Cloudflare](https://blog.cloudflare.com/markdown-for-agents/)) |

## Copy the skill and try it

### Want this? Copy this skill

If you want to know whether AI crawlers and agents can read your site, copy this skill. It checks which AI crawlers robots.txt lets in, whether the main text is in the HTML, whether there's a clean Markdown copy, and whether your llms.txt file (if you have one) is accurate. It also says plainly what's proven and what isn't.

```
---
name: check-ai-agent-readability
description: "Checks whether AI crawlers and AI agents can read a site: which AI user agents robots.txt allows or blocks, whether the main content is in the HTML or only appears after scripts run, whether a clean Markdown version of a page exists, and whether an llms.txt file exists and is accurate. Drafts fixes and says plainly what is proven and what is not. Use for AI search readiness, GEO audits, agent-readable pages, llms.txt or Markdown copies of pages."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
---
# Check AI agent readability

## Input
The site's robots.txt (pasted), the HTML of one important page (pasted or "view source" text), and, if they exist, the contents of /llms.txt and a Markdown version of that page.

## Step 1: Crawler access (from robots.txt)
Report Allowed / Blocked / Partly blocked for these user agents, and which group applied: OAI-SearchBot, ChatGPT-User, GPTBot, Claude-SearchBot, Claude-User, ClaudeBot, PerplexityBot, Perplexity-User, Bingbot, Googlebot, Google-Extended.
- A crawler follows the most specific group that names it, else `User-agent: *`. The longest matching rule wins.
- Say plainly: training crawlers and search crawlers are different. Blocking a training crawler does not remove a site from that company's search. robots.txt is a request, not a lock. User-agent names change, so tell the user to confirm them on each vendor's page.

## Step 2: Is the content in the HTML?
In the pasted HTML, find the page's main text. If the headline and first paragraph are present, say "readable without scripts". If the body is mostly an empty container and script tags, say "likely needs scripts to show content; many AI fetchers do not run scripts" and recommend server-side rendering or a static copy.

## Step 3: Markdown copy
If a Markdown version exists, compare it with the page: same headline, same facts, same date, links kept. List differences. If none exists, describe the simplest options (a `.md` copy at the same address, or a server that returns Markdown when asked) and say each needs a person to build and test it.

## Step 4: llms.txt
If present, check it: a plain Markdown file with one H1, a one-line summary, and sections of links with a short note each. Flag broken or outdated links. Say plainly: llms.txt is a proposal, not a standard, and Google says its Search ignores it, so it is optional. Do not promise it raises AI visibility.

## Step 5: Fix list
Order fixes by effort and risk. Mark each "person approves". Do not publish changes.
```

### Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then add your input. To install it instead, save it as `SKILL.md` inside a folder named `check-ai-agent-readability`, ZIP the folder, and upload it under Plugins (Add, then Upload plugin), or under Customize > Skills if your sidebar still shows that. Custom skills are available on every Claude plan, including Free, once code execution is turned on, though a Team or Enterprise owner can switch them off ([Claude help](https://support.claude.com/en/articles/12512180)).
- **Claude Code:** save it to `.claude/skills/check-ai-agent-readability/SKILL.md` in a project, or `~/.claude/skills/check-ai-agent-readability/SKILL.md` for every project, then type `/check-ai-agent-readability` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI Academy](https://openai.com/academy/skills)). Which ChatGPT plans include skills is not confirmed as of December 20, 2026.
- **First message:** Paste your robots.txt and the HTML of one key page, then: "Check how readable this site is to AI crawlers and agents."

### What you should see

Tested by **lowob** on December 20, 2026, following the skill text exactly. The input is made up (a sample): a small robots.txt and an empty-shell page.

Input:

```
robots.txt:
User-agent: *
Disallow: /admin/
User-agent: GPTBot
Disallow: /
User-agent: PerplexityBot
Disallow: /
Sitemap: https://example.com/sitemap.xml

Page HTML: <body><div id="root"></div><script src="/app.js"></script></body>
No Markdown copy. No llms.txt.
```

Output, shortened:

```
Crawler access
OAI-SearchBot: Allowed (group *; only /admin/ blocked)
ChatGPT-User: Allowed by robots.txt (OpenAI says robots rules may not apply to it)
GPTBot: Blocked (training opt-out; does not remove you from ChatGPT search, which uses OAI-SearchBot)
Claude-SearchBot, Claude-User, ClaudeBot: Allowed (group *)
PerplexityBot: Blocked (confirm on Perplexity's page what this agent does)
Perplexity-User, Bingbot, Googlebot, Google-Extended: Allowed (group *)

Content in the HTML: the page body is an empty container plus a script. Likely needs scripts to show content; many AI fetchers do not run scripts. Recommend server-side rendering or a static copy.
Markdown copy: none. Options: a .md copy at the same address, or a server that returns Markdown when asked. Each needs a person to build and test it.
llms.txt: none. It is a proposal, not a standard, and Google says its Search ignores it. Optional.

Fixes (a person approves each): 1. Make the page text appear in the HTML. 2. Decide on PerplexityBot after reading Perplexity's page. 3. Skip llms.txt unless another service you care about uses it.
```

Look at the order. The skill found the real problem, an empty page shell, before it said a word about llms.txt, and that's the point of it. It hasn't been run on a real site yet, so treat this as the shape to expect and don't read it as a benchmark.

### Make it yours

1. Add the AI crawlers your team cares about. Names change, so keep the vendor links in a note.
2. Add your own pages to test: home, pricing, one article.
3. Set your llms.txt rule: skip it, or keep it short and accurate.
4. The `description` already covers "GEO audits" and "AI search readiness", so add whatever your own team calls this job, and the skill will load when you ask for it that way ([Agent Skills specification](https://agentskills.io/specification)).

### When it goes wrong

A likely failure is that it promises llms.txt will lift your AI visibility, even though the skill already says llms.txt is a proposal and Google ignores it. If yours drifts, add one line: "Never promise a visibility gain from llms.txt or Markdown copies."

## What do AI agents need from a page?

They need permission to fetch it, and text they can read once they have it. So there are two checks, followed by two optional extras. An agent that's blocked sees nothing, and one that gets an empty shell doesn't see anything useful either.

| Check | The question | Who says what |
| --- | --- | --- |
| Access | Does robots.txt let the crawler in? | The crawler vendors (OpenAI, Anthropic, Perplexity) |
| In the HTML | Is the main text in the source, without scripts? | Not published by the AI vendors **lowob** read. [Vercel's 2024 study](https://vercel.com/blog/the-rise-of-the-ai-crawler) found most AI crawlers don't run scripts |
| Markdown copy | Is there a clean version at a stable address? | Cloudflare offers one; Google says it isn't needed |
| llms.txt | Is there a short, accurate index file? | A proposal; Google Search ignores it |

![Four checks, each with a plain verdict](https://lowob.com/assets/agents/make-pages-readable-by-ai-agents-1.svg)

Four checks, each with a plain verdict

Text version of this visual

1. Input: robots.txt + one page's HTML
2. Agent step: Check crawler access
3. Agent step: Check the text is in the HTML
4. Agent step: Check Markdown copy and llms.txt
5. Person approves: You approve each fix
6. Output: Fix list

## Which AI crawlers should you allow?

Allow the ones that send you readers, and decide on the training crawlers separately, since training and search are different jobs. Blocking GPTBot, OpenAI's training crawler, doesn't take you out of ChatGPT search, because OpenAI says OAI-SearchBot governs that.

| Crawler | Vendor | What it does | Source |
| --- | --- | --- | --- |
| OAI-SearchBot | OpenAI | Surfaces sites in ChatGPT search | [OpenAI](https://developers.openai.com/api/docs/bots) |
| GPTBot | OpenAI | Training | [OpenAI](https://developers.openai.com/api/docs/bots) |
| ChatGPT-User | OpenAI | Fetches a page when a user asks; robots.txt rules may not apply | [OpenAI](https://developers.openai.com/api/docs/bots) |
| ClaudeBot | Anthropic | Training; honors robots.txt | [Anthropic](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler) |
| Claude-User | Anthropic | User requests; honors robots.txt | [Anthropic](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler) |
| Claude-SearchBot | Anthropic | Search quality; honors robots.txt | [Anthropic](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler) |
| PerplexityBot, Perplexity-User | Perplexity | PerplexityBot: search results. Perplexity-User: fetches on user request; generally ignores robots.txt | [Perplexity](https://docs.perplexity.ai/guides/bots) |

Google works differently. Googlebot crawls for Search, and that includes AI Overviews and AI Mode, while Google says its separate Google-Extended control only covers AI training ([TechCrunch](https://techcrunch.com/2026/07/01/cloudflares-new-policy-pushes-ai-companies-to-pay-for-publishers-content/)). To stay in Search but out of AI Overviews and AI Mode, use the opt-out that Search Console has offered every site since August 31, 2026 ([Google](https://support.google.com/webmasters/answer/16908024)). Crawler names change, so read the vendor's own page before you write a rule. OpenAI says robots.txt changes take about 24 hours to take effect.

## Is your text in the HTML?

Open your page's source ("view source", not the inspector) and look for your headline and first paragraph. If they're there, you pass, but if you see an empty container and a script tag, the text only exists after scripts run, and most AI crawlers probably won't see it. When [Vercel looked at crawler traffic on its own network](https://vercel.com/blog/the-rise-of-the-ai-crawler) in December 2024, the crawlers from OpenAI, Anthropic and Perplexity didn't run JavaScript, while Google's and Apple's did. That study is two years old and the AI vendors' pages **lowob** read don't say either way, so the safe fix is to render the page on the server or publish a static copy. In **lowob**'s view that matters more than any file you could add, because a crawler that can't see your text has nothing to quote.

Picture Quillmoor, a made-up 12-person firm with a WordPress site and a HubSpot account. Its web owner pastes the robots.txt and the pricing page's HTML into the skill. Robots.txt turns out to be fine, but the pricing text only appears after scripts run, so that's what goes on the fix list.

## What is a Markdown copy of a page?

It's the same page as plain Markdown, either at its own address or served when a client asks for it, and it's cheaper for an agent to read than HTML. Cloudflare's feature does this automatically, returning Markdown when a client sends an Accept header with text/markdown. Cloudflare says its own page dropped from 16,180 tokens to 3,150 ([Cloudflare](https://blog.cloudflare.com/markdown-for-agents/)), but that's its figure for one page, from when the feature was in beta.

Only offer a copy if it matches the page, with the same headline, facts and date, and with the links kept. A stale Markdown copy is worse than none.

## What is llms.txt, and does it work?

llms.txt is a proposed index file, written in Markdown and placed at /llms.txt, with one H1, a one-line summary and sections of links ([llmstxt.org](https://llmstxt.org/)). It's not an official standard, and **lowob** can't confirm whether any given AI service reads it. The nearest evidence says few do, since Ahrefs looked at 137,210 domains in May 2026 and found that 97% of the llms.txt files got zero traffic ([Ahrefs](https://ahrefs.com/blog/llmstxt-study/)). If you publish one, keep it short and accurate, and don't expect a lift.

## What does Google say?

Google says normal SEO still applies and that you don't need to chunk content or rewrite pages for language models ([Google](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)). On the files themselves, it says you don't need new machine-readable files, AI text files, markup or Markdown, and that llms.txt will neither harm nor help ([Google](https://developers.google.com/search/docs/appearance/ai-features)). **lowob**'s view is that this settles the order, with crawl access and readable HTML first and everything else only if you've got spare time.

## What can Cloudflare do for you?

If your site is on Cloudflare, Markdown for Agents is the lowest-effort way to offer a Markdown copy. It costs nothing extra on Pro, Business and Enterprise plans, with Pro at $20 a month billed annually or $25 billed monthly. Before you turn it on, look at the Content-Signal header. If your site doesn't send one, Cloudflare adds a default that says your content can be used for AI training as well as search ([Cloudflare docs](https://developers.cloudflare.com/fundamentals/reference/markdown-for-agents/)), so set your own if you've decided against training. See the [Cloudflare](https://lowob.com/synapse/tools/cloudflare/) page.

You may not need to pay for any other tool. The check itself only needs a chat assistant, because you paste the files in, and Claude's free plan will run the skill within its usage limits. If you need more, Claude is $20 a month or $17 on annual billing ($200). For crawling a whole site, Screaming Frog is free for up to 500 URLs and then £199 a user a year ([$279 in the US](https://lowob.com/synapse/compare/ahrefs-alternatives/)), [Firecrawl](https://lowob.com/synapse/tools/firecrawl/) has 1,000 free credits a month and then starts at $19 a month ($16 billed yearly), and Jina Reader has a free plan and hasn't published its paid price. The paid prices are from groundcontrol on December 20, 2026.

## Where does a person step in?

A person approves every change to robots.txt, every Markdown copy and any llms.txt before it goes live. The skill only reads and advises, and that's deliberate, since a bad robots.txt change can remove your site from search. Test after every change.

![What the agent does alone, what a person approves, and what it never does.](https://lowob.com/assets/agents/make-pages-readable-by-ai-agents-4.svg)

The skill checks; a person changes robots.txt and pages

Text version of this visual

1. Runs alone: Read robots.txt and HTML: Read only
2. Needs a person: Change robots.txt: Site owner
3. Needs a person: Publish a Markdown copy: Site owner
4. Never: Promise a visibility gain: Unproven
5. Never: Edit the live site: Not its job
6. Rule: Advice only; people publish.

![The five parts of this agent and which ones it uses.](https://lowob.com/assets/agents/make-pages-readable-by-ai-agents-2.svg)

The five parts of this agent

Text version of this visual

1. Model, used. A chat model reads robots.txt and HTML.
2. Instructions, used. Which pages matter.
3. Skills, used. check-ai-agent-readability
4. Tools, not used
5. Memory, not used

The five parts are small here. A chat model reads robots.txt and HTML, your instructions say which pages matter, and the skill is the one above. There's no tool (you paste the files) and no memory.

## What lowob would do

1. Copy robots.txt and the HTML of your pricing page, home page and one article into the skill this week.
2. Fix access first: make sure the search crawlers you want are allowed, and decide on training crawlers on purpose.
3. If the text only appears after scripts, get it into the HTML before anything else.
4. Skip llms.txt unless you have a reason. If you write one, keep it short and accurate.
5. Re-test after every robots.txt change.
6. Want your site checked for AI readability, with fixes a person approves? **lowob** SYNAPSE engagements start from a fixed scope. [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

For the longer explainers, see [what is llms.txt](https://lowob.com/research/what-is-llms-txt/) and [how to make your site readable by AI agents](https://lowob.com/research/how-to-make-your-site-readable-by-ai-agents/). To check whether any of it shows up in answers, see [how to measure AI search visibility](https://lowob.com/research/how-to-measure-ai-search-visibility/) and [tracking AI answer citations](https://lowob.com/research/agents/track-ai-answer-citations/).

## Common questions

### Does Google use llms.txt?

Google says its Search ignores it, so it neither helps nor harms there. Other services may read it.

### Is llms.txt a standard?

No. It's a proposal from September 2024, not an official standard.

### Does blocking GPTBot hide me from ChatGPT search?

No. OpenAI says OAI-SearchBot governs search, and GPTBot is its training crawler.

### Do Claude's crawlers follow robots.txt?

Anthropic says ClaudeBot, Claude-User and Claude-SearchBot honor robots.txt.

In this series · **lowob** AGENTS · Module 3: SEO and AI search skills

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [How to analyze Search Console data with AI (copy this skill)](https://lowob.com/research/agents/analyze-search-console/) SEO and AI search skills
- [How to cluster Search Console queries into topics with AI](https://lowob.com/research/agents/cluster-queries-into-topics/) SEO and AI search skills
- [How to find content gaps against the results page with AI](https://lowob.com/research/agents/find-content-gaps-against-the-results-page/) SEO and AI search skills
- [How to run an on-page SEO audit with AI (12 checks)](https://lowob.com/research/agents/on-page-seo-audit/) SEO and AI search skills
- [How to check your sitemap and canonicals with AI (technical SEO)](https://lowob.com/research/agents/technical-seo-audit-crawl-canonicals-sitemaps/) SEO and AI search skills
- [How to write schema markup with AI (JSON-LD, tested)](https://lowob.com/research/agents/write-schema-markup/) SEO and AI search skills
- [How to write meta titles and descriptions in bulk with AI](https://lowob.com/research/agents/write-meta-titles-and-descriptions/) SEO and AI search skills
- [How to suggest internal links with AI (find orphans first)](https://lowob.com/research/agents/suggest-internal-links/) SEO and AI search skills
- [How to track AI answer citations (ChatGPT, Perplexity, AI Overviews)](https://lowob.com/research/agents/track-ai-answer-citations/) SEO and AI search skills
- [How to refresh decaying pages with AI (diagnose first)](https://lowob.com/research/agents/refresh-decaying-pages/) SEO and AI search skills
- [How to watch competitors' content with AI (a weekly report)](https://lowob.com/research/agents/competitor-content-watch/) SEO and AI search skills

## Next move

View the source of your pricing page and search it for the first sentence you see on screen. If it isn't there, most AI crawlers probably can't read it either, so that's the page to bring to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-make-pages-readable-by-ai-agents) Starts with a free one-hour consultation.

## Sources

- [Google: AI features](https://developers.google.com/search/docs/appearance/ai-features)
- [Google: AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [Google: robots.txt](https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt)
- [Google: crawler overview](https://developers.google.com/search/docs/crawling-indexing/overview-google-crawlers)
- [Vercel: the rise of the AI crawler (December 2024)](https://vercel.com/blog/the-rise-of-the-ai-crawler)
- [llmstxt.org](https://llmstxt.org/)
- [Cloudflare: Markdown for Agents](https://blog.cloudflare.com/markdown-for-agents/)
- [OpenAI: bots](https://developers.openai.com/api/docs/bots)
- [Anthropic: crawling](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler)
- [Perplexity: bots](https://docs.perplexity.ai/guides/bots)
- [Agent Skills specification](https://agentskills.io/specification)
- [Claude help: skills](https://support.claude.com/en/articles/12512180) and [Claude Code: skills](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- groundcontrol by **lowob**, tool entries read December 20, 2026

Checked December 20, 2026, with Cloudflare's docs and Anthropic's skills article rechecked December 23, 2026. By **lowob** SYNAPSE.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). How to make your pages readable by AI agents (without the llms.txt hype). **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/make-pages-readable-by-ai-agents/](https://lowob.com/research/agents/make-pages-readable-by-ai-agents/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added Vercel's finding that most AI crawlers don't run scripts, and the free versions of the tools.
- December 23, 2026: Added what Google-Extended covers, the Search Console opt-out for AI Overviews, evidence on how rarely llms.txt files are read, and the default training signal Cloudflare sends with Markdown for Agents.
- December 20, 2026: First published.
