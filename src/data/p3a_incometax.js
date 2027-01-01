/**
 * Paper 3A: Income-tax Law — Deep Flashcards.
 * Drop-in modular deck file: replace or append cards here to scale to 75+ cards per paper.
 */

export const P3A_IT_CARDS = [
  {
    "id": "it-115bac",
    "paper": "it",
    "code": "Sec 115BAC",
    "topic": "Default New Tax Regime Slabs",
    "front": "State the 7 slab rates, standard deduction, surcharge cap, and allowed deductions under the default New Tax Regime (FY 2025-26 / 2026-27).",
    "provision": "Default regime for Individuals/HUF/AOP/BOI: 0\u20134L Nil | 4\u20138L 5% | 8\u201312L 10% | 12\u201316L 15% | 16\u201320L 20% | 20\u201324L 25% | >24L 30%.",
    "deepDive": "Uniform for all ages (no higher exemption for seniors). Salaried Standard Deduction: Rs. 75,000 (Old Regime: Rs. 50,000); Family Pension deduction: lower of 1/3rd or Rs. 25,000. Max surcharge capped at 25% (Old Regime: 37% > 5 Cr). Health & Education Cess: 4%. Major allowed Chapter VI-A deductions: Sec 80CCD(2) employer NPS (up to 14% for govt & private under new regime), 80CCH(2), 80JJAA. Disallowed: HRA, LTA, 80C, 80D, self-occupied home loan interest u/s 24(b).",
    "examTrap": "Applying senior citizen exemption (3L/5L) under New Regime or forgetting to allow Sec 80CCD(2) employer NPS contribution.",
    "keyCue": "4L steps 0%->30% (>24L) | Std Ded 75k | Surcharge cap 25% | 80CCD(2) allowed."
  },
  {
    "id": "it-87a",
    "paper": "it",
    "code": "Sec 87A",
    "topic": "Rebate & Marginal Relief",
    "front": "Explain Section 87A rebate under New vs. Old Regime, marginal relief above Rs. 12L, and the special-rate income exclusion.",
    "provision": "Available ONLY to Resident Individuals (not Non-Residents, not HUFs).",
    "deepDive": "New Regime: 100% of slab tax up to Rs. 60,000 if total income <= Rs. 12,00,000 (salaried individuals pay zero tax up to Rs. 12.75L gross after Rs. 75k standard deduction). Marginal relief: If total income slightly exceeds Rs. 12L, tax before cess cannot exceed (Total Income - Rs. 12,00,000). Example: At Rs. 12,10,000, slab tax = Rs. 61,500, excess over 12L = Rs. 10,000 -> tax restricted to Rs. 10,000 + 4% cess. Special-rate incomes (STCG u/s 111A, LTCG u/s 112A, lottery u/s 115BB) are NOT eligible for 87A rebate under New Regime. Old Regime: up to Rs. 12,500 if income <= Rs. 5L.",
    "examTrap": "Granting Section 87A rebate against STCG u/s 111A or LTCG u/s 112A, or forgetting to apply marginal relief just above Rs. 12,00,000.",
    "keyCue": "Resident Ind only | New: <=12L (60k + marginal relief) | Old: <=5L (12.5k) | No rebate on special-rate gains."
  },
  {
    "id": "it-6",
    "paper": "it",
    "code": "Sec 6",
    "topic": "Residential Status (ROR, RNOR, Deemed Resident)",
    "front": "State Basic Conditions u/s 6(1), Additional Conditions for ROR u/s 6(6), and Deemed Resident u/s 6(1A).",
    "provision": "Resident if in India >= 182 days in PY OR (>= 60 days in PY AND >= 365 days in 4 preceding PYs).",
    "deepDive": "60-day limb becomes 182 days for: (a) Indian citizen leaving for employment abroad / Indian ship crew, (b) Indian citizen/PIO visiting India (if Indian total income > Rs. 15L, limb is 120 days -> automatically RNOR if <182d). Deemed Resident u/s 6(1A): Indian citizen with Indian income > Rs. 15L who is not liable to tax in any other country -> always RNOR. ROR requires BOTH additional conditions: Resident in >= 2 of 10 preceding PYs AND stay >= 730 days in 7 preceding PYs.",
    "examTrap": "Classifying a Deemed Resident u/s 6(1A) or 120-day visitor as ROR \u2014 both are ALWAYS RNOR (global foreign income not taxed in India unless controlled from India).",
    "keyCue": "182d OR (60d+365d) | ROR: 2/10 yrs + 730d/7 yrs | 6(1A) & 120d rule (>15L) = always RNOR."
  },
  {
    "id": "it-10-13a",
    "paper": "it",
    "code": "Sec 10(13A)",
    "topic": "House Rent Allowance (HRA) Exemption",
    "front": "State the 3-limb HRA exemption formula (Old Regime) and what 'Salary' includes for HRA computation.",
    "provision": "Exempt HRA (available only under Old Regime) = LEAST of 3 amounts, computed month-wise whenever salary/rent/city changes.",
    "deepDive": "Least of: (1) Actual HRA received, (2) Rent paid MINUS 10% of Salary, (3) 50% of Salary (if house is in Mumbai, Delhi, Kolkata, or Chennai) OR 40% of Salary (other cities). 'Salary' for HRA = Basic + DA (forming part of retirement benefits) + Fixed % commission on turnover achieved by employee. Note: Exemption is NIL if employee lives in own house or pays no rent.",
    "examTrap": "Using 50% for Bengaluru/Hyderabad/Pune (only Mumbai, Delhi, Kolkata, Chennai get 50%) or computing annually when rent/salary changed mid-year.",
    "keyCue": "Least of: Actual HRA | Rent - 10% Sal | 50% (Metro: Del/Mum/Kol/Chn) or 40% | Old Regime only."
  },
  {
    "id": "it-24b",
    "paper": "it",
    "code": "Sec 24(b)",
    "topic": "House Property Deductions & Loss Set-off",
    "front": "Compare Self-Occupied vs. Let-Out House Property interest limits under Old vs. New Regime and Pre-Construction Interest.",
    "provision": "Standard deduction u/s 24(a) = 30% of Net Annual Value (NAV). Interest on borrowed capital u/s 24(b) depends on occupancy and regime.",
    "deepDive": "Self-Occupied (up to 2 houses, NAV = Nil): Old Regime allows interest up to Rs. 2,00,000 (acquisition/construction completed within 5 yrs of loan FY) or Rs. 30,000 (repairs/renewal). New Regime (115BAC): NO interest deduction for self-occupied property. Let-Out / Deemed Let-Out: Full interest allowed under BOTH regimes without cap. Pre-construction interest (from borrowing date to 31st March prior to completion FY) is deductible in 5 equal annual instalments starting from completion FY. Inter-head set-off of HP loss capped at Rs. 2,00,000 (Old Regime only; carry forward 8 AYs against HP income).",
    "examTrap": "Allowing Rs. 2,00,000 self-occupied home loan interest under the default New Tax Regime (115BAC) \u2014 it is completely disallowed!",
    "keyCue": "30% NAV | Self-occupied: 2L/30k (Old), Nil (New) | Let-out: No cap | Pre-const: 5 equal instalments."
  },
  {
    "id": "it-44ad",
    "paper": "it",
    "code": "Sec 44AD & 44ADA",
    "topic": "Presumptive Taxation (PGBP)",
    "front": "State turnover limits, deemed profit rates, cash-receipt threshold, and the 5-year lock-in rule under Sec 44AD and 44ADA.",
    "provision": "Simplifies PGBP for resident individuals, HUFs, and partnership firms (NOT LLPs) without maintaining books u/s 44AA.",
    "deepDive": "Sec 44AD (Eligible Business): Turnover <= Rs. 2 Cr (extended to Rs. 3 Cr if cash receipts <= 5% of total turnover). Deemed profit = 8% of turnover (6% for digital/banking receipts received up to ITR due date). Sec 44ADA (Specified Professionals \u2014 CA, doctor, lawyer, architect, tech consultancy): Gross receipts <= Rs. 50L (extended to Rs. 75L if cash receipts <= 5%). Deemed profit = 50%. Lock-in u/s 44AD(4): If opted out before 5 consecutive years, barred from 44AD for next 5 AYs + mandatory tax audit if income > basic exemption. Advance tax: 100% by 15th March.",
    "examTrap": "Forgetting that LLPs are excluded from 44AD/44ADA, or forgetting the enhanced 3 Cr / 75L limits when cash receipts <= 5%.",
    "keyCue": "44AD: 2Cr/3Cr -> 8%/6% | 44ADA: 50L/75L -> 50% | No LLPs | 100% Adv Tax by 15 Mar."
  },
  {
    "id": "it-54",
    "paper": "it",
    "code": "Sec 54 & 54EC",
    "topic": "Capital Gains Exemptions",
    "front": "Compare Capital Gains exemptions under Section 54 (Residential House) and Section 54EC (Specified Bonds).",
    "provision": "Allows rolling over Long-Term Capital Gains (LTCG) into qualifying assets within statutory windows.",
    "deepDive": "Sec 54 (Ind/HUF, transfer of LT residential house): Purchase 1 residential house in India within 1 yr before or 2 yrs after transfer, OR construct within 3 yrs. (If LTCG <= Rs. 2 Cr, once-in-a-lifetime option to buy/construct 2 houses.) Exemption capped at Rs. 10 Cr; unutilized amount must be deposited in CGAS before Sec 139(1) due date. Lock-in: 3 yrs. Sec 54EC (Any assessee, transfer of LT Land or Building): Invest LTCG in NHAI/REC/PFC/IRFC bonds within 6 months of transfer; max cap Rs. 50 lakh per FY; lock-in 5 years (no CGAS scheme).",
    "examTrap": "Applying CGAS deposit rules to Section 54EC (54EC has a strict 6-month investment window and NO CGAS facility) or forgetting the Rs. 10 Cr cap u/s 54.",
    "keyCue": "54: Ind/HUF, -1/+2/+3 yrs, cap 10Cr, CGAS | 54EC: Land/Bldg, 6m, cap 50L, 5yr lock-in, no CGAS."
  },
  {
    "id": "it-139-1",
    "paper": "it",
    "code": "Sec 139",
    "topic": "ITR Due Dates, Belated, Revised & Updated Returns",
    "front": "State due dates for Original u/s 139(1), Belated u/s 139(4), Revised u/s 139(5), and Updated Return u/s 139(8A).",
    "provision": "Timely filing u/s 139(1) is mandatory to carry forward business/capital losses and opt out of 115BAC (for business assessees).",
    "deepDive": "Original u/s 139(1): 31 July (non-audit Ind/HUF); 31 October (Companies, tax-audit cases, working partners of audited firms); 30 November (Sec 92E transfer pricing). Belated u/s 139(4) & Revised u/s 139(5): Earlier of 31 December of relevant AY or completion of assessment (late fee u/s 234F: Rs. 5,000, restricted to Rs. 1,000 if total income <= Rs. 5L). Updated Return (ITR-U) u/s 139(8A): File with additional tax (25% / 50% etc.) \u2014 CANNOT be filed to claim a refund, increase loss, or reduce tax liability.",
    "examTrap": "Allowing carry-forward of business/capital loss on a Belated Return u/s 139(4) \u2014 only House Property loss and Unabsorbed Depreciation can be carried forward if filed late!",
    "keyCue": "31 Jul / 31 Oct / 30 Nov | Belated/Revised: 31 Dec | Late return loses Business/CG loss c/f (HP & Unabs Dep safe)."
  },
  {
    "id": "it-194",
    "paper": "it",
    "code": "Sec 194C/H/I/J",
    "topic": "Core TDS Rates & Thresholds",
    "front": "Summarize the TDS rates for Contractors (194C), Commission (194H), Rent (194I), and Professional/Technical Fees (194J).",
    "provision": "Deduct tax at the earlier of credit or payment; if payee fails to furnish PAN, Sec 206AA mandates 20% TDS.",
    "deepDive": "194C (Contractors): 1% Ind/HUF, 2% Others (single > 30k or aggregate > 1L). 194H (Commission/Brokerage): 2% (reduced from 5% w.e.f. Oct 2024). 194I (Rent): 2% Plant & Machinery; 10% Land/Building/Furniture. 194J: 2% Fees for Technical Services (not professional), call centre, cinematographic film royalty; 10% Professional services, director sitting fees (no threshold for director fees), non-compete fees. Non-audit Ind/HUF are exempt from 194C/H/I/J (they use 194M / 194IB instead).",
    "examTrap": "Applying 10% to Fees for Technical Services u/s 194J (it's 2%!) or applying a threshold to Director's sitting fees u/s 194J(1)(ba) (no threshold applies!).",
    "keyCue": "194C: 1%/2% | 194H: 2% | 194I: 2% P&M, 10% L&B | 194J: 2% Tech, 10% Prof | No PAN = 20%."
  },
  {
    "id": "it-234abc",
    "paper": "it",
    "code": "Sec 234A/B/C",
    "topic": "Advance Tax & Default Interest",
    "front": "State the Advance Tax instalment schedule, senior citizen exemption, and interest mechanics under Sec 234A, 234B, and 234C.",
    "provision": "Advance tax is mandatory if estimated tax liability (after TDS/TCS) >= Rs. 10,000. Resident senior citizens (>=60 yrs) with NO PGBP income are exempt.",
    "deepDive": "Instalments: 15% by 15 Jun (no 234C if >=12%), 45% by 15 Sep (no 234C if >=36%), 75% by 15 Dec, 100% by 15 Mar. Sec 44AD/44ADA: 100% by 15 Mar. Interest @ 1% per month (or part of month): 234A = late filing of ITR; 234B = advance tax paid < 90% of assessed tax (from 1 Apr till payment); 234C = deferment of instalments (3 months for Jun/Sep/Dec shortfalls, 1 month for Mar shortfall). No 234C on unexpected capital gains/lottery if paid in remaining instalments.",
    "examTrap": "Levying Sec 234C on a shortfall at 15 June when the assessee already paid 12% (the 12% / 36% safe-harbour tolerance waives 234C for the first two instalments!).",
    "keyCue": "15%(12%)/45%(36%)/75%/100% | >=10k | Senior no-PGBP exempt | 1% p.m. for 234A/B/C."
  }
];
