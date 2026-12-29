import { MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

/**
 * Small shared pieces for the client calculator components:
 * bilingual number fields, result rows and the result CTA buttons.
 * (Imported by client components, so these render on the client.)
 */

interface NumberFieldProps {
  id: string;
  labelEn: string;
  labelBn: string;
  value: string;
  onChange: (value: string) => void;
  unit?: string;
  placeholder?: string;
  hintEn?: string;
  hintBn?: string;
  step?: string;
  min?: string;
  max?: string;
}

export function NumberField(props: NumberFieldProps) {
  return (
    <div>
      <label
        htmlFor={props.id}
        className="block text-[13px] font-bold leading-snug text-[#0B2A4A]"
      >
        {props.labelEn}{" "}
        <span className="font-semibold text-[#b97c1e]">· {props.labelBn}</span>
      </label>
      <div className="relative mt-1.5">
        <input
          id={props.id}
          type="number"
          inputMode="decimal"
          value={props.value}
          onChange={(event) => props.onChange(event.target.value)}
          placeholder={props.placeholder}
          step={props.step ?? "any"}
          min={props.min ?? "0"}
          max={props.max}
          className="min-h-11 w-full rounded-xl border border-[#d8d2c2] bg-[#fffdf8] px-3.5 pr-16 text-[15px] font-semibold text-[#16233c] outline-none transition placeholder:font-normal placeholder:text-[#a3aec2] focus:border-[#e9a63a] focus:ring-2 focus:ring-[#e9a63a]/30"
        />
        {props.unit ? (
          <span className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-[12px] font-bold text-[#8494ad]">
            {props.unit}
          </span>
        ) : null}
      </div>
      {props.hintEn ? (
        <p className="mt-1 text-[12px] leading-relaxed text-[#5b6b87]">
          {props.hintEn}
          {props.hintBn ? (
            <span className="block text-[#8494ad]">{props.hintBn}</span>
          ) : null}
        </p>
      ) : null}
    </div>
  );
}

interface ResultRowProps {
  labelEn: string;
  labelBn: string;
  value: string;
  sub?: string;
  highlight?: boolean;
}

export function ResultRow(props: ResultRowProps) {
  return (
    <div
      className={`flex items-start justify-between gap-3 rounded-xl px-3.5 py-2.5 ${
        props.highlight
          ? "border border-[#e9a63a]/50 bg-[#fdf6e7]"
          : "bg-[#f4f1e8]"
      }`}
    >
      <span className="text-[13px] font-semibold leading-snug text-[#3d4c66]">
        {props.labelEn}
        <span className="block text-[12px] font-medium text-[#8494ad]">
          {props.labelBn}
        </span>
      </span>
      <span className="text-right">
        <span
          className={`block text-[16px] font-extrabold leading-snug ${
            props.highlight ? "text-[#b97c1e]" : "text-[#0B2A4A]"
          }`}
        >
          {props.value}
        </span>
        {props.sub ? (
          <span className="block text-[12px] font-medium text-[#5b6b87]">
            {props.sub}
          </span>
        ) : null}
      </span>
    </div>
  );
}

interface ResultCtaProps {
  /** Analytics lead-source tag, e.g. "far-calculator-result". */
  leadSource: string;
  /** Full WhatsApp message, including the result summary and its source. */
  whatsappText: string;
}

/** WhatsApp-my-result + call buttons shown under a calculator result. */
export function ResultCta({ leadSource, whatsappText }: ResultCtaProps) {
  const whatsappHref = `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(
    whatsappText
  )}`;
  const callHref = `tel:+88${SITE_CONFIG.phone.replace(/-/g, "")}`;
  return (
    <div>
      <div className="flex flex-col gap-2.5 sm:flex-row">
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          data-lead-source={`${leadSource}-whatsapp`}
          className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-br from-[#f6c15c] to-[#e9a63a] px-5 text-sm font-extrabold text-[#1a1206] transition hover:brightness-105"
        >
          <MessageCircle className="h-4 w-4 shrink-0" />
          Send this result on WhatsApp {SITE_CONFIG.phoneSecondary}
        </a>
        <a
          href={callHref}
          data-lead-source={`${leadSource}-call`}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#0B2A4A]/25 px-5 text-sm font-extrabold text-[#0B2A4A] transition hover:bg-[#0B2A4A]/5"
        >
          <Phone className="h-4 w-4 shrink-0" />
          Call {SITE_CONFIG.phone}
        </a>
      </div>
      <p className="mt-2 text-center text-[12px] text-[#5b6b87]">
        Free consultation · ফ্রি পরামর্শ · Fee: Contractual (ফি চুক্তিভিত্তিক)
      </p>
    </div>
  );
}
