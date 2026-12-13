# TAM SAM SOM Calculator

Source: https://lowob.com/research/tam-sam-som-calculator/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-11-29
Function: Strategy
Research checked: 2026-11-28

> Summary: Free bottom-up TAM SAM SOM calculator: enter segments, account counts, price and sales capacity, see the math, export CSV. Worked example included.

<section id="answer">

**This TAM SAM SOM calculator builds your market size bottom-up: enter each customer segment's account count, annual price and the share you can serve, then your sales capacity.** It returns TAM (all accounts times price), SAM (accounts you can serve today) and SOM (what your sellers can win this year), with the math shown and CSV export.

</section>

**IN SHORT:** Top-down market sizes look big and convince no one. Bottom-up sizing starts from accounts you can count and a price you've actually charged, so an investor or board can check every number. Use the calculator below, then sanity-check the result against your team's capacity.

## Key facts

| | |
| --- | --- |
| Method | Bottom-up: accounts × annual contract value, filtered by serviceability and capacity |
| TAM formula | Sum of (accounts × annual contract value) across segments |
| SAM formula | Sum of (accounts × serviceable % × annual contract value) |
| SOM formula | Sellers × qualified opportunities per seller × win rate × blended SAM contract value, capped at SAM |
| Period | One year |
| Rough startup TAM benchmark | $10 million to $300 million (Wing Venture Capital) |
| Export | CSV |
| Last checked | November 28, 2026 |

## What do TAM, SAM and SOM mean?

They're three nested slices of the same market.

- **TAM (total addressable market):** the total possible market for your product, in dollars a year.
- **SAM (serviceable available market):** the part of TAM within reach today. Wing Venture Capital describes this mostly in terms of geography or culture, such as a product offered in only one language; we also include product fit and channel.
- **SOM (serviceable obtainable market):** the part of SAM you can realistically win, given your resources and competition.

