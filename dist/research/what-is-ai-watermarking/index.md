# What Is AI Watermarking? The EU Marking Rule Explained

Source: https://lowob.com/research/what-is-ai-watermarking/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-11-29
Updated: 2026-12-13
Function: Strategy

> Summary: AI watermarking embeds a machine-readable signal that content was AI-made. The techniques, the EU Article 50 dates, and who must mark or label what.

<section id="answer">

**AI watermarking embeds a machine-readable signal in AI-generated images, audio, video or text so software can later detect that AI made it.** In the EU, Article 50(2) of the AI Act requires providers of generative AI systems to mark outputs this way from August 2, 2026, with a grace period to December 2, 2026 for systems already on the market.

</section>

**IN SHORT:** Watermarking is the machine-readable layer; labeling is the visible one. The EU puts marking on whoever provides the generative system and labeling on whoever publishes deepfakes or public-interest text. No single technique is good enough on its own, so plan for at least two layers.

## Key facts

| | |
|---|---|
| The rule | Article 50(2), EU AI Act (Regulation (EU) 2024/1689) |
| Who it binds | Providers of AI systems, including general-purpose ones, that generate synthetic audio, images, video or text |
| Applies from | August 2, 2026 (systems placed on the market from that date) |
| Grace period | Systems placed on the market before August 2, 2026: comply by December 2, 2026 |
| Source of the grace period | Regulation (EU) 2026/1744, the Digital Omnibus on AI, in force July 27, 2026 |
| Code of Practice | Final version published June 10, 2026; voluntary |
| Maximum fine | 15 million euros or 3% of worldwide annual turnover, whichever is higher |
| Other markets with similar rules | China (since September 1, 2025); California (first phase since August 2, 2026) |

