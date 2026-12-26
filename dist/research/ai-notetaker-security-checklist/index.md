# AI notetaker security checklist for client calls (2027)

Source: https://lowob.com/research/ai-notetaker-security-checklist/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-14
Updated: 2026-12-23
Function: Strategy

> Summary: Twenty questions to ask an AI notetaker vendor before it joins a client call, where each answer sits on the vendor's pages, and what six vendors say today.

**Before an AI notetaker joins a client call, work through 20 questions about whether it's safe to use there: 4 on training and data use, 5 on storage and retention, 3 on consent and capture, 3 on access and sharing, and 5 on audits, contracts and ownership. The checklist below says where to look for each answer. Some answers you'll have to ask for in writing.**

**IN SHORT:** Plenty of notetakers have a security page, so what you want to know is what happens to a client's words after the call, meaning whether they train a model, who can share them, how long they're kept and which plan changes the default. Read the privacy policy and the plan table before the sales call, and if something isn't on a page, ask for it in writing.

**Download:** the checklist as [Markdown](https://lowob.com/assets/research/ai-notetaker-security-checklist/ai-notetaker-security-checklist.md) or [CSV](https://lowob.com/assets/research/ai-notetaker-security-checklist/ai-notetaker-security-checklist.csv). Free to use and adapt with credit.

Treat this as a starting point for your firm's own security lead and counsel, and not as a substitute for either. It reports what vendors' own pages say on the dates shown, and it isn't legal advice. For the consent law, see [is it legal to record meetings with an AI notetaker?](https://lowob.com/research/is-it-legal-to-record-meetings-with-an-ai-notetaker/)

## The 20 questions

### A. Training and data use

| # | Question to ask | Where the answer is found | A complete answer names |
| --- | --- | --- | --- |
| 1 | Are customer meetings (audio, transcripts or notes) used to train AI models? | Privacy policy, in the section on how data is used to improve the service; security or trust page | Yes or no, for each of audio, transcripts and notes |
| 2 | Is training opt-in, opt-out or off, and who holds the switch: each user or a workspace admin? | Privacy policy; pricing page plan table; admin settings article in the help center | The default on each plan and who can change it |
| 3 | Do the AI providers behind the summaries train on the data? | Security or trust page; sub-processor list; data processing agreement | Each provider and the contract term that bars training |
| 4 | If "de-identified" or "anonymized" data is used, how is that defined? | Privacy policy definitions | What is removed, and whether voices count |

### B. Storage and retention

| # | Question to ask | Where the answer is found | A complete answer names |
| --- | --- | --- | --- |
| 5 | Where are audio, transcripts and notes stored? | Security or trust page; data processing agreement annex | Country and cloud provider |
| 6 | Is the audio kept after transcription? | Security page; help center | Kept or discarded, on each device type |
| 7 | Can the workspace set a retention period, and on which plan? | Pricing page plan table (look for "custom retention" or "auto-deletion") | The plan and the shortest period |
| 8 | What happens to recordings on downgrade or cancellation? | Terms of service; pricing page history limits | Days until deletion; export options |
| 9 | Can the host delete one meeting on the spot, and is that deletion permanent? | Help center; terms of service | Who can delete, and backup lifetime |

### C. Consent and capture

| # | Question to ask | Where the answer is found | A complete answer names |
| --- | --- | --- | --- |
| 10 | How is the call captured: a bot in the meeting, the device's audio or a wearable recorder? | Product page; pricing page | Each mode and which is the default |
| 11 | What notice do the other participants get, and can an admin enforce it for everyone? | Help center article on consent or recording notices | Banner, chat message, email or spoken prompt; the plan that enforces it |
| 12 | Can auto-join be switched off for meetings with external guests? | Help center; admin settings | The setting and who controls it |

### D. Access and sharing

| # | Question to ask | Where the answer is found | A complete answer names |
| --- | --- | --- | --- |
| 13 | Who in the workspace sees a recording by default? | Help center article on sharing | Host only, invitees or whole workspace |
| 14 | Can an admin block share links to people outside the company? | Admin settings documentation; plan table | The control and its plan |
| 15 | On which plan are single sign-on, user provisioning and audit logs, and is there a seat minimum? | Pricing page plan table | Plan, price and minimum seats |

### E. Audits, contract and ownership

| # | Question to ask | Where the answer is found | A complete answer names |
| --- | --- | --- | --- |
| 16 | Which audit reports exist, and can the current report be sent? | Security or trust center | SOC 2 Type II or ISO 27001, with the report date |
| 17 | Is there a data processing agreement and a public sub-processor list, with notice of changes? | Legal pages | Both links and the notice period |
| 18 | For health information, is a business associate agreement offered, and on which plan? | Pricing page; security page | Plan and any add-on fee |
| 19 | Who owns the vendor, and has that changed in the last year? | The vendor's or owner's own announcement | Owner, date, and whether data terms carried over |
| 20 | Which AI assistants or other tools can read the meeting archive through an API or MCP connector? | Developer documentation | Each connector and what it can read |

## What do six vendors' own pages say today?

Each line below is what the vendor's own page states, as recorded in the **lowob** review named in the last column and checked on December 14, 2026. The training column for Fathom, Avoma and Plaud is instead from each vendor's privacy policy, read on December 14, 2026. "Not covered" means the review did not check it. "Not published" means the page checked does not say.

| Vendor | Training on customer data (questions 1 and 2) | Capture and notice (10 and 11) | Storage and audits listed (5, 6, 16) | Plan for SSO, retention or a BAA (7, 15, 18) | Recorded in |
| --- | --- | --- | --- | --- | --- |
| Otter | The privacy policy says Otter may improve its services by "training our proprietary AI technology on de-identified audio recordings and on transcriptions." It does not describe a specific opt-out from that use | The assistant joins calls as a visible participant | Recordings are stored by Otter | Enterprise: SSO and SCIM, each with a 100-user minimum; HIPAA as an Enterprise add-on | [CORTEX review](https://lowob.com/cortex/tools/otter/), [SYNAPSE review](https://lowob.com/synapse/tools/otter/) |
| Fireflies | Says it does not use meetings, transcripts or conversations to train AI models, and that its AI vendors are contractually barred from doing so | A bot joins calls as a visible participant | Lists SOC 2 Type II, GDPR, HIPAA (Enterprise with private storage) and ISO 42001 | Enterprise, $39 a seat a month on annual billing: SSO, SCIM, audit logs, custom retention, private storage, BAA | [SYNAPSE review](https://lowob.com/synapse/tools/fireflies/) |
| Granola | Trains on anonymized user data unless each user opts out in Settings. On Enterprise, training is off by default and admins can opt out the workspace. Says third parties such as OpenAI and Anthropic may not train on customer data | No bot; captures the device's audio. Optional chat message and video watermark, which admins can turn on for the workspace | US-hosted AWS; SOC 2 Type II; on Mac and Windows, audio is transcribed in real time and not stored | Enterprise, from $35 a user a month: SSO (workspaces of 50 seats or more), SCIM, audit API, HIPAA workspaces, org-wide auto-deletion | [SYNAPSE review](https://lowob.com/synapse/tools/granola/), [Plaud vs Granola](https://lowob.com/cortex/compare/plaud-vs-granola/) |
| Fathom | [Fathom's privacy policy](https://www.fathom.ai/privacy), read December 14, 2026, says de-identified meeting data may be used to train Fathom's in-house AI models, depending on account settings, with an opt-out in account settings. It says third parties are not authorized to train on that data | Bot or bot-free capture (beta, Mac only) on every plan. Bot banner, consent email to external attendees, chat notice; Team admins can enforce org-wide | Not covered | HIPAA with a standard BAA from Team. SSO, SCIM and custom retention on Enterprise, listed at $35 a user a month, annual only | [SYNAPSE review](https://lowob.com/synapse/tools/fathom/), [Granola vs Fathom vs Avoma](https://lowob.com/synapse/compare/granola-vs-fathom-vs-avoma/) |
| Avoma | [Avoma's privacy policy](https://www.avoma.com/privacy-policy), last updated January 2, 2026 and read December 14, 2026, says calendar and meeting data is not used to train "generalized AI or machine learning models". Avoma's security page has no training statement | A bot joins by default; the desktop app can record locally with no bot. Reminder emails, calendar disclaimer, voice announcement, chat notice; four org-wide consent levels | SOC 2 Type II; hosted on AWS in the USA; encrypted at rest and in transit (Avoma's security page) | Enterprise, $39 a recorder seat a month, annual only, minimum 10 seats: SSO, HIPAA, retention policies | [SYNAPSE review](https://lowob.com/synapse/tools/avoma/), [Granola vs Fathom vs Avoma](https://lowob.com/synapse/compare/granola-vs-fathom-vs-avoma/) |
| Plaud | [Plaud's privacy policy](https://plaud.ai/policies/privacy-policy), read December 14, 2026, says customer content is not used to train AI models without "explicit and informed consent in advance" | A wearable recorder; nothing on the call shows it is recording | Lists ISO 27001, SOC 2 Type II, GDPR and HIPAA, with AES-256 encryption at rest; recordings sync to Plaud's cloud | Not covered | [CORTEX review](https://lowob.com/cortex/tools/plaud/), [Plaud vs Granola](https://lowob.com/cortex/compare/plaud-vs-granola/) |

Four things stand out, in **lowob**'s view.

- **No two vendors answer the training question the same way.** Fireflies says no, Avoma says no for generalized models, and Plaud says no without consent given in advance. Granola does train on anonymized data unless each user switches it off. Fathom and Otter say they may use de-identified data, and in Fathom's case it depends on account settings. Question 1 is the one to put in writing.
- **Where there's an opt-out, check who holds it.** On Granola's plans below Enterprise, each user opts out in their own settings. If you're a firm of 12, that's 12 switches, and every new hire arrives with training on. Fathom's policy points to account settings, so ask whether an admin can set that for the whole team.
- **If nothing on the call shows a recorder is running, giving notice falls entirely to the person wearing it.** That's a policy matter, and the [notetaker policy template](https://lowob.com/research/ai-notetaker-policy-template/) covers it.
- **Question 19 already applies to one of the six.** Superhuman announced on September 14, 2026 that it had acquired [Fathom](https://lowob.com/synapse/tools/fathom/). If you use Fathom, ask how your plan and data terms carry over, and get the answer in writing.

## Worked example: what the security answers cost 12 people

List prices per user a month on annual billing unless noted, from each vendor's pricing page as recorded in the **lowob** reviews, checked December 14, 2026.

| Vendor | Team plan | 12 people | Plan with SSO | 12 people | Difference a month |
| --- | --- | --- | --- | --- | --- |
| Fireflies | Business, $19 | 12 × $19 = $228 | Enterprise, $39 | 12 × $39 = $468 | $240 |
| Fathom | Team, $15 | 12 × $15 = $180 | Enterprise, $35 (confirm it on a quote, because the page shows three unlabeled figures) | 12 × $35 = $420 | $240 |
| Avoma | Startup, $19 | 12 × $19 = $228 | Enterprise, $39 | 12 × $39 = $468 | $240 |
| Granola | Business, $14 (monthly billing) | 12 × $14 = $168 | Enterprise, from $35; SSO listed for 50 seats or more | From 12 × $35 = $420 | From $252 |
| Otter | Business, $19.99 | 12 × $19.99 = $239.88 | Enterprise, custom; SSO needs a 100-user license | Not published | Not published |

If you're a 12-person firm, single sign-on sits on the top plan at every vendor here, and admin-set retention does too at the four where the plan is listed. Where a price is published it's double the team price or more, which works out to $240 more a month, or $2,880 a year, on three of the five. Two of the five also put a seat minimum on it that a 12-person firm doesn't meet, and you're better off knowing that before a client sends you a security questionnaire.

## How to use the checklist

1. **Read before asking.** Answer what you can from the privacy policy, security page, pricing page and help center, so your written questions only cover what's missing.
2. **Send the rest in writing** and keep the reply with the contract.
3. **Mark each answer** as on a public page, in the contract, or by email only. Of the three, an answer that only exists in an email is the weakest.
4. **Recheck at renewal** and after any change of owner. Privacy policies carry a "last updated" date; note it.
5. **Give the result to the person who answers client security questionnaires,** so the firm's answer about its notetaker matches the vendor's.

## Common questions

### Which AI notetakers train on meeting data?

On their own pages, Granola, Otter and Fathom describe training on anonymized or de-identified meeting data, while Fireflies, Avoma and Plaud say they don't train on it, with conditions at the last two. Granola trains on anonymized data unless each user opts out, and training is off by default on Enterprise. Otter's privacy policy says it may train on de-identified recordings and transcriptions. Fathom's says de-identified meeting data may be used to train its in-house AI models depending on account settings, with an opt-out in account settings. Fireflies says it does not train AI models on meetings. Avoma's policy says it does not use calendar and meeting data to train generalized AI or machine learning models, and Plaud's says it does not use customer content to train AI models without explicit, informed consent in advance. This comes from **lowob**'s reviews and, for Fathom, Avoma and Plaud, their privacy policies, read December 14, 2026.

### Where is a notetaker's data-use policy found?

Look in the privacy policy, usually in the section on how the vendor uses data to improve its services, and on the security or trust page. The pricing page shows which plan changes the default. If a sales answer isn't on one of those pages, it's worth asking for in writing.

### Does SOC 2 mean a notetaker is safe for client calls?

It means an auditor examined the vendor's controls. It doesn't tell you whether meetings are used for training, who can share a recording or how long audio is kept, and you'll find those separate questions in sections A to D of the checklist.

### What do the security features cost?

Usually they cost you a move to the top plan. For 12 people at list prices checked December 14, 2026, single sign-on means $468 a month on Fireflies or Avoma Enterprise and $420 on Fathom Enterprise, against $180 to $228 on the same vendors' team plans.

## Next move

A good place to start is the notetaker you're already using. Answer questions 1, 2, 7 and 11 from its public pages first, because they cover training, retention and notice.

Choosing the notetaker, setting its defaults and connecting it to the CRM and the rest of the stack is **lowob** SYNAPSE work. **lowob** SYNAPSE audit: starting from $1,000, set by scope on a free one-hour consultation.

[Book **lowob** SYNAPSE →](https://lowob.com/synapse/)

Starts with a free one-hour consultation.

## Sources

- **lowob** reviews, each checked on the vendor's own pages on December 14, 2026: [Otter (CORTEX)](https://lowob.com/cortex/tools/otter/), which cites [Otter's privacy policy](https://otter.ai/privacy-policy); [Otter (SYNAPSE)](https://lowob.com/synapse/tools/otter/); [Fireflies](https://lowob.com/synapse/tools/fireflies/), which cites [Fireflies' security page](https://fireflies.ai/security); [Granola](https://lowob.com/synapse/tools/granola/), which cites [Granola's pricing page](https://www.granola.ai/pricing); [Fathom](https://lowob.com/synapse/tools/fathom/); [Avoma](https://lowob.com/synapse/tools/avoma/); [Plaud NotePin](https://lowob.com/cortex/tools/plaud/).
- **lowob** comparisons, checked December 14, 2026: [Granola vs Fathom vs Avoma](https://lowob.com/synapse/compare/granola-vs-fathom-vs-avoma/) (consent tools, capture modes) and [Plaud NotePin vs Granola](https://lowob.com/cortex/compare/plaud-vs-granola/) (storage and audits listed).
- [Avoma security page](https://www.avoma.com/security), read December 14, 2026. Vendor page; source of the SOC 2, hosting and encryption line, and of the absence of a training statement on that page.
- [Fathom privacy policy](https://www.fathom.ai/privacy), [Avoma privacy policy](https://www.avoma.com/privacy-policy) (last updated January 2, 2026) and [Plaud privacy policy](https://plaud.ai/policies/privacy-policy), each read December 14, 2026. Vendor pages; source of the training lines for those three vendors.

Reviews are editorial. Prices are checked on the vendor's own page and dated. The 20 questions and the worked example are **lowob**'s.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). AI notetaker security checklist for client calls (2027). **lowob**. Published December 14, 2026, updated December 23, 2026. [https://lowob.com/research/ai-notetaker-security-checklist/](https://lowob.com/research/ai-notetaker-security-checklist/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.
