# 2027 US IVF Cost by State & Medication Cash Prices (Open Dataset)

Verified state-by-state US IVF cycle base prices, statute-checked 2027 state IVF insurance mandates, 2027 IRS FSA/HSA deductible-reset limits, and posted cash prices for fertility medications, published under **CC BY 4.0** by [IVFcost.co](https://ivfcost.co?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds).

- **Interactive 50-State + DC Explorer (live web app):** https://founden-bot.github.io/ivf-cycle-budget-calculator/state-costs-2027/
- **Downloadable House-Styled PDF Report:** [2027-us-ivf-cost-by-state-and-medication-report.pdf](https://founden-bot.github.io/ivf-cycle-budget-calculator/downloads/2027-us-ivf-cost-by-state-and-medication-report.pdf)
- **Downloadable 4-Sheet Excel Workbook:** [2027-us-ivf-cost-by-state-and-medications.xlsx](https://founden-bot.github.io/ivf-cycle-budget-calculator/downloads/2027-us-ivf-cost-by-state-and-medications.xlsx)

## Key 2027 Verified Findings (as of January 2, 2027)

- **US CDC clinics audited:** 479 across all 50 states + DC
- **Clinics actively posting an IVF cycle base price:** 153 (32%) across 32 states
- **National posted IVF cycle base fee range:** $4,398 to $30,000 (median **$12,500**, typically excluding injectable medications, anesthesia, PGT-A biopsy, and frozen embryo transfer)
- **2027 statute-verified IVF insurance mandates:** 15 jurisdictions (14 states + DC) plus 1 offer-only state (Texas). *ERISA caveat:* state mandates reach only state-regulated fully-insured plans, not self-funded employer plans (71% of covered US workers overall and 85% at larger firms per KFF 2026).
- **2027 IRS pre-tax health account caps:**
  - **2027 Health FSA (IRS Rev. Proc. 2026-35):** **$3,500** contribution limit ($700 max carryover)
  - **2027 HSA (IRS Rev. Proc. 2026-24):** **$4,500** self-only / **$9,000** family (HDHP min deductible $1,750 / $3,500; OOP cap $8,700 / $17,400)
  - **Schedule A medical deduction floor (IRS Pub. 502):** unreimbursed IVF expenses exceeding **7.5% of AGI**
- **2027 posted fertility medication cash prices:** 36 active verified rows across 12 core medications from 17 checked sources (including **TrumpRx.gov**, **Ferring HeartTomorrow**, **Mark Cuban Cost Plus Drugs**, and US specialty fertility pharmacies).

## Live 2027 Planning Tools on IVFcost.co

- **Compare Cash-Pay Fertility & AMH Bloodwork (HSA/FSA eligible):** https://ivfcost.co/tests?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds
- **AMH Levels by Age & Direct Lab Testing:** https://ivfcost.co/amh-levels-by-age?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds
- **Initial Fertility Consultation & Workup Costs:** https://ivfcost.co/fertility-consultation-cost?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds
- **Full 2027 IVF Cycle Cost Calculator (479 Clinics):** https://ivfcost.co/tools/ivf-cost-calculator?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds
- **2027 Fertility Pharmacy & Medication Cash Prices:** https://ivfcost.co/fertility-pharmacies?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds
- **2027 IVF Loans & Cash-Pay Financing Comparison:** https://ivfcost.co/ivf-loans?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds
- **2027 HSA/FSA Fertility Tax Guide:** https://ivfcost.co/hsa-fsa-fertility?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds
- **2027 State IVF Insurance Mandates (Statute-Verified):** https://ivfcost.co/financing/2027-ivf-insurance-mandate-states?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds
- **2027 Embryo & Cryo-Shipping Costs:** https://ivfcost.co/embryo-shipping-cost?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds

## Dataset Files

| File | Records | Description |
| --- | ---: | --- |
| `data/us-ivf-cost-by-state-2027.csv` | 51 | All 50 US states + DC: CDC clinic count, priced clinic count, min/median/max posted IVF fee, lowest-priced clinic, 2027 insurance law & mandate scope |
| `data/us-ivf-clinic-prices-2027.csv` | 153 | Every actively posted US fertility clinic IVF cycle base price, inclusions, confirmed date, clinic source URL, and IVFcost.co clinic URL |
| `data/us-ivf-medication-cash-prices-2027.csv` | 36 | Verified 2027 posted cash prices for fertility medications normalized per comparison unit (e.g. per 75 IU) across TrumpRx.gov & US pharmacies |
| `data/us-2027-ivf-state-meds-bundle.json` | 1 | Combined machine-readable JSON bundle with summary benchmarks and 2027 IRS limits |

## 2027 State-by-State IVF Cycle Prices & Insurance Mandates (50 States + DC)

| State / Jurisdiction | Priced / CDC | Min Posted | Median | Max Posted | 2027 Insurance Law |
| --- | ---: | ---: | ---: | ---: | --- |
| [Alabama](https://ivfcost.co/clinics/state/alabama?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (AL) | 0 / 6 | Not posted | -- | -- | No state law |
| [Alaska](https://ivfcost.co/clinics/state/alaska?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (AK) | 1 / 1 | $9,500 | $9,500 | $9,500 | No state law |
| [Arizona](https://ivfcost.co/clinics/state/arizona?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (AZ) | 5 / 11 | $4,800 | $6,500 | $9,500 | No state law |
| [Arkansas](https://ivfcost.co/clinics/state/arkansas?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (AR) | 0 / 2 | Not posted | -- | -- | Must cover IVF |
| [California](https://ivfcost.co/clinics/state/california?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (CA) | 32 / 86 | $5,950 | $13,225 | $30,000 | Must cover IVF |
| [Colorado](https://ivfcost.co/clinics/state/colorado?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (CO) | 5 / 8 | $4,999 | $12,500 | $14,850 | Must cover IVF |
| [Connecticut](https://ivfcost.co/clinics/state/connecticut?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (CT) | 0 / 7 | Not posted | -- | -- | Must cover IVF |
| [Delaware](https://ivfcost.co/clinics/state/delaware?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (DE) | 0 / 2 | Not posted | -- | -- | Must cover IVF |
| [District of Columbia](https://ivfcost.co/clinics/state/district-of-columbia?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (DC) | 0 / 2 | Not posted | -- | -- | Must cover IVF |
| [Florida](https://ivfcost.co/clinics/state/florida?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (FL) | 10 / 28 | $4,999 | $10,600 | $23,750 | Public programs only |
| [Georgia](https://ivfcost.co/clinics/state/georgia?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (GA) | 4 / 11 | $10,000 | $13,400 | $17,852 | Fertility preservation only |
| [Hawaii](https://ivfcost.co/clinics/state/hawaii?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (HI) | 2 / 6 | $4,398 | $6,199 | $8,000 | Must cover IVF |
| [Idaho](https://ivfcost.co/clinics/state/idaho?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (ID) | 1 / 1 | $10,012 | $10,012 | $10,012 | No state law |
| [Illinois](https://ivfcost.co/clinics/state/illinois?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (IL) | 6 / 21 | $7,200 | $11,830 | $15,500 | Must cover IVF |
| [Indiana](https://ivfcost.co/clinics/state/indiana?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (IN) | 1 / 7 | $16,000 | $16,000 | $16,000 | No state law |
| [Iowa](https://ivfcost.co/clinics/state/iowa?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (IA) | 0 / 2 | Not posted | -- | -- | No state law |
| [Kansas](https://ivfcost.co/clinics/state/kansas?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (KS) | 0 / 5 | Not posted | -- | -- | No state law |
| [Kentucky](https://ivfcost.co/clinics/state/kentucky?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (KY) | 0 / 4 | Not posted | -- | -- | Fertility preservation only |
| [Louisiana](https://ivfcost.co/clinics/state/louisiana?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (LA) | 3 / 5 | $10,000 | $10,880 | $14,990 | Some infertility care, not IVF |
| [Maine](https://ivfcost.co/clinics/state/maine?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (ME) | 0 / 1 | Not posted | -- | -- | Must cover IVF |
| [Maryland](https://ivfcost.co/clinics/state/maryland?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (MD) | 2 / 5 | $11,000 | $11,000 | $11,000 | Must cover IVF |
| [Massachusetts](https://ivfcost.co/clinics/state/massachusetts?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (MA) | 2 / 8 | $12,660 | $13,480 | $14,300 | Must cover IVF |
| [Michigan](https://ivfcost.co/clinics/state/michigan?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (MI) | 1 / 11 | $12,500 | $12,500 | $12,500 | No state law |
| [Minnesota](https://ivfcost.co/clinics/state/minnesota?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (MN) | 4 / 6 | $12,500 | $14,215 | $17,296 | No state law |
| [Mississippi](https://ivfcost.co/clinics/state/mississippi?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (MS) | 1 / 3 | $10,000 | $10,000 | $10,000 | No state law |
| [Missouri](https://ivfcost.co/clinics/state/missouri?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (MO) | 2 / 9 | $9,000 | $10,000 | $11,000 | No state law |
| [Montana](https://ivfcost.co/clinics/state/montana?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (MT) | 0 / 1 | Not posted | -- | -- | Some infertility care, not IVF |
| [Nebraska](https://ivfcost.co/clinics/state/nebraska?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (NE) | 0 / 2 | Not posted | -- | -- | No state law |
| [Nevada](https://ivfcost.co/clinics/state/nevada?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (NV) | 2 / 6 | $12,600 | $13,300 | $14,000 | Fertility preservation only |
| [New Hampshire](https://ivfcost.co/clinics/state/new-hampshire?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (NH) | 0 / 1 | Not posted | -- | -- | Must cover IVF |
| [New Jersey](https://ivfcost.co/clinics/state/new-jersey?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (NJ) | 6 / 16 | $4,525 | $10,150 | $14,400 | Must cover IVF |
| [New Mexico](https://ivfcost.co/clinics/state/new-mexico?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (NM) | 0 / 2 | Not posted | -- | -- | No state law |
| [New York](https://ivfcost.co/clinics/state/new-york?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (NY) | 17 / 44 | $4,999 | $14,050 | $20,000 | Must cover IVF |
| [North Carolina](https://ivfcost.co/clinics/state/north-carolina?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (NC) | 4 / 13 | $7,500 | $12,650 | $15,000 | No state law |
| [North Dakota](https://ivfcost.co/clinics/state/north-dakota?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (ND) | 1 / 1 | $21,000 | $21,000 | $21,000 | No state law |
| [Ohio](https://ivfcost.co/clinics/state/ohio?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (OH) | 3 / 11 | $8,400 | $8,400 | $14,050 | Some infertility care, not IVF |
| [Oklahoma](https://ivfcost.co/clinics/state/oklahoma?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (OK) | 0 / 4 | Not posted | -- | -- | Fertility preservation only |
| [Oregon](https://ivfcost.co/clinics/state/oregon?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (OR) | 1 / 4 | $12,500 | $12,500 | $12,500 | No state law |
| [Pennsylvania](https://ivfcost.co/clinics/state/pennsylvania?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (PA) | 1 / 11 | $14,300 | $14,300 | $14,300 | No state law |
| [Rhode Island](https://ivfcost.co/clinics/state/rhode-island?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (RI) | 0 / 2 | Not posted | -- | -- | Must cover IVF |
| [South Carolina](https://ivfcost.co/clinics/state/south-carolina?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (SC) | 0 / 4 | Not posted | -- | -- | No state law |
| [South Dakota](https://ivfcost.co/clinics/state/south-dakota?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (SD) | 0 / 1 | Not posted | -- | -- | No state law |
| [Tennessee](https://ivfcost.co/clinics/state/tennessee?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (TN) | 6 / 8 | $10,900 | $14,370 | $20,000 | No state law |
| [Texas](https://ivfcost.co/clinics/state/texas?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (TX) | 12 / 48 | $6,500 | $12,660 | $16,500 | Must offer IVF |
| [Utah](https://ivfcost.co/clinics/state/utah?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (UT) | 2 / 4 | $9,900 | $10,030 | $10,159 | Public programs only |
| [Vermont](https://ivfcost.co/clinics/state/vermont?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (VT) | 0 / 2 | Not posted | -- | -- | No state law |
| [Virginia](https://ivfcost.co/clinics/state/virginia?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (VA) | 3 / 11 | $10,500 | $12,660 | $20,900 | No state law |
| [Washington](https://ivfcost.co/clinics/state/washington?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (WA) | 7 / 13 | $9,500 | $12,500 | $16,680 | No state law |
| [West Virginia](https://ivfcost.co/clinics/state/west-virginia?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (WV) | 1 / 2 | $12,000 | $12,000 | $12,000 | Some infertility care, not IVF |
| [Wisconsin](https://ivfcost.co/clinics/state/wisconsin?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (WI) | 5 / 7 | $10,775 | $12,500 | $16,870 | No state law |
| [Wyoming](https://ivfcost.co/clinics/state/wyoming?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (WY) | 0 / 0 | Not posted | -- | -- | No state law |

## Verified 2027 Fertility Medication Cash Prices

| Medication (Phase) | Listed Product | Seller / Program | Posted Cash | Per Comparison Unit |
| --- | --- | --- | ---: | ---: |
| [Letrozole](https://ivfcost.co/medications/letrozole?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (Ovulation induction) | Letrozole 2.5 mg, 30 tablets | Mark Cuban Cost Plus Drugs | $7 | $0.25 / 2.5 mg tablet |
| [Letrozole](https://ivfcost.co/medications/letrozole?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (Ovulation induction) | Letrozole 2.5 mg, 30 tablets | Drugs.com price guide | $12 | $0.40 / 2.5 mg tablet |
| [Clomid](https://ivfcost.co/medications/clomid?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (Ovulation induction) | Clomid 50 mg, 30 tablets | Mark Cuban Cost Plus Drugs | $123 | $4.08 / 50 mg tablet |
| [Clomid](https://ivfcost.co/medications/clomid?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (Ovulation induction) | Clomiphene citrate (generic) 50 mg, 10 tablets | Drugs.com price guide | $69 | $6.93 / 50 mg tablet |
| [Gonal-f](https://ivfcost.co/medications/gonal-f?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (Ovarian stimulation) | Gonal-f Redi-ject pen, 300 IU | TrumpRx.gov | $168 | $42.00 / 75 IU |
| [Gonal-f](https://ivfcost.co/medications/gonal-f?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (Ovarian stimulation) | Gonal-f Redi-ject pen, 900 IU | TrumpRx.gov | $504 | $42.00 / 75 IU |
| [Gonal-f](https://ivfcost.co/medications/gonal-f?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (Ovarian stimulation) | Gonal-F 900 IU pen | Mandell's Clinical Pharmacy | $504 | $42.00 / 75 IU |
| [Gonal-f](https://ivfcost.co/medications/gonal-f?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (Ovarian stimulation) | Gonal-f RFF Redi-ject pen, 900 IU | Drugs.com price guide | $2,839 | $236.57 / 75 IU |
| [Gonal-f](https://ivfcost.co/medications/gonal-f?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (Ovarian stimulation) | Gonal-f RFF Redi-ject pen, 300 IU | Drugs.com price guide | $991 | $247.71 / 75 IU |
| [Follistim](https://ivfcost.co/medications/follistim?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (Ovarian stimulation) | Follistim AQ cartridge, 900 IU | Drugs.com price guide | $2,557 | $213.11 / 75 IU |
| [Follistim](https://ivfcost.co/medications/follistim?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (Ovarian stimulation) | Follistim AQ cartridge, 300 IU | Drugs.com price guide | $858 | $214.43 / 75 IU |
| [Menopur](https://ivfcost.co/medications/menopur?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (Ovarian stimulation) | Menopur 75 IU vial | Mandell's Clinical Pharmacy | $95 | $95.00 / 75 IU vial |
| [Menopur](https://ivfcost.co/medications/menopur?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (Ovarian stimulation) | Menopur 75 IU, 5 vials | Drugs.com price guide | $1,290 | $258.05 / 75 IU vial |
| [Ganirelix](https://ivfcost.co/medications/ganirelix?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (Preventing early ovulation) | Ganirelix 250 mcg/0.5 mL, 1 syringe | Drugs.com price guide | $37 | $37.38 / 250 mcg syringe |
| [Ganirelix](https://ivfcost.co/medications/ganirelix?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (Preventing early ovulation) | Ganirelix acetate 250 mcg/0.5 mL prefilled syringe (generic) | Mark Cuban Cost Plus Drugs | $45 | $45.25 / 250 mcg syringe |
| [Ganirelix](https://ivfcost.co/medications/ganirelix?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (Preventing early ovulation) | Ganirelix 250 mcg prefilled syringe | Mandell's Clinical Pharmacy | $50 | $49.90 / 250 mcg syringe |
| [Cetrotide](https://ivfcost.co/medications/cetrotide?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (Preventing early ovulation) | Cetrotide 0.25 mg (prefilled syringe and vial) | TrumpRx.gov | $22 | $22.50 / 0.25 mg dose |
| [Cetrotide](https://ivfcost.co/medications/cetrotide?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (Preventing early ovulation) | Cetrotide 0.25 mg kit | Mandell's Clinical Pharmacy | $22 | $22.50 / 0.25 mg dose |
| [Cetrotide](https://ivfcost.co/medications/cetrotide?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (Preventing early ovulation) | Cetrorelix acetate 0.25 mg kit (generic) | Mark Cuban Cost Plus Drugs | $60 | $59.88 / 0.25 mg dose |
| [Cetrotide](https://ivfcost.co/medications/cetrotide?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (Preventing early ovulation) | Cetrotide 0.25 mg, 1 kit | Drugs.com price guide | $317 | $316.68 / 0.25 mg dose |
| [Lupron](https://ivfcost.co/medications/lupron?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (Preventing early ovulation) | Leuprolide acetate 1 mg/0.2 mL kit, 14-day (2.8 mL) | Mark Cuban Cost Plus Drugs | $64 | $64.02 / 14-day kit |
| [Lupron](https://ivfcost.co/medications/lupron?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (Preventing early ovulation) | Leuprolide 14 mg/2.8 mL kit (1 mg/0.2 mL) | Drugs.com price guide | $134 | $133.80 / 14-day kit |
| [Ovidrel](https://ivfcost.co/medications/ovidrel?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (Trigger) | Ovidrel 250 mcg prefilled syringe | TrumpRx.gov | $84 | $84.00 / 250 mcg syringe |
| [Ovidrel](https://ivfcost.co/medications/ovidrel?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (Trigger) | Ovidrel 250 mcg prefilled syringe | Mandell's Clinical Pharmacy | $84 | $84.00 / 250 mcg syringe |
| [Ovidrel](https://ivfcost.co/medications/ovidrel?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (Trigger) | Ovidrel 250 mcg prefilled syringe | Drugs.com price guide | $254 | $253.90 / 250 mcg syringe |
| [hCG](https://ivfcost.co/medications/hcg?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (Trigger) | Chorionic gonadotropin (hCG) 10,000 unit vial | Mandell's Clinical Pharmacy | $150 | $149.90 / 10,000 units |
| [hCG](https://ivfcost.co/medications/hcg?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (Trigger) | Pregnyl 10,000 units, 1 vial | Drugs.com price guide | $182 | $182.10 / 10,000 units |
| [hCG](https://ivfcost.co/medications/hcg?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (Trigger) | Novarel 5,000 unit vial | Mandell's Clinical Pharmacy | $109 | $218.00 / 10,000 units |
| [hCG](https://ivfcost.co/medications/hcg?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (Trigger) | Chorionic gonadotropin (generic) 10,000 units, 1 vial | Drugs.com price guide | $356 | $355.60 / 10,000 units |
| [hCG](https://ivfcost.co/medications/hcg?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (Trigger) | Novarel 5,000 units, 1 vial | Drugs.com price guide | $181 | $362.04 / 10,000 units |
| [Progesterone](https://ivfcost.co/medications/progesterone?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (Luteal support and transfer prep) | Crinone 8% gel, 15 applicators (15 x 1.125 g) | Drugs.com price guide | $491 | $32.71 / applicator |
| [Progesterone](https://ivfcost.co/medications/progesterone?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (Luteal support and transfer prep) | Endometrin 100 mg, 21 inserts | Drugs.com price guide | $328 | $15.60 / 100 mg insert |
| [Progesterone](https://ivfcost.co/medications/progesterone?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (Luteal support and transfer prep) | Progesterone 200 mg, 30 capsules | Mark Cuban Cost Plus Drugs | $12 | $0.40 / 200 mg capsule |
| [Progesterone](https://ivfcost.co/medications/progesterone?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (Luteal support and transfer prep) | Progesterone in oil 50 mg/mL, 10 mL vial | Drugs.com price guide | $22 | $22.25 / 10 mL vial (50 mg/mL) |
| [Estradiol](https://ivfcost.co/medications/estradiol?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (Luteal support and transfer prep) | Estradiol 2 mg, 90 tablets | Drugs.com price guide | $17 | $0.19 / 2 mg tablet |
| [Estradiol](https://ivfcost.co/medications/estradiol?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds) (Luteal support and transfer prep) | Estradiol 2 mg, 30 tablets | Mark Cuban Cost Plus Drugs | $7 | $0.23 / 2 mg tablet |

## Citation & License

Licensed under **Creative Commons Attribution 4.0 International (CC BY 4.0)**. Please cite as:
`IVFcost.co (2027). 2027 US IVF Cost by State & Medication Cash Prices (Verified Clinic & Pharmacy Dataset). https://ivfcost.co/data`

Live machine-readable JSON feeds and methodology documentation: https://ivfcost.co/data?utm_source=github&utm_medium=open-data&utm_campaign=jan2027-state-meds

## Permanent Mirrors & Citations (CC BY 4.0)

- **Zenodo (CERN Permanent DOI):** [10.5281/zenodo.25888962](https://zenodo.org/records/25888962)
- **Internet Archive (PDF + Workbook + CSVs):** [ivfcost-2027-us-ivf-cost-by-state-and-medications](https://archive.org/details/ivfcost-2027-us-ivf-cost-by-state-and-medications)
- **Kaggle Dataset:** [ivfcostco/us-2027-ivf-cost-by-state-and-medications](https://www.kaggle.com/datasets/ivfcostco/us-2027-ivf-cost-by-state-and-medications)
- **Synapse.org (Sage Bionetworks):** [syn79251386](https://www.synapse.org/Synapse:syn79251386) (state CSV), [syn79251387](https://www.synapse.org/Synapse:syn79251387) (clinic CSV), [syn79251388](https://www.synapse.org/Synapse:syn79251388) (medication CSV), [syn79251389](https://www.synapse.org/Synapse:syn79251389) (PDF report)
- **OpenML:** [Dataset 48782](https://www.openml.org/d/48782) (50-state + DC IVF costs) & [Dataset 48783](https://www.openml.org/d/48783) (fertility medication cash prices)
- **DoltHub SQL Database:** [ivfcostco/us-ivf-cost-by-state-2027](https://www.dolthub.com/repositories/ivfcostco/us-ivf-cost-by-state-2027)
- **DANS Data Station Life Sciences:** `doi:10.17026/LS/Z6ZT95`
