"use client";
import { useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Award, Calculator, CheckCircle2, Clock, FileCheck2, HardHat, Layers, MessageCircle, PencilRuler, Phone, ShieldCheck, Building2, Wallet } from "lucide-react";
import { SITE_STATS } from "@/lib/constants";
import { formatStat, useSiteStats } from "@/lib/use-site-stats";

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

const services = [
  {id:"2d-plan",icon:PencilRuler,title:"2D Architectural & Structural Plan",description:"Floor plans, elevations and structural drawings drafted in AutoCAD — precise, buildable and ready for construction.",scope:["Floor plan layouts","Elevation & section drawings","Foundation, column & beam layouts","Plumbing & electrical drafts"],deliveryDays:"7–15 Days",ctaText:"Get a Plan",ctaHref:"/book-appointment",waText:"I am interested in 2D Architectural & Structural Plan."},
  {id:"3d-design",icon:Building2,title:"3D Exterior & Interior Design",description:"See your building before a single brick is laid — detailed 3D views of the exterior and interior with materials and lighting.",scope:["Exterior 3D views","Interior design & material selection","Day / night lighting views","Walkthrough on request"],deliveryDays:"5–10 Days",ctaText:"Get 3D Design",ctaHref:"/book-appointment",waText:"I am interested in 3D Exterior & Interior Design."},
  {id:"structural-bnbc",icon:ShieldCheck,title:"Structural & BNBC Analysis",description:"Structural load analysis and detailing following BNBC 2020 seismic and wind provisions — checked for safety before construction.",scope:["Structural load calculation","Column & beam detailing","Foundation design","Seismic & wind check (BNBC 2020)"],deliveryDays:"7–15 Days",ctaText:"Book Structural Review",ctaHref:"/book-appointment",waText:"I am interested in Structural & BNBC Analysis."},
  {id:"boq",icon:Calculator,title:"BOQ & Construction Cost Estimation",description:"Item-wise material quantities with current market rates, so you know the budget before you start — no guesswork.",scope:["Rod / steel quantity","Cement, sand & brick estimation","Labour cost projection","Finishing material budget"],deliveryDays:"3–5 Days",ctaText:"Estimate Cost",ctaHref:"/cost-estimator",waText:"I am interested in BOQ & Construction Cost Estimation."},
  {id:"soil-test",icon:Layers,title:"Soil Test & Land Survey Support",description:"Digital land survey and soil investigation support, so foundation type and depth are decided from measured ground data.",scope:["Digital land survey & boundary layout","Soil test (SPT) coordination","Bearing capacity interpretation","Foundation recommendation"],deliveryDays:"3–7 Days",ctaText:"Request Soil Test & Survey",ctaHref:"/book-appointment",waText:"I am interested in Soil Test & Land Survey Support."},
  {id:"supervision",icon:HardHat,title:"On-site Technical Supervision",description:"Site visits at critical construction stages to check the work follows the structural design and material quality.",scope:["Foundation pouring inspection","Column & roof casting supervision","Material quality checking","Safety protocol guidance"],deliveryDays:"During Construction",ctaText:"Book Supervision",ctaHref:"/book-appointment",waText:"I am interested in On-site Technical Supervision."},
  {id:"plan-passing",icon:FileCheck2,title:"Plan Preparation & Submission Support",description:"Drawings and documents prepared for submission to Union Parishad, Paurashava, RAJUK or the relevant authority. Approval is decided by the authority and is not guaranteed — we make sure your file is complete and correct.",scope:["Documentation preparation","Soil test report coordination","Submission document support","File progress updates"],deliveryDays:"1–3 Months",ctaText:"Start Submission Support",ctaHref:"/book-appointment",waText:"I am interested in plan preparation and submission support."},
];

function Visual({id}:{id:string}) {
  return <div className="hf-svc-visual mb-[18px]"><div className="absolute inset-0" dangerouslySetInnerHTML={{__html:VISUALS[id]}}/><span className="absolute left-2.5 bottom-2.5 z-[2] rounded-full border border-accent/45 bg-[#081E36]/80 px-2.5 py-1 text-[10px] font-extrabold tracking-[0.13em] text-[#FFC94D]">{TAGS[id]}</span></div>;
}

