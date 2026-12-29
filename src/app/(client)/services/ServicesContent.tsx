"use client";
import { useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Calculator, CheckCircle2, Clock, FileCheck2, HardHat, Layers, MessageCircle, PencilRuler, Phone, ShieldCheck, Building2, Wallet } from "lucide-react";
import { SITE_STATS } from "@/lib/constants";
import { formatStat, useSiteStats } from "@/lib/use-site-stats";
import { useLanguage } from "@/context/LanguageContext";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const WA = "8801778506500";
const wa = (t: string) => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;

const PLAN = `<svg viewBox="0 0 420 300" fill="none" aria-hidden="true"><rect class="hf-draw" pathLength="100" x="30" y="26" width="360" height="248" stroke="#7FA6CC" stroke-width="2"/><rect class="hf-draw hf-dl1" pathLength="100" x="30" y="26" width="200" height="140" stroke="#F2A900" stroke-width="2.5"/><rect class="hf-draw hf-dl2" pathLength="100" x="230" y="26" width="160" height="96" stroke="#7FA6CC" stroke-width="2"/><rect class="hf-draw hf-dl2" pathLength="100" x="230" y="122" width="160" height="74" stroke="#7FA6CC" stroke-width="2"/><rect class="hf-draw hf-dl3" pathLength="100" x="30" y="166" width="118" height="108" stroke="#7FA6CC" stroke-width="2"/><rect class="hf-draw hf-dl3" pathLength="100" x="148" y="166" width="112" height="108" stroke="#7FA6CC" stroke-width="2"/><rect class="hf-draw hf-dl3" pathLength="100" x="260" y="196" width="130" height="78" stroke="#7FA6CC" stroke-width="2"/><circle cx="130" cy="96" r="26" stroke="rgba(242,169,0,.65)" stroke-width="1.6" stroke-dasharray="4 4"/><g class="hf-fade hf-dl4" fill="#C7D5E6" font-size="12" font-weight="700" text-anchor="middle"><text x="130" y="92">DRAWING</text><text x="130" y="110">DINING</text><text x="310" y="70">BED — 1</text><text x="310" y="163">BED — 2</text><text x="89" y="224">KITCHEN</text><text x="204" y="224">BED — 3</text><text x="325" y="239">BATH</text></g></svg>`;

