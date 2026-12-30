"use client";
import { useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Calculator, CheckCircle2, Clock, Compass, Droplets, FileCheck2, Layers, ListChecks, Ruler, MessageCircle, PencilRuler, Phone, ShieldCheck, Building2, Wallet, Zap } from "lucide-react";
import { SITE_STATS } from "@/lib/constants";
import { formatStat, useSiteStats } from "@/lib/use-site-stats";
import { useLanguage } from "@/context/LanguageContext";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const WA = "8801778506500";
const wa = (t: string) => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;

const PLAN = `<svg viewBox="0 0 420 300" fill="none" aria-hidden="true"><rect class="hf-draw" pathLength="100" x="30" y="26" width="360" height="248" stroke="#7FA6CC" stroke-width="2"/><rect class="hf-draw hf-dl1" pathLength="100" x="30" y="26" width="200" height="140" stroke="#F2A900" stroke-width="2.5"/><rect class="hf-draw hf-dl2" pathLength="100" x="230" y="26" width="160" height="96" stroke="#7FA6CC" stroke-width="2"/><rect class="hf-draw hf-dl2" pathLength="100" x="230" y="122" width="160" height="74" stroke="#7FA6CC" stroke-width="2"/><rect class="hf-draw hf-dl3" pathLength="100" x="30" y="166" width="118" height="108" stroke="#7FA6CC" stroke-width="2"/><rect class="hf-draw hf-dl3" pathLength="100" x="148" y="166" width="112" height="108" stroke="#7FA6CC" stroke-width="2"/><rect class="hf-draw hf-dl3" pathLength="100" x="260" y="196" width="130" height="78" stroke="#7FA6CC" stroke-width="2"/><circle cx="130" cy="96" r="26" stroke="rgba(242,169,0,.65)" stroke-width="1.6" stroke-dasharray="4 4"/><g class="hf-fade hf-dl4" fill="#C7D5E6" font-size="12" font-weight="700" text-anchor="middle"><text x="130" y="92">DRAWING</text><text x="130" y="110">DINING</text><text x="310" y="70">BED — 1</text><text x="310" y="163">BED — 2</text><text x="89" y="224">KITCHEN</text><text x="204" y="224">BED — 3</text><text x="325" y="239">BATH</text></g></svg>`;

