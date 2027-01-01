/**
 * Paper 4: Cost & Management Accounting — Deep Flashcards.
 * Drop-in modular deck file: replace or append cards here to scale to 75+ cards per paper.
 */

export const P4_COST_CARDS = [
  {
    "id": "cost-eoq",
    "paper": "cost",
    "code": "EOQ & Stock Levels",
    "topic": "Material Control Formulas",
    "front": "State the EOQ formula and all 4 stock level formulas (ROL, Maximum, Minimum, Danger Level).",
    "provision": "EOQ = sqrt(2 * A * O / C), where A = Annual demand, O = Ordering cost/order, C = Carrying cost per unit p.a.",
    "deepDive": "1) Re-order Level (ROL) = Max Consumption x Max Lead Time (or Safety Stock + Avg Consumption x Avg Lead Time). 2) Minimum Level = ROL - (Avg Consumption x Avg Lead Time). 3) Maximum Level = ROL + ROQ - (Min Consumption x Min Lead Time). 4) Average Stock = (Min + Max)/2 OR Min + 1/2(ROQ). 5) Danger Level = Avg Consumption x Emergency Lead Time. At EOQ, Annual Ordering Cost = Annual Carrying Cost.",
    "examTrap": "Using purchase price instead of Carrying Cost per unit per annum for 'C' in EOQ, or forgetting to test bulk-discount total cost (Purchase + Ordering + Carrying) separately.",
    "keyCue": "EOQ = sqrt(2AO/C) | ROL = Max x Max | Min = ROL - Avg | Max = ROL + ROQ - Min."
  },
  {
    "id": "cost-abc",
    "paper": "cost",
    "code": "ABC Costing",
    "topic": "Activity Based Costing (Cost Hierarchy)",
    "front": "Explain the 4 levels of the ABC Cost Hierarchy and why Traditional Costing distorts product costs.",
    "provision": "ABC assigns overheads to Cost Pools based on Activities, then absorbs them into products using specific Cost Drivers.",
    "deepDive": "4 Activity Levels: (1) Unit-level (machine hours, power \u2014 varies per unit), (2) Batch-level (machine setups, purchase orders, inspections \u2014 varies per batch), (3) Product-sustaining (design, testing, patents \u2014 supports a product line), (4) Facility-sustaining (factory rent, security \u2014 general). Traditional volume-based costing over-costs high-volume simple products and under-costs low-volume complex products that consume many setups/batches.",
    "examTrap": "Allocating batch-level setup costs on total production units instead of number of setups/batches.",
    "keyCue": "Unit -> Batch -> Product -> Facility | Traditional over-costs high-volume, under-costs low-volume complex."
  },
  {
    "id": "cost-labour",
    "paper": "cost",
    "code": "Halsey & Rowan",
    "topic": "Incentive Wage Plans & Labour Turnover",
    "front": "Compare Halsey vs. Rowan bonus formulas and the 3 Labour Turnover methods.",
    "provision": "Both reward Time Saved (TS = Standard Time - Time Taken) on top of guaranteed time wages (TT x Rate).",
    "deepDive": "Halsey Plan: Earnings = (TT x R) + 50% x (TS x R). Rowan Plan: Earnings = (TT x R) + (TT / ST) x (TS x R). Key Property: When TS < 50% of ST, Rowan pays MORE; at exactly 50% time saved, BOTH pay equal; above 50% time saved, Halsey pays more (Rowan caps worker incentive against rushing). Labour Turnover: Separation = Sep / Avg Workers; Replacement = Rep / Avg Workers; Flux = (Sep + Rep) / Avg Workers (or incl. New Accessions).",
    "examTrap": "Using Actual Time instead of Standard Time in the Rowan denominator, or forgetting that Rowan bonus peaks at 50% time saved.",
    "keyCue": "Halsey: 50% x TS x R | Rowan: (TT/ST) x TS x R | Equal at 50% saved; Rowan higher below 50%."
  },
  {
    "id": "cost-process",
    "paper": "cost",
    "code": "Process Costing",
    "topic": "Normal Loss, Abnormal Loss/Gain & Equivalent Units",
    "front": "How is Cost per Good Unit calculated in Process Costing, and how are Abnormal Loss vs. Abnormal Gain valued?",
    "provision": "Normal loss is absorbed by good units (its scrap value reduces process cost); Abnormal loss/gain is valued at the SAME cost per good unit.",
    "deepDive": "Cost per unit = (Total Process Cost - Scrap Value of Normal Loss) / (Input Units - Normal Loss Units). Abnormal Loss = Normal Output - Actual Output (debited to Costing P&L net of scrap realized). Abnormal Gain = Actual Output - Normal Output (credited to Costing P&L net of foregone normal-loss scrap!). Equivalent Production (WIP): FIFO assumes opening WIP is completed first (only current period costs/work on opening WIP); Weighted Average blends opening WIP cost + current cost across total equivalent units.",
    "examTrap": "Forgetting to deduct foregone normal-loss scrap value from Abnormal Gain when transferring to Costing P&L.",
    "keyCue": "Unit cost = (Cost - NL Scrap) / Normal Output | Abn Gain loses NL scrap | FIFO separates Opening WIP."
  },
  {
    "id": "cost-marginal",
    "paper": "cost",
    "code": "Marginal Costing",
    "topic": "P/V Ratio, BEP, Margin of Safety & Key Factor",
    "front": "State the core Marginal Costing equations and the Key Factor (Limiting Factor) decision rule.",
    "provision": "Contribution = Sales - Variable Cost = Fixed Cost + Profit. P/V Ratio = Contribution / Sales = Change in Profit / Change in Sales.",
    "deepDive": "1) Break-Even Point (Units) = Fixed Cost / Contribution per unit; BEP (Value) = Fixed Cost / P/V Ratio. 2) Margin of Safety (MOS) = Actual Sales - BEP Sales = Profit / P/V Ratio. 3) Profit = MOS x P/V Ratio. 4) Key Factor (e.g., scarce machine hours or raw material): Rank products by CONTRIBUTION PER UNIT OF KEY FACTOR (never by contribution per unit or P/V ratio!). 5) Shut-down Point = Avoidable Fixed Cost / Contribution per unit.",
    "examTrap": "Ranking products under a scarce resource by highest P/V ratio or highest contribution per unit instead of Contribution per Key Factor unit.",
    "keyCue": "BEP = FC / PV | MOS = Profit / PV | Scarce resource -> Rank by Contribution per Key Factor."
  },
  {
    "id": "cost-standard",
    "paper": "cost",
    "code": "Standard Costing",
    "topic": "Material & Labour Variance Framework",
    "front": "State the 4-column Material and Labour Variance formulas including Idle Time Variance.",
    "provision": "Always standardize inputs to ACTUAL OUTPUT (SQ = Standard Qty for Actual Output; SH = Standard Hours for Actual Output).",
    "deepDive": "Material: Price = AQ(SP - AP); Usage = SP(SQ - AQ); Mix = SP(RSQ - AQ); Yield = SP(SQ - RSQ), where RSQ = Total AQ in standard mix ratio. Labour: Rate = AH_paid(SR - AR); Idle Time = Idle Hrs x SR (always Adverse!); Efficiency = SR(SH - AH_worked); Mix = SR(RSH - AH_worked); Yield = SR(SH - RSH). Check: Cost Variance = Price/Rate + Usage/Efficiency (+ Idle Time).",
    "examTrap": "Using Budgeted Output instead of Actual Output to compute SQ/SH, or using Hours Paid instead of Hours Worked in Labour Efficiency Variance.",
    "keyCue": "SQ/SH always for ACTUAL output | Idle Time = always Adverse | Efficiency uses Hours WORKED."
  },
  {
    "id": "cost-budget",
    "paper": "cost",
    "code": "Budgetary Control",
    "topic": "Flexible Budgets & Capacity Ratios",
    "front": "Explain how to split Semi-Variable Costs for a Flexible Budget and state Efficiency, Capacity, and Activity Ratios.",
    "provision": "A Flexible Budget adjusts budgeted costs to the ACTUAL level of activity by separating Fixed, Variable, and Semi-Variable costs.",
    "deepDive": "High-Low Method for Semi-Variable Cost: Variable Cost per unit = (Change in Cost) / (Change in Units); Fixed Cost = Total Cost - (Units x VC/unit). Control Ratios: (1) Efficiency Ratio = (Standard Hours for Actual Output / Actual Hours Worked) x 100; (2) Capacity Ratio = (Actual Hours Worked / Budgeted Hours) x 100; (3) Activity (Volume) Ratio = (Standard Hours for Actual Output / Budgeted Hours) x 100. Relationship: Activity Ratio = Efficiency Ratio x Capacity Ratio.",
    "examTrap": "Treating semi-variable costs as purely variable or mixing up the denominators of Efficiency (Actual Hrs) vs. Activity (Budgeted Hrs).",
    "keyCue": "Activity = Efficiency x Capacity | Semi-var VC/u = Delta Cost / Delta Units."
  },
  {
    "id": "cost-joint",
    "paper": "cost",
    "code": "Joint Products",
    "topic": "Apportionment of Joint Costs & Further Processing",
    "front": "Compare NRV at Split-Off vs. Physical Units method, and state the Further Processing decision rule.",
    "provision": "Joint costs incurred up to the split-off point are SUNK for further-processing decisions.",
    "deepDive": "Apportionment Methods: (1) Physical Units, (2) Sales Value at Split-Off, (3) Net Realisable Value (NRV) = Final Sales Value - Post-split-off Further Processing & Selling Costs, (4) Constant Gross Margin %. Further Processing Decision: Process further ONLY if Incremental Revenue (Final Sales - Split-off Sales) > Incremental Further Processing Cost. Ignore apportioned joint costs completely! By-products: Deduct NRV of by-product from joint cost before apportioning to main products.",
    "examTrap": "Including apportioned joint costs when deciding whether to sell at split-off or process further \u2014 joint costs are irrelevant sunk costs.",
    "keyCue": "Further process if Incremental Revenue > Further Processing Cost (ignore sunk joint cost)."
  },
  {
    "id": "cost-service",
    "paper": "cost",
    "code": "Service Costing",
    "topic": "Composite Cost Units (Absolute vs. Commercial Tonne-Km)",
    "front": "Distinguish Absolute Tonne-Km vs. Commercial Tonne-Km in Transport Costing.",
    "provision": "Service Costing uses composite cost units (Passenger-km, Tonne-km, Patient-day, Room-day, kWh).",
    "deepDive": "1) Absolute Tonne-Km (Weighted Average): Sum of (Distance x Tonnes carried) for EACH individual leg of the journey separately. 2) Commercial Tonne-Km (Simple Average): Total Distance travelled x Average Load (where Average Load = arithmetic mean of loads carried on non-empty/specified trips). Standing Charges (fixed: insurance, road tax, driver salary) vs. Running/Variable Charges (diesel, tyres, maintenance).",
    "examTrap": "Computing Commercial Tonne-Km using empty-trip zero loads inconsistently with ICAI convention \u2014 always check whether the question specifies average of loaded legs vs. all legs.",
    "keyCue": "Absolute = Sum(Dist_i x Tonnes_i) | Commercial = Total Dist x Avg Load."
  },
  {
    "id": "cost-recon",
    "paper": "cost",
    "code": "Cost Reconciliation",
    "topic": "Reconciling Cost & Financial Profits",
    "front": "Why do Cost Accounting Profit and Financial Accounting Profit differ, and what is the sign rule for Inventory & Overhead differences?",
    "provision": "Non-integrated accounting maintains separate Cost and Financial ledgers; pure financial items and valuation differences cause profit divergence.",
    "deepDive": "Starting from Cost Profit -> Financial Profit: ADD (1) Pure financial incomes (dividend, interest received, rent), (2) Over-absorption of overheads in Cost accounts, (3) Higher Opening Stock or Lower Closing Stock in Cost accounts. DEDUCT (1) Pure financial expenses (interest on loan, income tax, goodwill written off, penalties), (2) Under-absorption of overheads in Cost accounts, (3) Lower Opening Stock or Higher Closing Stock in Cost accounts.",
    "examTrap": "Reversing the sign for Opening Stock vs. Closing Stock \u2014 higher Closing Stock increases profit, while higher Opening Stock reduces profit.",
    "keyCue": "Cost -> Fin: +Fin Income, +Over-abs OH, +Higher Op Stock, -Higher Cl Stock."
  }
];
