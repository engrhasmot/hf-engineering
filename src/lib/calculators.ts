/**
 * Transparent, approximate calculator formulas for the public SEO tools:
 *  - /far-calculator          (plot area × user-entered allowable FAR)
 *  - /rod-cement-calculator   (floor area × editable thumb-rule assumptions)
 *
 * Honesty rules baked in here:
 *  - The allowable FAR and ground-coverage values are entered by the user.
 *    Nothing in this file states what any authority (RAJUK, municipality,
 *    development authority) allows for a real plot — that depends on the
 *    plot's zone, road width and the current rules, and is decided by the
 *    authority. Pre-filled numbers are editable examples only.
 *  - Rod/cement figures are thumb-rule ranges, not a BOQ. Real quantities
 *    come from the structural design (spans, loads, soil, foundation).
 *  - No market rate or price lives here. Money is only computed from rates
 *    the user types in themselves.
 */

/** 1 katha = 720 sqft (standard Bangladesh land measure). */
export const SQFT_PER_KATHA = 720;

export function sqftToKatha(sqft: number): number {
  return sqft / SQFT_PER_KATHA;
}

export function kathaToSqft(katha: number): number {
  return katha * SQFT_PER_KATHA;
}

/** Parse a form field into a non-negative number; blank/invalid → 0. */
export function parseNonNegative(value: string): number {
  const n = Number.parseFloat(value);
  return Number.isFinite(n) && n > 0 ? n : 0;
}

