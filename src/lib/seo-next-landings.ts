/**
 * Next-batch SEO landings (add-only): plot-size, cost-intent, mosque,
 * NRB and duplex pages, merged into SEO_LANDINGS by seo-landings.ts.
 * English at /services/[slug], Bangla at /bn/[slug]; FAQ/Service schema
 * comes from the shared SeoLanding renderer.
 *
 * Target: clients across Bangladesh (service-area search intent only —
 * no office/address claim) and expatriate Bangladeshis (NRB) building
 * back home. Fee is always "Contractual" (no fixed price), no
 * specialist / guaranteed-approval / trusted-firm claims, and approval
 * is always the relevant authority's decision.
 *
 * Type-only import from seo-landings: erased at runtime, so the
 * seo-landings -> seo-next-landings runtime import is not circular.
 */
import type { LandingLocale, SeoLanding } from "./seo-landings";

type FaqPair = [q: string, a: string];

export interface LocaleSpec {
  title: string;
  h1: string;
  description: string;
  keywords: string[];
  kicker: string;
  intro: string;
  /** Short noun phrase used in the default NRB steps. */
  subject: string;
  who: string[];
  gets: string[];
  process: string[];
  delivery: string;
  nrbTitle: string;
  nrbBody: string;
  nrbSteps?: string[];
  faqs: FaqPair[];
}

const COST = { href: "/cost-estimator", en: "Cost Estimator", bn: "খরচ ক্যালকুলেটর" };
const FAR = { href: "/far-calculator", en: "FAR Calculator", bn: "FAR ক্যালকুলেটর" };
const ROD = {
  href: "/rod-cement-calculator",
  en: "Rod & Cement Calculator",
  bn: "রড ও সিমেন্ট ক্যালকুলেটর",
};
const PORTFOLIO = { href: "/portfolio", en: "See real projects", bn: "আসল প্রজেক্ট দেখুন" };
const CONTACT = { href: "/contact", en: "Contact us", bn: "যোগাযোগ করুন" };

function locale(lang: "en" | "bn", s: LocaleSpec): LandingLocale {
  const en = lang === "en";
  return {
    title: s.title,
    h1: s.h1,
    description: s.description,
    keywords: s.keywords,
    kicker: s.kicker,
    intro: s.intro,
    whoTitle: en ? "Who this is for" : "কার জন্য এই সেবা",
    who: s.who,
    getTitle: en ? "What you get" : "কী কী পাবেন",
    gets: s.gets,
    processTitle: en ? "How it works" : "কাজের ধাপ",
    process: s.process,
    deliveryTitle: en ? "Delivery" : "ডেলিভারি",
    delivery:
      s.delivery +
      (en
        ? " Fee: Contractual — agreed clearly before work begins, with an advance to start and no hidden charges. WhatsApp 01778-506500, call 01631-186218."
        : " Fee: Contractual (ফি চুক্তিভিত্তিক) — কাজ শুরুর আগেই স্পষ্টভাবে ঠিক করা হয়, শুরুতে অগ্রিমসহ, কোনো লুকানো খরচ নেই। WhatsApp 01778-506500, কল 01631-186218।"),
    nrb: {
      title: s.nrbTitle,
      body: s.nrbBody,
      steps:
        s.nrbSteps ??
        (en
          ? [
              `Send the plot measurement (জমির মাপ), road side and your requirements for ${s.subject} on WhatsApp: 01778-506500. Family in Bangladesh can send plot photos or a sketch.`,
              "The first layout or estimate direction is shared online for your review, in your time zone, over WhatsApp or video call.",
              "Revisions are discussed with you and your family together, so everyone decides on the same drawing.",
              "Final PDF/drawing files are delivered online to you, with a copy shared with your family for coordination back home.",
            ]
          : [
              `WhatsApp-এ জমির মাপ, রাস্তার দিক আর ${s.subject} সম্পর্কে আপনার প্রয়োজন পাঠান: 01778-506500। দেশে থাকা পরিবার জমির ছবি বা স্কেচ পাঠাতে পারবেন।`,
              "প্রথম লে-আউট বা হিসাবের ধারণা অনলাইনে পাঠানো হয় আপনার সময় অনুযায়ী WhatsApp বা ভিডিও কলে দেখার জন্য।",
              "আপনি ও পরিবার একসঙ্গে রিভিশন আলোচনা করেন, যাতে সবাই একই ড্রইং দেখে সিদ্ধান্ত নিতে পারেন।",
              "চূড়ান্ত PDF/ড্রইং ফাইল অনলাইনে আপনার কাছে পৌঁছায়, সমন্বয়ের জন্য পরিবারের কাছেও একটি কপি শেয়ার করা হয়।",
            ]),
    },
    faqTitle: en ? "Common questions" : "সাধারণ প্রশ্ন",
    faqs: [
      ...s.faqs.map(([q, a]) => ({ q, a })),
      en
        ? {
            q: `What does ${s.subject} cost with HF Engineering?`,
            a: "Fee: Contractual. It depends on plot size, floors and the agreed scope, and is settled clearly before work begins — no fixed package price and no hidden charges. Message WhatsApp 01778-506500 or call 01631-186218 for a free consultation first.",
          }
        : {
            q: `${s.subject}-এর জন্য HF Engineering-এর ফি কত?`,
            a: "Fee: Contractual (ফি চুক্তিভিত্তিক)। জমির আকার, তলার সংখ্যা ও ঠিক করা কাজের পরিধির ওপর নির্ভর করে এবং কাজ শুরুর আগেই স্পষ্টভাবে ঠিক করা হয় — নির্দিষ্ট প্যাকেজ মূল্য বা লুকানো খরচ নেই। আগে ফ্রি পরামর্শের জন্য WhatsApp 01778-506500 বা কল 01631-186218।",
          },
    ],
  };
}

export function makeSeoLanding(
  slug: string,
  related: string[],
  extraLinks: SeoLanding["extraLinks"],
  en: LocaleSpec,
  bn: LocaleSpec
): SeoLanding {
  return { slug, related, extraLinks, en: locale("en", en), bn: locale("bn", bn) };
}

