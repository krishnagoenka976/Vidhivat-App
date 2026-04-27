// ─────────────────────────────────────────────────────────────────────────────
// RERA / Compliance Checklist Templates
// Keyed by "STATE_default" or "STATE_City"
// Easy to extend: just add a new entry to CHECKLIST_TEMPLATES below.
// ─────────────────────────────────────────────────────────────────────────────

export type ChecklistItemTemplate = {
  label: string;
  authority: string;
  required: boolean;
};

export type LocationKey = {
  state_code: string; // "MH", "GJ", …
  city?: string;      // "Surat", "Bangalore", optional
};

// ── Template Registry ────────────────────────────────────────────────────────

export const CHECKLIST_TEMPLATES: Record<string, ChecklistItemTemplate[]> = {

  // ── 1. Generic India (fallback) ──────────────────────────────────────────
  "IN_default": [
    { label: "Land Ownership / Title Documents", authority: "Sub-Registrar / Revenue Dept", required: true },
    { label: "Encumbrance Certificate", authority: "Sub-Registrar / Revenue Dept", required: true },
    { label: "Approved Building Plan", authority: "Local Planning / Municipal Authority", required: true },
    { label: "Approved Layout / Area Development Plan", authority: "Local Planning / Development Authority", required: true },
    { label: "Zoning / Land Use Permission", authority: "Town & Country Planning / Dev. Authority", required: true },
    { label: "Commencement Certificate", authority: "Local Municipal / Development Authority", required: true },
    { label: "Fire NOC / Fire Safety Clearance", authority: "State Fire Department", required: true },
    { label: "Environmental Clearance (if applicable)", authority: "State Environment / SEIAA", required: false },
    { label: "Water Supply NOC", authority: "Local Water Board / Municipal Body", required: true },
    { label: "Drainage / Sewerage NOC", authority: "Local Sewerage / Sanitation Authority", required: true },
    { label: "Electricity Load Sanction / Power NOC", authority: "State Electricity Board", required: true },
    { label: "Separate Project Bank Account (Escrow) Details", authority: "Scheduled Bank", required: true },
  ],

  // ── 2. Maharashtra (MahaRERA) ────────────────────────────────────────────
  "MH_default": [
    { label: "Title Deed / Land Ownership Documents", authority: "Sub-Registrar / Revenue Dept", required: true },
    { label: "7/12 Extract / Property Card / Mutation Records", authority: "Revenue / Municipal Records", required: true },
    { label: "Non-Encumbrance Certificate (30 years)", authority: "Sub-Registrar", required: true },
    { label: "Advocate Legal Title Report", authority: "Independent Advocate", required: true },
    { label: "Development / Redevelopment Agreement (if applicable)", authority: "Promoter & Landowner/Society", required: false },
    { label: "Sanctioned Building & Layout Plans", authority: "Local Planning / Municipal Authority", required: true },
    { label: "Commencement Certificate", authority: "Local Planning / Municipal Authority", required: true },
    { label: "Fire NOC", authority: "Maharashtra Fire Services", required: true },
    { label: "Environmental Clearance (if applicable)", authority: "SEIAA / MoEF&CC", required: false },
    { label: "Project Bank Escrow Account Details", authority: "Scheduled Bank", required: true },
    { label: "Estimated Project Cost & CA Certificate", authority: "Chartered Accountant", required: true },
    { label: "Past 3 Years Audited Financials of Promoter", authority: "Chartered Accountant", required: true },
  ],

  // ── 3. Gujarat ───────────────────────────────────────────────────────────
  "GJ_default": [
    { label: "Title Deed / Land Ownership Documents", authority: "Sub-Registrar / Revenue Dept", required: true },
    { label: "Encumbrance Certificate", authority: "Sub-Registrar", required: true },
    { label: "Advocate Title Certificate", authority: "Advocate", required: true },
    { label: "Sanctioned Building / Plotting Plan", authority: "Local Planning Authority", required: true },
    { label: "Commencement Certificate", authority: "Local Authority", required: true },
    { label: "Fire NOC", authority: "Gujarat Fire Department", required: true },
    { label: "Environmental Clearance (if applicable)", authority: "SEIAA / MoEF&CC", required: false },
    { label: "Architect Certificate", authority: "Registered Architect", required: true },
    { label: "Engineer / Structural Certificate", authority: "Licensed Engineer", required: true },
    { label: "Project Bank / Escrow Account Details", authority: "Scheduled Bank", required: true },
  ],

  // Gujarat – Surat city-specific (merged with GJ_default)
  "GJ_Surat": [
    { label: "SMC Building Plan Approval", authority: "Surat Municipal Corporation", required: true },
    { label: "SMC Water / Drainage NOCs", authority: "Surat Municipal Corporation", required: false },
  ],

  // ── 4. Karnataka ─────────────────────────────────────────────────────────
  "KA_default": [
    { label: "Title Deed / Ownership Documents", authority: "Sub-Registrar", required: true },
    { label: "Encumbrance Certificate", authority: "Sub-Registrar", required: true },
    { label: "Khata / Property Registration Document", authority: "BBMP / Local Body", required: true },
    { label: "Approved Building Plan", authority: "BBMP / BDA / Local Planning Authority", required: true },
    { label: "Commencement Certificate", authority: "Local Planning / Municipal Authority", required: true },
    { label: "Change of Land Use (if applicable)", authority: "Town & Country Planning Dept", required: false },
    { label: "Fire NOC", authority: "Karnataka Fire & Emergency Services", required: true },
    { label: "Environmental Clearance (if applicable)", authority: "SEIAA / MoEF&CC", required: false },
    { label: "Electricity / BESCOM NOC", authority: "BESCOM or relevant Discom", required: true },
    { label: "Water & Sewerage NOCs", authority: "BWSSB / Local Utility", required: true },
    { label: "Project Bank Escrow Account Details", authority: "Scheduled Bank", required: true },
  ],

  // Karnataka – Bangalore city-specific (merged with KA_default)
  "KA_Bangalore": [
    { label: "BBMP Plan / Khata Approval", authority: "BBMP", required: true },
    { label: "BESCOM Power Sanction", authority: "BESCOM", required: true },
    { label: "BWSSB Water / Sewerage Connections", authority: "BWSSB", required: false },
  ],

  // ── 5. Uttar Pradesh ─────────────────────────────────────────────────────
  "UP_default": [
    { label: "Title Deed / Ownership Documents", authority: "Sub-Registrar", required: true },
    { label: "Encumbrance Certificate", authority: "Sub-Registrar", required: true },
    { label: "Approved Layout / Map", authority: "Local Development Authority (e.g., Noida/UPDA)", required: true },
    { label: "Approved Building / Floor Plans", authority: "Development Authority / Local Body", required: true },
    { label: "Project Specifications Document", authority: "Promoter / Architect", required: true },
    { label: "Utilities NOCs (Water / Sewerage / Power / Fire)", authority: "Local Utilities & Fire Dept", required: true },
    { label: "Separate Project Bank Account Details", authority: "Scheduled Bank", required: true },
    { label: "Past 3 Years ITR + Balance Sheet of Promoter", authority: "CA / Income Tax Records", required: true },
  ],

  // ── 6. Delhi (NCT) ───────────────────────────────────────────────────────
  "DL_default": [
    { label: "Legal Title Deed of Land", authority: "Sub-Registrar", required: true },
    { label: "Encumbrance Details / Certificate", authority: "Sub-Registrar", required: true },
    { label: "Collaboration / Development Agreement (if not landowner)", authority: "Promoter & Landowner", required: false },
    { label: "Sanctioned Plan / Layout / Specifications", authority: "Local Body / DDA / MCD / NDMC", required: true },
    { label: "Approvals from Local Authorities (Water / Sewerage / Electricity / Fire)", authority: "Respective Agencies", required: true },
    { label: "Past 3 Years Audited Financials & ITR", authority: "CA / Income Tax", required: true },
    { label: "Project Bank Escrow Account Details", authority: "Scheduled Bank", required: true },
  ],
};

