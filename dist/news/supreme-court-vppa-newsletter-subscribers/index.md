# Supreme Court Rules 9-0 That a Newsletter Sign-Up Can Make a Site Visitor a VPPA Consumer

Source: https://lowob.com/news/supreme-court-vppa-newsletter-subscribers/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-13
Updated: 2026-12-23

> Summary: The Supreme Court ruled 9-0 on December 9, 2026, that a free newsletter subscriber can be a consumer under the Video Privacy Protection Act.

**IN SHORT:** On December 9, 2026 the Supreme Court ruled unanimously in Salazar v. Paramount Global that anyone who subscribes to any good or service from a video provider is a "consumer" under the Video Privacy Protection Act. A free newsletter sign-up can bring that subscriber's video viewing on the same site under the law.

## What happened

Salazar subscribed to the 247Sports email newsletter and watched free video clips on the site. He alleged that Paramount had embedded the Meta pixel in those videos, which let Facebook identify a logged-in viewer and what he watched. The district court dismissed his claim because he never subscribed to a video service, and the Sixth Circuit affirmed, but the Supreme Court reversed and remanded, with Justice Gorsuch writing for the Court. The Court's syllabus states that the statute "does not require that the good or service be a video good or service." Justice Barrett wrote a concurrence on standing.

## Why it matters

According to the opinion, the Act provides liquidated damages of $2,500 for each violation, plus possible punitive damages. Before this ruling the Sixth and D.C. Circuits required a video subscription and the Second and Seventh Circuits did not. That split is now closed, so a site can't get a case dismissed anywhere in the country just because the subscriber only signed up for a newsletter. An Adweek headline on December 11, 2026, said the ruling threatens a "wave" of privacy suits for retailers, brands and publishers. The opinion does not mention cookie banners or server-side tools such as Meta's Conversions API.

## What lowob would do

1. List every page that plays video and every tag that fires there, including the Meta pixel and other ad platform tags. The [**lowob** guide to how marketing tracking works](https://lowob.com/research/how-marketing-tracking-works/) maps where those tags send data.
2. Match that list against every sign-up, including newsletters, accounts, loyalty programs and free trials. Any overlap could be exposure under this ruling, so start there.
3. Pick one of the two routes the Court named: "restricting the data it discloses or by securing consent before sharing." For most teams that means stripping video titles and URLs from ad platform events on those pages.
4. Have counsel review consent wording against the Act's 2013 amendment, which allows internet consent for up to two years.

## If you already know this

The Court decided only who counts as a consumer. Whether a site with short clips is a "video tape service provider", and whether raw pixel data shows what a person watched, stay open on remand. The opinion calls its holding "a limited, if consequential, dispute about who can qualify as a consumer under the Act."

**How big it could get.** The damages are set per violation, so the size of your list matters more than the size of your business. At $2,500 each, 1,000 subscribers whose viewing was shared once would come to $2.5 million, before anyone argues about punitive damages or how violations get counted. That's a ceiling to plan around and not a forecast, because the open questions above could still end a case.

It makes sense to fix pages in the order of how much they reveal:

| Page | Do first or later |
| --- | --- |
| Video on a health, money or adult topic, with an ad pixel and a logged-in user | First |
| Any other video page with an ad pixel and an email sign-up on the same site | Next |
| Video pages with no ad tags | Check that none get added later |
| Pages with no video | Outside this ruling, though other privacy laws still apply |

If all you need is a quick stopgap, take the ad pixel off video pages while counsel looks at the consent wording. You'll lose some retargeting, and you can put it back.

## Sources

- [Supreme Court of the United States, Salazar v. Paramount Global, No. 25-459, opinion (December 9, 2026)](https://www.supremecourt.gov/opinions/26pdf/25-459_2d83.pdf)
- [Adweek, Supreme Court's Paramount Ruling Threatens "Wave" of Privacy Suits (December 11, 2026)](https://www.adweek.com/media/supreme-courts-paramount-ruling-threatens-wave-of-privacy-suits-for-retailers-brands-publishers/)

*Checked December 13, 2026. Written by* ***lowob*** *NEWSDESK.*
