/**
 * Paper 6: Financial Management & Strategic Management — Deep Flashcards.
 * Drop-in modular deck file: replace or append cards here to scale to 75+ cards per paper.
 */

export const P6_FMSM_CARDS = [
  {
    "id": "fmsm-wacc",
    "paper": "fmsm",
    "code": "WACC / Ko",
    "topic": "Cost of Capital (Kd, Kp, Ke, Kr)",
    "front": "State the after-tax Cost of Redeemable Debt (Kd), Cost of Equity (CAPM & Dividend Growth), and why Market Value weights are preferred for WACC.",
    "provision": "WACC (Ko) = Weighted average of after-tax cost of each long-term financing source (Debt, Preference, Equity, Retained Earnings).",
    "deepDive": "Redeemable Debt Kd = [I(1 - t) + (RV - NP)/n] / [(RV + NP)/2]. Cost of Equity: (a) Dividend Growth Ke = (D1 / P0) + g; (b) CAPM Ke = Rf + Beta * (Rm - Rf). Cost of Retained Earnings Kr = Ke (no flotation cost, so Kr < Ke when new equity incurs flotation cost). Market Value weights reflect current economic capital structure and investor return expectations better than historical Book Value weights.",
    "examTrap": "Using D0 instead of D1 = D0(1 + g) in the Gordon Growth formula, or forgetting to apply the (1 - t) tax shield on Debt interest.",
    "keyCue": "Kd = [I(1-t) + (RV-NP)/n] / Avg | Ke = D1/P0 + g or Rf + B(Rm-Rf) | Market Value weights preferred."
  },
  {
    "id": "fmsm-capbud",
    "paper": "fmsm",
    "code": "NPV vs IRR",
    "topic": "Capital Budgeting Techniques",
    "front": "Compare NPV, IRR, and Profitability Index (PI), and explain why NPV is superior for Mutually Exclusive projects.",
    "provision": "NPV = PV of Cash Inflows - PV of Cash Outflows (discounted at WACC). Accept if NPV >= 0 (or PI >= 1, or IRR >= WACC).",
    "deepDive": "Reinvestment Rate Assumption: NPV assumes intermediate cash flows are reinvested at WACC (realistic); IRR assumes reinvestment at the project's own IRR (often unrealistic). For Mutually Exclusive projects of different sizes or cash-flow timings, IRR can rank the smaller project higher even when the larger project adds more shareholder wealth \u2014 ALWAYS choose higher NPV! Under Capital Rationing (divisible projects), rank by Profitability Index (PI = PV of Inflows / Initial Outlay).",
    "examTrap": "Using IRR instead of NPV to pick between mutually exclusive projects, or forgetting to include Working Capital recovery & post-tax salvage value in terminal-year cash flow.",
    "keyCue": "Mutually exclusive -> Highest NPV | Divisible capital rationing -> Highest PI | Terminal CF = +WC recovery + Salvage."
  },
  {
    "id": "fmsm-lev",
    "paper": "fmsm",
    "code": "DOL / DFL / DCL",
    "topic": "Operating, Financial & Combined Leverage",
    "front": "State the formulas and risk interpretations of DOL, DFL, and DCL (including preference dividend adjustment).",
    "provision": "Operating Leverage measures Business Risk (Fixed Operating Costs); Financial Leverage measures Financial Risk (Fixed Interest & Preference Dividend).",
    "deepDive": "1) DOL = Contribution / EBIT = % Change in EBIT / % Change in Sales. (Also DOL = 1 / Margin of Safety %!) 2) DFL = EBIT / [EBT - (PD / (1 - t))] = % Change in EPS / % Change in EBIT. 3) DCL = DOL x DFL = Contribution / [EBT - (PD / (1 - t))] = % Change in EPS / % Change in Sales. Ideal combo: Low Operating Leverage + High Financial Leverage (or vice versa); High DOL + High DFL is dangerously risky.",
    "examTrap": "Forgetting to gross up Preference Dividend by dividing by (1 - tax rate) in the DFL denominator.",
    "keyCue": "DOL = C/EBIT | DFL = EBIT/[EBT - PD/(1-t)] | DCL = DOL x DFL | DOL = 1 / MOS%."
  },
  {
    "id": "fmsm-capstruct",
    "paper": "fmsm",
    "code": "MM & EBIT-EPS",
    "topic": "Capital Structure Theories & Indifference Point",
    "front": "Compare Modigliani-Miller (MM) Without Taxes vs. With Taxes, and state the EBIT-EPS Indifference Point equation.",
    "provision": "MM (No Taxes): Capital structure is IRRELEVANT (VL = VU) due to homemade leverage / arbitrage. MM (With Corporate Taxes): VL = VU + (Debt x Tax Rate).",
    "deepDive": "Under MM with Taxes, interest tax shield increases firm value linearly with debt (ignoring bankruptcy/financial distress costs \u2014 Trade-Off Theory balances Tax Shield against Distress Cost). EBIT-EPS Indifference Point: Solve [(EBIT - I1)(1 - t) - PD1] / N1 = [(EBIT - I2)(1 - t) - PD2] / N2. Decision Rule: If expected EBIT > Indifference EBIT -> choose Debt (higher leverage); if expected EBIT < Indifference EBIT -> choose Equity.",
    "examTrap": "Forgetting that Financial Break-Even Point = Interest + [Preference Dividend / (1 - t)], where EPS = 0.",
    "keyCue": "MM Tax: VL = VU + D*t | Expected EBIT > Indiff EBIT -> Debt | Fin BEP = I + PD/(1-t)."
  },
  {
    "id": "fmsm-div",
    "paper": "fmsm",
    "code": "Walter & Gordon",
    "topic": "Dividend Decision Models",
    "front": "State Walter's Model and Gordon's Model formulas and the optimal dividend payout rule when r > Ke vs. r < Ke.",
    "provision": "Both Walter and Gordon are Relevance Theories proving dividend payout affects share price whenever internal ROI (r) != Cost of Equity (Ke).",
    "deepDive": "Walter's Formula: P = [D + (r/Ke)(E - D)] / Ke. Gordon's Formula: P = E(1 - b) / (Ke - b*r), where b = retention ratio and g = b*r. Optimal Payout Policy: (1) Growth firm (r > Ke) -> 0% payout (retain 100%); (2) Declining firm (r < Ke) -> 100% payout; (3) Normal firm (r = Ke) -> Dividend policy is irrelevant. MM Dividend Theory claims dividend policy is irrelevant in perfect capital markets.",
    "examTrap": "Using Gordon's formula when b*r >= Ke (the formula breaks down and gives negative/infinite price!).",
    "keyCue": "r > Ke -> 0% payout | r < Ke -> 100% payout | Walter: [D + (r/Ke)(E-D)]/Ke | Gordon: D1/(Ke - br)."
  },
  {
    "id": "fmsm-wc",
    "paper": "fmsm",
    "code": "Operating Cycle",
    "topic": "Working Capital Management",
    "front": "State the Net Operating Cycle formula and the Cash Cost vs. Total Cost basis of estimating Working Capital.",
    "provision": "Net Operating Cycle = RM Storage Period + WIP Period + FG Storage Period + Debtors Collection Period - Creditors Payment Period.",
    "deepDive": "Number of Operating Cycles/year = 365 (or 360) / Net Operating Cycle. Working Capital Requirement = (Annual Operating Cash Cost / No. of Cycles) + Desired Cash Balance. Cash Cost Basis (preferred in ICAI exams): Exclude DEPRECIATION (non-cash) and PROFIT margin when valuing WIP, Finished Goods, and Debtors \u2014 value Debtors at Cash Cost of Sales, NOT Sales Price (unless question specifies Total Cost / Sales basis). WIP is normally valued at 100% Material + 50% Labour & Overheads.",
    "examTrap": "Including depreciation inside WIP/FG/Debtors valuation under Cash Cost Basis, or forgetting that WIP takes 50% conversion cost unless stated otherwise.",
    "keyCue": "NOC = R + W + F + D - C | Cash Cost Basis excludes Depreciation & Profit | WIP = 100% Mat + 50% Lab/OH."
  },
  {
    "id": "fmsm-porter5",
    "paper": "fmsm",
    "code": "Porter's 5 Forces",
    "topic": "Industry & Competitive Analysis (SM)",
    "front": "List Michael Porter's Five Forces and explain how each affects industry profitability.",
    "provision": "Industry attractiveness and long-term profitability are shaped by 5 structural competitive forces.",
    "deepDive": "1) Threat of New Entrants (deterred by economies of scale, capital needs, switching costs, brand loyalty, govt regulation). 2) Bargaining Power of Buyers (high when buyers are concentrated, products undifferentiated, switching costs low). 3) Bargaining Power of Suppliers (high when few suppliers, unique inputs, high switching cost). 4) Threat of Substitutes (caps industry pricing). 5) Rivalry Among Existing Competitors (intense when slow growth, high fixed costs, high exit barriers). Stronger collective forces = lower industry profit potential.",
    "examTrap": "Confusing 'Threat of Substitutes' (different product meeting same need, e.g., train vs. flight) with 'Rivalry' (IndiGo vs. Air India).",
    "keyCue": "New Entrants + Buyers + Suppliers + Substitutes + Rivalry | Stronger forces = lower profitability."
  },
  {
    "id": "fmsm-bcg-ansoff",
    "paper": "fmsm",
    "code": "BCG & Ansoff",
    "topic": "Portfolio & Growth Matrices (SM)",
    "front": "Compare the 4 quadrants of the BCG Growth-Share Matrix and the 4 strategies of Ansoff's Product-Market Growth Matrix.",
    "provision": "BCG classifies SBUs by Market Growth Rate (Y) & Relative Market Share (X); Ansoff maps Existing vs. New Products & Markets.",
    "deepDive": "BCG Matrix: (1) Stars (High Growth, High Share \u2014 invest/build), (2) Cash Cows (Low Growth, High Share \u2014 milk/harvest cash to fund Stars/Question Marks), (3) Question Marks / Problem Children (High Growth, Low Share \u2014 build selectively or divest), (4) Dogs (Low Growth, Low Share \u2014 divest/liquidate). Ansoff Matrix: (1) Market Penetration (Existing Prod, Existing Mkt \u2014 lowest risk), (2) Market Development (Existing Prod, New Mkt), (3) Product Development (New Prod, Existing Mkt), (4) Diversification (New Prod, New Mkt \u2014 highest risk).",
    "examTrap": "Mixing up Market Development (existing product -> new geography/segment) with Product Development (new product -> existing customers).",
    "keyCue": "BCG: Stars, Cash Cows, ? Marks, Dogs | Ansoff: Penetration -> Mkt Dev / Prod Dev -> Diversification."
  },
  {
    "id": "fmsm-generic",
    "paper": "fmsm",
    "code": "Porter's Generic",
    "topic": "Cost Leadership, Differentiation & Focus (SM)",
    "front": "Compare Michael Porter's 3 Generic Competitive Strategies and the risk of getting 'Stuck in the Middle'.",
    "provision": "Competitive advantage comes from either Lower Cost or Differentiation, targeted at either a Broad Market or Narrow Segment (Focus).",
    "deepDive": "1) Cost Leadership: Lowest overall cost producer in broad market (economies of scale, tight cost control, standard product \u2014 e.g., DMart). 2) Differentiation: Unique features customers pay a premium for (brand, tech, service \u2014 e.g., Apple). 3) Focus (Cost Focus or Differentiation Focus): Serving a narrow niche better than broad rivals. 'Stuck in the Middle': Failing to achieve either low cost or clear differentiation results in poor profitability. Best-Cost Provider combines upscale features at lower cost than rivals.",
    "examTrap": "Equating 'Cost Leadership' with 'lowest quality' \u2014 Cost Leaders must still offer acceptable parity/proximity in quality.",
    "keyCue": "Cost Leadership (Broad/Low Cost) | Differentiation (Broad/Unique) | Focus (Niche) | Avoid Stuck in the Middle."
  },
  {
    "id": "fmsm-valuechain",
    "paper": "fmsm",
    "code": "Value Chain & SWOT",
    "topic": "Porter's Value Chain & TOWS Matrix (SM)",
    "front": "List the 5 Primary Activities and 4 Support Activities in Porter's Value Chain.",
    "provision": "Value Chain Analysis disaggregates a firm into strategically relevant activities to identify sources of cost advantage or differentiation.",
    "deepDive": "5 Primary Activities (directly create/deliver product): (1) Inbound Logistics, (2) Operations, (3) Outbound Logistics, (4) Marketing & Sales, (5) Service. 4 Support Activities (enable primary activities across the firm): (1) Firm Infrastructure (finance, legal, planning), (2) Human Resource Management, (3) Technology Development, (4) Procurement. SWOT vs. TOWS: SWOT diagnoses internal Strengths/Weaknesses & external Opportunities/Threats; TOWS turns them into actionable SO, ST, WO, WT strategies.",
    "examTrap": "Putting 'Procurement' under Primary Activities (Inbound Logistics is Primary; Procurement is a Support Activity!).",
    "keyCue": "Primary: In-Ops-Out-Mkt-Service | Support: Infra, HRM, Tech, Procurement."
  }
];
