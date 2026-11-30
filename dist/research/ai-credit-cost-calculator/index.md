# AI Credit Cost Calculator: Credits Used, Monthly Cost and Overage Risk

Source: https://lowob.com/research/ai-credit-cost-calculator/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-11-29
Function: Revenue
Research checked: 2026-11-28

> Summary: Pick a vendor and your monthly usage to see credits used, monthly cost and overage risk. Dated rate table for Salesforce, Microsoft, HubSpot and Fin, with CSV export.

<section id="answer">

**To work out what AI credits cost, multiply each task's monthly volume by the credits it burns, subtract any included credits, and multiply the rest by the price per credit.** Pick a vendor below, enter your usage, and the calculator shows credits used, monthly cost and overage risk, using published rates checked November 28, 2026.

</section>

**IN SHORT:** One AI credit costs half a cent to a cent at the big vendors, but the task cost is what matters: a HubSpot resolved conversation is about $0.50, a Microsoft agent action about $0.04 to $0.05. Use the calculator to price your own volumes, then check two things before you buy: where pay as you go beats a prepaid pack, and what happens to credits you don't use.

## Key facts

| | |
| --- | --- |
| Price per credit | Salesforce $0.005; Microsoft $0.01 (pay as you go) or $0.008 (pack); HubSpot $0.010 |
| Typical burn | Salesforce 20 credits per agent action; Microsoft 5 per agent action, 2 per generative answer; HubSpot 50 per resolution |
| Microsoft pack | 25,000 credits for $200 a month; breaks even with pay as you go at 20,000 credits |
| HubSpot included credits | 500 (Starter), 5,000 (Professional), 10,000 (Enterprise) on the Customer Platform |
| Outcome pricing | Fin $0.99 per resolution |
| Rollover | None at Salesforce, Microsoft (packs) or HubSpot |
| Rates last checked | November 28, 2026 |

## The calculator

<div id="credit-calculator" data-rates-checked="2026-11-28">
<label>Vendor
<select id="cc-vendor"></select></label>
<label>Price per credit beyond allowance (USD) <input id="cc-price" type="number" step="0.0001"></label>
<label>Fixed monthly fee for packs (USD) <input id="cc-fee" type="number" value="0"></label>
<label>Included or prepaid credits per month <input id="cc-included" type="number" value="0"></label>
<table id="cc-actions"><thead><tr><th>Action</th><th>Credits each</th><th>Per month</th></tr></thead><tbody></tbody></table>
<p id="cc-result" aria-live="polite"></p>
<button id="cc-csv" type="button">Download CSV</button>
<button id="cc-md" type="button">Copy as Markdown</button>
</div>

