# Seller Onboarding for Marketplaces: Buy It or Build It?

Source: https://lowob.com/research/marketplace-seller-onboarding-build-vs-buy/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-11-29
Updated: 2026-12-08
Function: Strategy

> Summary: Hosted vs embedded vs custom seller onboarding, compared on listed, can sell and can get paid. Failures to test and support hours to count.

<section id="answer">

**Most marketplaces should evaluate hosted seller onboarding from their payments provider first, then embedded components or a custom flow only when sellers need more control.** Whichever you choose, track separate states (can list, can accept orders, can get paid) and test sellers who stop halfway or change details later.

</section>

**IN SHORT:** A seller who listed a product assumes they'll get paid, then calls support. Your team needs to see exactly what's missing. Count follow-up hours for reminders, provider issues and policy exceptions in the buy-versus-build decision.

## Key facts

| | |
|---|---|
| Seller states | Can list, can accept orders, can get paid |
| Hosted | Fastest launch when the provider flow fits |
| Embedded | More continuity; provider still handles its requirements |
| Custom | Only for unusual workflows worth maintaining |
| Test cases | Resume halfway, more info required later, changed details |

## Should a marketplace build its own seller onboarding?

A seller gets through the form, lists a product and assumes they can get paid. Then they call support. Whoever picks up should know exactly what's missing and what the seller can do about it.

Write down what it takes to list, accept an order and receive a payout. Those can be separate states. Record who owns each decision. The payments provider should supply the status for checks it controls, while the marketplace owns the operating and eligibility rules it sets itself.

| Approach | When it fits | Failure to test |
|---|---|---|
| Hosted onboarding | Launch speed matters and the provider flow covers the use case | Seller returns halfway through and must resume |
| Embedded components | Seller experience needs continuity while the provider handles its requirements | Additional information is required after onboarding |
| Custom experience | Unusual workflows justify ongoing maintenance | Requirements change and the team can resolve exceptions |

Hosted onboarding makes sense to evaluate first when it covers what you need. Compare an embedded or custom flow when a seller's path really needs more control. In every demo, try a person who supplies incomplete information and a business that changes details later.

Stripe Connect documents a hosted path that illustrates the division of work. The provider can run its onboarding screens. Your team still needs to interpret status, help the seller resume and limit which sensitive records appear in support or sales tools.

Run the pilot with enough variation to see where people stop. Separate reminders you can send from provider issues and policy exceptions. Those follow-up hours belong in the buy-versus-build calculation.

## Where seller onboarding goes wrong

- **One status for everything**, so sellers can list but not get paid without knowing why.
- **Sensitive data** copied into support or sales tools.
- **Requirements added after onboarding** with no prompt to the seller.
- **Follow-up work** left out of the cost comparison.

## What **lowob** would do

1. Define the states for listing, selling and getting paid, and who owns each decision.
2. Let the payments provider supply status for checks it controls.
3. Demo each option with an incomplete applicant and a business that changes details.
4. Limit which sensitive records support and sales can see.
5. Count follow-up hours by type in the buy-versus-build comparison.

## Common questions

### What is hosted seller onboarding?

Onboarding screens run by your payments provider, such as Stripe Connect's hosted flow, which collect the information it needs.

### When should a marketplace build custom onboarding?

When unusual workflows justify the ongoing cost of maintaining it as requirements change.

### Why separate listing from payouts?

Because they depend on different checks. Sellers need to know which one they're missing.

### What's the hidden cost of onboarding?

Support and operations time helping sellers finish or fix their information.

## Next move

Pick ten recent sellers who contacted support during onboarding. Tag each issue as reminder, provider check or policy exception.

Related: [Building the commercial system at every size](https://lowob.com/research/building-the-commercial-system-at-every-size/)

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)

[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [Stripe Connect hosted onboarding documentation](https://docs.stripe.com/connect/hosted-onboarding)

*Written by Chris Wells, **lowob**.*

## Changelog

- Nov 29, 2026: First published.

[Scope my seller onboarding workflow](https://lowob.com/the-read/)