/** Grouped number for display, e.g. 12,500 or 3.47. */
export function fmt(n: number, digits = 0): string {
  if (!Number.isFinite(n)) return "0";
  return n.toLocaleString("en-IN", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

/* ------------------------------------------------------------------ FAR */

export interface FarInputs {
  /** Plot area in sqft (already converted from katha if needed). */
  plotSqft: number;
  /** Front road width in feet — recorded for context/consultation only. */
  roadWidthFt: number;
  /** Floors the user is thinking of building (0 = not specified). */
  plannedFloors: number;
  /** Assumed ground coverage, percent of plot (user-entered). */
  coveragePct: number;
  /** Allowable FAR entered by the user (editable example by default). */
  allowableFar: number;
}

export interface FarResult {
  plotSqft: number;
  plotKatha: number;
  /** plotSqft × allowableFar */
  maxTotalFloorAreaSqft: number;
  /** plotSqft × coveragePct / 100 */
  maxFootprintSqft: number;
  /** maxTotalFloorArea / maxFootprint (= FAR ÷ coverage fraction). */
  approxFloorsExact: number;
  /** Whole floors that fit inside approxFloorsExact. */
  approxFloorsWhole: number;
  /** Footprint × plannedFloors (0 when plannedFloors not given). */
  plannedTotalAreaSqft: number;
  /** plannedTotalArea / plotSqft — the FAR the plan would use. */
  plannedFar: number;
  /**
   * maxTotalFloorArea − plannedTotalArea. Positive = headroom left against
   * the FAR value the user entered; negative = over that entered value.
   * This is arithmetic against a user-entered number, not a legal verdict.
   */
  headroomSqft: number;
}

export function calculateFar(input: FarInputs): FarResult {
  const plotSqft = Math.max(0, input.plotSqft);
  const coverageFraction = Math.min(100, Math.max(0, input.coveragePct)) / 100;
  const maxTotalFloorAreaSqft = plotSqft * Math.max(0, input.allowableFar);
  const maxFootprintSqft = plotSqft * coverageFraction;
  const approxFloorsExact =
    maxFootprintSqft > 0 ? maxTotalFloorAreaSqft / maxFootprintSqft : 0;
  const plannedTotalAreaSqft =
    input.plannedFloors > 0 ? maxFootprintSqft * input.plannedFloors : 0;

  return {
    plotSqft,
    plotKatha: sqftToKatha(plotSqft),
    maxTotalFloorAreaSqft,
    maxFootprintSqft,
    approxFloorsExact,
    approxFloorsWhole: Math.floor(approxFloorsExact),
    plannedTotalAreaSqft,
    plannedFar: plotSqft > 0 ? plannedTotalAreaSqft / plotSqft : 0,
    headroomSqft: maxTotalFloorAreaSqft - plannedTotalAreaSqft,
  };
}

/* ----------------------------------------------------------- Rod/cement */

export type StructureType = "rcc-frame" | "mixed" | "load-bearing";

export interface StructureAssumption {
  id: StructureType;
  labelEn: string;
  labelBn: string;
  /** Starting thumb-rule assumption, kg of steel per sqft of floor area. */
  steelKgPerSqft: number;
  /** Starting thumb-rule assumption, cement bags per sqft of floor area. */
  cementBagsPerSqft: number;
}

/**
 * Editable starting assumptions only — the user can overwrite both numbers.
 * They are rough residential thumb rules, not design values.
 */
export const STRUCTURE_ASSUMPTIONS: StructureAssumption[] = [
  {
    id: "rcc-frame",
    labelEn: "RCC frame structure",
    labelBn: "আরসিসি ফ্রেম স্ট্রাকচার",
    steelKgPerSqft: 3.8,
    cementBagsPerSqft: 0.42,
  },
  {
    id: "mixed",
    labelEn: "Mixed (RCC + brick masonry)",
    labelBn: "মিশ্র (আরসিসি + ইটের গাঁথুনি)",
    steelKgPerSqft: 3.0,
    cementBagsPerSqft: 0.4,
  },
  {
    id: "load-bearing",
    labelEn: "Load-bearing brick structure",
    labelBn: "লোড-বেয়ারিং ইটের স্ট্রাকচার",
    steelKgPerSqft: 2.2,
    cementBagsPerSqft: 0.35,
  },
];

export interface RodCementInputs {
  /** Floor area of one floor, sqft. */
  floorAreaSqft: number;
  floors: number;
  /** Editable assumption: kg steel per sqft of total floor area. */
  steelKgPerSqft: number;
  /** Editable assumption: cement bags per sqft of total floor area. */
  cementBagsPerSqft: number;
  /** ± variation shown as a range, percent (e.g. 10 → ±10%). */
  variationPct: number;
  /** Optional user-entered market rate, ৳ per ton of steel (0 = not given). */
  steelRatePerTon: number;
  /** Optional user-entered market rate, ৳ per bag of cement (0 = not given). */
  cementRatePerBag: number;
}

export interface QuantityRange {
  low: number;
  mid: number;
  high: number;
}

export interface RodCementResult {
  /** floorAreaSqft × floors */
  totalFloorAreaSqft: number;
  steelKg: QuantityRange;
  steelTon: QuantityRange;
  cementBags: QuantityRange;
  /**
   * Material money for steel + cement, computed ONLY from rates the user
   * entered. Null when the user entered neither rate — we never show a
   * price of our own.
   */
  userRateCost: { steel: number; cement: number; total: number } | null;
}

function withRange(mid: number, variationPct: number): QuantityRange {
  const v = Math.min(90, Math.max(0, variationPct)) / 100;
  return { low: mid * (1 - v), mid, high: mid * (1 + v) };
}

export function calculateRodCement(input: RodCementInputs): RodCementResult {
  const totalFloorAreaSqft =
    Math.max(0, input.floorAreaSqft) * Math.max(0, input.floors);
  const steelKgMid = totalFloorAreaSqft * Math.max(0, input.steelKgPerSqft);
  const cementBagsMid =
    totalFloorAreaSqft * Math.max(0, input.cementBagsPerSqft);

  const steelKg = withRange(steelKgMid, input.variationPct);
  const steelTon: QuantityRange = {
    low: steelKg.low / 1000,
    mid: steelKg.mid / 1000,
    high: steelKg.high / 1000,
  };
  const cementBags = withRange(cementBagsMid, input.variationPct);

  const hasSteelRate = input.steelRatePerTon > 0;
  const hasCementRate = input.cementRatePerBag > 0;
  const userRateCost =
    hasSteelRate || hasCementRate
      ? {
          steel: hasSteelRate ? steelTon.mid * input.steelRatePerTon : 0,
          cement: hasCementRate ? cementBags.mid * input.cementRatePerBag : 0,
          total:
            (hasSteelRate ? steelTon.mid * input.steelRatePerTon : 0) +
            (hasCementRate ? cementBags.mid * input.cementRatePerBag : 0),
        }
      : null;

  return { totalFloorAreaSqft, steelKg, steelTon, cementBags, userRateCost };
}