<script>
(function(){
var V={
 salesforce:{name:"Salesforce Flex Credits",price:0.005,inc:0,fee:0,a:[["Agent action (standard)",20]]},
 microsoft_payg:{name:"Microsoft Copilot Studio (pay as you go)",price:0.01,inc:0,fee:0,a:[["Classic answer",1],["Generative answer",2],["Agent action",5],["Tenant graph grounding",10],["Content processing (per page)",8],["Agent flow actions (per 100)",13]]},
 microsoft_pack:{name:"Microsoft Copilot Studio (one 25,000-credit pack)",price:0.01,inc:25000,fee:200,a:[["Classic answer",1],["Generative answer",2],["Agent action",5],["Tenant graph grounding",10],["Content processing (per page)",8],["Agent flow actions (per 100)",13]]},
 hubspot:{name:"HubSpot Credits",price:0.01,inc:5000,fee:0,a:[["Customer agent resolution",50],["Prospecting agent lead",100],["Data agent response",10],["Nurture agent email",10],["Knowledge base article",200],["Content agent piece",1000]]},
 fin:{name:"Fin (per outcome, priced in dollars)",price:1,inc:0,fee:0,a:[["Resolution ($0.99)",0.99],["Procedure handoff ($0.99)",0.99],["Qualification ($9.99)",9.99],["Fin Voice outcome ($1.99)",1.99]]}
};
var $=function(i){return document.getElementById(i)};
var sel=$("cc-vendor");
Object.keys(V).forEach(function(k){var o=document.createElement("option");o.value=k;o.textContent=V[k].name;sel.appendChild(o)});
function load(){var v=V[sel.value];$("cc-price").value=v.price;$("cc-included").value=v.inc;$("cc-fee").value=v.fee;
 var tb=$("cc-actions").querySelector("tbody");tb.innerHTML="";
 v.a.forEach(function(r){var tr=document.createElement("tr");tr.innerHTML="<td>"+r[0]+"</td><td><input type='number' value='"+r[1]+"'></td><td><input type='number' value='0'></td>";tb.appendChild(tr)});
 calc()}
function rows(){return Array.prototype.map.call($("cc-actions").querySelectorAll("tbody tr"),function(tr){var i=tr.querySelectorAll("input");return{n:tr.cells[0].textContent,c:+i[0].value||0,q:+i[1].value||0}})}
function calc(){var p=+$("cc-price").value||0,inc=+$("cc-included").value||0,fee=+$("cc-fee").value||0,used=0;
 rows().forEach(function(r){used+=r.c*r.q});
 var over=Math.max(0,used-inc),unused=Math.max(0,inc-used),cost=fee+over*p;
 var risk=used===0?"Enter usage to see risk.":(inc===0?"Pay as you go: no allowance, so every credit is billed.":over>0?"Over allowance by "+over.toLocaleString()+" credits: expect overage billing or paused features.":(unused/inc>0.3?"Under allowance by "+Math.round(unused/inc*100)+"%: unused credits usually expire.":"Within allowance."));
 $("cc-result").textContent="Credits used: "+used.toLocaleString()+". Billable beyond allowance: "+over.toLocaleString()+". Estimated monthly cost including any pack fee: $"+cost.toFixed(2)+". "+risk+" Seat fees, discounts and taxes are not included.";
 return{used:used,over:over,cost:cost,p:p,inc:inc}}
function table(sepCSV){var r=calc(),out=[];
 if(sepCSV){out.push("action,credits_each,per_month,credits");rows().forEach(function(x){out.push('"'+x.n+'",'+x.c+","+x.q+","+x.c*x.q)});out.push("total,,,"+r.used);out.push("billable_beyond_allowance,,,"+r.over);out.push("estimated_cost_usd,,,"+r.cost.toFixed(2));return out.join("\n")}
 out.push("| Action | Credits each | Per month | Credits |","| --- | --- | --- | --- |");rows().forEach(function(x){out.push("| "+x.n+" | "+x.c+" | "+x.q+" | "+x.c*x.q+" |")});
 out.push("| Total | | | "+r.used+" |","| Billable beyond allowance | | | "+r.over+" |","| Estimated cost (USD) | | | "+r.cost.toFixed(2)+" |");return out.join("\n")}
sel.addEventListener("change",load);
$("credit-calculator").addEventListener("input",calc);
$("cc-csv").addEventListener("click",function(){var b=new Blob([table(true)],{type:"text/csv"}),a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="ai-credit-cost.csv";a.click()});
$("cc-md").addEventListener("click",function(){navigator.clipboard&&navigator.clipboard.writeText(table(false))});
load()})();
</script>

<noscript>The calculator needs JavaScript. Use the copyable template and the formula below instead.</noscript>

Three defaults to know. For the Microsoft pack option, the calculator adds the $200 pack fee and prices usage beyond 25,000 credits at the $0.01 pay-as-you-go rate. That only applies if you link a pay-as-you-go plan: without one, Microsoft blocks the environment's agents once the tenant reaches 125% of prepaid capacity. HubSpot starts with 5,000 included credits, the Professional Customer Platform allowance; change it to 500 or 10,000 for Starter or Enterprise. Fin isn't a credit model, so the calculator sets the price to $1 and enters each outcome's dollar price as its "credits", which gives the right total.

## Vendor rate table (dated November 28, 2026)