const VISUALS: Record<string, string> = {
  "2d-plan": `<svg viewBox="0 0 320 150" aria-hidden="true"><rect class="hf-va hf-draw" pathLength="100" x="45" y="24" width="230" height="104"/><path class="hf-vl hf-draw hf-dl1" pathLength="100" d="M165 24v104"/><path class="hf-vl hf-draw hf-dl2" pathLength="100" d="M45 88h120M165 70h110M220 70v58"/><path class="hf-va hf-draw hf-dl3" pathLength="100" d="M165 88a26 26 0 0 1 26 26M220 102a26 26 0 0 0-26 26"/><g class="hf-vt hf-fade hf-dl4" text-anchor="middle"><text x="105" y="54">DRAWING</text><text x="105" y="68">DINING</text><text x="105" y="112">KITCHEN</text><text x="220" y="51">BED — 1</text><text x="192" y="103">BED — 2</text><text x="248" y="103">BATH</text></g></svg>`,
  "3d-design": `<div class="hf-b3d-scene" aria-hidden="true"><span class="hf-b-sun"></span><div class="hf-b3d-wrap"><div class="hf-b3d"><span class="face f-front"></span><span class="face f-back"></span><span class="face f-right"></span><span class="face f-left"></span><span class="face f-top"></span></div><span class="hf-b3d-shadow"></span></div></div>`,
  "structural-bnbc": `<svg viewBox="0 0 320 150" aria-hidden="true"><text class="hf-vta hf-fade hf-dl2" x="292" y="20" text-anchor="middle">LOAD</text><path class="hf-va hf-arrow" d="M95 4v17M88 14l7 9 7-9"/><path class="hf-va hf-arrow" style="animation-delay:.35s" d="M165 4v17M158 14l7 9 7-9"/><path class="hf-va hf-arrow" style="animation-delay:.7s" d="M235 4v17M228 14l7 9 7-9"/><path class="hf-vl hf-draw" pathLength="100" style="stroke-width:5" d="M60 34v92M130 34v92M200 34v92M270 34v92"/><path class="hf-vl hf-draw hf-dl1" pathLength="100" style="stroke-width:4" d="M60 34h210M60 65h210M60 96h210"/><path class="hf-va hf-fade hf-dl3" style="stroke-dasharray:5 5" d="M60 41Q95 53 130 41Q165 53 200 41Q235 53 270 41"/><rect class="hf-vl hf-vfill hf-fade hf-dl4" x="48" y="126" width="234" height="9"/></svg>`,
  boq: `<svg viewBox="0 0 320 150" aria-hidden="true"><text class="hf-vta hf-fade" x="28" y="22">MATERIAL LIST</text><g class="hf-vt"><text x="28" y="46">Rod / Steel</text><text x="28" y="68">Cement</text><text x="28" y="90">Sand &amp; Brick</text><text x="28" y="112">Finishing</text></g><g fill="rgba(143,180,217,.18)"><rect x="122" y="37" width="158" height="11" rx="5.5"/><rect x="122" y="59" width="158" height="11" rx="5.5"/><rect x="122" y="81" width="158" height="11" rx="5.5"/><rect x="122" y="103" width="158" height="11" rx="5.5"/><rect x="122" y="125" width="158" height="11" rx="5.5"/></g><rect class="hf-bar hf-dl1" x="122" y="37" width="140" height="11" rx="5.5" fill="#F2A900"/><rect class="hf-bar hf-dl2" x="122" y="59" width="112" height="11" rx="5.5" fill="#F2A900" opacity=".85"/><rect class="hf-bar hf-dl3" x="122" y="81" width="92" height="11" rx="5.5" fill="#F2A900" opacity=".7"/><rect class="hf-bar hf-dl4" x="122" y="103" width="64" height="11" rx="5.5" fill="#F2A900" opacity=".55"/><text class="hf-vta hf-fade hf-dl5" x="28" y="134">TOTAL</text><rect class="hf-bar hf-dl5" x="122" y="125" width="158" height="11" rx="5.5" fill="#1FA85C"/></svg>`,
  "soil-test": `<svg viewBox="0 0 320 150" aria-hidden="true"><rect class="hf-fade hf-dl1" x="72" y="18" width="148" height="20" fill="#7A5C33"/><rect class="hf-fade hf-dl2" x="72" y="38" width="148" height="32" fill="#9C6B46"/><rect class="hf-fade hf-dl3" x="72" y="70" width="148" height="32" fill="#C9A35C"/><rect class="hf-fade hf-dl4" x="72" y="102" width="148" height="30" fill="#5F7488"/><g class="hf-vt"><text class="hf-fade hf-dl1" x="232" y="32">Top soil</text><text class="hf-fade hf-dl2" x="232" y="58">Clay</text><text class="hf-fade hf-dl3" x="232" y="90">Sand</text><text class="hf-fade hf-dl4" x="232" y="121">Hard layer</text></g><g class="hf-drill"><rect x="131" y="0" width="30" height="7" rx="3.5" fill="#F2A900"/><path d="M146 7v40" stroke="#E2EAF4" stroke-width="3.4" stroke-linecap="round"/><path d="M137 47h18l-9 13z" fill="#F2A900"/></g></svg>`,
  supervision: `<svg viewBox="0 0 320 150" aria-hidden="true"><path d="M292 134V24M260 24h46" fill="none" stroke="rgba(143,180,217,.55)" stroke-width="2.4"/><g class="hf-sway"><path d="M272 24v36" stroke="rgba(143,180,217,.7)" stroke-width="2"/><rect x="261" y="60" width="22" height="13" rx="2" fill="rgba(242,169,0,.65)"/></g><rect x="52" y="14" width="182" height="122" rx="10" fill="rgba(255,255,255,.07)" stroke="#8FB4D9" stroke-width="1.6"/><text class="hf-vta hf-fade" x="70" y="37">SITE CHECKLIST</text><g class="hf-vl"><rect x="70" y="54" width="16" height="16" rx="4"/><rect x="70" y="76" width="16" height="16" rx="4"/><rect x="70" y="98" width="16" height="16" rx="4"/><rect x="70" y="118" width="16" height="16" rx="4"/></g><path class="hf-va hf-draw hf-dl1" pathLength="100" d="M73.5 62l4 4 7-8"/><path class="hf-va hf-draw hf-dl2" pathLength="100" d="M73.5 84l4 4 7-8"/><path class="hf-va hf-draw hf-dl3" pathLength="100" d="M73.5 106l4 4 7-8"/><path class="hf-va hf-draw hf-dl4" pathLength="100" d="M73.5 126l4 4 7-8"/><g class="hf-vt"><text x="97" y="66">Foundation</text><text x="97" y="88">Column &amp; beam</text><text x="97" y="110">Roof casting</text><text x="97" y="130">Material quality</text></g></svg>`,
  "plan-passing": `<svg viewBox="0 0 320 150" aria-hidden="true"><rect x="104" y="13" width="112" height="124" rx="6" fill="#F4F8FC"/><path d="M104 19a6 6 0 0 1 6-6h100a6 6 0 0 1 6 6v14H104z" fill="#0B2A4A"/><text x="160" y="27" text-anchor="middle" fill="#FFC94D" font-size="9.5" font-weight="800" letter-spacing="2">PLAN FILE</text><g fill="#CBD5E1"><rect x="118" y="43" width="84" height="5" rx="2.5"/><rect x="118" y="53" width="84" height="5" rx="2.5"/><rect x="118" y="63" width="58" height="5" rx="2.5"/></g><rect x="118" y="76" width="40" height="32" fill="none" stroke="#94A3B8" stroke-width="1.6"/><g class="hf-stamp"><circle cx="193" cy="106" r="27" fill="rgba(242,169,0,.15)" stroke="#C98A00" stroke-width="3"/><circle cx="193" cy="106" r="21" fill="none" stroke="#C98A00" stroke-width="1.3"/><text x="193" y="104" text-anchor="middle" fill="#A96F00" font-size="9.5" font-weight="800">SUBMITTED</text><text x="193" y="116" text-anchor="middle" fill="#A96F00" font-size="7" font-weight="700">FILE READY</text></g></svg>`,
};
const TAGS: Record<string,string> = {"2d-plan":"2D PLAN","3d-design":"3D DESIGN","structural-bnbc":"STRUCTURAL",boq:"BOQ","soil-test":"SOIL TEST",supervision:"SITE CHECK","plan-passing":"PLAN SUBMISSION"};
const TAGS_BN: Record<string,string> = {"2d-plan":"2D প্ল্যান","3d-design":"3D ডিজাইন","structural-bnbc":"স্ট্রাকচারাল",boq:"BOQ","soil-test":"মাটি পরীক্ষা",supervision:"সাইট চেক","plan-passing":"প্ল্যান জমা"};
/* Bangla labels for the decorative plan/visual SVGs (longest first). */
const SVG_LABELS_BN: [string,string][] = [
  ["MATERIAL LIST","মালামালের তালিকা"],["SITE CHECKLIST","সাইট চেকলিস্ট"],
  ["Sand &amp; Brick","বালি ও ইট"],["Column &amp; beam","কলাম ও বিম"],
  ["Material quality","মালামালের মান"],["Roof casting","ছাদ ঢালাই"],
  ["Rod / Steel","রড / স্টিল"],["Hard layer","শক্ত স্তর"],["Top soil","উপরের মাটি"],
  ["PLAN FILE","প্ল্যান ফাইল"],["SUBMITTED","জমা হয়েছে"],["FILE READY","ফাইল প্রস্তুত"],
  ["Foundation","ফাউন্ডেশন"],["Finishing","ফিনিশিং"],["DRAWING","ড্রয়িং"],
  ["DINING","ডাইনিং"],["KITCHEN","রান্নাঘর"],["Cement","সিমেন্ট"],["Clay","কাদামাটি"],
  ["TOTAL","মোট"],["LOAD","লোড"],["BED","বেড"],["BATH","বাথ"],["Sand","বালি"],
];
const svgBn = (html: string, locale: string) =>
  locale === "bn" ? SVG_LABELS_BN.reduce((h,[en,bn]) => h.split(en).join(bn), html) : html;

