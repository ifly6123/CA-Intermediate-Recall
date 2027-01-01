/**
 * 24 ICAI-Style CA Intermediate Question Bank items (12 MCQs + 12 Case-Study Descriptive).
 */

export const QUESTION_BANK = [
  {
    "id": "qb-as-1",
    "paper": "as",
    "type": "mcq",
    "difficulty": "Exam-Level",
    "code": "AS 2",
    "title": "Raw Material Write-Down Test",
    "question": "A factory holds raw material costing Rs. 120/kg (Replacement Cost: Rs. 100/kg) to manufacture a finished product costing Rs. 300/unit. If the finished product's NRV is Rs. 340/unit, at what value should the raw material be carried under AS 2?",
    "options": [
      "Rs. 100/kg (Replacement Cost)",
      "Rs. 120/kg (Historical Cost)",
      "Rs. 110/kg (Average of Cost & Replacement)",
      "Rs. 340/unit pro-rata"
    ],
    "answerIndex": 1,
    "explanation": "Under AS 2, raw materials held for production are NOT written down below cost if the finished product in which they will be incorporated is expected to be sold at or above cost (Rs. 340 > Rs. 300). Hence carry at Rs. 120/kg."
  },
  {
    "id": "qb-as-2",
    "paper": "as",
    "type": "mcq",
    "difficulty": "Tricky",
    "code": "AS 16",
    "title": "Specific Borrowing with Idle Fund Income",
    "question": "Alpha Ltd borrowed Rs. 50 lakh @ 10% p.a. specifically for a qualifying factory building on 1 April. It earned Rs. 60,000 interest by temporarily investing idle funds. What borrowing cost should be capitalized for the full year?",
    "options": [
      "Rs. 5,00,000",
      "Rs. 5,60,000",
      "Rs. 4,40,000",
      "Rs. 60,000"
    ],
    "answerIndex": 2,
    "explanation": "Under AS 16, for specific borrowings, capitalizable borrowing cost = Actual borrowing cost incurred (Rs. 5,00,000) LESS income earned on temporary investment of those borrowings (Rs. 60,000) = Rs. 4,40,000."
  },
  {
    "id": "qb-law-1",
    "paper": "law",
    "type": "mcq",
    "difficulty": "Exam-Level",
    "code": "Sec 141(3)(d)",
    "title": "Auditor Relative Shareholding Limit",
    "question": "CA Rhea is proposed as statutory auditor of Zenith Ltd. Her brother holds equity shares in Zenith Ltd with Face Value Rs. 90,000 and Market Value Rs. 1,45,000. Is CA Rhea disqualified u/s 141(3)(d)?",
    "options": [
      "Yes, because Market Value exceeds Rs. 1,00,000",
      "No, because the Rs. 1,00,000 limit is tested on Face Value",
      "Yes, because any relative holding shares causes instant disqualification",
      "No, because a brother is not a 'relative' under Sec 2(77)"
    ],
    "answerIndex": 1,
    "explanation": "Under Rule 10 of Companies (Audit & Auditors) Rules read with Sec 141(3)(d), a relative may hold securities of FACE VALUE up to Rs. 1,00,000. Since Face Value is Rs. 90,000 (<= Rs. 1L), CA Rhea is NOT disqualified."
  },
  {
    "id": "qb-law-2",
    "paper": "law",
    "type": "mcq",
    "difficulty": "Tricky",
    "code": "Sec 139(8)",
    "title": "Casual Vacancy Due to Auditor Resignation",
    "question": "The statutory auditor of Orbit Ltd (non-government company) resigned on 10 July. The Board appointed a new auditor on 25 July. What additional compliance is mandatory?",
    "options": [
      "No further approval needed; Board appointment is final",
      "Approval of the Central Government within 60 days",
      "Approval of members in a General Meeting within 3 months of Board recommendation",
      "Approval of C&AG within 30 days"
    ],
    "answerIndex": 2,
    "explanation": "Under Section 139(8)(i), a casual vacancy caused by RESIGNATION must be filled by the Board within 30 days AND approved by the company at a General Meeting convened within 3 months of the Board's recommendation."
  },
  {
    "id": "qb-it-1",
    "paper": "it",
    "type": "mcq",
    "difficulty": "Tricky",
    "code": "Sec 87A",
    "title": "New Regime Marginal Relief at Rs. 12.10 Lakh",
    "question": "Mr. Arjun (resident individual, age 32) has total slab-rate taxable income of Rs. 12,10,000 for FY 2025-26 under the default New Tax Regime (Sec 115BAC). What is his total tax payable including 4% cess?",
    "options": [
      "Rs. 63,960",
      "Rs. 10,400",
      "Nil (full Section 87A rebate)",
      "Rs. 10,000"
    ],
    "answerIndex": 1,
    "explanation": "Normal slab tax on Rs. 12,10,000 = Rs. 61,500 (0\u20134L: 0, 4\u20138L: 20k, 8\u201312L: 40k, 12\u201312.1L: 1.5k). Since income exceeds Rs. 12L by only Rs. 10,000, marginal relief u/s 87A caps tax before cess at Rs. 10,000. Add 4% cess (Rs. 400) = Rs. 10,400."
  },
  {
    "id": "qb-it-2",
    "paper": "it",
    "type": "mcq",
    "difficulty": "Foundation",
    "code": "Sec 194J",
    "title": "TDS on Technical Services vs. Professional Services",
    "question": "ABC Pvt Ltd pays Rs. 1,50,000 to TechSolve LLP purely for Fees for Technical Services (not professional services). What is the applicable TDS rate u/s 194J?",
    "options": [
      "1%",
      "2%",
      "5%",
      "10%"
    ],
    "answerIndex": 1,
    "explanation": "Under Section 194J(1), Fees for Technical Services (not being professional services) attract TDS at 2% (whereas professional services attract 10%)."
  },
  {
    "id": "qb-gst-1",
    "paper": "gst",
    "type": "mcq",
    "difficulty": "Exam-Level",
    "code": "Sec 16(4) CGST",
    "title": "ITC Cut-Off Date for a Debit Note",
    "question": "An original tax invoice was issued on 15 Feb 2025 (FY 2024-25). A Debit Note for price revision against that invoice was issued on 20 May 2025 (FY 2025-26). Assuming Annual Returns are filed on 31 Dec, what is the last date to claim ITC on the Debit Note?",
    "options": [
      "30th November 2025",
      "30th November 2026",
      "31st March 2026",
      "31st December 2025"
    ],
    "answerIndex": 1,
    "explanation": "Under amended Section 16(4), a Debit Note is delinked from the original invoice. Since the Debit Note was issued in FY 2025-26, ITC can be claimed up to the earlier of 30th November 2026 or the Annual Return date for FY 2025-26."
  },
  {
    "id": "qb-gst-2",
    "paper": "gst",
    "type": "mcq",
    "difficulty": "Tricky",
    "code": "Sec 17(5) CGST",
    "title": "Blocked Credit on Employee Transport Bus",
    "question": "A manufacturing company buys a 22-seater bus (including driver) to transport factory workers to and from work. Is ITC available on the purchase of this bus?",
    "options": [
      "No, all passenger motor vehicles are blocked u/s 17(5)(a)",
      "Yes, because seating capacity exceeds 13 persons (including driver)",
      "Only 50% ITC is available",
      "Only if the company is in the passenger transport business"
    ],
    "answerIndex": 1,
    "explanation": "Section 17(5)(a) blocks ITC ONLY on passenger motor vehicles having approved seating capacity of NOT MORE THAN 13 persons (including driver). A 22-seater bus is completely outside the block \u2014 100% ITC is allowed."
  },
  {
    "id": "qb-cost-1",
    "paper": "cost",
    "type": "mcq",
    "difficulty": "Foundation",
    "code": "Marginal Costing",
    "title": "Margin of Safety from Profit & P/V Ratio",
    "question": "A company earns a profit of Rs. 1,20,000 with a P/V Ratio of 40% and Fixed Costs of Rs. 2,00,000. What is its Margin of Safety (in Rs.)?",
    "options": [
      "Rs. 3,00,000",
      "Rs. 5,00,000",
      "Rs. 8,00,000",
      "Rs. 4,80,000"
    ],
    "answerIndex": 0,
    "explanation": "Margin of Safety (Value) = Profit / P/V Ratio = Rs. 1,20,000 / 0.40 = Rs. 3,00,000. (BEP = Rs. 2,00,000 / 0.40 = Rs. 5,00,000; Total Sales = Rs. 8,00,000.)"
  },
  {
    "id": "qb-cost-2",
    "paper": "cost",
    "type": "mcq",
    "difficulty": "Exam-Level",
    "code": "Halsey vs Rowan",
    "title": "Halsey vs. Rowan Comparison",
    "question": "Standard time for a job is 10 hours. A worker completes it in 7 hours (3 hours saved). Which incentive plan gives higher total earnings to the worker?",
    "options": [
      "Halsey Plan (50%)",
      "Rowan Plan",
      "Both give identical earnings",
      "Cannot be determined without wage rate"
    ],
    "answerIndex": 1,
    "explanation": "Time saved is 30% of Standard Time (< 50%). Under Halsey, bonus = 50% of 3h = 1.5h wages. Under Rowan, bonus = (7/10) x 3h = 2.1h wages. Whenever time saved is < 50% of standard time, Rowan ALWAYS pays more."
  },
  {
    "id": "qb-audit-1",
    "paper": "audit",
    "type": "mcq",
    "difficulty": "Exam-Level",
    "code": "SA 705",
    "title": "Selecting the Right Modified Opinion",
    "question": "Due to a fire at the client's warehouse, accounting records for 75% of revenue and inventory were destroyed and no alternative audit evidence exists. Which opinion must the auditor express under SA 705?",
    "options": [
      "Qualified Opinion",
      "Adverse Opinion",
      "Disclaimer of Opinion",
      "Unmodified Opinion with Emphasis of Matter"
    ],
    "answerIndex": 2,
    "explanation": "Inability to obtain sufficient appropriate audit evidence (scope limitation) whose possible effects are BOTH material AND pervasive (75% of revenue & inventory) requires a Disclaimer of Opinion under SA 705."
  },
  {
    "id": "qb-audit-2",
    "paper": "audit",
    "type": "mcq",
    "difficulty": "Foundation",
    "code": "SA 230",
    "title": "Audit File Assembly & Retention",
    "question": "Under SA 230 and SQC 1, what are the standard timelines for (a) completing final audit file assembly and (b) minimum retention period?",
    "options": [
      "30 days assembly; 5 years retention",
      "60 days assembly; 7 years retention",
      "90 days assembly; 8 years retention",
      "45 days assembly; 10 years retention"
    ],
    "answerIndex": 1,
    "explanation": "SA 230 specifies an ordinary time limit of not more than 60 days after the date of the auditor's report for final audit file assembly, and SQC 1 prescribes a minimum retention period of 7 years."
  },
  {
    "id": "qb-desc-as-1",
    "paper": "as",
    "type": "descriptive",
    "difficulty": "Exam-Level",
    "code": "AS 22",
    "title": "DTA Recognition on Carry-Forward Tax Losses",
    "question": "Nova Ltd incurred heavy losses for 3 consecutive years and has Rs. 40 lakh of carry-forward business losses under Income-tax Law. Management expects the industry to rebound next year based on general market optimism and wants to recognize a Deferred Tax Asset (DTA). Advise under AS 22.",
    "modelAnswer": {
      "provision": "Under AS 22 (Accounting for Taxes on Income), where an enterprise has unabsorbed depreciation or carry-forward of losses under tax laws, a DTA should be recognized ONLY to the extent that there is VIRTUAL CERTAINTY supported by convincing evidence that sufficient future taxable income will be available.",
      "analysis": "Virtual certainty is a matter of convincing objective evidence (such as binding sales contracts or assured profitable orders), NOT general market optimism or mere projections. Since Nova Ltd has 3 years of consecutive losses and only general optimism, the virtual certainty test fails.",
      "conclusion": "Nova Ltd MUST NOT recognize the DTA on Rs. 40 lakh carry-forward losses in the current year. It should reassess unrecognized DTA at each subsequent Balance Sheet date."
    }
  },
  {
    "id": "qb-desc-as-2",
    "paper": "as",
    "type": "descriptive",
    "difficulty": "Tricky",
    "code": "AS 26",
    "title": "Reinstating Prior Research Phase Costs",
    "question": "MedTech Ltd spent Rs. 15 lakh on drug research in Year 1 (expensed to P&L). In Year 2, the drug met all 6 development criteria under AS 26 and Rs. 25 lakh more was spent. Management wants to capitalize Rs. 40 lakh (15L + 25L). Comment.",
    "modelAnswer": {
      "provision": "Under AS 26 (Intangible Assets), expenditure incurred during the Research Phase must be expensed when incurred. Furthermore, expenditure on an intangible item initially recognized as an expense in previous financial statements CANNOT be recognized as part of the cost of an intangible asset at a later date.",
      "analysis": "The Rs. 15 lakh incurred in Year 1 during the Research Phase was rightly expensed and can never be reinstated. Only the Rs. 25 lakh incurred in Year 2 AFTER all 6 development-phase criteria were satisfied qualifies for capitalization.",
      "conclusion": "Capitalize Rs. 25 lakh as an Intangible Asset; Rs. 15 lakh from Year 1 cannot be capitalized."
    }
  },
  {
    "id": "qb-desc-law-1",
    "paper": "law",
    "type": "descriptive",
    "difficulty": "Exam-Level",
    "code": "Sec 42",
    "title": "Private Placement Refund & Interest Calculation",
    "question": "Delta Ltd received Rs. 80 lakh via private placement on 1 April. Due to board disputes, shares were not allotted within 60 days (by 31 May), and money was finally refunded on 25 June. Examine the legal consequences under Section 42.",
    "modelAnswer": {
      "provision": "Under Section 42(6) of the Companies Act, 2013, a company must allot securities within 60 days of receipt of application money. If it fails to allot within 60 days, it must repay the money within 15 days from the expiry of the 60th day. Failing repayment within those 15 days, the company is liable to pay interest @ 12% p.a. from the expiry of the 60th day.",
      "analysis": "60 days from 1 April expired on 31 May. The 15-day interest-free refund window expired on 15 June. Because Delta Ltd refunded on 25 June (after 15 June), it breached the 15-day grace window.",
      "conclusion": "Delta Ltd must pay interest @ 12% p.a. on Rs. 80 lakh starting from the 61st day (1 June) up to 25 June (NOT just from 16 June), plus face penalty exposure u/s 42(10)."
    }
  },
  {
    "id": "qb-desc-law-2",
    "paper": "law",
    "type": "descriptive",
    "difficulty": "Exam-Level",
    "code": "Sec 135",
    "title": "CSR Committee Exemption & Unspent Ongoing Project",
    "question": "Kiran Pvt Ltd had Net Profit of Rs. 6 Cr in FY 2025-26. Its 2% CSR obligation for FY 2026-27 is Rs. 42 lakh, of which Rs. 12 lakh remains unspent on 31 March 2027 toward an ongoing school-building project. Advise on (a) CSR Committee requirement and (b) unspent Rs. 12 lakh.",
    "modelAnswer": {
      "provision": "Under Section 135(9), where the CSR amount required to be spent does not exceed Rs. 50 lakh, forming a CSR Committee is NOT mandatory and the Board discharges its functions. Under Section 135(6), unspent CSR relating to an ongoing project must be transferred to a special 'Unspent CSR Account' within 30 days from the end of the FY.",
      "analysis": "(a) Since Rs. 42 lakh <= Rs. 50 lakh, Kiran Pvt Ltd does not need a separate CSR Committee. (b) Since Rs. 12 lakh pertains to an ongoing project, it must be transferred to the Unspent CSR Account by 30 April 2027 and spent within 3 succeeding FYs.",
      "conclusion": "No CSR Committee required; transfer Rs. 12 lakh to Unspent CSR Account by 30 April 2027 (if still unspent after 3 FYs, transfer to a Schedule VII fund within 30 days)."
    }
  },
  {
    "id": "qb-desc-it-1",
    "paper": "it",
    "type": "descriptive",
    "difficulty": "Exam-Level",
    "code": "Sec 6(1A)",
    "title": "Deemed Resident Status of an Indian Citizen",
    "question": "Mr. Vikram, an Indian citizen, lives in Dubai (no personal income tax) and stayed in India for only 45 days during the FY. He earned Rs. 18 lakh from business controlled from India and Rs. 25 lakh from Dubai consultancy. Determine his residential status and taxable income in India.",
    "modelAnswer": {
      "provision": "Under Section 6(1A), an Indian citizen having total income (other than income from foreign sources) exceeding Rs. 15 lakh during the PY is DEEMED to be a Resident in India if he is not liable to tax in any other country by reason of domicile/residence. Under Section 6(6)(d), such a Deemed Resident is ALWAYS treated as RNOR.",
      "analysis": "Mr. Vikram does not satisfy basic conditions u/s 6(1) (only 45 days). However, he is an Indian citizen, not liable to tax in Dubai, and his Indian-source income (Rs. 18 lakh) exceeds Rs. 15 lakh -> Deemed Resident u/s 6(1A) -> RNOR.",
      "conclusion": "Status: Resident but Not Ordinarily Resident (RNOR). Taxable income in India = Rs. 18 lakh (Dubai consultancy of Rs. 25 lakh is NOT taxable in India since he is RNOR)."
    }
  },
  {
    "id": "qb-desc-it-2",
    "paper": "it",
    "type": "descriptive",
    "difficulty": "Tricky",
    "code": "Sec 24(b) & 115BAC",
    "title": "Self-Occupied vs. Let-Out Home Loan Interest under Default Regime",
    "question": "Ms. Priya owns two houses: House A (self-occupied, home loan interest Rs. 1,80,000) and House B (let out, NAV Rs. 3,00,000, home loan interest Rs. 2,40,000). Compute her Income from House Property under the default New Tax Regime (Sec 115BAC).",
    "modelAnswer": {
      "provision": "Under Section 115BAC (New Tax Regime), interest deduction u/s 24(b) is COMPLETELY DISALLOWED for Self-Occupied property, whereas full interest u/s 24(b) + 30% standard deduction u/s 24(a) are allowed for Let-Out property.",
      "analysis": "House A (Self-Occupied): NAV = Nil; Sec 24(b) interest = Nil under 115BAC -> Income = Rs. 0. House B (Let-Out): NAV Rs. 3,00,000 less 30% std ded u/s 24(a) (Rs. 90,000) less Sec 24(b) interest (Rs. 2,40,000) = Loss of Rs. (30,000). Note: Under 115BAC, HP loss cannot be set off against other heads.",
      "conclusion": "Net House Property result under 115BAC = Loss of Rs. 30,000 (carried forward up to 8 AYs to set off against future HP income; Rs. 1,80,000 interest on House A is lost)."
    }
  },
  {
    "id": "qb-desc-gst-1",
    "paper": "gst",
    "type": "descriptive",
    "difficulty": "Exam-Level",
    "code": "Sec 49 & Rule 88A",
    "title": "Optimal ITC Utilization to Minimize Cash Outflow",
    "question": "A registered trader in Kolkata has Output GST liability: IGST Rs. 40,000, CGST Rs. 60,000, SGST Rs. 60,000. Available ITC balances: IGST Rs. 90,000, CGST Rs. 40,000, SGST Rs. 20,000. Compute the minimum net GST payable in cash under Rule 88A.",
    "modelAnswer": {
      "provision": "Under Section 49A read with Rule 88A, IGST credit MUST be exhausted completely first \u2014 against IGST, then against CGST and/or SGST in ANY order and proportion. CGST and SGST cannot cross-utilize.",
      "analysis": "1) Use Rs. 40,000 IGST credit to pay IGST liability (remaining IGST credit = Rs. 50,000). 2) Remaining liabilities before CGST/SGST credit: CGST Rs. 60k (have 40k credit -> 20k shortfall) and SGST Rs. 60k (have 20k credit -> 40k shortfall). 3) Allocate remaining Rs. 50,000 IGST credit optimally: Rs. 20,000 to CGST and Rs. 30,000 to SGST (or any split \u2014 here total shortfall is 60k vs 50k IGST credit -> net cash Rs. 10,000).",
      "conclusion": "Minimum net cash payable = Rs. 10,000 (in SGST if Rs. 20k IGST goes to CGST & Rs. 30k to SGST; zero IGST & CGST cash)."
    }
  },
  {
    "id": "qb-desc-gst-2",
    "paper": "gst",
    "type": "descriptive",
    "difficulty": "Tricky",
    "code": "Sec 16(2) & Rule 37",
    "title": "180-Day Supplier Non-Payment & Subsequent Re-Availment",
    "question": "Zen Traders claimed Rs. 36,000 ITC on an invoice dated 10 Jan 2026. Due to a quality dispute, Zen paid the supplier only on 15 Jan 2027 (after 180 days AND after 30 Nov 2026). Explain the ITC reversal and whether Zen can re-avail ITC on 15 Jan 2027.",
    "modelAnswer": {
      "provision": "Under the 2nd Proviso to Section 16(2) read with Rule 37, if a recipient fails to pay the supplier (value + tax) within 180 days from the invoice date, ITC availed must be reversed along with interest u/s 50. Under the 3rd Proviso, the recipient is entitled to re-avail the credit upon making payment, and Section 16(4) time limit does NOT apply to re-availment.",
      "analysis": "180 days from 10 Jan 2026 expired on 9 July 2026. Zen had to reverse Rs. 36,000 ITC in GSTR-3B with 18% interest. When Zen pays on 15 Jan 2027, even though 30 Nov 2026 has passed, re-availment is NOT hit by Sec 16(4).",
      "conclusion": "Zen Traders must reverse Rs. 36,000 + interest after 180 days, and CAN legally re-avail the full Rs. 36,000 ITC in Jan 2027 upon actual payment."
    }
  },
  {
    "id": "qb-desc-cost-1",
    "paper": "cost",
    "type": "descriptive",
    "difficulty": "Exam-Level",
    "code": "Joint Products",
    "title": "Sell at Split-Off vs. Process Further Decision",
    "question": "Product X emerges from a joint process (apportioned joint cost Rs. 1,50,000). It can be sold at split-off for Rs. 2,00,000 OR processed further at an additional cost of Rs. 45,000 to sell for Rs. 2,60,000. Should Product X be processed further?",
    "modelAnswer": {
      "provision": "In joint-product further-processing decisions, joint costs incurred prior to the split-off point are SUNK costs and irrelevant. Process further only if Incremental Revenue exceeds Incremental Further Processing Cost.",
      "analysis": "Incremental Revenue = Rs. 2,60,000 - Rs. 2,00,000 = Rs. 60,000. Incremental Further Processing Cost = Rs. 45,000. Net Incremental Benefit = Rs. 60,000 - Rs. 45,000 = +Rs. 15,000. (Apportioned joint cost of Rs. 1,50,000 is ignored.)",
      "conclusion": "YES \u2014 process Product X further, as it increases overall company profit by Rs. 15,000."
    }
  },
  {
    "id": "qb-desc-cost-2",
    "paper": "cost",
    "type": "descriptive",
    "difficulty": "Exam-Level",
    "code": "Marginal Costing",
    "title": "Key Factor Product Mix Ranking",
    "question": "Machine hours are limited to 4,000 hrs. Product A yields Rs. 60 contribution/unit (needs 3 machine hrs/unit); Product B yields Rs. 50 contribution/unit (needs 2 machine hrs/unit). Which product should be prioritized first?",
    "modelAnswer": {
      "provision": "When a single Key Factor (limiting resource) restricts production, products must be ranked in descending order of Contribution per unit of Key Factor, not contribution per unit.",
      "analysis": "Product A: Rs. 60 / 3 hrs = Rs. 20 per machine hour. Product B: Rs. 50 / 2 hrs = Rs. 25 per machine hour.",
      "conclusion": "Prioritize Product B first (Rs. 25/hr vs. Rs. 20/hr) up to its maximum market demand, then allocate remaining machine hours to Product A."
    }
  },
  {
    "id": "qb-desc-audit-1",
    "paper": "audit",
    "type": "descriptive",
    "difficulty": "Exam-Level",
    "code": "SA 505",
    "title": "Management Refusal to Send Debtor Confirmation",
    "question": "During the audit of Apex Ltd, management asks the auditor NOT to send an external confirmation request to a major debtor (20% of receivables), claiming an ongoing commercial dispute might worsen. How should the auditor proceed under SA 505?",
    "modelAnswer": {
      "provision": "Under SA 505 (External Confirmations), if management refuses to allow a confirmation request, the auditor must: (1) Inquire as to management's reasons and seek audit evidence as to their validity/reasonableness, (2) Evaluate implications on assessment of RoMM (including fraud risk) and NTE of other procedures, and (3) Perform alternative audit procedures (e.g., subsequent cash receipts, shipping documents).",
      "analysis": "A claimed commercial dispute may be valid OR could conceal fictitious receivables. The auditor cannot accept management's word alone\u2014they must inspect correspondence/dispute records and verify subsequent collections.",
      "conclusion": "If refusal is unreasonable OR alternative procedures fail to provide SAAE, communicate with TCWG (SA 260) and determine the impact on the Auditor's Opinion (Qualified/Disclaimer u/s SA 705)."
    }
  },
  {
    "id": "qb-desc-audit-2",
    "paper": "audit",
    "type": "descriptive",
    "difficulty": "Tricky",
    "code": "SA 240 & Sec 143(12)",
    "title": "Fraud Discovered by Auditor Below vs. Above Rs. 1 Crore",
    "question": "During an audit, you uncover an employee payroll fraud of Rs. 45 lakh involving officers of the company. Management asks you to keep it internal since it's under Rs. 1 crore. State your reporting duties under Section 143(12) and SA 240.",
    "modelAnswer": {
      "provision": "Under Section 143(12) read with Rule 13 of Companies (Audit & Auditors) Rules, frauds involving < Rs. 1 Crore must be reported by the auditor to the Audit Committee (or Board, if no Audit Committee) within 2 days of knowledge, specifying nature, approximate amount, and parties involved. Frauds >= Rs. 1 Crore must additionally be reported to the Central Government (Form ADT-4).",
      "analysis": "Although Rs. 45 lakh is below Rs. 1 Crore (so no Central Government ADT-4 filing is triggered), the auditor CANNOT keep it quiet with operational management \u2014 statutory reporting to the Audit Committee/Board within 2 days and disclosure in the Board's Report (and CARO 2020 Clause xi) are mandatory.",
      "conclusion": "Report to the Audit Committee/Board within 2 days, reassess fraud risk & management integrity under SA 240, and report under CARO 2020."
    }
  }
];
