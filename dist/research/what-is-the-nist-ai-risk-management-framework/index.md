# What Is the NIST AI Risk Management Framework (AI RMF)? The Four Functions, With a Checklist

Source: https://lowob.com/research/what-is-the-nist-ai-risk-management-framework/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-08-13
Function: Strategy
Research checked: 2026-11-28

> Summary: The NIST AI RMF is voluntary US guidance for managing AI risk through four functions: Govern, Map, Measure, Manage. What each asks for, and a checklist to start.

<section id="answer">

**The NIST AI Risk Management Framework (AI RMF) is voluntary guidance from the US National Institute of Standards and Technology, released January 26, 2023, for managing the risks of building or using AI.** It organizes the work into four functions: Govern, Map, Measure and Manage. It isn't a law and you can't be certified against it.

</section>

**IN SHORT:** The AI RMF gives you a shared vocabulary and a structure for AI risk: who decides, what each AI use is, how you check it, and what you do when something's wrong. Nobody forces you to use it, but banks, public agencies and large buyers increasingly ask vendors whether they do. A small company can meet its spirit with a one-page policy, an inventory and a quarterly review.

## Key facts

| | |
| --- | --- |
| Published by | NIST, the US National Institute of Standards and Technology |
| Version | AI RMF 1.0, released January 26, 2023 |
| Status | Voluntary guidance; not a law, not certifiable |
| Structure | 4 functions, 19 categories, 72 subcategories |
| The four functions | Govern, Map, Measure, Manage |
| Generative AI Profile | NIST AI 600-1, July 26, 2024; 12 risks |
| In progress | A revision of AI RMF 1.0; a critical infrastructure profile (concept note April 7, 2026); a Cyber AI Profile |
| Companion materials | Playbook, Roadmap, Crosswalks, the Trustworthy and Responsible AI Resource Center (launched March 30, 2023) |
| Cost | Free |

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

- **March 30, 2023:** NIST launched the Trustworthy and Responsible AI Resource Center, which hosts the Playbook and crosswalks.
- **July 26, 2024:** the Generative AI Profile (NIST AI 600-1).
- **January 2026:** a NIST workshop on the preliminary draft Cyber AI Profile (NIST IR 8596), which applies cybersecurity practice to AI. The workshop summary is a separate document, NIST IR 8607, published August 3, 2026. Trade press reported in May 2026 that NIST was aiming for a summer release of the guidelines; finalization is expected in 2027.
- **April 7, 2026:** a concept note for an AI RMF profile on trustworthy AI in critical infrastructure.
- **Ongoing:** NIST says AI RMF 1.0 itself is being revised as part of the White House AI Action Plan. No date has been given.

If you already know this: there's no NIST profile for AI agents yet. Until there is, the Generative AI Profile's "human-AI configuration" and "value chain" risks are the closest fit.

## How does it fit with ISO 42001 and the EU AI Act?

This table is **lowob**'s own simplification, not an official crosswalk. NIST publishes formal crosswalks in its resource center.

| | NIST AI RMF | ISO/IEC 42001 | EU AI Act |
| --- | --- | --- | --- |
| What it is | Voluntary guidance | Certifiable management system standard | Law |
| Who it binds | Nobody, unless a contract says so | Those who choose to certify | Providers and deployers of AI in the EU |
| Proof | Your own documentation | Third-party audit and certificate | Conformity assessment for high-risk systems |
| Cost | Free | Standard purchase plus audit fees | Compliance cost; fines for breach |
| Key dates | Revision in progress | Published 2023 | High-risk rules from December 2, 2027 (Annex III) |