const services = [
  {id:"2d-plan",icon:PencilRuler,title:"2D Architectural & Structural Plan",description:"Floor plans, elevations and structural drawings drafted in AutoCAD — precise, buildable and ready for construction.",scope:["Floor plan layouts","Elevation & section drawings","Foundation, column & beam layouts","Plumbing & electrical drafts"],deliveryDays:"7–15 Days",ctaText:"Get a Plan",ctaHref:"/book-appointment",waText:"I am interested in 2D Architectural & Structural Plan.",titleBn:"2D আর্কিটেকচারাল ও স্ট্রাকচারাল প্ল্যান",descriptionBn:"AutoCAD-এ তৈরি ফ্লোর প্ল্যান, এলিভেশন ও স্ট্রাকচারাল ড্রয়িং — নিখুঁত, নির্মাণযোগ্য ও কাজ শুরুর জন্য প্রস্তুত।",scopeBn:["ফ্লোর প্ল্যান লেআউট","এলিভেশন ও সেকশন ড্রয়িং","ফাউন্ডেশন, কলাম ও বিম লেআউট","প্লাম্বিং ও ইলেকট্রিক্যাল ড্রাফট"],deliveryDaysBn:"7–15 দিন",ctaTextBn:"প্ল্যান নিন",waTextBn:"আমি 2D আর্কিটেকচারাল ও স্ট্রাকচারাল প্ল্যান সম্পর্কে আগ্রহী।"},
  {id:"3d-design",icon:Building2,title:"3D Exterior & Interior Design",description:"See your building before a single brick is laid — detailed 3D views of the exterior and interior with materials and lighting.",scope:["Exterior 3D views","Interior design & material selection","Day / night lighting views","Walkthrough on request"],deliveryDays:"5–10 Days",ctaText:"Get 3D Design",ctaHref:"/book-appointment",waText:"I am interested in 3D Exterior & Interior Design.",titleBn:"3D বহির্ভাগ ও অভ্যন্তরীণ ডিজাইন",descriptionBn:"একটি ইট বসানোর আগেই আপনার ভবন দেখুন — মালামাল ও আলোসহ বাইরের ও ভেতরের বিস্তারিত 3D ভিউ।",scopeBn:["বাইরের 3D ভিউ","অভ্যন্তরীণ ডিজাইন ও মালামাল নির্বাচন","দিন / রাতের আলোর ভিউ","চাহিদা অনুযায়ী ওয়াকথ্রু"],deliveryDaysBn:"5–10 দিন",ctaTextBn:"3D ডিজাইন নিন",waTextBn:"আমি 3D বহির্ভাগ ও অভ্যন্তরীণ ডিজাইন সম্পর্কে আগ্রহী।"},
  {id:"structural-bnbc",icon:ShieldCheck,title:"Structural & BNBC Analysis",description:"Structural load analysis and detailing following BNBC 2020 seismic and wind provisions — checked for safety before construction.",scope:["Structural load calculation","Column & beam detailing","Foundation design","Seismic & wind check (BNBC 2020)"],deliveryDays:"7–15 Days",ctaText:"Book Structural Review",ctaHref:"/book-appointment",waText:"I am interested in Structural & BNBC Analysis.",titleBn:"স্ট্রাকচারাল ও BNBC বিশ্লেষণ",descriptionBn:"BNBC 2020-এর ভূমিকম্প ও বাতাসের বিধান অনুসরণ করে স্ট্রাকচারাল লোড বিশ্লেষণ ও ডিটেইলিং — নির্মাণের আগে নিরাপত্তা যাচাই করা হয়।",scopeBn:["স্ট্রাকচারাল লোড হিসাব","কলাম ও বিম ডিটেইলিং","ফাউন্ডেশন ডিজাইন","ভূমিকম্প ও বাতাস যাচাই (BNBC 2020)"],deliveryDaysBn:"7–15 দিন",ctaTextBn:"স্ট্রাকচারাল রিভিউ বুক করুন",waTextBn:"আমি স্ট্রাকচারাল ও BNBC বিশ্লেষণ সম্পর্কে আগ্রহী।"},
  {id:"boq",icon:Calculator,title:"BOQ & Construction Cost Estimation",description:"Item-wise material quantities with current market rates, so you know the budget before you start — no guesswork.",scope:["Rod / steel quantity","Cement, sand & brick estimation","Labour cost projection","Finishing material budget"],deliveryDays:"3–5 Days",ctaText:"Estimate Cost",ctaHref:"/cost-estimator",waText:"I am interested in BOQ & Construction Cost Estimation.",titleBn:"BOQ ও নির্মাণ খরচের হিসাব",descriptionBn:"বর্তমান বাজারদরে আইটেম অনুযায়ী মালামালের পরিমাণ, যাতে কাজ শুরুর আগেই বাজেট জানতে পারেন — কোনো অনুমান নয়।",scopeBn:["রড / স্টিলের পরিমাণ","সিমেন্ট, বালি ও ইটের হিসাব","শ্রমিক খরচের প্রাক্কলন","ফিনিশিং মালামালের বাজেট"],deliveryDaysBn:"3–5 দিন",ctaTextBn:"খরচের হিসাব করুন",waTextBn:"আমি BOQ ও নির্মাণ খরচের হিসাব সম্পর্কে আগ্রহী।"},
  {id:"soil-test",icon:Layers,title:"Soil Test & Land Survey Support",description:"Digital land survey and soil investigation support, so foundation type and depth are decided from measured ground data.",scope:["Digital land survey & boundary layout","Soil test (SPT) coordination","Bearing capacity interpretation","Foundation recommendation"],deliveryDays:"3–7 Days",ctaText:"Request Soil Test & Survey",ctaHref:"/book-appointment",waText:"I am interested in Soil Test & Land Survey Support.",titleBn:"মাটি পরীক্ষা ও জমি জরিপ সহায়তা",descriptionBn:"ডিজিটাল জমি জরিপ ও মাটি পরীক্ষায় সহায়তা, যাতে মাপা মাটির তথ্যের ভিত্তিতে ফাউন্ডেশনের ধরন ও গভীরতা নির্ধারণ করা যায়।",scopeBn:["ডিজিটাল জমি জরিপ ও সীমানা লেআউট","মাটি পরীক্ষা (SPT) সমন্বয়","ভারবহন ক্ষমতা ব্যাখ্যা","ফাউন্ডেশনের সুপারিশ"],deliveryDaysBn:"3–7 দিন",ctaTextBn:"মাটি পরীক্ষা ও জরিপের অনুরোধ করুন",waTextBn:"আমি মাটি পরীক্ষা ও জমি জরিপ সহায়তা সম্পর্কে আগ্রহী।"},
  {id:"supervision",icon:HardHat,title:"On-site Technical Supervision",description:"Site visits at critical construction stages to check the work follows the structural design and material quality.",scope:["Foundation pouring inspection","Column & roof casting supervision","Material quality checking","Safety protocol guidance"],deliveryDays:"During Construction",ctaText:"Book Supervision",ctaHref:"/book-appointment",waText:"I am interested in On-site Technical Supervision.",titleBn:"সাইটে কারিগরি তত্ত্বাবধান",descriptionBn:"নির্মাণের গুরুত্বপূর্ণ ধাপে সাইট ভিজিট করে কাজ স্ট্রাকচারাল ডিজাইন ও মালামালের মান অনুযায়ী হচ্ছে কিনা যাচাই করা হয়।",scopeBn:["ফাউন্ডেশন ঢালাই পরিদর্শন","কলাম ও ছাদ ঢালাই তত্ত্বাবধান","মালামালের মান যাচাই","নিরাপত্তা বিধি নির্দেশনা"],deliveryDaysBn:"নির্মাণ চলাকালে",ctaTextBn:"তত্ত্বাবধান বুক করুন",waTextBn:"আমি সাইটে কারিগরি তত্ত্বাবধান সম্পর্কে আগ্রহী।"},
  {id:"plan-passing",icon:FileCheck2,title:"Plan Preparation & Submission Support",description:"Drawings and documents prepared for submission to Union Parishad, Paurashava, RAJUK or the relevant authority. Approval is decided by the authority and is not guaranteed — we make sure your file is complete and correct.",scope:["Documentation preparation","Soil test report coordination","Submission document support","File progress updates"],deliveryDays:"1–3 Months",ctaText:"Start Submission Support",ctaHref:"/book-appointment",waText:"I am interested in plan preparation and submission support.",titleBn:"প্ল্যান তৈরি ও জমা দেওয়ার সহায়তা",descriptionBn:"ইউনিয়ন পরিষদ, পৌরসভা, RAJUK বা সংশ্লিষ্ট কর্তৃপক্ষের কাছে জমা দেওয়ার জন্য ড্রয়িং ও কাগজপত্র তৈরি করা হয়। অনুমোদনের সিদ্ধান্ত কর্তৃপক্ষের এবং তা নিশ্চিত নয় — আমরা নিশ্চিত করি আপনার ফাইল সম্পূর্ণ ও সঠিক।",scopeBn:["কাগজপত্র প্রস্তুতি","মাটি পরীক্ষার রিপোর্ট সমন্বয়","জমা দেওয়ার কাগজপত্রে সহায়তা","ফাইলের অগ্রগতির আপডেট"],deliveryDaysBn:"1–3 মাস",ctaTextBn:"জমা দেওয়ার সহায়তা শুরু করুন",waTextBn:"আমি প্ল্যান তৈরি ও জমা দেওয়ার সহায়তা সম্পর্কে আগ্রহী।"},
];

