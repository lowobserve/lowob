# What Is AI Watermarking? The EU Marking Rule Explained

Source: https://lowob.com/research/what-is-ai-watermarking/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-29
Updated: 2026-12-24
Function: Strategy

> Summary: AI watermarking embeds a machine-readable signal that content was AI-made. The techniques, the EU Article 50 dates, and who must mark or label what.

**AI watermarking embeds a machine-readable signal in AI-generated images, audio, video or text so software can later detect that AI made it.** In the EU, Article 50(2) of the AI Act has required providers of generative AI systems to mark outputs in a machine-readable way since August 2, 2026. The grace period for systems already on the market ended on December 2, 2026.

**IN SHORT:** Watermarking is the machine-readable layer, and labeling is the visible one. The EU puts marking on whoever provides the generative system and labeling on whoever publishes deepfakes or public-interest text. No single technique is good enough on its own, so plan for at least two layers.

## Key facts

|  |  |
| --- | --- |
| The rule | Article 50(2), EU AI Act (Regulation (EU) 2024/1689) |
| Who it binds | Providers of AI systems, including general-purpose ones, that generate synthetic audio, images, video or text |
| Applies from | August 2, 2026 (systems placed on the market from that date) |
| Grace period | Systems placed on the market before August 2, 2026: comply by December 2, 2026 |
| Source of the grace period | Regulation (EU) 2026/1744, the Digital Omnibus on AI, in force July 27, 2026 |
| Code of Practice | Final version published June 10, 2026; voluntary |
| Maximum fine | 15 million euros or 3% of worldwide annual turnover, whichever is higher |
| Other markets with similar rules | China (since September 1, 2025); California (first phase since August 2, 2026) |