const VISUALS: Record<string, string> = {
  "architectural-drawing": `<svg viewBox="0 0 320 150" aria-hidden="true"><rect class="hf-va hf-draw" pathLength="100" x="45" y="24" width="230" height="104"/><path class="hf-vl hf-draw hf-dl1" pathLength="100" d="M165 24v104"/><path class="hf-vl hf-draw hf-dl2" pathLength="100" d="M45 88h120M165 70h110M220 70v58"/><path class="hf-va hf-draw hf-dl3" pathLength="100" d="M165 88a26 26 0 0 1 26 26M220 102a26 26 0 0 0-26 26"/><g class="hf-vt hf-fade hf-dl4" text-anchor="middle"><text x="105" y="54">DRAWING</text><text x="105" y="68">DINING</text><text x="105" y="112">KITCHEN</text><text x="220" y="51">BED — 1</text><text x="192" y="103">BED — 2</text><text x="248" y="103">BATH</text></g></svg>`,
  "3d-design": `<div class="hf-b3d-scene" aria-hidden="true"><span class="hf-b-sun"></span><div class="hf-b3d-wrap"><div class="hf-b3d"><span class="face f-front"></span><span class="face f-back"></span><span class="face f-right"></span><span class="face f-left"></span><span class="face f-top"></span></div><span class="hf-b3d-shadow"></span></div></div>`,
  "structural-drawing": `<svg viewBox="0 0 320 150" aria-hidden="true"><text class="hf-vta hf-fade hf-dl2" x="292" y="20" text-anchor="middle">LOAD</text><path class="hf-va hf-arrow" d="M95 4v17M88 14l7 9 7-9"/><path class="hf-va hf-arrow" style="animation-delay:.35s" d="M165 4v17M158 14l7 9 7-9"/><path class="hf-va hf-arrow" style="animation-delay:.7s" d="M235 4v17M228 14l7 9 7-9"/><path class="hf-vl hf-draw" pathLength="100" style="stroke-width:5" d="M60 34v92M130 34v92M200 34v92M270 34v92"/><path class="hf-vl hf-draw hf-dl1" pathLength="100" style="stroke-width:4" d="M60 34h210M60 65h210M60 96h210"/><path class="hf-va hf-fade hf-dl3" style="stroke-dasharray:5 5" d="M60 41Q95 53 130 41Q165 53 200 41Q235 53 270 41"/><rect class="hf-vl hf-vfill hf-fade hf-dl4" x="48" y="126" width="234" height="9"/></svg>`,
  boq: `<svg viewBox="0 0 320 150" aria-hidden="true"><text class="hf-vta hf-fade" x="28" y="22">MATERIAL LIST</text><g class="hf-vt"><text x="28" y="46">Rod / Steel</text><text x="28" y="68">Cement</text><text x="28" y="90">Sand &amp; Brick</text><text x="28" y="112">Finishing</text></g><g fill="rgba(143,180,217,.18)"><rect x="122" y="37" width="158" height="11" rx="5.5"/><rect x="122" y="59" width="158" height="11" rx="5.5"/><rect x="122" y="81" width="158" height="11" rx="5.5"/><rect x="122" y="103" width="158" height="11" rx="5.5"/><rect x="122" y="125" width="158" height="11" rx="5.5"/></g><rect class="hf-bar hf-dl1" x="122" y="37" width="140" height="11" rx="5.5" fill="#F2A900"/><rect class="hf-bar hf-dl2" x="122" y="59" width="112" height="11" rx="5.5" fill="#F2A900" opacity=".85"/><rect class="hf-bar hf-dl3" x="122" y="81" width="92" height="11" rx="5.5" fill="#F2A900" opacity=".7"/><rect class="hf-bar hf-dl4" x="122" y="103" width="64" height="11" rx="5.5" fill="#F2A900" opacity=".55"/><text class="hf-vta hf-fade hf-dl5" x="28" y="134">TOTAL</text><rect class="hf-bar hf-dl5" x="122" y="125" width="158" height="11" rx="5.5" fill="#1FA85C"/></svg>`,
  "working-drawing": `<svg viewBox="0 0 320 150" aria-hidden="true"><rect class="hf-va hf-draw" pathLength="100" x="55" y="28" width="210" height="92"/><path class="hf-vl hf-draw hf-dl1" pathLength="100" d="M55 74h210M140 28v92M210 74v46"/><path class="hf-va" d="M55 136h210M55 130v12M265 130v12"/><g class="hf-vt hf-fade hf-dl3" text-anchor="middle"><text x="97" y="55">DRAWING</text><text x="202" y="55">BED</text><text x="160" y="145">DIMENSION</text></g></svg>`,
  "bar-bending-schedule": `<svg viewBox="0 0 320 150" aria-hidden="true"><g fill="none" stroke="#F2A900" stroke-width="4"><path d="M55 38h150l28 24"/><path d="M55 76h185"/><path d="M55 114h120l30-24"/></g><g class="hf-vt hf-fade hf-dl3"><text x="55" y="24">ROD SCHEDULE</text><text x="238" y="80">BEND</text><text x="238" y="118">LAP</text></g></svg>`,
  "electrical-drawing": `<svg viewBox="0 0 320 150" aria-hidden="true"><rect class="hf-va hf-draw" pathLength="100" x="45" y="24" width="230" height="104"/><path class="hf-vl hf-draw hf-dl1" pathLength="100" d="M160 24v104M45 84h115"/><g class="hf-fade hf-dl2"><circle cx="102" cy="54" r="11" fill="none" stroke="#F2A900" stroke-width="2.4"/><path d="M102 43v22M91 54h22" stroke="#F2A900" stroke-width="2"/><circle cx="217" cy="54" r="11" fill="none" stroke="#F2A900" stroke-width="2.4"/><path d="M217 43v22M206 54h22" stroke="#F2A900" stroke-width="2"/></g><g fill="#FFC94D" class="hf-fade hf-dl3"><rect x="58" y="100" width="16" height="10" rx="2"/><rect x="128" y="100" width="16" height="10" rx="2"/><rect x="176" y="100" width="16" height="10" rx="2"/><rect x="240" y="100" width="16" height="10" rx="2"/></g><path class="hf-va hf-fade hf-dl4" d="M160 62l-14 24h11l-6 20 20-27h-12l8-17z" fill="#F2A900" stroke="none"/><g class="hf-vt hf-fade hf-dl4"><text x="58" y="122">SWITCH</text><text x="226" y="122">SOCKET</text></g></svg>`,
  "plumbing-drawing": `<svg viewBox="0 0 320 150" aria-hidden="true"><rect class="hf-va hf-draw" pathLength="100" x="45" y="24" width="230" height="104"/><path class="hf-vl hf-draw hf-dl1" pathLength="100" d="M160 24v104M160 84h115"/><path class="hf-draw hf-dl2" pathLength="100" d="M62 112V52h70" fill="none" stroke="#38BDF8" stroke-width="3.4" stroke-linecap="round"/><path class="hf-draw hf-dl3" pathLength="100" d="M190 112V52h62" fill="none" stroke="#F2A900" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="7 5"/><g class="hf-fade hf-dl3"><circle cx="102" cy="52" r="10" fill="none" stroke="#E2EAF4" stroke-width="2.2"/><rect x="92" y="88" width="20" height="14" rx="3" fill="none" stroke="#E2EAF4" stroke-width="2.2"/><circle cx="221" cy="52" r="10" fill="none" stroke="#E2EAF4" stroke-width="2.2"/></g><path class="hf-fade hf-dl4" d="M62 34c6 8 9 12 9 16a9 9 0 1 1-18 0c0-4 3-8 9-16z" fill="#38BDF8"/><g class="hf-vt hf-fade hf-dl4"><text x="70" y="122">WATER LINE</text><text x="196" y="122">DRAINAGE</text></g></svg>`,
  "digital-land-survey": `<svg viewBox="0 0 320 150" aria-hidden="true"><path class="hf-va hf-draw" pathLength="100" d="M70 118L92 34h128l34 58-38 26z" fill="rgba(242,169,0,.08)"/><g fill="#FFC94D" class="hf-fade hf-dl2"><circle cx="70" cy="118" r="4.5"/><circle cx="92" cy="34" r="4.5"/><circle cx="220" cy="34" r="4.5"/><circle cx="254" cy="92" r="4.5"/><circle cx="216" cy="118" r="4.5"/></g><path class="hf-vl hf-draw hf-dl3" pathLength="100" stroke-dasharray="6 5" d="M92 34l124 84M220 34L70 118"/><g class="hf-fade hf-dl4"><circle cx="162" cy="76" r="17" fill="rgba(8,30,54,.85)" stroke="#F2A900" stroke-width="2.2"/><path d="M162 64l5 12-5-3-5 3z" fill="#F2A900"/><text x="162" y="58" text-anchor="middle" fill="#FFC94D" font-size="10" font-weight="800">N</text></g><g class="hf-vt hf-fade hf-dl4"><text x="118" y="26">BOUNDARY</text><text x="196" y="136">ROAD</text></g></svg>`,
  "approval-drawing-submission": `<svg viewBox="0 0 320 150" aria-hidden="true"><rect x="104" y="13" width="112" height="124" rx="6" fill="#F4F8FC"/><path d="M104 19a6 6 0 0 1 6-6h100a6 6 0 0 1 6 6v14H104z" fill="#0B2A4A"/><text x="160" y="27" text-anchor="middle" fill="#FFC94D" font-size="9.5" font-weight="800" letter-spacing="2">PLAN FILE</text><g fill="#CBD5E1"><rect x="118" y="43" width="84" height="5" rx="2.5"/><rect x="118" y="53" width="84" height="5" rx="2.5"/><rect x="118" y="63" width="58" height="5" rx="2.5"/></g><rect x="118" y="76" width="40" height="32" fill="none" stroke="#94A3B8" stroke-width="1.6"/><g class="hf-stamp"><circle cx="193" cy="106" r="27" fill="rgba(242,169,0,.15)" stroke="#C98A00" stroke-width="3"/><circle cx="193" cy="106" r="21" fill="none" stroke="#C98A00" stroke-width="1.3"/><text x="193" y="104" text-anchor="middle" fill="#A96F00" font-size="9.5" font-weight="800">SUBMITTED</text><text x="193" y="116" text-anchor="middle" fill="#A96F00" font-size="7" font-weight="700">FILE READY</text></g></svg>`,
  "soil-test": `<svg viewBox="0 0 320 150" aria-hidden="true"><rect x="72" y="18" width="148" height="20" fill="#7A5C33"/><rect x="72" y="38" width="148" height="32" fill="#9A7B4F"/><rect x="72" y="70" width="148" height="34" fill="#6B7280"/><rect x="72" y="104" width="148" height="28" fill="#374151"/><path d="M246 18v114" stroke="#F2A900" stroke-width="4"/><g class="hf-vt"><text x="82" y="33">Top soil</text><text x="82" y="59">Clay</text><text x="82" y="92">Hard layer</text></g></svg>`,
};
const TAGS: Record<string,string> = {"digital-land-survey":"LAND SURVEY","architectural-drawing":"ARCHITECTURAL","structural-drawing":"STRUCTURAL","3d-design":"3D DESIGN","electrical-drawing":"ELECTRICAL","plumbing-drawing":"PLUMBING","working-drawing":"WORKING DRAWING","bar-bending-schedule":"BAR BENDING",boq:"ESTIMATE / BOQ","approval-drawing-submission":"APPROVAL","soil-test":"SOIL TEST"};
const TAGS_BN: Record<string,string> = {"digital-land-survey":"ল্যান্ড সার্ভে","architectural-drawing":"আর্কিটেকচারাল","structural-drawing":"স্ট্রাকচারাল","3d-design":"3D ডিজাইন","electrical-drawing":"ইলেকট্রিক্যাল","plumbing-drawing":"প্লাম্বিং","working-drawing":"ওয়ার্কিং ড্রইং","bar-bending-schedule":"বার বেন্ডিং",boq:"এস্টিমেট / BOQ","approval-drawing-submission":"অনুমোদন","soil-test":"সয়েল টেস্ট"};
/* Bangla labels for the decorative plan/visual SVGs (longest first). */
const SVG_LABELS_BN: [string,string][] = [
  ["MATERIAL LIST","মালামালের তালিকা"],["SITE CHECKLIST","সাইট চেকলিস্ট"],
  ["Sand &amp; Brick","বালি ও ইট"],["Column &amp; beam","কলাম ও বিম"],
  ["Material quality","মালামালের মান"],["Roof casting","ছাদ ঢালাই"],
  ["Rod / Steel","রড / স্টিল"],["Hard layer","শক্ত স্তর"],["Top soil","উপরের মাটি"],
  ["WATER LINE","পানির লাইন"],["BOUNDARY","সীমানা"],["DRAINAGE","ড্রেনেজ"],["SWITCH","সুইচ"],["SOCKET","সকেট"],["ROAD","রাস্তা"],["PLAN FILE","প্ল্যান ফাইল"],["SUBMITTED","জমা হয়েছে"],["FILE READY","ফাইল প্রস্তুত"],
  ["Foundation","ফাউন্ডেশন"],["Finishing","ফিনিশিং"],["DRAWING","ড্রয়িং"],
  ["DINING","ডাইনিং"],["KITCHEN","রান্নাঘর"],["Cement","সিমেন্ট"],["Clay","কাদামাটি"],
  ["TOTAL","মোট"],["LOAD","লোড"],["BED","বেড"],["BATH","বাথ"],["Sand","বালি"],
];
const svgBn = (html: string, locale: string) =>
  locale === "bn" ? SVG_LABELS_BN.reduce((h,[en,bn]) => h.split(en).join(bn), html) : html;