If you want the longer explanation, with the Uber sizing debate as a case study, read [what TAM, SAM and SOM are](https://lowob.com/research/what-is-tam-sam-som/).

## How to use the calculator

1. **List your segments.** One row per group of buyers that differ in price or reachability, for example "US mid-market retailers."
2. **Count accounts.** Use a named, dated source: a company database export, a government business register, a membership list. Write the source next to the number.
3. **Enter annual contract value.** Your median closed-won value per account per year, not list price.
4. **Set serviceable %.** The share of those accounts you can sell to and serve today, given language, region, integrations and compliance.
5. **Enter capacity.** Number of sellers, qualified opportunities each can run in a year, and your win rate.
6. **Read the math.** Every result shows its formula. Export the CSV and keep it with your plan.

## The calculator

<div id="tam-calculator">
<table id="tam-segments">
<thead><tr><th>Segment</th><th>Accounts</th><th>Annual contract value ($)</th><th>Serviceable %</th><th></th></tr></thead>
<tbody></tbody>
</table>
<p><button type="button" id="tam-add">Add segment</button></p>
<p>
<label>Sellers <input type="number" id="tam-sellers" value="6" min="0"></label>
<label>Qualified opportunities per seller per year <input type="number" id="tam-opps" value="45" min="0"></label>
<label>Win rate % <input type="number" id="tam-win" value="22" min="0" max="100"></label>
</p>
<p><button type="button" id="tam-calc">Calculate</button> <button type="button" id="tam-export">Export CSV</button></p>
<div id="tam-results" aria-live="polite"></div>
</div>

<script>
(function () {
  var defaults = [
    ["US mid-market retailers", 12000, 24000, 40],
    ["US enterprise retailers", 1500, 90000, 20],
    ["UK mid-market retailers", 3000, 20000, 0]
  ];
  var body = document.querySelector("#tam-segments tbody");
  function addRow(v) {
    v = v || ["", 0, 0, 0];
    var tr = document.createElement("tr");
    tr.innerHTML =
      '<td><input type="text" value="' + esc(v[0]) + '"></td>' +
      '<td><input type="number" min="0" value="' + v[1] + '"></td>' +
      '<td><input type="number" min="0" value="' + v[2] + '"></td>' +
      '<td><input type="number" min="0" max="100" value="' + v[3] + '"></td>' +
      '<td><button type="button">Remove</button></td>';
    tr.querySelector("button").onclick = function () { tr.remove(); };
    body.appendChild(tr);
  }
  defaults.forEach(addRow);
  document.getElementById("tam-add").onclick = function () { addRow(); };
  function esc(t) { return String(t).replace(/[&<>"]/g, function (ch) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]; }); }
  function num(x) { var n = parseFloat(x); return isNaN(n) ? 0 : n; }
  function usd(x) { return "$" + Math.round(x).toLocaleString("en-US"); }
  function compute() {
    var rows = [], tam = 0, samAcc = 0, sam = 0;
    body.querySelectorAll("tr").forEach(function (tr) {
      var i = tr.querySelectorAll("input");
      var r = { name: i[0].value, acc: num(i[1].value), acv: num(i[2].value), pct: num(i[3].value) / 100 };
      r.tam = r.acc * r.acv; r.samAcc = r.acc * r.pct; r.sam = r.samAcc * r.acv;
      tam += r.tam; samAcc += r.samAcc; sam += r.sam; rows.push(r);
    });
    var sellers = num(document.getElementById("tam-sellers").value);
    var opps = num(document.getElementById("tam-opps").value);
    var win = num(document.getElementById("tam-win").value) / 100;
    var wins = sellers * opps * win;
    var blended = samAcc > 0 ? sam / samAcc : 0;
    var som = Math.min(wins * blended, sam);
    return { rows: rows, tam: tam, samAcc: samAcc, sam: sam, sellers: sellers, opps: opps, win: win, wins: wins, blended: blended, som: som };
  }
  function render() {
    var c = compute(), h = "<table><thead><tr><th>Segment</th><th>TAM</th><th>Serviceable accounts</th><th>SAM</th></tr></thead><tbody>";
    c.rows.forEach(function (r) {
      h += "<tr><td>" + esc(r.name) + "</td><td>" + usd(r.tam) + " (" + r.acc.toLocaleString("en-US") + " × " + usd(r.acv) + ")</td><td>" +
        Math.round(r.samAcc).toLocaleString("en-US") + "</td><td>" + usd(r.sam) + "</td></tr>";
    });
    h += "</tbody></table>";
    h += "<p><strong>TAM:</strong> " + usd(c.tam) + "</p>";
    h += "<p><strong>SAM:</strong> " + usd(c.sam) + " across " + Math.round(c.samAcc).toLocaleString("en-US") + " serviceable accounts (blended contract value " + usd(c.blended) + ")</p>";
    h += "<p><strong>Expected wins:</strong> " + c.sellers + " sellers × " + c.opps + " opportunities × " + (c.win * 100).toFixed(1) + "% = " + c.wins.toFixed(1) + "</p>";
    h += "<p><strong>SOM:</strong> " + c.wins.toFixed(1) + " wins × " + usd(c.blended) + " = " + usd(c.som) + (c.sam > 0 ? " (" + (c.som / c.sam * 100).toFixed(2) + "% of SAM)" : "") + "</p>";
    document.getElementById("tam-results").innerHTML = h;
  }
  function exportCsv() {
    var c = compute(), lines = ["segment,accounts,annual_contract_value,serviceable_pct,tam,serviceable_accounts,sam"];
    c.rows.forEach(function (r) {
      lines.push(['"' + r.name.replace(/"/g, '""') + '"', r.acc, r.acv, r.pct * 100, r.tam, r.samAcc, r.sam].join(","));
    });
    lines.push("");
    lines.push("total_tam," + c.tam);
    lines.push("total_sam," + c.sam);
    lines.push("serviceable_accounts," + c.samAcc);
    lines.push("blended_contract_value," + c.blended.toFixed(2));
    lines.push("sellers," + c.sellers);
    lines.push("opportunities_per_seller," + c.opps);
    lines.push("win_rate_pct," + c.win * 100);
    lines.push("expected_wins," + c.wins.toFixed(2));
    lines.push("som," + c.som.toFixed(2));
    lines.push('formula_som,"min(sellers x opportunities x win rate x blended contract value, SAM)"');
    var blob = new Blob([lines.join("\n")], { type: "text/csv" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = "tam-sam-som.csv"; a.click();
  }
  document.getElementById("tam-calc").onclick = render;
  document.getElementById("tam-export").onclick = exportCsv;
  render();
})();
</script>

If the calculator doesn't load, use the spreadsheet version below. It runs the same math.

## The math, written out

```
For each segment:
  segment TAM          = accounts × annual contract value
  serviceable accounts = accounts × serviceable %
  segment SAM          = serviceable accounts × annual contract value

TAM = sum of segment TAM
SAM = sum of segment SAM
blended contract value = SAM ÷ total serviceable accounts

expected wins = sellers × qualified opportunities per seller × win rate
SOM = min(expected wins × blended contract value, SAM)
```

**If you already know this:** the blended contract value weights each segment by its share of serviceable accounts. If your sellers will focus on one segment, run the calculator with only that segment's serviceable accounts, or your SOM will mix prices you won't actually see.

## Worked example

These numbers are illustrative: a payments software company selling to retailers.

| Segment | Accounts | Annual contract value | Segment TAM | Serviceable % | Serviceable accounts | Segment SAM |
| --- | --- | --- | --- | --- | --- | --- |
| US mid-market retailers | 12,000 | $24,000 | $288,000,000 | 40% | 4,800 | $115,200,000 |
| US enterprise retailers | 1,500 | $90,000 | $135,000,000 | 20% | 300 | $27,000,000 |
| UK mid-market retailers | 3,000 | $20,000 | $60,000,000 | 0% | 0 | $0 |
| **Total** | 16,500 | | **$483,000,000** | | **5,100** | **$142,200,000** |

The UK row is in TAM but contributes nothing to SAM: there's no UK entity or local payment support yet. That's the honest way to show it. It tells an investor where the next market is without pretending you can sell there today.

**Capacity:** 6 sellers × 45 qualified opportunities each × 22% win rate = **59.4 expected wins** a year.

**Blended contract value:** $142,200,000 ÷ 5,100 = **$27,882**.

**SOM:** 59.4 × $27,882 = **about $1.66 million**, or about **1.16% of SAM**.

Read that last line carefully. A TAM of $483 million and a SOM of $1.66 million are both true. The gap isn't a weakness; it's the plan. If the board wants a bigger SOM, the inputs that move it are sellers, opportunities per seller and win rate, not the size of the market.

## Copy the template: CSV

Paste into a file named `tam-sam-som.csv`. Formulas work in Google Sheets and Excel with US settings; columns E, F and G calculate from B to D.

```csv
segment,accounts,annual_contract_value,serviceable_pct,tam,serviceable_accounts,sam
US mid-market retailers,12000,24000,0.40,=B2*C2,=B2*D2,=F2*C2
US enterprise retailers,1500,90000,0.20,=B3*C3,=B3*D3,=F3*C3
UK mid-market retailers,3000,20000,0,=B4*C4,=B4*D4,=F4*C4
Total,=SUM(B2:B4),,,=SUM(E2:E4),=SUM(F2:F4),=SUM(G2:G4)
,,,,,,
sellers,6,,,,,
opportunities_per_seller,45,,,,,
win_rate,0.22,,,,,
expected_wins,=B7*B8*B9,,,,,
blended_contract_value,=G5/F5,,,,,
som,"=MIN(B10*B11,G5)",,,,,
```

The `som` formula is in quotes so the comma inside it doesn't split the cell.

## Where do the inputs come from?

Every input needs a source and a date. Here's where we'd look, and what to watch for.

| Input | Good source | Watch for |
| --- | --- | --- |
| Accounts per segment | Company database export with filters saved; government business registers; industry association member lists | Counts that include inactive or tiny firms |
| Annual contract value | Median of your closed-won deals in the last 12 months | Using list price, or averages skewed by one big deal |
| Serviceable % | Product and ops: which regions, languages, integrations and compliance you support today | Counting accounts you'd need a roadmap item to serve |
| Sellers | Headcount plan, ramped sellers only | Counting new hires at full productivity |
| Opportunities per seller | CRM: qualified opportunities per ramped seller last year | Counting leads, not qualified opportunities |
| Win rate | CRM: won ÷ (won + lost) on qualified opportunities | Excluding deals that went quiet |

Wing Venture Capital's own bottom-up example makes the same point at small scale: a $20 a month app with 2,000 first-year customers is $20 × 12 × 2,000 = $480,000 a year. Wing then warns that app downloads aren't the same as paying customers. Choosing which segments to size is its own decision; see [segment selection with evidence](https://lowob.com/research/segment-selection-with-evidence/).

## Common mistakes the calculator won't catch

- **Double counting.** The same account in two segments. Make segments mutually exclusive.
- **A TAM from a headline report.** If the report's category doesn't match your product, its number isn't your TAM.
- **SOM as a flat percentage.** "We'll take 2% of SAM" isn't linked to any team. Use capacity.
- **No dates.** An account count from three years ago isn't a count.
- **Pre-revenue guesses presented as facts.** If you have no closed deals, label contract value and win rate as assumptions.

## What we'd do

1. Write down your three to five segments and make sure no account sits in two.
2. Pull an account count for each from one named source, and note the date.
3. Take your median closed-won contract value from the CRM.
4. Run the calculator, export the CSV, and attach it to your plan or deck appendix.
5. Show the board SOM first, then SAM, then TAM, so the conversation starts with what your team can actually win.

## Common questions

**How do you calculate TAM, SAM and SOM?**
Bottom-up: TAM is the number of accounts in each segment times what one account pays a year. SAM is the share of those accounts you can actually serve today. SOM is what your sales capacity can win: sellers times opportunities per seller times win rate times average contract value, capped at SAM.

**What's the difference between TAM, SAM and SOM?**
TAM is the total possible market for your product. SAM is the part within reach of your current product, geography and channels. SOM is the part of SAM you can realistically win in a set period, given your resources and competition.

**Should I use top-down or bottom-up market sizing?**
Bottom-up for anything you'll plan or raise against, because every input can be checked. Top-down is fine for a first sense of scale, but Wing Venture Capital warns it can produce an impressive but unrealistic number.

**What price should I use in the calculator?**
Your median closed-won annual contract value, not list price. Discounts and smaller first deals make list price overstate the market. If you have no sales yet, use the price your best pilot customers agreed to and say so.

**What is a good SOM as a percentage of SAM?**
There isn't a standard number. A credible SOM matches the deals your team can run and win in the period. If the percentage looks small, that's usually honest; if it looks large, check your capacity inputs.

**How big should TAM be for a startup?**
Wing Venture Capital suggests a rough benchmark of $10 million to $300 million. Much bigger can mean the market is defined too broadly; much smaller can mean it's too narrow. Treat it as a sanity check, not a rule.

**Can I export the results?**
Yes. The calculator has an Export CSV button that saves your segments, totals, capacity inputs and the SOM formula. You can also copy the CSV template on this page into any spreadsheet.

**Why is my SOM so much smaller than my TAM?**
Because SOM is capped by what your sellers can win in a year, not by the size of the market. In our illustrative example, a $483 million TAM gives a SOM of about $1.66 million. To grow SOM, change sellers, opportunities per seller or win rate.

## Next move

Run your own segments through the calculator this week and compare the expected wins with the qualified opportunities your team actually ran last year. Then read [what TAM, SAM and SOM are](https://lowob.com/research/what-is-tam-sam-som/) and [segment selection with evidence](https://lowob.com/research/segment-selection-with-evidence/).

## Changelog

- 2026-11-28: Edited and fact-checked before launch: verified every Wing Venture Capital claim and rechecked the worked example math; fixed the CSV template's SOM formula (quoted comma instead of a semicolon that broke in US Excel); tightened the SAM and Wing example wording; added an eighth FAQ on why SOM is small; added visual direction.

## Sources

- [Wing Venture Capital: Understanding TAM (and SAM and SOM)](https://docs.wing.vc/docs/product/understanding-tam-and-sam-and-som)

*Last checked November 28, 2026. Written by Chris Wells, **lowob**.*

## Files

- [Download CSV](https://lowob.com/data/tam-sam-som.csv)