![Key numbers: Article 50(2), EU AI Act (Regulation (EU) 2024/1689); Providers of AI systems, including general-purpose ones, that generate synthetic audio, images, video or text; August 2, 2026 (systems placed on the market from that date); Systems placed on the market before August 2, 2026: comply by December 2, 2026](https://lowob.com/assets/research/visuals/what-is-ai-watermarking-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the key facts in this piece.*

## What is AI watermarking, exactly?

AI watermarking is any technique that leaves a detectable trace in generated content saying "a machine made this." The trace is meant for software, so a detector reads it later and reports whether the content came from a given model or system.

There are three broad places to put the signal. You can attach it to the file as metadata, weave it into the content itself as a pattern in pixels, sound or the choice of words, or store a fingerprint of the content in a database and match against it later. Each one fails in a different way, which is why regulators now talk about layers.

If you already know the basics, note that the EU text doesn't say "watermark." It says outputs must be "marked in a machine-readable format and detectable," using solutions that are effective, interoperable, robust and reliable as far as technically feasible, and watermarking is one way to get there.

## Which watermarking techniques exist, and what breaks them?

Each technique answers a different question, so compare them on what survives normal handling.

| Technique | How it works | Works on | Main weakness | Who uses it (examples) |
| --- | --- | --- | --- | --- |
| Plain metadata | A tag in the file's metadata fields saying the content is AI-generated | Images, video, audio, documents | Easy to remove; anyone can edit it | China's rules require these "implicit labels" in file metadata |
| C2PA Content Credentials | A digitally signed provenance record (a "manifest") bound to the file by a cryptographic hash | Images, video, audio, documents | The manifest can be stripped; the signature shows tampering and says nothing about truth | An open standard from the Coalition for Content Provenance and Authenticity |
| Invisible watermark | A pattern embedded in the pixels or audio that a detector can read | Images, video, audio | Can weaken under heavy editing or re-encoding; detectors are vendor-specific | Used as a C2PA "soft binding" to relocate a lost manifest |
| Statistical text watermark | The model nudges its word choices in a pattern only the key holder can test for | Text | Confidence drops when text is heavily rewritten or translated; weaker on factual answers | Google's SynthID Text, open source in Hugging Face Transformers |
| Fingerprinting | A compact signature of the content is stored and matched in a lookup service | Any media | Needs the provider to keep and run the database | Also a C2PA soft binding option |
| Visible label | A notice or icon people can see | Any media | Not machine-readable; easy to crop out | The deployer's job in the EU, via labels, disclaimers or the EU icon |

Two details matter here. The C2PA's own explainer accepts that provenance metadata can be removed, so it pairs the signed record with a watermark or fingerprint (a "soft binding") that lets a verifier find the record again, and it calls that combination a durable Content Credential. Google also says SynthID Text survives cropping and light paraphrasing but loses confidence when text is thoroughly rewritten or translated, and that it isn't built to stop a determined adversary.

That's the case for layering. Metadata gives you rich detail but falls off easily, while a watermark survives more handling but carries less information, so together they cover each other's gaps.

## What does EU Article 50 actually require?

Article 50 has four separate transparency duties, and they don't all land on the same company. Marking is the provider's job, and visible labeling falls to the deployer, meaning the organization that uses the system.

| Duty | Article | Who | What they must do | Main exceptions |
| --- | --- | --- | --- | --- |
| Tell people they're talking to AI | 50(1) | Provider of a system that interacts with people | Design it so people know they're dealing with AI | Obvious from context; authorized law enforcement use |
| Mark synthetic output | 50(2) | Provider of a generative AI system | Machine-readable, detectable marking of audio, image, video and text output | Assistive standard editing; tools that don't substantially change the input; authorized law enforcement use |
| Disclose emotion recognition or biometric categorization | 50(3) | Deployer | Inform people exposed to the system | Certain authorized law enforcement uses |
| Label deepfakes | 50(4) | Deployer | Disclose that realistic image, audio or video was generated or manipulated | Evidently artistic, satirical or fictional work only needs a light-touch disclosure |
| Label public-interest text | 50(4) | Deployer | Disclose AI-generated text published to inform the public on matters of public interest | Human review plus someone holding editorial responsibility |

Article 50(5) adds that the information must be clear and given no later than the first interaction or exposure. Article 50(7) tells the Commission to encourage codes of practice and lets it adopt implementing acts if a code falls short.

## When do the EU dates apply?

The dates moved once in 2026, so check which version you're reading. The Digital Omnibus on AI, Regulation (EU) 2026/1744 of July 8, 2026, was published on July 24 and entered into force on July 27, and it kept the August 2, 2026 start for Article 50 while adding a short grace period for marking.

| Date | What happens |
| --- | --- |
| September 2025 | Code of Practice drafting starts, with more than 187 participants |
| June 10, 2026 | Final Code of Practice on transparency of AI-generated content published |
| July 20, 2026 | Commission publishes guidelines on Article 50 transparency duties |
| July 27, 2026 | Digital Omnibus on AI enters into force |
| August 2, 2026 | Article 50 applies; new generative systems must mark output |
| December 2, 2026 | Generative systems placed on the market before August 2, 2026 must comply with Article 50(2) |
| At least every two years | AI Office reviews the Code |

That deadline passed on December 2, 2026, so the marking duty now covers those older systems too. The same December 2, 2026 date also brought a new ban on AI systems that generate child sexual abuse material or non-consensual intimate imagery of identifiable people. If you run an image or video generator, both dates matter to you. See the [news analysis of the December marking deadline](https://lowob.com/news/eu-ai-act-ai-content-marking-dec-2026/) for the short version.

## What does the Code of Practice ask for?

The Code is voluntary, but it's the clearest map you have of what regulators will accept. Signing signals you intend to follow it, and the Commission says enforcement will focus on monitoring adherence for signatories. If you don't sign, you'll have to show market surveillance authorities that your own measures are adequate.

Section 1 covers providers. It says no single marking technique currently meets the Act's bar, so signatories should use at least two layers where necessary, such as metadata and a watermark. Providers should also offer detection, so that deployers, users, authorities, researchers and other legitimate parties have a way to check content.

Section 2 covers deployers. It explains where and how to show labels for deepfakes and public-interest text, including an optional EU icon in three variants, and audio disclaimers where a visual label won't work. Signing means a senior person with authority to bind the company signs a form and emails it to the AI Office.

The Commission also published guidelines on the transparency duties under Article 50 on July 20, 2026, covering scope, key terms and exemptions. Read the two together.

## Who counts as the provider?

This is the question most commercial teams get wrong. If you use ChatGPT or Midjourney to make an ad, the model company is the provider of that system and the marking duty is theirs. That makes you a deployer, and your duty is labeling if the output is a realistic deepfake.

It changes when you build a product. If you put a generative feature in your own app under your own name, say an "AI product photo" button for your customers, you may be the provider of that AI system even though someone else trained the model, and on **lowob**'s reading the marking duty then follows you. The line between provider and deployer is where the legal work is, so confirm this with counsel.

## A worked example

Here's an illustration, with invented numbers. A European e-commerce software company launched an AI image feature in March 2026. Merchants use it to generate 40,000 lifestyle product shots a month.

1. **Status.** The feature was placed on the market before August 2, 2026, so the company had to mark output by December 2, 2026.
2. **Layer one.** Attach a C2PA manifest to each image stating it was AI-generated and which tool made it.
3. **Layer two.** Ask the model vendor whether its output already carries an invisible watermark, and if it doesn't, add one, so the manifest can be relocated after a merchant's site strips metadata.
4. **Detection.** Offer a way to check an image, even a simple upload tool, as the Code expects.
5. **Deployers.** Tell merchants that if they make realistic images of real people or events, the labeling duty under Article 50(4) is theirs.

Ordinary product shots of a real product aren't obviously deepfakes, but a realistic photo of a celebrity holding the product would be. Your merchants will ask you about that kind of call, so write the guidance before they do.

## How do other markets handle it?

The EU isn't alone, since China and California have similar rules.

| Market | Rule | Status | What's required |
| --- | --- | --- | --- |
| EU | AI Act Article 50 | Applies from August 2, 2026; legacy systems by December 2, 2026 | Machine-readable marking by providers; labels by deployers |
| China | Measures for Labeling AI-Generated Synthetic Content | In effect since September 1, 2025 | Visible labels and metadata labels; platforms check labeling |
| California | AI Transparency Act (SB 942 as amended by AB 853 and SB 1000) | First phase operative August 2, 2026; SB 1000 changes in effect since September 30, 2026 | Publicly accessible GenAI providers, any size since SB 1000: embedded disclosure in image, video and audio, and a disclosure verification tool; $5,000 per violation |
| California, next phases | Same act, with AB 2713 for platforms | January 1, 2027 (large platforms); January 1, 2028 (capture devices) | Platforms must detect provenance data, let users inspect it and not knowingly strip it where that's technically feasible; devices must enable disclosures |

One difference is that California's act covers images, video and audio but not AI-generated text, while the EU's covers text too. California also changed its law weeks after it started. SB 1000 took effect on September 30, 2026, and [Morrison Foerster's summary](https://www.mofo.com/resources/insights/261001-california-revamps-ai-transparency-requirements) says it dropped the 1 million user threshold, removed the option to add a visible disclosure and replaced the AI detection tool with a disclosure verification tool. If you read a guide from before October 2026, check it against that.

The next change is for platforms, on January 1, 2027. AB 2713 takes effect that day and spells out how a large online platform, meaning one with more than 2 million unique monthly users, can let people inspect provenance data. According to [Latham & Watkins](https://www.lw.com/en/insights/2026/10/newest-slate-of-ai-laws-keeps-california-at-the-forefront-of-us-regulation), it can show the data in its own interface, link to a site or app that shows it, or let people download it. If you publish AI images on a platform that size, expect the marking to become easier for anyone to see.

## What lowob would do

1. List every place your product generates images, audio, video or text, and mark each one provider or deployer.
2. For anything you provide, note whether it was on the market before August 2, 2026. If it was, marking has applied since December 2, 2026.
3. Ask each model vendor in writing what marking their output already carries: C2PA, invisible watermark, or nothing.
4. Pick two layers. C2PA plus a watermark is the common pairing for media. Text is the hardest case, so ask the vendor.
5. Read the Code of Practice and decide whether to sign. It's voluntary, and the Commission says signing may give you a more streamlined way to show compliance and less administrative work.
6. Write a one-page labeling rule for your marketing and content teams covering deepfakes and public-interest text.

## Common questions

### What is AI watermarking?

It's a signal embedded in AI-generated content so software can later tell that AI made it. It can sit in the file's metadata, in the pixels or audio themselves, or in the statistical pattern of generated text.

### Does the EU AI Act require watermarking?

It requires providers of generative AI systems to mark outputs in a machine-readable, detectable way, under Article 50(2). It doesn't name one technique, but the Commission's Code of Practice expects at least two layers where needed, such as metadata plus a watermark.

### When does the EU marking rule apply?

From August 2, 2026 for generative systems placed on the market from that date. Systems already on the market before August 2, 2026 had until December 2, 2026, after the Digital Omnibus on AI added that grace period.

### What's the difference between watermarking and labeling?

Watermarking is machine-readable and mostly invisible, and it's the provider's job. Labeling is a visible notice for people, and under Article 50(4) it's the deployer's job for deepfakes and certain public-interest text.

### Can AI watermarks be removed?

Some can. Metadata can be stripped, and Google says its SynthID Text detector loses confidence when text is thoroughly rewritten or translated. That's why the Code of Practice asks for layered marking rather than one method.

### Is C2PA the same as a watermark?

No. C2PA Content Credentials are a signed provenance record attached to a file. They can be paired with an invisible watermark or fingerprint, called a soft binding, so the record can still be found if the metadata is removed.

### What are the fines for not marking AI content in the EU?

Breaches of Article 50 can be fined up to 15 million euros or 3% of worldwide annual turnover, whichever is higher. For SMEs and start-ups, the lower of the two applies.

### Do I need to label AI-generated marketing copy?

Not as a general rule under the AI Act. The text-labeling duty covers AI text published to inform the public on matters of public interest, and it falls away if a human reviewed it and someone holds editorial responsibility.

## Next move

This week, email each AI vendor you use and ask what machine-readable marking their output carries today. Then read [the EU AI Act for commercial teams](https://lowob.com/research/the-eu-ai-act-for-commercial-teams/) to see where Article 50 sits among your other duties.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## In the news

- December 2, 2026 · ai-act-service-desk.ec.europa.eu [EU AI Act: AI-Generated Content Must Be Marked From December](https://lowob.com/news/eu-ai-act-ai-content-marking-dec-2026/) From December 2, 2026, generative AI systems already on the EU market must mark outputs as AI-made in a machine-readable way. Who it covers and how to comply.

Tracked on the [**lowob** NEWSDESK](https://lowob.com/news/).

## Sources

- [AI Act Explorer: Article 50, transparency obligations (Regulation (EU) 2024/1689)](https://artificialintelligenceact.eu/article/50/)
- [AI Act Explorer: Article 99, penalties](https://artificialintelligenceact.eu/article/99/)
- [EUR-Lex: Regulation (EU) 2026/1744, the Digital Omnibus on AI](https://eur-lex.europa.eu/eli/reg/2026/1744/oj?locale=en)
- [White & Case: EU AI Omnibus enters into force, amending the AI Act](https://www.whitecase.com/insight-alert/eu-ai-omnibus-enters-force-amending-ai-act)
- [Future of Privacy Forum: the AI Act implementation timeline after the AI Omnibus](https://fpf.org/blog/the-ai-act-implementation-timeline-what-changes-under-the-ai-omnibus)
- [European Commission: Commission publishes Code of Practice on marking and labeling AI-generated content](https://digital-strategy.ec.europa.eu/en/news/commission-publishes-code-practice-marking-and-labelling-ai-generated-content)
- [European Commission: FAQ, Code of Practice on transparency of AI-generated content](https://digital-strategy.ec.europa.eu/en/faqs/code-practice-transparency-ai-generated-content)
- [Jones Day: European Commission publishes final Code of Practice on marking and labeling AI-generated content](https://www.jonesday.com/en/insights/2026/06/european-commission-publishes-final-code-of-practice-on-marking-and-labelling-aigenerated-content)
- [C2PA: technical explainer (Content Credentials, hard and soft bindings)](https://spec.c2pa.org/specifications/specifications/2.2/explainer/Explainer.html)
- [Google AI for Developers: SynthID Text](https://ai.google.dev/responsible/docs/safeguards/synthid?hl=en)
- [Morgan Lewis: new California AI disclosure rules become operative (Aug 2026)](https://www.morganlewis.com/pubs/2026/08/new-california-ai-disclosure-rules-become-operative)
- [Morrison Foerster: California revamps AI transparency requirements, SB 1000 (Oct 2026)](https://www.mofo.com/resources/insights/261001-california-revamps-ai-transparency-requirements)
- [Latham & Watkins: 2026 California AI laws, including AB 2713 and SB 1000 (Oct 2026)](https://www.lw.com/en/insights/2026/10/newest-slate-of-ai-laws-keeps-california-at-the-forefront-of-us-regulation)
- [Loeb & Loeb: China's AI labeling measures take effect September 1 (2025)](https://www.loeb.com/en/insights/publications/2025/03/chinas-ai-labeling-measures-and-mandatory-national-standards-take-effect-september-1)

Last checked November 28, 2026. The California SB 1000 changes were checked December 23, 2026. Written by **lowob** RESEARCH.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is AI Watermarking? The EU Marking Rule Explained. **lowob**. Published November 29, 2026, updated December 24, 2026. [https://lowob.com/research/what-is-ai-watermarking/](https://lowob.com/research/what-is-ai-watermarking/)

BibTeX

```
@online{lowob2026whatisaiwatermarking,
  author  = {{lowob RESEARCH}},
  title   = {What Is AI Watermarking? The EU Marking Rule Explained},
  organization = {lowob},
  date    = {2026-11-29},
  urldate = {2026-12-13},
  url     = {https://lowob.com/research/what-is-ai-watermarking/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Added what AB 2713 asks of large platforms in California from January 1, 2027.
- December 23, 2026: Updated the California section for SB 1000, in effect since September 30, 2026, and the EU wording now that the December 2, 2026 deadline has passed.
- Nov 29, 2026: First published.
