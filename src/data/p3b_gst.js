/**
 * Paper 3B: Goods & Services Tax — Deep Flashcards.
 * Drop-in modular deck file: replace or append cards here to scale to 75+ cards per paper.
 */

export const P3B_GST_CARDS = [
  {
    "id": "gst-7",
    "paper": "gst",
    "code": "Sec 7 & Sch I",
    "topic": "Supply Without Consideration (Schedule I)",
    "front": "What are the 4 activities under Schedule I of the CGST Act that constitute 'Supply' even WITHOUT consideration?",
    "provision": "Normally supply u/s 7(1)(a) requires consideration + course/furtherance of business. Schedule I lists 4 exceptions.",
    "deepDive": "1) Permanent transfer/disposal of business assets where ITC was availed. 2) Supply of goods/services between Related Persons or Distinct Persons (same PAN, different GSTINs) in course of business \u2014 Note: Gifts by employer to employee up to Rs. 50,000/FY are NOT supply. 3) Supply of GOODS (not services) between Principal and Agent (where agent issues/receives invoice in own name). 4) Import of SERVICES from a Related Person / own overseas establishment in course of business.",
    "examTrap": "Treating Principal-Agent supply of SERVICES under Schedule I (Para 3 covers ONLY Goods) or taxing employer gifts <= Rs. 50,000.",
    "keyCue": "PAPA: Permanent asset (ITC taken) | Affiliates/Distinct (>50k gifts) | Principal-Agent (Goods) | Abroad import (Related)."
  },
  {
    "id": "gst-9-3",
    "paper": "gst",
    "code": "Sec 9(3) RCM",
    "topic": "Reverse Charge Mechanism (RCM)",
    "front": "List key notified RCM services u/s 9(3) and state the mandatory Cash Ledger payment rule.",
    "provision": "Under RCM, the RECIPIENT is liable to pay GST directly to the government instead of the supplier.",
    "deepDive": "Key notified services: GTA (if GTA doesn't opt for FCM), Legal services by Advocate/Firm to business entity (turnover above registration threshold), Sponsorship to Body Corporate/Partnership, Director's services to company (non-employee/sitting fees \u2014 NOT salary u/s 192), Renting of residential dwelling to registered person, Security services by non-body corporate to registered person. Crucial Rule: RCM tax MUST be paid via Electronic CASH Ledger (cannot use ITC to pay RCM); once paid in cash, ITC can be claimed in the same month if eligible.",
    "examTrap": "Using Electronic Credit Ledger (ITC) to discharge RCM liability \u2014 RCM can ONLY be paid in cash, then claimed as ITC.",
    "keyCue": "Recipient pays in CASH only (no ITC set-off) -> then claims ITC | GTA, Advocate, Director sitting fees, Sponsorship."
  },
  {
    "id": "gst-10",
    "paper": "gst",
    "code": "Sec 10 CGST",
    "topic": "Composition Levy Scheme",
    "front": "State turnover limits, tax rates, and key restrictions under Section 10(1) (Goods) and Section 10(2A) (Services).",
    "provision": "Simplified quarterly tax payment with lower rates, but NO ITC allowed and NO tax can be collected from customers (issue Bill of Supply).",
    "deepDive": "Sec 10(1) Turnover limit: <= Rs. 1.5 Cr in preceding FY (Rs. 75 lakh for 8 Special Category States: Arunachal, Manipur, Meghalaya, Mizoram, Nagaland, Sikkim, Tripura, Uttarakhand). Rates (CGST+SGST): Manufacturers 1% (0.5%+0.5%), Restaurants 5% (2.5%+2.5%), Traders 1% (on TAXABLE turnover only). Marginal services allowed up to higher of 10% of state turnover or Rs. 5 lakh. Sec 10(2A) Service Providers: Turnover <= Rs. 50 lakh -> 6% (3%+3%). Disqualified: Inter-state outward supplies, exempt goods, ice cream/pan masala/tobacco manufacturers, ECO supplies where TCS u/s 52 applies.",
    "examTrap": "Applying 1% on TOTAL turnover (including exempt supplies) for Traders \u2014 Manufacturers pay 1% on total turnover, whereas Traders pay 1% ONLY on TAXABLE turnover!",
    "keyCue": "1.5Cr (75L SCS): Mfg 1%, Rest 5%, Trader 1% (taxable only) | 10(2A): 50L @ 6% | No ITC, no inter-state outward."
  },
  {
    "id": "gst-12-13",
    "paper": "gst",
    "code": "Sec 12 & 13",
    "topic": "Time of Supply (Goods vs. Services)",
    "front": "Compare Time of Supply under Forward Charge and Reverse Charge for Goods (Sec 12) vs. Services (Sec 13).",
    "provision": "Time of Supply determines the exact month in which GST liability arises.",
    "deepDive": "Goods (FCM u/s 12(2) + Notif 66/2017): Earlier of Date of Invoice OR Last Date to issue invoice u/s 31 (advance received for goods is NOT taxed!). Services (FCM u/s 13(2)): If invoice issued within 30 days -> earlier of Invoice or Payment; else earlier of Provision of Service or Payment. RCM Goods u/s 12(3): Earliest of (a) Receipt of goods, (b) Payment, (c) 31st day from supplier's invoice. RCM Services u/s 13(3): Earlier of (a) Payment OR (b) 61st day from supplier's invoice.",
    "examTrap": "Taxing advances received for supply of GOODS under FCM (exempt via Notif 66/2017) or using 31 days instead of 61 days for RCM Services.",
    "keyCue": "Goods FCM: Inv/Last date (no advance) | Svc FCM: 30d rule | RCM: Goods 31st day, Services 61st day."
  },
  {
    "id": "gst-15",
    "paper": "gst",
    "code": "Sec 15 CGST",
    "topic": "Value of Supply (Inclusions & Discounts)",
    "front": "What must be included in Transaction Value u/s 15(2), and when are Pre-Supply vs. Post-Supply Discounts excluded u/s 15(3)?",
    "provision": "Value = Transaction Value (price actually paid/payable) when supplier & recipient are unrelated and price is sole consideration.",
    "deepDive": "Mandatory Inclusions u/s 15(2): (a) All taxes/duties/cesses OTHER than GST (e.g., municipal tax; TCS under Income Tax is NOT included), (b) Supplier's obligations paid by recipient, (c) Incidental expenses (packing, commission, freight up to delivery), (d) Interest/late fee/penalty for delayed payment (taxable on receipt), (e) Non-government subsidies directly linked to price (Central/State Govt subsidies EXCLUDED). Discounts u/s 15(3): Pre-supply excluded if shown on invoice. Post-supply excluded ONLY if: (i) agreed before/at time of supply, (ii) linked to specific invoices, AND (iii) recipient reverses proportionate ITC.",
    "examTrap": "Including Central/State Government subsidies or Income-tax TCS in GST taxable value \u2014 both are EXCLUDED!",
    "keyCue": "Include: Non-GST taxes, incidental, late interest, private subsidy | Exclude: Govt subsidy, IT TCS, agreed discounts."
  },
  {
    "id": "gst-16-2",
    "paper": "gst",
    "code": "Sec 16(2) CGST",
    "topic": "Conditions for Availing ITC & 180-Day Rule",
    "front": "State all statutory conditions to claim ITC u/s 16(2) and the consequence of unpaid invoices beyond 180 days.",
    "provision": "No registered person can claim ITC unless ALL conditions u/s 16(2) are cumulatively fulfilled.",
    "deepDive": "(a) Possession of tax invoice/debit note, (aa) Details furnished by supplier in GSTR-1 and communicated in recipient's GSTR-2B, (b) Receipt of goods/services (incl. 'Bill to Ship to' model), (ba) ITC not restricted in GSTR-2B u/s 38, (c) Tax actually paid to government by supplier (Rule 37A reversal if supplier misses GSTR-3B by 30 Sep next FY), (d) Return u/s 39 filed. 2nd Proviso / Rule 37: Pay supplier (value + tax) within 180 days of invoice date, else reverse ITC with 18% interest; re-avail anytime upon actual payment (not applicable to RCM or Schedule I supplies).",
    "examTrap": "Applying the 180-day payment reversal rule to RCM or Schedule I supplies (no consideration), or forgetting that re-availing ITC after payment has NO Sec 16(4) time limit.",
    "keyCue": "Invoice + GSTR-2B + Receipt + Tax Paid + Return + Pay within 180d (re-avail anytime, no 16(4) cap)."
  },
  {
    "id": "gst-16-4",
    "paper": "gst",
    "code": "Sec 16(4) CGST",
    "topic": "Statutory Cut-off Date for ITC",
    "front": "What is the time limit to avail ITC on an Invoice vs. a Debit Note under Section 16(4)?",
    "provision": "ITC cannot be claimed after the EARLIER of: (1) 30th November following the end of the relevant FY, OR (2) date of filing the relevant Annual Return.",
    "deepDive": "Crucial Distinction for Debit Notes: The financial year for a Debit Note is the FY in which the DEBIT NOTE is issued \u2014 completely delinked from the original invoice's FY! Example: Original invoice dated 10-02-2025 (FY 24-25), Debit Note issued on 15-05-2025 (FY 25-26) -> ITC on the Debit Note can be claimed up to 30th November 2026 (or Annual Return for FY 25-26, whichever earlier).",
    "examTrap": "Linking a Debit Note's ITC cut-off to the original invoice's financial year \u2014 Finance Act amendment completely delinked Debit Notes from original invoices!",
    "keyCue": "Earlier of 30 Nov next FY or Annual Return | Debit Note follows its OWN issue FY."
  },
  {
    "id": "gst-17-5",
    "paper": "gst",
    "code": "Sec 17(5) CGST",
    "topic": "Blocked Input Tax Credits",
    "front": "Summarize the major Blocked Credits u/s 17(5) along with their key exam exceptions.",
    "provision": "Notwithstanding Section 16(1), ITC is strictly disallowed on specified goods/services under Section 17(5).",
    "deepDive": "1) Motor vehicles for passenger transport (seating <= 13 incl. driver): BLOCKED, EXCEPT if used for further supply, passenger transport, or driving training. (Goods transport vehicles & >13 seat buses -> ITC ALLOWED.) 2) Food & beverages, outdoor catering, beauty/health/cosmetic/life & health insurance: BLOCKED, EXCEPT same line of business / composite-mixed supply OR statutorily obligatory for employer under any law. 3) Club/health/fitness memberships & employee travel benefits (LTC): BLOCKED. 4) Works contract / construction of immovable property on own account (except Plant & Machinery). 5) Goods lost, stolen, destroyed, written off, or given as gifts/free samples; CSR expenditure u/s 17(5)(fa).",
    "examTrap": "Blocking ITC on a 20-seater employee bus or a delivery truck \u2014 only passenger vehicles with seating capacity <= 13 are blocked!",
    "keyCue": "Blocked: <=13 seat cars, F&B/catering (unless law/same line), clubs, immovable prop (not P&M), lost/gifts/CSR."
  },
  {
    "id": "gst-49-88a",
    "paper": "gst",
    "code": "Sec 49 & Rule 88A",
    "topic": "Order of ITC Utilization",
    "front": "State the mandatory sequence of utilizing IGST, CGST, and SGST credits and the optimal set-off strategy in exams.",
    "provision": "Section 49A + Rule 88A mandate exhausting IGST credit COMPLETELY before touching CGST or SGST credits.",
    "deepDive": "Step 1: Use IGST credit against IGST liability first. Step 2: Use remaining IGST credit against CGST and/or SGST in ANY order and ANY proportion (to minimize cash outflow!). Step 3: Only after IGST credit = 0, use CGST credit against CGST, then IGST. Step 4: Use SGST credit against SGST, then IGST. Prohibition: CGST credit can NEVER pay SGST, and SGST credit can NEVER pay CGST.",
    "examTrap": "Leaving IGST credit unutilized while using CGST/SGST credit, or splitting IGST 50:50 blindly instead of allocating it to whichever of CGST/SGST has a cash shortfall.",
    "keyCue": "Zero out IGST first (IGST -> CGST/SGST any ratio to minimize cash) | CGST <-> SGST strictly barred."
  },
  {
    "id": "gst-due-dates",
    "paper": "gst",
    "code": "GSTR-1/3B & Sec 50",
    "topic": "Return Due Dates, Late Fees & Interest",
    "front": "State Monthly vs. QRMP due dates for GSTR-1, GSTR-3B, and PMT-06, plus Section 50 interest rules.",
    "provision": "GSTR-1 reports outward supplies; GSTR-3B is the summary return for tax payment; GSTR-2B is the auto-drafted static ITC statement.",
    "deepDive": "Monthly: GSTR-1 = 11th of next month; GSTR-3B = 20th of next month. QRMP (turnover <= Rs. 5 Cr): IFF (optional M1/M2 B2B) & Quarterly GSTR-1 = 13th; Quarterly GSTR-3B = 22nd (Cat X states) or 24th (Cat Y states) of month after quarter; PMT-06 monthly tax payment (Fixed Sum 35% or Self-Assessment) = 25th of M1/M2. Interest u/s 50: 18% p.a. on NET cash tax paid after due date (not gross tax); 18% p.a. on ITC ONLY if wrongly availed AND utilised.",
    "examTrap": "Computing Section 50 interest on gross output tax before ITC or charging interest when ITC was wrongly availed in Electronic Credit Ledger but NEVER utilised.",
    "keyCue": "Monthly: 11th / 20th | QRMP: 13th / 22nd-24th / PMT-06 25th | Sec 50: 18% on net cash & availed+utilised ITC."
  }
];
