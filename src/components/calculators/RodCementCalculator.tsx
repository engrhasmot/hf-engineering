"use client";

import { useMemo, useState } from "react";
import {
  calculateRodCement,
  fmt,
  parseNonNegative,
  STRUCTURE_ASSUMPTIONS,
  type StructureType,
} from "@/lib/calculators";
import { NumberField, ResultCta, ResultRow } from "./CalculatorFields";

/**
 * Rod & cement quantity calculator (client). Thumb-rule assumptions are
 * editable, results are shown as a ± range, and money is only computed
 * from market rates the user types in — no rate is pre-filled by us.
 * This is not a BOQ.
 */
export default function RodCementCalculator() {
  const [floorAreaSqft, setFloorAreaSqft] = useState("1200");
  const [floors, setFloors] = useState("5");
  const [structure, setStructure] = useState<StructureType>("rcc-frame");
  const [steelKgPerSqft, setSteelKgPerSqft] = useState("3.8");
  const [cementBagsPerSqft, setCementBagsPerSqft] = useState("0.42");
  const [variationPct, setVariationPct] = useState("10");
  const [steelRatePerTon, setSteelRatePerTon] = useState("");
  const [cementRatePerBag, setCementRatePerBag] = useState("");

  const result = useMemo(
    () =>
      calculateRodCement({
        floorAreaSqft: parseNonNegative(floorAreaSqft),
        floors: parseNonNegative(floors),
        steelKgPerSqft: parseNonNegative(steelKgPerSqft),
        cementBagsPerSqft: parseNonNegative(cementBagsPerSqft),
        variationPct: parseNonNegative(variationPct),
        steelRatePerTon: parseNonNegative(steelRatePerTon),
        cementRatePerBag: parseNonNegative(cementRatePerBag),
      }),
    [
      floorAreaSqft,
      floors,
      steelKgPerSqft,
      cementBagsPerSqft,
      variationPct,
      steelRatePerTon,
      cementRatePerBag,
    ]
  );

  const structureLabel =
    STRUCTURE_ASSUMPTIONS.find((item) => item.id === structure)?.labelEn ?? "";

  function handleStructureChange(next: StructureType) {
    setStructure(next);
    const assumption = STRUCTURE_ASSUMPTIONS.find((item) => item.id === next);
    if (assumption) {
      setSteelKgPerSqft(String(assumption.steelKgPerSqft));
      setCementBagsPerSqft(String(assumption.cementBagsPerSqft));
    }
  }

  const whatsappText = [
    "Hello, I used the Rod & Cement Calculator and want a free consultation.",
    `Floor area: ${floorAreaSqft || "-"} sqft × ${floors || "-"} floors = ${fmt(result.totalFloorAreaSqft)} sqft total, structure: ${structureLabel}`,
    `Assumptions I used: steel ${steelKgPerSqft || "-"} kg/sqft, cement ${cementBagsPerSqft || "-"} bags/sqft (±${variationPct || "0"}%)`,
    `Approx steel (rod): ${fmt(result.steelKg.mid)} kg (${fmt(result.steelTon.mid, 2)} ton), range ${fmt(result.steelKg.low)}–${fmt(result.steelKg.high)} kg`,
    `Approx cement: ${fmt(Math.ceil(result.cementBags.mid))} bags, range ${fmt(Math.ceil(result.cementBags.low))}–${fmt(Math.ceil(result.cementBags.high))} bags`,
    result.userRateCost
      ? `At rates I entered (steel ৳${steelRatePerTon || "-"}/ton, cement ৳${cementRatePerBag || "-"}/bag): about ৳${fmt(result.userRateCost.total)} for rod + cement`
      : null,
    "[Source: Website - /rod-cement-calculator]",
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <div className="rounded-[20px] border border-[#e4e0d4] bg-white p-5 shadow-[0_10px_30px_rgba(18,35,66,0.06)] sm:p-6">
      <div className="grid gap-6 lg:grid-cols-[1fr_400px]">
        {/* Inputs */}
        <div>
          <h2 className="font-heading text-lg font-extrabold text-[#0B2A4A]">
            Your building <span className="text-[#b97c1e]">· আপনার ভবন</span>
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <NumberField
              id="rod-floor-area"
              labelEn="Floor area (one floor)"
              labelBn="এক তলার ফ্লোর এরিয়া"
              value={floorAreaSqft}
              onChange={setFloorAreaSqft}
              unit="sqft"
              placeholder="e.g. 1200"
            />
            <NumberField
              id="rod-floors"
              labelEn="Number of floors"
              labelBn="তলার সংখ্যা"
              value={floors}
              onChange={setFloors}
              unit="floors"
              step="1"
              placeholder="e.g. 5"
            />
            <div className="sm:col-span-2">
              <label
                htmlFor="rod-structure"
                className="block text-[13px] font-bold leading-snug text-[#0B2A4A]"
              >
                Structure type{" "}
                <span className="font-semibold text-[#b97c1e]">· স্ট্রাকচারের ধরন</span>
              </label>
              <select
                id="rod-structure"
                value={structure}
                onChange={(event) =>
                  handleStructureChange(event.target.value as StructureType)
                }
                className="mt-1.5 min-h-11 w-full rounded-xl border border-[#d8d2c2] bg-[#fffdf8] px-3.5 text-[15px] font-semibold text-[#16233c] outline-none transition focus:border-[#e9a63a] focus:ring-2 focus:ring-[#e9a63a]/30"
              >
                {STRUCTURE_ASSUMPTIONS.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.labelEn} · {item.labelBn}
                  </option>
                ))}
              </select>
              <p className="mt-1 text-[12px] leading-relaxed text-[#5b6b87]">
                Choosing a structure fills the starting assumptions below — you
                can edit both numbers.
                <span className="block text-[#8494ad]">
                  স্ট্রাকচার বাছলে নিচের শুরুর ধারণা বসবে — দুটি সংখ্যাই বদলাতে পারবেন।
                </span>
              </p>
            </div>
            <NumberField
              id="rod-steel-assumption"
              labelEn="Steel assumption (editable)"
              labelBn="রডের ধারণা (বদলানো যাবে)"
              value={steelKgPerSqft}
              onChange={setSteelKgPerSqft}
              unit="kg/sqft"
              step="0.1"
              placeholder="e.g. 3.8"
              hintEn="Thumb-rule kg of rod per sqft of total floor area."
              hintBn="মোট ফ্লোর এরিয়ার প্রতি বর্গফুটে আনুমানিক রড (কেজি)।"
            />
            <NumberField
              id="rod-cement-assumption"
              labelEn="Cement assumption (editable)"
              labelBn="সিমেন্টের ধারণা (বদলানো যাবে)"
              value={cementBagsPerSqft}
              onChange={setCementBagsPerSqft}
              unit="bags/sqft"
              step="0.01"
              placeholder="e.g. 0.42"
              hintEn="Thumb-rule cement bags per sqft of total floor area."
              hintBn="মোট ফ্লোর এরিয়ার প্রতি বর্গফুটে আনুমানিক সিমেন্ট (ব্যাগ)।"
            />
            <NumberField
              id="rod-variation"
              labelEn="Range shown (± %)"
              labelBn="পরিসর (± %)"
              value={variationPct}
              onChange={setVariationPct}
              unit="%"
              max="90"
              placeholder="e.g. 10"
              hintEn="Results are shown as a range, not one fixed number."
              hintBn="ফলাফল একটি নির্দিষ্ট সংখ্যা নয়, পরিসর হিসেবে দেখানো হয়।"
            />
          </div>

          <h3 className="mt-6 font-heading text-[15px] font-extrabold text-[#0B2A4A]">
            Your market rates (optional){" "}
            <span className="text-[#b97c1e]">· আপনার বাজারদর (ঐচ্ছিক)</span>
          </h3>
          <p className="mt-1 text-[12px] leading-relaxed text-[#5b6b87]">
            We do not pre-fill any rate. Type today&apos;s rate yourself if you
            want a rod + cement money figure.
            <span className="block text-[#8494ad]">
              আমরা কোনো দর বসাই না। রড + সিমেন্টের টাকার হিসাব চাইলে আজকের দর
              নিজে বসান।
            </span>
          </p>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            <NumberField
              id="rod-steel-rate"
              labelEn="Steel rate (you enter it)"
              labelBn="রডের দর (আপনি বসান)"
              value={steelRatePerTon}
              onChange={setSteelRatePerTon}
              unit="৳/ton"
              placeholder="Your rate"
            />
            <NumberField
              id="rod-cement-rate"
              labelEn="Cement rate (you enter it)"
              labelBn="সিমেন্টের দর (আপনি বসান)"
              value={cementRatePerBag}
              onChange={setCementRatePerBag}
              unit="৳/bag"
              placeholder="Your rate"
            />
          </div>
        </div>

        {/* Results */}
        <div className="flex flex-col">
          <h2 className="font-heading text-lg font-extrabold text-[#0B2A4A]">
            Approximate quantity{" "}
            <span className="text-[#b97c1e]">· আনুমানিক পরিমাণ</span>
          </h2>
          <div className="mt-4 space-y-2.5" aria-live="polite">
            <ResultRow
              labelEn="Total floor area"
              labelBn="মোট ফ্লোর এরিয়া"
              value={`${fmt(result.totalFloorAreaSqft)} sqft`}
              sub={`${floorAreaSqft || "0"} sqft × ${floors || "0"} floors`}
            />
            <ResultRow
              highlight
              labelEn="Steel (rod)"
              labelBn="রড"
              value={`${fmt(result.steelKg.mid)} kg`}
              sub={`${fmt(result.totalFloorAreaSqft)} sqft × ${steelKgPerSqft || "0"} kg/sqft · range ±${variationPct || "0"}%: ${fmt(result.steelKg.low)}–${fmt(result.steelKg.high)} kg`}
            />
            <ResultRow
              labelEn="Steel (rod) in ton"
              labelBn="রড (টনে)"
              value={`${fmt(result.steelTon.mid, 2)} ton`}
              sub={`Range ±${variationPct || "0"}%: ${fmt(result.steelTon.low, 2)}–${fmt(result.steelTon.high, 2)} ton`}
            />
            <ResultRow
              highlight
              labelEn="Cement"
              labelBn="সিমেন্ট"
              value={`${fmt(Math.ceil(result.cementBags.mid))} bags`}
              sub={`${fmt(result.totalFloorAreaSqft)} sqft × ${cementBagsPerSqft || "0"} bags/sqft · range ±${variationPct || "0"}%: ${fmt(Math.ceil(result.cementBags.low))}–${fmt(Math.ceil(result.cementBags.high))} bags`}
            />
            {result.userRateCost ? (
              <ResultRow
                labelEn="Rod + cement at your rates"
                labelBn="আপনার দরে রড + সিমেন্ট"
                value={`৳${fmt(result.userRateCost.total)}`}
                sub={`Steel ৳${fmt(result.userRateCost.steel)} + cement ৳${fmt(result.userRateCost.cement)} — from rates you entered, not our quotation. · আপনার বসানো দরে, আমাদের কোটেশন নয়।`}
              />
            ) : null}
          </div>
          <p className="mt-3 text-[12px] leading-relaxed text-[#5b6b87]">
            Thumb-rule range only — not a BOQ. Real quantity comes from the
            structural design.
            <span className="block text-[#8494ad]">
              শুধু আনুমানিক পরিসর — BOQ নয়। সঠিক পরিমাণ স্ট্রাকচারাল ডিজাইন থেকে আসে।
            </span>
          </p>
          <div className="mt-4">
            <ResultCta
              leadSource="rod-cement-calculator-result"
              whatsappText={whatsappText}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
