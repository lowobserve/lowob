# SR 11-7 Checklist for AI and LLM Models (After SR 26-2)

Source: https://lowob.com/research/sr-11-7-checklist-for-ai-models/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-13
Updated: 2026-12-23
Function: Strategy

> Summary: SR 11-7 was superseded on April 17, 2026, yet its sections still make a usable frame. A 24-check list for an LLM use case: build, validation, inventory, vendor.

**SR 11-7 has been superseded: the Federal Reserve's SR 26-2 letter of April 17, 2026 says it supersedes SR 11-7, and the OCC rescinded its copy the same day. Its structure still works as a checklist for an LLM use case: purpose and testing during development, independent validation built on conceptual soundness, ongoing monitoring and outcomes analysis, an inventory entry and documentation, and evidence from the vendor. Treat that checklist as internal governance. The 2026 guidance puts generative and agentic AI outside its scope, so these checks are not a compliance claim against any agency text.**

**IN SHORT:** If your model risk policy still follows SR 11-7's headings, you can run an LLM through it without rewriting the policy. The 24 checks below are grouped under the letter's own sections, and each one names the text it comes from. If you want the background on model risk management first, start at the hub, [what is model risk management](https://lowob.com/research/what-is-model-risk-management/). This page doesn't repeat what replaced the 2011 letter or how the two texts differ, so read [SR 11-7 vs SR 26-2](https://lowob.com/research/sr-26-2-vs-sr-11-7/) and [SR 26-2 explained](https://lowob.com/research/what-is-sr-26-2/) for that.

This page reports what published supervisory documents say. It isn't legal or compliance advice.

## Key facts

| Fact | Detail |
| --- | --- |
| SR 11-7 | "Guidance on Model Risk Management," April 4, 2011, Federal Reserve with the OCC ([Federal Reserve](https://www.federalreserve.gov/supervisionreg/srletters/sr1107.htm)) |
| Status | Superseded by SR 26-2, dated April 17, 2026, which also supersedes SR 21-8 ([Federal Reserve](https://www.federalreserve.gov/supervisionreg/srletters/sr2602.htm)) |
| OCC copy | Bulletin 2011-12 rescinded by OCC Bulletin 2026-13, April 17, 2026 ([OCC](https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-13.html)) |
| Old page warning | The SR 11-7 page shows no superseded notice; footer says last updated August 19, 2011 (checked December 13, 2026) |
| Generative and agentic AI | Outside the 2026 guidance's scope, by footnote 3 ([guidance PDF](https://www.federalreserve.gov/supervisionreg/srletters/SR2602a1.pdf)) |
| Validation elements, 2011 | Conceptual soundness, ongoing monitoring, outcomes analysis (letter pp. 3-4) |
| Review frequency, 2011 | "at least annually but more frequently if warranted" |
| Vendor models, 2011 | Validation applies "equally" to in-house and vendor models (letter p. 3) |
| OCC AI framework | Bulletin 2026-54, November 4, 2026, an examiner resource ([OCC](https://occ.gov/news-issuances/bulletins/2026/bulletin-2026-54.html)) |
| Interagency request for information on model risk and AI | Planned, per OCC Bulletin 2026-13; none found in searches on December 13 and December 23, 2026 |

## Is SR 11-7 still in force in 2027?

The agencies say it has been replaced. The Federal Reserve's [SR 26-2 letter](https://www.federalreserve.gov/supervisionreg/srletters/sr2602.htm), dated April 17, 2026 and signed by Randall D. Guynn, says it supersedes SR 11-7 and SR 21-8, the 2021 statement on BSA/AML models. The OCC's [Bulletin 2026-13](https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-13.html) rescinds Bulletin 2011-12, the OCC's copy of the 2011 guidance, along with the Comptroller's Handbook booklet on model risk and Bulletin 1997-24 on credit scoring models.

![SR 11-7 lasted 15 years before SR 26-2 superseded it in April 2026. Timeline: SR 11-7 April 4, 2011; SR 21-8 April 9, 2021; FDIC exam module October 2025 still citing SR 11-7; SR 26-2 April 17, 2026; OCC 2026-54 November 4, 2026.](https://lowob.com/assets/research/batch-d/sr-11-7-checklist-for-ai-models-1.svg)

*Chart:* ***lowob*** *RESEARCH. Source: Federal Reserve SR 11-7 and SR 26-2; OCC Bulletins 2026-13 and 2026-54; FDIC exam module rc-mrm (dated 10/25), checked December 13, 2026*

If you search "SR 11-7," there are two traps to watch for. The [SR 11-7 page](https://www.federalreserve.gov/supervisionreg/srletters/sr1107.htm) itself carries no superseded or inactive notice, and its footer gives a last update of August 19, 2011. And the Fed's [FRRS page](https://www.federalreserve.gov/frrs/guidance/supervisory-guidance-on-model-risk-management.htm) titled "Supervisory Guidance on Model Risk Management," which is the name of the 2011 attachment, now shows the 2026 text, so anyone looking for the 2011 attachment through that URL gets the 2026 version.

One older document hasn't caught up. In the copy read for this page, the FDIC's examination module "[Model Risk Management: Core Analysis Procedures](https://www.fdic.gov/risk-management-manual-examination-policies/rc-mrm.pdf)," dated October 2025, still cites FIL-22-2017 and SR 11-7 and doesn't mention the 2026 revision, though the FDIC may have updated it since. The FDIC [rescinded its own copy of the 2011 guidance](https://lowob.com/research/sr-26-2-vs-sr-11-7/) on April 17, 2026, so read the module as history and not as current instruction. This page uses that module for its practical detail on how the 2011 guidance was applied, and marks each item that comes from it.

So why build a checklist on a superseded letter? Footnote 3 of the [2026 guidance](https://www.federalreserve.gov/supervisionreg/srletters/SR2602a1.pdf) (p. 3) says generative and agentic AI are outside its scope because they're novel and changing fast, and that banks should still use their own risk management and governance to set controls for the tools it doesn't cover. In **lowob**'s view, if your existing policy is organized the way SR 11-7 was, that policy is the obvious place to put those controls.

## What does SR 11-7 actually ask for, section by section?

The letter has five sections: Model Risk Management; Model Development, Implementation, and Use; Model Validation; Governance, Policies, and Controls; and Contacts ([letter PDF](https://www.federalreserve.gov/supervisionreg/srletters/sr1107.pdf)). The 21-page attachment is not quoted here. Everything below comes from the letter and, where marked, the FDIC module.

| Letter section | What the letter says | Checklist part |
| --- | --- | --- |
| Model Risk Management | A model is a quantitative method, system or approach that processes input data into quantitative estimates. Model risk comes from fundamental errors and from incorrect or inappropriate use, including misunderstanding limitations. "Effective challenge" is "critical analysis by objective, informed parties" (p. 2) | Scope decision; part 1 |
| Model Development, Implementation, and Use | Testing should show the model performs as intended and is accurate and stable, among other qualities. Uncertainty can be handled with conservative adjustments, less reliance on the output, or use alongside other models (p. 3) | Part 1 |
| Model Validation | Done generally by staff not responsible for development or use. Three core elements. Periodic review "at least annually." Applies equally to vendor models (pp. 3-4) | Parts 2 and 4 |
| Governance, Policies, and Controls | Board keeps model risk within tolerance; senior management mitigates limitations; internal audit assesses the framework. Documentation for "parties unfamiliar with a model." An inventory of models in use, in development or recently retired (pp. 4-5) | Part 3 |
| Contacts | Who to call at the Fed | None |

Scale was built in from the start. The letter applied to Fed-supervised banking organizations according to their size, nature, complexity and extent of model use, and stated no asset threshold ([Federal Reserve](https://www.federalreserve.gov/supervisionreg/srletters/sr1107.htm)). The 2026 letter, by contrast, says the guidance is "expected to be most relevant to banking organizations with over $30 billion in total assets."

## Does an LLM count as a "model" under SR 11-7's definition?

Sometimes, and you have to decide and write down why. The letter's test is a quantitative method that turns input data into quantitative estimates (p. 2), and an LLM that scores a complaint for severity, classifies a transaction or estimates a probability fits that wording more easily than one that drafts a customer email. A chat assistant that only writes prose is a harder fit, and **lowob**'s view is that if your policy forces it through the definition, you'll get paperwork without much control.

In 2026 there's a second layer to the question. On **lowob**'s reading, a chat assistant built on a generative model falls under footnote 3's exclusion from the revised guidance, whatever your old definition says. So the record you keep should answer two things, which are whether this is a model under your internal policy and whether it's inside or outside the 2026 guidance's scope. Both answers go in the inventory entry. The UK statement handles the definition differently, and that's covered in [PRA SS1/23 and AI models](https://lowob.com/research/pra-ss1-23-ai-models/).

The FDIC module offers a cleaner way to see an LLM use case. It splits any model into three components: an information input component, a processing component that turns inputs into estimates, and a reporting component that turns estimates into business information ([FDIC module](https://www.fdic.gov/risk-management-manual-examination-policies/rc-mrm.pdf), p. 1).

![In an LLM use case, the vendor model is only the processing part. Diagram of three boxes: input (prompt, retrieved documents, user data), processing (vendor model plus orchestration), reporting (output shown to a user or acted on).](https://lowob.com/assets/research/batch-d/sr-11-7-checklist-for-ai-models-2.svg)

*Chart:* ***lowob*** *RESEARCH. Source: FDIC, Model Risk Management: Core Analysis Procedures (dated 10/25), p. 1;* ***lowob*** *reading, illustrative*

That split matters because, in **lowob**'s view, many of the failures a bank would care about sit outside the vendor model. A stale retrieval index is an input problem, and a screen that presents a guess as a fact is a reporting problem. Both are yours to own, and the vendor's evaluation results won't test either one.

## Checklist part 1: what to check during development and use of an LLM

There are six checks here, drawn from the letter's development section and the FDIC module. The right-hand column is **lowob**'s reading of what each one looks like for an LLM.

| # | Check | For an LLM use case | Basis |
| --- | --- | --- | --- |
| 1 | Purpose and intended use are written down, with uses that are out of bounds | "Drafts replies for agent review; never sends to customers directly" | FDIC module p. 4; letter p. 2 (inappropriate use) |
| 2 | Alternative approaches considered are recorded | A rules engine, a conventional classifier, a different LLM, or no model | FDIC module p. 4 |
| 3 | Inputs, processing and reporting are mapped | Prompt, retrieved documents, user data; vendor model plus orchestration; the output shown or acted on | FDIC module p. 1 |
| 4 | Testing shows the model performs as intended and is accurate and stable | Labeled test cases from real work; the same prompt run repeatedly to see whether answers hold | Letter p. 3 |
| 5 | Small input changes are tested for their effect on outputs | Reworded prompts, reordered retrieved documents, typos in user text | FDIC module p. 10 |
| 6 | Limitations are named, with a way to handle the uncertainty | Conservative use, less reliance on the output (human review), or a second model alongside | Letter p. 3 |

Check 6 deserves more time than it usually gets. The letter offers three ways to handle uncertainty, and for an LLM the second one, relying less on the output, usually means human review. Write down the point at which a reviewer has to step in, because "a human checks it" with no threshold just restates the limitation.

In **lowob**'s view, check 5 is where an LLM test plan needs the most cases. The input is free text and a customer can phrase the same request a hundred ways, so the FDIC module's test of small input changes becomes a core test.

## Checklist part 2: what to check in validation

This part has seven checks. The letter names three core validation elements, starting with evaluation of conceptual soundness, including review of documentation and empirical evidence. The other two are ongoing monitoring, where benchmarking can be used, and outcomes analysis, including back-testing (pp. 3-4).

| # | Check | For an LLM use case | Basis |
| --- | --- | --- | --- |
| 7 | The validator isn't responsible for development or use | Someone outside the team that wrote the prompts and owns the workflow | Letter p. 3 |
| 8 | Every component is validated: inputs, processing, outputs, reports | Retrieval sources and the output screen, as well as the model | Letter p. 3; [FRBSF copy](https://www.frbsf.org/wp-content/uploads/2011-0525.pdf) |
| 9 | Conceptual soundness: documentation and empirical evidence reviewed | Vendor model or system card, your prompt and retrieval design, and the fit between the task and the model's documented limits | Letter pp. 3-4 |
| 10 | Ongoing monitoring, with benchmarking and process verification | Sampled output quality, compared with a second model or a simple baseline; a check that retrieval and tools still run as designed | Letter pp. 3-4; FDIC module p. 9 |
| 11 | Outcomes analysis on a sample not used in development | A held-out labeled set never used to tune prompts | Letter pp. 3-4; FRBSF copy |
| 12 | Effective challenge is on the record | Written findings from objective, informed reviewers, and the owner's response | Letter p. 2 |
| 13 | Periodic review "at least annually but more frequently if warranted" | Plus a review on any vendor model version change, prompt change or retrieval change | Letter p. 3; FRBSF copy |

![Validation holds 7 of the 24 checks, the most of the four areas. Bar chart of checks per area in this page's checklist: development and use 6, validation 7, governance, inventory and documentation 6, vendor 5.](https://lowob.com/assets/research/batch-d/sr-11-7-checklist-for-ai-models-3.svg)

*Chart:* ***lowob*** *RESEARCH. Source:* ***lowob*** *count of the checklist on this page, not an agency count*

Back-testing, in the letter's sense, compares actual outcomes with model forecasts over a sample period not used in development ([FRBSF copy](https://www.frbsf.org/wp-content/uploads/2011-0525.pdf)). The LLM version of check 11 holds strictly to the second half of that definition. If you score the model on the same cases you used to tune the prompt, what you learn is how well you tuned the prompt to those cases. For how many cases you need and how to read an error rate, see [how to validate an LLM under model risk rules](https://lowob.com/research/how-to-validate-an-llm-for-model-risk/).

Check 13 is the one most likely to be wrong in an old policy. An annual cycle made sense for a model that changed when the bank changed it, but a vendor LLM changes when the vendor ships a new version or retires the old one. The OCC's AI framework makes the same point in examiner terms, which is that retraining, prompt changes and vendor updates can change behavior ([OCC framework](https://occ.gov/news-issuances/news-releases/2026/nr-occ-2026-97a.pdf)). The 2026 guidance sets no fixed frequency and ties timing to purpose, methodology, how often the model changes and data limits (pp. 7-8). Drift detection is covered in [how to detect model drift](https://lowob.com/research/what-is-model-drift/#how-do-you-detect-model-drift).

Check 12 is easy to fake. The letter says effective challenge depends on incentives, competence and influence, so if your reviewer reports to the use-case owner or can't stop a launch, you're getting a signature and not much else.

## Checklist part 3: what governance, inventory and documentation to have

These six checks come from the letter's governance section, with inventory fields from the FDIC module.

| # | Check | For an LLM use case | Basis |
| --- | --- | --- | --- |
| 14 | An inventory entry lists purpose, intended use, risk level, implementation status, validation dates and owners | Add the vendor, the exact model version string, the prompt and template version, and the retrieval sources | FDIC module pp. 3-4; **lowob** addition |
| 15 | The inventory covers models in use, in development and recently retired | Pilots and retired prompts included | Letter p. 5 |
| 16 | The scope decision is recorded | In or out of your model policy, and in or out of footnote 3 of the 2026 guidance, with the reason | Letter p. 2; 2026 guidance p. 3 |
| 17 | Documentation lets "parties unfamiliar with a model" understand how it works and its limits | A reader outside the build team can follow the prompt, the retrieval design and the limits | Letter p. 4 |
| 18 | Roles are clear: board tolerance, senior management mitigation, internal audit review | Name who accepts the residual risk of the use case and who audits the framework | Letter p. 4 |
| 19 | Work by outside parties follows "a clearly written and agreed-upon scope of work" | A consultant's red-team or validation engagement has a written scope | Letter p. 4 |

The model version string in check 14 is the field most worth adding. Vendors retire models on their own schedule, and if your entry only says "GPT" or "Claude" it can't tell you which validation applies to what's running. The [AI inventory template](https://lowob.com/research/ai-inventory-template/) has the full field list, and for the documentation file itself there's [how to document an AI model for regulators](https://lowob.com/research/how-to-document-an-ai-model-for-regulators/). If you track these entries in a tool, the options are compared in [model risk management software](https://lowob.com/research/model-risk-management-software/).

## Checklist part 4: what to get from the LLM vendor

There are five checks for the vendor. The letter says validation applies "equally to models developed in-house and to those purchased from or developed by vendors" (p. 3), and the FDIC module sets out what that meant in practice.

| # | Check | For an LLM use case | Basis |
| --- | --- | --- | --- |
| 20 | Your policy gives vendor models no exemption from validation | The same checks 7 to 13 apply to a hosted LLM | Letter p. 3 |
| 21 | Developmental evidence from the vendor explains components, design and intended use | Model or system card, published evaluation results | FDIC module p. 3 |
| 22 | Your own customization, data and assumptions are documented | System prompt, any fine-tune, retrieval sources and settings | FDIC module p. 3 |
| 23 | Your own use is validated, including sensitivity analysis and benchmarking | Prompt-variation tests and a comparison against a second model | FDIC module p. 3 |
| 24 | The vendor's deprecation and retirement terms are on file | Notice period and what "deprecated" and "retired" mean | **lowob** addition |

Check 24 is a **lowob** addition with no basis in SR 11-7, and it's there because a hosted model can stop working on a date you don't set. As one example, Anthropic's [model deprecations page](https://platform.claude.com/docs/en/about-claude/model-deprecations) says it gives "at least 60 days' notice" before retiring a publicly released model. A deprecated model still works but is no longer recommended and has a retirement date, while a retired model fails requests (checked December 13, 2026). Sixty days is a short window for a re-validation that an annual cycle never planned for. The [model retirement playbook](https://lowob.com/research/model-retirement-playbook/) and [how to migrate off a deprecated AI model](https://lowob.com/research/how-to-migrate-off-a-deprecated-ai-model/) cover the switch itself.

If you're a vendor selling into banks, you can work from the other side of this list. The [AI evidence file for bank vendors](https://lowob.com/research/ai-evidence-file-for-bank-vendors/) sets out the documents a bank's reviewer will ask for.

## What did SR 26-2 change for this checklist?

In **lowob**'s reading, two changes matter most for an LLM. The full comparison is in [SR 11-7 vs SR 26-2](https://lowob.com/research/sr-26-2-vs-sr-11-7/), and these are the validation points that touch this checklist:

| Item | SR 11-7 letter (2011) | 2026 guidance |
| --- | --- | --- |
| Conceptual soundness | Yes; documentation and empirical evidence | Yes; design, assumptions, data, developmental testing; benchmarking to other models |
| Ongoing monitoring | Yes; benchmarking | Yes |
| Outcomes analysis | Yes; back-testing | Yes; back-testing or outlier analysis |
| Frequency | "at least annually" | No fixed schedule |
| Vendor models | Validation applies equally | Principles apply despite limited vendor transparency |

Sources: [SR 11-7 letter](https://www.federalreserve.gov/supervisionreg/srletters/sr1107.pdf); [2026 guidance](https://www.federalreserve.gov/supervisionreg/srletters/SR2602a1.pdf), pp. 3, 7-13.

The first change is the scope footnote covered above, and the second is review timing. In 2026 validation generally happens before first use, though an urgent need may allow earlier use with added controls. No fixed frequency is set, so timing depends on purpose, methodology, how often the model changes and data limits (pp. 7-8). In **lowob**'s view that fits a vendor LLM better than "at least annually," which is why check 13 adds event triggers.

A few other 2026 points bear on the checklist. The 2026 text drops formal tiering and asks for materiality based on exposure and purpose, and immaterial models still need identifying and monitoring for changes in materiality (p. 4). It says validation quality depends on the rigor of the review rather than on organizational structure (p. 8). Its vendor section (VII, pp. 11-13) accepts that a bank may not get a vendor's code, data or methodology, and still expects the bank to understand the vendor model's conceptual soundness, design, development data and performance, and to document, justify and evaluate customizations. The section doesn't mention contingency planning. The 2026 inventory expectation is information enough to understand model risk one model at a time and in aggregate (p. 11). The OCC bulletin adds that the guidance "does not set forth enforceable standards or prescriptive requirements" ([OCC](https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-13.html)). A 24-item checklist built on the 2026 text alone is on [SR 26-2 explained](https://lowob.com/research/what-is-sr-26-2/).

## Where does the OCC's AI framework pick up what SR 26-2 left out?

It covers generative and agentic AI at national banks, as a reference for examiners. OCC Bulletin 2026-54, "Super Intelligence: Supervisory Framework," dated November 4, 2026, is an examiner resource that "does not establish supervisory expectations for banks" ([OCC](https://occ.gov/news-issuances/bulletins/2026/bulletin-2026-54.html)). Footnote 1 of the framework says Bulletin 2026-13's model risk principles apply to non-generative, non-agentic models, and that the framework is more applicable to generative and agentic systems ([framework PDF](https://occ.gov/news-issuances/news-releases/2026/nr-occ-2026-97a.pdf); page numbers approximate).

So an LLM use case at a national bank has two references to line up against: this checklist for your own governance, and the OCC framework for what an examiner may look at. The pillars and tiers are explained in [OCC Bulletin 2026-54 explained](https://lowob.com/research/occ-bulletin-2026-54-explained/), and the [AI model risk crosswalk](https://lowob.com/research/ai-model-risk-crosswalk/) maps controls across the frameworks.

One more document may arrive. The OCC bulletin says the agencies plan "to issue in the near future a request for information" on model risk management, with attention to AI including generative and agentic AI. Searches on December 13 and December 23, 2026 didn't find any such request from the three agencies. If one appears, recheck the scope of footnote 3 first.

## What lowob would do

1. Run the scope test first (check 16) and record both answers. It decides how much of the rest applies.
2. Put the model version string and prompt version in the inventory before anything else goes live. Every later check depends on knowing what was tested.
3. Build the held-out test set (check 11) before you tune any prompts, and lock it. If you build it afterward, it's hard to show that no tuning case slipped in.
4. Replace "at least annually" with "annually, and on any vendor version, prompt or retrieval change" in the policy wording for LLMs.
5. File the vendor's deprecation terms with the inventory entry and plan the next re-validation inside that notice window.

This checklist is for a bank or lender whose model risk policy is already organized the old way. If you're a small team with one internal chat tool and no model policy, start with the inventory template and skip the rest until the tool touches a customer or a decision.

## Common questions

### Is SR 11-7 still in effect?

Not according to the agencies. The Federal Reserve's SR 26-2 letter, dated April 17, 2026, says it supersedes SR 11-7. The OCC rescinded its copy, Bulletin 2011-12, the same day. The old SR 11-7 web page doesn't say so (checked December 13, 2026).

### What is SR 11-7 compliance?

It's a phrase for aligning a model risk program with the 2011 guidance. That guidance is superseded, so what a given policy, contract or audit means by the phrase is for the bank and its counsel to read. This page draws no conclusion about legal effect.

### What replaced SR 11-7?

SR 26-2, "Revised Guidance on Model Risk Management," April 17, 2026. The OCC issued Bulletin 2026-13, "Model Risk Management: Revised Guidance," the same day. The details are in [SR 11-7 vs SR 26-2](https://lowob.com/research/sr-26-2-vs-sr-11-7/).

### What are the three elements of model validation in SR 11-7?

Evaluation of conceptual soundness, ongoing monitoring and outcomes analysis. The letter mentions benchmarking under monitoring and back-testing under outcomes analysis. The 2026 guidance keeps all three.

### Does SR 11-7 apply to AI?

SR 11-7 is superseded, so it no longer applies as current Federal Reserve guidance, to AI or anything else. Its letter defined a model as a quantitative method turning input data into quantitative estimates, so an AI tool was in or out on that test. The 2026 guidance applies to non-generative, non-agentic AI and places generative and agentic AI outside its scope.

### Does SR 11-7 apply to LLMs?

SR 11-7 itself is superseded, so what matters now is whether your own policy covers LLMs, if it was built on SR 11-7. An LLM producing a score or classification fits the 2011 definition more easily than one drafting text, and in 2026 a generative model falls under footnote 3's exclusion. Record the decision either way.

### How often does SR 11-7 require model validation?

The letter calls for periodic review of each model "at least annually but more frequently if warranted." The 2026 guidance sets no fixed frequency.

### Does SR 11-7 cover vendor models?

Yes. The letter says validation applies equally to in-house and vendor models. The FDIC exam module adds that banks should get developmental evidence from the vendor and validate their own use.

### What is effective challenge in model risk management?

The letter defines it as "critical analysis by objective, informed parties." It says its effectiveness depends on incentives, competence and influence.

### Is there an official SR 11-7 checklist?

No agency document read for this page is one. The closest are the ones written for examiners, which are the OCC's Comptroller's Handbook booklet on model risk, rescinded on April 17, 2026, and the FDIC exam module. The checklist on this page is **lowob**'s, built on the letter's sections and that module, and each item names its source.

## Next move

A good place to start is one live LLM use case. Run checks 14 and 16 on it this week, which means the inventory entry and the scope decision, and if either one takes longer than an hour, that gap is your finding. For the wider picture, go back to [what is model risk management](https://lowob.com/research/what-is-model-risk-management/) and [SR 26-2 explained](https://lowob.com/research/what-is-sr-26-2/).

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=batchd-bd-09)

[Book **lowob** READ](https://lowob.com/contact/?offer=read&source=batchd-bd-09) for an audit that covers how your AI use cases sit against your model risk policy. It starts with a free one-hour consultation.

The dates these rules hang on, from the EU AI Act to Colorado, are tracked, with calendar files to download, on the [groundcontrol by **lowob** BETA regulatory dates](https://lowob.com/research/ground-control/regulation/) page.

## Sources

- [Federal Reserve: SR 11-7, Guidance on Model Risk Management (web page)](https://www.federalreserve.gov/supervisionreg/srletters/sr1107.htm)
- [Federal Reserve: SR 11-7 letter (PDF)](https://www.federalreserve.gov/supervisionreg/srletters/sr1107.pdf)
- [Federal Reserve Bank of San Francisco: copy of SR 11-7 letter](https://www.frbsf.org/wp-content/uploads/2011-0525.pdf)
- [Federal Reserve: SR 26-2, Revised Guidance on Model Risk Management](https://www.federalreserve.gov/supervisionreg/srletters/sr2602.htm)
- [Federal Reserve: Revised Guidance on Model Risk Management (PDF attachment)](https://www.federalreserve.gov/supervisionreg/srletters/SR2602a1.pdf)
- [Federal Reserve FRRS: Supervisory Guidance on Model Risk Management](https://www.federalreserve.gov/frrs/guidance/supervisory-guidance-on-model-risk-management.htm)
- [OCC: Bulletin 2026-13, Model Risk Management: Revised Guidance](https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-13.html)
- [OCC: Bulletin 2026-54, Super Intelligence: Supervisory Framework](https://occ.gov/news-issuances/bulletins/2026/bulletin-2026-54.html)
- [OCC: Super Intelligence Supervisory Framework (PDF)](https://occ.gov/news-issuances/news-releases/2026/nr-occ-2026-97a.pdf)
- [FDIC: Model Risk Management: Core Analysis Procedures (dated 10/25)](https://www.fdic.gov/risk-management-manual-examination-policies/rc-mrm.pdf)
- [Anthropic: Model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations)

*Last checked December 13, 2026. Written by* ***lowob** RESEARCH**.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). SR 11-7 Checklist for AI and LLM Models (After SR 26-2). **lowob**. Published December 13, 2026, updated December 23, 2026. [https://lowob.com/research/sr-11-7-checklist-for-ai-models/](https://lowob.com/research/sr-11-7-checklist-for-ai-models/)

BibTeX

```
@online{lowob2026sr117checklistforaimodels,
  author  = {{lowob RESEARCH}},
  title   = {SR 11-7 Checklist for AI and LLM Models (After SR 26-2)},
  year    = {2026},
  publisher = {lowob RESEARCH},
  url     = {https://lowob.com/research/sr-11-7-checklist-for-ai-models/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Searched again for the planned interagency request for information and found none, and added that the FDIC rescinded its copy of the 2011 guidance.
- December 13, 2026: First published.
