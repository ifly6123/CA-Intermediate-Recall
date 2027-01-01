/**
 * Paper 2: Corporate & Other Laws — Deep Flashcards.
 * Drop-in modular deck file: replace or append cards here to scale to 75+ cards per paper.
 */

export const P2_LAW_CARDS = [
  {
    "id": "law-2-68",
    "paper": "law",
    "code": "Sec 2(68)",
    "topic": "Private Company & Small Company Limits",
    "front": "State the 3 Articles restrictions of a Private Company u/s 2(68) and the thresholds for a Small Company u/s 2(85).",
    "provision": "Private Co Articles must: (1) restrict share transfer, (2) limit members to 200 (except OPC), and (3) prohibit public invitation for securities.",
    "deepDive": "Member count of 200 excludes present employees and past employees who were members during employment and continue to be members; joint holders count as 1 member. Small Company u/s 2(85): Non-public company with Paid-up Share Capital <= Rs. 4 Cr AND Turnover <= Rs. 40 Cr. Exclusions: Holding/Subsidiary company, Section 8 company, or body corporate governed by Special Act.",
    "examTrap": "Forgetting that a Holding or Subsidiary company can NEVER be a Small Company even if its capital and turnover are below Rs. 4 Cr / Rs. 40 Cr.",
    "keyCue": "Private: Transfer + 200 (excl. employees) + No public offer | Small: <=4 Cr PUC & <=40 Cr TO (no Holding/Sub/Sec 8)."
  },
  {
    "id": "law-42",
    "paper": "law",
    "code": "Sec 42",
    "topic": "Private Placement of Securities",
    "front": "State the offer limits, allotment deadline, refund penalty, and bank-account rules under Section 42.",
    "provision": "Private placement can be made only to identified persons via PAS-4 after passing a Special Resolution.",
    "deepDive": "Limit: Max 50 persons in a single offer and max 200 in aggregate in a FY (excludes QIBs and employees under ESOP). Payment: Banking channels only (no cash), parked in a separate scheduled bank account (cannot be utilized until allotment & PAS-3 filed). Allotment: Within 60 days of receipt of application money; else refund within 15 days, failing which 12% p.a. interest from the 61st day. Return of Allotment (Form PAS-3): Within 15 days of allotment. No public advertisement allowed.",
    "examTrap": "Calculating the 12% interest from the 76th day instead of the 61st day \u2014 if refund is delayed beyond 15 days, interest runs retroactively from the expiry of the 60th day!",
    "keyCue": "Max 200/FY | Separate bank a/c | Allot 60d -> Refund 15d -> 12% from 61st day | PAS-3 in 15d."
  },
  {
    "id": "law-73",
    "paper": "law",
    "code": "Sec 73 & 76",
    "topic": "Acceptance of Deposits",
    "front": "Compare Deposit acceptance rules for Members (Sec 73) vs. Public (Sec 76 Eligible Company) including tenure and DRR.",
    "provision": "Only an Eligible Public Company (Net Worth >= Rs. 100 Cr OR Turnover >= Rs. 500 Cr) with SR can accept deposits from the public.",
    "deepDive": "Tenure: Minimum 6 months, Maximum 36 months (Exception: short-term deposits >= 3 months up to 10% of PUC + Free Reserves + Securities Premium). Deposit Repayment Reserve (DRR): Deposit >= 20% of amount maturing in the following FY into a separate scheduled bank account on or before 30th April each year. Limit: Non-eligible public/private companies can accept from members up to 35% of (PUC + FR + SP); IFSC/Start-up private companies (<10 yrs) have 100% / no-cap exemptions subject to conditions.",
    "examTrap": "Confusing Eligible Company thresholds (NW >= 100 Cr OR TO >= 500 Cr) with CSR thresholds (NW >= 500 Cr / TO >= 1,000 Cr / NP >= 5 Cr).",
    "keyCue": "Eligible: 100 Cr NW or 500 Cr TO | Tenure: 6\u201336m | DRR: 20% by 30th April | Member cap: 35%."
  },
  {
    "id": "law-96",
    "paper": "law",
    "code": "Sec 96",
    "topic": "Annual General Meeting (AGM)",
    "front": "State AGM due dates, RoC extension limits, timing/venue rules, and OPC exemption under Section 96.",
    "provision": "Every company (other than an OPC) must hold an AGM every calendar year.",
    "deepDive": "First AGM: Within 9 months from close of first FY (no need to hold in year of incorporation). Subsequent AGMs: Earliest of (a) 6 months from close of FY, (b) 15 months from last AGM, and (c) once per calendar year. RoC may grant extension up to 3 months for special reasons \u2014 NOT allowed for First AGM. Timing: Business hours (9 AM to 6 PM) on any day that is NOT a National Holiday (26 Jan, 15 Aug, 2 Oct). Place: Registered office or within same city/town/village (unlisted companies may hold anywhere in India with prior consent of all members).",
    "examTrap": "Assuming RoC can extend a First AGM or forgetting that the 3 statutory conditions (calendar year, 6 months, 15-month gap) must ALL be satisfied simultaneously.",
    "keyCue": "1st AGM: 9m (no ext) | Later: 6m + 15m gap (RoC ext <= 3m) | 9AM\u20136PM, non-National Holiday."
  },
  {
    "id": "law-103",
    "paper": "law",
    "code": "Sec 103",
    "topic": "Quorum for General Meetings",
    "front": "What is the statutory Quorum for Public vs. Private Companies, and what happens if quorum is absent within 30 minutes?",
    "provision": "Quorum = minimum number of members personally present (proxies do NOT count; authorised reps u/s 112/113 DO count).",
    "deepDive": "Private Company: 2 members personally present. Public Company: 5 members (if total members <= 1,000), 15 members (1,001 to 5,000), 30 members (> 5,000) as on date of meeting. Absence of quorum within half an hour: (a) Requisitioned EGM u/s 100 -> CANCELLED; (b) Any other meeting -> ADJOURNED to same day, time & place next week (at least 3 days' notice if date/time/place changed). At adjourned meeting, if quorum is still absent within 30 minutes, the members present (even 1? No \u2014 minimum 2 unless single member/class) form quorum.",
    "examTrap": "Counting proxies toward quorum or adjourning a requisitioned EGM instead of cancelling it.",
    "keyCue": "Pvt: 2 | Pub: 5 / 15 / 30 (<=1k / <=5k / >5k) | No proxies | Requisitioned EGM cancels if no quorum."
  },
  {
    "id": "law-123",
    "paper": "law",
    "code": "Sec 123 & 124",
    "topic": "Declaration & Unpaid Dividend",
    "front": "State the sources of dividend, 5-day bank deposit rule, 30-day payment rule, and IEPF transfer timeline.",
    "provision": "Dividend can be paid out of Current FY profits (after depreciation), Accumulated undistributed profits (free reserves), or Government-provided money.",
    "deepDive": "Deposit declared dividend (incl. interim) into a separate scheduled bank account within 5 days of declaration. Pay within 30 days of declaration (default = 18% p.a. simple interest + director punishment u/s 127). Unpaid Dividend Account (Sec 124): Transfer unpaid/unclaimed dividend within 7 days after expiry of the 30-day period. If unclaimed for 7 consecutive years from transfer to Unpaid Dividend Account -> transfer both unpaid dividend AND underlying shares to IEPF. Out of Reserves (Rule 3): Rate <= avg of last 3 yrs; max draw <= 10% of (PUC+FR); balance FR >= 15% of PUC.",
    "examTrap": "Confusing the 5-day separate bank deposit rule with the 7-day Unpaid Dividend Account transfer after 30 days.",
    "keyCue": "5d bank deposit | 30d pay (18% penalty) | +7d Unpaid A/c | 7 yrs -> IEPF | Reserves: 3yr avg, 10% draw, 15% floor."
  },
  {
    "id": "law-135",
    "paper": "law",
    "code": "Sec 135",
    "topic": "Corporate Social Responsibility (CSR)",
    "front": "State CSR applicability thresholds, mandatory spend, set-off of excess spend, and treatment of unspent CSR amounts.",
    "provision": "Applies if in the immediately preceding FY: Net Worth >= Rs. 500 Cr OR Turnover >= Rs. 1,000 Cr OR Net Profit >= Rs. 5 Cr.",
    "deepDive": "Minimum spend: >= 2% of average Net Profits (computed u/s 198) of 3 immediately preceding FYs. CSR Committee: >= 3 directors (at least 1 Independent Director); NOT required if annual CSR obligation <= Rs. 50 lakh (Board discharges functions). Unspent CSR: (a) Other than ongoing project -> transfer to Schedule VII fund within 6 months of FY end; (b) Ongoing project -> transfer to Unspent CSR Account within 30 days of FY end, spend within 3 FYs, else transfer to Schedule VII fund within 30 days. Excess spend can be set off over the next 3 succeeding FYs.",
    "examTrap": "Forgetting the Rs. 50 lakh exemption from forming a CSR Committee, or mixing up 30 days (ongoing project) vs. 6 months (non-ongoing) for unspent CSR.",
    "keyCue": "500/1000/5 Cr -> 2% | <=50L no committee | Unspent: 6m (non-ongoing) vs 30d + 3 FYs (ongoing)."
  },
  {
    "id": "law-139",
    "paper": "law",
    "code": "Sec 139",
    "topic": "Appointment & Rotation of Auditors",
    "front": "Compare First Auditor, Subsequent Auditor, Casual Vacancy, and Mandatory Rotation rules for Non-Govt vs. Govt Companies.",
    "provision": "Non-Govt First Auditor: Board within 30 days of incorporation (else members in EGM within 90 days). Govt Co: C&AG within 60 days (Board 30d -> Members 60d).",
    "deepDive": "Subsequent Auditor: Appointed at 1st AGM until conclusion of 6th AGM (5-year term); Form ADT-1 within 15 days. Govt Co subsequent auditor: C&AG within 180 days from start of FY. Casual Vacancy: Board fills within 30 days; if caused by RESIGNATION, also requires member approval at GM within 3 months of Board recommendation. Mandatory Rotation u/s 139(2): Listed cos, unlisted public cos (PUC >= 10 Cr), private cos (PUC >= 50 Cr), or any co with public borrowings >= 50 Cr -> Individual: 1x5 yrs; Firm: 2x5 yrs; 5-year cooling-off.",
    "examTrap": "Treating resignation casual vacancy as Board-only \u2014 resignation ALWAYS requires General Meeting approval within 3 months!",
    "keyCue": "1st: 30d/90d (Govt 60/30/60) | Resignation = GM in 3m | Rotation: 10Cr Pub / 50Cr Pvt / 50Cr Borrowings."
  },
  {
    "id": "law-141",
    "paper": "law",
    "code": "Sec 141(3)",
    "topic": "Auditor Disqualifications & Ceiling",
    "front": "State the financial thresholds u/s 141(3)(d), relative employment bar u/s 141(3)(f), and the 20-company audit ceiling u/s 141(3)(g).",
    "provision": "A person/firm is disqualified if they, their partner, or relative breaches statutory independence limits.",
    "deepDive": "Sec 141(3)(d): (i) Holding security/interest -> Zero tolerance for auditor/partner; Relative may hold up to Rs. 1,00,000 FACE VALUE (60-day corrective window if exceeded); (ii) Indebtedness > Rs. 5,00,000; (iii) Guarantee/security > Rs. 1,00,000. Sec 141(3)(f): Disqualified if relative is a Director or KMP. Sec 141(3)(g): Max 20 company audits per partner (EXCLUDES OPCs, Dormant cos, Small cos, and Private cos with PUC < Rs. 100 Cr).",
    "examTrap": "Testing relative's Rs. 1,00,000 security limit against Market Value instead of FACE VALUE, or counting Small / Pvt (<100 Cr PUC) companies inside the 20-audit ceiling.",
    "keyCue": "Relative: 1L Face Value (60d fix) | Debt <=5L | Guarantee <=1L | 20 ceiling excl. OPC/Dormant/Small/Pvt<100Cr."
  },
  {
    "id": "law-ni-138",
    "paper": "law",
    "code": "Sec 138 NI Act",
    "topic": "Dishonour of Cheque for Insufficiency of Funds",
    "front": "State the mandatory statutory timeline (3 months / 30 days / 15 days / 1 month) to prosecute under Section 138 of the Negotiable Instruments Act.",
    "provision": "Cheque dishonoured for insufficient funds or exceeding arrangement is a criminal offence punishable with imprisonment up to 2 years and/or fine up to twice the cheque amount.",
    "deepDive": "Strict 4-step timeline: (1) Present cheque to bank within 3 months from date of cheque (or validity period, whichever earlier); (2) Payee/Holder sends written demand notice to drawer within 30 days of receiving bank return memo; (3) Drawer fails to pay within 15 days of RECEIPT of notice; (4) Cause of action arises on 16th day \u2014 file complaint before Magistrate within 1 month u/s 142. Cheque must be for legally enforceable debt/liability (not gifts/donations).",
    "examTrap": "Counting the 15-day drawer payment period from the date of SENDING the notice instead of the date of RECEIPT by the drawer.",
    "keyCue": "3m present -> 30d notice -> 15d from RECEIPT -> 1m complaint | Penalty: 2 yrs / 2x amount."
  }
];
