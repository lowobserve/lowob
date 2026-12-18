# How the LinkedIn Algorithm Works Going Into 2027: LLM Ranking, Links, Formats and Reach

Source: https://lowob.com/research/linkedin-algorithm-2026/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-30
Updated: 2026-12-09
Function: Distribution

> Summary: LinkedIn rebuilt its feed with LLM retrieval in March 2026. One external link cuts median reach 18.8%; text posts got 5x link-post impressions.

*Updated December 9, 2026 · Next review: March 2027*

<section id="answer">

**IN SHORT:** Since March 2026, LinkedIn picks feed posts with one LLM-based retrieval system and ranks them with a model that reads your last 1,000-plus interactions, so it judges what a post is about and who it suits as well as how fast it gets likes. LinkedIn says it's demoting engagement bait, pods and recycled posts. Outside data shows links still cost reach: one external link cut median reach by 18.8% in Richard van der Blom's study of 1.3 million posts.

</section>

## Key facts

| Fact | As of | Source |
|---|---|---|
| LinkedIn replaced several feed retrieval sources with a single pipeline built on LLM-generated embeddings | Mar 2026 | [PPC Land, citing LinkedIn Engineering](https://ppc.land/linkedin-rebuilds-its-feed-from-scratch-with-llms-and-gpu-powered-ranking/) |
| The new ranking model processes more than 1,000 historical interactions per member | Mar 2026 | [PPC Land, citing LinkedIn Engineering](https://ppc.land/linkedin-rebuilds-its-feed-from-scratch-with-llms-and-gpu-powered-ranking/) |
| LinkedIn says it is reducing engagement bait, engagement pods, comment automation and recycled posts | Mar 2026 | [LinkedIn](https://news.linkedin.com/2026/ImprovingTheFeed) |
| One external link in the post body reduced median reach by 18.8% (van der Blom, 1.3M posts) | Aug 2026 | [Agility PR](https://www.agilitypr.com/pr-news/social-media-influencer-marketing/the-linkedin-link-tax-why-sharing-your-blog-is-costing-you-60-percent-of-your-audience/) |
| Text posts averaged 775 impressions vs 149 for link posts in 110,000 employee posts | Jan to Feb 2026 | [DSMN8](https://dsmn8.com/blog/whats-working-on-linkedin-in-2026-report-key-findings/) |
| Document posts drove the highest engagement in a study of 1.3M company page posts | Apr 2026 | [Social Media Today, Socialinsider data](https://www.socialmediatoday.com/news/report-shows-document-posts-on-linkedin-see-more-engagement/816551/) |

## What changed in LinkedIn's feed in 2026?

Two things, both announced on March 12, 2026.

**The plumbing.** LinkedIn used to pull candidate posts from a mix of sources: a chronological index of your network, trending posts by location, collaborative filtering, industry trends and several embedding systems. It replaced them with one retrieval pipeline built on LLM-generated embeddings, which place members and posts in the same "meaning space" so the system can match a post to people interested in its topic. Ranking now runs on a sequential model (LinkedIn calls it a Generative Recommender) that reads more than 1,000 of a member's past interactions in order. In LinkedIn's words, "a sequential model understands the trajectory" ([PPC Land](https://ppc.land/linkedin-rebuilds-its-feed-from-scratch-with-llms-and-gpu-powered-ranking/)).

In plain terms: the old ranker scored each impression on its own. The new one asks what this person has been paying attention to lately and whether this post fits that.

**The policy.** LinkedIn's announcement said it would favor posts that offer real expertise, practical ideas and considered views, including from people outside your network, and reduce ([LinkedIn](https://news.linkedin.com/2026/ImprovingTheFeed)):

- engagement pods and comment automation,
- engagement bait like "comment to agree" prompts,
- videos that don't match the post text,
- recycled and click-driven posts.

It also uses profile data (industry, skills, experience, location) and is testing an interest picker for new members.

If you already know this: the March changes build on 360Brew, LinkedIn's 150-billion-parameter decoder model research, which described one model handling more than 30 ranking and recommendation tasks without task-specific fine-tuning ([arXiv 2501.16450](https://arxiv.org/abs/2501.16450)). That paper has since been withdrawn from arXiv, so read it as a sign of where LinkedIn was heading. It doesn't describe what's in production.

## What does LinkedIn not say?

LinkedIn's announcement says nothing about external links, AI-written posts or how much a comment weighs against a reaction. It publishes no numbers on any of those. Everything you read about exact weights (including "comments are worth X likes") comes from outside studies or guesswork. Treat any precise weighting claim without a named dataset as folklore.

## Do external links still hurt reach?

Yes. The only figure found with a named source and sample: Richard van der Blom's research on 1.3 million posts found one external link in the post body reduced median reach by 18.8% ([Agility PR](https://www.agilitypr.com/pr-news/social-media-influencer-marketing/the-linkedin-link-tax-why-sharing-your-blog-is-costing-you-60-percent-of-your-audience/)).

You'll also see "about 60%" quoted widely. The Agility PR piece uses that figure in its headline but doesn't name a source for it, and one marketing blog that repeats it lists a mix of sources in a table footer without tying the number to any one of them ([Dataslayer](https://dataslayer.ai/blog/linkedin-algorithm-february-2026-whats-working-now)). Plan on 18.8% as the measured figure and treat 60% as unconfirmed.

DSMN8's data on employee posts points the same way and is starker on impressions: text posts averaged 775, link posts 149, about five times fewer ([DSMN8](https://dsmn8.com/blog/whats-working-on-linkedin-in-2026-report-key-findings/)). But link posts did their job. They averaged 4.84 clicks against 3.03 for text posts.

*Chart: **lowob** RESEARCH. Source: [DSMN8](https://dsmn8.com/blog/whats-working-on-linkedin-in-2026-report-key-findings/), 110,000 employee posts, Jan 1 to Feb 16, 2026.*

![Average impressions per post in DSMN8's study of 110,000 employee LinkedIn posts, January to February 2026: text posts 775, link posts 149.](https://lowob.com/assets/research/charts/linkedin-algorithm-2026-1.svg)

Chart: **lowob** RESEARCH. [Link to this chart](#figure-1)

The tradeoff, then: a link post reaches fewer people and gets more of them to your site. If clicks are the goal and your audience already knows you, a link post can be the right call. If reach is the goal, keep the link out.

What about putting the link in the first comment? Agility PR says that was penalized too as of early 2026, but gives no data ([Agility PR](https://www.agilitypr.com/pr-news/social-media-influencer-marketing/the-linkedin-link-tax-why-sharing-your-blog-is-costing-you-60-percent-of-your-audience/)). No clean test either way has turned up.

## Which post formats perform best?

Depends on what you measure, and the studies don't agree on everything.

| Study | Sample | What led |
|---|---|---|
| Socialinsider 2026 LinkedIn Benchmarks | 1.3M posts from 16,645 company pages, 2024 to 2025 | Document posts (PDF carousels) had the highest engagement; multi-image posts got the most likes |
| DSMN8 | 110,000 employee posts, Jan to Feb 2026 | Text led impressions and comments; galleries led reactions; links led clicks; video had the highest engagement conversion rate |

Sources: [Social Media Today](https://www.socialmediatoday.com/news/report-shows-document-posts-on-linkedin-see-more-engagement/816551/), [DSMN8](https://dsmn8.com/blog/whats-working-on-linkedin-in-2026-report-key-findings/).

Two notes. Social Media Today points out that documents' lead may partly reflect how few of them are in the sample. And in DSMN8's data, text posts were only 0.5% of what people posted, while images were 42.4% and links 32.4%. The format almost nobody uses is the one that gets the most impressions. That gap is worth testing on your own account.

## Company page or personal profile?

This review found no 2026 study comparing company page and personal reach on the same footing that it would stand behind. Socialinsider's data covers company pages only; DSMN8's covers employees posting through an advocacy tool. What can be said is that LinkedIn's own description of the new feed is about matching posts to people's interests and professional profiles, and a person has a profile for it to match against in a way a logo doesn't. The working rule (a **lowob** view, not measured): put the ideas on people's profiles and use the company page for announcements, hiring and proof.

For why that matters for B2B buyers, see the notes on [the Edelman-LinkedIn thought leadership study](https://lowob.com/news/edelman-linkedin-thought-leadership-2026/).

## What should you stop doing?

Based on what LinkedIn has said it will demote:

- **Pods and engagement groups.** LinkedIn says it's working to make them ineffective.
- **Comment automation tools.** Same.
- **"Comment YES and I'll send it to you."** That's the engagement bait LinkedIn named.
- **Reposting the same post every few weeks.** Recycled posts are being reduced.
- **Video thumbnails or captions that don't match the content.**

None of these need a study to justify dropping, because LinkedIn named them in its own announcement.

## What **lowob** would do

1. **Pick one topic lane per person.** A sequential model learns who engages with what over time. Posting about five unrelated things makes you harder to match.
2. **Run a four-week format test on your own account.** Alternate text-only and document posts on the same topic. Track impressions and profile visits as well as likes.
3. **Separate reach posts from click posts.** Keep links out of posts meant to build an audience. When you need clicks, accept the reach cost.
4. **Drop anything that looks like bait.** If you'd be embarrassed to explain the tactic to LinkedIn, it's on their list.
5. **Write for the buyers you want.** With interest-based matching, a post that 40 of the right buyers read closely beats one that 400 strangers like.

## Common questions

**How does the LinkedIn algorithm work going into 2027?** LinkedIn retrieves candidate posts with one LLM-embedding system that matches posts to members by topic, then ranks them with a sequential model that reads each member's last 1,000-plus interactions. It says it favors posts with real expertise and demotes engagement bait, pods and recycled content.

**Do external links reduce reach on LinkedIn?** Yes. Richard van der Blom's study of 1.3 million posts found one external link in the post body cut median reach by 18.8%. Higher figures like 60% circulate but couldn't be traced to a named dataset.

**What is the best post format on LinkedIn for 2027?** For company pages, Socialinsider's study of 1.3 million posts found document posts had the highest engagement. For employee posts, DSMN8 found text posts got the most impressions (775 on average) and link posts the most clicks.

**Does LinkedIn penalize AI-generated posts?** LinkedIn hasn't said so. Its March 2026 announcement targets engagement bait, pods, comment automation and recycled posts, and doesn't mention AI-written content. Posts that sound generic tend to struggle anyway because they don't match anyone's interests well.

**Should I put the link in the first comment on LinkedIn?** There's no clean public data either way. One industry article says link-in-comment posts were also penalized in early 2026 but gives no figures. Test it on your own account against a no-link version.

**What is 360Brew?** 360Brew is LinkedIn's research on a 150-billion-parameter decoder model that handles more than 30 ranking and recommendation tasks. The paper has been withdrawn from arXiv, so treat it as background on the direction of LinkedIn's feed. It isn't a spec.

**Does LinkedIn reward engagement pods?** No. LinkedIn said in March 2026 that it is working to make engagement pods ineffective, along with comment automation and third-party tools that fake conversations.

## Next move

Look at your last 20 posts, split them into "had a link" and "no link", and compare median impressions. That one number tells you how much the link penalty is costing you specifically.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)

[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [LinkedIn: How LinkedIn is improving the feed to show more relevant, authentic professional content](https://news.linkedin.com/2026/ImprovingTheFeed)
- [PPC Land: LinkedIn rebuilds its feed from scratch with LLMs and GPU-powered ranking](https://ppc.land/linkedin-rebuilds-its-feed-from-scratch-with-llms-and-gpu-powered-ranking/)
- [arXiv 2501.16450: 360Brew, a decoder-only foundation model for personalized ranking and recommendation (withdrawn)](https://arxiv.org/abs/2501.16450)
- [Agility PR: The LinkedIn link tax](https://www.agilitypr.com/pr-news/social-media-influencer-marketing/the-linkedin-link-tax-why-sharing-your-blog-is-costing-you-60-percent-of-your-audience/)
- [DSMN8: What's working on LinkedIn in 2026, key findings](https://dsmn8.com/blog/whats-working-on-linkedin-in-2026-report-key-findings/)
- [Social Media Today: Report shows document posts on LinkedIn see more engagement](https://www.socialmediatoday.com/news/report-shows-document-posts-on-linkedin-see-more-engagement/816551/)
- [Dataslayer: LinkedIn algorithm 2026](https://dataslayer.ai/blog/linkedin-algorithm-february-2026-whats-working-now)

## Changelog

- Dec 9, 2026: Refocused for 2027 planning. Figures are unchanged and keep their original dates.
- Nov 30, 2026: First published.
- **Next review, Mar 2027:** check for new LinkedIn engineering posts, an updated van der Blom report, and company vs personal reach data.
