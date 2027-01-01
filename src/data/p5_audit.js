/**
 * Paper 5: Auditing & Ethics — Deep Flashcards.
 * Drop-in modular deck file: replace or append cards here to scale to 75+ cards per paper.
 */

export const P5_AUDIT_CARDS = [
  {
    "id": "sa-200",
    "paper": "audit",
    "code": "SA 200",
    "topic": "Overall Objectives & Inherent Limitations",
    "front": "State the auditor's overall objectives, Audit Risk formula, and why an audit provides Reasonable (not Absolute) Assurance under SA 200.",
    "provision": "Obtain reasonable assurance that FS are free from material misstatement (fraud or error) and report per SAs.",
    "deepDive": "Audit Risk = RoMM (Inherent Risk x Control Risk) x Detection Risk. Detection Risk has an INVERSE relationship with RoMM. Inherent Limitations (why absolute assurance is impossible): (1) Nature of financial reporting (management estimates/judgments), (2) Nature of audit procedures (collusion, forged documents, non-legal investigative powers), (3) Timeliness & cost-benefit balance. Maintain Professional Skepticism (questioning mind) and Professional Judgment throughout.",
    "examTrap": "Saying the auditor reduces Audit Risk to ZERO \u2014 SA 200 explicitly states Audit Risk is reduced to an 'acceptably low level', never zero.",
    "keyCue": "AR = IR x CR x DR (Inverse DR vs RoMM) | Reasonable, never absolute assurance."
  },
  {
    "id": "sa-210",
    "paper": "audit",
    "code": "SA 210",
    "topic": "Agreeing the Terms of Audit Engagements",
    "front": "State the Preconditions for an Audit and when an auditor may accept a Change in Engagement Terms under SA 210.",
    "provision": "Auditor accepts engagement ONLY when preconditions exist and common understanding is recorded in an Audit Engagement Letter.",
    "deepDive": "Preconditions: (1) Acceptable Financial Reporting Framework, AND (2) Management acknowledges responsibility for preparing FS, internal controls, and providing unrestricted access to information/personnel. Limitation on scope prior to acceptance that would lead to Disclaimer of Opinion -> DO NOT ACCEPT (unless required by law). Change to lower-assurance engagement: Accept ONLY if reasonable justification (e.g., change in circumstances or misunderstanding of original service \u2014 NEVER to avoid a modified opinion).",
    "examTrap": "Issuing a fresh Engagement Letter every year automatically \u2014 for recurring audits, a new letter is only needed when circumstances/terms/management/FRF change.",
    "keyCue": "Preconditions: Acceptable FRF + Mgmt responsibility | No downgrade to hide modified opinion."
  },
  {
    "id": "sa-230",
    "paper": "audit",
    "code": "SA 230",
    "topic": "Audit Documentation",
    "front": "State the 'Experienced Auditor' standard, 60-day assembly limit, 7-year retention period, and ownership of working papers under SA 230.",
    "provision": "Audit documentation provides evidence of the auditor's basis for conclusion and that the audit complied with SAs.",
    "deepDive": "Experienced Auditor Test: Sufficient to enable an experienced auditor (having NO previous connection with the audit) to understand NTE of procedures, results/evidence, and significant matters/judgments. Assembly: Ordinarily within 60 days after date of Auditor's Report (administrative only \u2014 no new audit procedures). Retention (SQC 1): Ordinarily >= 7 years from Auditor's Report date. Ownership: Working papers are the PROPERTY OF THE AUDITOR (may share extracts at discretion if confidentiality & independence aren't compromised).",
    "examTrap": "Claiming working papers belong to the client or allowing substantive new audit work during the 60-day assembly window.",
    "keyCue": "Experienced Auditor test | Assemble <= 60d | Retain >= 7 yrs | Auditor's property."
  },
  {
    "id": "sa-240",
    "paper": "audit",
    "code": "SA 240",
    "topic": "Auditor's Responsibilities Relating to Fraud",
    "front": "Explain the Fraud Triangle, 2 types of fraudulent misstatement, and mandatory procedures for Management Override of Controls under SA 240.",
    "provision": "Primary responsibility for prevention & detection of fraud rests with TCWG and Management; auditor obtains reasonable assurance.",
    "deepDive": "Fraud Triangle: (1) Incentive/Pressure, (2) Perceived Opportunity, (3) Rationalization/Attitude. Two types: Fraudulent Financial Reporting & Misappropriation of Assets. Presumed Fraud Risks: Revenue recognition & Management Override of Controls. Mandatory Override Procedures (ALWAYS required regardless of RoMM): (a) Test appropriateness of journal entries & adjustments, (b) Review accounting estimates for management bias, (c) Evaluate business rationale of significant unusual transactions. Sec 143(12): Report fraud >= Rs. 1 Cr to Central Govt (Form ADT-4); < Rs. 1 Cr to Audit Committee/Board within 2 days.",
    "examTrap": "Saying the auditor is primarily responsible for preventing fraud, or skipping journal-entry testing when controls look strong (override testing is ALWAYS mandatory).",
    "keyCue": "Fraud Triangle | Always test Journal Entries, Estimates, Unusual Txns | Sec 143(12): >=1Cr CG, <1Cr Board (2d)."
  },
  {
    "id": "sa-315",
    "paper": "audit",
    "code": "SA 315",
    "topic": "Identifying & Assessing Risks (RoMM)",
    "front": "State the 3 Risk Assessment Procedures, 5 Components of Internal Control, and what makes a risk a 'Significant Risk' under SA 315.",
    "provision": "Auditor identifies and assesses RoMM at both Financial Statement level and Assertion level (classes of transactions, balances, disclosures).",
    "deepDive": "3 Risk Assessment Procedures: (1) Inquiries of management & others, (2) Analytical procedures, (3) Observation & inspection. 5 Internal Control Components (CRIME): Control Environment, Risk Assessment Process, Information System, Monitoring of Controls, Existing Control Activities. Significant Risk factors: Fraud risk, recent economic/accounting developments, complexity of transactions, related-party transactions, high subjectivity in measurement, unusual non-routine transactions.",
    "examTrap": "Assuming Risk Assessment Procedures alone provide sufficient appropriate audit evidence for the audit opinion \u2014 they must be followed by Further Audit Procedures (SA 330).",
    "keyCue": "RAP: Inquiry + Analytical + Obs/Insp | 5 IC Components (CRIME) | Significant Risks need special consideration."
  },
  {
    "id": "sa-320",
    "paper": "audit",
    "code": "SA 320",
    "topic": "Materiality in Planning & Performing an Audit",
    "front": "Distinguish Overall Materiality vs. Performance Materiality and state how Materiality relates to Audit Risk under SA 320.",
    "provision": "Information is material if its misstatement could reasonably influence economic decisions of FS users.",
    "deepDive": "Overall Materiality: Determined for FS as a whole using a benchmark (e.g., 5% of PBT for profit entities, 0.5\u20131% of total revenue/expenses for NPOs). Performance Materiality: Set LOWER than Overall Materiality to reduce to an appropriately low level the probability that the aggregate of uncorrected and undetected misstatements exceeds Overall Materiality. Relationship: INVERSE relationship between Materiality and Audit Risk (higher audit risk -> lower materiality -> more audit work). Revise materiality if new information emerges during audit.",
    "examTrap": "Stating a direct relationship between Materiality and Audit Risk \u2014 they are INVERSELY related.",
    "keyCue": "Performance Materiality < Overall Materiality | Inverse relation with Audit Risk."
  },
  {
    "id": "sa-500",
    "paper": "audit",
    "code": "SA 500",
    "topic": "Audit Evidence & Reliability Hierarchy",
    "front": "Distinguish Sufficiency vs. Appropriateness and state the 5 generalizations on Reliability of Audit Evidence under SA 500.",
    "provision": "Sufficiency = QUANTITY of evidence; Appropriateness = QUALITY (Relevance + Reliability).",
    "deepDive": "5 Reliability Generalizations: (1) Independent EXTERNAL source > internal source; (2) Internal evidence is more reliable when related CONTROLS are effective; (3) Obtained DIRECTLY by auditor (observation) > indirectly/by inference (inquiry); (4) DOCUMENTARY form (paper/electronic) > oral representations; (5) ORIGINAL documents > photocopies/faxes. 7 Audit Procedures: Inspection, Observation, External Confirmation, Recalculation, Reperformance, Analytical Procedures, Inquiry.",
    "examTrap": "Thinking higher quantity (sufficiency) can compensate for poor quality (inappropriate/unreliable) evidence \u2014 it CANNOT.",
    "keyCue": "Sufficiency = Qty, Appropriateness = Rel + Reliability | External > Internal, Direct > Indirect, Original > Copy."
  },
  {
    "id": "sa-505",
    "paper": "audit",
    "code": "SA 505",
    "topic": "External Confirmations",
    "front": "State the 4 mandatory conditions for sole use of Negative Confirmations and how to handle Management's refusal to allow confirmation.",
    "provision": "External confirmation = direct written response to the auditor from a third party (confirming party).",
    "deepDive": "Negative Confirmation (respond ONLY if disagreeing) may be used as SOLE substantive procedure ONLY when ALL 4 hold: (1) Low assessed RoMM & controls tested, (2) Large number of small homogeneous balances, (3) Very low exception rate expected, (4) Auditor unaware of circumstances causing recipients to disregard. Management Refusal: (a) Inquire reasons & verify validity, (b) Evaluate implications on RoMM/fraud, (c) Perform alternative procedures. If refusal is unreasonable or alternative procedures fail -> communicate with TCWG & modify opinion (SA 705).",
    "examTrap": "Accepting management's refusal at face value without evaluating fraud risk or communicating with TCWG.",
    "keyCue": "Sole Negative = All 4 conditions | Unreasonable mgmt refusal -> TCWG + Modify opinion (SA 705)."
  },
  {
    "id": "sa-530",
    "paper": "audit",
    "code": "SA 530",
    "topic": "Audit Sampling (Sampling vs. Non-Sampling Risk)",
    "front": "Distinguish Sampling Risk vs. Non-Sampling Risk, Statistical vs. Non-Statistical Sampling, and Stratified Sampling under SA 530.",
    "provision": "Audit sampling applies audit procedures to < 100% of a population such that all sampling units have a chance of selection.",
    "deepDive": "Sampling Risk: Conclusion from sample differs from 100% test \u2014 (a) Risk of incorrect acceptance/over-reliance (affects audit EFFECTIVENESS -> wrong opinion!), (b) Risk of incorrect rejection/under-reliance (affects EFFICIENCY -> extra work). Non-Sampling Risk: Human error, misinterpreting evidence, wrong procedure. Statistical Sampling requires (1) Random selection AND (2) Probability theory to evaluate results. Projecting misstatements: Project sample misstatements to population for Tests of Details (exclude verified 'anomalies'); NO projection needed for Tests of Controls.",
    "examTrap": "Projecting an isolated 'anomaly' across the entire population, or confusing Effectiveness risk (wrong opinion) with Efficiency risk (extra work).",
    "keyCue": "Statistical = Random + Probability | Effectiveness risk = wrong opinion | Project TOD (excl. anomalies)."
  },
  {
    "id": "sa-700-705",
    "paper": "audit",
    "code": "SA 700 & 705",
    "topic": "Audit Report Structure & Modified Opinions",
    "front": "State the 3 types of Modified Opinions under SA 705 (Material vs. Pervasive matrix) and distinguish EOM vs. OM paragraphs (SA 706).",
    "provision": "SA 700 places Auditor's Opinion FIRST, immediately followed by Basis for Opinion. SA 705 governs Qualified, Adverse, and Disclaimer opinions.",
    "deepDive": "SA 705 Matrix: (1) FS Materially Misstated: Material but NOT Pervasive -> QUALIFIED ('except for'); Material AND Pervasive -> ADVERSE ('do not give a true & fair view'). (2) Unable to obtain SAAE (Scope limitation): Material but NOT Pervasive -> QUALIFIED; Material AND Pervasive -> DISCLAIMER ('we do not express an opinion'). SA 706: Emphasis of Matter (EOM) highlights a matter ALREADY disclosed in FS fundamental to users' understanding; Other Matter (OM) highlights a matter NOT disclosed in FS relevant to understanding the audit. Neither EOM nor OM modifies the opinion!",
    "examTrap": "Using an Emphasis of Matter (EOM) paragraph as a substitute for a Qualified/Adverse opinion when there is a material misstatement.",
    "keyCue": "Misstated: Qual / Adverse | Scope Limit: Qual / Disclaimer | EOM = in FS, OM = outside FS (not modified)."
  }
];