const services = [
  {id:"digital-land-survey",icon:Compass,title:"Digital Land Survey",description:"Plot measurement, boundary shape and road width recorded for design, with soil test support coordinated where the foundation needs measured ground data.",scope:["Plot measurement & boundary","Road side & road width","Soil test support coordination","Survey drawing for design"],deliveryDays:"3–7 Days",ctaText:"Request Digital Survey",ctaHref:"/services/digital-land-survey",waText:"I am interested in Digital Land Survey.",titleBn:"ডিজিটাল ল্যান্ড সার্ভে",descriptionBn:"ডিজাইনের জন্য জমির মাপ, সীমানার আকৃতি ও রাস্তার প্রস্থ রেকর্ড করা হয়; ফাউন্ডেশনের জন্য প্রয়োজনে সয়েল টেস্ট সহায়তাও সমন্বয় করা হয়।",scopeBn:["জমির মাপ ও সীমানা","রাস্তার দিক ও রাস্তার প্রস্থ","সয়েল টেস্ট সহায়তা সমন্বয়","ডিজাইনের জন্য সার্ভে ড্রইং"],deliveryDaysBn:"3–7 দিন",ctaTextBn:"ডিজিটাল সার্ভে দেখুন",waTextBn:"আমি ডিজিটাল ল্যান্ড সার্ভে সম্পর্কে আগ্রহী।"},
  {id:"architectural-drawing",icon:PencilRuler,title:"Architectural Drawing",description:"Floor plan, elevation and section drawings prepared for your plot and requirements — clear, buildable and ready for the next design stage.",scope:["Floor plan layouts","Elevation drawings","Section drawings","Door & window positions"],deliveryDays:"7–15 Days",ctaText:"Get Architectural Drawing",ctaHref:"/services/house-plan-design",waText:"I am interested in Architectural Drawing.",titleBn:"আর্কিটেকচারাল ড্রইং",descriptionBn:"আপনার জমি ও চাহিদা অনুযায়ী ফ্লোর প্ল্যান, এলিভেশন ও সেকশন ড্রইং — স্পষ্ট, নির্মাণযোগ্য ও পরবর্তী ডিজাইন ধাপের জন্য প্রস্তুত।",scopeBn:["ফ্লোর প্ল্যান লেআউট","এলিভেশন ড্রইং","সেকশন ড্রইং","দরজা ও জানালার অবস্থান"],deliveryDaysBn:"7–15 দিন",ctaTextBn:"আর্কিটেকচারাল ড্রইং নিন",waTextBn:"আমি আর্কিটেকচারাল ড্রইং সম্পর্কে আগ্রহী।"},
  {id:"structural-drawing",icon:ShieldCheck,title:"Structural Drawing",description:"Foundation, column, beam, slab and stair drawings with BNBC 2020 seismic and wind provisions, based on soil information where available.",scope:["Foundation design","Column & beam detailing","Slab & stair detailing","Seismic & wind check (BNBC 2020)"],deliveryDays:"7–15 Days",ctaText:"Book Structural Drawing",ctaHref:"/services/structural-design",waText:"I am interested in Structural Drawing.",titleBn:"স্ট্রাকচারাল ড্রইং",descriptionBn:"সয়েল তথ্যের ভিত্তিতে ফাউন্ডেশন, কলাম, বিম, স্ল্যাব ও সিঁড়ির ড্রইং, BNBC 2020-এর ভূমিকম্প ও বাতাসের বিধানসহ।",scopeBn:["ফাউন্ডেশন ডিজাইন","কলাম ও বিম ডিটেইলিং","স্ল্যাব ও সিঁড়ির ডিটেইলিং","ভূমিকম্প ও বাতাস যাচাই (BNBC 2020)"],deliveryDaysBn:"7–15 দিন",ctaTextBn:"স্ট্রাকচারাল ড্রইং বুক করুন",waTextBn:"আমি স্ট্রাকচারাল ড্রইং সম্পর্কে আগ্রহী।"},
  {id:"3d-design",icon:Building2,title:"3D Design (Interior & Exterior)",description:"See your building before a single brick is laid — detailed 3D views of the exterior and interior with materials and lighting.",scope:["Exterior 3D views","Interior design & material selection","Day / night lighting views","Walkthrough on request"],deliveryDays:"5–10 Days",ctaText:"Get 3D Design",ctaHref:"/services/3d-design",waText:"I am interested in 3D Design (Interior & Exterior).",titleBn:"3D ডিজাইন (ইন্টেরিয়র ও এক্সটেরিয়র)",descriptionBn:"একটি ইট বসানোর আগেই আপনার ভবন দেখুন — মালামাল ও আলোসহ বাইরের ও ভেতরের বিস্তারিত 3D ভিউ।",scopeBn:["বাইরের 3D ভিউ","অভ্যন্তরীণ ডিজাইন ও মালামাল নির্বাচন","দিন / রাতের আলোর ভিউ","চাহিদা অনুযায়ী ওয়াকথ্রু"],deliveryDaysBn:"5–10 দিন",ctaTextBn:"3D ডিজাইন নিন",waTextBn:"আমি 3D ডিজাইন (ইন্টেরিয়র ও এক্সটেরিয়র) সম্পর্কে আগ্রহী।"},
  {id:"electrical-drawing",icon:Zap,title:"Electrical Drawing",description:"Light, fan, switch, socket and power point layout coordinated with your floor plan — decided before wiring starts.",scope:["Light & fan point layout","Switch, socket & power points","AC, geyser & kitchen points","DB board position direction"],deliveryDays:"3–7 Days",ctaText:"Get Electrical Drawing",ctaHref:"/services/electrical-drawing",waText:"I am interested in Electrical Drawing.",titleBn:"ইলেকট্রিক্যাল ড্রইং",descriptionBn:"ফ্লোর প্ল্যানের সঙ্গে মিলিয়ে লাইট, ফ্যান, সুইচ, সকেট ও পাওয়ার পয়েন্টের লেআউট — ওয়্যারিং শুরুর আগেই ঠিক করা হয়।",scopeBn:["লাইট ও ফ্যান পয়েন্ট লেআউট","সুইচ, সকেট ও পাওয়ার পয়েন্ট","এসি, গিজার ও রান্নাঘরের পয়েন্ট","DB বোর্ডের অবস্থানের দিকনির্দেশনা"],deliveryDaysBn:"3–7 দিন",ctaTextBn:"ইলেকট্রিক্যাল ড্রইং দেখুন",waTextBn:"আমি ইলেকট্রিক্যাল ড্রইং সম্পর্কে আগ্রহী।"},
  {id:"plumbing-drawing",icon:Droplets,title:"Plumbing Drawing",description:"Water supply, drainage and bathroom/kitchen sanitary layout with septic tank and soak well position — planned before pipes are buried.",scope:["Water supply line layout","Drainage & soil pipe routes","Bathroom & kitchen sanitary points","Septic tank & soak well position"],deliveryDays:"3–7 Days",ctaText:"Get Plumbing Drawing",ctaHref:"/services/plumbing-drawing",waText:"I am interested in Plumbing Drawing.",titleBn:"প্লাম্বিং ড্রইং",descriptionBn:"পানির লাইন, ড্রেনেজ এবং বাথরুম/রান্নাঘরের স্যানিটারি লেআউট, সেপটিক ট্যাংক ও সোক ওয়েলের অবস্থানসহ — পাইপ মাটির নিচে যাওয়ার আগেই পরিকল্পিত।",scopeBn:["পানির লাইনের লেআউট","ড্রেনেজ ও সয়েল পাইপের পথ","বাথরুম ও রান্নাঘরের স্যানিটারি পয়েন্ট","সেপটিক ট্যাংক ও সোক ওয়েলের অবস্থান"],deliveryDaysBn:"3–7 দিন",ctaTextBn:"প্লাম্বিং ড্রইং দেখুন",waTextBn:"আমি প্লাম্বিং ড্রইং সম্পর্কে আগ্রহী।"},
  {id:"working-drawing",icon:Ruler,title:"Working Drawing",description:"Construction-ready drawings with the dimensions and details the site team needs to build from the approved design.",scope:["Dimensioned construction drawings","Door & window schedule","Bathroom & kitchen details","Stair and finishing details"],deliveryDays:"5–10 Days",ctaText:"Get Working Drawing",ctaHref:"/book-appointment",waText:"I am interested in Working Drawing.",titleBn:"ওয়ার্কিং ড্রইং",descriptionBn:"অনুমোদিত ডিজাইন থেকে নির্মাণের জন্য সাইট টিমের প্রয়োজনীয় মাপ ও ডিটেইলসহ নির্মাণ-প্রস্তুত ড্রইং।",scopeBn:["মাপসহ নির্মাণ ড্রইং","দরজা ও জানালার শিডিউল","বাথরুম ও রান্নাঘরের ডিটেইল","সিঁড়ি ও ফিনিশিং ডিটেইল"],deliveryDaysBn:"5–10 দিন",ctaTextBn:"ওয়ার্কিং ড্রইং নিন",waTextBn:"আমি ওয়ার্কিং ড্রইং সম্পর্কে আগ্রহী।"},
  {id:"bar-bending-schedule",icon:ListChecks,title:"Bar Bending Schedule",description:"Rod cutting and bending schedule prepared from the structural drawings, so steel is ordered and placed with less waste.",scope:["Member-wise rod schedule","Cutting length calculation","Bend and lap details","Rod quantity summary"],deliveryDays:"3–7 Days",ctaText:"Get Bar Bending Schedule",ctaHref:"/book-appointment",waText:"I am interested in Bar Bending Schedule.",titleBn:"বার বেন্ডিং শিডিউল",descriptionBn:"স্ট্রাকচারাল ড্রইং থেকে রড কাটা ও বাঁকানোর শিডিউল, যাতে কম অপচয়ে রড কেনা ও বসানো যায়।",scopeBn:["মেম্বার অনুযায়ী রডের শিডিউল","কাটিং দৈর্ঘ্যের হিসাব","বাঁক ও ল্যাপের ডিটেইল","রডের পরিমাণের সারাংশ"],deliveryDaysBn:"3–7 দিন",ctaTextBn:"বার বেন্ডিং শিডিউল নিন",waTextBn:"আমি বার বেন্ডিং শিডিউল সম্পর্কে আগ্রহী।"},
  {id:"boq",icon:Calculator,title:"Estimate / BOQ",description:"Item-wise material quantities with current market rates, so you know the budget before you start — no guesswork.",scope:["Rod / steel quantity","Cement, sand & brick estimation","Labour cost projection","Finishing material budget"],deliveryDays:"3–5 Days",ctaText:"Estimate Cost",ctaHref:"/cost-estimator",waText:"I am interested in Estimate / BOQ.",titleBn:"এস্টিমেট / BOQ",descriptionBn:"বর্তমান বাজারদরে আইটেম অনুযায়ী মালামালের পরিমাণ, যাতে কাজ শুরুর আগেই বাজেট জানতে পারেন — কোনো অনুমান নয়।",scopeBn:["রড / স্টিলের পরিমাণ","সিমেন্ট, বালি ও ইটের হিসাব","শ্রমিক খরচের প্রাক্কলন","ফিনিশিং মালামালের বাজেট"],deliveryDaysBn:"3–5 দিন",ctaTextBn:"খরচের হিসাব করুন",waTextBn:"আমি এস্টিমেট / BOQ সম্পর্কে আগ্রহী।"},
  {id:"approval-drawing-submission",icon:FileCheck2,title:"Approval Drawing & Submission",description:"Approval drawings and documents prepared for submission to Union Parishad, Paurashava, RAJUK or the relevant authority. Approval is decided by the authority and is not guaranteed — we make sure your file is complete and correct.",scope:["Approval drawing preparation","Documentation preparation","Submission document support","Correction support if asked"],deliveryDays:"1–3 Months",ctaText:"Start Approval Submission",ctaHref:"/services/plan-preparation-submission-support",waText:"I am interested in Approval Drawing & Submission.",titleBn:"অনুমোদনের ড্রইং ও জমা",descriptionBn:"ইউনিয়ন পরিষদ, পৌরসভা, RAJUK বা সংশ্লিষ্ট কর্তৃপক্ষের কাছে জমা দেওয়ার জন্য অনুমোদনের ড্রইং ও কাগজপত্র তৈরি করা হয়। অনুমোদনের সিদ্ধান্ত কর্তৃপক্ষের এবং তা নিশ্চিত নয় — আমরা নিশ্চিত করি আপনার ফাইল সম্পূর্ণ ও সঠিক।",scopeBn:["অনুমোদনের ড্রইং প্রস্তুতি","কাগজপত্র প্রস্তুতি","জমা দেওয়ার কাগজপত্রে সহায়তা","চাইলে সংশোধনে সহায়তা"],deliveryDaysBn:"1–3 মাস",ctaTextBn:"অনুমোদনের জমা শুরু করুন",waTextBn:"আমি অনুমোদনের ড্রইং ও জমা সম্পর্কে আগ্রহী।"},
  {id:"soil-test",icon:Layers,title:"Soil Test Support",description:"Soil investigation support, so foundation type and depth are decided from measured ground data.",scope:["Soil test (SPT) coordination","Borehole position direction","Bearing capacity interpretation","Foundation recommendation"],deliveryDays:"3–7 Days",ctaText:"Request Soil Test",ctaHref:"/services/soil-test-survey",waText:"I am interested in Soil Test Support.",titleBn:"সয়েল টেস্ট সহায়তা",descriptionBn:"মাটি পরীক্ষায় সহায়তা, যাতে মাপা মাটির তথ্যের ভিত্তিতে ফাউন্ডেশনের ধরন ও গভীরতা নির্ধারণ করা যায়।",scopeBn:["মাটি পরীক্ষা (SPT) সমন্বয়","বোরহোলের অবস্থানের দিকনির্দেশনা","ভারবহন ক্ষমতা ব্যাখ্যা","ফাউন্ডেশনের সুপারিশ"],deliveryDaysBn:"3–7 দিন",ctaTextBn:"সয়েল টেস্টের অনুরোধ করুন",waTextBn:"আমি সয়েল টেস্ট সহায়তা সম্পর্কে আগ্রহী।"},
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
          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#C7D5E6]">{tr("10+ years of practical work experience in residential building design—2D plans, 3D views, structural, electrical and plumbing drawing, digital land survey, BOQ and construction guidance, prepared with care for safety, space and budget.","আবাসিক ভবন ডিজাইনে 10+ বছরের বাস্তব কাজের অভিজ্ঞতা—2D প্ল্যান, 3D ভিউ, স্ট্রাকচারাল, ইলেকট্রিক্যাল ও প্লাম্বিং ড্রইং, ডিজিটাল জমি জরিপ, BOQ ও নির্মাণ নির্দেশনা, নিরাপত্তা, জায়গা ও বাজেটের যত্নে তৈরি।")}</p>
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
          <figcaption className="mt-3 flex justify-between text-xs font-bold tracking-wide text-[#9FB4CC]"><span>{tr("FLOOR PLAN","ফ্লোর প্ল্যান")}</span><b className="text-[#FFC94D]">AutoCAD · BNBC 2020</b></figcaption>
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
  const delivery=[[tr("Digital land survey","ডিজিটাল ল্যান্ড সার্ভে"),tr("3–7 Days","3–7 দিন")],[tr("Architectural drawing","আর্কিটেকচারাল ড্রইং"),tr("7–15 Days","7–15 দিন")],[tr("Structural drawing","স্ট্রাকচারাল ড্রইং"),tr("7–15 Days","7–15 দিন")],[tr("3D design (interior & exterior)","3D ডিজাইন (ইন্টেরিয়র ও এক্সটেরিয়র)"),tr("5–10 Days","5–10 দিন")],[tr("Electrical drawing","ইলেকট্রিক্যাল ড্রইং"),tr("3–7 Days","3–7 দিন")],[tr("Plumbing drawing","প্লাম্বিং ড্রইং"),tr("3–7 Days","3–7 দিন")],[tr("Working drawing","ওয়ার্কিং ড্রইং"),tr("5–10 Days","5–10 দিন")],[tr("Bar bending schedule","বার বেন্ডিং শিডিউল"),tr("3–7 Days","3–7 দিন")],[tr("Estimate / BOQ","এস্টিমেট / BOQ"),tr("3–5 Days","3–5 দিন")],[tr("Approval drawing & submission","অনুমোদনের ড্রইং ও জমা"),tr("1–3 Months","1–3 মাস")],[tr("Soil test support","সয়েল টেস্ট সহায়তা"),tr("3–7 Days","3–7 দিন")]];
  return <section className="bg-[#F8FAFC] pb-16">
    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
      <div className="flex flex-wrap items-end justify-between gap-5 pb-6 pt-12">
        <div><p className="mb-2 text-[11.5px] font-extrabold tracking-[0.18em] text-[#C98A00]">{tr("WHAT WE DO","আমরা যা করি")}</p><h2 className="font-heading text-3xl font-extrabold text-primary">{tr("Our","আমাদের")} <span className="text-[#C98A00]">{tr("services","সেবাসমূহ")}</span></h2></div>
        <p className="max-w-md text-sm leading-relaxed text-muted-foreground">{tr("Eleven services in serial — from digital land survey and drawings to estimate / BOQ and approval submission. Fee for every service is contractual — agreed in writing, never a surprise.","সিরিয়াল অনুযায়ী এগারোটি সেবা — ডিজিটাল ল্যান্ড সার্ভে ও ড্রইং থেকে এস্টিমেট / BOQ ও অনুমোদনের জমা পর্যন্ত। প্রতিটি সেবার ফি চুক্তিভিত্তিক — লিখিতভাবে সম্মত, কখনোই চমক নয়।")}</p>
      </div>
      <div className="grid grid-cols-1 gap-[18px] md:grid-cols-2 lg:grid-cols-3">
        {services.map((svc,i)=>{
          const Icon=svc.icon, wide=svc.id==="approval-drawing-submission";
          return <article key={svc.id} id={svc.id} className={`flex scroll-mt-28 flex-col rounded-2xl border p-[22px] ${wide?"border-primary bg-primary text-white md:col-span-2 lg:col-span-2":"border-border bg-white"}`}>
            <div>
              <Visual id={svc.id}/>
              <div className="mb-4 flex items-start justify-between"><div className="grid h-[52px] w-[52px] place-items-center rounded-[14px] bg-[#FFF4D6]"><Icon className="h-7 w-7 text-[#C98A00]"/></div><span className={`font-heading text-3xl font-extrabold leading-none ${wide?"text-white/15":"text-[#E7EDF4]"}`}>{String(i+1).padStart(2,"0")}</span></div>
              <h3 className={`text-lg font-bold leading-snug ${wide?"text-white":"text-primary"}`}>{tr(svc.title, svc.titleBn)}</h3>
              <p className={`mt-2 text-sm leading-relaxed ${wide?"text-[#C7D5E6]":"text-muted-foreground"}`}>{tr(svc.description, svc.descriptionBn)}</p>
            </div>
            <div className="flex flex-1 flex-col">
              <ul className={`my-4 grid gap-2 ${wide?"sm:grid-cols-2":""}`}>{(locale === "bn" ? svc.scopeBn : svc.scope).map(x=><li key={x} className={`flex items-start gap-2 text-[13.5px] font-semibold ${wide?"text-[#E2EAF4]":"text-slate-700"}`}><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600"/>{x}</li>)}</ul>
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