![Key numbers: Article 50(2), EU AI Act (Regulation (EU) 2024/1689); Providers of AI systems, including general-purpose ones, that generate synthetic audio, images, video or text; August 2, 2026 (systems placed on the market from that date); Systems placed on the market before August 2, 2026: comply by December 2, 2026](https://lowob.com/assets/research/visuals/what-is-ai-watermarking-at-a-glance.svg)

*Chart: **lowob** RESEARCH. Source: the key facts in this piece.* [Link to this chart](#figure-1)

## What is AI watermarking, exactly?

AI watermarking is any technique that leaves a detectable trace in generated content saying "a machine made this." The trace is meant for software to read. A detector reads it later and reports whether the content came from a given model or system.

There are three broad places to put the signal. You can attach it to the file as metadata. You can weave it into the content itself, as a pattern in pixels, sound or the choice of words. Or you can store a fingerprint of the content in a database and match against it later. Each has a different failure mode, which is why regulators now talk about layers.

If you already know this: the EU text doesn't say "watermark." It says outputs must be "marked in a machine-readable format and detectable," using solutions that are effective, interoperable, robust and reliable as far as technically feasible. Watermarking is one way to get there.

## Which watermarking techniques exist, and what breaks them?

Each technique answers a different question, so compare them on what survives normal handling.

| Technique | How it works | Works on | Main weakness | Who uses it (examples) |
|---|---|---|---|---|
| Plain metadata | A tag in the file's metadata fields saying the content is AI-generated | Images, video, audio, documents | Easy to remove; anyone can edit it | China's rules require these "implicit labels" in file metadata |
| C2PA Content Credentials | A digitally signed provenance record (a "manifest") bound to the file by a cryptographic hash | Images, video, audio, documents | The manifest can be stripped; the signature shows tampering and says nothing about truth | An open standard from the Coalition for Content Provenance and Authenticity |
| Invisible watermark | A pattern embedded in the pixels or audio that a detector can read | Images, video, audio | Can weaken under heavy editing or re-encoding; detectors are vendor-specific | Used as a C2PA "soft binding" to relocate a lost manifest |
| Statistical text watermark | The model nudges its word choices in a pattern only the key holder can test for | Text | Confidence drops when text is heavily rewritten or translated; weaker on factual answers | Google's SynthID Text, open source in Hugging Face Transformers |
| Fingerprinting | A compact signature of the content is stored and matched in a lookup service | Any media | Needs the provider to keep and run the database | Also a C2PA soft binding option |
| Visible label | A notice or icon people can see | Any media | Not machine-readable; easy to crop out | The deployer's job in the EU, via labels, disclaimers or the EU icon |

Two details matter here. First, the C2PA's own explainer accepts that provenance metadata can be removed, and it pairs the signed record with a watermark or fingerprint (a "soft binding") so a verifier can find the record again. It calls that combination a durable Content Credential. Second, Google says SynthID Text survives cropping and light paraphrasing but loses confidence when text is thoroughly rewritten or translated, and that it isn't built to stop a determined adversary.

That's the case for layering. Metadata gives you rich detail but falls off easily. A watermark survives more handling but carries less information. Together they cover each other's gaps.

## What does EU Article 50 actually require?

Article 50 has four separate transparency duties, and they don't all land on the same company. The marking duty sits with the provider; the visible labeling duties sit with the deployer, meaning the organization that uses the system.

| Duty | Article | Who | What they must do | Main exceptions |
|---|---|---|---|---|
| Tell people they're talking to AI | 50(1) | Provider of a system that interacts with people | Design it so people know they're dealing with AI | Obvious from context; authorized law enforcement use |
| Mark synthetic output | 50(2) | Provider of a generative AI system | Machine-readable, detectable marking of audio, image, video and text output | Assistive standard editing; tools that don't substantially change the input; authorized law enforcement use |
| Disclose emotion recognition or biometric categorization | 50(3) | Deployer | Inform people exposed to the system | Certain authorized law enforcement uses |
| Label deepfakes | 50(4) | Deployer | Disclose that realistic image, audio or video was generated or manipulated | Evidently artistic, satirical or fictional work only needs a light-touch disclosure |
| Label public-interest text | 50(4) | Deployer | Disclose AI-generated text published to inform the public on matters of public interest | Human review plus someone holding editorial responsibility |

Article 50(5) adds that the information must be clear and given no later than the first interaction or exposure. Article 50(7) tells the Commission to encourage codes of practice and lets it adopt implementing acts if a code falls short.

## When do the EU dates apply?

The dates moved once in 2026, so check which version you're reading. The Digital Omnibus on AI, Regulation (EU) 2026/1744 of July 8, 2026, was published on July 24 and entered into force on July 27. It kept the August 2, 2026 start for Article 50 and added a short grace period for marking.

| Date | What happens |
|---|---|
| September 2025 | Code of Practice drafting starts, with more than 187 participants |
| June 10, 2026 | Final Code of Practice on transparency of AI-generated content published |
| July 20, 2026 | Commission publishes guidelines on Article 50 transparency duties |
| July 27, 2026 | Digital Omnibus on AI enters into force |
| August 2, 2026 | Article 50 applies; new generative systems must mark output |
| December 2, 2026 | Generative systems placed on the market before August 2, 2026 must comply with Article 50(2) |
| At least every two years | AI Office reviews the Code |

That legacy deadline passed on December 2, 2026, and now applies. The same December 2, 2026 date also brought a new ban on AI systems that generate child sexual abuse material or non-consensual intimate imagery of identifiable people. If you run an image or video generator, both dates matter to you. See the [news analysis of the December marking deadline](https://lowob.com/news/eu-ai-act-ai-content-marking-dec-2026/) for the short version.

## What does the Code of Practice ask for?

The Code is voluntary, but it's the clearest map of what regulators will accept. Signing signals you intend to follow it, and the Commission says enforcement will focus on monitoring adherence for signatories. If you don't sign, you'll have to show market surveillance authorities that your own measures are adequate.

Section 1 covers providers. It says no single marking technique currently meets the Act's bar, so signatories should use at least two layers where necessary, such as metadata and a watermark. Providers should also offer detection, so deployers, users, authorities, researchers and other legitimate parties can check content.

Section 2 covers deployers. It explains where and how to show labels for deepfakes and public-interest text, including an optional EU icon in three variants, and audio disclaimers where a visual label won't work. Signing means a senior person with authority to bind the company signs a form and emails it to the AI Office.

The Commission also published guidelines on the transparency duties under Article 50 on July 20, 2026, covering scope, key terms and exemptions. Read the two together.

## Who counts as the provider?

This is the question most commercial teams get wrong. If you use ChatGPT or Midjourney to make an ad, the model company is the provider of that system and the marking duty is theirs. You're a deployer, and your duty is labeling if the output is a realistic deepfake.

It changes when you build a product. If you put a generative feature in your own app under your own name, say an "AI product photo" button for your customers, you may be the provider of that AI system even though someone else trained the model. On **lowob**'s reading, the marking duty then follows you. Confirm this with counsel; the line between provider and deployer is where the legal work is.

## A worked example

Here's an illustration, with invented numbers. A European e-commerce software company launched an AI image feature in March 2026. Merchants use it to generate 40,000 lifestyle product shots a month.

1. **Status.** The feature was placed on the market before August 2, 2026, so the company had to mark output by December 2, 2026.
2. **Layer one.** Attach a C2PA manifest to each image stating it was AI-generated and which tool made it.
3. **Layer two.** Ask the model vendor whether its output already carries an invisible watermark. If not, add one, so the manifest can be relocated after a merchant's site strips metadata.
4. **Detection.** Offer a way to check an image, even a simple upload tool, as the Code expects.
5. **Deployers.** Tell merchants that if they make realistic images of real people or events, the labeling duty under Article 50(4) is theirs.

Ordinary product shots of a real product aren't obviously deepfakes. A realistic photo of a celebrity holding the product would be. That's the kind of call your merchants will ask you about, so write guidance before they do.

## How do other markets handle it?

The EU isn't alone, and the rules rhyme.

| Market | Rule | Status | What's required |
|---|---|---|---|
| EU | AI Act Article 50 | Applies from August 2, 2026; legacy systems by December 2, 2026 | Machine-readable marking by providers; labels by deployers |
| China | Measures for Labeling AI-Generated Synthetic Content | In effect since September 1, 2025 | Visible labels and metadata labels; platforms check labeling |
| California | AI Transparency Act (SB 942 as amended by AB 853) | First phase operative August 2, 2026 | Publicly accessible GenAI providers, any size: embedded disclosure in image, video and audio, optional visible label, free detection tool; $5,000 per violation |
| California, next phases | Same act | January 1, 2027 (large platforms); January 1, 2028 (capture devices) | Platforms must detect and show provenance data; devices must enable disclosures |

One difference: California's act doesn't cover AI-generated text. The EU's does. California has since enacted SB 1000, which dropped the 1 million user threshold on September 30, 2026, and AB 2713, which sets platform provenance options from January 1, 2027.

## What **lowob** would do

1. List every place your product generates images, audio, video or text, and mark each one provider or deployer.
2. For anything you provide, note whether it was on the market before August 2, 2026. If it was, marking has applied since December 2, 2026.
3. Ask each model vendor in writing what marking their output already carries: C2PA, invisible watermark, or nothing.
4. Pick two layers. For media, C2PA plus a watermark is the common pairing. For text, ask the vendor; it's the hardest case.
5. Read the Code of Practice and decide whether to sign. Signing is the cheaper route to showing compliance.
6. Write a one-page labeling rule for your marketing and content teams covering deepfakes and public-interest text.

## Common questions

### What is AI watermarking?

A signal embedded in AI-generated content so software can later tell it was made by AI. It can sit in the file's metadata, in the pixels or audio themselves, or in the statistical pattern of generated text.

### Does the EU AI Act require watermarking?

It requires providers of generative AI systems to mark outputs in a machine-readable, detectable way, under Article 50(2). It doesn't name one technique; the Commission's Code of Practice expects at least two layers where needed, such as metadata plus a watermark.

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

On the calendar · **groundcontrol**

- Dec 2, 2026 [EU AI Act: new prohibitions and synthetic-content marking apply](https://lowob.com/research/ground-control/regulation/#2-december-2026-under-regulation-eu-2026-1744-article) Rule
- Jan 1, 2027 [Colorado automated decision-making law takes effect](https://lowob.com/research/ground-control/regulation/#1-january-2027-colorado-s-automated-decision-making-tec) Rule

[See every date →](https://lowob.com/research/ground-control/)

## Next move

This week, email each AI vendor you use and ask what machine-readable marking their output carries today. Then read [the EU AI Act for commercial teams](https://lowob.com/research/the-eu-ai-act-for-commercial-teams/) to see where Article 50 sits among your other duties.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)

[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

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
- [Loeb & Loeb: China's AI labeling measures take effect September 1 (2025)](https://www.loeb.com/en/insights/publications/2025/03/chinas-ai-labeling-measures-and-mandatory-national-standards-take-effect-september-1)

*Last checked November 28, 2026. Written by Chris Wells, **lowob**.*

## Changelog

- Nov 29, 2026: First published.