| Vendor | Price per credit | Action | Credits | Cost per action | Included or packs | Rollover |
| --- | --- | --- | --- | --- | --- | --- |
| **Salesforce Flex Credits** | $500 per 100,000 ($0.005) | Agent action (standard) | 20, per Salesforce's worked examples | $0.10 | Agentforce 1 Editions include 2.5M Flex Credits per org per year | Don't roll into later terms |
| **Microsoft Copilot Studio** | $0.01 pay as you go; $200 per 25,000-credit pack ($0.008) | Classic answer / generative answer / agent action | 1 / 2 / 5 | $0.01 / $0.02 / $0.05 pay as you go | Prepurchase plan tiers from $2,850 for 300,000 credits (5% off) to 20% off at the top tier | Pack credits don't roll over |
| | | Tenant graph grounding | 10 per message | $0.10 | | |
| | | Content processing | 8 per page | $0.08 | | |
| | | Voice (classic / GenAI / premium GenAI) | 10 / 35 / 75 per minute | $0.10 / $0.35 / $0.75 per minute | | |
| **HubSpot Credits** | $0.010; packs of 1,000 for $10 | Customer agent resolution (messaging) | 50 | $0.50 | 500 / 5,000 / 10,000 a month (Customer Platform Starter / Professional / Enterprise) | Expire monthly |
| | | Customer agent (voice), per minute | 50 | $0.50 | | |
| | | Prospecting agent, per lead | 100 | $1.00 | | |
| | | Data agent, per response | 10 | $0.10 | | |
| | | Content agent, per piece | 1,000 | $10.00 | | |
| **Fin** | Per outcome, not credits | Resolution / procedure handoff | 1 outcome | $0.99 | None | Not applicable |
| | | Qualification | 1 outcome | $9.99 | | |
| | | Fin Voice | 1 outcome | $1.99 | | |

Two fine-print points. Microsoft doesn't charge for most of these features when a user with a Microsoft 365 Copilot license uses an agent under their own identity, but autonomous agents and agent flows are charged at the standard rate. Reasoning models add 10 credits per 1,000 billed tokens on top. Vendors change burn rates; their own pages win.

## How do you calculate AI credit cost by hand?

Use one formula for every credit vendor:

```
credits used   = sum of (monthly volume x credits per action)
billable       = credits used - included or prepaid credits (if positive)
monthly cost   = billable x price per credit  (+ any pack or seat fees)
unused credits = included or prepaid credits - credits used (if positive)
```

For outcome pricing, skip the credit step: cost = outcomes x price per outcome.

## Copyable template

| Action | Credits each | Per month | Credits |
| --- | --- | --- | --- |
| (action 1) | | | |
| (action 2) | | | |
| Total | | | |
| Included or prepaid | | | |
| Billable beyond allowance | | | |
| Price per credit | | | |
| Estimated monthly cost | | | |

The same template as CSV:

```csv
action,credits_each,per_month,credits
action_1,,,
action_2,,,
total,,,
included_or_prepaid,,,
billable_beyond_allowance,,,
price_per_credit,,,
estimated_monthly_cost_usd,,,
```

## Worked examples

These use published rates and illustrative volumes. Your volumes will differ.

**Salesforce (illustrative):** 3,000 agent actions a month x 20 credits = 60,000 credits. At $0.005, that's $300 a month. Because Flex Credits don't roll into later terms, a prepaid commitment you underuse is money lost.

**Microsoft, pack vs pay as you go (illustrative):** 5,000 generative answers (10,000 credits) plus 1,000 agent actions (5,000 credits) = 15,000 credits. Pay as you go: $150. One pack: $200, with 10,000 credits expiring unused. The pack only wins above 20,000 credits a month ($200 divided by $0.01).

**HubSpot (illustrative):** 1,200 resolved conversations x 50 credits = 60,000 credits. A Professional Customer Platform account includes 5,000, so 55,000 are billable: about $550 a month at $0.010.

**Fin (illustrative):** the same 1,200 resolutions at $0.99 each = $1,188 a month. Higher than HubSpot on the AI fee alone, but the two products differ in seats and features, so compare the whole bill.

## What drives overage risk?

Overage risk is the gap between what you bought and what you use, in either direction. These are the usual causes:

