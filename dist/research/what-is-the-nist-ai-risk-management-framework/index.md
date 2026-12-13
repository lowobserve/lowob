# What Is the NIST AI Risk Management Framework (AI RMF)? The Four Functions, With a Checklist

Source: https://lowob.com/research/what-is-the-nist-ai-risk-management-framework/
Publisher: lowob (https://lowob.com)
Published: 2026-08-13 · Updated: 2026-12-08

> Summary: The NIST AI RMF is voluntary US guidance built on four functions: Govern, Map, Measure, Manage. What each asks for, and a checklist to start.

**The NIST AI Risk Management Framework (AI RMF) is voluntary guidance from the US National Institute of Standards and Technology, released January 26, 2023, for managing the risks of building or using AI.** It organizes the work into four functions: Govern, Map, Measure and Manage. It isn't a law and you can't be certified against it.

**IN SHORT:** The AI RMF gives you a shared vocabulary and a structure for AI risk: who decides, what each AI use is, how you check it, and what you do when something's wrong. Nobody forces you to use it, but banks, public agencies and large buyers increasingly ask vendors whether they do. A small company can meet its spirit with a one-page policy, an inventory and a quarterly review.

To see how this lines up with the other frameworks, use the [AI model risk crosswalk](https://lowob.com/research/ai-model-risk-crosswalk/): SR 26-2, OCC 2026-54, NIST AI RMF and the EU AI Act on one page.

## Key facts

|  |  |
| --- | --- |
| Published by | NIST, the US National Institute of Standards and Technology |
| Version | AI RMF 1.0, released January 26, 2023 |
| Status | Voluntary guidance; neither a law nor certifiable |
| Structure | 4 functions, 19 categories, 72 subcategories |
| The four functions | Govern, Map, Measure, Manage |
| Generative AI Profile | NIST AI 600-1, July 26, 2024; 12 risks |
| In progress | A revision of AI RMF 1.0; a critical infrastructure profile (concept note April 7, 2026); a Cyber AI Profile |
| Companion materials | Playbook, Roadmap, Crosswalks, the Trustworthy and Responsible AI Resource Center (launched March 30, 2023) |
| Cost | Free |

*Chart:* *lowob* *RESEARCH. Source: the key facts in this piece.* [Link to this chart](#figure-1)

## What is the AI RMF, and what isn't it?

| It is | It is not |
| --- | --- |
| Voluntary guidance from a US standards agency | A law or regulation |
| A shared vocabulary and structure for AI risk | A certifiable standard (that's ISO/IEC 42001) |
| For both builders and users of AI | Only for model developers |
| Supported by a Playbook and profiles | A one-time checklist |

The practical value is the vocabulary. When a bank's vendor questionnaire asks how you "map" and "measure" AI risk, it's quoting this framework. Answering in its terms saves a round of questions.

## What are the four functions?

Govern sits across the other three: it sets the culture, roles and rules that Map, Measure and Manage run on.

| Function | Question it answers | Size (categories / subcategories) | What it looks like at a 50-person firm (illustrative) |
| --- | --- | --- | --- |
| **Govern** | Who decides, and under what rules? | 6 / 19 | A one-page AI policy, a named owner per tool, an approval matrix |
| **Map** | What is this use, and what could go wrong? | 5 / 18 | An inventory entry per AI use: purpose, data, users, client exposure |
| **Measure** | How well is it working, and how risky is it? | 4 / 22 | A monthly sample of outputs scored for accuracy and problems |
| **Manage** | What are we doing about the risks? | 4 / 13 | An autonomy level per use, a named person who can switch it off, an incident log |

### Govern: who decides

Policies, roles and accountability. The test is whether someone outside the team could find out who approved an AI use and on what basis. Concrete actions: name an accountable executive, write down which uses need approval, train the people using the tools, and cover third-party AI in vendor reviews.

### Map: what it is and what could go wrong

Context before measurement. For each AI use, record its purpose, who uses it, what data it touches, who's affected and what the worst plausible outcome is. Map ends in a go or no-go decision. Most companies discover in this step that they have more AI in use than they thought, because features inside existing software count.

### Measure: how well it's working

Testing and monitoring, with numbers where you can get them and structured review where you can't. For a model you build, that's evaluation on a fixed test set. For a tool you buy, it's sampling real outputs and scoring them. The framework accepts quantitative, qualitative or mixed methods; what it doesn't accept is not looking.

### Manage: what you do about it

Prioritize the risks you found, decide how to treat each, and plan for when things go wrong. This is where autonomy limits, human approval steps, kill switches and incident response live.

## What does "trustworthy AI" mean in the framework?

The AI RMF describes seven characteristics a trustworthy AI system should have. They're the yardstick the four functions measure against.

| Characteristic | Plain meaning |
| --- | --- |
| Valid and reliable | It does what it's meant to, consistently |
| Safe | It doesn't endanger people or property |
| Secure and resilient | It withstands attacks and recovers from failure |
| Accountable and transparent | You can tell who's responsible and how it works |
| Explainable and interpretable | You can understand why it gave an output |
| Privacy-enhanced | It protects personal data |
| Fair, with harmful bias managed | It doesn't disadvantage groups unjustly |

These pull against each other. A more explainable model may be less accurate; more logging may mean less privacy. The framework asks you to make those trade-offs on purpose and write them down.

## What is the Generative AI Profile (NIST AI 600-1)?

A profile applies the framework to a particular setting. NIST AI 600-1, published July 26, 2024, does it for generative AI. It names 12 risks that are new with generative AI or made worse by it, and suggests actions under each function.

| # | Risk | In plain words |
| --- | --- | --- |
| 1 | CBRN information or capabilities | Easier access to chemical, biological, radiological or nuclear weapons information |
| 2 | Confabulation | Confident, false output (often called hallucination) |
| 3 | Dangerous, violent or hateful content | Output that incites or instructs harm |
| 4 | Data privacy | Leaking or inferring personal data |
| 5 | Environmental impacts | Energy and resource use of training and running models |
| 6 | Harmful bias and homogenization | Skewed or samey outputs across groups |
| 7 | Human-AI configuration | Over-reliance, misplaced trust, emotional entanglement |
| 8 | Information integrity | Misinformation and deepfakes at scale |
| 9 | Information security | New attack surfaces such as prompt injection |
| 10 | Intellectual property | Infringing or exposing protected work |
| 11 | Obscene, degrading or abusive content | Including non-consensual imagery |
| 12 | Value chain and component integration | Risk from third-party models, data and tools you don't control |

For a company buying AI tools rather than building models, risks 2, 4, 7, 9, 10 and 12 are the ones that show up in daily work.

## What has changed since 2023?

* **March 30, 2023:** NIST launched the Trustworthy and Responsible AI Resource Center, which hosts the Playbook and crosswalks.
* **July 26, 2024:** the Generative AI Profile (NIST AI 600-1).
* **January 2026:** a NIST workshop on the preliminary draft Cyber AI Profile (NIST IR 8596), which applies cybersecurity practice to AI. The workshop summary is a separate document, NIST IR 8607, published August 3, 2026. Trade press reported in May 2026 that NIST was aiming for a summer release of the guidelines; finalization is expected in 2027.
* **April 7, 2026:** a concept note for an AI RMF profile on trustworthy AI in critical infrastructure.
* **Ongoing:** NIST says AI RMF 1.0 itself is being revised as part of the White House AI Action Plan. No date has been given.

If you already know this: there's no NIST profile for AI agents yet. Until there is, the Generative AI Profile's "human-AI configuration" and "value chain" risks are the closest fit.

## How does it fit with ISO 42001 and the EU AI Act?

This table is **lowob**'s own simplification. No official crosswalk exists. NIST publishes formal crosswalks in its resource center.

|  | NIST AI RMF | ISO/IEC 42001 | EU AI Act |
| --- | --- | --- | --- |
| What it is | Voluntary guidance | Certifiable management system standard | Law |
| Who it binds | Nobody, unless a contract says so | Those who choose to certify | Providers and deployers of AI in the EU |
| Proof | Your own documentation | Third-party audit and certificate | Conformity assessment for high-risk systems |
| Cost | Free | Standard purchase plus audit fees | Compliance cost; fines for breach |
| Key dates | Revision in progress | Published 2023 | High-risk rules from December 2, 2027 (Annex III) |

A workable order: use the AI RMF to organize the work, add ISO 42001 if buyers want a certificate, and check the EU AI Act if you sell into Europe. Work done for one carries over: an AI inventory, a risk assessment per use and a record of decisions satisfy the core of all three. See [NIST AI RMF vs ISO 42001](https://lowob.com/research/nist-ai-rmf-vs-iso-42001/) and [the EU AI Act after the Omnibus](https://lowob.com/research/eu-ai-act-after-the-omnibus/).

## Who actually asks for it?

* **Regulated buyers.** Banks, insurers and healthcare groups put AI RMF questions in vendor due diligence.
* **Public sector.** US agencies and their contractors use it as the common reference.
* **Enterprise procurement.** Security questionnaires now carry an AI section, often organized by the four functions.
* **Your own board or investors**, who want to know that someone owns AI risk.

If none of these apply yet, the framework is still a cheap way to avoid the common failure: nobody knows what AI is in use or who approved it.

## A proportionate checklist for a mid-size company

* [ ] **Govern:** write a one-page AI policy and name an accountable executive
* [ ] **Govern:** set which AI uses need approval, and by whom
* [ ] **Map:** list every AI use, including AI features inside software you already pay for
* [ ] **Map:** for each, record purpose, data touched, users and client exposure
* [ ] **Map and Measure:** review each use against the 12 generative AI risks; note the ones that apply
* [ ] **Measure:** sample outputs monthly and score them; keep the results
* [ ] **Manage:** set an autonomy level and an approver for each use
* [ ] **Manage:** name who can switch each tool off, and test that they can
* [ ] **Govern and Manage:** record decisions, incidents and outcomes; review quarterly
* [ ] **All:** keep one page that answers a buyer's "how do you manage AI risk?" in the framework's four words

## What is the NIST AI RMF Playbook?

The AI RMF itself describes outcomes: what good AI risk management looks like. The Playbook suggests actions that help you reach those outcomes, mapped to each subcategory of the framework ([NIST AIRC](https://airc.nist.gov/airmf-resources/playbook)). It's voluntary, and NIST encourages you to borrow as many or as few suggestions as fit your situation.

Three things trip people up:

1. **There's no certificate.** Nobody certifies you against NIST AI RMF. If you need a certificate, look at ISO/IEC 42001 (see [NIST AI RMF vs ISO 42001](https://lowob.com/research/nist-ai-rmf-vs-iso-42001/)).
2. **It's a menu.** Doing every item is neither expected nor useful.
3. **It will change.** NIST says it updates the Playbook roughly twice a year and will update it after the framework revision ([NIST AIRC](https://airc.nist.gov/airmf-resources/playbook)).

## A minimum Playbook version you can run in a month

This is our proposal. NIST doesn't make it. It's what we'd put in place first for a company with a handful of AI systems.

**Week 1: Govern**

* Write a one-page AI use policy: what's allowed, what needs approval, what's banned.
* Name one accountable owner for AI risk overall and one owner per system.
* Build an inventory: every AI system or AI feature in use, internal and vendor-supplied.

**Week 2: Map (for your top three systems by risk)**

* For each, write intended purpose, who uses it, who's affected by its outputs, and the worst realistic failure.
* Note what data it uses and whether that includes personal data.

**Week 3: Measure**

* Define two or three tests per system: accuracy on a sample, a check for harmful or wrong outputs, and drift monitoring if it's a predictive model (see [how to detect model drift](https://lowob.com/research/how-to-detect-model-drift/)).
* Run them and save the results with a date.

**Week 4: Manage**

* For each risk you found, record a decision: fix, accept with a reason, or stop using.
* Set a review date for each system and a way to report incidents.

At the end you have an inventory, three system profiles, dated test results and a decision log. That's a credible start. In our experience it also covers most of what a buyer's security questionnaire asks for.

If you already know this: look hardest at the Playbook's Govern actions on third-party AI. That's where we usually find the biggest gaps. If your AI comes from vendors, ask them for model cards, evaluation results and their own incident process, and record what you got. Our [AI vendor security questionnaire](https://lowob.com/research/ai-vendor-security-questionnaire/) has the questions.

## What we'd do

1. Do the inventory first. An afternoon with finance's software list and a short survey finds most AI in use.
2. Write the one-page policy and name the owner the same week.
3. Pick your three riskiest uses and run them through the 12 risks.
4. Start a monthly output sample for those three.
5. Put a quarterly review in the calendar, and bring the decision record to it.

## Common questions

### What is the NIST AI Risk Management Framework?

It's voluntary guidance from the US National Institute of Standards and Technology, released January 26, 2023, for managing AI risk through four functions: Govern, Map, Measure and Manage.

### What does NIST AI RMF stand for?

NIST is the National Institute of Standards and Technology, a US standards agency. AI RMF is the Artificial Intelligence Risk Management Framework. People also write it as NIST AI RMF 1.0.

### Is the NIST AI RMF mandatory?

No. NIST says it's intended for voluntary use. Contracts, sector regulators and enterprise customers can still ask you to show that you follow it, which makes it mandatory in practice for some vendors.

### Can you get certified to the NIST AI RMF?

No. There's no certification scheme. If a buyer wants a certificate, the usual route is ISO/IEC 42001, which is a certifiable management system standard.

### What are the four functions of the NIST AI RMF?

Govern (who decides, under what rules), Map (what the AI use is and what could go wrong), Measure (how well it's working and how risky it is) and Manage (what you do about the risks). Govern cuts across the other three.

### What is NIST AI 600-1?

The Generative AI Profile of the AI RMF, published July 26, 2024. It lists 12 risks that are specific to or made worse by generative AI and suggests actions for each.

### Is the NIST AI RMF being updated?

Yes. NIST's page says AI RMF 1.0 is being revised as part of the White House AI Action Plan, with no date given. A critical infrastructure profile and a Cyber AI Profile are also in progress.

### How is the NIST AI RMF different from ISO 42001?

The AI RMF is free, voluntary guidance with no audit. ISO/IEC 42001 is a paid standard you can be audited and certified against. Many companies use the RMF to organize the work and ISO 42001 to prove it.

In this series · AI governance

* [What Is AI Governance?](https://lowob.com/research/what-is-ai-governance/)Definition hub
* [AI Governance Framework Template for Mid-Size Financial Firms](https://lowob.com/research/ai-governance-framework-template/)Template
* [What Is an AI Audit Trail?](https://lowob.com/research/what-is-an-ai-audit-trail/)Definition: audit trail
* [AI Audit Trail Checklist: What to Log for Every AI Decision](https://lowob.com/research/ai-audit-trail-checklist/)Checklist
* [Top 5 AI Governance and Audit-Trail Tools](https://lowob.com/research/top-5-ai-governance-and-audit-trail-tools/)Tools
* [What Is an AI Impact Assessment?](https://lowob.com/research/what-is-an-ai-impact-assessment/)Impact assessment

On the calendar · **groundcontrol**

* 2 Dec 2026[EU AI Act: new prohibitions and synthetic-content marking apply](https://lowob.com/research/ground-control/regulation/#2-december-2026-under-regulation-eu-2026-1744-article)Rule
* 1 Jan 2027[Colorado automated decision-making law takes effect](https://lowob.com/research/ground-control/regulation/#1-january-2027-colorado-s-automated-decision-making-tec)Rule

[See every date →](https://lowob.com/research/ground-control/)

## Next move

List every AI tool and AI feature your company uses, with one owner next to each. That inventory is the Map function, and everything else hangs off it. Then use our [AI governance framework template](https://lowob.com/research/ai-governance-framework-template/) and see [what a decision record is](https://lowob.com/research/what-is-a-decision-record/).

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)Starts with a free one-hour consultation.[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

* [NIST: AI Risk Management Framework (page updated August 13, 2026)](https://www.nist.gov/itl/ai-risk-management-framework)
* [NIST AI Resource Center: AI RMF Core](https://airc.nist.gov/airmf-resources/airmf/5-sec-core/)
* [NIST AI 600-1: Generative Artificial Intelligence Profile, July 26, 2024](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf)
* [NIST: Workshop summary report for Cyber AI Profile hybrid workshop (NIST IR 8607), August 3, 2026](https://www.nist.gov/node/1917811)
* [Washington Technology: NIST aims for summer release of AI cyber guidelines, May 15, 2026](https://washingtontechnology.com/companies/2026/05/nist-aims-summer-release-ai-cyber-guidelines/413590/)

*Last checked November 28, 2026. Written by Chris Wells, **lowob**.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** Wells, C. (2026). What Is the NIST AI Risk Management Framework (AI RMF)? The Four Functions, With a Checklist. **lowob** RESEARCH. Published 13 August 2026, updated 28 November 2026. [https://lowob.com/research/what-is-the-nist-ai-risk-management-framework/](https://lowob.com/research/what-is-the-nist-ai-risk-management-framework/)

BibTeX

```
@online{lowob2026whatisthenistairiskmanag,
  author  = {Wells, Chris},
  title   = {What Is the NIST AI Risk Management Framework (AI RMF)? The Four Functions, With a Checklist},
  organization = {lowob},
  date    = {2026-08-13},
  urldate = {2026-11-28},
  url     = {https://lowob.com/research/what-is-the-nist-ai-risk-management-framework/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

Changelog

* 28 Nov 2026: Added the size of each function (19 categories, 72 subcategories), the seven trustworthy AI characteristics, the full list of 12 generative AI risks, a timeline of changes since 2023, a comparison with ISO 42001 and the EU AI Act, a 10-point checklist and four more common questions. Clarified that NIST IR 8596 is the draft Cyber AI Profile and NIST IR 8607 is the workshop summary.
* 17 Nov 2026: Updated.
* 13 Aug 2026: Published.

[All Research](https://lowob.com/research/#all)

## Content List

1. [Key facts](#key-facts)
2. [What is the AI RMF, and what isn't it?](#what-is-the-ai-rmf-and-what-isnt-it)
3. [What are the four functions?](#what-are-the-four-functions)
4. [What does "trustworthy AI" mean in the framework?](#what-does-trustworthy-ai-mean-in-the-framework)
5. [What is the Generative AI Profile (NIST AI 600-1)?](#what-is-the-generative-ai-profile-nist-ai-600-1)
6. [What has changed since 2023?](#what-has-changed-since-2023)
7. [How does it fit with ISO 42001 and the EU AI Act?](#how-does-it-fit-with-iso-42001-and-the-eu-ai-act)
8. [Who actually asks for it?](#who-actually-asks-for-it)
9. [A proportionate checklist for a mid-size company](#a-proportionate-checklist-for-a-mid-size-company)
10. [What we'd do](#what-wed-do)
11. [Common questions](#common-questions)
12. [Next move](#next-move)
13. [Sources](#sources)
