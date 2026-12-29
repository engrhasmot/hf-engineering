"use client";

import { useRef } from "react";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage, type Locale } from "@/context/LanguageContext";

interface EstimateData {
  totalArea: number;
  floors: number;
  areaPerFloor: number;
  quality: string;
  rate: number;
  minCost: number;
  maxCost: number;
  breakdown: Record<string, { label: string; percentage: number; min: number; max: number }>;
}

interface Props {
  result: EstimateData;
  clientName: string;
  clientPhone: string;
}

function formatBDT(val: number, locale: Locale = "en") {
  if (val >= 10000000) return `${(val / 10000000).toFixed(2)} ${locale === "bn" ? "কোটি টাকা" : "Crore BDT"}`;
  return `${(val / 100000).toFixed(2)} ${locale === "bn" ? "লক্ষ টাকা" : "Lakh BDT"}`;
}

// Breakdown labels come from the API in English; keys are known, so the
// PDF shows the paired label for the active language (fallback: API label).
const BREAKDOWN_LABELS: Record<string, { en: string; bn: string }> = {
  civil: { en: "Civil Structure & Foundation", bn: "সিভিল স্ট্রাকচার ও ফাউন্ডেশন" },
  finishing: { en: "Finishing Works (Tiles, Paint, Doors/Windows)", bn: "ফিনিশিং কাজ (টাইলস, রং, দরজা/জানালা)" },
  electrical: { en: "Plumbing & Electrical", bn: "প্লাম্বিং ও ইলেকট্রিক্যাল" },
  fees: { en: "Architecture, Engineering & Supervision", bn: "আর্কিটেকচার, ইঞ্জিনিয়ারিং ও সুপারভিশন" },
};

const QUALITY_LABELS: Record<string, { en: string; bn: string }> = {
  standard: { en: "Standard", bn: "স্ট্যান্ডার্ড" },
  premium: { en: "Premium", bn: "প্রিমিয়াম" },
  luxury: { en: "Luxury", bn: "লাক্সারি" },
};

function formatNum(val: number) {
  return `৳ ${val.toLocaleString("en-BD")}`;
}