- [ ] **Volume spikes.** A launch, an outage or a seasonal peak can double conversations in a week.
- [ ] **Hidden multipliers.** Grounding (10 credits at Microsoft), voice minutes and reasoning tokens add up faster than answers.
- [ ] **Automations that run unattended.** Scheduled agents burn credits with nobody watching.
- [ ] **Monthly resets.** HubSpot credits expire monthly, so you can't bank a quiet month against a busy one.
- [ ] **Over-buying.** A pack or commitment above real use expires unused.
- [ ] **Hard stops.** Microsoft blocks agents at 125% of prepaid capacity unless pay as you go is linked, so an under-bought pack can take a live agent offline.
- [ ] **Caps you didn't set.** HubSpot lets the account limit run up to 50% above your total monthly credits if you've bought extra; set alerts below that.

For what each vendor does when you run out, read [what AI credit overages are](https://lowob.com/research/what-are-ai-credit-overages/).

## What we'd do

1. List your three highest-volume AI tasks and their monthly counts from the last 30 days.
2. Run them through the calculator for each vendor you're considering.
3. Check where pay as you go beats a pack or commitment at your volume.
4. Commit to roughly what a quiet month uses, and pay as you go above it.
5. Set usage alerts at 70% and 90% of allowance on day one.

## Common questions

**How much does an AI credit cost?**
Between half a cent and a cent at the vendors we track. Salesforce Flex Credits cost $0.005, Microsoft Copilot Credits $0.01 pay as you go or $0.008 in a 25,000-credit pack, and HubSpot Credits $0.010.

**How do I calculate AI credit cost?**
Multiply each task's monthly volume by the credits it burns, add them up, subtract any included credits, and multiply what's left by the price per credit. The calculator on this page does that for you.

**What is overage risk?**
The chance that real usage goes past what you bought or were given, so you're billed extra or features pause. It also works the other way: if you prepay for more than you use, unused credits usually expire.

**Is a Microsoft Copilot Credit pack cheaper than pay as you go?**
Only above 20,000 credits a month. A pack costs $200 for 25,000 credits, and pay as you go is $0.01 each, so below 20,000 credits pay as you go is cheaper.

**Do unused AI credits roll over?**
Usually not. Salesforce Flex Credits don't roll into later terms, Microsoft pack credits don't roll over, and HubSpot Credits expire at the end of each month.

**How accurate is this calculator?**
It uses each vendor's published rates as of November 28, 2026. It doesn't include seat fees, discounts or taxes, and vendors change rates, so treat it as an estimate and check the vendor's page before you sign.

**Why compare cost per task instead of price per credit?**
Because a credit means something different at each vendor. A HubSpot resolution burns 50 credits; a Microsoft generative answer burns 2. Only cost per finished task is comparable.

**What happens when you run out of Microsoft Copilot Credits?**
Microsoft starts enforcement when a tenant reaches 125% of its prepaid capacity, and the environment's agents are blocked, even mid-conversation. Environments linked to a pay-as-you-go plan aren't blocked; the extra usage is billed instead.

## Next move

Put last month's volume for your busiest AI task into the calculator for two vendors this week. For the background, read [AI credits explained](https://lowob.com/research/ai-credits-explained/) and [what AI credit overages are](https://lowob.com/research/what-are-ai-credit-overages/).

## Changelog

- 2026-11-28: Edited and fact-checked before launch: confirmed Salesforce, Microsoft, HubSpot and Fin rates against vendor pages; added Microsoft's 125% enforcement rule and corrected the pack-overage note (excess is billed only if pay as you go is linked); added HubSpot's voice rate; added an eighth FAQ; added a pack vs pay-as-you-go break-even chart and visual direction.

## Sources

- [Salesforce: Agentforce pricing](https://www.salesforce.com/agentforce/pricing/)
- [Microsoft Learn: Copilot Studio billing rates](https://learn.microsoft.com/microsoft-copilot-studio/requirements-messages-management)
- [Microsoft licensing guidance: Copilot Studio](https://www.microsoft.com/licensing/guidance/microsoft-copilot-studio)
- [HubSpot Credits](https://www.hubspot.com/products/artificial-intelligence/credits)
- [HubSpot pricing: Customer Platform](https://www.hubspot.com/pricing/suite)
- [Intercom Help: Fin outcomes and pricing](https://intercom.com/help/en/articles/8205718-fin-ai-agent-resolutions)

*Last checked November 28, 2026. Written by Chris Wells, **lowob**.*

## Files

- [Download CSV](https://lowob.com/data/ai-credit-cost.csv)
