import type { Metadata } from "next";
import CalculatorShell from "@/components/calculators/CalculatorShell";
import FarCalculator from "@/components/calculators/FarCalculator";
import { generateSEOMeta } from "@/lib/seo";

export const metadata: Metadata = generateSEOMeta({
  title: "FAR Calculator Bangladesh — Plot Area, Coverage & Approx Floors",
  description:
    "Free FAR calculator for Bangladesh: enter plot area in katha or sqft, road width, ground coverage and the allowable FAR you confirm, to see approximate max total floor area, footprint and floors. FAR ক্যালকুলেটর — জমি, কভারেজ ও আনুমানিক তলা হিসাব। Approximate only, not an authority approval.",
  path: "/far-calculator",
  keywords: [
    "FAR calculator Bangladesh",
    "floor area ratio calculator",
    "FAR calculation Bangladesh",
    "ground coverage calculator",
    "katha to sqft calculator",
    "how many floors can I build Bangladesh",
    "FAR ক্যালকুলেটর",
    "জমিতে কত তলা করা যাবে",
    "কাঠা থেকে বর্গফুট",
    "NRB building plot Bangladesh FAR",
  ],
});

export default function FarCalculatorPage() {
  return (
    <CalculatorShell
      path="/far-calculator"
      leadSource="far-calculator"
      kickerEn="Free calculator"
      kickerBn="ফ্রি ক্যালকুলেটর"
      h1En="FAR Calculator Bangladesh"
      h1Bn="FAR ক্যালকুলেটর — জমিতে কত এরিয়া ও কত তলা?"
      introEn="Enter your plot area (katha or sqft), front road width, ground coverage and the allowable FAR you have confirmed for your plot. You will see the approximate maximum total floor area, building footprint and number of floors — with the formula shown openly."
      introBn="জমির পরিমাণ (কাঠা বা বর্গফুট), সামনের রাস্তার প্রস্থ, গ্রাউন্ড কভারেজ এবং আপনার জমির জন্য নিশ্চিত অনুমোদিত FAR বসান। আনুমানিক সর্বোচ্চ মোট ফ্লোর এরিয়া, ভবনের ফুটপ্রিন্ট ও তলার সংখ্যা দেখতে পাবেন — সূত্রসহ খোলামেলাভাবে।"
      formulas={[
        {
          en: "Max total floor area = plot area (sqft) × allowable FAR you entered.",
          bn: "সর্বোচ্চ মোট ফ্লোর এরিয়া = জমির এরিয়া (বর্গফুট) × আপনার বসানো অনুমোদিত FAR।",
        },
        {
          en: "Max footprint = plot area (sqft) × ground coverage % you entered.",
          bn: "সর্বোচ্চ ফুটপ্রিন্ট = জমির এরিয়া (বর্গফুট) × আপনার বসানো গ্রাউন্ড কভারেজ %।",
        },
        {
          en: "Approx floors = max total floor area ÷ max footprint.",
          bn: "আনুমানিক তলা = সর্বোচ্চ মোট ফ্লোর এরিয়া ÷ সর্বোচ্চ ফুটপ্রিন্ট।",
        },
        {
          en: "1 katha = 720 sqft. Planned total area = footprint × floors you are thinking of; FAR used = planned total area ÷ plot area.",
          bn: "১ কাঠা = ৭২০ বর্গফুট। পরিকল্পিত মোট এরিয়া = ফুটপ্রিন্ট × ভাবা তলার সংখ্যা; ব্যবহৃত FAR = পরিকল্পিত মোট এরিয়া ÷ জমির এরিয়া।",
        },
      ]}
      disclaimerEn="This is approximate arithmetic using the FAR and coverage values you enter — the pre-filled numbers are editable examples, not the legal values for your plot. The allowable FAR, ground coverage, setbacks, height and parking for a real plot depend on its zone, road width and the current rules of RAJUK or your local authority, and approval is decided by that authority. Confirm the values for your plot before designing or buying land on the basis of this result."
      disclaimerBn="এটি আপনার বসানো FAR ও কভারেজ মান দিয়ে করা আনুমানিক হিসাব — আগে থেকে বসানো সংখ্যাগুলো বদলানো যায় এমন উদাহরণ, আপনার জমির আইনি মান নয়। আসল জমির অনুমোদিত FAR, কভারেজ, সেটব্যাক, উচ্চতা ও পার্কিং নির্ভর করে জোন, রাস্তার প্রস্থ এবং রাজউক বা স্থানীয় কর্তৃপক্ষের বর্তমান বিধির উপর, এবং অনুমোদন সেই কর্তৃপক্ষই দেয়। এই ফলাফলের ভিত্তিতে ডিজাইন বা জমি কেনার আগে আপনার জমির মান নিশ্চিত করুন।"
      faqs={[
        {
          qEn: "What is FAR (Floor Area Ratio)?",
          aEn: "FAR is the ratio of a building's total floor area (all floors together) to the plot area. For example, a FAR of 2.0 on a 3,600 sqft plot means a total floor area of about 7,200 sqft spread over the floors. This calculator does that arithmetic with the FAR value you enter.",
          qBn: "FAR (ফ্লোর এরিয়া রেশিও) কী?",
          aBn: "FAR হলো ভবনের মোট ফ্লোর এরিয়া (সব তলা মিলিয়ে) ও জমির এরিয়ার অনুপাত। যেমন ৩,৬০০ বর্গফুট জমিতে FAR ২.০ মানে সব তলা মিলিয়ে প্রায় ৭,২০০ বর্গফুট ফ্লোর এরিয়া। এই ক্যালকুলেটর আপনার বসানো FAR মান দিয়ে সেই হিসাবটাই করে।",
        },
        {
          qEn: "What FAR is allowed for my plot?",
          aEn: "We do not state that here, because it depends on your plot's zone, front road width, plot size and the current rules of RAJUK or your local authority (municipality / development authority), and approval is decided by that authority. Enter the FAR and ground coverage confirmed for your plot — the pre-filled values are only editable examples. If you are unsure, send your plot details on WhatsApp for a free consultation.",
          qBn: "আমার জমিতে কত FAR অনুমোদিত?",
          aBn: "এখানে আমরা তা বলছি না, কারণ এটি নির্ভর করে আপনার জমির জোন, সামনের রাস্তার প্রস্থ, জমির আকার এবং রাজউক বা স্থানীয় কর্তৃপক্ষের (পৌরসভা / উন্নয়ন কর্তৃপক্ষ) বর্তমান বিধির উপর, এবং অনুমোদন সেই কর্তৃপক্ষই দেয়। আপনার জমির জন্য নিশ্চিত FAR ও গ্রাউন্ড কভারেজ বসান — আগে থেকে বসানো মান শুধু বদলানো যায় এমন উদাহরণ। নিশ্চিত না হলে ফ্রি পরামর্শের জন্য WhatsApp-এ জমির বিবরণ পাঠান।",
        },
        {
          qEn: "How many sqft is 1 katha?",
          aEn: "1 katha = 720 sqft in Bangladesh. So 3 katha = 2,160 sqft, 5 katha = 3,600 sqft and 10 katha = 7,200 sqft. The calculator converts both ways as you type.",
          qBn: "১ কাঠা সমান কত বর্গফুট?",
          aBn: "বাংলাদেশে ১ কাঠা = ৭২০ বর্গফুট। অর্থাৎ ৩ কাঠা = ২,১৬০ বর্গফুট, ৫ কাঠা = ৩,৬০০ বর্গফুট এবং ১০ কাঠা = ৭,২০০ বর্গফুট। ক্যালকুলেটর লিখলেই দুই দিকেই রূপান্তর দেখায়।",
        },
        {
          qEn: "Does road width change the result?",
          aEn: "In this calculator the road width is recorded for your consultation; it does not change the arithmetic. In real rules, road width is one of the things authorities use when setting allowable FAR, coverage and height — which is why you enter the resulting FAR and coverage values yourself instead of us guessing them from the road width.",
          qBn: "রাস্তার প্রস্থ কি ফলাফল বদলায়?",
          aBn: "এই ক্যালকুলেটরে রাস্তার প্রস্থ আপনার পরামর্শের জন্য রাখা হয়; হিসাব বদলায় না। আসল বিধিতে অনুমোদিত FAR, কভারেজ ও উচ্চতা ঠিক করার সময় কর্তৃপক্ষ রাস্তার প্রস্থসহ নানা বিষয় দেখে — তাই রাস্তার প্রস্থ থেকে আমরা অনুমান না করে, সেই অনুযায়ী FAR ও কভারেজের মান আপনি নিজে বসান।",
        },
        {
          qEn: "Can I definitely build the number of floors shown?",
          aEn: "No — the floors shown are approximate arithmetic from your entered FAR and coverage. Setbacks, ground coverage, height limits, parking, stair/lift space and the authority's approval all affect the real design. Treat the result as a starting estimate for discussion, not a permission to build.",
          qBn: "দেখানো তলার সংখ্যা কি নিশ্চিতভাবে করা যাবে?",
          aBn: "না — দেখানো তলা আপনার বসানো FAR ও কভারেজ থেকে করা আনুমানিক হিসাব। সেটব্যাক, গ্রাউন্ড কভারেজ, উচ্চতার সীমা, পার্কিং, সিঁড়ি/লিফটের জায়গা এবং কর্তৃপক্ষের অনুমোদন — সবই আসল ডিজাইনে প্রভাব ফেলে। ফলাফলকে আলোচনার শুরুর হিসাব হিসেবে নিন, নির্মাণের অনুমতি হিসেবে নয়।",
        },
      ]}
      related={[
        {
          href: "/rod-cement-calculator",
          labelEn: "Rod & Cement Calculator",
          labelBn: "রড ও সিমেন্ট ক্যালকুলেটর",
          descEn: "Approximate steel (kg/ton) and cement bags for your floor area.",
          descBn: "ফ্লোর এরিয়া অনুযায়ী আনুমানিক রড (কেজি/টন) ও সিমেন্টের ব্যাগ।",
        },
        {
          href: "/cost-estimator",
          labelEn: "Construction Cost Estimator",
          labelBn: "নির্মাণ খরচ ক্যালকুলেটর",
          descEn: "Approximate construction cost range and BOQ analysis.",
          descBn: "আনুমানিক নির্মাণ খরচের পরিসর ও BOQ বিশ্লেষণ।",
        },
        {
          href: "/approval-guide",
          labelEn: "Plan Approval Guide",
          labelBn: "প্ল্যান অনুমোদন গাইড",
          descEn: "Documents and steps for plan submission support.",
          descBn: "প্ল্যান জমা দেওয়ার কাগজপত্র ও ধাপসমূহ।",
        },
        {
          href: "/services",
          labelEn: "Our Services",
          labelBn: "আমাদের সেবাসমূহ",
          descEn: "Design, structural drawing, BOQ and submission support. Fee: Contractual.",
          descBn: "ডিজাইন, স্ট্রাকচারাল ড্রয়িং, BOQ ও জমা দেওয়ার সহায়তা। ফি চুক্তিভিত্তিক।",
        },
      ]}
      whatsappText={`Hello, I used the FAR Calculator and want a free consultation about my plot. My plot details: \n\n[Source: Website - /far-calculator]`}
    >
      <FarCalculator />
    </CalculatorShell>
  );
}
