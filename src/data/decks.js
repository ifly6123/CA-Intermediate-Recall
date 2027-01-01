/**
 * Modular Deck Aggregator — combines all 7 CA Intermediate subject files.
 */

import { P1_AS_CARDS } from "./p1_as.js";
import { P2_LAW_CARDS } from "./p2_law.js";
import { P3A_IT_CARDS } from "./p3a_incometax.js";
import { P3B_GST_CARDS } from "./p3b_gst.js";
import { P4_COST_CARDS } from "./p4_costing.js";
import { P5_AUDIT_CARDS } from "./p5_audit.js";
import { P6_FMSM_CARDS } from "./p6_fmsm.js";

export const PAPERS = [
  {
    "id": "all",
    "label": "All Papers",
    "short": "All"
  },
  {
    "id": "as",
    "label": "P1 \u00b7 Advanced Accounting",
    "short": "P1 \u00b7 AS"
  },
  {
    "id": "law",
    "label": "P2 \u00b7 Corporate Laws",
    "short": "P2 \u00b7 Law"
  },
  {
    "id": "it",
    "label": "P3A \u00b7 Income-tax",
    "short": "P3A \u00b7 IT"
  },
  {
    "id": "gst",
    "label": "P3B \u00b7 GST",
    "short": "P3B \u00b7 GST"
  },
  {
    "id": "cost",
    "label": "P4 \u00b7 Costing",
    "short": "P4 \u00b7 Cost"
  },
  {
    "id": "audit",
    "label": "P5 \u00b7 Auditing & Ethics",
    "short": "P5 \u00b7 Audit"
  },
  {
    "id": "fmsm",
    "label": "P6 \u00b7 FM & SM",
    "short": "P6 \u00b7 FM/SM"
  }
];

export const SEED_CARDS = [
  ...P1_AS_CARDS,
  ...P2_LAW_CARDS,
  ...P3A_IT_CARDS,
  ...P3B_GST_CARDS,
  ...P4_COST_CARDS,
  ...P5_AUDIT_CARDS,
  ...P6_FMSM_CARDS,
];