// ── Resolver: find the right checklist for a given state + city ─────────────

/**
 * Resolves the checklist template for a given location.
 *
 * Resolution order:
 *   1. STATE_City  (e.g. "GJ_Surat")   → merge with STATE_default
 *   2. STATE_default (e.g. "GJ_default")
 *   3. "IN_default" (generic India fallback)
 *
 * City-level templates are MERGED with the state default (deduplicated by label).
 */
export function getChecklistForLocation(
  stateCode: string,
  city?: string
): ChecklistItemTemplate[] {
  const normalizedState = stateCode.toUpperCase().trim();
  const normalizedCity = city?.trim().replace(/\s+/g, "_") || "";

  const stateDefaultKey = `${normalizedState}_default`;
  const cityKey = normalizedCity ? `${normalizedState}_${normalizedCity}` : "";

  // 1. Check for city-specific template → merge with state default
  if (cityKey && CHECKLIST_TEMPLATES[cityKey]) {
    const stateItems = CHECKLIST_TEMPLATES[stateDefaultKey] || CHECKLIST_TEMPLATES["IN_default"];
    const cityItems = CHECKLIST_TEMPLATES[cityKey];

    // Merge: state items first, then city items (deduplicate by label)
    const seenLabels = new Set<string>();
    const merged: ChecklistItemTemplate[] = [];

    for (const item of stateItems) {
      seenLabels.add(item.label);
      merged.push(item);
    }
    for (const item of cityItems) {
      if (!seenLabels.has(item.label)) {
        seenLabels.add(item.label);
        merged.push(item);
      }
    }

    return merged;
  }

  // 2. Check for state default
  if (CHECKLIST_TEMPLATES[stateDefaultKey]) {
    return CHECKLIST_TEMPLATES[stateDefaultKey];
  }

  // 3. Fallback to generic India
  return CHECKLIST_TEMPLATES["IN_default"];
}