export default function EstimatePDFExport({ result, clientName, clientPhone }: Props) {
  const { locale, tr } = useLanguage();
  const printRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    const el = printRef.current;
    if (!el) return;

    const printWindow = window.open("", "_blank", "width=900,height=700");
    if (!printWindow) return;

    const today = new Date().toLocaleDateString(locale === "bn" ? "bn-BD" : "en-BD", {
      day: "2-digit", month: "long", year: "numeric",
    });
    const refNo = `TH-EST-${Date.now().toString().slice(-6)}`;

    printWindow.document.write(`
<!DOCTYPE html>
<html lang="${locale}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${tr("Cost Estimate — HF Design & Engineering Solutions", "খরচের হিসাব — HF Design & Engineering Solutions")}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Segoe UI', Arial, sans-serif; color: #1a1a2e; background: #fff; }
    .page { width: 210mm; min-height: 297mm; margin: 0 auto; padding: 12mm 14mm; }

    /* Header */
    .header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 3px solid #d4a017; padding-bottom: 12px; margin-bottom: 20px; }
    .company-name { font-size: 20px; font-weight: 900; color: #1a1a2e; letter-spacing: -0.5px; }
    .company-slogan { font-size: 11px; color: #888; margin-top: 2px; }
    .company-contact { text-align: right; font-size: 10.5px; color: #555; line-height: 1.6; }
    
    /* Title Banner */
    .title-banner { background: linear-gradient(135deg, #1a1a2e, #2d2d4e); color: #fff; border-radius: 10px; padding: 18px 24px; margin-bottom: 20px; display: flex; justify-content: space-between; align-items: center; }
    .title-banner h1 { font-size: 18px; font-weight: 800; }
    .title-banner .ref { font-size: 11px; background: rgba(212,160,23,0.2); border: 1px solid #d4a017; color: #d4a017; padding: 4px 10px; border-radius: 6px; font-weight: 700; }

    /* Client Info */
    .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 20px; }
    .info-box { background: #f8f9fc; border: 1px solid #e5e7eb; border-radius: 8px; padding: 12px 16px; }
    .info-box .label { font-size: 9px; text-transform: uppercase; letter-spacing: 1px; color: #888; font-weight: 700; margin-bottom: 4px; }
    .info-box .value { font-size: 14px; font-weight: 700; color: #1a1a2e; }
    .info-box .sub { font-size: 11px; color: #666; margin-top: 2px; }

    /* Cost Highlight */
    .cost-highlight { background: linear-gradient(135deg, #d4a01715, #d4a01730); border: 2px solid #d4a017; border-radius: 12px; padding: 20px 24px; text-align: center; margin-bottom: 24px; }
    .cost-highlight .label { font-size: 11px; text-transform: uppercase; letter-spacing: 1.5px; color: #888; font-weight: 700; }
    .cost-highlight .amount { font-size: 30px; font-weight: 900; color: #1a1a2e; margin: 6px 0; }
    .cost-highlight .sub { font-size: 12px; color: #666; }
    .cost-highlight .badges { display: flex; justify-content: center; gap: 10px; margin-top: 12px; flex-wrap: wrap; }
    .badge { background: #fff; border: 1px solid #e5e7eb; border-radius: 6px; padding: 5px 12px; font-size: 11px; font-weight: 600; color: #1a1a2e; }

    /* Breakdown Table */
    .section-title { font-size: 13px; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; color: #1a1a2e; margin-bottom: 12px; padding-bottom: 6px; border-bottom: 2px solid #e5e7eb; }
    table { width: 100%; border-collapse: collapse; margin-bottom: 24px; }
    thead tr { background: #1a1a2e; color: #fff; }
    thead th { padding: 10px 14px; text-align: left; font-size: 11px; font-weight: 700; letter-spacing: 0.5px; }
    thead th:last-child { text-align: right; }
    tbody tr { border-bottom: 1px solid #f0f0f0; }
    tbody tr:last-child { border-bottom: 2px solid #e5e7eb; font-weight: 700; background: #f8f9fc; }
    td { padding: 10px 14px; font-size: 12px; }
    td:last-child { text-align: right; }
    .bar-cell { width: 100px; }
    .bar-bg { background: #e5e7eb; border-radius: 4px; height: 6px; }
    .bar-fill { background: #d4a017; height: 6px; border-radius: 4px; }

    /* Progress row */
    .pct { font-size: 11px; color: #888; font-weight: 600; }

    /* Disclaimer */
    .disclaimer { background: #fffbeb; border-left: 4px solid #d4a017; padding: 12px 16px; font-size: 10.5px; color: #666; line-height: 1.7; border-radius: 0 8px 8px 0; margin-bottom: 20px; }

    /* Footer */
    .footer { border-top: 2px solid #e5e7eb; padding-top: 12px; display: flex; justify-content: space-between; align-items: center; }
    .footer-left { font-size: 10px; color: #888; }
    .footer-right { text-align: right; font-size: 10px; color: #888; }
    .footer-brand { font-size: 12px; font-weight: 800; color: #1a1a2e; }

    @media print {
      body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      .page { margin: 0; padding: 10mm 12mm; }
    }
  </style>
</head>
<body>
<div class="page">

  <!-- Header -->
  <div class="header">
    <div>
      <div class="company-name">${"HF DESIGN & ENGINEERING SOLUTIONS"}</div>
      <div class="company-slogan">${tr("Planned Design, Safe Construction", "পরিকল্পিত নকশা, নিরাপদ নির্মাণ")}</div>
    </div>
    <div class="company-contact">
      ${tr("Dhaka, Bangladesh", "ঢাকা, বাংলাদেশ")}<br/>
      📞 01631-186218 | 01778-506500<br/>
      🌐 hf-engineering.vercel.app/contact
    </div>
  </div>

  <!-- Title Banner -->
  <div class="title-banner">
    <div>
      <h1>${tr("Construction Cost Estimate Report", "নির্মাণ খরচের হিসাব প্রতিবেদন")}</h1>
      <div style="font-size:12px; color:rgba(255,255,255,0.7); margin-top:4px;">${tr("Prepared on", "প্রস্তুত করা হয়েছে")} ${today}</div>
    </div>
    <div class="ref">${tr("Ref:", "রেফারেন্স:")} ${refNo}</div>
  </div>

  <!-- Client + Project Info -->
  <div class="info-grid">
    <div class="info-box">
      <div class="label">${tr("Prepared For", "যার জন্য প্রস্তুত")}</div>
      <div class="value">${clientName || tr("Valued Client", "সম্মানিত ক্লায়েন্ট")}</div>
      <div class="sub">📞 ${clientPhone || "—"}</div>
    </div>
    <div class="info-box">
      <div class="label">${tr("Project Details", "প্রজেক্টের বিবরণ")}</div>
      <div class="value">${result.areaPerFloor.toLocaleString()} ${tr("Sq.Ft", "বর্গফুট")} × ${result.floors} ${tr("Floor(s)", "তলা")}</div>
      <div class="sub">${tr("Total Built Area:", "মোট নির্মিত এলাকা:")} ${result.totalArea.toLocaleString()} ${tr("Sq.Ft", "বর্গফুট")}</div>
    </div>
    <div class="info-box">
      <div class="label">${tr("Construction Quality", "নির্মাণের মান")}</div>
      <div class="value" style="text-transform:capitalize">${QUALITY_LABELS[result.quality]?.[locale] ?? result.quality}</div>
      <div class="sub">${tr("Rate:", "হার:")} ৳${result.rate.toLocaleString()} ${tr("per Sq.Ft", "প্রতি বর্গফুট")}</div>
    </div>
    <div class="info-box">
      <div class="label">${tr("Report Date", "প্রতিবেদনের তারিখ")}</div>
      <div class="value">${today}</div>
      <div class="sub">${tr("Valid for 30 days from issue date", "ইস্যুর তারিখ থেকে ৩০ দিনের জন্য বৈধ")}</div>
    </div>
  </div>

  <!-- Cost Highlight -->
  <div class="cost-highlight">
    <div class="label">${tr("Estimated Construction Cost Range", "আনুমানিক নির্মাণ খরচের পরিসর")}</div>
    <div class="amount">${formatBDT(result.minCost, locale)} – ${formatBDT(result.maxCost, locale)}</div>
    <div class="sub">${tr("Bangladeshi Taka (BDT) • Excluding Land Cost", "বাংলাদেশি টাকা (BDT) • জমির খরচ ছাড়া")}</div>
    <div class="badges">
      <div class="badge">${tr("Min:", "সর্বনিম্ন:")} ${formatNum(result.minCost)}</div>
      <div class="badge">${tr("Max:", "সর্বোচ্চ:")} ${formatNum(result.maxCost)}</div>
      <div class="badge">${tr("Avg:", "গড়:")} ${formatNum(Math.round((result.minCost + result.maxCost) / 2))}</div>
    </div>
  </div>

  <!-- Breakdown Table -->
  <div class="section-title">${tr("Detailed Cost Breakdown", "বিস্তারিত খরচের বিভাজন")}</div>
  <table>
    <thead>
      <tr>
        <th>#</th>
        <th>${tr("Work Category", "কাজের বিভাগ")}</th>
        <th>${tr("% Share", "% অংশ")}</th>
        <th class="bar-cell">${tr("Progress", "অগ্রগতি")}</th>
        <th>${tr("Min Amount", "সর্বনিম্ন পরিমাণ")}</th>
        <th>${tr("Max Amount", "সর্বোচ্চ পরিমাণ")}</th>
      </tr>
    </thead>
    <tbody>
      ${Object.entries(result.breakdown).map(([key, item], i) => `
      <tr>
        <td>${i + 1}</td>
        <td>${BREAKDOWN_LABELS[key]?.[locale] ?? item.label}</td>
        <td class="pct">${item.percentage}%</td>
        <td>
          <div class="bar-bg"><div class="bar-fill" style="width:${item.percentage}%"></div></div>
        </td>
        <td>${formatNum(item.min)}</td>
        <td>${formatNum(item.max)}</td>
      </tr>`).join("")}
      <tr>
        <td></td>
        <td><strong>${tr("Total Estimated Cost", "মোট আনুমানিক খরচ")}</strong></td>
        <td class="pct">100%</td>
        <td></td>
        <td><strong>${formatNum(result.minCost)}</strong></td>
        <td><strong>${formatNum(result.maxCost)}</strong></td>
      </tr>
    </tbody>
  </table>

  <!-- Disclaimer -->
  <div class="disclaimer">
    <strong>⚠️ ${tr("Important Disclaimer:", "গুরুত্বপূর্ণ দাবিত্যাগ:")}</strong> ${tr("This estimate is a preliminary approximation based on current average market rates in Bangladesh. Actual costs may vary based on land conditions, material price fluctuations, labour rates, structural complexity, and contractor agreements. This report does not constitute a contract or binding quotation. For an accurate Bill of Quantities (BOQ), please contact our engineering team for a site visit and detailed assessment.", "এই হিসাব বাংলাদেশের বর্তমান গড় বাজারদরের ওপর ভিত্তি করে একটি প্রাথমিক অনুমান। জমির অবস্থা, মালামালের দামের ওঠানামা, শ্রমিকের মজুরি, স্ট্রাকচারাল জটিলতা ও ঠিকাদারের চুক্তির ওপর প্রকৃত খরচ ভিন্ন হতে পারে। এই প্রতিবেদন কোনো চুক্তি বা বাধ্যতামূলক কোটেশন নয়। নির্ভুল বিল অব কোয়ান্টিটিজ (BOQ)-এর জন্য সাইট ভিজিট ও বিস্তারিত মূল্যায়নের জন্য আমাদের ইঞ্জিনিয়ারিং টিমের সাথে যোগাযোগ করুন।")}
  </div>

  <!-- Footer -->
  <div class="footer">
    <div class="footer-left">
      <div class="footer-brand">${"HF Design & Engineering Solutions"}</div>
      ${tr("Dhaka, Bangladesh, Bangladesh", "ঢাকা, বাংলাদেশ, বাংলাদেশ")}
    </div>
    <div class="footer-right">
      ${tr("Ref:", "রেফারেন্স:")} ${refNo} • ${today}<br/>
      ${tr("This document is computer generated.", "এই নথিটি কম্পিউটারে তৈরি।")}
    </div>
  </div>

</div>
<script>window.onload = () => { window.print(); window.onafterprint = () => window.close(); }</script>
</body>
</html>`);
    printWindow.document.close();
  };

  // Hidden printable div (not actually rendered in main page, just used for ref)
  return (
    <>
      <div ref={printRef} className="hidden" />
      <Button
        type="button"
        variant="outline"
        onClick={handlePrint}
        className="w-full h-14 text-base font-bold border-primary text-primary hover:bg-primary hover:text-primary-foreground gap-2"
      >
        <Download className="w-5 h-5" />
        {tr("Download PDF Report", "PDF প্রতিবেদন ডাউনলোড করুন")}
      </Button>
    </>
  );
}
