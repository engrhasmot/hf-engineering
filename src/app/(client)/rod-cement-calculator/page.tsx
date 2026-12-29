import type { Metadata } from "next";
import CalculatorShell from "@/components/calculators/CalculatorShell";
import RodCementCalculator from "@/components/calculators/RodCementCalculator";
import { generateSEOMeta } from "@/lib/seo";

export const metadata: Metadata = generateSEOMeta({
  title: "Rod & Cement Calculator Bangladesh — Steel kg/Ton & Cement Bags",
  description:
    "Free rod and cement calculator for Bangladesh: enter floor area, floors and structure type, edit the steel kg/sqft and cement bags/sqft assumptions, and see an approximate quantity range. রড ও সিমেন্ট ক্যালকুলেটর — কেজি/টন ও ব্যাগের আনুমানিক হিসাব। Thumb-rule range only, not a BOQ; no rate is pre-filled.",
  path: "/rod-cement-calculator",
  keywords: [
    "rod cement calculator Bangladesh",
    "steel quantity calculator building",
    "how much rod per sqft Bangladesh",
    "cement bags per sqft calculator",
    "rod ton calculator house",
    "building material quantity calculator",
    "রড সিমেন্ট ক্যালকুলেটর",
    "প্রতি বর্গফুটে কত রড লাগে",
    "সিমেন্ট কত ব্যাগ লাগবে",
    "NRB house construction materials Bangladesh",
  ],
});

