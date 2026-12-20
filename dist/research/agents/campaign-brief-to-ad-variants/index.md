# How to turn a campaign brief into ad variants that fit each platform

Source: https://lowob.com/research/agents/campaign-brief-to-ad-variants/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Growth

> Summary: Turn a brief into ad variants across five angles, with character counts against Google and Meta limits and a proof check. A person approves. Free skill.

<section id="answer">

**To turn a brief into ad variants, give an agent the offer, audience and proof you can back up, have it write variants across five angles with a character count for each line against the platform's limits, and approve the copy before it goes into an ad account. The agent has no ad-account access. A person uploads.**

</section>

**IN SHORT:** Five angles beat fifty near-identical versions. The skill writes them, counts every line against the platform limit, and flags claims you can't prove. You approve, then you upload.

## Key facts

| Fact | Detail |
|---|---|
| Google responsive search ads | 3 to 15 headlines of up to 30 characters; 2 to 4 descriptions of up to 90; 2 path fields of 15. Pinning is possible, but Google does not recommend it for most advertisers ([Google Ads Help](https://support.google.com/google-ads/answer/7684791)) |
| Meta Facebook Feed image ads | 4:5 ratio, 1440 x 1800 recommended, JPG or PNG, 30 MB; primary text 50 to 150 characters recommended; headline 27 ([Meta Ads Guide](https://www.facebook.com/business/ads-guide/image/facebook-feed)) |
| LinkedIn limits | Not confirmed as of December 20, 2026. The skill carries rough figures (intro about 150 characters, headline about 70) that **lowob** did not check against LinkedIn's own page |
| Meta headline length | About 27 characters, Meta's recommendation for Feed image ads (Meta Ads Guide, read December 20, 2026) |
| Design tools | Canva $18 a person a month on monthly billing; Figma $20 a user a month; AdCreative.ai $39 a month; Jasper $69 a user a month; Copy.ai $29 a month ([groundcontrol](https://lowob.com/research/ground-control/tools/)) |
| Claude | $20 a month, or $17 on annual billing ($200); Claude Code $20 a month ($17 annual) ([groundcontrol](https://lowob.com/research/ground-control/tools/)) |
| Locking the agent down | Pair `allowed_tools` with `permission_mode="dontAsk"` ([Claude Agent SDK permissions](https://code.claude.com/docs/en/agent-sdk/permissions)) |
| Human approval in n8n | n8n can pause an AI Agent before a chosen tool runs and ask a person to approve or deny ([n8n docs](https://docs.n8n.io/advanced-ai/human-in-the-loop-tools/)) |

## Want this? Copy this skill

This skill turns an offer, audience and proof into ad variants across five angles (benefit, proof, offer, objection, urgency), counted against each platform's limits, with a policy and proof check. A person approves the copy before it goes into an ad account.

```markdown
---
name: ad-copy-variants
description: "Writes paid ad copy variants for Google Ads responsive search ads (headlines up to 30 characters, descriptions up to 90), Meta ads (primary text, headline, description) and LinkedIn Ads, each built on a different angle (benefit, proof, offer, objection, urgency), with character counts and flags for claims that need proof or may break ad policies. Use for new campaigns, creative refreshes and A/B tests."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.1"
  source: https://lowob.com/research/ground-control/skills/ad-copy-variants/
---
# Write ad copy variants

## Step 1: Inputs
Offer, audience, landing page promise, proof you can use (reviews, numbers, awards), and the platform. Use only claims the user gives you.

## Step 2: Angles
Write variants across five angles: benefit, proof, offer, objection, urgency (only if the urgency is real). Label each.

## Step 3: Limits
- **Google responsive search ads:** up to 15 headlines of 30 characters or less; up to 4 descriptions of 90 or less. Write at least 8 headlines and 3 descriptions. Headlines must work in any order.
- **Meta:** primary text (aim for about 125 characters before the "see more" cut), headline (aim for about 27, Meta's recommendation for Feed ads), description (aim for about 30).
- **LinkedIn:** intro text (aim for about 150 characters before the cut), headline (about 70).
Count characters, including spaces, for every line. Show the count.

## Step 4: Policy and proof check
Flag:
- Claims needing proof ("best", "#1", numbers, "guaranteed").
- Personal attributes on Meta (don't imply you know the reader's health, finances or other personal traits: "Struggling with debt?" is a risk).
- Restricted categories (finance, health, housing, employment, credit) that need extra platform settings.
- Excess caps, symbols or gimmicky punctuation.

## Output
Variants grouped by angle with counts, then the flags. "A person approves the copy before it's loaded into an ad account."

## Added rules for this piece
- Google responsive search ads: 3 to 15 headlines of 30 characters or less, 2 to 4 descriptions of 90 or less, two path fields of 15. Do not pin assets unless asked; Google does not recommend pinning for most advertisers.
- Meta Facebook Feed image ads: primary text 50 to 150 characters recommended, headline 27 recommended. Image ratio 4:5, 1440 x 1800 recommended.
- Print the character count for every line and mark any line over the limit as FAIL.
- Never invent a number, award or review. If proof is not given, write the variant without it.
```

## Try it in 5 minutes

1. Add the skill. In the Claude app, save the block as `SKILL.md` inside a folder named `ad-copy-variants`, zip the folder and upload it at Customize > Skills > + > Upload a skill (custom skills need code execution turned on). In Claude Code, save it as `.claude/skills/ad-copy-variants/SKILL.md`. In ChatGPT, paste the block into the chat with your input.
2. Start a new chat and send the prompt below. It has a short sample, so you can watch the skill work before you use your own material.
3. Compare what you get with the next section, then swap in your own material.

```text
Write Google responsive search ad copy.
Offer: online bookkeeping for independent restaurants, flat monthly fee, first month free
Proof: "Rated 4.8 on Google" (we have 112 reviews)
Landing page: "Restaurant bookkeeping, done for you"
```

## What you should see

*Tested by **lowob** on December 20, 2026, on the library version of this skill (1.0), using this sample. The added rules in version 1.1 were not part of that run, so your own output may show them as extra lines or checks. Your wording will differ; the shape should not.*

**Before (the sample input)**

```text
Offer: online bookkeeping for independent restaurants, flat monthly fee, first month free
Proof: "Rated 4.8 on Google" (112 reviews)
Landing page: "Restaurant bookkeeping, done for you"
```

**After (the skill's output)**

```text
Headlines (30 max)
1. Restaurant Bookkeeping (22) [benefit]
2. Bookkeeping Done for You (24) [benefit]
3. For Independent Restaurants (27) [benefit]
4. Rated 4.8 on Google (19) [proof]
5. 112 Google Reviews (18) [proof]
6. First Month Free (16) [offer]
7. One Flat Monthly Fee (20) [offer]
8. No Surprise Bills (17) [objection]
9. Get Your Evenings Back (22) [benefit]
10. Books Closed Every Month (24) [benefit, check]

Descriptions (90 max)
1. Online bookkeeping for independent restaurants, for one flat monthly fee. (73) [offer]
2. Rated 4.8 on Google by 112 reviewers. Try your first month free. (64) [proof]
3. Stop doing the books after close. We handle it, you run the restaurant. (71) [benefit]

Flags
- "Books Closed Every Month": only use if monthly closing is part of the service. [check]
- "No Surprise Bills": fine if the fee really is flat with no add-ons. [check]
- "Rated 4.8 on Google": keep it current; update if the rating changes.
- No urgency angle: there's no real deadline in the offer, so none was written.

A person approves the copy before it's loaded into an ad account.
```

**What changed and why:** every count was measured. A first try at headline 3, "Built for Independent Restaurants", came to 33 characters, so it was cut to 27 before the answer went out.

## Make it yours

- Add your approved claims list and banned words.
- Ask for pin suggestions if you pin headline 1 to position 1 in Google Ads.
- Feed results back: paste last month's best and worst headlines and ask for more like the winners.
- Add your brand's required disclaimers.
- Choose your platforms. The limits change by placement.

## When it goes wrong

| What you see | What to do |
|---|---|
| Counts are off by a few characters. | Recount in a sheet with `=LEN()` or in the ad editor before loading. Added rule 3 asks for printed counts; spot-check two lines by hand. |
| Headlines only make sense in one order. | Ask for headlines that stand alone, since Google mixes them. |
| It invents a discount or deadline. | Step 1 says use only the user's claims. Remove it. |

## What does a usable brief contain?

Three things: the offer (what you sell, to whom, on what terms), the audience, and proof you can back up. Add the landing page title so the ad and the page agree. In the sample, the offer is online bookkeeping for independent restaurants for a flat monthly fee with the first month free, the proof is a 4.8 rating from 112 Google reviews, and the page is "Restaurant bookkeeping, done for you". If you have no proof, say so. The skill then writes without it instead of inventing a number, an award or a review.

Visual: A brief becomes counted variants; a person approves before upload

1. Input: Offer, audience, proof
2. Agent step: Write five angles
3. Agent step: Count against platform limits
4. Agent step: Policy and proof check
5. Person approves: A person approves the copy
6. Output: Uploaded by a person

## Why five angles, and not fifty versions?

Fifty rewordings of one idea test nothing. Five angles test five different reasons to click: benefit, proof, offer, objection and urgency. In the sample output the skill wrote no urgency line, because the offer has no real deadline. **lowob** would rather you see a gap than a fake countdown.

At Quillmoor, **lowob**'s example company of 12 people, the 2 marketers brief the agent on a new offer, and the marketing lead approves 8 headlines and 3 descriptions.

## What are the Google responsive search ad limits?

A responsive search ad takes 3 to 15 headlines of up to 30 characters and 2 to 4 descriptions of up to 90, plus 2 path fields of 15. Google mixes the pieces, so each headline has to stand alone. Pinning an asset to a position is possible, but Google does not recommend it for most advertisers, so the skill does not pin unless you ask. (Google Ads Help, read December 20, 2026.)

## What are the Meta Feed limits?

For Facebook Feed image ads, Meta recommends primary text of 50 to 150 characters and a headline of 27. The image is 4:5, 1440 x 1800, JPG or PNG, up to 30 MB. (Meta Ads Guide, read December 20, 2026.)

| Platform | Headline | Longer text | Date read |
|---|---|---|---|
| Google responsive search | 30 characters, 3 to 15 of them | 90 characters, 2 to 4 | December 20, 2026 |
| Meta Facebook Feed | 27 recommended | 50 to 150 recommended | December 20, 2026 |
| LinkedIn | not confirmed | not confirmed | not read |

## How does the policy and proof check work?

Each variant is checked for claims that need proof ("rated 4.8" needs the 112 reviews behind it), wording that implies you know something personal about the reader (a risk on Meta), restricted categories such as finance, health, housing, employment and credit, and gimmicky punctuation. The sample ended with four flags. "Books Closed Every Month" is only usable if monthly closing is part of the service, and "No Surprise Bills" only if the fee really is flat. The check doesn't replace the platform's own policy review, so read that too.

## How do you test the variants?

Load the approved set, then let the platform rotate it. Keep a test log so winners feed the next brief; **lowob**'s [weekly creative test log](https://lowob.com/research/weekly-creative-test-log/) and [creative refresh calendar](https://lowob.com/research/creative-refresh-calendar-small-catalog/) show how. Paste last month's best and worst lines back into the skill and ask for more like the winners. **lowob** has not run a live test of this skill's copy against a control.

## Who uploads the ads?

A person. The agent has no ad-account access, so it can't load, edit or pause anything. The marketing lead reads the flags, approves the lines and uploads them. Design tools like [Canva](https://lowob.com/synapse/tools/canva/) sit on the creative side of the same workflow.

Visual: Writing and counting are automatic; uploading is a person

1. Runs alone: Write variants: Text
2. Runs alone: Count characters: Arithmetic
3. Needs a person: Approve claims: Marketing lead
4. Needs a person: Upload to the ad account: Marketing lead
5. Never: Invent proof: Policy
6. Never: Upload itself: No account access
7. Rule: Every claim needs a source.

## What we'd do this week

1. Write the brief: offer, audience, one proof point you can back up, landing page title.
2. Pick one platform and one placement.
3. Run the skill and recount two lines by hand.
4. Remove any claim you can't prove before anyone sees the set.
5. Have the approver sign off, then upload.

Want a creative workflow with proof checks built in? **lowob** SYNAPSE engagements are starting from a fixed scope. [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### How many headlines can a Google responsive search ad have?

Up to 15, each 30 characters or fewer, with 2 to 4 descriptions of 90 or fewer, according to Google Ads Help.

### Should I pin headlines?

Google says pinning is not recommended for most advertisers, so the skill avoids it unless you ask.

### Can I let the agent upload ads?

Not in this design. A person approves the copy and uploads it.

### Does it write LinkedIn copy?

The skill can draft it, but **lowob** has not confirmed LinkedIn's current limits as of December 20, 2026, so check them first.

## Sources

- [Google Ads Help: responsive search ads](https://support.google.com/google-ads/answer/7684791)
- [Meta Ads Guide: Facebook Feed image](https://www.facebook.com/business/ads-guide/image/facebook-feed)
- [Claude Agent SDK permissions](https://code.claude.com/docs/en/agent-sdk/permissions)
- [n8n human-in-the-loop tools](https://docs.n8n.io/advanced-ai/human-in-the-loop-tools/)
- [groundcontrol tools](https://lowob.com/research/ground-control/tools/)
- [Weekly creative test log](https://lowob.com/research/weekly-creative-test-log/)
- [Creative refresh calendar](https://lowob.com/research/creative-refresh-calendar-small-catalog/)
- [Canva on **lowob** SYNAPSE](https://lowob.com/synapse/tools/canva/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [The Best Paid Media and Creative Analytics Tools for 2027](https://lowob.com/synapse/stack/paid-media-and-creative-analytics/)
- [How to Build a Weekly Creative Test Log](https://lowob.com/research/weekly-creative-test-log/)
- [A Creative Refresh Calendar for a Small Catalog](https://lowob.com/research/creative-refresh-calendar-small-catalog/)
- [Canva Review (2027)](https://lowob.com/synapse/tools/canva/)
- [How ChatGPT Ads Work Going Into 2027: Formats, Ads Manager, CPC Costs and Measurement](https://lowob.com/research/chatgpt-ads-guide/)
