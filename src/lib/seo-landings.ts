/**
 * Phase 3 SEO landing data (add-only).
 *
 * Eight service landings, each with an English page under /services/[slug]
 * and a Bangla page under /bn/[slug]. Target: clients across Bangladesh
 * (all divisions/districts, as service-area search intent only — no
 * office/address claim) and expatriate Bangladeshis (NRB) building back home.
 * Dhaka / Savar / Gazipur appear only as example or project locations.
 *
 * Rules kept here: Fee is always "Contractual" (no fixed price), no
 * specialist / guaranteed-approval / trusted-firm claims, plan work is
 * "preparation & submission support" (the authority decides approval).
 *
 * Next-batch landings live in seo-next-landings.ts (type-only import
 * back to this file, so no runtime cycle) and are merged into
 * SEO_LANDINGS below, add-only.
 */
import { SEO_NEXT_LANDINGS } from "./seo-next-landings";
import { SEO_MEP_SURVEY_LANDINGS } from "./seo-mep-survey-landings";

export interface LandingFaq {
  q: string;
  a: string;
}

export interface LandingNrb {
  title: string;
  body: string;
  steps: string[];
}

export interface LandingLocale {
  /** Bare page title; the root layout template appends the site name. */
  title: string;
  h1: string;
  description: string;
  keywords: string[];
  kicker: string;
  intro: string;
  whoTitle: string;
  who: string[];
  getTitle: string;
  gets: string[];
  processTitle: string;
  process: string[];
  deliveryTitle: string;
  delivery: string;
  nrb?: LandingNrb;
  faqTitle: string;
  faqs: LandingFaq[];
}

export interface SeoLanding {
  slug: string;
  /** Slugs of related service landings shown as internal links. */
  related: string[];
  /** Extra internal links (existing pages) shown beside the related services. */
  extraLinks: { href: string; en: string; bn: string }[];
  en: LandingLocale;
  bn: LandingLocale;
}

