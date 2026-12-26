# AI governance for mobile endpoints: which vendors offer it?

Source: https://lowob.com/research/ai-governance-for-mobile-endpoints/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: Lookout, Zimperium and Corrata govern AI on phones, Intune blocks AI apps on company Android, and Jamf covers Macs only. What each can block, side by side.

**Lookout, Zimperium and Corrata offer AI governance for phones and tablets today as part of mobile threat defense (MTD), and Microsoft Intune can block AI apps on company-owned Android devices. NowSecure checks the AI inside mobile apps, and Jamf's AI Governance covers Macs only.** None of the five specialist vendors publish prices. They sit in different layers, so they don't replace each other. Check which layer you're missing before you compare features.

**IN SHORT:** AI governance on a phone means finding which AI apps your staff use, deciding which ones are allowed and keeping company data from leaking into the rest. Each vendor below covers part of that. The Intune guide **lowob** read is for Android only, so if your team is mostly on iPhones, start with that question.

## Key facts

| Fact | Detail |
| --- | --- |
| Lookout | Identifies and classifies AI apps on corporate and BYOD devices; allow, monitor, warn or block by risk category; maps to ISO/IEC 42001, EU AI Act and NIST AI RMF; pricing not published, demo only ([Lookout](https://security.lookout.com/platform/ai-visibility-governance)) |
| Zimperium | MTD with mobile app vetting; finds AI apps and apps with AI built in; restricts or removes access for apps you mark non-compliant and filters AI web content, on corporate and employee-owned devices ([Zimperium white paper](https://zimperium.com/hubfs/MTD/WP/GEN/Mobile%20AI%20Governance%20Exposing%20and%20Controlling%20Shadow%20AI%20Risk%20in%20the%20Enterprise.pdf)) |
| Corrata | One app on iOS and Android phones and tablets; blocks AI services you haven't approved and shows uploads to them; AI Agent Shield (new) for AI features inside everyday apps; data loss prevention (DLP); Corrata Essentials for fleets up to 250 devices; no prices ([Corrata](https://www.corrata.com/)) |
| Jamf | AI Governance, part of Jamf for Mac: AI app and Model Context Protocol (MCP) server inventory, policy builder, enforcement via mobile device management (MDM) Blueprints; Mac-focused; pricing not listed ([Jamf brochure](https://media.jamf.com/documents/products/documentation/Jamf_AI_governance_brochure.pdf)) |
| NowSecure | AI Governance for Mobile AppSec: detects AI in mobile apps and their risks; app security, not device management ([NowSecure](https://www.nowsecure.com/?p=31555)) |
| Microsoft | Intune can block AI apps such as ChatGPT, Copilot, Perplexity and Claude on company-owned Android devices, and AI websites in Edge and Chrome on those and on BYOD ([Intune guide](https://learn.microsoft.com/en-us/intune/solutions/ai/manage-ai-android)). The Defender for Endpoint mobile page doesn't mention generative AI or shadow AI controls ([Microsoft Learn](https://learn.microsoft.com/en-us/defender-endpoint/mtd)). Purview not read |
| Iru (Kandji) | AI Governance runs on managed Macs and PCs, with allow or block rules for AI apps, coding agents and MCP connectors, and the page doesn't mention phones or tablets ([Iru](https://www.iru.com/products/ai-governance)) |

## What does AI governance mean on a phone or tablet?

It means seeing which AI apps and AI features are on the device, setting rules on which are allowed and limiting what data can go into them. A browser extension or a network proxy can do much of this on a laptop, but on a phone apps run in sandboxes and traffic is harder to see, so the tooling is different.

For the general idea, see [what is shadow AI](https://lowob.com/research/what-is-shadow-ai/) and [what is AI governance](https://lowob.com/research/what-is-ai-governance/).

## Why is mobile the blind spot for shadow AI?

Because a lot of what happens on mobile is outside the tools security teams use. Lookout's own survey report, covered by Help Net Security on June 11, 2026, says more than half of mobile AI activity stays outside monitoring. It also says 63% of surveyed organizations investigated incidents where generative AI contributed to data leakage, and 97% of leaders call AI governance mission-critical. The sample size isn't stated and a vendor commissioned the survey, so read it as Lookout's finding and not an industry fact ([Help Net Security](https://www.helpnetsecurity.com/2026/06/11/lookout-mobile-ai-governance-risks-report/)).

Zimperium claims a "10x increase of AI usage in mobile apps" over nine months, based on its own zLabs research, and that's a vendor claim too.

## Which vendors offer it, and what does each cover?

Here is what each vendor's own pages said, read December 19 and 20, 2026. The Zimperium white paper and the Corrata, Iru and Microsoft Intune pages were read again on December 23. "Not stated" means the page **lowob** read didn't say.

| Vendor | Platforms | Discover AI apps | Block or allow | Data loss prevention | Agent or MCP visibility | Compliance mapping | Price |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Lookout | Corporate and BYOD devices (OS not stated) | Yes, classifies by risk | Allow, monitor, warn, block | Says it prevents unauthorized exfiltration | Monitors "agentic" behavior on mobile | ISO/IEC 42001, EU AI Act, NIST AI RMF | Not published |
| Zimperium | Corporate and employee-owned devices (OS not stated) | Yes, AI apps and apps with AI built in | Restricts or removes access for apps marked non-compliant; AI web filtering | Not stated | Discusses AI agents, no control stated | Not stated | Not stated |
| Corrata | iOS and Android phones and tablets | Yes, shadow AI | Blocks unapproved AI services | Yes, including uploads to unapproved AI services | AI Agent Shield (new) | Not stated | Not published |
| Jamf | macOS (Mac-first) | AI app inventory | Policies: Permissive, Balanced, Strict, enforced via MDM Blueprints | Not stated | MCP server inventory | EU AI Act crosswalk in a PDF report | Not listed |
| NowSecure | Mobile apps (app security) | Detects AI in mobile apps | Not applicable | Not stated | Not stated (offers its own MCP server) | Not stated | Not stated |

A few things to keep in mind. Jamf's AI Governance is Mac-focused, so it's about endpoints and not phones. NowSecure checks the apps themselves, which means a different buyer from device security. Microsoft isn't in the table because its controls come with device management, and Iru isn't because its AI Governance runs on Macs and PCs. On company-owned Android devices, Intune can block AI apps through Play Store assignments, but on BYOD the same guide only covers AI websites in Edge and Chrome, and it doesn't cover iPhones ([Microsoft](https://learn.microsoft.com/en-us/intune/solutions/ai/manage-ai-android)). **lowob** hasn't read the Purview pages.

## MDM, MTD or app security: which layer does what?

This is how **lowob** splits it up, into three layers that each do a different job.

1. **Device management (MDM), such as Jamf or Intune:** control and policy. It decides what's installed and what's allowed.
2. **Mobile threat defense (MTD), such as Lookout, Zimperium or Corrata:** visibility on the device and its traffic.
3. **App security, such as NowSecure:** what the apps you build or buy actually do, usually before release.

If you already run Intune, start with the AI app blocking it has for company-owned Android, then figure out whether you need MTD to see what's happening on iPhones and personal devices. If you run Jamf, the question is the same, but its AI Governance won't help on phones. And if you already run Lookout, Zimperium or Corrata, check that you have device management too, since that's what decides which apps can be installed.

The mix of phones you have decides most of this, so here's the same information by device:

| Phones you have | What Microsoft's Intune guide says you can block | What to look for next |
| --- | --- | --- |
| Company-owned Android | AI apps, plus AI websites in Edge and Chrome | An MTD app, if you also want to see what other apps are doing |
| BYOD Android | AI websites in Edge and Chrome only | An MTD app that covers personal devices, which Lookout, Zimperium and Corrata all say they do |
| iPhones | Not covered in that guide | An MTD app that states iOS support. Corrata does, while the Lookout and Zimperium pages **lowob** read don't name the operating system |

The iPhone row doesn't mean Intune can do nothing there, only that this guide doesn't say, so ask Microsoft before you pay for a second tool.

## How do these map to the EU AI Act, ISO 42001 and NIST AI RMF?

Some vendors say they do. Lookout says its governance maps to ISO/IEC 42001, the EU AI Act and NIST AI RMF, and Jamf's report includes an EU AI Act crosswalk. Keep in mind that a vendor's mapping is a report format and not a compliance guarantee. Ask what evidence it produces and take legal advice on your own duties. This is general information, not legal advice. See [AI governance 2027](https://lowob.com/research/ai-governance-2027/).

## What should you ask in a vendor demo?

- Which platforms and OS versions does it cover, including BYOD?
- Can it see prompt content, or only which apps are used?
- What can it block, and what does the user see when it does?
- Does it cover AI agents and MCP connections on the device?
- What evidence does it export for an audit?
- What does it cost per device, and what's the minimum?

## What does it cost?

**lowob** found no published price on the pages it read. Lookout is demo-only, Jamf says to contact a representative or start a trial, Corrata is demo-led, and Zimperium and NowSecure don't state one. To scope it, count your devices (including BYOD), figure out which layer you're missing and ask for a per-device quote with the minimum term in writing.

## What would lowob choose by company size?

**lowob** hasn't tested any of these, so it doesn't name a best one, but here's where to start. If you're a small team with a few dozen phones and no MDM, you need device management first, since no visibility tool helps if you can't enforce a rule. A company that's already on an MDM should look at an MTD layer next, and one that builds mobile apps should look at app security. Corrata's Essentials plan is aimed at fleets up to 250 devices, but its price isn't listed.

## What lowob would do

1. Count the phones and tablets that touch company data, including BYOD.
2. Write down which layer you already have: MDM, MTD or neither.
3. Draft your AI rules: which apps are allowed, which are blocked.
4. Request a demo from two vendors in the layer you're missing.
5. Ask the demo questions above and get answers in writing.
6. Re-check this page on March 1, 2027, since product names change quickly.

If you'd like help scoping this, book **lowob** SYNAPSE at [lowob.com/contact/?offer=synapse](https://lowob.com/contact/?offer=synapse). Related: [top 5 AI governance and audit-trail tools](https://lowob.com/research/top-5-ai-governance-and-audit-trail-tools/).

## Common questions

### Can I block ChatGPT on employee phones?

Yes, on company-owned Android devices, where Microsoft's guide shows how to block ChatGPT and other AI apps through [Intune](https://learn.microsoft.com/en-us/intune/solutions/ai/manage-ai-android). It doesn't offer that for apps on BYOD, only for AI websites in Edge and Chrome. Among the specialists, Lookout says it can allow, monitor, warn or block by risk category, Zimperium says it restricts or removes access for apps you mark non-compliant, and Corrata says it blocks AI services you haven't approved. **lowob** hasn't tested any of them.

### Does MDM alone govern AI apps?

Probably not. An MDM can block an AI app on a device it fully manages, but it doesn't see inside the apps, and while Jamf's AI Governance enforces through MDM, it's Mac-focused. In **lowob**'s view, phones usually need a visibility layer too.

### Which vendor is cheapest?

**lowob** can't say. None of the five specialist vendors publish prices, and this page didn't check what Intune costs.

### Does this cover BYOD?

Lookout says it covers corporate and BYOD devices, Zimperium says corporate and employee-owned devices, and Corrata says company-owned or personal phones and tablets. Ask each vendor what's visible on a personal device.

### Do these tools see prompts?

The pages **lowob** read don't say they show you the prompt itself. Lookout says it prevents unauthorized exfiltration, and Corrata says it shows when files are uploaded to AI tools you haven't approved. Ask in the demo exactly what gets inspected.

## Next move

Count the phones and tablets that touch company data, including personal ones, and split them into company-owned Android, iPhone and BYOD. That split tells you what you can already block and which demo to book first.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-ai-governance-for-mobile-endpoints) Starts with a free one-hour consultation.

## Sources

- [Lookout: AI visibility and governance](https://security.lookout.com/platform/ai-visibility-governance)
- [Help Net Security: Lookout mobile AI governance report](https://www.helpnetsecurity.com/2026/06/11/lookout-mobile-ai-governance-risks-report/)
- [Jamf: AI governance brochure](https://media.jamf.com/documents/products/documentation/Jamf_AI_governance_brochure.pdf)
- [Corrata](https://www.corrata.com/)
- [Zimperium: Mobile AI governance white paper](https://zimperium.com/hubfs/MTD/WP/GEN/Mobile%20AI%20Governance%20Exposing%20and%20Controlling%20Shadow%20AI%20Risk%20in%20the%20Enterprise.pdf)
- [NowSecure: AI governance for mobile AppSec](https://www.nowsecure.com/?p=31555)
- Microsoft Learn: [Control AI features on Android Enterprise devices](https://learn.microsoft.com/en-us/intune/solutions/ai/manage-ai-android) and [Defender for Endpoint, mobile threat defense](https://learn.microsoft.com/en-us/defender-endpoint/mtd)
- [Iru: AI Governance](https://www.iru.com/products/ai-governance)

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). AI governance for mobile endpoints: which vendors offer it?. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/ai-governance-for-mobile-endpoints/](https://lowob.com/research/ai-governance-for-mobile-endpoints/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added a table of what can be blocked on company-owned Android, personal Android and iPhones.
- December 23, 2026: Added what Microsoft Intune can block on Android, made clear that Jamf's AI Governance is for Macs only, and corrected the Zimperium and Corrata details from their own pages.
- December 20, 2026: First published.