function Visual({id}:{id:string}) {
  const { locale } = useLanguage();
  return <div className="hf-svc-visual mb-[18px]"><div className="absolute inset-0" dangerouslySetInnerHTML={{__html:svgBn(VISUALS[id], locale)}}/><span className="absolute left-2.5 bottom-2.5 z-[2] rounded-full border border-accent/45 bg-[#081E36]/80 px-2.5 py-1 text-[10px] font-extrabold tracking-[0.13em] text-[#FFC94D]">{locale === "bn" ? TAGS_BN[id] : TAGS[id]}</span></div>;
}

export function ServicesHero() {
  const { tr, locale } = useLanguage();
  const live = useSiteStats();
  const stats = [
    {value:formatStat(live?.clients),label:tr("Clients","ক্লায়েন্ট")},
    {value:formatStat(live?.projects),label:tr("Projects","প্রজেক্ট")},
    {value:`${SITE_STATS.yearsExperience}+`,label:tr("Years Work Experience","বছরের কাজের অভিজ্ঞতা")},
    {value:formatStat(live?.legalApprovals),label:tr("Approved Plans","অনুমোদিত প্ল্যান")},
  ];
  return <>
    <section className="relative overflow-hidden bg-[linear-gradient(135deg,#081E36,#0B2A4A_55%,#123A63)] text-white">
      <div className="absolute inset-0 opacity-60" style={{backgroundImage:"linear-gradient(rgba(255,255,255,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.045) 1px,transparent 1px)",backgroundSize:"36px 36px"}}/>
      <div className="relative mx-auto grid max-w-7xl items-center gap-9 px-5 pb-12 pt-32 sm:px-8 lg:grid-cols-[1.15fr_.85fr] lg:px-10">
        <div>
          <h1 className="font-heading text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl">{tr("Building Design,","বিল্ডিং ডিজাইন,")} <span className="text-accent">{tr("Planned with Experience","অভিজ্ঞতা দিয়ে পরিকল্পিত")}</span></h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#C7D5E6]">{tr("10+ years of practical work experience in residential building design—2D plans, 3D views, structural design, BOQ and construction guidance, prepared with care for safety, space and budget.","আবাসিক ভবন ডিজাইনে 10+ বছরের বাস্তব কাজের অভিজ্ঞতা—2D প্ল্যান, 3D ভিউ, স্ট্রাকচারাল ডিজাইন, BOQ ও নির্মাণ নির্দেশনা, নিরাপত্তা, জায়গা ও বাজেটের যত্নে তৈরি।")}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={wa(tr("Assalamu alaikum, I want a free consultation about my building project.","আসসালামু আলাইকুম, আমি আমার ভবন প্রজেক্ট সম্পর্কে ফ্রি পরামর্শ চাই।"))} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-accent px-5 font-extrabold text-[#231A00]"><MessageCircle className="h-5 w-5"/>{tr("Free Consultation","ফ্রি পরামর্শ")}</a>
            <a href="tel:+8801778506500" className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-white/35 bg-white/10 px-5 font-extrabold"><Phone className="h-5 w-5"/>01778-506500</a>
          </div>
          <p className="mt-4 text-[13px] font-semibold text-[#9FB4CC]">{tr("Contractual fee · No hidden charge · Advance-based start","চুক্তিভিত্তিক ফি · কোনো গোপন চার্জ নেই · অগ্রিম দিয়ে শুরু")}</p>
          <div className="mt-7 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map(s=><div key={s.label} className="rounded-xl border border-white/15 bg-white/10 p-3 text-center"><p className="font-heading text-xl font-bold">{s.value}</p><p className="mt-0.5 text-[11px] text-white/70">{s.label}</p></div>)}
          </div>
        </div>
        <figure className="hf-hero-plan rounded-2xl border border-white/15 bg-white/5 p-[18px]">
          <div dangerouslySetInnerHTML={{__html:svgBn(PLAN, locale)}}/>
          <figcaption className="mt-3 flex justify-between text-xs font-bold tracking-wide text-[#9FB4CC]"><span>{tr("2D FLOOR PLAN","2D ফ্লোর প্ল্যান")}</span><b className="text-[#FFC94D]">AutoCAD · BNBC 2020</b></figcaption>
        </figure>
      </div>
    </section>
    <section className="border-b border-border bg-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {[[MessageCircle,tr("Free Consultation","ফ্রি পরামর্শ"),tr("Discuss your project before any commitment","কোনো প্রতিশ্রুতির আগে আপনার প্রজেক্ট নিয়ে আলোচনা করুন")],[Wallet,tr("Contractual Fee","চুক্তিভিত্তিক ফি"),tr("Fixed in written quotation before work starts","কাজ শুরুর আগে লিখিত কোটেশনে নির্দিষ্ট")],[ShieldCheck,tr("No Hidden Charge","কোনো গোপন চার্জ নেই"),tr("Scope changes confirmed before extra work","অতিরিক্ত কাজের আগে পরিধির পরিবর্তন নিশ্চিত করা হয়")],[Clock,tr("Clear Delivery Time","স্পষ্ট ডেলিভারির সময়"),tr("Delivery date confirmed in the quotation","কোটেশনে ডেলিভারির তারিখ নিশ্চিত করা হয়")]].map(([Icon,t,d]:any)=>(
          <div key={t} className="flex items-start gap-3 border-border p-5 max-lg:odd:border-r lg:[&:not(:first-child)]:border-l max-sm:border-b">
            <Icon className="mt-0.5 h-6 w-6 shrink-0 text-[#C98A00]"/><p><b className="block text-[14.5px] text-primary">{t}</b><span className="mt-0.5 block text-[12.5px] leading-snug text-muted-foreground">{d}</span></p>
          </div>))}
      </div>
    </section>
  </>;
}