export function ServicesHero() {
  const live = useSiteStats();
  const stats = [
    {value:formatStat(live?.clients),label:"Clients"},
    {value:formatStat(live?.projects),label:"Projects"},
    {value:`${SITE_STATS.yearsExperience}+`,label:"Years Work Experience"},
    {value:formatStat(live?.legalApprovals),label:"Approved Plans"},
  ];
  return <>
    <section className="relative overflow-hidden bg-[linear-gradient(135deg,#081E36,#0B2A4A_55%,#123A63)] text-white">
      <div className="absolute inset-0 opacity-60" style={{backgroundImage:"linear-gradient(rgba(255,255,255,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.045) 1px,transparent 1px)",backgroundSize:"36px 36px"}}/>
      <div className="relative mx-auto grid max-w-7xl items-center gap-9 px-5 pb-12 pt-32 sm:px-8 lg:grid-cols-[1.15fr_.85fr] lg:px-10">
        <div>
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent/45 bg-accent/15 px-3.5 py-1.5 text-[12.5px] font-bold text-[#FFC94D]"><Award className="h-4 w-4"/>Diploma Engineer (Civil) · 10+ Years Work Experience</span>
          <h1 className="font-heading text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl">Building design &amp; <span className="text-accent">engineering services</span></h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#C7D5E6]">From the first sketch to the final brick — 2D plan, 3D design, structural analysis, BOQ and site supervision, with a clear contractual fee agreed before work begins.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={wa("Assalamu alaikum, I want a free consultation about my building project.")} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-accent px-5 font-extrabold text-[#231A00]"><MessageCircle className="h-5 w-5"/>Free Consultation</a>
            <a href="tel:+8801778506500" className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-white/35 bg-white/10 px-5 font-extrabold"><Phone className="h-5 w-5"/>01778-506500</a>
          </div>
          <p className="mt-4 text-[13px] font-semibold text-[#9FB4CC]">Contractual fee · No hidden charge · Advance-based start</p>
          <div className="mt-7 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map(s=><div key={s.label} className="rounded-xl border border-white/15 bg-white/10 p-3 text-center"><p className="font-heading text-xl font-bold">{s.value}</p><p className="mt-0.5 text-[11px] text-white/70">{s.label}</p></div>)}
          </div>
        </div>
        <figure className="hf-hero-plan rounded-2xl border border-white/15 bg-white/5 p-[18px]">
          <div dangerouslySetInnerHTML={{__html:PLAN}}/>
          <figcaption className="mt-3 flex justify-between text-xs font-bold tracking-wide text-[#9FB4CC]"><span>2D FLOOR PLAN</span><b className="text-[#FFC94D]">AutoCAD · BNBC 2020</b></figcaption>
        </figure>
      </div>
    </section>
    <section className="border-b border-border bg-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {[[MessageCircle,"Free Consultation","Discuss your project before any commitment"],[Wallet,"Contractual Fee","Fixed in written quotation before work starts"],[ShieldCheck,"No Hidden Charge","Scope changes confirmed before extra work"],[Clock,"Clear Delivery Time","Delivery date confirmed in the quotation"]].map(([Icon,t,d]:any)=>(
          <div key={t} className="flex items-start gap-3 border-border p-5 max-lg:odd:border-r lg:[&:not(:first-child)]:border-l max-sm:border-b">
            <Icon className="mt-0.5 h-6 w-6 shrink-0 text-[#C98A00]"/><p><b className="block text-[14.5px] text-primary">{t}</b><span className="mt-0.5 block text-[12.5px] leading-snug text-muted-foreground">{d}</span></p>
          </div>))}
      </div>
    </section>
  </>;
}