export default function RodCementCalculatorPage() {
  return (
    <CalculatorShell
      path="/rod-cement-calculator"
      leadSource="rod-cement-calculator"
      kickerEn="Free calculator"
      kickerBn="ফ্রি ক্যালকুলেটর"
      h1En="Rod & Cement Calculator Bangladesh"
      h1Bn="রড ও সিমেন্ট ক্যালকুলেটর — কত কেজি রড, কত ব্যাগ সিমেন্ট?"
      introEn="Enter your floor area, number of floors and structure type. The steel (kg per sqft) and cement (bags per sqft) assumptions are editable, and the result is shown as an approximate range in kg, ton and bags — with the formula shown openly. No market rate is pre-filled; money is only calculated from rates you type in."
      introBn="ফ্লোর এরিয়া, তলার সংখ্যা ও স্ট্রাকচারের ধরন বসান। রড (প্রতি বর্গফুটে কেজি) ও সিমেন্টের (প্রতি বর্গফুটে ব্যাগ) ধারণা বদলানো যায়, আর ফলাফল কেজি, টন ও ব্যাগে আনুমানিক পরিসর হিসেবে দেখানো হয় — সূত্রসহ খোলামেলাভাবে। কোনো বাজারদর আগে থেকে বসানো নেই; টাকার হিসাব শুধু আপনার বসানো দরেই হয়।"
      formulas={[
        {
          en: "Total floor area = floor area of one floor (sqft) × number of floors.",
          bn: "মোট ফ্লোর এরিয়া = এক তলার ফ্লোর এরিয়া (বর্গফুট) × তলার সংখ্যা।",
        },
        {
          en: "Steel (rod) kg = total floor area × steel assumption (kg/sqft) you set; ton = kg ÷ 1,000.",
          bn: "রড (কেজি) = মোট ফ্লোর এরিয়া × আপনার বসানো রডের ধারণা (কেজি/বর্গফুট); টন = কেজি ÷ ১,০০০।",
        },
        {
          en: "Cement bags = total floor area × cement assumption (bags/sqft) you set.",
          bn: "সিমেন্টের ব্যাগ = মোট ফ্লোর এরিয়া × আপনার বসানো সিমেন্টের ধারণা (ব্যাগ/বর্গফুট)।",
        },
        {
          en: "Range = result ± the variation % you set. Money, only if you enter rates: steel ton × your ৳/ton + cement bags × your ৳/bag.",
          bn: "পরিসর = ফলাফল ± আপনার বসানো তারতম্য %। টাকার হিসাব শুধু দর বসালে: রডের টন × আপনার ৳/টন + সিমেন্টের ব্যাগ × আপনার ৳/ব্যাগ।",
        },
      ]}
      disclaimerEn="This is a thumb-rule quantity range, not a BOQ (Bill of Quantities). Real rod and cement quantities come from the structural design — spans, column/beam sizes, loads, soil condition, foundation type, concrete grade and wastage all change the numbers, sometimes by a lot. Do not order materials or fix a construction budget from this result alone; get a design-based BOQ first. Any money figure shown uses only the market rates you entered — it is not our quotation, and material prices change with the market."
      disclaimerBn="এটি আনুমানিক পরিমাণের পরিসর, BOQ (বিল অব কোয়ান্টিটিস) নয়। আসল রড ও সিমেন্টের পরিমাণ আসে স্ট্রাকচারাল ডিজাইন থেকে — স্প্যান, কলাম/বিমের আকার, লোড, মাটির অবস্থা, ফাউন্ডেশনের ধরন, কংক্রিটের গ্রেড ও অপচয় — সবই সংখ্যা বদলে দেয়, কখনো অনেকটাই। শুধু এই ফলাফল দিয়ে মালামাল অর্ডার বা নির্মাণ বাজেট ঠিক করবেন না; আগে ডিজাইনভিত্তিক BOQ করুন। টাকার হিসাব দেখালে তা শুধু আপনার বসানো বাজারদরেই — এটি আমাদের কোটেশন নয়, এবং মালামালের দাম বাজারের সঙ্গে বদলায়।"
      faqs={[
        {
          qEn: "How much rod (steel) is needed per sqft?",
          aEn: "There is no single fixed number — it depends on the structural design. As an editable starting assumption this calculator uses 3.8 kg/sqft for an RCC frame, 3.0 kg/sqft for mixed RCC + masonry and 2.2 kg/sqft for load-bearing brick, applied to the total floor area. Change the assumption to match your design or BOQ, and read the result as a range.",
          qBn: "প্রতি বর্গফুটে কত রড লাগে?",
          aBn: "একটি নির্দিষ্ট সংখ্যা নেই — এটি স্ট্রাকচারাল ডিজাইনের উপর নির্ভর করে। বদলানো যায় এমন শুরুর ধারণা হিসেবে এই ক্যালকুলেটর আরসিসি ফ্রেমে ৩.৮ কেজি/বর্গফুট, মিশ্র আরসিসি + গাঁথুনিতে ৩.০ কেজি/বর্গফুট এবং লোড-বেয়ারিং ইটে ২.২ কেজি/বর্গফুট ধরে, মোট ফ্লোর এরিয়ার উপর। আপনার ডিজাইন বা BOQ অনুযায়ী ধারণা বদলে নিন, আর ফলাফল পরিসর হিসেবে পড়ুন।",
        },
        {
          qEn: "How many cement bags per sqft?",
          aEn: "Again it depends on the design, concrete grade and how much brickwork and plaster the building has. The editable starting assumptions here are 0.42 bags/sqft for RCC frame, 0.40 for mixed and 0.35 for load-bearing brick, applied to the total floor area. Your design-based BOQ will give the real figure.",
          qBn: "প্রতি বর্গফুটে কত ব্যাগ সিমেন্ট লাগে?",
          aBn: "এটিও ডিজাইন, কংক্রিটের গ্রেড এবং ভবনে ইটের গাঁথুনি ও প্লাস্টারের পরিমাণের উপর নির্ভর করে। এখানে বদলানো যায় এমন শুরুর ধারণা: আরসিসি ফ্রেমে ০.৪২ ব্যাগ/বর্গফুট, মিশ্রতে ০.৪০ এবং লোড-বেয়ারিং ইটে ০.৩৫, মোট ফ্লোর এরিয়ার উপর। সঠিক সংখ্যা দেবে আপনার ডিজাইনভিত্তিক BOQ।",
        },
        {
          qEn: "Is this result a BOQ?",
          aEn: "No. A BOQ is measured item by item from the architectural and structural drawings — rod by diameter, cement, sand, stone, bricks and labour, with specifications. This calculator only multiplies floor area by editable thumb-rule assumptions to give a rough range for early budgeting and discussion.",
          qBn: "এই ফলাফল কি BOQ?",
          aBn: "না। BOQ তৈরি হয় আর্কিটেকচারাল ও স্ট্রাকচারাল ড্রয়িং থেকে আইটেম ধরে ধরে মেপে — ডায়ামিটার অনুযায়ী রড, সিমেন্ট, বালি, পাথর, ইট ও মজুরি, স্পেসিফিকেশনসহ। এই ক্যালকুলেটর শুধু ফ্লোর এরিয়াকে বদলানো যায় এমন আনুমানিক ধারণা দিয়ে গুণ করে শুরুর বাজেট ও আলোচনার জন্য মোটামুটি পরিসর দেয়।",
        },
        {
          qEn: "Why is the result a range instead of one number?",
          aEn: "Because soil, foundation type, spans, floor height, concrete grade and wastage can move real quantities up or down. The ± range (10% by default, editable) keeps that uncertainty visible instead of pretending one exact figure exists before design.",
          qBn: "ফলাফল একটি সংখ্যা না হয়ে পরিসর কেন?",
          aBn: "কারণ মাটি, ফাউন্ডেশনের ধরন, স্প্যান, তলার উচ্চতা, কংক্রিটের গ্রেড ও অপচয় আসল পরিমাণ বাড়াতে-কমাতে পারে। ± পরিসর (ডিফল্ট ১০%, বদলানো যায়) ডিজাইনের আগে একটি নিখুঁত সংখ্যা আছে এমন ভান না করে সেই অনিশ্চয়তা চোখে দেখায়।",
        },
        {
          qEn: "What will the rod and cement cost?",
          aEn: "Material prices change with the market, so we do not pre-fill or publish a rate here. If you type in today's steel rate (৳/ton) and cement rate (৳/bag) yourself, the calculator multiplies them by the approximate quantities. That figure is from your rates, not our quotation. For design/BOQ services, our fee is contractual and agreed before work begins.",
          qBn: "রড ও সিমেন্টের খরচ কত হবে?",
          aBn: "মালামালের দাম বাজারের সঙ্গে বদলায়, তাই এখানে আমরা কোনো দর আগে থেকে বসাই না বা প্রকাশ করি না। আজকের রডের দর (৳/টন) ও সিমেন্টের দর (৳/ব্যাগ) নিজে বসালে ক্যালকুলেটর আনুমানিক পরিমাণ দিয়ে গুণ করে দেয়। সেই হিসাব আপনার দরে, আমাদের কোটেশন নয়। ডিজাইন/BOQ সেবার ক্ষেত্রে আমাদের ফি চুক্তিভিত্তিক এবং কাজ শুরুর আগেই ঠিক করা হয়।",
        },
      ]}
      related={[
        {
          href: "/far-calculator",
          labelEn: "FAR Calculator",
          labelBn: "FAR ক্যালকুলেটর",
          descEn: "Approximate max floor area, footprint and floors for your plot.",
          descBn: "জমির আনুমানিক সর্বোচ্চ ফ্লোর এরিয়া, ফুটপ্রিন্ট ও তলা।",
        },
        {
          href: "/cost-estimator",
          labelEn: "Construction Cost Estimator",
          labelBn: "নির্মাণ খরচ ক্যালকুলেটর",
          descEn: "Approximate construction cost range and BOQ analysis.",
          descBn: "আনুমানিক নির্মাণ খরচের পরিসর ও BOQ বিশ্লেষণ।",
        },
        {
          href: "/services",
          labelEn: "Our Services",
          labelBn: "আমাদের সেবাসমূহ",
          descEn: "Design, structural drawing, BOQ and submission support. Fee: Contractual.",
          descBn: "ডিজাইন, স্ট্রাকচারাল ড্রয়িং, BOQ ও জমা দেওয়ার সহায়তা। ফি চুক্তিভিত্তিক।",
        },
        {
          href: "/book-appointment",
          labelEn: "Book Appointment",
          labelBn: "অ্যাপয়েন্টমেন্ট নিন",
          descEn: "Free consultation about your plot and building plan.",
          descBn: "জমি ও ভবন পরিকল্পনা নিয়ে ফ্রি পরামর্শ।",
        },
      ]}
      whatsappText={`Hello, I used the Rod & Cement Calculator and want a free consultation about my building. My details: \n\n[Source: Website - /rod-cement-calculator]`}
    >
      <RodCementCalculator />
    </CalculatorShell>
  );
}
