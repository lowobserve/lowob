# Write schema markup

groundcontrol by **lowob** BETA · Skills library · SEO · **lowob** original · Version 1.0 · Checked December 20, 2026

**What it does:** Writes valid JSON-LD structured data for a page using only facts that are visible on the page, then tells you how to test it.

**Works in:** Claude apps (web, desktop); Claude Code; Claude API (Agent Skills); ChatGPT (Project or custom GPT instructions); Other agent builders (any tool that takes a system prompt).

**A person approves:** A person tests the markup and approves it before it is added to the live site.

## Want this? Copy this skill

Which block do I copy? Using Claude apps, Claude Code or the Claude API: copy the SKILL.md block. Using ChatGPT or another chatbot: use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a `SKILL.md` file with a name, a description and the instructions.

```markdown
---
name: write-schema-markup
description: "Generates schema.org JSON-LD structured data (Organization, LocalBusiness and subtypes, Article, Product, FAQPage, HowTo, BreadcrumbList, Event, Person) from page content, using only facts shown on the page. Picks the right type, fills required and recommended properties, flags missing data, and gives testing steps. Use when adding structured data, rich results markup or machine-readable facts for search engines and AI answers."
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
4. A note on rich results: markup helps machines read the page, but search engines decide what rich results to show. Google limits FAQ rich results to a small set of sites, for example; FAQ markup can still describe the page.

## Rules
- Markup must match what a visitor can see. Hidden or misleading markup can earn a manual action.
- Do not add the markup to a live site yourself. A person tests and approves it first.
```

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

```text
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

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
4. A note on rich results: markup helps machines read the page, but search engines decide what rich results to show. Google limits FAQ rich results to a small set of sites, for example; FAQ markup can still describe the page.

## Rules
- Markup must match what a visitor can see. Hidden or misleading markup can earn a manual action.
- Do not add the markup to a live site yourself. A person tests and approves it first.
```

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named `write-schema-markup`; Claude packages it for you to add. Or make a folder named `write-schema-markup`, save the text inside it as `SKILL.md`, zip the folder and upload it under Plugins (Add, then Upload). Custom skills need code execution turned on in Settings > Capabilities. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder `~/.claude/skills/write-schema-markup/` (for you) or `.claude/skills/write-schema-markup/` (for one project) and save the text as `SKILL.md` inside it. Claude picks it when the task fits, or type `/write-schema-markup` to call it.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests; skills in the API need the code execution tool. Skills don't sync between Claude surfaces, so add it to each one you use.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

```text
Write schema markup for this page.

Page: https://example-plumbing.com/
Business: Riverside Plumbing Co.
Phone: (555) 201-3344
Address: 18 Mill Street, Riverside, CA 92501
Hours: Mon-Fri 7am-6pm, Sat 8am-2pm
Serves: Riverside, Moreno Valley, Corona
Logo: https://example-plumbing.com/logo.png
Services listed: leak repair, water heaters, drain cleaning
```

## What you should see

*Tested by **lowob** on December 20, 2026. The output below is what came back when the skill was followed strictly on this sample. Your wording will differ; the shape should not.*

**Before (the sample input)**

```text
Page: https://example-plumbing.com/
Business: Riverside Plumbing Co.
Phone: (555) 201-3344
Address: 18 Mill Street, Riverside, CA 92501
Hours: Mon-Fri 7am-6pm, Sat 8am-2pm
Serves: Riverside, Moreno Valley, Corona
Logo: https://example-plumbing.com/logo.png
Services listed: leak repair, water heaters, drain cleaning
```

**After (the skill's output)**

```text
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

**What changed and why:** Plumber is a schema.org subtype of LocalBusiness, so it is more specific. The JSON parses cleanly, and nothing is invented: no ratings, no price range, no coordinates.

## Make it yours

- Keep a 'facts sheet' for your organization (legal name, logo URL, profiles) in the skill so every page uses the same @id and sameAs list.
- For blogs, add your standard author and publisher block to Step 2 so Article markup is consistent.
- In Claude Code, add a step that writes the block into the page template on a branch, never straight to production.

## When it goes wrong

| What you see | What to do |
|---|---|
| It adds reviews or star ratings you don't have. | Step 2 forbids it. Delete them; fake review markup can get a site penalized. |
| Validator says invalid JSON. | Usually a trailing comma or curly quotes from a word processor. Paste the code through a plain-text editor. |
| No rich result appears after adding it. | Valid markup isn't a guarantee. Check the page is indexed and that the type is one the search engine shows rich results for. |
| Wrong type (Article for a product page). | Tell it what the page is for; it should pick the type from the page's main purpose. |

## Tools this skill uses

- **Google Rich Results Test**: listed in the groundcontrol tool directory; [vendor site](https://search.google.com/test/rich-results)
- **Schema Markup Validator**: listed in the groundcontrol tool directory; [vendor site](https://validator.schema.org)
- **Claude**: [groundcontrol entry](https://lowob.com/synapse/tools/claude/)
- **Claude Code**: [groundcontrol entry](https://lowob.com/synapse/tools/claude-code/)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It involves site changes. Before any of that happens, a person tests the markup and approves it before it is added to the live site.

## Related skills

- [Cluster Search Console queries](/research/ground-control/skills/cluster-search-console-queries/): Groups a Search Console query export into topic clusters, totals clicks and impressions for each, and says which page should own each cluster and what to do next.
- [Check internal links](/research/ground-control/skills/check-internal-links/): Reads a list of your pages and the links between them, then finds orphan pages, broken links and weak spots, and suggests specific links with anchor text.
- [Find content gaps against the results page](/research/ground-control/skills/find-content-gaps-serp/): Compares your page with the pages that rank above it and lists the subtopics, questions and formats you're missing, plus one angle nobody covers.

## Record

| Field | Value |
|---|---|
| id | lowob/write-schema-markup |
| job | seo |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit "groundcontrol by **lowob**" with a link to this page.

Want a team's skills built, connected and kept up to date? **Book **lowob** SYNAPSE.**