const SEO_LANDINGS_BASE: SeoLanding[] = [
  {
    slug: "house-plan-design",
    related: ["complete-building-design", "3d-design", "boq-estimation"],
    extraLinks: [
      { href: "/portfolio", en: "See real projects", bn: "আসল প্রজেক্ট দেখুন" },
      { href: "/cost-estimator", en: "Cost Estimator", bn: "খরচ ক্যালকুলেটর" },
    ],
    en: {
      title: "House Plan Design in Bangladesh — Duplex & NRB Home Design",
      h1: "House Plan Design in Bangladesh",
      description:
        "House plan design (বাড়ির নকশা / barir naksha) for plots anywhere in Bangladesh and for expatriate Bangladeshis building back home. Duplex house design, 2–3 storey plans, WhatsApp consultation. Fee: Contractual.",
      keywords: [
        "house plan design Bangladesh",
        "duplex house design Bangladesh",
        "house design for expatriates Bangladesh",
        "2 storey house plan Bangladesh",
        "3 storey house design Bangladesh",
        "small plot house plan",
        "বাড়ির নকশা",
        "ডুপ্লেক্স বাড়ির ডিজাইন",
        "প্রবাসীদের বাড়ির ডিজাইন",
        "barir naksha",
        "duplex bari design",
        "probashi barir design",
      ],
      kicker: "House Plan · Duplex · প্রবাসীদের বাড়ির ডিজাইন",
      intro:
        "Planning a home on your own plot — in any district of Bangladesh, or from abroad while your family is back home? We prepare house plans around your plot size, family needs, light and ventilation, stair position and future floors, so the layout is settled before construction money is spent.",
      whoTitle: "Who this is for",
      who: [
        "Plot owners planning a 1–3 storey home or a duplex house design in Bangladesh, in any division or district.",
        "Expatriate Bangladeshis (NRB) who want to build back home and coordinate over WhatsApp and video call.",
        "Families unsure how rooms, stair, kitchen and balconies fit on a small or narrow plot.",
        "Owners who may add floors later and want the plan to allow it from day one.",
      ],
      getTitle: "What you get",
      gets: [
        "Floor plan for each floor, sized to your plot measurement and road side.",
        "Room, stair, toilet, kitchen and balcony layout with door/window positions.",
        "Front elevation direction so the house front is decided with the plan, not after.",
        "Revision rounds agreed before work starts, until the layout fits your family.",
        "Final plan delivered as PDF/drawing files you can print and share with family.",
      ],
      processTitle: "How it works",
      process: [
        "Send your plot size, road side and how many floors you want on WhatsApp — free consultation first.",
        "We discuss rooms, budget direction and future floor plans, then agree the scope and contractual fee.",
        "First layout is shared for your feedback; revisions follow your comments.",
        "Final plan files are delivered online, ready for the next step — 3D view, structural drawing or estimate.",
      ],
      deliveryTitle: "Delivery",
      delivery:
        "Design files are delivered online (PDF/drawing) anywhere in Bangladesh and to clients abroad. The delivery time depends on plot complexity and revision rounds and is agreed clearly before work begins. Fee: Contractual — agreed before work starts, with an advance to start and no hidden charges.",
      nrb: {
        title: "Building from abroad? প্রবাসীদের বাড়ির ডিজাইন",
        body: "Many of our house plan and duplex clients live outside Bangladesh and build on family land back home. You do not need to travel for the design stage — the full design is handled over WhatsApp, with your family in Bangladesh kept in the loop.",
        steps: [
          "Send the plot measurement (জমির মাপ), deed/plot sketch photo and road side on WhatsApp: 01778-506500.",
          "We prepare the house or duplex design and share the layout for your review, wherever you are.",
          "Revisions are discussed on WhatsApp/video call until the plan fits your family.",
          "Final PDF/drawing files are delivered to you online, and shared with your family for coordination.",
          "Next steps — cost estimate (BOQ), 3D view and construction guidance — can continue the same way.",
        ],
      },
      faqTitle: "Common questions",
      faqs: [
        {
          q: "I live abroad. Can the full house design be done over WhatsApp?",
          a: "Yes. Send your plot measurement and requirements on WhatsApp (01778-506500). The layout, revisions and final PDF/drawing delivery all happen online, and your family in Bangladesh can be included in the discussion.",
        },
        {
          q: "My plot is outside Dhaka. Can you still design my house?",
          a: "Yes — design work is delivered online for plots across Bangladesh, in any division or district. Dhaka, Savar or Gazipur in our project list are only examples of past project locations, not a service limit.",
        },
        {
          q: "What does a house plan design cost?",
          a: "Fee: Contractual. It depends on plot size, floors and scope, and is agreed clearly before work begins — no fixed package price and no hidden charges.",
        },
      ],
    },
    bn: {
      title: "বাড়ির নকশা ও ডুপ্লেক্স বাড়ির ডিজাইন — প্রবাসীদের বাড়ির ডিজাইন",
      h1: "বাড়ির নকশা ও ডুপ্লেক্স বাড়ির ডিজাইন",
      description:
        "সারা বাংলাদেশের যেকোনো জেলার জমির জন্য বাড়ির নকশা, ডুপ্লেক্স বাড়ির ডিজাইন ও প্রবাসীদের বাড়ির ডিজাইন। WhatsApp-এ জমির মাপ পাঠিয়ে ফ্রি পরামর্শ নিন। ফি: চুক্তিভিত্তিক (Fee: Contractual)।",
      keywords: [
        "বাড়ির নকশা",
        "ডুপ্লেক্স বাড়ির ডিজাইন",
        "প্রবাসীদের বাড়ির ডিজাইন",
        "দুই তলা বাড়ির নকশা",
        "তিন তলা বাড়ির ডিজাইন",
        "ছোট জমিতে বাড়ির নকশা",
        "barir naksha",
        "duplex bari design",
        "probashi barir design",
        "house plan design Bangladesh",
      ],
      kicker: "বাড়ির নকশা · ডুপ্লেক্স · প্রবাসী",
      intro:
        "নিজের জমিতে বাড়ি বানাবেন — বাংলাদেশের যেকোনো জেলায় হোক, কিংবা প্রবাসে থেকে দেশে পরিবারের জন্য হোক। জমির মাপ, পরিবারের প্রয়োজন, আলো-বাতাস, সিঁড়ির জায়গা আর ভবিষ্যতে তলা বাড়ানোর পরিকল্পনা মিলিয়ে বাড়ির নকশা তৈরি করা হয়, যাতে নির্মাণে টাকা খরচের আগেই লে-আউট ঠিক হয়ে যায়।",
      whoTitle: "কার জন্য এই সেবা",
      who: [
        "যেকোনো বিভাগ বা জেলায় ১–৩ তলা বাড়ি বা ডুপ্লেক্স বাড়ির ডিজাইন করতে চান এমন জমির মালিক।",
        "প্রবাসী বাংলাদেশি, যারা দেশে বাড়ি বানাতে চান এবং WhatsApp/ভিডিও কলে কাজ এগিয়ে নিতে চান।",
        "ছোট বা সরু জমিতে রুম, সিঁড়ি, রান্নাঘর ও বারান্দা কীভাবে বসবে তা নিয়ে দ্বিধায় থাকা পরিবার।",
        "ভবিষ্যতে তলা বাড়াতে পারেন — শুরু থেকেই সেই সুযোগ রেখে নকশা চান এমন মালিক।",
      ],
      getTitle: "কী কী পাবেন",
      gets: [
        "জমির মাপ ও রাস্তার দিক অনুযায়ী প্রতিটি তলার ফ্লোর প্ল্যান।",
        "রুম, সিঁড়ি, টয়লেট, রান্নাঘর ও বারান্দার লে-আউট, দরজা-জানালার অবস্থানসহ।",
        "বাড়ির সামনের দিকের (এলিভেশন) ধারণা, যাতে সামনের লুক প্ল্যানের সঙ্গেই ঠিক হয়।",
        "কাজ শুরুর আগে ঠিক করা রিভিশন — পরিবারের পছন্দমতো লে-আউট না হওয়া পর্যন্ত আলোচনা।",
        "চূড়ান্ত নকশা PDF/ড্রইং ফাইলে, প্রিন্ট ও পরিবারের সঙ্গে শেয়ার করার উপযোগী করে।",
      ],
      processTitle: "কাজের ধাপ",
      process: [
        "WhatsApp-এ জমির মাপ, রাস্তার দিক আর কয় তলা চান জানান — আগে ফ্রি পরামর্শ।",
        "রুম, বাজেটের ধারণা ও ভবিষ্যৎ তলার পরিকল্পনা নিয়ে আলোচনা করে কাজের পরিধি ও চুক্তিভিত্তিক ফি ঠিক করা হয়।",
        "প্রথম লে-আউট পাঠানো হয় আপনার মতামতের জন্য; আপনার মন্তব্য অনুযায়ী রিভিশন হয়।",
        "চূড়ান্ত নকশার ফাইল অনলাইনে পৌঁছে দেওয়া হয় — এরপর 3D ভিউ, স্ট্রাকচারাল ড্রইং বা খরচের হিসাবের ধাপে যাওয়া যায়।",
      ],
      deliveryTitle: "ডেলিভারি",
      delivery:
        "ডিজাইনের ফাইল অনলাইনে (PDF/ড্রইং) সারা বাংলাদেশে এবং প্রবাসী ক্লায়েন্টের কাছেও পৌঁছে দেওয়া হয়। ডেলিভারির সময় জমির জটিলতা ও রিভিশনের ওপর নির্ভর করে এবং কাজ শুরুর আগেই স্পষ্টভাবে ঠিক করা হয়। Fee: Contractual (ফি চুক্তিভিত্তিক) — কাজ শুরুর আগেই ঠিক করা হয়, শুরুতে অগ্রিমসহ, কোনো লুকানো খরচ নেই।",
      nrb: {
        title: "প্রবাস থেকে দেশে বাড়ি বানাচ্ছেন?",
        body: "আমাদের অনেক বাড়ির নকশা ও ডুপ্লেক্স ক্লায়েন্ট প্রবাসে থাকেন, দেশে পারিবারিক জমিতে বাড়ি বানান। ডিজাইনের ধাপের জন্য দেশে আসার দরকার নেই — পুরো কাজ WhatsApp-এ হয়, দেশে থাকা পরিবারকেও আলোচনায় রাখা হয়।",
        steps: [
          "WhatsApp-এ জমির মাপ, দলিল/জমির স্কেচের ছবি আর রাস্তার দিক পাঠান: 01778-506500।",
          "বাড়ি বা ডুপ্লেক্সের ডিজাইন তৈরি করে লে-আউট পাঠানো হয় আপনার দেখার জন্য, আপনি যেখানেই থাকুন।",
          "WhatsApp/ভিডিও কলে রিভিশন আলোচনা হয়, পরিবারের পছন্দমতো না হওয়া পর্যন্ত।",
          "চূড়ান্ত PDF/ড্রইং ফাইল অনলাইনে আপনার কাছে পৌঁছায়, পরিবারের সঙ্গেও শেয়ার করা হয় সমন্বয়ের জন্য।",
          "পরের ধাপ — খরচের হিসাব (BOQ), 3D ভিউ ও নির্মাণ-পরামর্শ — একইভাবে চলতে পারে।",
        ],
      },
      faqTitle: "সাধারণ প্রশ্ন",
      faqs: [
        {
          q: "আমি প্রবাসে থাকি। পুরো বাড়ির ডিজাইন কি WhatsApp-এ করা যাবে?",
          a: "হ্যাঁ। WhatsApp-এ (01778-506500) জমির মাপ ও প্রয়োজন পাঠান। লে-আউট, রিভিশন ও চূড়ান্ত PDF/ড্রইং ডেলিভারি — সবই অনলাইনে হয়, দেশে থাকা পরিবারকেও আলোচনায় রাখা যায়।",
        },
        {
          q: "আমার জমি ঢাকার বাইরে। তবু কি বাড়ির নকশা করা যাবে?",
          a: "হ্যাঁ — সারা বাংলাদেশের যেকোনো বিভাগ বা জেলার জমির জন্য ডিজাইন অনলাইনে পৌঁছে দেওয়া হয়। প্রজেক্ট তালিকায় ঢাকা, সাভার বা গাজীপুর শুধু আগের প্রজেক্টের এলাকার উদাহরণ, সেবার সীমা নয়।",
        },
        {
          q: "বাড়ির নকশা করতে কত টাকা লাগবে?",
          a: "Fee: Contractual (ফি চুক্তিভিত্তিক)। জমির আকার, তলার সংখ্যা ও কাজের পরিধির ওপর নির্ভর করে এবং কাজ শুরুর আগেই স্পষ্টভাবে ঠিক করা হয় — নির্দিষ্ট প্যাকেজ মূল্য বা লুকানো খরচ নেই।",
        },
      ],
    },
  },
  {
    slug: "complete-building-design",
    related: ["house-plan-design", "structural-design", "boq-estimation"],
    extraLinks: [
      { href: "/portfolio", en: "See real projects", bn: "আসল প্রজেক্ট দেখুন" },
      { href: "/contact", en: "Contact us", bn: "যোগাযোগ করুন" },
    ],
    en: {
      title: "Complete Building Design in Bangladesh — G+2 to G+9",
      h1: "Complete Building Design in Bangladesh",
      description:
        "Complete building design package (সম্পূর্ণ বিল্ডিং ডিজাইন) for G+2 to G+9 residential, apartment, duplex and community buildings anywhere in Bangladesh, including NRB owners. Architectural + structural + BOQ. Fee: Contractual.",
      keywords: [
        "complete building design Bangladesh",
        "G+2 building design Bangladesh",
        "G+5 residential building design",
        "apartment building design Bangladesh",
        "multi storey house design Bangladesh",
        "সম্পূর্ণ বিল্ডিং ডিজাইন",
        "বহুতল ভবনের নকশা",
        "প্রবাসীদের বাড়ির ডিজাইন",
        "complete building design",
        "5 tala building design",
      ],
      kicker: "G+ Building · Apartment · Duplex",
      intro:
        "Building more than a single-family house — a G+2 to G+9 residential building, apartment block, duplex, or a mosque, school or commercial building? A complete design package keeps the architectural plan, structural drawing and cost estimate working from the same layout, wherever in Bangladesh the plot is, and whether you manage it locally or from abroad.",
      whoTitle: "Who this is for",
      who: [
        "Owners planning a G+2 to G+9 building for family living plus rental units, in any district.",
        "Expatriate owners building a duplex or multi-storey home back home over WhatsApp.",
        "Small developers and contractors who need a full drawing set without an in-house team.",
        "Mosque, school, shop or community building committees planning hall, stair and future floors.",
      ],
      getTitle: "What you get",
      gets: [
        "Architectural floor plans with unit layout, stair, lift position and parking where applicable.",
        "Structural drawing set coordinated with the same layout — column, beam and slab direction.",
        "Front elevation / 3D view direction so the building look is decided early.",
        "BOQ and cost estimate direction from the same drawings, for budget planning.",
        "Plan preparation and submission support documents direction for the relevant authority.",
      ],
      processTitle: "How it works",
      process: [
        "Send plot size, road width, target floors and unit needs on WhatsApp — free consultation first.",
        "Scope, deliverables and contractual fee are agreed clearly before work begins.",
        "Layout is developed and revised with your feedback; family or committee members can join the discussion.",
        "Coordinated drawing files are delivered online (PDF/drawing), ready for estimate and submission steps.",
      ],
      deliveryTitle: "Delivery",
      delivery:
        "Drawing files are delivered online anywhere in Bangladesh and to NRB clients abroad. Delivery time depends on building size and revision rounds and is agreed before work starts. Fee: Contractual — agreed before work begins, with an advance to start and no hidden charges.",
      nrb: {
        title: "NRB owners: duplex & multi-storey from abroad",
        body: "If you live abroad and plan a duplex or G+ building on family land in Bangladesh, the design stage can be completed without travelling. Your family back home stays part of every decision.",
        steps: [
          "Send the plot measurement (জমির মাপ), road side and how many floors/units you want on WhatsApp: 01778-506500.",
          "We develop the design — layout, elevation direction and estimate direction — and share it for your review.",
          "Revisions continue over WhatsApp/video call with you and your family together.",
          "Final PDF/drawing files are delivered online to you and shared with family for coordination.",
          "BOQ, plan submission support and construction-stage guidance can follow the same online process.",
        ],
      },
      faqTitle: "Common questions",
      faqs: [
        {
          q: "What is included in a complete building design package?",
          a: "Typically the architectural plans, coordinated structural drawings, elevation/3D direction and BOQ estimate direction — the exact scope is agreed with you before work begins, based on your building and budget.",
        },
        {
          q: "Can you design a building outside Dhaka, or for an owner living abroad?",
          a: "Yes. Design delivery is online for plots across all divisions and districts of Bangladesh, and NRB owners coordinate over WhatsApp. Past project locations such as Dhaka, Savar or Gazipur are examples only.",
        },
        {
          q: "What does complete building design cost?",
          a: "Fee: Contractual. It depends on floors, area and scope, agreed clearly before work starts — no fixed package price and no hidden charges.",
        },
      ],
    },
    bn: {
      title: "সম্পূর্ণ বিল্ডিং ডিজাইন — G+2 থেকে G+9, প্রবাসীদের বাড়ির ডিজাইন",
      h1: "সম্পূর্ণ বিল্ডিং ডিজাইন",
      description:
        "সারা বাংলাদেশে G+2 থেকে G+9 আবাসিক, অ্যাপার্টমেন্ট, ডুপ্লেক্স ও কমিউনিটি ভবনের সম্পূর্ণ বিল্ডিং ডিজাইন — প্রবাসীদের বাড়ির ডিজাইনসহ। আর্কিটেকচারাল + স্ট্রাকচারাল + BOQ। Fee: Contractual।",
      keywords: [
        "সম্পূর্ণ বিল্ডিং ডিজাইন",
        "বহুতল ভবনের নকশা",
        "পাঁচ তলা বাড়ির ডিজাইন",
        "অ্যাপার্টমেন্ট বিল্ডিং ডিজাইন",
        "প্রবাসীদের বাড়ির ডিজাইন",
        "ডুপ্লেক্স বাড়ির ডিজাইন",
        "complete building design Bangladesh",
        "5 tala building design",
      ],
      kicker: "G+ ভবন · অ্যাপার্টমেন্ট · ডুপ্লেক্স",
      intro:
        "এক পরিবারের বাড়ির চেয়ে বড় কিছু বানাচ্ছেন — G+2 থেকে G+9 আবাসিক ভবন, অ্যাপার্টমেন্ট, ডুপ্লেক্স, কিংবা মসজিদ, স্কুল বা কমার্শিয়াল ভবন? সম্পূর্ণ ডিজাইন প্যাকেজে আর্কিটেকচারাল প্ল্যান, স্ট্রাকচারাল ড্রইং আর খরচের হিসাব একই লে-আউট থেকে হয় — জমি বাংলাদেশের যেখানেই হোক, আর আপনি দেশে থেকে বা প্রবাস থেকে পরিচালনা করুন।",
      whoTitle: "কার জন্য এই সেবা",
      who: [
        "যেকোনো জেলায় পরিবারের থাকা + ভাড়ার ইউনিটসহ G+2 থেকে G+9 ভবনের পরিকল্পনাকারী মালিক।",
        "প্রবাসী মালিক, যারা WhatsApp-এর মাধ্যমে দেশে ডুপ্লেক্স বা বহুতল বাড়ি বানাতে চান।",
        "ছোট ডেভেলপার ও ঠিকাদার, যাদের নিজস্ব টিম ছাড়াই পুরো ড্রইং সেট দরকার।",
        "মসজিদ, স্কুল, দোকান বা কমিউনিটি ভবনের কমিটি — হল, সিঁড়ি ও ভবিষ্যৎ তলার পরিকল্পনাসহ।",
      ],
      getTitle: "কী কী পাবেন",
      gets: [
        "ইউনিট লে-আউট, সিঁড়ি, লিফটের জায়গা ও প্রযোজ্য ক্ষেত্রে পার্কিংসহ আর্কিটেকচারাল ফ্লোর প্ল্যান।",
        "একই লে-আউটের সঙ্গে মিলিয়ে স্ট্রাকচারাল ড্রইং সেট — কলাম, বিম ও স্ল্যাবের দিকনির্দেশনা।",
        "সামনের এলিভেশন / 3D ভিউয়ের ধারণা, যাতে ভবনের লুক আগেই ঠিক হয়।",
        "একই ড্রইং থেকে BOQ ও খরচের হিসাবের ধারণা, বাজেট পরিকল্পনার জন্য।",
        "সংশ্লিষ্ট কর্তৃপক্ষের কাছে জমার জন্য প্ল্যান তৈরি ও জমা দেওয়ার সহায়তার দিকনির্দেশনা।",
      ],
      processTitle: "কাজের ধাপ",
      process: [
        "WhatsApp-এ জমির মাপ, রাস্তার প্রস্থ, কয় তলা ও কয়টি ইউনিট চান জানান — আগে ফ্রি পরামর্শ।",
        "কাজ শুরুর আগে পরিধি, ডেলিভারির তালিকা ও চুক্তিভিত্তিক ফি স্পষ্টভাবে ঠিক করা হয়।",
        "আপনার মতামত অনুযায়ী লে-আউট তৈরি ও রিভিশন হয়; পরিবার বা কমিটির সদস্যরাও আলোচনায় থাকতে পারেন।",
        "সমন্বিত ড্রইং ফাইল অনলাইনে (PDF/ড্রইং) পৌঁছে দেওয়া হয় — হিসাব ও জমা দেওয়ার ধাপের জন্য প্রস্তুত।",
      ],
      deliveryTitle: "ডেলিভারি",
      delivery:
        "ড্রইং ফাইল অনলাইনে সারা বাংলাদেশে এবং প্রবাসী ক্লায়েন্টের কাছেও পৌঁছে দেওয়া হয়। ডেলিভারির সময় ভবনের আকার ও রিভিশনের ওপর নির্ভর করে এবং কাজ শুরুর আগেই ঠিক করা হয়। Fee: Contractual (ফি চুক্তিভিত্তিক) — শুরুতে অগ্রিমসহ, কোনো লুকানো খরচ নেই।",
      nrb: {
        title: "প্রবাসী মালিকদের জন্য: বিদেশ থেকে ডুপ্লেক্স ও বহুতল ডিজাইন",
        body: "প্রবাসে থেকে দেশে পারিবারিক জমিতে ডুপ্লেক্স বা G+ ভবনের পরিকল্পনা থাকলে ডিজাইনের ধাপ দেশে না এসেই সম্পন্ন করা যায়। দেশে থাকা পরিবার প্রতিটি সিদ্ধান্তে অংশ নিতে পারে।",
        steps: [
          "WhatsApp-এ জমির মাপ, রাস্তার দিক আর কয় তলা/কয়টি ইউনিট চান পাঠান: 01778-506500।",
          "লে-আউট, এলিভেশনের ধারণা ও খরচের হিসাবের দিকনির্দেশনাসহ ডিজাইন তৈরি করে আপনার দেখার জন্য পাঠানো হয়।",
          "আপনি ও পরিবার একসঙ্গে WhatsApp/ভিডিও কলে রিভিশন আলোচনা করেন।",
          "চূড়ান্ত PDF/ড্রইং ফাইল অনলাইনে আপনার কাছে পৌঁছায়, সমন্বয়ের জন্য পরিবারের সঙ্গেও শেয়ার করা হয়।",
          "BOQ, প্ল্যান জমা দেওয়ার সহায়তা ও নির্মাণ-পর্যায়ের পরামর্শ একই অনলাইন প্রক্রিয়ায় চলতে পারে।",
        ],
      },
      faqTitle: "সাধারণ প্রশ্ন",
      faqs: [
        {
          q: "সম্পূর্ণ বিল্ডিং ডিজাইন প্যাকেজে কী কী থাকে?",
          a: "সাধারণত আর্কিটেকচারাল প্ল্যান, সমন্বিত স্ট্রাকচারাল ড্রইং, এলিভেশন/3D ধারণা ও BOQ হিসাবের দিকনির্দেশনা — আপনার ভবন ও বাজেট অনুযায়ী সঠিক পরিধি কাজ শুরুর আগেই আপনার সঙ্গে ঠিক করা হয়।",
        },
        {
          q: "ঢাকার বাইরের ভবন, বা প্রবাসী মালিকের জন্য কি ডিজাইন করা যাবে?",
          a: "হ্যাঁ। বাংলাদেশের সব বিভাগ ও জেলার জমির জন্য ডিজাইন অনলাইনে পৌঁছে দেওয়া হয়, প্রবাসী মালিক WhatsApp-এ সমন্বয় করেন। ঢাকা, সাভার বা গাজীপুরের মতো আগের প্রজেক্টের এলাকা শুধুই উদাহরণ।",
        },
        {
          q: "সম্পূর্ণ বিল্ডিং ডিজাইনের খরচ কত?",
          a: "Fee: Contractual (ফি চুক্তিভিত্তিক)। তলার সংখ্যা, আয়তন ও পরিধির ওপর নির্ভর করে, কাজ শুরুর আগেই স্পষ্টভাবে ঠিক করা হয় — নির্দিষ্ট প্যাকেজ মূল্য বা লুকানো খরচ নেই।",
        },
      ],
    },
  },
  {
    slug: "3d-design",
    related: ["house-plan-design", "complete-building-design", "boq-estimation"],
    extraLinks: [
      { href: "/portfolio", en: "See real 3D projects", bn: "আসল 3D প্রজেক্ট দেখুন" },
      { href: "/contact", en: "Contact us", bn: "যোগাযোগ করুন" },
    ],
    en: {
      title: "3D House Elevation Design in Bangladesh",
      h1: "3D House Elevation Design in Bangladesh",
      description:
        "3D house elevation design (বাড়ির 3D ডিজাইন / barir 3d design) for homes, duplexes and buildings anywhere in Bangladesh and for NRB owners deciding from abroad. See the front look before you build. Fee: Contractual.",
      keywords: [
        "3D house elevation design Bangladesh",
        "3D building design service",
        "duplex elevation design",
        "modern house front design Bangladesh",
        "বাড়ির 3D ডিজাইন",
        "বাড়ির সামনের ডিজাইন",
        "ডুপ্লেক্স বাড়ির থ্রিডি ডিজাইন",
        "barir 3d design",
        "3d elevation design",
      ],
      kicker: "3D Elevation · Front Design",
      intro:
        "A 2D plan does not show how your house will actually look. A 3D elevation view settles colour, balcony, window and gate decisions before construction — for a home anywhere in Bangladesh, and especially when the owner is abroad and the family needs to agree on the look together.",
      whoTitle: "Who this is for",
      who: [
        "Home and duplex owners who want to see the front look before building, in any district.",
        "NRB owners choosing colours and elevation style from abroad with family back home.",
        "Owners comparing modern and classic front styles for an existing floor plan.",
        "Developers and contractors who need a 3D view to show their own clients.",
      ],
      getTitle: "What you get",
      gets: [
        "3D front elevation view based on your floor plan and plot frontage.",
        "Colour, balcony, window, railing and gate treatment shown together, not guessed separately.",
        "Revision rounds agreed before work starts, so the look can be adjusted with family feedback.",
        "Final 3D images delivered online, ready to share on WhatsApp or print.",
      ],
      processTitle: "How it works",
      process: [
        "Send your floor plan (or plot size and floors) and any front style you like on WhatsApp.",
        "Scope and contractual fee are agreed clearly before work begins.",
        "First 3D view is shared for feedback; colour and detail revisions follow.",
        "Final 3D images are delivered online, anywhere in Bangladesh or abroad.",
      ],
      deliveryTitle: "Delivery",
      delivery:
        "3D images are delivered online. Delivery time depends on building size and revision rounds and is agreed before work starts. Fee: Contractual — agreed before work begins, with an advance to start and no hidden charges.",
      nrb: {
        title: "Decide the look from abroad",
        body: "Send your plan on WhatsApp (01778-506500), review the 3D view with your family in Bangladesh on the same thread, and finalise colours before a single brick is laid back home.",
        steps: [
          "WhatsApp your floor plan or plot measurement and preferred front style.",
          "Review the first 3D view together with family — one thread, everyone sees the same look.",
          "Colour/detail revisions over WhatsApp or video call.",
          "Final 3D images delivered online to you and your family.",
        ],
      },
      faqTitle: "Common questions",
      faqs: [
        {
          q: "I do not have a floor plan yet. Can you still make a 3D design?",
          a: "A 3D elevation follows the floor plan, so the plan comes first. If you only have the plot measurement, start with the house plan design and the 3D view follows from it.",
        },
        {
          q: "Can colours be changed after seeing the 3D view?",
          a: "Yes — revision rounds are agreed before work starts, so colour and front-detail changes are part of the process, not a surprise extra.",
        },
        {
          q: "What does 3D house design cost?",
          a: "Fee: Contractual, depending on building size and views needed, agreed before work begins. No fixed package price and no hidden charges.",
        },
      ],
    },
    bn: {
      title: "বাড়ির 3D ডিজাইন — ডুপ্লেক্স বাড়ির থ্রিডি ভিউ",
      h1: "বাড়ির 3D ডিজাইন",
      description:
        "সারা বাংলাদেশে বাড়ি, ডুপ্লেক্স ও ভবনের বাড়ির 3D ডিজাইন (barir 3d design) — প্রবাসী মালিকদের জন্যও। নির্মাণের আগেই সামনের লুক দেখে সিদ্ধান্ত নিন। Fee: Contractual।",
      keywords: [
        "বাড়ির 3D ডিজাইন",
        "বাড়ির সামনের ডিজাইন",
        "ডুপ্লেক্স বাড়ির থ্রিডি ডিজাইন",
        "আধুনিক বাড়ির ডিজাইন",
        "barir 3d design",
        "3D house elevation design Bangladesh",
      ],
      kicker: "3D এলিভেশন · সামনের ডিজাইন",
      intro:
        "2D প্ল্যান দেখে বাড়ি আসলে কেমন দেখাবে তা বোঝা যায় না। 3D এলিভেশন ভিউতে রং, বারান্দা, জানালা ও গেটের সিদ্ধান্ত নির্মাণের আগেই ঠিক হয় — বাংলাদেশের যেকোনো জেলার বাড়ির জন্য, বিশেষ করে মালিক প্রবাসে থাকলে পরিবার মিলে লুক পছন্দ করার জন্য।",
      whoTitle: "কার জন্য এই সেবা",
      who: [
        "যেকোনো জেলায় নির্মাণের আগে বাড়ি বা ডুপ্লেক্সের সামনের লুক দেখতে চান এমন মালিক।",
        "প্রবাসী মালিক, যারা বিদেশ থেকে দেশের পরিবারের সঙ্গে রং ও এলিভেশনের ধরন ঠিক করতে চান।",
        "তৈরি ফ্লোর প্ল্যানের জন্য আধুনিক ও ক্লাসিক সামনের ধরন তুলনা করতে চান এমন মালিক।",
        "ডেভেলপার ও ঠিকাদার, যাদের নিজের ক্লায়েন্টকে দেখানোর জন্য 3D ভিউ দরকার।",
      ],
      getTitle: "কী কী পাবেন",
      gets: [
        "আপনার ফ্লোর প্ল্যান ও জমির সামনের মাপ অনুযায়ী 3D সামনের এলিভেশন ভিউ।",
        "রং, বারান্দা, জানালা, রেলিং ও গেটের ধরন একসঙ্গে দেখানো — আলাদা আলাদা অনুমান নয়।",
        "কাজ শুরুর আগে ঠিক করা রিভিশন, পরিবারের মতামত অনুযায়ী লুক বদলানো যায়।",
        "চূড়ান্ত 3D ছবি অনলাইনে ডেলিভারি, WhatsApp-এ শেয়ার বা প্রিন্টের উপযোগী।",
      ],
      processTitle: "কাজের ধাপ",
      process: [
        "WhatsApp-এ ফ্লোর প্ল্যান (বা জমির মাপ ও তলার সংখ্যা) আর পছন্দের সামনের ধরন পাঠান।",
        "কাজ শুরুর আগে পরিধি ও চুক্তিভিত্তিক ফি স্পষ্টভাবে ঠিক করা হয়।",
        "প্রথম 3D ভিউ মতামতের জন্য পাঠানো হয়; রং ও খুঁটিনাটি রিভিশন হয়।",
        "চূড়ান্ত 3D ছবি অনলাইনে পৌঁছে দেওয়া হয় — সারা বাংলাদেশে বা প্রবাসে।",
      ],
      deliveryTitle: "ডেলিভারি",
      delivery:
        "3D ছবি অনলাইনে ডেলিভারি দেওয়া হয়। ডেলিভারির সময় ভবনের আকার ও রিভিশনের ওপর নির্ভর করে এবং কাজ শুরুর আগেই ঠিক করা হয়। Fee: Contractual (ফি চুক্তিভিত্তিক) — শুরুতে অগ্রিমসহ, কোনো লুকানো খরচ নেই।",
      nrb: {
        title: "প্রবাস থেকে বাড়ির লুক ঠিক করুন",
        body: "WhatsApp-এ (01778-506500) প্ল্যান পাঠান, দেশে থাকা পরিবারের সঙ্গে একই আলোচনায় 3D ভিউ দেখুন, আর দেশে একটা ইট বসানোর আগেই রং চূড়ান্ত করুন।",
        steps: [
          "WhatsApp-এ ফ্লোর প্ল্যান বা জমির মাপ আর পছন্দের সামনের ধরন পাঠান।",
          "পরিবারের সঙ্গে একসঙ্গে প্রথম 3D ভিউ দেখুন — সবাই একই লুক দেখতে পাবেন।",
          "WhatsApp বা ভিডিও কলে রং/খুঁটিনাটি রিভিশন করুন।",
          "চূড়ান্ত 3D ছবি অনলাইনে আপনার ও পরিবারের কাছে পৌঁছায়।",
        ],
      },
      faqTitle: "সাধারণ প্রশ্ন",
      faqs: [
        {
          q: "আমার এখনো ফ্লোর প্ল্যান নেই। তবু কি 3D ডিজাইন করা যাবে?",
          a: "3D এলিভেশন ফ্লোর প্ল্যান অনুযায়ী হয়, তাই প্ল্যান আগে। শুধু জমির মাপ থাকলে বাড়ির নকশা দিয়ে শুরু করুন, 3D ভিউ সেখান থেকেই হবে।",
        },
        {
          q: "3D ভিউ দেখার পর রং বদলানো যাবে?",
          a: "হ্যাঁ — রিভিশনের সংখ্যা কাজ শুরুর আগেই ঠিক করা হয়, তাই রং ও সামনের খুঁটিনাটি বদল প্রক্রিয়ারই অংশ, হঠাৎ বাড়তি খরচ নয়।",
        },
        {
          q: "বাড়ির 3D ডিজাইনের খরচ কত?",
          a: "Fee: Contractual (ফি চুক্তিভিত্তিক) — ভবনের আকার ও কয়টি ভিউ লাগবে তার ওপর নির্ভর করে, কাজ শুরুর আগেই ঠিক করা হয়। নির্দিষ্ট প্যাকেজ মূল্য বা লুকানো খরচ নেই।",
        },
      ],
    },
  },
  {
    slug: "structural-design",
    related: ["complete-building-design", "house-plan-design", "soil-test-survey"],
    extraLinks: [
      { href: "/portfolio", en: "See real projects", bn: "আসল প্রজেক্ট দেখুন" },
      { href: "/contact", en: "Contact us", bn: "যোগাযোগ করুন" },
    ],
    en: {
      title: "Structural Design & Drawing Service in Bangladesh",
      h1: "Structural Design & Drawing in Bangladesh",
      description:
        "Structural design and structural drawing service (স্ট্রাকচারাল ড্রইং) for houses and G+ buildings across Bangladesh — column, beam, slab and foundation drawings coordinated with your plan. Fee: Contractual.",
      keywords: [
        "structural design service Bangladesh",
        "structural drawing service",
        "column beam slab drawing",
        "foundation design Bangladesh",
        "স্ট্রাকচারাল ড্রইং",
        "স্ট্রাকচারাল ডিজাইন",
        "structural drawing lagbe",
      ],
      kicker: "Structural Drawing · Foundation",
      intro:
        "The floor plan decides how you live; the structural drawing decides how the building stands. We prepare structural design and drawings coordinated with your architectural plan — for a house or G+ building on a plot anywhere in Bangladesh, with soil information used where available.",
      whoTitle: "Who this is for",
      who: [
        "Owners who have a floor plan and now need column, beam, slab and foundation drawings to build.",
        "G+ building owners adding floors now or later, who need the structure planned for it.",
        "Small developers and contractors who need a structural drawing set for a project.",
        "NRB owners who want the structural set reviewed and delivered online before construction starts back home.",
      ],
      getTitle: "What you get",
      gets: [
        "Column layout and foundation drawing direction based on plot, floors and soil information.",
        "Beam and slab drawings with reinforcement details for casting.",
        "Stair and other structural details coordinated with the architectural plan.",
        "Drawing files delivered online (PDF/drawing) for your contractor and site use.",
      ],
      processTitle: "How it works",
      process: [
        "Send your floor plan, plot size, target floors and soil test report if you have one, on WhatsApp.",
        "Scope and contractual fee are agreed clearly before work begins.",
        "Structural layout is coordinated with the plan; any plan conflict is discussed with you first.",
        "Final structural drawing files are delivered online, anywhere in Bangladesh or abroad.",
      ],
      deliveryTitle: "Delivery",
      delivery:
        "Drawing files are delivered online. Delivery time depends on building size and floors and is agreed before work starts. Fee: Contractual — agreed before work begins, with an advance to start and no hidden charges.",
      nrb: {
        title: "Structural drawings while you are abroad",
        body: "Send the plan and soil report on WhatsApp (01778-506500); the structural set is prepared, discussed with you and your family, and delivered online before construction begins back home.",
        steps: [
          "WhatsApp the floor plan, plot measurement and soil test report if available.",
          "Structural layout discussed with you and family over WhatsApp/video call.",
          "Revisions if the plan changes, agreed in the same thread.",
          "Final PDF/drawing files delivered online to you and shared with family/contractor.",
        ],
      },
      faqTitle: "Common questions",
      faqs: [
        {
          q: "Do I need a soil test before structural design?",
          a: "Soil information helps decide foundation type and depth. If you have a soil test report, send it with the plan; if not, we will discuss whether one is needed for your building and plot.",
        },
        {
          q: "I only have a floor plan from elsewhere. Can you do the structural part?",
          a: "Yes — send the plan on WhatsApp. We check it against the structural layout and discuss any conflict with you before drawing, instead of silently changing your plan.",
        },
        {
          q: "What does structural design cost?",
          a: "Fee: Contractual, depending on floors, area and scope, agreed before work begins. No fixed package price and no hidden charges.",
        },
      ],
    },
    bn: {
      title: "স্ট্রাকচারাল ডিজাইন ও ড্রইং সেবা",
      h1: "স্ট্রাকচারাল ডিজাইন ও ড্রইং",
      description:
        "সারা বাংলাদেশে বাড়ি ও G+ ভবনের স্ট্রাকচারাল ডিজাইন ও স্ট্রাকচারাল ড্রইং — কলাম, বিম, স্ল্যাব ও ফাউন্ডেশন ড্রইং আপনার প্ল্যানের সঙ্গে মিলিয়ে। Fee: Contractual।",
      keywords: [
        "স্ট্রাকচারাল ড্রইং",
        "স্ট্রাকচারাল ডিজাইন",
        "কলাম বিম স্ল্যাব ড্রইং",
        "ফাউন্ডেশন ডিজাইন",
        "structural design service Bangladesh",
        "structural drawing lagbe",
      ],
      kicker: "স্ট্রাকচারাল ড্রইং · ফাউন্ডেশন",
      intro:
        "ফ্লোর প্ল্যান ঠিক করে আপনি কীভাবে থাকবেন; স্ট্রাকচারাল ড্রইং ঠিক করে ভবন কীভাবে দাঁড়াবে। আপনার আর্কিটেকচারাল প্ল্যানের সঙ্গে মিলিয়ে স্ট্রাকচারাল ডিজাইন ও ড্রইং তৈরি করা হয় — বাংলাদেশের যেকোনো জেলার বাড়ি বা G+ ভবনের জন্য, মাটির তথ্য থাকলে তা ব্যবহার করে।",
      whoTitle: "কার জন্য এই সেবা",
      who: [
        "ফ্লোর প্ল্যান তৈরি, এখন নির্মাণের জন্য কলাম, বিম, স্ল্যাব ও ফাউন্ডেশন ড্রইং দরকার এমন মালিক।",
        "এখন বা পরে তলা বাড়াবেন — সেই অনুযায়ী স্ট্রাকচার পরিকল্পনা দরকার এমন G+ ভবনের মালিক।",
        "প্রজেক্টের জন্য স্ট্রাকচারাল ড্রইং সেট দরকার এমন ছোট ডেভেলপার ও ঠিকাদার।",
        "প্রবাসী মালিক, যারা দেশে নির্মাণ শুরুর আগে স্ট্রাকচারাল সেট দেখে অনলাইনে পেতে চান।",
      ],
      getTitle: "কী কী পাবেন",
      gets: [
        "জমি, তলার সংখ্যা ও মাটির তথ্য অনুযায়ী কলাম লে-আউট ও ফাউন্ডেশন ড্রইংয়ের দিকনির্দেশনা।",
        "ঢালাইয়ের জন্য রডের বিবরণসহ বিম ও স্ল্যাব ড্রইং।",
        "আর্কিটেকচারাল প্ল্যানের সঙ্গে মিলিয়ে সিঁড়ি ও অন্যান্য স্ট্রাকচারাল বিবরণ।",
        "ঠিকাদার ও সাইটে ব্যবহারের জন্য অনলাইনে (PDF/ড্রইং) ড্রইং ফাইল ডেলিভারি।",
      ],
      processTitle: "কাজের ধাপ",
      process: [
        "WhatsApp-এ ফ্লোর প্ল্যান, জমির মাপ, কয় তলা হবে আর সয়েল টেস্ট রিপোর্ট থাকলে তা পাঠান।",
        "কাজ শুরুর আগে পরিধি ও চুক্তিভিত্তিক ফি স্পষ্টভাবে ঠিক করা হয়।",
        "স্ট্রাকচারাল লে-আউট প্ল্যানের সঙ্গে মেলানো হয়; প্ল্যানে কোনো অসঙ্গতি থাকলে আগে আপনার সঙ্গে আলোচনা হয়।",
        "চূড়ান্ত স্ট্রাকচারাল ড্রইং ফাইল অনলাইনে পৌঁছে দেওয়া হয় — সারা বাংলাদেশে বা প্রবাসে।",
      ],
      deliveryTitle: "ডেলিভারি",
      delivery:
        "ড্রইং ফাইল অনলাইনে ডেলিভারি দেওয়া হয়। ডেলিভারির সময় ভবনের আকার ও তলার সংখ্যার ওপর নির্ভর করে এবং কাজ শুরুর আগেই ঠিক করা হয়। Fee: Contractual (ফি চুক্তিভিত্তিক) — শুরুতে অগ্রিমসহ, কোনো লুকানো খরচ নেই।",
      nrb: {
        title: "প্রবাসে থেকেই স্ট্রাকচারাল ড্রইং",
        body: "WhatsApp-এ (01778-506500) প্ল্যান ও সয়েল রিপোর্ট পাঠান; স্ট্রাকচারাল সেট তৈরি করে আপনার ও পরিবারের সঙ্গে আলোচনা করে দেশে নির্মাণ শুরুর আগেই অনলাইনে পৌঁছে দেওয়া হয়।",
        steps: [
          "WhatsApp-এ ফ্লোর প্ল্যান, জমির মাপ আর থাকলে সয়েল টেস্ট রিপোর্ট পাঠান।",
          "আপনি ও পরিবারের সঙ্গে WhatsApp/ভিডিও কলে স্ট্রাকচারাল লে-আউট আলোচনা।",
          "প্ল্যান বদলালে রিভিশন একই আলোচনায় ঠিক করা হয়।",
          "চূড়ান্ত PDF/ড্রইং ফাইল অনলাইনে আপনার কাছে ও পরিবার/ঠিকাদারের সঙ্গে শেয়ার করা হয়।",
        ],
      },
      faqTitle: "সাধারণ প্রশ্ন",
      faqs: [
        {
          q: "স্ট্রাকচারাল ডিজাইনের আগে কি মাটি পরীক্ষা লাগবে?",
          a: "মাটির তথ্য ফাউন্ডেশনের ধরন ও গভীরতা ঠিক করতে সাহায্য করে। সয়েল টেস্ট রিপোর্ট থাকলে প্ল্যানের সঙ্গে পাঠান; না থাকলে আপনার ভবন ও জমির জন্য লাগবে কিনা আলোচনা করে ঠিক করা হবে।",
        },
        {
          q: "আমার কাছে অন্য জায়গা থেকে করা শুধু ফ্লোর প্ল্যান আছে। স্ট্রাকচারাল অংশটা কি করা যাবে?",
          a: "হ্যাঁ — WhatsApp-এ প্ল্যান পাঠান। স্ট্রাকচারাল লে-আউটের সঙ্গে মিলিয়ে দেখা হয় এবং কোনো অসঙ্গতি থাকলে নীরবে প্ল্যান না বদলে আগে আপনার সঙ্গে আলোচনা করা হয়।",
        },
        {
          q: "স্ট্রাকচারাল ডিজাইনের খরচ কত?",
          a: "Fee: Contractual (ফি চুক্তিভিত্তিক) — তলার সংখ্যা, আয়তন ও পরিধির ওপর নির্ভর করে, কাজ শুরুর আগেই ঠিক করা হয়। নির্দিষ্ট প্যাকেজ মূল্য বা লুকানো খরচ নেই।",
        },
      ],
    },
  },
  {
    slug: "boq-estimation",
    related: ["house-plan-design", "complete-building-design", "structural-design"],
    extraLinks: [
      { href: "/cost-estimator", en: "Try the Cost Estimator", bn: "খরচ ক্যালকুলেটর দেখুন" },
      { href: "/contact", en: "Contact us", bn: "যোগাযোগ করুন" },
    ],
    en: {
      title: "BOQ Estimation Service in Bangladesh — House Cost Estimate",
      h1: "BOQ & House Construction Cost Estimation in Bangladesh",
      description:
        "বাড়ি বানাতে কত টাকা লাগবে? BOQ estimation service (BOQ হিসাব, রড সিমেন্টের হিসাব / rod cement hisab) for houses and buildings across Bangladesh and NRB owners budgeting from abroad. Fee: Contractual.",
      keywords: [
        "BOQ estimation service Bangladesh",
        "building construction cost estimate Bangladesh",
        "house construction cost per sqft Bangladesh",
        "material quantity estimate building",
        "rod cement calculation for house",
        "বাড়ি বানাতে কত টাকা লাগবে",
        "BOQ হিসাব",
        "রড সিমেন্টের হিসাব",
        "bari banate koto taka lagbe",
        "boq hisab",
        "rod cement hisab",
      ],
      kicker: "BOQ · Cost Estimate · রড সিমেন্টের হিসাব",
      intro:
        "“বাড়ি বানাতে কত টাকা লাগবে” — how much will the house actually cost? A BOQ (Bill of Quantities) turns your drawings into quantities: rod, cement, brick, sand and labour items you can budget against, check a contractor's estimate with, and plan savings or a loan around — for a building anywhere in Bangladesh.",
      whoTitle: "Who this is for",
      who: [
        "Owners who want the total cost and material quantities before starting construction.",
        "NRB owners budgeting from abroad who need numbers they can verify, not verbal estimates.",
        "Owners who received a contractor estimate and want it checked item by item.",
        "Small developers and contractors who need BOQ preparation for a project.",
      ],
      getTitle: "What you get",
      gets: [
        "Item-wise BOQ from your drawings — foundation, structure and finishing items separated.",
        "Material quantity direction: rod, cement, brick, sand and other major items.",
        "Approximate cost estimate for budget planning. Material rates vary by area and time, so this is an estimate for planning, not a fixed quotation.",
        "A clear basis to compare contractor quotations on the same items.",
      ],
      processTitle: "How it works",
      process: [
        "Send your plan/drawings (or plot size and floors for a first direction) on WhatsApp.",
        "Scope and contractual fee are agreed clearly before work begins.",
        "Quantities are measured from the drawings and organised item by item.",
        "BOQ/estimate files are delivered online, anywhere in Bangladesh or abroad, with a walkthrough of the main items.",
      ],
      deliveryTitle: "Delivery",
      delivery:
        "BOQ files are delivered online. Delivery time depends on building size and drawing completeness and is agreed before work starts. Fee: Contractual — agreed before work begins, with an advance to start and no hidden charges.",
      nrb: {
        title: "Budget your home back home, from abroad",
        body: "Before sending money for construction, know the quantities. Send your drawings on WhatsApp (01778-506500) and receive an item-wise BOQ you can discuss with family and compare against local contractor estimates.",
        steps: [
          "WhatsApp your plan/drawings, or plot measurement and floors for a first cost direction.",
          "We prepare the item-wise BOQ and approximate estimate.",
          "Walk through the main items with you and your family over WhatsApp/video call.",
          "Files delivered online to you and shared with family for contractor comparison.",
        ],
      },
      faqTitle: "Common questions",
      faqs: [
        {
          q: "বাড়ি বানাতে কত টাকা লাগবে — can you tell me the total first?",
          a: "A responsible total needs your plot size, floors and finishing level. Try the Cost Estimator on this site for a first direction, then send your drawings on WhatsApp for an item-wise BOQ. Any figure before drawings is approximate, because material rates vary by area and time.",
        },
        {
          q: "Can you check my contractor's estimate?",
          a: "Yes — send the contractor's estimate with your drawings. We compare quantities item by item so you can see where the difference is, instead of arguing over one total number.",
        },
        {
          q: "What does BOQ estimation cost?",
          a: "Fee: Contractual, depending on building size and scope, agreed before work begins. No fixed package price and no hidden charges.",
        },
      ],
    },
    bn: {
      title: "বাড়ি বানাতে কত টাকা লাগবে — BOQ হিসাব ও রড সিমেন্টের হিসাব",
      h1: "বাড়ি বানাতে কত টাকা লাগবে — BOQ হিসাব",
      description:
        "বাড়ি বানাতে কত টাকা লাগবে? সারা বাংলাদেশে বাড়ি ও ভবনের BOQ হিসাব, রড সিমেন্টের হিসাব (rod cement hisab) — প্রবাস থেকে বাজেট করা মালিকদের জন্যও। Fee: Contractual।",
      keywords: [
        "বাড়ি বানাতে কত টাকা লাগবে",
        "BOQ হিসাব",
        "রড সিমেন্টের হিসাব",
        "প্রতি স্কয়ার ফিট বাড়ি বানানোর খরচ",
        "বিল্ডিং তৈরির খরচের হিসাব",
        "bari banate koto taka lagbe",
        "boq hisab",
        "rod cement hisab",
        "BOQ estimation service Bangladesh",
      ],
      kicker: "BOQ · খরচের হিসাব · রড সিমেন্ট",
      intro:
        "বাড়ি বানাতে আসলে কত টাকা লাগবে? BOQ (Bill of Quantities) আপনার ড্রইংকে পরিমাণে রূপ দেয়: রড, সিমেন্ট, ইট, বালি ও মজুরির আইটেম — যার ওপর বাজেট করা যায়, ঠিকাদারের হিসাব যাচাই করা যায়, আর সঞ্চয় বা ঋণের পরিকল্পনা করা যায়। বাংলাদেশের যেকোনো জেলার ভবনের জন্য।",
      whoTitle: "কার জন্য এই সেবা",
      who: [
        "নির্মাণ শুরুর আগে মোট খরচ ও মালামালের পরিমাণ জানতে চান এমন মালিক।",
        "প্রবাস থেকে বাজেট করা মালিক, যাদের মুখের হিসাব নয়, যাচাই করা যায় এমন সংখ্যা দরকার।",
        "ঠিকাদারের হিসাব পেয়েছেন এবং আইটেম ধরে যাচাই করতে চান এমন মালিক।",
        "প্রজেক্টের জন্য BOQ তৈরি দরকার এমন ছোট ডেভেলপার ও ঠিকাদার।",
      ],
      getTitle: "কী কী পাবেন",
      gets: [
        "আপনার ড্রইং থেকে আইটেম অনুযায়ী BOQ — ফাউন্ডেশন, স্ট্রাকচার ও ফিনিশিং আইটেম আলাদা করে।",
        "মালামালের পরিমাণের ধারণা: রড, সিমেন্ট, ইট, বালি ও অন্যান্য বড় আইটেম।",
        "বাজেট পরিকল্পনার জন্য আনুমানিক খরচের হিসাব। মালামালের দাম এলাকা ও সময় অনুযায়ী বদলায়, তাই এটি পরিকল্পনার হিসাব, নির্দিষ্ট কোটেশন নয়।",
        "একই আইটেমে ঠিকাদারদের কোটেশন তুলনা করার স্পষ্ট ভিত্তি।",
      ],
      processTitle: "কাজের ধাপ",
      process: [
        "WhatsApp-এ প্ল্যান/ড্রইং পাঠান (বা প্রথম ধারণার জন্য জমির মাপ ও তলার সংখ্যা)।",
        "কাজ শুরুর আগে পরিধি ও চুক্তিভিত্তিক ফি স্পষ্টভাবে ঠিক করা হয়।",
        "ড্রইং থেকে পরিমাণ মেপে আইটেম অনুযায়ী সাজানো হয়।",
        "BOQ/হিসাবের ফাইল অনলাইনে পৌঁছে দেওয়া হয় — সারা বাংলাদেশে বা প্রবাসে — বড় আইটেমগুলো বুঝিয়ে দেওয়াসহ।",
      ],
      deliveryTitle: "ডেলিভারি",
      delivery:
        "BOQ ফাইল অনলাইনে ডেলিভারি দেওয়া হয়। ডেলিভারির সময় ভবনের আকার ও ড্রইংয়ের পূর্ণতার ওপর নির্ভর করে এবং কাজ শুরুর আগেই ঠিক করা হয়। Fee: Contractual (ফি চুক্তিভিত্তিক) — শুরুতে অগ্রিমসহ, কোনো লুকানো খরচ নেই।",
      nrb: {
        title: "প্রবাস থেকে দেশের বাড়ির বাজেট করুন",
        body: "নির্মাণের জন্য টাকা পাঠানোর আগে পরিমাণগুলো জানুন। WhatsApp-এ (01778-506500) ড্রইং পাঠান এবং আইটেম অনুযায়ী BOQ পান, যা পরিবারের সঙ্গে আলোচনা করে স্থানীয় ঠিকাদারের হিসাবের সঙ্গে মেলাতে পারবেন।",
        steps: [
          "WhatsApp-এ প্ল্যান/ড্রইং পাঠান, বা প্রথম খরচের ধারণার জন্য জমির মাপ ও তলার সংখ্যা।",
          "আইটেম অনুযায়ী BOQ ও আনুমানিক হিসাব তৈরি করা হয়।",
          "আপনি ও পরিবারের সঙ্গে WhatsApp/ভিডিও কলে বড় আইটেমগুলো বুঝিয়ে দেওয়া হয়।",
          "ফাইল অনলাইনে আপনার কাছে ও ঠিকাদার তুলনার জন্য পরিবারের সঙ্গে শেয়ার করা হয়।",
        ],
      },
      faqTitle: "সাধারণ প্রশ্ন",
      faqs: [
        {
          q: "বাড়ি বানাতে কত টাকা লাগবে — আগে মোটটা বলতে পারবেন?",
          a: "দায়িত্বশীল মোট হিসাবের জন্য জমির মাপ, তলার সংখ্যা ও ফিনিশিংয়ের ধরন লাগে। প্রথম ধারণার জন্য এই সাইটের খরচ ক্যালকুলেটর দেখুন, তারপর আইটেম অনুযায়ী BOQ-এর জন্য WhatsApp-এ ড্রইং পাঠান। ড্রইংয়ের আগের যেকোনো সংখ্যা আনুমানিক, কারণ মালামালের দাম এলাকা ও সময় অনুযায়ী বদলায়।",
        },
        {
          q: "আমার ঠিকাদারের হিসাব যাচাই করে দিতে পারবেন?",
          a: "হ্যাঁ — ড্রইংসহ ঠিকাদারের হিসাব পাঠান। আইটেম ধরে পরিমাণ মিলিয়ে দেখা হয়, যাতে একটা মোট সংখ্যা নিয়ে তর্কের বদলে পার্থক্য কোথায় তা দেখতে পান।",
        },
        {
          q: "BOQ হিসাবের খরচ কত?",
          a: "Fee: Contractual (ফি চুক্তিভিত্তিক) — ভবনের আকার ও পরিধির ওপর নির্ভর করে, কাজ শুরুর আগেই ঠিক করা হয়। নির্দিষ্ট প্যাকেজ মূল্য বা লুকানো খরচ নেই।",
        },
      ],
    },
  },
  {
    slug: "soil-test-survey",
    related: ["structural-design", "complete-building-design", "house-plan-design"],
    extraLinks: [
      { href: "/contact", en: "Contact us", bn: "যোগাযোগ করুন" },
      { href: "/faq", en: "Read the FAQ", bn: "সাধারণ জিজ্ঞাসা পড়ুন" },
    ],
    en: {
      title: "Soil Test for Building Foundation in Bangladesh",
      h1: "Soil Test & Survey for Building Foundation in Bangladesh",
      description:
        "Soil test for building foundation (মাটি পরীক্ষা / mati porikkha) and land survey guidance for plots across Bangladesh — borehole direction, soil report for foundation design. Fee: Contractual.",
      keywords: [
        "soil test for building foundation Bangladesh",
        "soil investigation service",
        "borehole test building",
        "soil test report foundation design",
        "মাটি পরীক্ষা",
        "বাড়ির মাটি পরীক্ষা",
        "mati porikkha",
        "soil test Bangladesh",
      ],
      kicker: "Soil Test · মাটি পরীক্ষা · Survey",
      intro:
        "Foundation type and depth should follow the soil, not guesswork. A soil test (মাটি পরীক্ষা) gives the bearing information your structural design needs, and a proper land survey settles plot measurement before design starts — for plots across Bangladesh.",
      whoTitle: "Who this is for",
      who: [
        "Owners about to start foundation work who need soil bearing information first.",
        "Owners whose structural design is waiting on a soil test report.",
        "Owners unsure about exact plot measurement, boundary or road side before design.",
        "NRB owners arranging soil test and survey back home through family coordination.",
      ],
      getTitle: "What you get",
      gets: [
        "Guidance on borehole number and depth direction for your building size and floors.",
        "Soil test report direction usable for foundation design decisions.",
        "Land survey / plot measurement guidance so the design starts from correct dimensions.",
        "Clear next-step advice: how the report feeds into structural and foundation drawing.",
      ],
      processTitle: "How it works",
      process: [
        "Tell us the plot location area, plot size and how many floors you plan — call 01631-186218 or WhatsApp 01778-506500.",
        "Scope and contractual fee are agreed clearly before work begins; site-visit feasibility is confirmed in consultation, not promised in advance.",
        "Soil test / survey is arranged and the report is prepared.",
        "Report is shared with you (and family, for NRB owners) with guidance on the foundation decision.",
      ],
      deliveryTitle: "Delivery",
      delivery:
        "Report delivery time depends on test scope and site conditions and is agreed before work starts. Fee: Contractual — agreed before work begins, with an advance to start and no hidden charges. No fixed price is quoted here because borehole number and depth vary by building.",
      nrb: {
        title: "Arrange soil test back home from abroad",
        body: "Message the plot area and planned floors on WhatsApp (01778-506500). We coordinate with your family in Bangladesh for site access, and the report and foundation guidance come back to you online.",
        steps: [
          "WhatsApp the plot area, measurement and planned floors.",
          "Scope and contractual fee agreed; family contact for site access confirmed.",
          "Soil test / survey arranged with family coordination on site.",
          "Report shared online with you and family, with foundation next steps.",
        ],
      },
      faqTitle: "Common questions",
      faqs: [
        {
          q: "Is a soil test needed for a small house?",
          a: "It depends on floors, soil condition and neighbouring buildings. Tell us your plot and plan in a free consultation and we will advise whether a test is needed and what scope makes sense — instead of selling a fixed package.",
        },
        {
          q: "How many boreholes will my building need?",
          a: "Borehole number and depth depend on building footprint, floors and soil variation. That is decided in consultation for your plot, which is also why the fee is contractual rather than a fixed price.",
        },
        {
          q: "What does a soil test cost?",
          a: "Fee: Contractual, depending on boreholes, depth and location, agreed before work begins. No fixed price and no hidden charges.",
        },
      ],
    },
    bn: {
      title: "মাটি পরীক্ষা — ফাউন্ডেশনের জন্য সয়েল টেস্ট ও সার্ভে",
      h1: "মাটি পরীক্ষা ও জমি সার্ভে",
      description:
        "সারা বাংলাদেশে বাড়ির ফাউন্ডেশনের জন্য মাটি পরীক্ষা (mati porikkha) ও জমি সার্ভের দিকনির্দেশনা — বোরহোল ও ফাউন্ডেশন ডিজাইনের জন্য সয়েল রিপোর্ট। Fee: Contractual।",
      keywords: [
        "মাটি পরীক্ষা",
        "বাড়ির মাটি পরীক্ষা",
        "ফাউন্ডেশনের জন্য সয়েল টেস্ট",
        "মাটির বেয়ারিং ক্যাপাসিটি",
        "mati porikkha",
        "soil test Bangladesh",
        "soil test for building foundation Bangladesh",
      ],
      kicker: "মাটি পরীক্ষা · সার্ভে · ফাউন্ডেশন",
      intro:
        "ফাউন্ডেশনের ধরন ও গভীরতা অনুমানে নয়, মাটির তথ্য অনুযায়ী হওয়া উচিত। মাটি পরীক্ষা (সয়েল টেস্ট) স্ট্রাকচারাল ডিজাইনের জন্য প্রয়োজনীয় বেয়ারিং তথ্য দেয়, আর সঠিক জমি সার্ভে ডিজাইন শুরুর আগেই জমির মাপ নিশ্চিত করে — সারা বাংলাদেশের জমির জন্য।",
      whoTitle: "কার জন্য এই সেবা",
      who: [
        "ফাউন্ডেশনের কাজ শুরুর আগে মাটির বেয়ারিং তথ্য দরকার এমন মালিক।",
        "যাদের স্ট্রাকচারাল ডিজাইন সয়েল টেস্ট রিপোর্টের জন্য অপেক্ষা করছে।",
        "ডিজাইনের আগে জমির সঠিক মাপ, সীমানা বা রাস্তার দিক নিয়ে অনিশ্চিত মালিক।",
        "প্রবাসী মালিক, যারা পরিবারের সমন্বয়ে দেশে মাটি পরীক্ষা ও সার্ভের ব্যবস্থা করতে চান।",
      ],
      getTitle: "কী কী পাবেন",
      gets: [
        "ভবনের আকার ও তলার সংখ্যা অনুযায়ী বোরহোলের সংখ্যা ও গভীরতার দিকনির্দেশনা।",
        "ফাউন্ডেশন ডিজাইনের সিদ্ধান্তে ব্যবহারযোগ্য সয়েল টেস্ট রিপোর্টের দিকনির্দেশনা।",
        "জমি সার্ভে / মাপের দিকনির্দেশনা, যাতে ডিজাইন সঠিক মাপ থেকে শুরু হয়।",
        "পরের ধাপের স্পষ্ট পরামর্শ: রিপোর্ট কীভাবে স্ট্রাকচারাল ও ফাউন্ডেশন ড্রইংয়ে কাজে লাগবে।",
      ],
      processTitle: "কাজের ধাপ",
      process: [
        "জমির এলাকা, জমির মাপ আর কয় তলা পরিকল্পনা জানান — কল 01631-186218 বা WhatsApp 01778-506500।",
        "কাজ শুরুর আগে পরিধি ও চুক্তিভিত্তিক ফি স্পষ্টভাবে ঠিক করা হয়; সাইটে যাওয়া সম্ভব কিনা পরামর্শেই নিশ্চিত করা হয়, আগে থেকে প্রতিশ্রুতি দেওয়া হয় না।",
        "মাটি পরীক্ষা / সার্ভের ব্যবস্থা করা হয় এবং রিপোর্ট তৈরি হয়।",
        "রিপোর্ট আপনার কাছে (প্রবাসী মালিকের ক্ষেত্রে পরিবারের কাছেও) ফাউন্ডেশনের সিদ্ধান্তের পরামর্শসহ পৌঁছে দেওয়া হয়।",
      ],
      deliveryTitle: "ডেলিভারি",
      delivery:
        "রিপোর্ট ডেলিভারির সময় পরীক্ষার পরিধি ও সাইটের অবস্থার ওপর নির্ভর করে এবং কাজ শুরুর আগেই ঠিক করা হয়। Fee: Contractual (ফি চুক্তিভিত্তিক) — শুরুতে অগ্রিমসহ, কোনো লুকানো খরচ নেই। বোরহোলের সংখ্যা ও গভীরতা ভবন অনুযায়ী বদলায় বলে এখানে নির্দিষ্ট মূল্য দেওয়া হয় না।",
      nrb: {
        title: "প্রবাস থেকে দেশে মাটি পরীক্ষার ব্যবস্থা করুন",
        body: "WhatsApp-এ (01778-506500) জমির এলাকা ও পরিকল্পিত তলার সংখ্যা জানান। সাইটে প্রবেশের জন্য দেশে থাকা পরিবারের সঙ্গে সমন্বয় করা হয়, রিপোর্ট ও ফাউন্ডেশনের পরামর্শ অনলাইনে আপনার কাছে ফিরে আসে।",
        steps: [
          "WhatsApp-এ জমির এলাকা, মাপ ও পরিকল্পিত তলার সংখ্যা পাঠান।",
          "পরিধি ও চুক্তিভিত্তিক ফি ঠিক করা হয়; সাইটে প্রবেশের জন্য পরিবারের যোগাযোগ নিশ্চিত করা হয়।",
          "পরিবারের সমন্বয়ে সাইটে মাটি পরীক্ষা / সার্ভের ব্যবস্থা করা হয়।",
          "রিপোর্ট অনলাইনে আপনার ও পরিবারের কাছে, ফাউন্ডেশনের পরের ধাপসহ।",
        ],
      },
      faqTitle: "সাধারণ প্রশ্ন",
      faqs: [
        {
          q: "ছোট বাড়ির জন্য কি মাটি পরীক্ষা লাগবে?",
          a: "তলার সংখ্যা, মাটির অবস্থা ও পাশের ভবনের ওপর নির্ভর করে। ফ্রি পরামর্শে জমি ও পরিকল্পনা জানান — নির্দিষ্ট প্যাকেজ বিক্রির বদলে পরীক্ষা লাগবে কিনা ও কী পরিধি যুক্তিসংগত তা পরামর্শ দেওয়া হবে।",
        },
        {
          q: "আমার ভবনের জন্য কয়টা বোরহোল লাগবে?",
          a: "বোরহোলের সংখ্যা ও গভীরতা ভবনের আয়তন, তলার সংখ্যা ও মাটির ভিন্নতার ওপর নির্ভর করে। তা আপনার জমির জন্য পরামর্শেই ঠিক করা হয় — এ কারণেই ফি নির্দিষ্ট মূল্যের বদলে চুক্তিভিত্তিক।",
        },
        {
          q: "মাটি পরীক্ষার খরচ কত?",
          a: "Fee: Contractual (ফি চুক্তিভিত্তিক) — বোরহোল, গভীরতা ও এলাকার ওপর নির্ভর করে, কাজ শুরুর আগেই ঠিক করা হয়। নির্দিষ্ট মূল্য বা লুকানো খরচ নেই।",
        },
      ],
    },
  },
  {
    slug: "plan-preparation-submission-support",
    related: ["house-plan-design", "complete-building-design", "structural-design"],
    extraLinks: [
      { href: "/approval-guide", en: "Approval Guide & document checklist", bn: "অনুমোদন গাইড ও কাগজপত্রের তালিকা" },
      { href: "/contact", en: "Contact us", bn: "যোগাযোগ করুন" },
    ],
    en: {
      title: "Plan Preparation & Submission Support — RAJUK / Municipality",
      h1: "Plan Preparation & Submission Support in Bangladesh",
      description:
        "Building plan preparation and submission support (রাজউক প্ল্যান জমা / rajuk plan pass) for RAJUK, municipality and local authorities across Bangladesh — drawings and document preparation. Approval is decided by the authority. Fee: Contractual.",
      keywords: [
        "RAJUK plan submission support",
        "building plan approval documents Bangladesh",
        "municipality building plan submission",
        "plan preparation service Bangladesh",
        "রাজউক প্ল্যান জমা",
        "পৌরসভা বাড়ির প্ল্যান পাস",
        "rajuk plan pass",
        "barir plan pass korte ki lage",
      ],
      kicker: "RAJUK · Municipality · Plan Submission",
      intro:
        "Submitting a building plan means the right drawings and the right documents, prepared the way your authority expects — RAJUK, municipality (পৌরসভা) or local authority, wherever your plot is in Bangladesh. We prepare the plan set and support the submission file; the approval decision itself belongs to the authority.",
      whoTitle: "Who this is for",
      who: [
        "Owners who must submit a house or building plan and do not know which drawings and documents are needed.",
        "Owners preparing deed, mutation, khatian and related papers for the submission file.",
        "NRB owners whose family back home needs a prepared plan file for submission.",
        "Owners whose earlier submission needs drawing corrections or a revised set.",
      ],
      getTitle: "What you get",
      gets: [
        "Plan drawings prepared for submission — floor plans and related sheets as your authority requires.",
        "Document checklist guidance: deed, mutation, khatian and other papers to arrange.",
        "Setback / FAR direction discussed for your plot and road width before the file is prepared.",
        "Submission file preparation support, with corrections direction if the authority asks for changes.",
      ],
      processTitle: "How it works",
      process: [
        "Tell us the plot area, authority (RAJUK / municipality / local), plot size and floors on WhatsApp — free consultation first.",
        "We check the document list direction with you and agree scope and contractual fee.",
        "Plan drawings and the submission file are prepared and shared with you for review.",
        "You submit to the authority; if corrections are asked, we support the revised drawings as agreed.",
      ],
      deliveryTitle: "Delivery",
      delivery:
        "Drawing files are delivered online anywhere in Bangladesh and to NRB owners abroad; printed sets are arranged as agreed in consultation. Delivery time depends on drawing scope and document readiness and is agreed before work starts. Fee: Contractual — agreed before work begins, with an advance to start and no hidden charges.",
      nrb: {
        title: "Plan submission while you are abroad",
        body: "Send plot papers and measurement on WhatsApp (01778-506500). We prepare the plan set, coordinate with your family in Bangladesh for the document side, and deliver the files online to both of you.",
        steps: [
          "WhatsApp the plot measurement, area/authority and available papers (deed, mutation, khatian).",
          "Document checklist and drawing scope agreed with you and family together.",
          "Plan drawings prepared and shared online for review.",
          "Final files delivered to you and family for submission; correction support as agreed.",
        ],
      },
      faqTitle: "Common questions",
      faqs: [
        {
          q: "What documents are needed to submit a building plan?",
          a: "Typically ownership papers such as deed, mutation and khatian, plus the plan drawings — the exact list depends on your authority and plot. See the Approval Guide on this site, then confirm your list in a free consultation.",
        },
        {
          q: "Do you submit the plan to RAJUK / municipality for me?",
          a: "We prepare the drawings and support the submission file. Submission and the approval decision are handled through the authority's own process — we do not promise an approval outcome, because that decision is the authority's.",
        },
        {
          q: "What does plan preparation and submission support cost?",
          a: "Fee: Contractual, depending on building size, drawings needed and authority requirements, agreed before work begins. No fixed package price and no hidden charges.",
        },
      ],
    },
    bn: {
      title: "রাজউক প্ল্যান জমা — প্ল্যান তৈরি ও জমা দেওয়ার সহায়তা",
      h1: "রাজউক প্ল্যান জমা ও প্ল্যান তৈরি সহায়তা",
      description:
        "রাজউক, পৌরসভা ও স্থানীয় কর্তৃপক্ষের কাছে বাড়ির প্ল্যান জমার জন্য ড্রইং ও কাগজপত্র তৈরির সহায়তা (rajuk plan pass) — সারা বাংলাদেশে। অনুমোদনের সিদ্ধান্ত কর্তৃপক্ষের। Fee: Contractual।",
      keywords: [
        "রাজউক প্ল্যান জমা",
        "রাজউক প্ল্যান জমা দেওয়ার নিয়ম",
        "পৌরসভা বাড়ির প্ল্যান পাস",
        "বাড়ির প্ল্যান অনুমোদনের কাগজপত্র",
        "rajuk plan pass",
        "pourashava plan pass",
        "RAJUK plan submission support",
      ],
      kicker: "রাজউক · পৌরসভা · প্ল্যান জমা",
      intro:
        "বিল্ডিং প্ল্যান জমা মানে সঠিক ড্রইং আর সঠিক কাগজপত্র, আপনার কর্তৃপক্ষ যেভাবে চায় সেভাবে তৈরি — রাজউক, পৌরসভা বা স্থানীয় কর্তৃপক্ষ, জমি বাংলাদেশের যেখানেই হোক। আমরা প্ল্যান সেট তৈরি ও জমার ফাইলে সহায়তা করি; অনুমোদনের সিদ্ধান্তটি কর্তৃপক্ষের নিজের।",
      whoTitle: "কার জন্য এই সেবা",
      who: [
        "বাড়ি বা ভবনের প্ল্যান জমা দিতে হবে, কিন্তু কোন ড্রইং ও কাগজ লাগবে জানেন না এমন মালিক।",
        "জমার ফাইলের জন্য দলিল, নামজারি (মিউটেশন), খতিয়ান ও সংশ্লিষ্ট কাগজ গোছাচ্ছেন এমন মালিক।",
        "প্রবাসী মালিক, যাদের দেশে থাকা পরিবারের জমার জন্য তৈরি প্ল্যান ফাইল দরকার।",
        "আগের জমায় ড্রইং সংশোধন বা নতুন সেট দরকার এমন মালিক।",
      ],
      getTitle: "কী কী পাবেন",
      gets: [
        "জমার জন্য তৈরি প্ল্যান ড্রইং — আপনার কর্তৃপক্ষের প্রয়োজন অনুযায়ী ফ্লোর প্ল্যান ও সংশ্লিষ্ট শিট।",
        "কাগজপত্রের তালিকার দিকনির্দেশনা: দলিল, নামজারি, খতিয়ান ও অন্যান্য কাগজ গোছানো।",
        "ফাইল তৈরির আগে আপনার জমি ও রাস্তার প্রস্থ অনুযায়ী সেটব্যাক / FAR-এর ধারণা নিয়ে আলোচনা।",
        "জমার ফাইল তৈরিতে সহায়তা, কর্তৃপক্ষ বদল চাইলে সংশোধনের দিকনির্দেশনাসহ।",
      ],
      processTitle: "কাজের ধাপ",
      process: [
        "WhatsApp-এ জমির এলাকা, কর্তৃপক্ষ (রাজউক / পৌরসভা / স্থানীয়), জমির মাপ ও তলার সংখ্যা জানান — আগে ফ্রি পরামর্শ।",
        "কাগজপত্রের তালিকার ধারণা আপনার সঙ্গে যাচাই করে পরিধি ও চুক্তিভিত্তিক ফি ঠিক করা হয়।",
        "প্ল্যান ড্রইং ও জমার ফাইল তৈরি করে আপনার দেখার জন্য পাঠানো হয়।",
        "আপনি কর্তৃপক্ষের কাছে জমা দেন; সংশোধন চাওয়া হলে ঠিক করা অনুযায়ী সংশোধিত ড্রইংয়ে সহায়তা করা হয়।",
      ],
      deliveryTitle: "ডেলিভারি",
      delivery:
        "ড্রইং ফাইল অনলাইনে সারা বাংলাদেশে এবং প্রবাসী মালিকের কাছেও পৌঁছে দেওয়া হয়; ছাপানো সেট পরামর্শে ঠিক করা অনুযায়ী ব্যবস্থা করা হয়। ডেলিভারির সময় ড্রইংয়ের পরিধি ও কাগজপত্রের প্রস্তুতির ওপর নির্ভর করে এবং কাজ শুরুর আগেই ঠিক করা হয়। Fee: Contractual (ফি চুক্তিভিত্তিক) — শুরুতে অগ্রিমসহ, কোনো লুকানো খরচ নেই।",
      nrb: {
        title: "প্রবাসে থেকেই প্ল্যান জমার প্রস্তুতি",
        body: "WhatsApp-এ (01778-506500) জমির কাগজ ও মাপ পাঠান। প্ল্যান সেট তৈরি করে কাগজপত্রের দিকটা দেশে থাকা পরিবারের সঙ্গে সমন্বয় করা হয়, ফাইল অনলাইনে দুজনের কাছেই পৌঁছায়।",
        steps: [
          "WhatsApp-এ জমির মাপ, এলাকা/কর্তৃপক্ষ আর হাতে থাকা কাগজ (দলিল, নামজারি, খতিয়ান) পাঠান।",
          "আপনি ও পরিবার একসঙ্গে কাগজের তালিকা ও ড্রইংয়ের পরিধি ঠিক করেন।",
          "প্ল্যান ড্রইং তৈরি করে অনলাইনে দেখার জন্য পাঠানো হয়।",
          "চূড়ান্ত ফাইল আপনার ও পরিবারের কাছে জমার জন্য পৌঁছায়; সংশোধন সহায়তা ঠিক করা অনুযায়ী।",
        ],
      },
      faqTitle: "সাধারণ প্রশ্ন",
      faqs: [
        {
          q: "বিল্ডিং প্ল্যান জমা দিতে কী কী কাগজ লাগে?",
          a: "সাধারণত দলিল, নামজারি ও খতিয়ানের মতো মালিকানার কাগজ, সঙ্গে প্ল্যান ড্রইং — সঠিক তালিকা আপনার কর্তৃপক্ষ ও জমির ওপর নির্ভর করে। এই সাইটের অনুমোদন গাইড দেখুন, তারপর ফ্রি পরামর্শে আপনার তালিকা নিশ্চিত করুন।",
        },
        {
          q: "আপনারা কি আমার হয়ে রাজউক / পৌরসভায় প্ল্যান জমা দেন?",
          a: "আমরা ড্রইং তৈরি ও জমার ফাইলে সহায়তা করি। জমা ও অনুমোদনের সিদ্ধান্ত কর্তৃপক্ষের নিজস্ব প্রক্রিয়ায় হয় — অনুমোদনের ফলাফলের প্রতিশ্রুতি আমরা দিই না, কারণ সেই সিদ্ধান্ত কর্তৃপক্ষের।",
        },
        {
          q: "প্ল্যান তৈরি ও জমা দেওয়ার সহায়তার খরচ কত?",
          a: "Fee: Contractual (ফি চুক্তিভিত্তিক) — ভবনের আকার, প্রয়োজনীয় ড্রইং ও কর্তৃপক্ষের শর্তের ওপর নির্ভর করে, কাজ শুরুর আগেই ঠিক করা হয়। নির্দিষ্ট প্যাকেজ মূল্য বা লুকানো খরচ নেই।",
        },
      ],
    },
  },
  {
    slug: "site-supervision",
    related: ["structural-design", "complete-building-design", "boq-estimation"],
    extraLinks: [
      { href: "/contact", en: "Contact us", bn: "যোগাযোগ করুন" },
      { href: "/portfolio", en: "See real projects", bn: "আসল প্রজেক্ট দেখুন" },
    ],
    en: {
      title: "Site Supervision Service in Bangladesh — Casting & Construction Check",
      h1: "Site Supervision in Bangladesh",
      description:
        "Construction site supervision (সাইট সুপারভিশন, ছাদ ঢালাই তদারকি / chad dhalai check) — rod binding, column, beam and slab casting checks against your drawings. Fee: Contractual.",
      keywords: [
        "construction supervision service Bangladesh",
        "site supervision engineer",
        "slab casting supervision",
        "সাইট সুপারভিশন",
        "ছাদ ঢালাই তদারকি",
        "site supervision",
        "chad dhalai check",
        "column beam check",
      ],
      kicker: "Site Supervision · Casting Check",
      intro:
        "Drawings only protect you if the site follows them. Site supervision checks rod binding, column, beam and slab casting work against your structural drawing at the moments that cannot be fixed later — especially before and during casting (ছাদ ঢালাই তদারকি).",
      whoTitle: "Who this is for",
      who: [
        "Owners whose construction is running and who worry the contractor is not following the drawing.",
        "Owners with a slab casting date coming up who want rod binding checked before concrete is poured.",
        "NRB owners building back home who need site progress checked and reported while abroad.",
        "Owners who want material and workmanship checked at key stages, not after the fact.",
      ],
      getTitle: "What you get",
      gets: [
        "Pre-casting check direction: rod binding, cover, column/beam alignment against the drawing.",
        "Casting-day supervision support as agreed in consultation.",
        "Stage-wise observations shared with you — what matches the drawing, what needs correction.",
        "Practical correction guidance for your contractor before the next stage covers the work.",
      ],
      processTitle: "How it works",
      process: [
        "Tell us the site area, construction stage and casting date — call 01631-186218 or WhatsApp 01778-506500.",
        "Scope, visit plan and contractual fee are agreed clearly; site-visit feasibility is confirmed in consultation, not promised in advance.",
        "Checks are done against your structural drawing at the agreed stages.",
        "Findings and corrections are shared with you (and family, for NRB owners) the same way — WhatsApp updates with photos where possible.",
      ],
      deliveryTitle: "Delivery",
      delivery:
        "Supervision is scheduled around your construction stages, especially casting dates, and agreed before work starts. Fee: Contractual — agreed before work begins, with an advance to start and no hidden charges.",
      nrb: {
        title: "Watch your construction from abroad",
        body: "Building back home while you are abroad? Share the drawings and casting schedule on WhatsApp (01778-506500); stage checks are coordinated with your family on site and findings come back to you with updates.",
        steps: [
          "WhatsApp your drawings, site area and construction stage/casting date.",
          "Visit scope and contractual fee agreed; family contact on site confirmed.",
          "Stage checks against the drawing, coordinated with family.",
          "Findings and photo updates shared with you online after each agreed stage.",
        ],
      },
      faqTitle: "Common questions",
      faqs: [
        {
          q: "When should I book a casting check?",
          a: "Before the casting date, so rod binding can be checked and corrected while it is still open. Call 01631-186218 or WhatsApp 01778-506500 with your casting date as early as you can.",
        },
        {
          q: "Can you supervise a site outside Dhaka?",
          a: "Site-visit feasibility depends on the site area and stage, and is confirmed honestly in consultation before anything is agreed — we do not promise visits we cannot make. Design and estimate work, by contrast, is delivered online across Bangladesh.",
        },
        {
          q: "What does site supervision cost?",
          a: "Fee: Contractual, depending on stages, visits and site area, agreed before work begins. No fixed package price and no hidden charges.",
        },
      ],
    },
    bn: {
      title: "সাইট সুপারভিশন — ছাদ ঢালাই তদারকি ও নির্মাণ চেক",
      h1: "সাইট সুপারভিশন ও ছাদ ঢালাই তদারকি",
      description:
        "নির্মাণ সাইট সুপারভিশন (chad dhalai check) — রড বাঁধাই, কলাম, বিম ও স্ল্যাব ঢালাই ড্রইং অনুযায়ী হচ্ছে কিনা যাচাই। Fee: Contractual।",
      keywords: [
        "সাইট সুপারভিশন",
        "ছাদ ঢালাই তদারকি",
        "বিল্ডিং নির্মাণ তদারকি",
        "কলাম বিম চেক",
        "site supervision",
        "chad dhalai check",
        "construction supervision Bangladesh",
      ],
      kicker: "সাইট সুপারভিশন · ঢালাই চেক",
      intro:
        "ড্রইং তখনই রক্ষা করে, যখন সাইট তা মেনে চলে। সাইট সুপারভিশনে রড বাঁধাই, কলাম, বিম ও স্ল্যাব ঢালাইয়ের কাজ স্ট্রাকচারাল ড্রইংয়ের সঙ্গে মিলিয়ে যাচাই করা হয় সেই মুহূর্তগুলোতে, যেগুলো পরে ঠিক করা যায় না — বিশেষ করে ঢালাইয়ের আগে ও ঢালাইয়ের সময় (ছাদ ঢালাই তদারকি)।",
      whoTitle: "কার জন্য এই সেবা",
      who: [
        "নির্মাণ চলছে এবং ঠিকাদার ড্রইং মানছে কিনা নিয়ে দুশ্চিন্তায় থাকা মালিক।",
        "ছাদ ঢালাইয়ের তারিখ সামনে — কংক্রিট ঢালার আগে রড বাঁধাই যাচাই করাতে চান এমন মালিক।",
        "প্রবাসী মালিক, যাদের দেশে নির্মাণের অগ্রগতি যাচাই করে রিপোর্ট দরকার।",
        "কাজ শেষ হওয়ার পর নয়, গুরুত্বপূর্ণ ধাপেই মালামাল ও কাজের মান যাচাই চান এমন মালিক।",
      ],
      getTitle: "কী কী পাবেন",
      gets: [
        "ঢালাইয়ের আগের যাচাইয়ের দিকনির্দেশনা: রড বাঁধাই, কভার, কলাম/বিমের অবস্থান ড্রইং অনুযায়ী কিনা।",
        "পরামর্শে ঠিক করা অনুযায়ী ঢালাইয়ের দিনের তদারকি সহায়তা।",
        "ধাপ অনুযায়ী পর্যবেক্ষণ আপনার সঙ্গে শেয়ার — কী ড্রইংয়ের সঙ্গে মিলেছে, কী সংশোধন দরকার।",
        "পরের ধাপে কাজ ঢেকে যাওয়ার আগেই ঠিকাদারের জন্য ব্যবহারিক সংশোধন পরামর্শ।",
      ],
      processTitle: "কাজের ধাপ",
      process: [
        "সাইটের এলাকা, নির্মাণের ধাপ ও ঢালাইয়ের তারিখ জানান — কল 01631-186218 বা WhatsApp 01778-506500।",
        "পরিধি, ভিজিটের পরিকল্পনা ও চুক্তিভিত্তিক ফি স্পষ্টভাবে ঠিক করা হয়; সাইটে যাওয়া সম্ভব কিনা পরামর্শেই নিশ্চিত করা হয়, আগে থেকে প্রতিশ্রুতি দেওয়া হয় না।",
        "ঠিক করা ধাপগুলোতে আপনার স্ট্রাকচারাল ড্রইংয়ের সঙ্গে মিলিয়ে যাচাই করা হয়।",
        "ফলাফল ও সংশোধন আপনার কাছে (প্রবাসী মালিকের ক্ষেত্রে পরিবারের কাছেও) পৌঁছায় — সম্ভব হলে ছবিসহ WhatsApp আপডেটে।",
      ],
      deliveryTitle: "ডেলিভারি",
      delivery:
        "তদারকি আপনার নির্মাণের ধাপ, বিশেষ করে ঢালাইয়ের তারিখ অনুযায়ী সাজানো হয় এবং কাজ শুরুর আগেই ঠিক করা হয়। Fee: Contractual (ফি চুক্তিভিত্তিক) — শুরুতে অগ্রিমসহ, কোনো লুকানো খরচ নেই।",
      nrb: {
        title: "প্রবাস থেকে দেশের নির্মাণ দেখুন",
        body: "প্রবাসে থেকে দেশে বাড়ি বানাচ্ছেন? WhatsApp-এ (01778-506500) ড্রইং ও ঢালাইয়ের সময়সূচি পাঠান; ধাপের যাচাই সাইটে থাকা পরিবারের সঙ্গে সমন্বয় করা হয় এবং ফলাফল আপডেটসহ আপনার কাছে ফিরে আসে।",
        steps: [
          "WhatsApp-এ ড্রইং, সাইটের এলাকা ও নির্মাণের ধাপ/ঢালাইয়ের তারিখ পাঠান।",
          "ভিজিটের পরিধি ও চুক্তিভিত্তিক ফি ঠিক করা হয়; সাইটে পরিবারের যোগাযোগ নিশ্চিত করা হয়।",
          "পরিবারের সমন্বয়ে ড্রইং অনুযায়ী ধাপ যাচাই করা হয়।",
          "প্রতিটি ঠিক করা ধাপের পর ফলাফল ও ছবির আপডেট অনলাইনে আপনার কাছে পৌঁছায়।",
        ],
      },
      faqTitle: "সাধারণ প্রশ্ন",
      faqs: [
        {
          q: "ঢালাই যাচাই কখন বুক করা উচিত?",
          a: "ঢালাইয়ের তারিখের আগে, যাতে রড বাঁধাই খোলা থাকতেই যাচাই ও সংশোধন করা যায়। ঢালাইয়ের তারিখ জানিয়ে যত আগে সম্ভব কল করুন 01631-186218 বা WhatsApp 01778-506500।",
        },
        {
          q: "ঢাকার বাইরের সাইটে কি তদারকি করা যাবে?",
          a: "সাইটে যাওয়া সম্ভব কিনা এলাকা ও ধাপের ওপর নির্ভর করে এবং কিছু ঠিক হওয়ার আগেই পরামর্শে সৎভাবে নিশ্চিত করা হয় — যে ভিজিট করা যাবে না তার প্রতিশ্রুতি দেওয়া হয় না। অন্যদিকে ডিজাইন ও হিসাবের কাজ সারা বাংলাদেশে অনলাইনে পৌঁছে দেওয়া হয়।",
        },
        {
          q: "সাইট সুপারভিশনের খরচ কত?",
          a: "Fee: Contractual (ফি চুক্তিভিত্তিক) — ধাপ, ভিজিট ও সাইটের এলাকার ওপর নির্ভর করে, কাজ শুরুর আগেই ঠিক করা হয়। নির্দিষ্ট প্যাকেজ মূল্য বা লুকানো খরচ নেই।",
        },
      ],
    },
  },
];

export const SEO_LANDINGS: SeoLanding[] = [
  ...SEO_LANDINGS_BASE,
  ...SEO_NEXT_LANDINGS,
  ...SEO_MEP_SURVEY_LANDINGS,
];

export function getSeoLanding(slug: string): SeoLanding | undefined {
  return SEO_LANDINGS.find((landing) => landing.slug === slug);
}

export function seoLandingSlugs(): string[] {
  return SEO_LANDINGS.map((landing) => landing.slug);
}
