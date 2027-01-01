/**
 * Paper 1: Advanced Accounting — Deep Flashcards.
 * Drop-in modular deck file: replace or append cards here to scale to 75+ cards per paper.
 */

export const P1_AS_CARDS = [
  {
    "id": "as-2",
    "paper": "as",
    "code": "AS 2",
    "topic": "Valuation of Inventories",
    "front": "How are inventories, raw materials, and fixed production overheads valued under AS 2?",
    "provision": "Inventories are valued at the LOWER of Cost and Net Realisable Value (NRV) on an item-by-item basis.",
    "deepDive": "Cost = Purchase cost + Conversion cost + Costs to bring inventory to present location/condition. Fixed production overheads are allocated on NORMAL capacity (unallocated overheads expensed; abnormal waste, storage unless necessary for production, admin & selling costs excluded). Raw materials are NOT written down below cost if the finished product will be sold at or above cost; otherwise value RM at Replacement Cost.",
    "examTrap": "Students often allocate fixed overheads on actual production even when actual < normal capacity \u2014 always use NORMAL capacity unless actual > normal.",
    "keyCue": "Lower of Cost or NRV | Fixed OH on Normal Capacity | RM at Replacement Cost only if FG sells below cost."
  },
  {
    "id": "as-9",
    "paper": "as",
    "code": "AS 9",
    "topic": "Revenue Recognition",
    "front": "When is revenue recognized for (a) Sale of Goods, (b) Rendering of Services, and (c) Interest, Royalties & Dividends under AS 9?",
    "provision": "Revenue is recognized only when no significant uncertainty exists regarding measurability and ultimate collectability.",
    "deepDive": "(a) Goods: Transfer of property/significant risks & rewards + no effective control retained. (b) Services: Proportionate Completion Method or Completed Service Contract Method. (c) Interest: Time-proportion basis; Royalties: Accrual basis per agreement; Dividends: When right to receive payment is established (declaration date). If collectability becomes uncertain AFTER recognition, create a provision \u2014 do NOT reverse revenue.",
    "examTrap": "Reversing revenue when a debtor becomes doubtful later. AS 9 requires a separate bad-debt provision instead of reversing originally recognized revenue.",
    "keyCue": "Goods: Risks & rewards | Services: PCM/CSCM | Uncertainty later = Provision, not revenue reversal."
  },
  {
    "id": "as-10",
    "paper": "as",
    "code": "AS 10",
    "topic": "Property, Plant & Equipment (PPE)",
    "front": "State PPE recognition criteria, treatment of spare parts, decommissioning costs, and revaluation gains/losses under AS 10.",
    "provision": "Recognize PPE if (1) probable future economic benefits and (2) cost can be measured reliably. Subsequent measurement: Cost Model or Revaluation Model (applied to entire class).",
    "deepDive": "Cost includes purchase price (net of trade discounts/refundable taxes), directly attributable site/installation costs, and PV of initial estimate of dismantling/restoration costs. Stand-by/servicing equipment meeting PPE definition is capitalized. Revaluation surplus -> Revaluation Reserve (unless reversing prior P&L loss); Revaluation decrease -> P&L (unless offsetting prior Revaluation Reserve of the same asset). Component accounting is mandatory for significant parts with different useful lives.",
    "examTrap": "Forgetting to include PV of decommissioning/site restoration liability in initial PPE cost, or revaluing only one building instead of the entire class of buildings.",
    "keyCue": "Entire class revalued | Surplus -> Rev Reserve, Deficit -> P&L | Mandatory component depreciation."
  },
  {
    "id": "as-11",
    "paper": "as",
    "code": "AS 11",
    "topic": "Foreign Exchange Rate Changes",
    "front": "How are Monetary vs. Non-Monetary foreign currency items translated at the Balance Sheet date under AS 11?",
    "provision": "Initial recognition uses the spot rate on transaction date. Subsequent reporting depends on Monetary vs. Non-Monetary classification.",
    "deepDive": "1) Monetary items (cash, debtors, creditors, loans): Translate at CLOSING rate; exchange difference goes to P&L (unless Para 46/46A long-term monetary option applies). 2) Non-monetary items carried at historical cost (PPE, inventory at cost): Keep at TRANSACTION-DATE rate. 3) Non-monetary items carried at fair value/NRV: Use rate on date fair value was determined. Forward Exchange Contracts: For hedging (not speculation), premium/discount is amortized over contract life.",
    "examTrap": "Translating historical-cost PPE or inventory carried at cost using the closing rate \u2014 only monetary items use the closing rate.",
    "keyCue": "Monetary = Closing rate -> P&L | Non-monetary at cost = Historical rate | Hedge forward premium amortized."
  },
  {
    "id": "as-12",
    "paper": "as",
    "code": "AS 12",
    "topic": "Accounting for Government Grants",
    "front": "Compare accounting treatment and refund rules for Government Grants related to Depreciable Assets, Non-Depreciable Assets, and Promoter's Contribution.",
    "provision": "Recognize only when there is reasonable assurance of (1) compliance with conditions AND (2) receipt of the grant.",
    "deepDive": "Depreciable asset: Either (a) deduct from gross asset cost, OR (b) treat as Deferred Income and credit to P&L over useful life in proportion to depreciation. Non-depreciable asset (land): Credit to Capital Reserve if no conditions; else credit to P&L over period of fulfilling obligations. Promoter's contribution: Always Capital Reserve. Refund: Extraordinary item; for depreciable asset, increase asset book value (depreciate prospectively) or debit Deferred Income first, balance to P&L.",
    "examTrap": "Crediting a revenue grant or depreciable-asset grant directly to Capital Reserve \u2014 only Promoter's Contribution or unconditional non-depreciable grants go to Capital Reserve.",
    "keyCue": "Depreciable: Deduct from asset OR Deferred Income | Promoter's grant = Capital Reserve | Refund = Prospective dep."
  },
  {
    "id": "as-16",
    "paper": "as",
    "code": "AS 16",
    "topic": "Borrowing Costs",
    "front": "Distinguish Specific vs. General Borrowings and state the Commencement, Suspension, and Cessation rules under AS 16.",
    "provision": "Borrowing costs directly attributable to acquisition/construction/production of a Qualifying Asset (ordinarily >= 12 months) must be capitalized.",
    "deepDive": "Specific borrowings: Actual borrowing cost LESS income earned on temporary investment of idle funds. General borrowings: Apply Weighted Average Capitalization Rate to expenditure on qualifying asset (capped at actual borrowing cost). Commencement: When expenditure incurred + borrowing cost incurred + active preparation underway. Suspension: During extended periods of interrupted active development (NOT during temporary technical delays). Cessation: When substantially all activities for intended use/sale are complete.",
    "examTrap": "Forgetting to deduct temporary investment income from SPECIFIC borrowing costs, or suspending capitalization during routine monsoon/technical curing delays.",
    "keyCue": "Specific = Cost minus temp income | General = Weighted Avg Rate | Suspend only for abnormal extended stoppage."
  },
  {
    "id": "as-19",
    "paper": "as",
    "code": "AS 19",
    "topic": "Leases (Finance vs. Operating)",
    "front": "How do you classify a Finance Lease vs. Operating Lease, and what is the Lessee's initial recognition under a Finance Lease?",
    "provision": "A Finance Lease transfers substantially all risks and rewards incidental to ownership; all other leases are Operating Leases.",
    "deepDive": "Indicators of Finance Lease: ownership transfers at end, bargain purchase option, lease term covers major part of economic life, PV of Minimum Lease Payments (MLP) substantially equals fair value, or specialized asset. Lessee initial recognition: Asset & Liability at LOWER of Fair Value and PV of MLP (discounted at implicit rate, else incremental borrowing rate). Lease payments are apportioned between finance charge and principal reduction. Operating lease rentals are recognized on straight-line basis unless another systematic basis is more representative.",
    "examTrap": "Including Unguaranteed Residual Value (UGRV) in the Lessee's MLP \u2014 UGRV is part of the Lessor's Gross Investment, NEVER the Lessee's MLP.",
    "keyCue": "Lessee Finance Lease = Lower of FV or PV(MLP) | UGRV belongs to Lessor's Gross Investment, not Lessee."
  },
  {
    "id": "as-22",
    "paper": "as",
    "code": "AS 22",
    "topic": "Accounting for Taxes on Income",
    "front": "Distinguish Timing Differences vs. Permanent Differences and state the DTA prudence test under AS 22.",
    "provision": "Tax Expense = Current Tax + Deferred Tax. Deferred Tax arises ONLY on Timing Differences (which originate in one period and reverse in subsequent periods).",
    "deepDive": "Permanent differences (e.g., disallowance of penalties/CSR u/s 37) NEVER reverse and create NO deferred tax. DTL is always recognized. DTA recognition: (a) General case (e.g., Sec 43B disallowances): Reasonable certainty of sufficient future taxable income; (b) Unabsorbed depreciation or carry-forward tax losses: VIRTUAL CERTAINTY supported by convincing evidence (e.g., binding sales contracts). Review DTA at every Balance Sheet date; do NOT discount DTA/DTL.",
    "examTrap": "Creating deferred tax on permanent differences like Sec 37 penalty/CSR, or discounting DTA/DTL to present value (prohibited by AS 22).",
    "keyCue": "Timing only (no Permanent) | DTA = Reasonable certainty (Virtual certainty for tax losses) | Never discount."
  },
  {
    "id": "as-26",
    "paper": "as",
    "code": "AS 26",
    "topic": "Intangible Assets",
    "front": "Explain Research vs. Development phase accounting, prohibited items, and the amortization presumption under AS 26.",
    "provision": "Intangible asset = identifiable, non-monetary asset without physical substance held for production/supply/rental/admin.",
    "deepDive": "Research phase: ALWAYS expensed immediately (never capitalized later). Development phase: Capitalize ONLY if ALL 6 criteria are proven (technical feasibility, intention to complete, ability to use/sell, probable future economic benefits, adequate resources, reliable measurement). Never capitalize: internally generated goodwill, brands, mastheads, publishing titles, customer lists, training/advertising/start-up costs. Amortization: Rebuttable presumption that useful life <= 10 years; residual value presumed ZERO unless third-party commitment or active market exists.",
    "examTrap": "Capitalizing past Research expenditure once the project enters the Development phase \u2014 expenses already written off can NEVER be reinstated.",
    "keyCue": "Research = Expense | Dev = 6 criteria | Rebuttable 10-yr life, zero residual | No internal goodwill/brands."
  },
  {
    "id": "as-29",
    "paper": "as",
    "code": "AS 29",
    "topic": "Provisions, Contingent Liabilities & Assets",
    "front": "State the 3 conditions to recognize a Provision vs. when to disclose a Contingent Liability or Contingent Asset under AS 29.",
    "provision": "Provision = present obligation from a past event + PROBABLE outflow (>50%) + reliable estimate.",
    "deepDive": "If obligation is possible (<=50%) OR outflow not probable OR cannot be reliably estimated -> disclose as Contingent Liability (unless remote -> ignore). Contingent Assets: NEVER recognized; disclose only in Board's Report if inflow is probable (recognize only when virtually certain). Future operating losses: No provision. Onerous contracts: Recognize present obligation (lower of cost of fulfilling or penalty to exit). Do NOT discount provisions (except decommissioning liabilities per AS 29 amendment).",
    "examTrap": "Creating a provision for future operating losses or disclosing Contingent Assets in the Financial Statements (they are disclosed only in the approving authority's report, not FS notes).",
    "keyCue": "Provision = Present + Probable (>50%) + Reliable | Contingent Asset = Virtually certain to recognize."
  }
];