export function ServicesList() {
  const { tr, locale } = useLanguage();
  useEffect(()=>{const h=window.location.hash;if(h)setTimeout(()=>document.getElementById(h.slice(1))?.scrollIntoView({behavior:"smooth"}),200);},[]);
  const steps=[[tr("Free Consultation","ফ্রি পরামর্শ"),tr("Call or WhatsApp. Share your plot, sketch or idea — consultation is free.","কল বা WhatsApp করুন। আপনার প্লট, স্কেচ বা ধারণা জানান — পরামর্শ ফ্রি।")],[tr("Review & Scope","পর্যালোচনা ও পরিধি"),tr("We review your requirements and confirm exactly which services you need.","আমরা আপনার চাহিদা পর্যালোচনা করে ঠিক কোন সেবাগুলো লাগবে তা নিশ্চিত করি।")],[tr("Quotation & Advance","কোটেশন ও অগ্রিম"),tr("Contractual fee fixed in a written quotation. Work starts after advance.","লিখিত কোটেশনে চুক্তিভিত্তিক ফি নির্দিষ্ট করা হয়। অগ্রিমের পর কাজ শুরু হয়।")],[tr("Design & Revision","ডিজাইন ও সংশোধন"),tr("Design prepared and revised with your feedback at each stage.","প্রতিটি ধাপে আপনার মতামত অনুযায়ী ডিজাইন তৈরি ও সংশোধন করা হয়।")],[tr("Delivery & Support","ডেলিভারি ও সহায়তা"),tr("Final drawings delivered; balance paid on delivery. Support continues.","চূড়ান্ত ড্রয়িং দেওয়া হয়; ডেলিভারির সময় বাকি অর্থ পরিশোধ। সহায়তা চলতে থাকে।")]];
  const delivery=[[tr("BOQ & cost estimation","BOQ ও খরচের হিসাব"),tr("3–5 Days","3–5 দিন")],[tr("3D exterior & interior design","3D বহির্ভাগ ও অভ্যন্তরীণ ডিজাইন"),tr("5–10 Days","5–10 দিন")],[tr("Soil test & land survey support","মাটি পরীক্ষা ও জমি জরিপ সহায়তা"),tr("3–7 Days","3–7 দিন")],[tr("2D architectural & structural plan","2D আর্কিটেকচারাল ও স্ট্রাকচারাল প্ল্যান"),tr("7–15 Days","7–15 দিন")],[tr("Structural & BNBC analysis","স্ট্রাকচারাল ও BNBC বিশ্লেষণ"),tr("7–15 Days","7–15 দিন")],[tr("Plan submission support","প্ল্যান জমা দেওয়ার সহায়তা"),tr("1–3 Months","1–3 মাস")],[tr("On-site supervision","সাইটে তত্ত্বাবধান"),tr("During construction","নির্মাণ চলাকালে")]];
  return <section className="bg-[#F8FAFC] pb-16">
    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
      <div className="flex flex-wrap items-end justify-between gap-5 pb-6 pt-12">
        <div><p className="mb-2 text-[11.5px] font-extrabold tracking-[0.18em] text-[#C98A00]">{tr("WHAT WE DO","আমরা যা করি")}</p><h2 className="font-heading text-3xl font-extrabold text-primary">{tr("Our","আমাদের")} <span className="text-[#C98A00]">{tr("services","সেবাসমূহ")}</span></h2></div>
        <p className="max-w-md text-sm leading-relaxed text-muted-foreground">{tr("Seven services covering design, estimation and construction support. Fee for every service is contractual — agreed in writing, never a surprise.","ডিজাইন, হিসাব ও নির্মাণ সহায়তা জুড়ে সাতটি সেবা। প্রতিটি সেবার ফি চুক্তিভিত্তিক — লিখিতভাবে সম্মত, কখনোই চমক নয়।")}</p>
      </div>
      <div className="grid grid-cols-1 gap-[18px] md:grid-cols-2 lg:grid-cols-3">
        {services.map((svc,i)=>{
          const Icon=svc.icon, wide=svc.id==="plan-passing";
          return <article key={svc.id} id={svc.id} className={`flex scroll-mt-28 flex-col rounded-2xl border p-[22px] ${wide?"border-primary bg-primary text-white md:col-span-2 lg:col-span-3 lg:flex-row lg:items-center lg:gap-8":"border-border bg-white"}`}>
            <div className={wide?"lg:flex-1":""}>
              <Visual id={svc.id}/>
              <div className="mb-4 flex items-start justify-between"><div className="grid h-[52px] w-[52px] place-items-center rounded-[14px] bg-[#FFF4D6]"><Icon className="h-7 w-7 text-[#C98A00]"/></div><span className={`font-heading text-3xl font-extrabold leading-none ${wide?"text-white/15":"text-[#E7EDF4]"}`}>0{i+1}</span></div>
              <h3 className={`text-lg font-bold leading-snug ${wide?"text-white":"text-primary"}`}>{tr(svc.title, svc.titleBn)}</h3>
              <p className={`mt-2 text-sm leading-relaxed ${wide?"text-[#C7D5E6]":"text-muted-foreground"}`}>{tr(svc.description, svc.descriptionBn)}</p>
            </div>
            <div className={wide?"lg:w-[340px] lg:shrink-0":"flex flex-1 flex-col"}>
              <ul className="my-4 grid gap-2">{(locale === "bn" ? svc.scopeBn : svc.scope).map(x=><li key={x} className={`flex items-start gap-2 text-[13.5px] font-semibold ${wide?"text-[#E2EAF4]":"text-slate-700"}`}><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600"/>{x}</li>)}</ul>
              <div className={`mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-dashed pt-4 ${wide?"border-white/20":"border-border"}`}>
                <div><small className="block text-[10.5px] font-extrabold tracking-widest text-slate-400">{tr("DELIVERY","ডেলিভারি")}</small><b className={`text-sm ${wide?"text-white":"text-primary"}`}>{tr(svc.deliveryDays, svc.deliveryDaysBn)}</b></div>
                <div><small className="block text-[10.5px] font-extrabold tracking-widest text-slate-400">{tr("FEE","ফি")}</small><b className={`text-sm ${wide?"text-[#FFC94D]":"text-[#C98A00]"}`}>{tr("Contractual","চুক্তিভিত্তিক")}</b></div>
                <a href={wa(tr(svc.waText, svc.waTextBn))} target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center gap-1.5 rounded-[10px] border border-green-200 bg-green-50 px-3.5 text-[13.5px] font-extrabold text-green-700"><MessageCircle className="h-4 w-4"/>WhatsApp</a>
              </div>
              <Link href={svc.ctaHref} className={`mt-3 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-extrabold ${wide?"bg-accent text-[#231A00]":"bg-primary text-white"}`}>{tr(svc.ctaText, svc.ctaTextBn)}<ArrowRight className="h-4 w-4"/></Link>
            </div>
          </article>;
        })}
      </div>

      <div className="pb-6 pt-12"><p className="mb-2 text-[11.5px] font-extrabold tracking-[0.18em] text-[#C98A00]">{tr("HOW IT WORKS","কীভাবে কাজ হয়")}</p><h2 className="font-heading text-3xl font-extrabold text-primary">{tr("Simple, clear","সহজ, স্পষ্ট")} <span className="text-[#C98A00]">{tr("process","প্রক্রিয়া")}</span></h2></div>
      <div className="grid overflow-hidden rounded-2xl border border-border bg-white lg:grid-cols-5">
        {steps.map(([t,d],i)=><div key={t} className="border-border p-5 max-lg:grid max-lg:grid-cols-[34px_1fr] max-lg:gap-x-4 max-lg:[&:not(:first-child)]:border-t lg:[&:not(:first-child)]:border-l"><span className="grid h-[34px] w-[34px] place-items-center rounded-full bg-primary font-heading text-[15px] font-extrabold text-[#FFC94D] max-lg:row-span-2 lg:mb-3.5">{i+1}</span><h3 className="text-[15.5px] font-bold text-primary">{t}</h3><p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">{d}</p></div>)}
      </div>

      <div className="pb-6 pt-12"><p className="mb-2 text-[11.5px] font-extrabold tracking-[0.18em] text-[#C98A00]">{tr("DELIVERY & PAYMENT","ডেলিভারি ও পেমেন্ট")}</p><h2 className="font-heading text-3xl font-extrabold text-primary">{tr("Terms,","শর্তাবলি,")} <span className="text-[#C98A00]">{tr("upfront","আগেই স্পষ্ট")}</span></h2></div>
      <div className="grid gap-[18px] lg:grid-cols-2">
        <div className="rounded-2xl border border-border bg-white p-6"><h3 className="mb-3 flex items-center gap-2.5 text-lg font-bold text-primary"><Clock className="h-5 w-5 text-[#C98A00]"/>{tr("Delivery time","ডেলিভারির সময়")}</h3>
          {delivery.map(([n,t])=><div key={n} className="flex justify-between gap-4 border-b border-dashed border-border py-2.5 text-sm last:border-0"><span className="font-semibold text-slate-700">{n}</span><b className="whitespace-nowrap text-primary">{t}</b></div>)}
        </div>
        <div className="rounded-2xl border border-border bg-white p-6"><h3 className="mb-4 flex items-center gap-2.5 text-lg font-bold text-primary"><Wallet className="h-5 w-5 text-[#C98A00]"/>{tr("Payment terms","পেমেন্টের শর্ত")}</h3>
          <ul className="grid gap-3 text-sm leading-relaxed text-slate-700">
            {[[tr("Contractual fee","চুক্তিভিত্তিক ফি"),tr("fixed in a written quotation before work begins. No fixed price list, because every project is different.","কাজ শুরুর আগে লিখিত কোটেশনে নির্দিষ্ট করা হয়। কোনো নির্দিষ্ট মূল্যতালিকা নেই, কারণ প্রতিটি প্রজেক্ট আলাদা।")],[tr("Advance to start","শুরুতে অগ্রিম"),tr("work begins after advance payment; the balance is paid on delivery.","অগ্রিম পরিশোধের পর কাজ শুরু হয়; বাকি অর্থ ডেলিভারির সময় দেওয়া হয়।")],[tr("No hidden charge","কোনো গোপন চার্জ নেই"),tr("any change in scope is confirmed with you before additional work.","অতিরিক্ত কাজের আগে পরিধির যেকোনো পরিবর্তন আপনার সঙ্গে নিশ্চিত করা হয়।")],[tr("Free consultation","ফ্রি পরামর্শ"),tr("discuss your project first, decide after.","আগে আপনার প্রজেক্ট নিয়ে আলোচনা করুন, তারপর সিদ্ধান্ত নিন।")]].map(([b,d])=><li key={b} className="flex gap-2.5"><CheckCircle2 className="mt-0.5 h-[18px] w-[18px] shrink-0 text-green-600"/><span><b className="text-primary">{b}</b> — {d}</span></li>)}
          </ul>
          <div className="mt-5 flex flex-wrap gap-2"><span className="rounded-full border border-border bg-[#F8FAFC] px-3.5 py-2 text-[13px] font-extrabold text-primary">bKash <b className="text-[#C98A00]">01631-186218</b></span><span className="rounded-full border border-border bg-[#F8FAFC] px-3.5 py-2 text-[13px] font-extrabold text-primary">Nagad <b className="text-[#C98A00]">01631-186218</b></span></div>
        </div>
      </div>

      <div className="relative mt-12 overflow-hidden rounded-[20px] bg-[linear-gradient(135deg,#081E36,#0B2A4A_60%,#123A63)] p-7 text-white sm:p-10 lg:flex lg:items-center lg:gap-9">
        <div className="relative z-[1]"><h2 className="font-heading text-3xl font-extrabold">{tr("Start with a","শুরু করুন")} <span className="text-accent">{tr("free consultation","ফ্রি পরামর্শ দিয়ে")}</span></h2><p className="mt-3 max-w-xl leading-relaxed text-[#C7D5E6]">{tr("Tell us about your plot and what you want to build. We will explain the process, delivery time and contractual fee — clearly, before you decide.","আপনার প্লট ও কী বানাতে চান তা জানান। সিদ্ধান্ত নেওয়ার আগেই আমরা প্রক্রিয়া, ডেলিভারির সময় ও চুক্তিভিত্তিক ফি স্পষ্টভাবে বুঝিয়ে দেব।")}</p></div>
        <div className="relative z-[1] mt-6 grid gap-3 lg:ml-auto lg:mt-0 lg:w-[320px]">
          <a href="tel:+8801778506500" className="flex min-h-[58px] items-center gap-3 rounded-[14px] border border-white/25 bg-white/10 px-5"><Phone className="h-5 w-5 text-[#FFC94D]"/><span><small className="block text-[11px] font-extrabold tracking-widest text-[#9FB4CC]">{tr("CALL","কল করুন")}</small><b className="font-heading text-lg">01778-506500</b></span></a>
          <a href="tel:+8801631186218" className="flex min-h-[58px] items-center gap-3 rounded-[14px] border border-white/25 bg-white/10 px-5"><Phone className="h-5 w-5 text-[#FFC94D]"/><span><small className="block text-[11px] font-extrabold tracking-widest text-[#9FB4CC]">{tr("CALL","কল করুন")}</small><b className="font-heading text-lg">01631-186218</b></span></a>
          <a href={wa(tr("Assalamu alaikum, I want a free consultation about my building project.","আসসালামু আলাইকুম, আমি আমার ভবন প্রজেক্ট সম্পর্কে ফ্রি পরামর্শ চাই।"))} target="_blank" rel="noreferrer" className="flex min-h-[58px] items-center gap-3 rounded-[14px] bg-[#128C4B] px-5"><MessageCircle className="h-5 w-5"/><span><small className="block text-[11px] font-extrabold tracking-widest text-[#C9F0DA]">{tr("WHATSAPP","WhatsApp")}</small><b className="font-heading text-lg">{tr("Chat Now","এখনই চ্যাট করুন")}</b></span></a>
        </div>
      </div>
    </div>
  </section>;
}

/* FAQ — extracted from the server page so it follows the BN/ENG toggle. */
export function ServicesFAQ() {
  const { tr } = useLanguage();
  const faqs = [
    {
      q: tr("What documents are needed for plan submission?", "প্ল্যান জমা দিতে কী কী কাগজপত্র লাগে?"),
      a: tr("Generally, you need the original land deed (Dalil), Mutation (Namjari), CS/RS/SA Khatian, up-to-date land tax receipt (Khajna), a soil test report, and our Architectural & Structural working drawings.", "সাধারণত মূল জমির দলিল, নামজারি, CS/RS/SA খতিয়ান, হালনাগাদ খাজনার রসিদ, মাটি পরীক্ষার রিপোর্ট এবং আমাদের আর্কিটেকচারাল ও স্ট্রাকচারাল ওয়ার্কিং ড্রয়িং লাগে।"),
    },
    {
      q: tr("How long does Union Parishad approval take?", "ইউনিয়ন পরিষদের অনুমোদনে কত সময় লাগে?"),
      a: tr("Typically, Union Parishad approvals take 1 to 2 weeks, provided all your land documents are clear and there are no boundary disputes. Paurashava or Authority review time varies by location, documents and corrections required.", "সাধারণত ইউনিয়ন পরিষদের অনুমোদনে 1 থেকে 2 সপ্তাহ লাগে, যদি আপনার সব জমির কাগজপত্র পরিষ্কার থাকে এবং সীমানা নিয়ে কোনো বিরোধ না থাকে। পৌরসভা বা কর্তৃপক্ষের পর্যালোচনার সময় এলাকা, কাগজপত্র ও প্রয়োজনীয় সংশোধন অনুযায়ী ভিন্ন হয়।"),
    },
    {
      q: tr("Do you supervise the construction directly?", "আপনারা কি সরাসরি নির্মাণ তত্ত্বাবধান করেন?"),
      a: tr("Yes, our engineers can be hired for on-site technical supervision. We highly recommend this for foundation pouring and roof casting to ensure the contractor strictly follows our structural design.", "হ্যাঁ, সাইটে কারিগরি তত্ত্বাবধানের জন্য আমাদের ইঞ্জিনিয়ার নিয়োগ করা যায়। ফাউন্ডেশন ঢালাই ও ছাদ ঢালাইয়ের সময় এটি বিশেষভাবে সুপারিশ করি, যাতে ঠিকাদার আমাদের স্ট্রাকচারাল ডিজাইন কঠোরভাবে অনুসরণ করেন।"),
    },
    {
      q: tr("Can I see a 3D design before construction starts?", "নির্মাণ শুরুর আগে কি 3D ডিজাইন দেখতে পারি?"),
      a: tr("Absolutely. We provide photorealistic 3D exterior and interior views before construction begins, so you can request changes and build with full confidence.", "অবশ্যই। নির্মাণ শুরুর আগেই আমরা বাস্তবসম্মত 3D বাইরের ও ভেতরের ভিউ দিই, যাতে আপনি পরিবর্তন চাইতে পারেন এবং পূর্ণ আত্মবিশ্বাসে নির্মাণ করতে পারেন।"),
    },
    {
      q: tr("How do I make payment for your services?", "আপনাদের সেবার পেমেন্ট কীভাবে করব?"),
      a: tr("All service fees are contractual and confirmed in a fixed quotation after the scope is agreed — no hidden charges. An advance is paid before work begins, and the remaining amount follows the agreed milestones through final delivery. Payment is accepted by bKash and Nagad.", "সব সেবার ফি চুক্তিভিত্তিক এবং পরিধি সম্মত হওয়ার পর নির্দিষ্ট কোটেশনে নিশ্চিত করা হয় — কোনো গোপন চার্জ নেই। কাজ শুরুর আগে অগ্রিম দেওয়া হয়, এবং বাকি অর্থ চূড়ান্ত ডেলিভারি পর্যন্ত সম্মত ধাপ অনুযায়ী দেওয়া হয়। bKash ও Nagad-এ পেমেন্ট নেওয়া হয়।"),
    },
  ];
  return (
    <section className="py-24 bg-muted/30 border-t border-border">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold font-heading mb-4">
            {tr("Frequently Asked Questions", "সাধারণ জিজ্ঞাসা")}
          </h2>
          <p className="text-muted-foreground">
            {tr("Common questions about building plan approvals and our services in Bangladesh.", "বাংলাদেশে ভবনের প্ল্যান অনুমোদন ও আমাদের সেবা সম্পর্কে সাধারণ প্রশ্ন।")}
          </p>
        </div>
        <Accordion
          defaultValue={["item-1"]}
          className="w-full bg-card rounded-xl shadow-sm border border-border px-6"
        >
          {faqs.map((faq, i) => (
            <AccordionItem key={faq.q} value={`item-${i + 1}`}>
              <AccordionTrigger className="text-left font-semibold">{faq.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">{faq.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