export function ServicesList() {
  useEffect(()=>{const h=window.location.hash;if(h)setTimeout(()=>document.getElementById(h.slice(1))?.scrollIntoView({behavior:"smooth"}),200);},[]);
  const steps=[["Free Consultation","Call or WhatsApp. Share your plot, sketch or idea — consultation is free."],["Review & Scope","We review your requirements and confirm exactly which services you need."],["Quotation & Advance","Contractual fee fixed in a written quotation. Work starts after advance."],["Design & Revision","Design prepared and revised with your feedback at each stage."],["Delivery & Support","Final drawings delivered; balance paid on delivery. Support continues."]];
  const delivery=[["BOQ & cost estimation","3–5 Days"],["3D exterior & interior design","5–10 Days"],["Soil test & land survey support","3–7 Days"],["2D architectural & structural plan","7–15 Days"],["Structural & BNBC analysis","7–15 Days"],["Plan submission support","1–3 Months"],["On-site supervision","During construction"]];
  return <section className="bg-[#F8FAFC] pb-16">
    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
      <div className="flex flex-wrap items-end justify-between gap-5 pb-6 pt-12">
        <div><p className="mb-2 text-[11.5px] font-extrabold tracking-[0.18em] text-[#C98A00]">WHAT WE DO</p><h2 className="font-heading text-3xl font-extrabold text-primary">Our <span className="text-[#C98A00]">services</span></h2></div>
        <p className="max-w-md text-sm leading-relaxed text-muted-foreground">Seven services covering design, estimation and construction support. Fee for every service is contractual — agreed in writing, never a surprise.</p>
      </div>
      <div className="grid grid-cols-1 gap-[18px] md:grid-cols-2 lg:grid-cols-3">
        {services.map((svc,i)=>{
          const Icon=svc.icon, wide=svc.id==="plan-passing";
          return <article key={svc.id} id={svc.id} className={`flex scroll-mt-28 flex-col rounded-2xl border p-[22px] ${wide?"border-primary bg-primary text-white md:col-span-2 lg:col-span-3 lg:flex-row lg:items-center lg:gap-8":"border-border bg-white"}`}>
            <div className={wide?"lg:flex-1":""}>
              <Visual id={svc.id}/>
              <div className="mb-4 flex items-start justify-between"><div className="grid h-[52px] w-[52px] place-items-center rounded-[14px] bg-[#FFF4D6]"><Icon className="h-7 w-7 text-[#C98A00]"/></div><span className={`font-heading text-3xl font-extrabold leading-none ${wide?"text-white/15":"text-[#E7EDF4]"}`}>0{i+1}</span></div>
              <h3 className={`text-lg font-bold leading-snug ${wide?"text-white":"text-primary"}`}>{svc.title}</h3>
              <p className={`mt-2 text-sm leading-relaxed ${wide?"text-[#C7D5E6]":"text-muted-foreground"}`}>{svc.description}</p>
            </div>
            <div className={wide?"lg:w-[340px] lg:shrink-0":"flex flex-1 flex-col"}>
              <ul className="my-4 grid gap-2">{svc.scope.map(x=><li key={x} className={`flex items-start gap-2 text-[13.5px] font-semibold ${wide?"text-[#E2EAF4]":"text-slate-700"}`}><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600"/>{x}</li>)}</ul>
              <div className={`mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-dashed pt-4 ${wide?"border-white/20":"border-border"}`}>
                <div><small className="block text-[10.5px] font-extrabold tracking-widest text-slate-400">DELIVERY</small><b className={`text-sm ${wide?"text-white":"text-primary"}`}>{svc.deliveryDays}</b></div>
                <div><small className="block text-[10.5px] font-extrabold tracking-widest text-slate-400">FEE</small><b className={`text-sm ${wide?"text-[#FFC94D]":"text-[#C98A00]"}`}>Contractual</b></div>
                <a href={wa(svc.waText)} target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center gap-1.5 rounded-[10px] border border-green-200 bg-green-50 px-3.5 text-[13.5px] font-extrabold text-green-700"><MessageCircle className="h-4 w-4"/>WhatsApp</a>
              </div>
              <Link href={svc.ctaHref} className={`mt-3 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-extrabold ${wide?"bg-accent text-[#231A00]":"bg-primary text-white"}`}>{svc.ctaText}<ArrowRight className="h-4 w-4"/></Link>
            </div>
          </article>;
        })}
      </div>

      <div className="pb-6 pt-12"><p className="mb-2 text-[11.5px] font-extrabold tracking-[0.18em] text-[#C98A00]">HOW IT WORKS</p><h2 className="font-heading text-3xl font-extrabold text-primary">Simple, clear <span className="text-[#C98A00]">process</span></h2></div>
      <div className="grid overflow-hidden rounded-2xl border border-border bg-white lg:grid-cols-5">
        {steps.map(([t,d],i)=><div key={t} className="border-border p-5 max-lg:grid max-lg:grid-cols-[34px_1fr] max-lg:gap-x-4 max-lg:[&:not(:first-child)]:border-t lg:[&:not(:first-child)]:border-l"><span className="grid h-[34px] w-[34px] place-items-center rounded-full bg-primary font-heading text-[15px] font-extrabold text-[#FFC94D] max-lg:row-span-2 lg:mb-3.5">{i+1}</span><h3 className="text-[15.5px] font-bold text-primary">{t}</h3><p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">{d}</p></div>)}
      </div>

      <div className="pb-6 pt-12"><p className="mb-2 text-[11.5px] font-extrabold tracking-[0.18em] text-[#C98A00]">DELIVERY &amp; PAYMENT</p><h2 className="font-heading text-3xl font-extrabold text-primary">Terms, <span className="text-[#C98A00]">upfront</span></h2></div>
      <div className="grid gap-[18px] lg:grid-cols-2">
        <div className="rounded-2xl border border-border bg-white p-6"><h3 className="mb-3 flex items-center gap-2.5 text-lg font-bold text-primary"><Clock className="h-5 w-5 text-[#C98A00]"/>Delivery time</h3>
          {delivery.map(([n,t])=><div key={n} className="flex justify-between gap-4 border-b border-dashed border-border py-2.5 text-sm last:border-0"><span className="font-semibold text-slate-700">{n}</span><b className="whitespace-nowrap text-primary">{t}</b></div>)}
        </div>
        <div className="rounded-2xl border border-border bg-white p-6"><h3 className="mb-4 flex items-center gap-2.5 text-lg font-bold text-primary"><Wallet className="h-5 w-5 text-[#C98A00]"/>Payment terms</h3>
          <ul className="grid gap-3 text-sm leading-relaxed text-slate-700">
            {[["Contractual fee","fixed in a written quotation before work begins. No fixed price list, because every project is different."],["Advance to start","work begins after advance payment; the balance is paid on delivery."],["No hidden charge","any change in scope is confirmed with you before additional work."],["Free consultation","discuss your project first, decide after."]].map(([b,d])=><li key={b} className="flex gap-2.5"><CheckCircle2 className="mt-0.5 h-[18px] w-[18px] shrink-0 text-green-600"/><span><b className="text-primary">{b}</b> — {d}</span></li>)}
          </ul>
          <div className="mt-5 flex flex-wrap gap-2"><span className="rounded-full border border-border bg-[#F8FAFC] px-3.5 py-2 text-[13px] font-extrabold text-primary">bKash <b className="text-[#C98A00]">01631-186218</b></span><span className="rounded-full border border-border bg-[#F8FAFC] px-3.5 py-2 text-[13px] font-extrabold text-primary">Nagad <b className="text-[#C98A00]">01631-186218</b></span></div>
        </div>
      </div>

      <div className="relative mt-12 overflow-hidden rounded-[20px] bg-[linear-gradient(135deg,#081E36,#0B2A4A_60%,#123A63)] p-7 text-white sm:p-10 lg:flex lg:items-center lg:gap-9">
        <div className="relative z-[1]"><h2 className="font-heading text-3xl font-extrabold">Start with a <span className="text-accent">free consultation</span></h2><p className="mt-3 max-w-xl leading-relaxed text-[#C7D5E6]">Tell us about your plot and what you want to build. We will explain the process, delivery time and contractual fee — clearly, before you decide.</p></div>
        <div className="relative z-[1] mt-6 grid gap-3 lg:ml-auto lg:mt-0 lg:w-[320px]">
          <a href="tel:+8801778506500" className="flex min-h-[58px] items-center gap-3 rounded-[14px] border border-white/25 bg-white/10 px-5"><Phone className="h-5 w-5 text-[#FFC94D]"/><span><small className="block text-[11px] font-extrabold tracking-widest text-[#9FB4CC]">CALL</small><b className="font-heading text-lg">01778-506500</b></span></a>
          <a href="tel:+8801631186218" className="flex min-h-[58px] items-center gap-3 rounded-[14px] border border-white/25 bg-white/10 px-5"><Phone className="h-5 w-5 text-[#FFC94D]"/><span><small className="block text-[11px] font-extrabold tracking-widest text-[#9FB4CC]">CALL</small><b className="font-heading text-lg">01631-186218</b></span></a>
          <a href={wa("Assalamu alaikum, I want a free consultation about my building project.")} target="_blank" rel="noreferrer" className="flex min-h-[58px] items-center gap-3 rounded-[14px] bg-[#128C4B] px-5"><MessageCircle className="h-5 w-5"/><span><small className="block text-[11px] font-extrabold tracking-widest text-[#C9F0DA]">WHATSAPP</small><b className="font-heading text-lg">Chat Now</b></span></a>
        </div>
      </div>
    </div>
  </section>;
}