A workable order: use the AI RMF to organize the work, add ISO 42001 if buyers want a certificate, and check the EU AI Act if you sell into Europe. Work done for one carries over: an AI inventory, a risk assessment per use and a record of decisions satisfy the core of all three. See [NIST AI RMF vs ISO 42001](https://lowob.com/research/nist-ai-rmf-vs-iso-42001/) and [the EU AI Act after the Omnibus](https://lowob.com/research/eu-ai-act-after-the-omnibus/).

## Who actually asks for it?

- **Regulated buyers.** Banks, insurers and healthcare groups put AI RMF questions in vendor due diligence.
- **Public sector.** US agencies and their contractors use it as the common reference.
- **Enterprise procurement.** Security questionnaires now carry an AI section, often organized by the four functions.
- **Your own board or investors**, who want to know that someone owns AI risk.

If none of these apply yet, the framework is still a cheap way to avoid the common failure: nobody knows what AI is in use or who approved it.

## A proportionate checklist for a mid-size company

- [ ] **Govern:** write a one-page AI policy and name an accountable executive
- [ ] **Govern:** set which AI uses need approval, and by whom
- [ ] **Map:** list every AI use, including AI features inside software you already pay for
- [ ] **Map:** for each, record purpose, data touched, users and client exposure
- [ ] **Map and Measure:** review each use against the 12 generative AI risks; note the ones that apply
- [ ] **Measure:** sample outputs monthly and score them; keep the results
- [ ] **Manage:** set an autonomy level and an approver for each use
- [ ] **Manage:** name who can switch each tool off, and test that they can
- [ ] **Govern and Manage:** record decisions, incidents and outcomes; review quarterly
- [ ] **All:** keep one page that answers a buyer's "how do you manage AI risk?" in the framework's four words

## What we'd do

1. Do the inventory first. An afternoon with finance's software list and a short survey finds most AI in use.
2. Write the one-page policy and name the owner the same week.
3. Pick your three riskiest uses and run them through the 12 risks.
4. Start a monthly output sample for those three.
5. Put a quarterly review in the calendar, and bring the decision record to it.

## Common questions

**What is the NIST AI Risk Management Framework?**
It's voluntary guidance from the US National Institute of Standards and Technology, released January 26, 2023, for managing AI risk through four functions: Govern, Map, Measure and Manage.

**What does NIST AI RMF stand for?**
NIST is the National Institute of Standards and Technology, a US standards agency. AI RMF is the Artificial Intelligence Risk Management Framework. People also write it as NIST AI RMF 1.0.

**Is the NIST AI RMF mandatory?**
No. NIST says it's intended for voluntary use. Contracts, sector regulators and enterprise customers can still ask you to show that you follow it, which makes it mandatory in practice for some vendors.

**Can you get certified to the NIST AI RMF?**
No. There's no certification scheme. If a buyer wants a certificate, the usual route is ISO/IEC 42001, which is a certifiable management system standard.

**What are the four functions of the NIST AI RMF?**
Govern (who decides, under what rules), Map (what the AI use is and what could go wrong), Measure (how well it's working and how risky it is) and Manage (what you do about the risks). Govern cuts across the other three.

**What is NIST AI 600-1?**
The Generative AI Profile of the AI RMF, published July 26, 2024. It lists 12 risks that are specific to or made worse by generative AI and suggests actions for each.

**Is the NIST AI RMF being updated?**
Yes. NIST's page says AI RMF 1.0 is being revised as part of the White House AI Action Plan, with no date given. A critical infrastructure profile and a Cyber AI Profile are also in progress.

**How is the NIST AI RMF different from ISO 42001?**
The AI RMF is free, voluntary guidance with no audit. ISO/IEC 42001 is a paid standard you can be audited and certified against. Many companies use the RMF to organize the work and ISO 42001 to prove it.

## Next move

List every AI tool and AI feature your company uses, with one owner next to each. That inventory is the Map function, and everything else hangs off it. Then use our [AI governance framework template](https://lowob.com/research/ai-governance-framework-template/) and see [what a decision record is](https://lowob.com/research/what-is-a-decision-record/).

## Changelog

- 2026-11-28: Added the size of each function (19 categories, 72 subcategories), the seven trustworthy AI characteristics, the full list of 12 generative AI risks, a timeline of changes since 2023, a comparison with ISO 42001 and the EU AI Act, a 10-point checklist and four more common questions. Clarified that NIST IR 8596 is the draft Cyber AI Profile and NIST IR 8607 is the workshop summary.
- 2026-11-17: Updated.
- 2026-08-13: Published.

## Sources

- [NIST: AI Risk Management Framework (page updated August 13, 2026)](https://www.nist.gov/itl/ai-risk-management-framework)
- [NIST AI Resource Center: AI RMF Core](https://airc.nist.gov/airmf-resources/airmf/5-sec-core/)
- [NIST AI 600-1: Generative Artificial Intelligence Profile, July 26, 2024](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf)
- [NIST: Workshop summary report for Cyber AI Profile hybrid workshop (NIST IR 8607), August 3, 2026](https://www.nist.gov/node/1917811)
- [Washington Technology: NIST aims for summer release of AI cyber guidelines, May 15, 2026](https://washingtontechnology.com/companies/2026/05/nist-aims-summer-release-ai-cyber-guidelines/413590/)

*Last checked November 28, 2026. Written by Chris Wells, **lowob**.*
