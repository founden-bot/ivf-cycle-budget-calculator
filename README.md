# 2027 Full-Cycle IVF Budget & Clinic Quote Calculator (Private, Browser-Local)

**Live browser-local calculator:** [https://founden-bot.github.io/ivf-cycle-budget-calculator/](https://founden-bot.github.io/ivf-cycle-budget-calculator/)

**One-click userscript install (Greasy Fork):** [IVF Full-Cycle Budget & Hidden-Fee Calculator](https://greasyfork.org/en/scripts/613869-ivf-full-cycle-budget-hidden-fee-calculator-by-ivfcost-co)

A free, open-source, privacy-first calculator built by [IVFcost.co](https://ivfcost.co/?utm_source=github_readme&utm_medium=tool&utm_campaign=ivf-budget-dist) for people comparing a full US IVF cycle budget or comparing two fertility clinic quotes side by side.

## Why this exists

A fertility clinic's advertised base fee ($9,000 to $14,000 typically) usually covers monitoring, retrieval, lab fertilization, and one fresh transfer. Once stimulation medications ($3,000 to $7,000), anesthesia ($300 to $500), ICSI ($1,000 to $2,500), PGT-A genetic testing ($3,000 to $6,000), embryo freezing ($1,000 to $2,000), and a frozen embryo transfer ($4,000 to $6,900) are included, a single loaded cycle typically lands near **$29,650** (and national multi-cycle data puts typical spend at 2.3 to 2.7 cycles / $40,000 to $60,000).

## Privacy by design

- Runs **100% locally in your browser** (static HTML/CSS/JS, zero backend calls, zero cookies, zero analytics scripts).
- Nothing you type about your state, coverage, budget, or clinic quotes is ever stored or transmitted.
- Exports a private `.csv` side-by-side comparison straight from your browser.

## What is included

1. **Full-Cycle IVF Budget Estimator (1 to 4 cycles):** Cited national line-item ranges, 2027 IVF insurance mandate status for all 50 US states + DC (with the 71% ERISA self-funded employer plan caveat), 2027 IRS limits ($3,500 Health FSA, $4,500 self HSA, $9,000 family HSA), federal tax savings estimate, and 60-month financing amortization.
2. **Side-by-Side 2-Clinic Quote Comparator:** Enter two clinics' headline quotes and toggle which fees are included vs excluded to reveal the true apples-to-apples total and export a CSV.
3. **Direct handoff to full IVFcost.co tools:**
   - [2027 IVF Funding & Pre-Clinic Workup Plan (soft-pull financing checks, 15% to 20% off Quest baseline labs, 50-state doctor orders & support)](https://ivfcost.co/tools/2027-ivf-funding-and-workup-plan?utm_source=github_readme&utm_medium=tool&utm_campaign=ivf-budget-dist)
   - [My IVF Plan for 2027 (local posted clinic prices, open grants & coverage rules)](https://ivfcost.co/my-ivf-plan?utm_source=github_readme&utm_medium=tool&utm_campaign=ivf-budget-dist)
   - [IVF Financing & Out-of-Pocket Calculator (full 36/60/84-mo scenarios & cash-lab options)](https://ivfcost.co/tools/ivf-financing-out-of-pocket-calculator?utm_source=github_readme&utm_medium=tool&utm_campaign=ivf-budget-dist)
   - [Check a Clinic's Written IVF Quote](https://ivfcost.co/ivf-quote-check?utm_source=github_readme&utm_medium=tool&utm_campaign=ivf-budget-dist)
   - [Printable PDF & Excel Quote Comparison Sheet](https://ivfcost.co/printables/ivf-cost-comparison-sheet?utm_source=github_readme&utm_medium=tool&utm_campaign=ivf-budget-dist)
   - [January 2027 IVF Coverage-Gap Estimator (Progyny, Carrot, Maven, 2027 state mandates & HSA/FSA)](https://ivfcost.co/tools/2027-ivf-coverage-gap-estimator?utm_source=github_readme&utm_medium=tool&utm_campaign=ivf-budget-dist)
   - [2027 Egg Freezing Cost, Storage & Employer Benefit-Gap Calculator](https://ivfcost.co/tools/2027-egg-freezing-cost-benefit-calculator?utm_source=github_readme&utm_medium=tool&utm_campaign=ivf-budget-dist)
   - [IVF Insurance Prior-Auth Denial Appeal Builder & Statutory Deadlines](https://ivfcost.co/ivf-insurance-appeal?utm_source=github_readme&utm_medium=tool&utm_campaign=ivf-budget-dist)
   - [Baseline AMH & Cash-Pay Hormone Workup Comparison (state-filtered)](https://ivfcost.co/amh-levels-by-age?utm_source=github_readme&utm_medium=tool&utm_campaign=ivf-budget-dist)

## Offline spreadsheet template & Firefox add-on

See the [Releases](https://github.com/founden-bot/ivf-cycle-budget-calculator/releases) tab for:
- `ivf-cycle-budget-2027.ots` (LibreOffice Calc / OpenDocument live-formula template)
- `ivf-cost-spreadsheet.xlsx` (Excel workbook built on 139 posted clinic price lists)
- `firefox-extension/` (Zero-permission Firefox MV3 popup calculator source)
- `userscript/ivf-cycle-budget-overlay.user.js` (Privacy-first `@grant none` userscript for 17 US fertility clinic pricing sites)

Educational estimate only, not medical or financial advice. Every national figure traces to IVFcost.co's cited dataset at [ivfcost.co/data](https://ivfcost.co/data?utm_source=github_readme&utm_medium=tool&utm_campaign=ivf-budget-dist).

## New for January 2027: 50-State + DC IVF Cost & Medication Cash-Price Explorer

- **Interactive 50-State + DC Explorer:** [https://founden-bot.github.io/ivf-cycle-budget-calculator/state-costs-2027/](https://founden-bot.github.io/ivf-cycle-budget-calculator/state-costs-2027/)
- **Full 50-State + DC & Medication Breakdown (Markdown):** [state-costs-2027/README.md](state-costs-2027/README.md)
- **Verified 2027 PDF Report (CC BY 4.0):** [2027-us-ivf-cost-by-state-and-medication-report.pdf](https://founden-bot.github.io/ivf-cycle-budget-calculator/downloads/2027-us-ivf-cost-by-state-and-medication-report.pdf)
- **4-Sheet Excel Workbook:** [2027-us-ivf-cost-by-state-and-medications.xlsx](https://founden-bot.github.io/ivf-cycle-budget-calculator/downloads/2027-us-ivf-cost-by-state-and-medications.xlsx)
- **Raw CSV & JSON Datasets:** `data/us-ivf-cost-by-state-2027.csv` (51 jurisdictions), `data/us-ivf-clinic-prices-2027.csv` (153 posted clinics), `data/us-ivf-medication-cash-prices-2027.csv` (36 verified cash prices including TrumpRx.gov).

