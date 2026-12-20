# AI governance for mobile endpoints: which vendors offer it?

Source: https://lowob.com/research/ai-governance-for-mobile-endpoints/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: Lookout, Zimperium, Corrata, Jamf and NowSecure compared on mobile AI governance: shadow AI discovery, blocking, DLP and agents. No prices published.

<section id="answer">

**Vendors offering AI governance for mobile endpoints today include Lookout, Zimperium and Corrata (mobile threat defense), Jamf (Apple device management, Mac-first) and NowSecure (mobile app security), and none of them publish prices. They sit in different layers, so they don't replace each other. Check which layer you're missing before you compare features.**

</section>

**IN SHORT:** AI governance on a phone means finding which AI apps staff use, deciding which are allowed and stopping company data from leaking into the rest. The vendors below each cover part of that. Prices are demo-only.

## Key facts

| Fact | Detail |
|---|---|
| Lookout | Identifies and classifies AI apps on corporate and BYOD devices; allow, monitor, warn or block by risk category; maps to ISO/IEC 42001, EU AI Act and NIST AI RMF; pricing not published, demo only ([Lookout](https://security.lookout.com/platform/ai-visibility-governance)) |
| Zimperium | MTD with mobile app vetting; identifies AI-using third-party apps; blocks unsanctioned AI tools on corporate and personal devices ([Zimperium white paper](https://www.zimperium.com/)) |
| Corrata | One app on iOS and Android phones and tablets; shadow AI governance, AI Agent Shield (new), DLP; Corrata Essentials for fleets up to 250 devices; no prices ([Corrata](https://www.corrata.com/)) |
| Jamf | AI Governance, part of Jamf for Mac: AI app and MCP server inventory, policy builder, enforcement via MDM Blueprints; Mac-focused; pricing not listed ([Jamf brochure](https://media.jamf.com/documents/products/documentation/Jamf_AI_governance_brochure.pdf)) |
| NowSecure | AI Governance for Mobile AppSec: detects AI in mobile apps and their risks; app security, not device management ([NowSecure](https://www.nowsecure.com/?p=31555)) |
| Microsoft | Defender for Endpoint on mobile page doesn't mention generative AI or shadow AI controls; Intune and Purview not read ([Microsoft Learn](https://learn.microsoft.com/)) |
| Iru (Kandji) | AI governance described only for managed computers, not mobile ([Iru](https://www.iru.com/)) |

## What does AI governance mean on a phone or tablet?

It means three things: seeing which AI apps and AI features are on the device, setting rules on which are allowed and limiting what data can go into them. On a laptop, a browser extension or a network proxy can do much of this. On a phone, apps run in sandboxes and traffic is harder to see, so the tooling is different.

For the general idea, see [what is shadow AI](https://lowob.com/research/what-is-shadow-ai/) and [what is AI governance](https://lowob.com/research/what-is-ai-governance/).

## Why is mobile the blind spot for shadow AI?

Because mobile activity is often outside the tools security teams use. Lookout's own survey report, covered by Help Net Security on June 11, 2026, says more than half of mobile AI activity stays outside monitoring. It also says 63% of surveyed organizations investigated incidents where generative AI contributed to data leakage, and 97% of leaders call AI governance mission-critical. The sample size isn't stated, and it's a vendor-commissioned survey, so read it as Lookout's finding, not an industry fact ([Help Net Security](https://www.helpnetsecurity.com/2026/06/11/lookout-mobile-ai-governance-risks-report/)).

Zimperium claims a "10x increase of AI usage in mobile apps" over nine months, from its own zLabs research. That's also a vendor claim.

## Which vendors offer it, and what does each cover?

Here is what each vendor's own pages said, read December 19 and 20, 2026. "Not stated" means the page **lowob** read didn't say.

| Vendor | Platforms | Discover AI apps | Block or allow | Data loss prevention | Agent or MCP visibility | Compliance mapping | Price |
|---|---|---|---|---|---|---|---|
| Lookout | Not stated | Yes, classifies by risk | Allow, monitor, warn, block | Says it prevents unauthorized exfiltration | Monitors "agentic" behavior on mobile | ISO/IEC 42001, EU AI Act, NIST AI RMF | Not published |
| Zimperium | Not stated | Yes, AI-using third-party apps | Blocks unsanctioned AI tools; conditional access | Not stated | Not stated | Not stated | Not stated |
| Corrata | iOS and Android phones and tablets | Yes, shadow AI | Controls unsanctioned AI services | Yes | AI Agent Shield (new) | Not stated | Not published |
| Jamf | macOS (Mac-first) | AI app inventory | Policies: Permissive, Balanced, Strict, enforced via MDM Blueprints | Not stated | MCP server inventory | EU AI Act crosswalk in a PDF report | Not listed |
| NowSecure | Mobile apps (app security) | Detects AI in mobile apps | Not applicable | Not stated | MCP Server for Mobile App Security | Not stated | Not stated |


A few notes. Jamf's AI Governance is Mac-focused, so it's about endpoints, not phones. NowSecure checks the apps themselves, which is a different buyer from device security. And Microsoft's mobile pages **lowob** read didn't mention generative AI controls, though **lowob** hasn't read the Intune or Purview pages.

## MDM, MTD or app security: which layer does what?

Three layers, three jobs. This is **lowob**'s framing.

1. **Device management (MDM), such as Jamf or Intune:** control and policy. It decides what's installed and what's allowed.
2. **Mobile threat defense (MTD), such as Lookout, Zimperium or Corrata:** visibility on the device and its traffic.
3. **App security, such as NowSecure:** what the apps you build or buy actually do, usually before release.


If you already run Jamf or Intune, the open question is whether you need MTD for visibility. If you already run Lookout or Zimperium, ask what policy enforcement you're missing.

## How do these map to the EU AI Act, ISO 42001 and NIST AI RMF?

Some vendors say they map. Lookout says its governance maps to ISO/IEC 42001, the EU AI Act and NIST AI RMF, and Jamf's report includes an EU AI Act crosswalk. A vendor's mapping is a report format, not a compliance guarantee. Ask what evidence it produces, and take legal advice on your own duties. This is general information, not legal advice. See [AI governance 2027](https://lowob.com/research/ai-governance-2027/).

## What should you ask in a vendor demo?

- Which platforms and OS versions does it cover, including BYOD?
- Can it see prompt content, or only which apps are used?
- What can it block, and what does the user see when it does?
- Does it cover AI agents and MCP connections on the device?
- What evidence does it export for an audit?
- What does it cost per device, and what's the minimum?

## What does it cost?

Nobody publishes a price. Lookout is demo-only, Jamf says to contact a representative or start a trial, and Corrata is demo-led. Zimperium and NowSecure don't state one. To scope, count devices (including BYOD), decide which layer you're missing and ask for a quote per device with the minimum term in writing.

## What would **lowob** choose by company size?

**lowob** hasn't tested any of these, so no best is named. Here is where to start. A small team with a few dozen phones and no MDM needs device management first, because no visibility tool helps if you can't enforce a rule. A company already on an MDM should look at an MTD layer next. A company that builds mobile apps should look at app security. Corrata's Essentials plan is aimed at fleets up to 250 devices, but its price isn't listed.

## What we'd do

1. Count the phones and tablets that touch company data, including BYOD.
2. Write down which layer you already have: MDM, MTD or neither.
3. Draft your AI rules: which apps are allowed, which are blocked.
4. Request a demo from two vendors in the layer you're missing.
5. Ask the demo questions above and get answers in writing.
6. Re-check this page on March 1, 2027, since product names change quickly.

To have **lowob** help you scope this, book **lowob** SYNAPSE at [lowob.com/contact/?offer=synapse](https://lowob.com/contact/?offer=synapse). Related: [top 5 AI governance and audit-trail tools](https://lowob.com/research/top-5-ai-governance-and-audit-trail-tools/).

## Common questions

### Can I block ChatGPT on employee phones?

Some vendors say they can block AI apps. Lookout says it can allow, monitor, warn or block by risk category, and Zimperium says it blocks unsanctioned AI tools. **lowob** hasn't tested either.

### Does MDM alone govern AI apps?

Probably not. An MDM sets policy but doesn't see inside the apps. Jamf's AI Governance enforces through MDM, but it's Mac-focused. Phones usually need a visibility layer too, in **lowob**'s view.

### Which vendor is cheapest?

**lowob** can't say. None of them publish prices.

### Does this cover BYOD?

Lookout says it covers corporate and BYOD devices, and Zimperium says it blocks unsanctioned AI tools on corporate and personal devices. Ask each vendor what's visible on a personal device.

### Do these tools see prompts?

Not stated on the pages **lowob** read. Lookout says it prevents unauthorized exfiltration, and Corrata lists DLP. Ask in the demo exactly what is inspected.

## Sources

- [Lookout: AI visibility and governance](https://security.lookout.com/platform/ai-visibility-governance)
- [Help Net Security: Lookout mobile AI governance report](https://www.helpnetsecurity.com/2026/06/11/lookout-mobile-ai-governance-risks-report/)
- [Jamf: AI governance brochure](https://media.jamf.com/documents/products/documentation/Jamf_AI_governance_brochure.pdf)
- [Corrata](https://www.corrata.com/)
- [Zimperium: Mobile AI governance white paper](https://www.zimperium.com/)
- [NowSecure: AI governance for mobile AppSec](https://www.nowsecure.com/?p=31555)
- [Microsoft Learn: Defender for Endpoint on mobile](https://learn.microsoft.com/)
- [Iru](https://www.iru.com/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [The Best AI Security and Governance Tools for 2027](https://lowob.com/synapse/stack/ai-security-identity-and-governance/)
- [What Is Shadow AI?](https://lowob.com/research/what-is-shadow-ai/)
- [What Is AI Governance?](https://lowob.com/research/what-is-ai-governance/)
- [AI Governance in 2027: From Policy to Proof](https://lowob.com/research/ai-governance-2027/)
- [Top 5 AI Governance and Audit-Trail Tools](https://lowob.com/research/top-5-ai-governance-and-audit-trail-tools/)
- [AI Governance Framework Template for Mid-Size Financial Firms](https://lowob.com/research/ai-governance-framework-template/)
- [Microsoft Expands Agent Governance at Ignite 2026. Test Revocation Before You Scale](https://lowob.com/news/microsoft-ignite-agent-governance-rollout/)