export const SEO_NEXT_LANDINGS: SeoLanding[] = [
  makeSeoLanding(
    "3-katha-house-design",
    ["small-plot-house-design", "duplex-house-design", "house-plan-design"],
    [FAR, COST],
    {
      title: "3 Katha House Design in Bangladesh — Plan for a 3 Katha Plot",
      h1: "3 Katha House Design in Bangladesh",
      description:
        "3 katha house design (৩ কাঠা জমিতে বাড়ির নকশা) for plots anywhere in Bangladesh and NRB owners building back home. Room, stair and balcony layout that fits a 3 katha plot, with future-floor and rental options. Fee: Contractual.",
      keywords: [
        "3 katha house design Bangladesh",
        "3 katha plot house plan",
        "3 katha duplex design",
        "house design on 3 katha land",
        "৩ কাঠা জমিতে বাড়ির নকশা",
        "3 katha barir design",
        "3 katha jomite bari",
      ],
      kicker: "3 Katha Plot · House Plan · Duplex Option",
      intro:
        "A 3 katha plot (roughly 2,160 sq ft in the common counting — confirm your local measurement) is enough for a comfortable family home, but only if the stair, toilets and light well are placed well from the start. We design 3 katha house plans around your plot shape, road side and family size, whether the plot is in any district of Bangladesh or you are planning from abroad.",
      subject: "a 3 katha house design",
      who: [
        "Owners of a 3 katha plot planning a 2–4 storey family home, in any division or district.",
        "Families deciding between a duplex-style single home and one flat per floor with a rental unit.",
        "NRB owners with a 3 katha family plot back home who will coordinate over WhatsApp.",
        "Owners unsure whether parking, a lift shaft or a bigger drawing room can fit without shrinking the bedrooms.",
      ],
      gets: [
        "Floor plan for each floor sized to your exact plot measurement, shape and road side — not a copied sample plan.",
        "Stair, toilet, kitchen and balcony positions planned for light and ventilation on a compact plot.",
        "A clear option comparison where it helps: duplex layout versus flat-per-floor, with room sizes for both.",
        "Future-floor direction — column positions and stair planned so another floor can be added later if you choose.",
        "Revision rounds agreed before work starts, and final plan files (PDF/drawing) delivered online.",
      ],
      process: [
        "Send the plot measurement, shape (length × width), road side and road width on WhatsApp — free consultation first.",
        "We discuss bedrooms, rental or duplex preference, parking need and future floors, then agree scope and contractual fee.",
        "First layout is shared for family feedback; room sizes and stair position are revised with your comments.",
        "Final plan is delivered online, ready for 3D view, structural drawing, BOQ estimate or plan-submission support.",
      ],
      delivery:
        "Plan files are delivered online (PDF/drawing) anywhere in Bangladesh and to NRB clients abroad. Delivery time depends on plot shape and revision rounds and is agreed before work starts.",
      nrbTitle: "3 katha plot back home, owner abroad?",
      nrbBody:
        "Many NRB families hold a 3 katha plot in Bangladesh and want the design settled before travelling or before construction money is committed. The full design stage runs over WhatsApp, with family back home included in every revision.",
      faqs: [
        [
          "How many bedrooms fit on a 3 katha plot?",
          "It depends on plot shape, road side and how much space the stair and toilets take. A common direction is 2–3 bedrooms per floor with drawing-cum-dining, but the honest answer comes from your exact measurement — send it on WhatsApp (01778-506500) and we will discuss what fits before any fee is agreed.",
        ],
        [
          "Can a duplex house be designed on 3 katha?",
          "Yes, a duplex layout is a common choice on 3 katha when one family will use both floors. The trade-off against one flat per floor (rental income versus family space) is shown in the layout discussion so you decide with room sizes in front of you.",
        ],
        [
          "Do FAR and setback rules affect a 3 katha design?",
          "Where the plot falls under an authority such as RAJUK or a municipality, FAR and setback rules can limit floor area and height, and the authority decides approval. Try the FAR Calculator for a first idea, then discuss your plot and road width with us before finalising floors.",
        ],
      ],
    },
    {
      title: "৩ কাঠা জমিতে বাড়ির নকশা — 3 Katha House Design",
      h1: "৩ কাঠা জমিতে বাড়ির নকশা",
      description:
        "সারা বাংলাদেশে ও প্রবাসী মালিকদের জন্য ৩ কাঠা জমিতে বাড়ির নকশা (3 katha house design)। ছোট জমিতে রুম, সিঁড়ি ও বারান্দার সঠিক লে-আউট, ভবিষ্যৎ তলা ও ভাড়ার ইউনিটের সুযোগসহ। Fee: Contractual।",
      keywords: [
        "৩ কাঠা জমিতে বাড়ির নকশা",
        "৩ কাঠা জমিতে ডুপ্লেক্স",
        "ছোট জমিতে বাড়ির নকশা",
        "3 katha barir design",
        "3 katha jomite bari",
        "3 katha house design Bangladesh",
      ],
      kicker: "৩ কাঠা জমি · বাড়ির নকশা · ডুপ্লেক্স",
      intro:
        "৩ কাঠা জমি (প্রচলিত হিসাবে প্রায় ২,১৬০ বর্গফুট — আপনার এলাকার মাপ নিশ্চিত করে নিন) আরামদায়ক পারিবারিক বাড়ির জন্য যথেষ্ট, তবে শর্ত হলো সিঁড়ি, টয়লেট আর আলো-বাতাসের জায়গা শুরু থেকেই ঠিকমতো বসানো। জমির আকৃতি, রাস্তার দিক ও পরিবারের সদস্য অনুযায়ী ৩ কাঠা জমির বাড়ির নকশা তৈরি করা হয় — জমি বাংলাদেশের যেকোনো জেলায় হোক, কিংবা আপনি প্রবাস থেকে পরিকল্পনা করুন।",
      subject: "৩ কাঠা জমিতে বাড়ির নকশা",
      who: [
        "যেকোনো বিভাগ বা জেলায় ৩ কাঠা জমিতে ২–৪ তলা পারিবারিক বাড়ির পরিকল্পনাকারী মালিক।",
        "ডুপ্লেক্স ধরনের একক বাড়ি, নাকি প্রতি তলায় একটি করে ফ্ল্যাট ও ভাড়ার ইউনিট — সিদ্ধান্ত নিতে চাওয়া পরিবার।",
        "দেশে ৩ কাঠা পারিবারিক জমি থাকা প্রবাসী মালিক, যারা WhatsApp-এ সমন্বয় করবেন।",
        "পার্কিং, লিফটের জায়গা বা বড় ড্রইং রুম রাখতে গিয়ে বেডরুম ছোট হয়ে যাবে কিনা তা নিয়ে দ্বিধায় থাকা মালিক।",
      ],
      gets: [
        "আপনার জমির সঠিক মাপ, আকৃতি ও রাস্তার দিক অনুযায়ী প্রতিটি তলার ফ্লোর প্ল্যান — কপি করা নমুনা প্ল্যান নয়।",
        "ছোট জমিতে আলো-বাতাসের কথা ভেবে সিঁড়ি, টয়লেট, রান্নাঘর ও বারান্দার অবস্থান।",
        "প্রয়োজনে স্পষ্ট তুলনা: ডুপ্লেক্স লে-আউট বনাম প্রতি তলায় ফ্ল্যাট, দুটোরই রুমের মাপসহ।",
        "ভবিষ্যৎ তলার দিকনির্দেশনা — কলামের অবস্থান ও সিঁড়ি এমনভাবে, যাতে চাইলে পরে আরেক তলা তোলা যায়।",
        "কাজ শুরুর আগে ঠিক করা রিভিশন, আর চূড়ান্ত নকশার ফাইল (PDF/ড্রইং) অনলাইনে ডেলিভারি।",
      ],
      process: [
        "WhatsApp-এ জমির মাপ, আকৃতি (দৈর্ঘ্য × প্রস্থ), রাস্তার দিক ও রাস্তার প্রস্থ পাঠান — আগে ফ্রি পরামর্শ।",
        "বেডরুম, ভাড়া নাকি ডুপ্লেক্স, পার্কিংয়ের প্রয়োজন ও ভবিষ্যৎ তলা নিয়ে আলোচনা করে কাজের পরিধি ও চুক্তিভিত্তিক ফি ঠিক করা হয়।",
        "প্রথম লে-আউট পরিবারের মতামতের জন্য পাঠানো হয়; আপনার মন্তব্য অনুযায়ী রুমের মাপ ও সিঁড়ির অবস্থান রিভিশন হয়।",
        "চূড়ান্ত নকশা অনলাইনে পৌঁছে দেওয়া হয় — এরপর 3D ভিউ, স্ট্রাকচারাল ড্রইং, BOQ হিসাব বা প্ল্যান জমা দেওয়ার সহায়তার ধাপে যাওয়া যায়।",
      ],
      delivery:
        "নকশার ফাইল অনলাইনে (PDF/ড্রইং) সারা বাংলাদেশে এবং প্রবাসী ক্লায়েন্টের কাছেও পৌঁছে দেওয়া হয়। ডেলিভারির সময় জমির আকৃতি ও রিভিশনের ওপর নির্ভর করে এবং কাজ শুরুর আগেই ঠিক করা হয়।",
      nrbTitle: "দেশে ৩ কাঠা জমি, মালিক প্রবাসে?",
      nrbBody:
        "অনেক প্রবাসী পরিবারের দেশে ৩ কাঠা জমি আছে; দেশে আসার আগে বা নির্মাণে টাকা দেওয়ার আগেই ডিজাইন ঠিক করে রাখতে চান। পুরো ডিজাইনের ধাপ WhatsApp-এ হয়, দেশে থাকা পরিবার প্রতিটি রিভিশনে অংশ নিতে পারে।",
      faqs: [
        [
          "৩ কাঠা জমিতে কয়টি বেডরুম হবে?",
          "জমির আকৃতি, রাস্তার দিক আর সিঁড়ি-টয়লেট কতটা জায়গা নেবে তার ওপর নির্ভর করে। সাধারণত প্রতি তলায় ড্রইং-কাম-ডাইনিংসহ ২–৩টি বেডরুমের দিকেই যাওয়া হয়, তবে সঠিক উত্তর আপনার জমির মাপ থেকেই আসবে — WhatsApp-এ (01778-506500) মাপ পাঠান, ফি ঠিক হওয়ার আগেই কী কী বসবে তা আলোচনা করা হবে।",
        ],
        [
          "৩ কাঠায় কি ডুপ্লেক্স বাড়ি করা যাবে?",
          "হ্যাঁ, এক পরিবার দুই তলা ব্যবহার করলে ৩ কাঠায় ডুপ্লেক্স লে-আউট একটি প্রচলিত পছন্দ। প্রতি তলায় ফ্ল্যাটের (ভাড়ার আয় বনাম পরিবারের জায়গা) সঙ্গে তুলনাটা লে-আউট আলোচনায় রুমের মাপসহ দেখানো হয়, যাতে আপনি দেখে সিদ্ধান্ত নিতে পারেন।",
        ],
        [
          "FAR ও সেটব্যাকের নিয়ম কি ৩ কাঠার ডিজাইনে প্রভাব ফেলে?",
          "জমি রাজউক বা পৌরসভার মতো কোনো কর্তৃপক্ষের আওতায় থাকলে FAR ও সেটব্যাকের নিয়ম ফ্লোরের আয়তন ও উচ্চতা সীমিত করতে পারে, আর অনুমোদনের সিদ্ধান্ত কর্তৃপক্ষেরই। প্রথম ধারণার জন্য FAR ক্যালকুলেটর দেখুন, তারপর তলার সংখ্যা চূড়ান্ত করার আগে জমি ও রাস্তার প্রস্থ নিয়ে আলোচনা করুন।",
        ],
      ],
    }
  ),
  makeSeoLanding(
    "small-plot-house-design",
    ["3-katha-house-design", "house-plan-design", "village-house-design"],
    [FAR, COST],
    {
      title: "Small Plot House Design in Bangladesh — Narrow Plot Plans",
      h1: "Small Plot House Design in Bangladesh",
      description:
        "Small plot house design (ছোট জমিতে বাড়ির নকশা) for narrow and compact plots across Bangladesh and for NRB owners. Light, ventilation, compact stair and privacy planned properly. Fee: Contractual.",
      keywords: [
        "small plot house design Bangladesh",
        "narrow plot house plan",
        "small land house design",
        "2 katha house design",
        "ছোট জমিতে বাড়ির নকশা",
        "সরু জমিতে বাড়ির ডিজাইন",
        "choto jomite barir naksha",
      ],
      kicker: "Small Plot · Narrow Plot · Compact Plan",
      intro:
        "On a small or narrow plot, a copied plan wastes the little space you have — dark middle rooms, a stair eating a bedroom, toilets with no ventilation. We design small plot house plans around your exact measurement, which sides are open, and where the road is, for plots in any district of Bangladesh and for owners planning from abroad.",
      subject: "a small plot house design",
      who: [
        "Owners of small, narrow or irregular plots who cannot use a standard sample plan.",
        "Families with neighbours on two or three sides, worried about light, air and privacy.",
        "NRB owners with a small family plot back home who want the layout settled over WhatsApp.",
        "Owners planning to build 2–3 floors now and add more later on the same small footprint.",
      ],
      gets: [
        "Floor plans fitted to your exact length × width, open sides and road position.",
        "Compact stair and toilet placement that protects bedroom sizes instead of eating them.",
        "Light and ventilation direction — window, ventilator and open-to-sky positions where the plot allows.",
        "Privacy-conscious layout for windows and balconies facing close neighbours.",
        "Future-floor column direction, agreed revisions, and final PDF/drawing files delivered online.",
      ],
      process: [
        "Send plot length × width, which sides are open or blocked, and road side/width on WhatsApp — free consultation first.",
        "We discuss must-have rooms, floors now and later, then agree scope and contractual fee.",
        "First layout is shared with room sizes marked, so trade-offs are visible before you commit.",
        "Revisions follow your feedback; final plan files are delivered online for the next steps.",
      ],
      delivery:
        "Plan files are delivered online (PDF/drawing) anywhere in Bangladesh and to clients abroad. Delivery time depends on plot shape and revisions and is agreed before work starts.",
      nrbTitle: "Small family plot, planning from abroad?",
      nrbBody:
        "A small plot needs more design care, not less — and that care can happen over WhatsApp while you are abroad, with family back home sending plot photos and joining revision calls.",
      faqs: [
        [
          "My plot is very narrow. Is a proper house plan still possible?",
          "Usually yes, but room arrangement changes: stair position, toilet stacking and window sides matter more than on a wide plot. Send the exact measurement and open sides on WhatsApp (01778-506500); we will tell you honestly what fits before any fee is agreed.",
        ],
        [
          "How do light and ventilation work when neighbours are close?",
          "The layout keeps windows and ventilators on the sides that can actually open, uses the stair or a small open-to-sky space where possible, and avoids depending on a neighbour's side that may be built up later. The exact approach follows your plot's open sides.",
        ],
        [
          "Should I check FAR before designing on a small plot?",
          "If your plot is under RAJUK or a municipality, FAR and setback rules may decide how much floor area and height are possible, and approval is the authority's decision. The FAR Calculator gives a first idea; discuss road width and plot details with us before fixing the number of floors.",
        ],
      ],
    },
    {
      title: "ছোট জমিতে বাড়ির নকশা — সরু জমির হাউস প্ল্যান",
      h1: "ছোট জমিতে বাড়ির নকশা",
      description:
        "সারা বাংলাদেশে ছোট ও সরু জমির জন্য বাড়ির নকশা (small plot house design), প্রবাসী মালিকদের জন্যও। আলো-বাতাস, কমপ্যাক্ট সিঁড়ি ও গোপনীয়তা ঠিকমতো পরিকল্পনা করে। Fee: Contractual।",
      keywords: [
        "ছোট জমিতে বাড়ির নকশা",
        "সরু জমিতে বাড়ির ডিজাইন",
        "২ কাঠা জমিতে বাড়ির নকশা",
        "choto jomite barir naksha",
        "small plot house design Bangladesh",
      ],
      kicker: "ছোট জমি · সরু জমি · কমপ্যাক্ট প্ল্যান",
      intro:
        "ছোট বা সরু জমিতে কপি করা প্ল্যান অল্প জায়গাটুকুই নষ্ট করে — মাঝখানে অন্ধকার রুম, সিঁড়ি খেয়ে ফেলছে বেডরুম, বাতাস চলাচলহীন টয়লেট। আপনার জমির সঠিক মাপ, কোন দিক খোলা আর রাস্তা কোন দিকে — এসব অনুযায়ী ছোট জমির বাড়ির নকশা তৈরি করা হয়, বাংলাদেশের যেকোনো জেলার জমির জন্য এবং প্রবাস থেকে পরিকল্পনা করা মালিকদের জন্যও।",
      subject: "ছোট জমিতে বাড়ির নকশা",
      who: [
        "ছোট, সরু বা অনিয়মিত আকৃতির জমির মালিক, যাদের জন্য সাধারণ নমুনা প্ল্যান চলে না।",
        "দুই-তিন দিকে প্রতিবেশী থাকা পরিবার, যারা আলো, বাতাস ও গোপনীয়তা নিয়ে চিন্তিত।",
        "দেশে ছোট পারিবারিক জমি থাকা প্রবাসী মালিক, যারা WhatsApp-এ লে-আউট ঠিক করতে চান।",
        "এখন ২–৩ তলা করে পরে একই ছোট জায়গায় আরও তলা তুলতে চাওয়া মালিক।",
      ],
      gets: [
        "আপনার সঠিক দৈর্ঘ্য × প্রস্থ, খোলা দিক ও রাস্তার অবস্থান অনুযায়ী ফ্লোর প্ল্যান।",
        "কমপ্যাক্ট সিঁড়ি ও টয়লেটের অবস্থান, যা বেডরুমের মাপ খেয়ে না ফেলে বরং বাঁচায়।",
        "আলো-বাতাসের দিকনির্দেশনা — জমিতে সুযোগ থাকলে জানালা, ভেন্টিলেটর ও খোলা আকাশের জায়গা (ওপেন-টু-স্কাই)।",
        "কাছের প্রতিবেশীর দিকে জানালা ও বারান্দায় গোপনীয়তার কথা ভেবে লে-আউট।",
        "ভবিষ্যৎ তলার কলামের দিকনির্দেশনা, ঠিক করা রিভিশন, আর চূড়ান্ত PDF/ড্রইং ফাইল অনলাইনে ডেলিভারি।",
      ],
      process: [
        "WhatsApp-এ জমির দৈর্ঘ্য × প্রস্থ, কোন দিক খোলা বা বন্ধ, আর রাস্তার দিক/প্রস্থ পাঠান — আগে ফ্রি পরামর্শ।",
        "অবশ্যই লাগবে এমন রুম, এখন ও পরে কয় তলা — আলোচনা করে কাজের পরিধি ও চুক্তিভিত্তিক ফি ঠিক করা হয়।",
        "প্রথম লে-আউট রুমের মাপসহ পাঠানো হয়, যাতে সিদ্ধান্তের আগে সুবিধা-অসুবিধা চোখে দেখা যায়।",
        "আপনার মতামত অনুযায়ী রিভিশন হয়; চূড়ান্ত নকশার ফাইল অনলাইনে পৌঁছে দেওয়া হয় পরের ধাপের জন্য।",
      ],
      delivery:
        "নকশার ফাইল অনলাইনে (PDF/ড্রইং) সারা বাংলাদেশে এবং প্রবাসী ক্লায়েন্টের কাছেও পৌঁছে দেওয়া হয়। ডেলিভারির সময় জমির আকৃতি ও রিভিশনের ওপর নির্ভর করে এবং কাজ শুরুর আগেই ঠিক করা হয়।",
      nrbTitle: "ছোট পারিবারিক জমি, পরিকল্পনা প্রবাস থেকে?",
      nrbBody:
        "ছোট জমিতে ডিজাইনের যত্ন কম নয়, বরং বেশি দরকার — আর সেই যত্ন প্রবাসে থেকেই WhatsApp-এ হতে পারে, দেশে থাকা পরিবার জমির ছবি পাঠিয়ে ও রিভিশন কলে অংশ নিয়ে।",
      faqs: [
        [
          "আমার জমি খুব সরু। তবু কি ঠিকমতো বাড়ির নকশা সম্ভব?",
          "সাধারণত হ্যাঁ, তবে রুম সাজানোর ধরন বদলে যায়: চওড়া জমির তুলনায় সিঁড়ির অবস্থান, টয়লেটের সারি আর জানালার দিক বেশি গুরুত্বপূর্ণ হয়ে ওঠে। WhatsApp-এ (01778-506500) সঠিক মাপ ও খোলা দিক পাঠান; ফি ঠিক হওয়ার আগেই কী বসবে তা সৎভাবে জানানো হবে।",
        ],
        [
          "প্রতিবেশী কাছাকাছি থাকলে আলো-বাতাস কীভাবে হবে?",
          "লে-আউটে জানালা ও ভেন্টিলেটর রাখা হয় যেদিকে সত্যিই খোলা যায় সেদিকে, সম্ভব হলে সিঁড়ি বা ছোট ওপেন-টু-স্কাই জায়গা ব্যবহার করা হয়, আর পরে ভবন উঠতে পারে এমন প্রতিবেশীর দিকের ওপর নির্ভর করা হয় না। সঠিক পদ্ধতি আপনার জমির খোলা দিক অনুযায়ী ঠিক হয়।",
        ],
        [
          "ছোট জমিতে ডিজাইনের আগে FAR দেখা উচিত?",
          "জমি রাজউক বা পৌরসভার আওতায় থাকলে FAR ও সেটব্যাকের নিয়মই ঠিক করতে পারে কতটা ফ্লোর এরিয়া ও উচ্চতা সম্ভব, আর অনুমোদনের সিদ্ধান্ত কর্তৃপক্ষের। FAR ক্যালকুলেটরে প্রথম ধারণা পাবেন; তলার সংখ্যা ঠিক করার আগে রাস্তার প্রস্থ ও জমির বিবরণ নিয়ে আলোচনা করুন।",
        ],
      ],
    }
  ),
  makeSeoLanding(
    "village-house-design",
    ["small-plot-house-design", "2-storey-house-cost", "nrb-house-design"],
    [COST, ROD],
    {
      title: "Village House Design in Bangladesh — Gramer Barir Design",
      h1: "Village House Design in Bangladesh",
      description:
        "Village house design (গ্রামের বাড়ির ডিজাইন / gramer barir design) for plots in any district of Bangladesh and NRB families building back home. Plinth, flood level, septic and future extension planned for village conditions. Fee: Contractual.",
      keywords: [
        "village house design Bangladesh",
        "gramer barir design",
        "village home plan Bangladesh",
        "গ্রামের বাড়ির ডিজাইন",
        "গ্রামে বাড়ি বানানোর নকশা",
        "probashi gramer bari design",
      ],
      kicker: "Village Home · Gramer Bari · NRB Family",
      intro:
        "A village house is not a city plan placed on village land. Road level, flood water, pond side, septic position, material transport and room for family gatherings all change the design. We prepare village house designs for plots in any district of Bangladesh — and for NRB families building a home back in the village while coordinating from abroad.",
      subject: "a village house design",
      who: [
        "Families building a new home on village land, anywhere in Bangladesh.",
        "NRB owners building a house in their home village for parents, family visits or future return.",
        "Owners replacing an old tin or semi-pacca house with an RCC structure, in one go or in phases.",
        "Families who need space for guests, courtyard use, storage or a future extension on the same plot.",
      ],
      gets: [
        "Floor plan fitted to your plot, road/pond sides and family needs — bedrooms, drawing, dining, kitchen and toilets.",
        "Plinth level direction considering road level and local flood/waterlogging experience you share with us.",
        "Septic tank, soak well and water source positions discussed with the layout, not left for later.",
        "Phase-wise direction where budget requires it: build part now, extend or add a floor later.",
        "Agreed revisions and final PDF/drawing files delivered online to you and your family.",
      ],
      process: [
        "Send plot measurement, road and pond sides, and photos of the land on WhatsApp — free consultation first.",
        "We discuss family size, guests, flood level, budget direction and phases, then agree scope and contractual fee.",
        "Layout is shared for family feedback — parents or relatives in the village can join the discussion.",
        "Final plan files are delivered online, ready for structural drawing and a BOQ cost estimate.",
      ],
      delivery:
        "Design files are delivered online (PDF/drawing) anywhere in Bangladesh and to NRB clients abroad. Delivery time depends on plot complexity and revisions and is agreed before work starts.",
      nrbTitle: "Building in your home village from abroad?",
      nrbBody:
        "This is one of the most common NRB projects: a proper house in the village for parents and family. Design, revisions and delivery run over WhatsApp, and family in the village stays in the loop at every step.",
      faqs: [
        [
          "We are in a village far from any city. Can design still be done?",
          "Yes — design work is delivered online for village plots in any district of Bangladesh. Send the plot measurement and photos on WhatsApp (01778-506500); you do not need to travel to a city for the design stage.",
        ],
        [
          "Can the house be built in phases as money allows?",
          "Yes, if it is planned that way from the start. Column positions, stair and septic placement can be set so a later extension or extra floor does not force demolition. Tell us your phase plan during consultation so the layout protects it.",
        ],
        [
          "What about flood level and plinth height in the village?",
          "Share what you know: road level, highest water you have seen, and neighbouring house plinth levels. The design direction uses that local information; final plinth decisions should also be checked on site before construction.",
        ],
      ],
    },
    {
      title: "গ্রামের বাড়ির ডিজাইন — Village House Design",
      h1: "গ্রামের বাড়ির ডিজাইন",
      description:
        "বাংলাদেশের যেকোনো জেলার গ্রামের জমির জন্য গ্রামের বাড়ির ডিজাইন (gramer barir design), প্রবাসী পরিবারের জন্যও। প্লিন্থ, বন্যার পানির স্তর, সেপটিক ও ভবিষ্যৎ সম্প্রসারণ গ্রামের বাস্তবতা অনুযায়ী পরিকল্পনা করে। Fee: Contractual।",
      keywords: [
        "গ্রামের বাড়ির ডিজাইন",
        "গ্রামে বাড়ি বানানোর নকশা",
        "gramer barir design",
        "probashi gramer bari design",
        "village house design Bangladesh",
      ],
      kicker: "গ্রামের বাড়ি · প্রবাসী পরিবার",
      intro:
        "গ্রামের বাড়ি মানে শহরের প্ল্যান গ্রামের জমিতে বসিয়ে দেওয়া নয়। রাস্তার স্তর, বন্যার পানি, পুকুরের দিক, সেপটিকের জায়গা, মালামাল আনা-নেওয়া আর পরিবারের জমায়েতের জায়গা — সবই ডিজাইন বদলে দেয়। বাংলাদেশের যেকোনো জেলার গ্রামের জমির জন্য বাড়ির ডিজাইন তৈরি করা হয় — প্রবাস থেকে সমন্বয় করে গ্রামে বাড়ি বানানো প্রবাসী পরিবারের জন্যও।",
      subject: "গ্রামের বাড়ির ডিজাইন",
      who: [
        "বাংলাদেশের যেকোনো জেলায় গ্রামের জমিতে নতুন বাড়ি বানানো পরিবার।",
        "বাবা-মায়ের জন্য, পরিবারের আসা-যাওয়ার জন্য বা ভবিষ্যতে ফেরার পরিকল্পনায় নিজের গ্রামে বাড়ি বানানো প্রবাসী মালিক।",
        "পুরনো টিনের বা সেমি-পাকা বাড়ির বদলে RCC কাঠামোর বাড়ি করতে চাওয়া মালিক — একবারে বা ধাপে ধাপে।",
        "মেহমান, উঠান, গুদাম বা ভবিষ্যতে একই জমিতে সম্প্রসারণের জায়গা দরকার এমন পরিবার।",
      ],
      gets: [
        "জমি, রাস্তা/পুকুরের দিক ও পরিবারের প্রয়োজন অনুযায়ী ফ্লোর প্ল্যান — বেডরুম, ড্রইং, ডাইনিং, রান্নাঘর ও টয়লেটসহ।",
        "রাস্তার স্তর ও আপনার জানানো স্থানীয় বন্যা/জলাবদ্ধতার অভিজ্ঞতা বিবেচনায় প্লিন্থের স্তরের দিকনির্দেশনা।",
        "সেপটিক ট্যাংক, সোক ওয়েল ও পানির উৎসের জায়গা লে-আউটের সঙ্গেই আলোচনা করে — পরে ফেলে রাখা নয়।",
        "বাজেটের প্রয়োজনে ধাপে ধাপে নির্মাণের দিকনির্দেশনা: এখন অংশবিশেষ, পরে সম্প্রসারণ বা আরেক তলা।",
        "ঠিক করা রিভিশন আর চূড়ান্ত PDF/ড্রইং ফাইল অনলাইনে আপনার ও পরিবারের কাছে ডেলিভারি।",
      ],
      process: [
        "WhatsApp-এ জমির মাপ, রাস্তা ও পুকুরের দিক আর জমির ছবি পাঠান — আগে ফ্রি পরামর্শ।",
        "পরিবারের সদস্য, মেহমান, বন্যার পানির স্তর, বাজেটের ধারণা ও ধাপ নিয়ে আলোচনা করে কাজের পরিধি ও চুক্তিভিত্তিক ফি ঠিক করা হয়।",
        "লে-আউট পরিবারের মতামতের জন্য পাঠানো হয় — গ্রামে থাকা বাবা-মা বা আত্মীয়রাও আলোচনায় থাকতে পারেন।",
        "চূড়ান্ত নকশার ফাইল অনলাইনে পৌঁছে দেওয়া হয় — স্ট্রাকচারাল ড্রইং ও BOQ খরচের হিসাবের জন্য প্রস্তুত।",
      ],
      delivery:
        "ডিজাইনের ফাইল অনলাইনে (PDF/ড্রইং) সারা বাংলাদেশে এবং প্রবাসী ক্লায়েন্টের কাছেও পৌঁছে দেওয়া হয়। ডেলিভারির সময় জমির জটিলতা ও রিভিশনের ওপর নির্ভর করে এবং কাজ শুরুর আগেই ঠিক করা হয়।",
      nrbTitle: "প্রবাস থেকে নিজের গ্রামে বাড়ি বানাচ্ছেন?",
      nrbBody:
        "এটি প্রবাসীদের সবচেয়ে প্রচলিত প্রজেক্টগুলোর একটি: বাবা-মা ও পরিবারের জন্য গ্রামে একটি ঠিকঠাক বাড়ি। ডিজাইন, রিভিশন ও ডেলিভারি WhatsApp-এ হয়, আর গ্রামে থাকা পরিবার প্রতিটি ধাপে আলোচনায় থাকে।",
      faqs: [
        [
          "আমরা শহর থেকে অনেক দূরের গ্রামে। তবু কি ডিজাইন করা যাবে?",
          "হ্যাঁ — বাংলাদেশের যেকোনো জেলার গ্রামের জমির জন্য ডিজাইন অনলাইনে পৌঁছে দেওয়া হয়। WhatsApp-এ (01778-506500) জমির মাপ ও ছবি পাঠান; ডিজাইনের ধাপের জন্য শহরে যাওয়ার দরকার নেই।",
        ],
        [
          "টাকার সুবিধা অনুযায়ী ধাপে ধাপে বাড়ি করা যাবে?",
          "হ্যাঁ, শুরু থেকেই সেভাবে পরিকল্পনা করলে। কলামের অবস্থান, সিঁড়ি ও সেপটিকের জায়গা এমনভাবে রাখা যায় যাতে পরের সম্প্রসারণ বা বাড়তি তলার জন্য ভাঙচুর না লাগে। পরামর্শের সময় আপনার ধাপের পরিকল্পনা জানান, যাতে লে-আউট তা রক্ষা করে।",
        ],
        [
          "গ্রামে বন্যার পানি ও প্লিন্থের উচ্চতা নিয়ে কী হবে?",
          "আপনি যা জানেন তা জানান: রাস্তার স্তর, দেখা সর্বোচ্চ পানির স্তর, আর আশপাশের বাড়ির প্লিন্থের উচ্চতা। ডিজাইনের দিকনির্দেশনায় সেই স্থানীয় তথ্য ব্যবহার করা হয়; নির্মাণের আগে চূড়ান্ত প্লিন্থের সিদ্ধান্ত সাইটেও যাচাই করে নেওয়া উচিত।",
        ],
      ],
    }
  ),
  makeSeoLanding(
    "2-storey-house-cost",
    ["3-storey-house-cost", "boq-estimation", "house-plan-design"],
    [COST, ROD],
    {
      title: "2 Storey House Cost in Bangladesh — দুই তলা বাড়ি বানাতে কত টাকা লাগবে",
      h1: "2 Storey House Cost in Bangladesh",
      description:
        "How much does a 2 storey house cost in Bangladesh (দুই তলা বাড়ি বানাতে কত টাকা লাগবে)? Cost drivers, foundation vs finishing, and a BOQ-based estimate direction for your plot anywhere in Bangladesh or from abroad. Fee: Contractual.",
      keywords: [
        "2 storey house cost Bangladesh",
        "two storey house building cost",
        "2 tala bari banate koto taka lagbe",
        "দুই তলা বাড়ি বানাতে কত টাকা লাগবে",
        "দুই তলা বাড়ির খরচ",
        "bari banate koto taka lagbe",
      ],
      kicker: "2 Storey Cost · BOQ Estimate · Budget Plan",
      intro:
        "\"How much will a 2 storey house cost?\" has no honest single-number answer — the same floor area costs differently with soil, foundation type, rod and cement quantities, finishing level and material transport to your plot. What we can give you is a clear cost direction for your plot and design, then a BOQ-based estimate from drawings, so your budget is planned before construction starts.",
      subject: "a 2 storey house cost estimate",
      who: [
        "Families planning a 2 storey home in any district and setting a realistic budget before designing.",
        "NRB owners saving towards a 2 storey house back home and wanting to know the target amount direction.",
        "Owners deciding between building both floors now or foundation-plus-one-floor first, second floor later.",
        "Anyone quoted a flat per-square-foot figure who wants the item-wise picture behind it.",
      ],
      gets: [
        "Cost-driver breakdown for your case: foundation, structure (rod, cement, sand, brick), masonry, and finishing levels.",
        "Direction on how soil condition and future-floor planning change the foundation cost of a 2 storey house.",
        "Finishing-level options explained — basic, standard and better finishing — and where money is usually saved or wasted.",
        "A BOQ estimate direction from your plan/drawings when available, item by item, for budget planning.",
        "Calculator guidance: use the Cost Estimator and Rod & Cement Calculator for a first idea, then discuss your plot.",
      ],
      process: [
        "Send plot size, planned floor area, location district and finishing expectation on WhatsApp — free consultation first.",
        "We discuss soil information, future floors and budget range, then agree the estimate scope and contractual fee.",
        "Estimate direction is prepared from your plan or agreed layout assumptions, with assumptions stated clearly.",
        "The estimate file is delivered online and explained over WhatsApp/video call, including what is not included.",
      ],
      delivery:
        "Estimate files are delivered online anywhere in Bangladesh and to NRB clients abroad. Delivery time depends on whether drawings already exist and is agreed before work starts. Material prices move with the market, so an estimate is a planning direction at its date, not a fixed construction price.",
      nrbTitle: "Saving abroad for a 2 storey house back home?",
      nrbBody:
        "Before committing savings, get the cost direction for your actual plot and finishing expectation. The estimate discussion runs over WhatsApp, with family back home included so everyone plans around the same numbers.",
      faqs: [
        [
          "Can you just tell me the cost per square foot for a 2 storey house?",
          "A single per-square-foot figure hides foundation type, soil, finishing level and transport — the very things that move the total. Use the Cost Estimator for a first range, then send your plot and plan details on WhatsApp (01778-506500) for an item-wise direction you can actually budget with.",
        ],
        [
          "Is it cheaper to build one floor now and the second later?",
          "It spreads the spending, but the foundation and columns should be planned for two floors from the start, and later work has its own costs (scaffolding, re-mobilising labour, price changes). We can show both directions so you compare total cost, not just first-phase cost.",
        ],
        [
          "What information do you need for a 2 storey cost estimate?",
          "Plot size and district, planned rooms/floor area, soil test report if you have one, finishing expectation, and whether future floors are planned. A floor plan helps most; without one, the estimate states its layout assumptions clearly.",
        ],
      ],
    },
    {
      title: "দুই তলা বাড়ি বানাতে কত টাকা লাগবে — 2 Storey House Cost",
      h1: "দুই তলা বাড়ি বানাতে কত টাকা লাগবে",
      description:
        "দুই তলা বাড়ি বানাতে কত টাকা লাগবে (2 storey house cost Bangladesh)? খরচের মূল কারণ, ফাউন্ডেশন বনাম ফিনিশিং, আর আপনার জমির জন্য BOQ-ভিত্তিক হিসাবের ধারণা — সারা বাংলাদেশে ও প্রবাস থেকে। Fee: Contractual।",
      keywords: [
        "দুই তলা বাড়ি বানাতে কত টাকা লাগবে",
        "দুই তলা বাড়ির খরচ",
        "বাড়ি বানাতে কত টাকা লাগবে",
        "2 tala bari banate koto taka lagbe",
        "2 storey house cost Bangladesh",
      ],
      kicker: "দুই তলা খরচ · BOQ হিসাব · বাজেট পরিকল্পনা",
      intro:
        "\"দুই তলা বাড়ি বানাতে কত টাকা লাগবে?\" — এর সৎ উত্তর একটিমাত্র সংখ্যা নয়। একই ফ্লোর এরিয়ার খরচ মাটি, ফাউন্ডেশনের ধরন, রড-সিমেন্টের পরিমাণ, ফিনিশিংয়ের মান আর আপনার জমি পর্যন্ত মালামাল আনার খরচ অনুযায়ী বদলে যায়। আমরা দিতে পারি আপনার জমি ও ডিজাইন অনুযায়ী স্পষ্ট খরচের ধারণা, তারপর ড্রইং থেকে BOQ-ভিত্তিক হিসাব — যাতে নির্মাণ শুরুর আগেই বাজেট পরিকল্পনা করা যায়।",
      subject: "দুই তলা বাড়ির খরচের হিসাব",
      who: [
        "যেকোনো জেলায় দুই তলা বাড়ির পরিকল্পনাকারী পরিবার, যারা ডিজাইনের আগে বাস্তবসম্মত বাজেট ঠিক করতে চান।",
        "দেশে দুই তলা বাড়ির জন্য সঞ্চয় করা প্রবাসী মালিক, যারা লক্ষ্যের অঙ্কের ধারণা জানতে চান।",
        "দুই তলাই এখন, নাকি ফাউন্ডেশনসহ এক তলা আগে ও দ্বিতীয় তলা পরে — সিদ্ধান্ত নিতে চাওয়া মালিক।",
        "প্রতি বর্গফুটে একটিমাত্র অঙ্ক শুনে তার পেছনের আইটেমভিত্তিক চিত্র জানতে চাওয়া যে কেউ।",
      ],
      gets: [
        "আপনার ক্ষেত্রে খরচের মূল কারণের বিশ্লেষণ: ফাউন্ডেশন, কাঠামো (রড, সিমেন্ট, বালু, ইট), গাঁথুনি ও ফিনিশিংয়ের মান।",
        "মাটির অবস্থা ও ভবিষ্যৎ তলার পরিকল্পনা দুই তলা বাড়ির ফাউন্ডেশনের খরচ কীভাবে বদলায় তার দিকনির্দেশনা।",
        "ফিনিশিংয়ের মানের বিকল্পের ব্যাখ্যা — সাধারণ, মানসম্মত ও ভালো ফিনিশিং — আর কোথায় সাধারণত টাকা বাঁচে বা নষ্ট হয়।",
        "প্ল্যান/ড্রইং থাকলে সেখান থেকে আইটেম অনুযায়ী BOQ হিসাবের ধারণা, বাজেট পরিকল্পনার জন্য।",
        "ক্যালকুলেটরের দিকনির্দেশনা: প্রথম ধারণার জন্য খরচ ক্যালকুলেটর ও রড-সিমেন্ট ক্যালকুলেটর ব্যবহার করুন, তারপর আপনার জমি নিয়ে আলোচনা করুন।",
      ],
      process: [
        "WhatsApp-এ জমির মাপ, পরিকল্পিত ফ্লোর এরিয়া, জেলার নাম ও ফিনিশিংয়ের প্রত্যাশা পাঠান — আগে ফ্রি পরামর্শ।",
        "মাটির তথ্য, ভবিষ্যৎ তলা ও বাজেটের পরিসর নিয়ে আলোচনা করে হিসাবের পরিধি ও চুক্তিভিত্তিক ফি ঠিক করা হয়।",
        "আপনার প্ল্যান বা ঠিক করা লে-আউটের ধারণা থেকে হিসাবের ধারণা তৈরি করা হয়, ধারণাগুলো স্পষ্টভাবে উল্লেখ করে।",
        "হিসাবের ফাইল অনলাইনে পৌঁছে দেওয়া হয় এবং WhatsApp/ভিডিও কলে ব্যাখ্যা করা হয়, কী কী এর মধ্যে নেই তাওসহ।",
      ],
      delivery:
        "হিসাবের ফাইল অনলাইনে সারা বাংলাদেশে এবং প্রবাসী ক্লায়েন্টের কাছেও পৌঁছে দেওয়া হয়। ডেলিভারির সময় ড্রইং আগে থেকে আছে কিনা তার ওপর নির্ভর করে এবং কাজ শুরুর আগেই ঠিক করা হয়। মালামালের দাম বাজারের সঙ্গে বদলায়, তাই হিসাবটি তার তারিখ অনুযায়ী পরিকল্পনার ধারণা, নির্দিষ্ট নির্মাণমূল্য নয়।",
      nrbTitle: "দেশে দুই তলা বাড়ির জন্য প্রবাসে সঞ্চয় করছেন?",
      nrbBody:
        "সঞ্চয় দেওয়ার আগে আপনার আসল জমি ও ফিনিশিংয়ের প্রত্যাশা অনুযায়ী খরচের ধারণা নিন। হিসাবের আলোচনা WhatsApp-এ হয়, দেশে থাকা পরিবারসহ — যাতে সবাই একই অঙ্ক ধরে পরিকল্পনা করতে পারেন।",
      faqs: [
        [
          "দুই তলা বাড়ির প্রতি বর্গফুট খরচটা শুধু বলে দিন না?",
          "প্রতি বর্গফুটের একটিমাত্র অঙ্ক ফাউন্ডেশনের ধরন, মাটি, ফিনিশিংয়ের মান আর মালামাল আনার খরচ লুকিয়ে ফেলে — ঠিক যেগুলো মোট খরচ বদলে দেয়। প্রথম পরিসরের জন্য খরচ ক্যালকুলেটর ব্যবহার করুন, তারপর WhatsApp-এ (01778-506500) জমি ও প্ল্যানের বিবরণ পাঠান আইটেমভিত্তিক ধারণার জন্য, যা দিয়ে সত্যিই বাজেট করা যায়।",
        ],
        [
          "এখন এক তলা করে পরে দ্বিতীয় তলা করলে কি সস্তা হয়?",
          "খরচটা ভাগ হয়ে যায়, তবে ফাউন্ডেশন ও কলাম শুরু থেকেই দুই তলার জন্য পরিকল্পনা করা উচিত, আর পরের কাজের নিজস্ব খরচও আছে (মাচা, আবার শ্রমিক আনা, দামের পরিবর্তন)। দুটো দিকই দেখানো যায়, যাতে আপনি শুধু প্রথম ধাপের নয়, মোট খরচ তুলনা করতে পারেন।",
        ],
        [
          "দুই তলা বাড়ির খরচের হিসাবের জন্য কী তথ্য লাগবে?",
          "জমির মাপ ও জেলা, পরিকল্পিত রুম/ফ্লোর এরিয়া, মাটি পরীক্ষার রিপোর্ট থাকলে তা, ফিনিশিংয়ের প্রত্যাশা, আর ভবিষ্যতে তলা বাড়ানোর পরিকল্পনা আছে কিনা। ফ্লোর প্ল্যান থাকলে সবচেয়ে ভালো; না থাকলে হিসাবের লে-আউট ধারণাগুলো স্পষ্টভাবে উল্লেখ করা হয়।",
        ],
      ],
    }
  ),
  makeSeoLanding(
    "3-storey-house-cost",
    ["2-storey-house-cost", "boq-estimation", "complete-building-design"],
    [COST, ROD, FAR],
    {
      title: "3 Storey House Cost in Bangladesh — তিন তলা বাড়ি বানাতে কত টাকা লাগবে",
      h1: "3 Storey House Cost in Bangladesh",
      description:
        "How much does a 3 storey house cost in Bangladesh (তিন তলা বাড়ি বানাতে কত টাকা লাগবে)? Foundation for 3+ floors, rental-floor planning and BOQ estimate direction for any district or NRB owner. Fee: Contractual.",
      keywords: [
        "3 storey house cost Bangladesh",
        "three storey house building cost",
        "3 tala bari banate koto taka lagbe",
        "তিন তলা বাড়ি বানাতে কত টাকা লাগবে",
        "তিন তলা বাড়ির খরচ",
        "bari banate koto taka lagbe",
      ],
      kicker: "3 Storey Cost · Rental Floor · BOQ Estimate",
      intro:
        "A 3 storey house is usually a family home plus a rental or future-family floor, so its cost question is really two questions: what the structure for three (or more) floors needs, and what finishing each floor to liveable or rentable standard adds. We give a clear cost direction for your plot and plan, then a BOQ-based estimate from drawings — for owners in any district of Bangladesh and NRB owners planning from abroad.",
      subject: "a 3 storey house cost estimate",
      who: [
        "Families planning 3 floors — own living plus one or two rental units — in any district.",
        "NRB owners building 3 storeys back home so rent supports family while they are abroad.",
        "Owners deciding whether the foundation should carry 3 floors only, or 4–5 floors later.",
        "Owners comparing finishing all floors now versus finishing the rental floor later.",
      ],
      gets: [
        "Cost-driver breakdown: foundation for the final floor count, structure, masonry, services and finishing per floor.",
        "Direction on how planning the foundation for extra future floors changes today's cost — and tomorrow's options.",
        "Rental-floor finishing direction: what tenants expect versus what can wait, without wasting money.",
        "BOQ estimate direction from your drawings when available, floor by floor where it helps budgeting.",
        "Calculator guidance: Cost Estimator and Rod & Cement Calculator for a first idea, FAR Calculator where rules apply.",
      ],
      process: [
        "Send plot size, district, planned units per floor and future-floor intention on WhatsApp — free consultation first.",
        "We discuss soil information, rental plan and finishing levels, then agree estimate scope and contractual fee.",
        "Estimate direction is prepared from your plan or stated layout assumptions, with inclusions and exclusions clear.",
        "Estimate file is delivered online and explained over WhatsApp/video call so the family budgets on the same basis.",
      ],
      delivery:
        "Estimate files are delivered online anywhere in Bangladesh and to NRB clients abroad. Delivery time depends on drawing availability and is agreed before work starts. Material prices move with the market, so the estimate is a planning direction at its date, not a fixed construction price.",
      nrbTitle: "3 storeys back home, rent while you are abroad?",
      nrbBody:
        "Many NRB owners build 3 storeys so family lives in one part and rent supports the household. Get the cost direction for your plot and rental plan over WhatsApp before committing savings, with family back home in the same discussion.",
      faqs: [
        [
          "Why can't a 3 storey house cost be one fixed figure?",
          "Foundation depth and type, soil, total floor area, finishing level per floor and material transport move the total a lot between two similar-looking houses. An item-wise BOQ direction from your plan is the honest way to budget; a single quoted figure usually hides what is excluded.",
        ],
        [
          "Should the foundation be made for more than 3 floors?",
          "If there is a real chance of 4–5 floors later — and FAR/authority rules allow it — planning columns and foundation for it now is usually cheaper than strengthening later. If not, over-building the foundation wastes money. We discuss your plot, road width and intention before advising.",
        ],
        [
          "Can the estimate be split floor by floor?",
          "Yes, where drawings allow, the BOQ direction can separate foundation/structure from each floor's finishing, so you can phase spending — for example finishing your own floor now and the rental floor when budget allows.",
        ],
      ],
    },
    {
      title: "তিন তলা বাড়ি বানাতে কত টাকা লাগবে — 3 Storey House Cost",
      h1: "তিন তলা বাড়ি বানাতে কত টাকা লাগবে",
      description:
        "তিন তলা বাড়ি বানাতে কত টাকা লাগবে (3 storey house cost Bangladesh)? ৩+ তলার ফাউন্ডেশন, ভাড়ার তলার পরিকল্পনা ও BOQ হিসাবের ধারণা — যেকোনো জেলা বা প্রবাসী মালিকের জন্য। Fee: Contractual।",
      keywords: [
        "তিন তলা বাড়ি বানাতে কত টাকা লাগবে",
        "তিন তলা বাড়ির খরচ",
        "বাড়ি বানাতে কত টাকা লাগবে",
        "3 tala bari banate koto taka lagbe",
        "3 storey house cost Bangladesh",
      ],
      kicker: "তিন তলা খরচ · ভাড়ার তলা · BOQ হিসাব",
      intro:
        "তিন তলা বাড়ি সাধারণত পারিবারিক বাসা প্লাস ভাড়া বা ভবিষ্যৎ পরিবারের তলা — তাই এর খরচের প্রশ্ন আসলে দুটি: তিন (বা তার বেশি) তলার কাঠামোর জন্য কী লাগবে, আর প্রতিটি তলা বসবাস বা ভাড়ার উপযোগী ফিনিশিংয়ে কত যোগ হবে। আপনার জমি ও প্ল্যান অনুযায়ী স্পষ্ট খরচের ধারণা, তারপর ড্রইং থেকে BOQ-ভিত্তিক হিসাব দেওয়া হয় — বাংলাদেশের যেকোনো জেলার মালিক এবং প্রবাস থেকে পরিকল্পনা করা মালিকদের জন্য।",
      subject: "তিন তলা বাড়ির খরচের হিসাব",
      who: [
        "যেকোনো জেলায় ৩ তলার পরিকল্পনাকারী পরিবার — নিজেদের বাসা প্লাস এক-দুটি ভাড়ার ইউনিট।",
        "দেশে ৩ তলা বাড়ি বানানো প্রবাসী মালিক, যাতে প্রবাসে থাকাকালীন ভাড়া পরিবারকে সহায়তা করে।",
        "ফাউন্ডেশন শুধু ৩ তলার, নাকি পরে ৪–৫ তলার উপযোগী হবে — সিদ্ধান্ত নিতে চাওয়া মালিক।",
        "সব তলার ফিনিশিং এখন, নাকি ভাড়ার তলার ফিনিশিং পরে — তুলনা করতে চাওয়া মালিক।",
      ],
      gets: [
        "খরচের মূল কারণের বিশ্লেষণ: চূড়ান্ত তলার সংখ্যা অনুযায়ী ফাউন্ডেশন, কাঠামো, গাঁথুনি, সার্ভিস ও প্রতি তলার ফিনিশিং।",
        "ভবিষ্যতের বাড়তি তলার জন্য ফাউন্ডেশন পরিকল্পনা আজকের খরচ ও আগামী দিনের সুযোগ কীভাবে বদলায় তার দিকনির্দেশনা।",
        "ভাড়ার তলার ফিনিশিংয়ের দিকনির্দেশনা: ভাড়াটিয়া কী আশা করেন আর কী অপেক্ষা করতে পারে, টাকা নষ্ট না করে।",
        "ড্রইং থাকলে সেখান থেকে BOQ হিসাবের ধারণা, বাজেটে সুবিধা হলে তলা অনুযায়ী ভাগ করে।",
        "ক্যালকুলেটরের দিকনির্দেশনা: প্রথম ধারণার জন্য খরচ ক্যালকুলেটর ও রড-সিমেন্ট ক্যালকুলেটর, নিয়ম প্রযোজ্য হলে FAR ক্যালকুলেটর।",
      ],
      process: [
        "WhatsApp-এ জমির মাপ, জেলা, প্রতি তলায় পরিকল্পিত ইউনিট ও ভবিষ্যৎ তলার ইচ্ছা পাঠান — আগে ফ্রি পরামর্শ।",
        "মাটির তথ্য, ভাড়ার পরিকল্পনা ও ফিনিশিংয়ের মান নিয়ে আলোচনা করে হিসাবের পরিধি ও চুক্তিভিত্তিক ফি ঠিক করা হয়।",
        "আপনার প্ল্যান বা উল্লেখিত লে-আউট ধারণা থেকে হিসাবের ধারণা তৈরি করা হয়, কী আছে ও কী নেই স্পষ্ট করে।",
        "হিসাবের ফাইল অনলাইনে পৌঁছে দেওয়া হয় এবং WhatsApp/ভিডিও কলে ব্যাখ্যা করা হয়, যাতে পরিবার একই ভিত্তিতে বাজেট করতে পারে।",
      ],
      delivery:
        "হিসাবের ফাইল অনলাইনে সারা বাংলাদেশে এবং প্রবাসী ক্লায়েন্টের কাছেও পৌঁছে দেওয়া হয়। ডেলিভারির সময় ড্রইং আছে কিনা তার ওপর নির্ভর করে এবং কাজ শুরুর আগেই ঠিক করা হয়। মালামালের দাম বাজারের সঙ্গে বদলায়, তাই হিসাবটি তার তারিখ অনুযায়ী পরিকল্পনার ধারণা, নির্দিষ্ট নির্মাণমূল্য নয়।",
      nrbTitle: "দেশে ৩ তলা, প্রবাসে থাকাকালীন ভাড়া?",
      nrbBody:
        "অনেক প্রবাসী মালিক ৩ তলা বাড়ি বানান যাতে পরিবার এক অংশে থাকে আর ভাড়া সংসারে সহায়তা করে। সঞ্চয় দেওয়ার আগে WhatsApp-এ আপনার জমি ও ভাড়ার পরিকল্পনা অনুযায়ী খরচের ধারণা নিন, দেশে থাকা পরিবারসহ একই আলোচনায়।",
      faqs: [
        [
          "তিন তলা বাড়ির খরচ কেন একটিমাত্র নির্দিষ্ট অঙ্ক হতে পারে না?",
          "ফাউন্ডেশনের গভীরতা ও ধরন, মাটি, মোট ফ্লোর এরিয়া, প্রতি তলার ফিনিশিংয়ের মান আর মালামাল আনার খরচ — দেখতে একই রকম দুটি বাড়ির মোট খরচ অনেকটা বদলে দেয়। আপনার প্ল্যান থেকে আইটেমভিত্তিক BOQ ধারণাই বাজেটের সৎ উপায়; একটিমাত্র বলা অঙ্ক সাধারণত কী বাদ আছে তা লুকিয়ে ফেলে।",
        ],
        [
          "ফাউন্ডেশন কি ৩ তলার বেশি তলার উপযোগী করা উচিত?",
          "পরে সত্যিই ৪–৫ তলার সম্ভাবনা থাকলে — এবং FAR/কর্তৃপক্ষের নিয়ম অনুমতি দিলে — কলাম ও ফাউন্ডেশন এখনই সেভাবে পরিকল্পনা করা সাধারণত পরে মজবুত করার চেয়ে সস্তা। না থাকলে ফাউন্ডেশনে বাড়তি খরচ টাকার অপচয়। পরামর্শের আগে আপনার জমি, রাস্তার প্রস্থ ও ইচ্ছা নিয়ে আলোচনা করা হয়।",
        ],
        [
          "হিসাব কি তলা অনুযায়ী ভাগ করে দেওয়া যায়?",
          "হ্যাঁ, ড্রইংয়ে সুযোগ থাকলে BOQ ধারণায় ফাউন্ডেশন/কাঠামো থেকে প্রতিটি তলার ফিনিশিং আলাদা করা যায়, যাতে খরচ ধাপে ধাপে করা যায় — যেমন নিজের তলার ফিনিশিং এখন, ভাড়ার তলারটা বাজেট হলে।",
        ],
      ],
    }
  ),
  makeSeoLanding(
    "mosque-design",
    ["complete-building-design", "structural-design", "3d-design"],
    [COST, PORTFOLIO],
    {
      title: "Mosque Design in Bangladesh — মসজিদের নকশা ও ডিজাইন",
      h1: "Mosque Design in Bangladesh",
      description:
        "Mosque design (মসজিদের নকশা / mosjider naksha) for mosque committees and donors anywhere in Bangladesh, including NRB donors funding a village or town mosque. Prayer hall, ablution, imam room and future floor planning. Fee: Contractual.",
      keywords: [
        "mosque design Bangladesh",
        "mosque plan design",
        "mosjider naksha",
        "মসজিদের নকশা",
        "মসজিদের ডিজাইন",
        "village mosque design",
      ],
      kicker: "Mosque Plan · Prayer Hall · Committee & Donor",
      intro:
        "A mosque design has to serve the congregation for decades: a prayer hall with as few columns in the rows as the structure allows, ablution and toilet areas that work at Jumu'ah peak, an imam room, and a plan for a future floor when the community grows. We prepare mosque designs for committees and donors in any district of Bangladesh, including NRB donors funding a mosque back home.",
      subject: "a mosque design",
      who: [
        "Mosque committees planning a new mosque or rebuilding an old one, in village or town.",
        "NRB donors funding a mosque in their home area who need drawings and estimates they can review from abroad.",
        "Committees collecting donations in phases and needing a design that can be built stage by stage.",
        "Communities deciding hall size, future floor and minaret direction before collecting funds.",
      ],
      gets: [
        "Prayer hall layout with row direction, mihrab and mimbar positions, and column positions discussed openly.",
        "Ablution (wudu) area, toilets, imam room and storage planned with water and drainage direction.",
        "Front elevation / 3D direction and minaret position options for committee and donor approval.",
        "Future-floor and phase-wise construction direction, so donations can be used stage by stage.",
        "BOQ estimate direction from the design, to support transparent donation collection.",
      ],
      process: [
        "Send plot measurement, road side, expected congregation size and committee requirements on WhatsApp — free consultation first.",
        "We discuss hall capacity, future floors, budget direction and phases, then agree scope and contractual fee with the committee/donor.",
        "Layout and elevation direction are shared for committee feedback; revisions follow the committee's comments.",
        "Final drawing files are delivered online to the committee and donor, ready for estimate and submission-support steps.",
      ],
      delivery:
        "Drawing files are delivered online (PDF/drawing) anywhere in Bangladesh and to NRB donors abroad. Delivery time depends on hall size and revision rounds with the committee and is agreed before work starts.",
      nrbTitle: "NRB donor funding a mosque back home?",
      nrbBody:
        "If you are funding a mosque in your village or town from abroad, the design, estimate direction and revisions can all be reviewed by you online, while the local committee stays in the same discussion — so donation decisions are made on drawings everyone has seen.",
      faqs: [
        [
          "Can the prayer hall be column-free?",
          "A fully column-free hall depends on span, structure type and budget. We discuss what span is realistic for your plot and funds, and place any necessary columns to disturb prayer rows as little as possible — the trade-off is shown in the layout, not decided silently.",
        ],
        [
          "Can the mosque be built in phases as donations come in?",
          "Yes, if planned that way from the start: foundation and columns for the final design, hall completed first, future floor or minaret in later phases. The phase plan is agreed with the committee before drawings are finalised.",
        ],
        [
          "Do you help with approval for a mosque building?",
          "We provide plan preparation and submission support direction; approval itself is decided by the relevant authority. Requirements vary by area, so share your plot location and documents during consultation for an honest discussion of the process.",
        ],
      ],
    },
    {
      title: "মসজিদের নকশা ও ডিজাইন — Mosque Design Bangladesh",
      h1: "মসজিদের নকশা ও ডিজাইন",
      description:
        "বাংলাদেশের যেকোনো জেলায় মসজিদ কমিটি ও দাতাদের জন্য মসজিদের নকশা (mosque design / mosjider naksha) — গ্রাম বা শহরের মসজিদে অর্থায়ন করা প্রবাসী দাতাদের জন্যও। নামাজের হল, অজুখানা, ইমাম রুম ও ভবিষ্যৎ তলার পরিকল্পনা। Fee: Contractual।",
      keywords: [
        "মসজিদের নকশা",
        "মসজিদের ডিজাইন",
        "mosjider naksha",
        "mosque design Bangladesh",
        "গ্রামের মসজিদের নকশা",
      ],
      kicker: "মসজিদের প্ল্যান · নামাজের হল · কমিটি ও দাতা",
      intro:
        "মসজিদের ডিজাইনকে দশকের পর দশক মুসল্লিদের সেবা দিতে হয়: কাঠামো যতটা অনুমতি দেয় নামাজের কাতারে তত কম কলামসহ হল, জুমার ভিড়েও কাজ করে এমন অজু ও টয়লেট এলাকা, ইমাম রুম, আর সমাজ বড় হলে ভবিষ্যৎ তলার পরিকল্পনা। বাংলাদেশের যেকোনো জেলার কমিটি ও দাতাদের জন্য মসজিদের ডিজাইন তৈরি করা হয় — দেশে মসজিদে অর্থায়ন করা প্রবাসী দাতাদের জন্যও।",
      subject: "মসজিদের নকশা",
      who: [
        "গ্রাম বা শহরে নতুন মসজিদ বা পুরনো মসজিদ পুনর্নির্মাণের পরিকল্পনাকারী মসজিদ কমিটি।",
        "নিজের এলাকায় মসজিদে অর্থায়ন করা প্রবাসী দাতা, যাদের প্রবাস থেকে দেখার মতো ড্রইং ও হিসাব দরকার।",
        "ধাপে ধাপে অনুদান সংগ্রহ করা কমিটি, যাদের ধাপ অনুযায়ী নির্মাণযোগ্য ডিজাইন দরকার।",
        "তহবিল সংগ্রহের আগে হলের আকার, ভবিষ্যৎ তলা ও মিনারের দিক ঠিক করতে চাওয়া সমাজ।",
      ],
      gets: [
        "কাতারের দিক, মেহরাব ও মিম্বরের অবস্থানসহ নামাজের হলের লে-আউট, কলামের অবস্থান খোলাখুলি আলোচনা করে।",
        "পানি ও ড্রেনেজের দিকনির্দেশনাসহ অজুখানা, টয়লেট, ইমাম রুম ও গুদামের পরিকল্পনা।",
        "কমিটি ও দাতার অনুমোদনের জন্য সামনের এলিভেশন / 3D ধারণা ও মিনারের অবস্থানের বিকল্প।",
        "ভবিষ্যৎ তলা ও ধাপে ধাপে নির্মাণের দিকনির্দেশনা, যাতে অনুদান ধাপ অনুযায়ী ব্যবহার করা যায়।",
        "স্বচ্ছ অনুদান সংগ্রহে সহায়তার জন্য ডিজাইন থেকে BOQ হিসাবের ধারণা।",
      ],
      process: [
        "WhatsApp-এ জমির মাপ, রাস্তার দিক, প্রত্যাশিত মুসল্লির সংখ্যা ও কমিটির প্রয়োজন পাঠান — আগে ফ্রি পরামর্শ।",
        "হলের ধারণক্ষমতা, ভবিষ্যৎ তলা, বাজেটের ধারণা ও ধাপ নিয়ে আলোচনা করে কমিটি/দাতার সঙ্গে কাজের পরিধি ও চুক্তিভিত্তিক ফি ঠিক করা হয়।",
        "লে-আউট ও এলিভেশনের ধারণা কমিটির মতামতের জন্য পাঠানো হয়; কমিটির মন্তব্য অনুযায়ী রিভিশন হয়।",
        "চূড়ান্ত ড্রইং ফাইল অনলাইনে কমিটি ও দাতার কাছে পৌঁছে দেওয়া হয় — হিসাব ও জমা দেওয়ার সহায়তার ধাপের জন্য প্রস্তুত।",
      ],
      delivery:
        "ড্রইং ফাইল অনলাইনে (PDF/ড্রইং) সারা বাংলাদেশে এবং প্রবাসী দাতার কাছেও পৌঁছে দেওয়া হয়। ডেলিভারির সময় হলের আকার ও কমিটির সঙ্গে রিভিশনের ওপর নির্ভর করে এবং কাজ শুরুর আগেই ঠিক করা হয়।",
      nrbTitle: "প্রবাস থেকে দেশে মসজিদে অর্থায়ন করছেন?",
      nrbBody:
        "প্রবাস থেকে নিজের গ্রাম বা শহরের মসজিদে অর্থায়ন করলে ডিজাইন, হিসাবের ধারণা ও রিভিশন — সবই আপনি অনলাইনে দেখতে পারবেন, আর স্থানীয় কমিটি একই আলোচনায় থাকবে — যাতে অনুদানের সিদ্ধান্ত সবাই দেখেছেন এমন ড্রইংয়ের ভিত্তিতে হয়।",
      faqs: [
        [
          "নামাজের হল কি কলামমুক্ত করা যাবে?",
          "সম্পূর্ণ কলামমুক্ত হল স্প্যান, কাঠামোর ধরন ও বাজেটের ওপর নির্ভর করে। আপনার জমি ও তহবিল অনুযায়ী কতটা স্প্যান বাস্তবসম্মত তা আলোচনা করা হয়, আর প্রয়োজনীয় কলাম থাকলে তা নামাজের কাতারে সবচেয়ে কম ব্যাঘাত ঘটায় এমনভাবে বসানো হয় — সুবিধা-অসুবিধা লে-আউটে দেখানো হয়, চুপচাপ সিদ্ধান্ত নেওয়া হয় না।",
        ],
        [
          "অনুদান আসা অনুযায়ী ধাপে ধাপে মসজিদ করা যাবে?",
          "হ্যাঁ, শুরু থেকেই সেভাবে পরিকল্পনা করলে: চূড়ান্ত ডিজাইন অনুযায়ী ফাউন্ডেশন ও কলাম, আগে হল সম্পন্ন, ভবিষ্যৎ তলা বা মিনার পরের ধাপে। ড্রইং চূড়ান্ত হওয়ার আগে ধাপের পরিকল্পনা কমিটির সঙ্গে ঠিক করা হয়।",
        ],
        [
          "মসজিদ ভবনের অনুমোদনে কি সহায়তা করেন?",
          "প্ল্যান তৈরি ও জমা দেওয়ার সহায়তার দিকনির্দেশনা দেওয়া হয়; অনুমোদনের সিদ্ধান্ত সংশ্লিষ্ট কর্তৃপক্ষেরই। এলাকা অনুযায়ী প্রয়োজন ভিন্ন হয়, তাই প্রক্রিয়া নিয়ে সৎ আলোচনার জন্য পরামর্শের সময় জমির অবস্থান ও কাগজপত্র জানান।",
        ],
      ],
    }
  ),
  makeSeoLanding(
    "nrb-house-design",
    ["duplex-house-design", "house-plan-design", "boq-estimation"],
    [COST, CONTACT],
    {
      title: "NRB House Design in Bangladesh — Probashi Barir Design from Abroad",
      h1: "NRB House Design in Bangladesh",
      description:
        "NRB house design (প্রবাসীদের বাড়ির ডিজাইন / probashi barir design) for expatriate Bangladeshis building back home. Full design over WhatsApp, family updates, manual bKash/Nagad advance and milestone payment, online delivery. Fee: Contractual.",
      keywords: [
        "NRB house design Bangladesh",
        "house design for expatriates Bangladesh",
        "probashi barir design",
        "প্রবাসীদের বাড়ির ডিজাইন",
        "প্রবাস থেকে দেশে বাড়ি বানানো",
        "expatriate house design Bangladesh",
      ],
      kicker: "NRB · Probashi Bari · WhatsApp Design",
      intro:
        "You live abroad, your plot and family are in Bangladesh, and the house has to be right without you standing on the site. Our NRB house design process is built for exactly that: plot details and family input over WhatsApp, layout and revisions on video call in your time zone, clear manual payment steps, and final drawings delivered online to you and your family together.",
      subject: "an NRB house design",
      who: [
        "Expatriate Bangladeshis building a house, duplex or village home on family land back home.",
        "NRB owners whose parents or spouse in Bangladesh will supervise construction and need drawings they understand.",
        "Families abroad planning a rental floor so the house supports relatives while they are away.",
        "Owners who want design and cost estimate settled before travelling home or sending construction money.",
      ],
      gets: [
        "House, duplex or multi-storey design fitted to your plot measurement, road side and family needs.",
        "Layout revisions discussed with you and your family together, so decisions are not reversed later.",
        "3D elevation direction and BOQ cost estimate direction where included in the agreed scope.",
        "Final PDF/drawing files delivered online to you, with a copy shared with your family for coordination.",
        "Clear written scope, fee and payment milestones agreed before work begins — no surprises mid-design.",
      ],
      process: [
        "Free consultation on WhatsApp (01778-506500): send plot measurement, deed/sketch photo, road side and what you want to build. Call 01631-186218 if you prefer to talk first.",
        "Scope, contractual fee and payment milestones are agreed in writing on the same thread before any work starts.",
        "Advance is paid manually by bKash/Nagad to the number confirmed in the thread; you send the transaction confirmation and we acknowledge receipt in writing. There is no online payment gateway — every payment is manual and confirmed person to person.",
        "First layout is shared online; revisions are discussed over WhatsApp/video call with you and your family, with updates after each agreed stage.",
        "The next milestone payment is made the same manual bKash/Nagad way before final delivery, and final PDF/drawing files are delivered online to you and shared with your family.",
      ],
      delivery:
        "All design files are delivered online (PDF/drawing) to you abroad and shared with your family in Bangladesh. Delivery time depends on design scope and revision rounds and is agreed before work starts, with a family update at each agreed stage so nobody back home is guessing.",
      nrbTitle: "How payment and family updates work from abroad",
      nrbBody:
        "Payment is manual, person to person — there is no online payment gateway and no fixed package price. The contractual fee and milestones are agreed in writing first; you pay the advance by bKash/Nagad to the confirmed number, send the confirmation, and receive written acknowledgement before work begins. The same manual process repeats at the agreed milestone before final delivery. Your family in Bangladesh receives the same drawings and stage updates, so the people who will supervise construction always know what was decided.",
      nrbSteps: [
        "WhatsApp 01778-506500 with plot measurement, road side and your requirements; family can send plot photos from Bangladesh.",
        "Written agreement on the thread: scope, contractual fee, advance and milestone amounts, and delivery stages.",
        "Manual advance by bKash/Nagad to the number confirmed in writing; send the transaction confirmation and get written acknowledgement.",
        "Layout and revisions over WhatsApp/video call in your time zone, with family included and an update after each stage.",
        "Milestone payment by the same manual bKash/Nagad process, then final PDF/drawing delivery online to you and your family.",
      ],
      faqs: [
        [
          "How do I pay from abroad? Is there an online payment gateway?",
          "No — there is no online payment gateway. Payment is manual: the advance and milestone amounts are agreed in writing first, you pay by bKash/Nagad to the number confirmed in our WhatsApp thread, send the transaction confirmation, and we acknowledge receipt in writing before that stage of work proceeds.",
        ],
        [
          "Will my family in Bangladesh know what is happening?",
          "Yes. Family members you name are included in layout discussions, receive the same drawings, and get an update after each agreed stage — the design is not decided abroad and then surprised on the people back home.",
        ],
        [
          "Do I need to travel to Bangladesh for the design stage?",
          "No. Plot measurement, photos and requirements come over WhatsApp, revisions happen on video call, and final files are delivered online. Travel decisions for construction supervision are separate and remain yours and your family's.",
        ],
      ],
    },
    {
      title: "প্রবাসীদের বাড়ির ডিজাইন — প্রবাস থেকে দেশে বাড়ি বানানো",
      h1: "প্রবাসীদের বাড়ির ডিজাইন",
      description:
        "প্রবাসী বাংলাদেশিদের জন্য প্রবাসীদের বাড়ির ডিজাইন (NRB house design / probashi barir design)। WhatsApp-এ পুরো ডিজাইন, পরিবারকে আপডেট, ম্যানুয়াল বিকাশ/নগদে অগ্রিম ও ধাপ অনুযায়ী পেমেন্ট, অনলাইন ডেলিভারি। Fee: Contractual।",
      keywords: [
        "প্রবাসীদের বাড়ির ডিজাইন",
        "প্রবাস থেকে দেশে বাড়ি বানানো",
        "probashi barir design",
        "NRB house design Bangladesh",
        "house design for expatriates Bangladesh",
      ],
      kicker: "প্রবাসী · WhatsApp-এ ডিজাইন · পরিবারকে আপডেট",
      intro:
        "আপনি প্রবাসে থাকেন, জমি আর পরিবার বাংলাদেশে, আর সাইটে নিজে না দাঁড়িয়েই বাড়িটা ঠিকঠাক হতে হবে। আমাদের প্রবাসীদের বাড়ির ডিজাইন প্রক্রিয়া ঠিক সেজন্যই তৈরি: WhatsApp-এ জমির বিবরণ ও পরিবারের মতামত, আপনার সময় অনুযায়ী ভিডিও কলে লে-আউট ও রিভিশন, স্পষ্ট ম্যানুয়াল পেমেন্টের ধাপ, আর চূড়ান্ত ড্রইং অনলাইনে আপনার ও পরিবারের কাছে একসঙ্গে ডেলিভারি।",
      subject: "প্রবাসীদের বাড়ির ডিজাইন",
      who: [
        "দেশে পারিবারিক জমিতে বাড়ি, ডুপ্লেক্স বা গ্রামের বাড়ি বানানো প্রবাসী বাংলাদেশি।",
        "প্রবাসী মালিক, যাদের বাবা-মা বা স্ত্রী/স্বামী বাংলাদেশে নির্মাণ তদারকি করবেন এবং বুঝতে পারেন এমন ড্রইং দরকার।",
        "প্রবাসে থাকা পরিবার, যারা ভাড়ার তলার পরিকল্পনা করছেন যাতে অনুপস্থিতিতে বাড়ি আত্মীয়দের সহায়তা করে।",
        "দেশে আসার বা নির্মাণের টাকা পাঠানোর আগে ডিজাইন ও খরচের হিসাব ঠিক করে রাখতে চাওয়া মালিক।",
      ],
      gets: [
        "জমির মাপ, রাস্তার দিক ও পরিবারের প্রয়োজন অনুযায়ী বাড়ি, ডুপ্লেক্স বা বহুতল ডিজাইন।",
        "আপনি ও পরিবার একসঙ্গে লে-আউট রিভিশন আলোচনা করেন, যাতে সিদ্ধান্ত পরে উল্টে না যায়।",
        "ঠিক করা পরিধিতে থাকলে 3D এলিভেশনের ধারণা ও BOQ খরচের হিসাবের ধারণা।",
        "চূড়ান্ত PDF/ড্রইং ফাইল অনলাইনে আপনার কাছে ডেলিভারি, সমন্বয়ের জন্য পরিবারের কাছেও কপি শেয়ার।",
        "কাজ শুরুর আগেই লিখিতভাবে ঠিক করা পরিধি, ফি ও পেমেন্টের ধাপ — ডিজাইনের মাঝখানে কোনো চমক নেই।",
      ],
      process: [
        "WhatsApp-এ (01778-506500) ফ্রি পরামর্শ: জমির মাপ, দলিল/স্কেচের ছবি, রাস্তার দিক আর কী বানাতে চান পাঠান। আগে কথা বলতে চাইলে কল করুন 01631-186218।",
        "কাজ শুরুর আগে একই আলোচনায় লিখিতভাবে পরিধি, চুক্তিভিত্তিক ফি ও পেমেন্টের ধাপ ঠিক করা হয়।",
        "অগ্রিম ম্যানুয়ালি বিকাশ/নগদে আলোচনায় নিশ্চিত করা নম্বরে পাঠানো হয়; আপনি লেনদেনের নিশ্চিতকরণ পাঠান, আমরা লিখিতভাবে প্রাপ্তি স্বীকার করি। কোনো অনলাইন পেমেন্ট গেটওয়ে নেই — প্রতিটি পেমেন্ট ম্যানুয়াল ও ব্যক্তি-থেকে-ব্যক্তি নিশ্চিত করা।",
        "প্রথম লে-আউট অনলাইনে পাঠানো হয়; আপনি ও পরিবারসহ WhatsApp/ভিডিও কলে রিভিশন আলোচনা হয়, প্রতিটি ঠিক করা ধাপের পর আপডেটসহ।",
        "চূড়ান্ত ডেলিভারির আগে পরের ধাপের পেমেন্ট একই ম্যানুয়াল বিকাশ/নগদ পদ্ধতিতে হয়, আর চূড়ান্ত PDF/ড্রইং ফাইল অনলাইনে আপনার কাছে পৌঁছায় ও পরিবারের সঙ্গে শেয়ার করা হয়।",
      ],
      delivery:
        "সব ডিজাইন ফাইল অনলাইনে (PDF/ড্রইং) প্রবাসে আপনার কাছে পৌঁছায় এবং বাংলাদেশে পরিবারের সঙ্গে শেয়ার করা হয়। ডেলিভারির সময় ডিজাইনের পরিধি ও রিভিশনের ওপর নির্ভর করে এবং কাজ শুরুর আগেই ঠিক করা হয়, প্রতিটি ঠিক করা ধাপে পরিবারকে আপডেটসহ — যাতে দেশে কেউ অনুমানে না থাকে।",
      nrbTitle: "প্রবাস থেকে পেমেন্ট ও পরিবারকে আপডেট যেভাবে হয়",
      nrbBody:
        "পেমেন্ট ম্যানুয়াল, ব্যক্তি-থেকে-ব্যক্তি — কোনো অনলাইন পেমেন্ট গেটওয়ে নেই, নির্দিষ্ট প্যাকেজ মূল্যও নেই। চুক্তিভিত্তিক ফি ও ধাপ আগে লিখিতভাবে ঠিক করা হয়; আপনি নিশ্চিত করা নম্বরে বিকাশ/নগদে অগ্রিম পাঠান, নিশ্চিতকরণ পাঠান, আর কাজ শুরুর আগে লিখিত প্রাপ্তি স্বীকার পান। চূড়ান্ত ডেলিভারির আগের ঠিক করা ধাপেও একই ম্যানুয়াল প্রক্রিয়া হয়। বাংলাদেশে থাকা পরিবার একই ড্রইং ও ধাপের আপডেট পায়, যাতে যারা নির্মাণ তদারকি করবেন তারা সবসময় জানেন কী সিদ্ধান্ত হয়েছে।",
      nrbSteps: [
        "জমির মাপ, রাস্তার দিক ও প্রয়োজনসহ WhatsApp করুন 01778-506500; পরিবার বাংলাদেশ থেকে জমির ছবি পাঠাতে পারবেন।",
        "আলোচনায় লিখিত সমঝোতা: পরিধি, চুক্তিভিত্তিক ফি, অগ্রিম ও ধাপের অঙ্ক, আর ডেলিভারির ধাপ।",
        "লিখিতভাবে নিশ্চিত করা নম্বরে ম্যানুয়াল বিকাশ/নগদে অগ্রিম; লেনদেনের নিশ্চিতকরণ পাঠান, লিখিত প্রাপ্তি স্বীকার নিন।",
        "আপনার সময় অনুযায়ী WhatsApp/ভিডিও কলে লে-আউট ও রিভিশন, পরিবারসহ এবং প্রতিটি ধাপের পর আপডেটসহ।",
        "একই ম্যানুয়াল বিকাশ/নগদ প্রক্রিয়ায় ধাপের পেমেন্ট, তারপর চূড়ান্ত PDF/ড্রইং অনলাইনে আপনার ও পরিবারের কাছে ডেলিভারি।",
      ],
      faqs: [
        [
          "প্রবাস থেকে পেমেন্ট কীভাবে করব? অনলাইন পেমেন্ট গেটওয়ে আছে?",
          "না — কোনো অনলাইন পেমেন্ট গেটওয়ে নেই। পেমেন্ট ম্যানুয়াল: অগ্রিম ও ধাপের অঙ্ক আগে লিখিতভাবে ঠিক করা হয়, আপনি আমাদের WhatsApp আলোচনায় নিশ্চিত করা নম্বরে বিকাশ/নগদে পাঠান, লেনদেনের নিশ্চিতকরণ পাঠান, আর সেই ধাপের কাজ এগোনোর আগে আমরা লিখিতভাবে প্রাপ্তি স্বীকার করি।",
        ],
        [
          "বাংলাদেশে থাকা পরিবার কি জানবে কী হচ্ছে?",
          "হ্যাঁ। আপনার নাম করা পরিবারের সদস্যরা লে-আউট আলোচনায় থাকেন, একই ড্রইং পান, আর প্রতিটি ঠিক করা ধাপের পর আপডেট পান — ডিজাইন প্রবাসে ঠিক হয়ে দেশের মানুষের কাছে চমক হয়ে আসে না।",
        ],
        [
          "ডিজাইনের ধাপের জন্য কি বাংলাদেশে আসতে হবে?",
          "না। জমির মাপ, ছবি ও প্রয়োজন WhatsApp-এ আসে, রিভিশন ভিডিও কলে হয়, আর চূড়ান্ত ফাইল অনলাইনে ডেলিভারি হয়। নির্মাণ তদারকির জন্য আসা-যাওয়ার সিদ্ধান্ত আলাদা এবং আপনার ও পরিবারেরই।",
        ],
      ],
    }
  ),
  makeSeoLanding(
    "duplex-house-design",
    ["nrb-house-design", "house-plan-design", "3d-design"],
    [COST, FAR, PORTFOLIO],
    {
      title: "Duplex House Design in Bangladesh — ডুপ্লেক্স বাড়ির ডিজাইন",
      h1: "Duplex House Design in Bangladesh",
      description:
        "Duplex house design (ডুপ্লেক্স বাড়ির ডিজাইন / duplex bari design) for plots anywhere in Bangladesh and NRB owners building back home. Internal stair, double-height options, privacy and future floor planning. Fee: Contractual.",
      keywords: [
        "duplex house design Bangladesh",
        "duplex bari design",
        "duplex home plan Bangladesh",
        "ডুপ্লেক্স বাড়ির ডিজাইন",
        "ডুপ্লেক্স বাড়ির নকশা",
        "probashi duplex design",
      ],
      kicker: "Duplex Home · Internal Stair · NRB Favourite",
      intro:
        "A duplex house gives one family two floors of connected living — guest and drawing space below, private bedrooms above, one internal stair joining them. Done well, it feels open and private at the same time; done from a copied plan, the stair and toilets usually land in the wrong places. We design duplex houses around your plot, family and road side, in any district of Bangladesh and for NRB owners planning from abroad.",
      subject: "a duplex house design",
      who: [
        "Families wanting one connected two-floor home instead of separate flats, in any district.",
        "NRB owners building a duplex back home for family living and their own visits.",
        "Owners with a 3–5 katha plot deciding between duplex living and a rental floor.",
        "Families who host guests often and need drawing/guest space separated from private bedrooms.",
      ],
      gets: [
        "Ground and first floor plans with internal stair position planned for light, privacy and furniture flow.",
        "Drawing, dining, kitchen and guest arrangement below; family bedrooms and family living above — adjusted to your family.",
        "Double-height or open-to-above options discussed honestly, including what floor area they cost.",
        "Front elevation / 3D direction so the duplex look is decided with the plan.",
        "Future-floor direction where wanted, agreed revisions, and final PDF/drawing files delivered online.",
      ],
      process: [
        "Send plot measurement, road side and family requirements on WhatsApp — free consultation first.",
        "We discuss duplex versus flat-per-floor, guest needs and future floors, then agree scope and contractual fee.",
        "Layout is shared for family feedback; stair, kitchen and bedroom positions are revised with your comments.",
        "Final plan files are delivered online, ready for 3D view, structural drawing and BOQ estimate.",
      ],
      delivery:
        "Design files are delivered online (PDF/drawing) anywhere in Bangladesh and to NRB clients abroad. Delivery time depends on plot size and revision rounds and is agreed before work starts.",
      nrbTitle: "Duplex back home, designed from abroad",
      nrbBody:
        "The duplex is the most requested NRB home type: family space below, private floors above, ready for your visits. Design and revisions run over WhatsApp with family back home included, and final drawings are delivered online to everyone.",
      faqs: [
        [
          "What plot size suits a duplex house?",
          "Duplex layouts are common from around 3 katha upward, but shape and road side matter as much as size. Send your measurement on WhatsApp (01778-506500) and we will discuss honestly whether duplex or flat-per-floor serves your family better.",
        ],
        [
          "Can a rental unit be kept with a duplex?",
          "Sometimes — for example a small unit on part of the ground floor or a future floor above — but it affects stair position and privacy from day one. Tell us during consultation so the layout protects both the duplex living and the rental option.",
        ],
        [
          "Does a double-height living space waste area?",
          "It trades first-floor area for light and openness. On a larger plot that trade can be worth it; on a compact plot the same area may be a needed bedroom. We show the trade-off in the layout discussion instead of assuming.",
        ],
      ],
    },
    {
      title: "ডুপ্লেক্স বাড়ির ডিজাইন — Duplex House Design Bangladesh",
      h1: "ডুপ্লেক্স বাড়ির ডিজাইন",
      description:
        "বাংলাদেশের যেকোনো জেলার জমি ও প্রবাসী মালিকদের জন্য ডুপ্লেক্স বাড়ির ডিজাইন (duplex house design / duplex bari design)। ভেতরের সিঁড়ি, ডাবল-হাইটের বিকল্প, গোপনীয়তা ও ভবিষ্যৎ তলার পরিকল্পনা। Fee: Contractual।",
      keywords: [
        "ডুপ্লেক্স বাড়ির ডিজাইন",
        "ডুপ্লেক্স বাড়ির নকশা",
        "duplex bari design",
        "duplex house design Bangladesh",
        "probashi duplex design",
      ],
      kicker: "ডুপ্লেক্স বাড়ি · ভেতরের সিঁড়ি · প্রবাসীদের পছন্দ",
      intro:
        "ডুপ্লেক্স বাড়িতে এক পরিবার পায় সংযুক্ত দুই তলার বসবাস — নিচে মেহমান ও ড্রইংয়ের জায়গা, উপরে ব্যক্তিগত বেডরুম, মাঝে যুক্ত করা একটি ভেতরের সিঁড়ি। ঠিকমতো করলে একই সঙ্গে খোলামেলা ও ব্যক্তিগত লাগে; কপি করা প্ল্যানে করলে সিঁড়ি আর টয়লেট সাধারণত ভুল জায়গায় পড়ে। আপনার জমি, পরিবার ও রাস্তার দিক অনুযায়ী ডুপ্লেক্স বাড়ির ডিজাইন তৈরি করা হয়, বাংলাদেশের যেকোনো জেলায় এবং প্রবাস থেকে পরিকল্পনা করা মালিকদের জন্য।",
      subject: "ডুপ্লেক্স বাড়ির ডিজাইন",
      who: [
        "আলাদা ফ্ল্যাটের বদলে সংযুক্ত দুই তলার একটি বাড়ি চাওয়া পরিবার, যেকোনো জেলায়।",
        "পরিবারের বসবাস ও নিজের আসা-যাওয়ার জন্য দেশে ডুপ্লেক্স বানানো প্রবাসী মালিক।",
        "৩–৫ কাঠা জমির মালিক, যারা ডুপ্লেক্স বসবাস নাকি ভাড়ার তলা — সিদ্ধান্ত নিচ্ছেন।",
        "প্রায়ই মেহমান আপ্যায়ন করা পরিবার, যাদের ড্রইং/মেহমানের জায়গা ব্যক্তিগত বেডরুম থেকে আলাদা দরকার।",
      ],
      gets: [
        "আলো, গোপনীয়তা ও আসবাবের চলাচলের কথা ভেবে ভেতরের সিঁড়ির অবস্থানসহ নিচতলা ও দোতলার প্ল্যান।",
        "নিচে ড্রইং, ডাইনিং, রান্নাঘর ও মেহমানের ব্যবস্থা; উপরে পরিবারের বেডরুম ও ফ্যামিলি লিভিং — আপনার পরিবার অনুযায়ী সাজিয়ে।",
        "ডাবল-হাইট বা উপর-খোলা জায়গার বিকল্প সৎভাবে আলোচনা করে, কতটা ফ্লোর এরিয়া খরচ হবে তাওসহ।",
        "সামনের এলিভেশন / 3D ধারণা, যাতে ডুপ্লেক্সের লুক প্ল্যানের সঙ্গেই ঠিক হয়।",
        "চাইলে ভবিষ্যৎ তলার দিকনির্দেশনা, ঠিক করা রিভিশন, আর চূড়ান্ত PDF/ড্রইং ফাইল অনলাইনে ডেলিভারি।",
      ],
      process: [
        "WhatsApp-এ জমির মাপ, রাস্তার দিক ও পরিবারের প্রয়োজন পাঠান — আগে ফ্রি পরামর্শ।",
        "ডুপ্লেক্স নাকি প্রতি তলায় ফ্ল্যাট, মেহমানের প্রয়োজন ও ভবিষ্যৎ তলা নিয়ে আলোচনা করে কাজের পরিধি ও চুক্তিভিত্তিক ফি ঠিক করা হয়।",
        "লে-আউট পরিবারের মতামতের জন্য পাঠানো হয়; আপনার মন্তব্য অনুযায়ী সিঁড়ি, রান্নাঘর ও বেডরুমের অবস্থান রিভিশন হয়।",
        "চূড়ান্ত নকশার ফাইল অনলাইনে পৌঁছে দেওয়া হয় — 3D ভিউ, স্ট্রাকচারাল ড্রইং ও BOQ হিসাবের জন্য প্রস্তুত।",
      ],
      delivery:
        "ডিজাইনের ফাইল অনলাইনে (PDF/ড্রইং) সারা বাংলাদেশে এবং প্রবাসী ক্লায়েন্টের কাছেও পৌঁছে দেওয়া হয়। ডেলিভারির সময় জমির আকার ও রিভিশনের ওপর নির্ভর করে এবং কাজ শুরুর আগেই ঠিক করা হয়।",
      nrbTitle: "দেশে ডুপ্লেক্স, ডিজাইন প্রবাস থেকে",
      nrbBody:
        "ডুপ্লেক্স প্রবাসীদের সবচেয়ে বেশি চাওয়া বাড়ির ধরন: নিচে পরিবারের জায়গা, উপরে ব্যক্তিগত তলা, আপনার আসা-যাওয়ার জন্য প্রস্তুত। দেশে থাকা পরিবারসহ WhatsApp-এ ডিজাইন ও রিভিশন হয়, আর চূড়ান্ত ড্রইং অনলাইনে সবার কাছে পৌঁছায়।",
      faqs: [
        [
          "কত বড় জমিতে ডুপ্লেক্স বাড়ি মানায়?",
          "প্রায় ৩ কাঠা থেকে ডুপ্লেক্স লে-আউট প্রচলিত, তবে আকারের মতোই জমির আকৃতি ও রাস্তার দিক গুরুত্বপূর্ণ। WhatsApp-এ (01778-506500) মাপ পাঠান; ডুপ্লেক্স নাকি প্রতি তলায় ফ্ল্যাট আপনার পরিবারের জন্য ভালো হবে তা সৎভাবে আলোচনা করা হবে।",
        ],
        [
          "ডুপ্লেক্সের সঙ্গে কি ভাড়ার ইউনিট রাখা যায়?",
          "কখনো কখনো — যেমন নিচতলার অংশে ছোট ইউনিট বা উপরে ভবিষ্যৎ তলা — তবে তা শুরু থেকেই সিঁড়ির অবস্থান ও গোপনীয়তায় প্রভাব ফেলে। পরামর্শের সময় জানান, যাতে লে-আউট ডুপ্লেক্স বসবাস ও ভাড়ার সুযোগ দুটোই রক্ষা করে।",
        ],
        [
          "ডাবল-হাইট লিভিং জায়গা কি এরিয়া নষ্ট করে?",
          "এটি দোতলার এরিয়ার বিনিময়ে আলো ও খোলামেলা ভাব দেয়। বড় জমিতে সেই বিনিময় সার্থক হতে পারে; ছোট জমিতে একই এরিয়া হয়তো দরকারি একটি বেডরুম। ধরে না নিয়ে লে-আউট আলোচনায় এই সুবিধা-অসুবিধা দেখানো হয়।",
        ],
      ],
    }
  ),
];
