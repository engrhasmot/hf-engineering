"use client";

import { useMemo, useState } from "react";
import {
  calculateFar,
  fmt,
  kathaToSqft,
  parseNonNegative,
  sqftToKatha,
} from "@/lib/calculators";
import { NumberField, ResultCta, ResultRow } from "./CalculatorFields";

/**
 * FAR calculator (client). The allowable FAR and ground coverage are
 * entered by the user — pre-filled numbers are editable examples, never
 * a statement of what any authority allows for a real plot.
 */
export default function FarCalculator() {
  const [unit, setUnit] = useState<"katha" | "sqft">("katha");
  const [plotValue, setPlotValue] = useState("5");
  const [roadWidthFt, setRoadWidthFt] = useState("20");
  const [plannedFloors, setPlannedFloors] = useState("");
  const [coveragePct, setCoveragePct] = useState("60");
  const [allowableFar, setAllowableFar] = useState("2.0");

  const plotSqft =
    unit === "katha"
      ? kathaToSqft(parseNonNegative(plotValue))
      : parseNonNegative(plotValue);

  const result = useMemo(
    () =>
      calculateFar({
        plotSqft,
        roadWidthFt: parseNonNegative(roadWidthFt),
        plannedFloors: parseNonNegative(plannedFloors),
        coveragePct: parseNonNegative(coveragePct),
        allowableFar: parseNonNegative(allowableFar),
      }),
    [plotSqft, roadWidthFt, plannedFloors, coveragePct, allowableFar]
  );

  const hasPlan = parseNonNegative(plannedFloors) > 0;
  const overEnteredFar = hasPlan && result.headroomSqft < 0;

  const whatsappText = [
    "Hello, I used the FAR Calculator and want a free consultation.",
    `Plot: ${fmt(result.plotSqft)} sqft (${fmt(result.plotKatha, 2)} katha), road width ${roadWidthFt || "-"} ft`,
    `Allowable FAR I entered: ${allowableFar || "-"}, ground coverage I entered: ${coveragePct || "-"}%`,
    `Approx max total floor area: ${fmt(result.maxTotalFloorAreaSqft)} sqft, max footprint: ${fmt(result.maxFootprintSqft)} sqft, approx floors: ${fmt(result.approxFloorsExact, 2)}`,
    hasPlan
      ? `Floors I am thinking of: ${plannedFloors} (planned total ${fmt(result.plannedTotalAreaSqft)} sqft, FAR used ${fmt(result.plannedFar, 2)})`
      : null,
    "[Source: Website - /far-calculator]",
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <div className="rounded-[20px] border border-[#e4e0d4] bg-white p-5 shadow-[0_10px_30px_rgba(18,35,66,0.06)] sm:p-6">
      <div className="grid gap-6 lg:grid-cols-[1fr_400px]">
        {/* Inputs */}
        <div>
          <h2 className="font-heading text-lg font-extrabold text-[#0B2A4A]">
            Your plot <span className="text-[#b97c1e]">· আপনার জমি</span>
          </h2>

          <div className="mt-4">
            <span className="block text-[13px] font-bold text-[#0B2A4A]">
              Plot area unit{" "}
              <span className="font-semibold text-[#b97c1e]">· জমির একক</span>
            </span>
            <div className="mt-1.5 inline-flex rounded-full border border-[#d8d2c2] bg-[#fffdf8] p-1">
              {(
                [
                  { id: "katha", label: "Katha · কাঠা" },
                  { id: "sqft", label: "Sqft · বর্গফুট" },
                ] as const
              ).map((option) => (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={unit === option.id}
                  onClick={() => setUnit(option.id)}
                  className={`min-h-9 rounded-full px-4 text-[13px] font-extrabold transition ${
                    unit === option.id
                      ? "bg-[#0B2A4A] text-white"
                      : "text-[#5b6b87] hover:text-[#0B2A4A]"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <NumberField
              id="far-plot-area"
              labelEn={unit === "katha" ? "Plot area (katha)" : "Plot area (sqft)"}
              labelBn={unit === "katha" ? "জমির পরিমাণ (কাঠা)" : "জমির পরিমাণ (বর্গফুট)"}
              value={plotValue}
              onChange={setPlotValue}
              unit={unit === "katha" ? "katha" : "sqft"}
              placeholder={unit === "katha" ? "e.g. 5" : "e.g. 3600"}
              hintEn={`= ${fmt(plotSqft)} sqft = ${fmt(sqftToKatha(plotSqft), 2)} katha (1 katha = 720 sqft)`}
              hintBn="১ কাঠা = ৭২০ বর্গফুট"
            />
            <NumberField
              id="far-road-width"
              labelEn="Front road width"
              labelBn="সামনের রাস্তার প্রস্থ"
              value={roadWidthFt}
              onChange={setRoadWidthFt}
              unit="ft"
              placeholder="e.g. 20"
              hintEn="Recorded for your consultation. Allowable FAR/coverage depend on your authority's rules for your plot and road — enter those values below."
              hintBn="পরামর্শের জন্য রাখা হয়। অনুমোদিত FAR/কভারেজ কর্তৃপক্ষের বিধির উপর নির্ভর করে — সেই মান নিচে বসান।"
            />
            <NumberField
              id="far-allowable"
              labelEn="Allowable FAR (you enter it)"
              labelBn="অনুমোদিত FAR (আপনি বসান)"
              value={allowableFar}
              onChange={setAllowableFar}
              unit="FAR"
              step="0.1"
              placeholder="e.g. 2.0"
              hintEn="Example value pre-filled — replace it with the FAR your authority/consultant confirms for your plot. We do not state the legal value."
              hintBn="উদাহরণ মান দেওয়া আছে — আপনার জমির জন্য কর্তৃপক্ষ/পরামর্শকের নিশ্চিত FAR বসান। আইনি মান আমরা বলছি না।"
            />
            <NumberField
              id="far-coverage"
              labelEn="Ground coverage (you enter it)"
              labelBn="গ্রাউন্ড কভারেজ (আপনি বসান)"
              value={coveragePct}
              onChange={setCoveragePct}
              unit="%"
              max="100"
              placeholder="e.g. 60"
              hintEn="Share of the plot the building footprint may cover. Example pre-filled — edit to your confirmed value."
              hintBn="জমির কত অংশে ভবন বসবে। উদাহরণ দেওয়া আছে — নিশ্চিত মান বসান।"
            />
            <NumberField
              id="far-planned-floors"
              labelEn="Floors you are thinking of (optional)"
              labelBn="যত তলা ভাবছেন (ঐচ্ছিক)"
              value={plannedFloors}
              onChange={setPlannedFloors}
              unit="floors"
              step="1"
              placeholder="e.g. 6"
              hintEn="We compare it against the FAR value you entered above."
              hintBn="উপরে বসানো FAR মানের সঙ্গে তুলনা করা হবে।"
            />
          </div>
        </div>

        {/* Results */}
        <div className="flex flex-col">
          <h2 className="font-heading text-lg font-extrabold text-[#0B2A4A]">
            Approximate result{" "}
            <span className="text-[#b97c1e]">· আনুমানিক ফলাফল</span>
          </h2>
          <div className="mt-4 space-y-2.5" aria-live="polite">
            <ResultRow
              highlight
              labelEn="Max total floor area"
              labelBn="সর্বোচ্চ মোট ফ্লোর এরিয়া"
              value={`${fmt(result.maxTotalFloorAreaSqft)} sqft`}
              sub={`${fmt(result.plotSqft)} sqft × FAR ${allowableFar || "0"}`}
            />
            <ResultRow
              labelEn="Max footprint (ground floor)"
              labelBn="সর্বোচ্চ ফুটপ্রিন্ট (নিচতলা)"
              value={`${fmt(result.maxFootprintSqft)} sqft`}
              sub={`${fmt(result.plotSqft)} sqft × ${coveragePct || "0"}% coverage`}
            />
            <ResultRow
              labelEn="Approx floors at that footprint"
              labelBn="ওই ফুটপ্রিন্টে আনুমানিক তলা"
              value={`${fmt(result.approxFloorsExact, 2)} floors`}
              sub={`About ${fmt(result.approxFloorsWhole)} full floors · প্রায় ${fmt(result.approxFloorsWhole)}টি পূর্ণ তলা`}
            />
            {hasPlan ? (
              <>
                <ResultRow
                  labelEn="Your plan: total area"
                  labelBn="আপনার পরিকল্পনা: মোট এরিয়া"
                  value={`${fmt(result.plannedTotalAreaSqft)} sqft`}
                  sub={`${fmt(result.maxFootprintSqft)} sqft × ${plannedFloors} floors · FAR used ${fmt(result.plannedFar, 2)}`}
                />
                <ResultRow
                  labelEn={
                    overEnteredFar
                      ? "Over the FAR you entered"
                      : "Headroom vs the FAR you entered"
                  }
                  labelBn={
                    overEnteredFar
                      ? "বসানো FAR-এর চেয়ে বেশি"
                      : "বসানো FAR অনুযায়ী বাকি"
                  }
                  value={`${fmt(Math.abs(result.headroomSqft))} sqft`}
                  sub={
                    overEnteredFar
                      ? "Compared only with your entered value — not an authority decision. · শুধু বসানো মানের সঙ্গে তুলনা, কর্তৃপক্ষের সিদ্ধান্ত নয়।"
                      : "Compared only with your entered value — not an authority decision. · শুধু বসানো মানের সঙ্গে তুলনা, কর্তৃপক্ষের সিদ্ধান্ত নয়।"
                  }
                />
              </>
            ) : null}
          </div>
          <div className="mt-4">
            <ResultCta leadSource="far-calculator-result" whatsappText={whatsappText} />
          </div>
        </div>
      </div>
    </div>
  );
}
