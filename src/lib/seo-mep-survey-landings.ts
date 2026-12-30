/**
 * Electrical Drawing, Plumbing Drawing and Digital Land Survey landings
 * (add-only). English at /services/[slug], Bangla at /bn/[slug]; merged
 * into SEO_LANDINGS by seo-landings.ts, so sitemap, human sitemap and
 * the BN index pick them up automatically. Metadata, canonical, OG and
 * Service/FAQ/Breadcrumb JSON-LD come from the shared SeoLanding
 * renderer and the [slug] route metadata.
 *
 * Rules: Fee is always "Contractual" (no rate/price anywhere), no
 * specialist / guaranteed / trusted claims, no office/address, and
 * approval stays the relevant authority's decision.
 */
import type { SeoLanding } from "./seo-landings";
import { makeSeoLanding } from "./seo-next-landings";

const CONTACT = { href: "/contact", en: "Contact us", bn: "যোগাযোগ করুন" };
const PORTFOLIO = { href: "/portfolio", en: "See real projects", bn: "আসল প্রজেক্ট দেখুন" };
const COST = { href: "/cost-estimator", en: "Cost Estimator", bn: "খরচ ক্যালকুলেটর" };
const APPROVAL = { href: "/approval-guide", en: "Plan Approval Guide", bn: "প্ল্যান অনুমোদন গাইড" };

export const SEO_MEP_SURVEY_LANDINGS: SeoLanding[] = [
  makeSeoLanding(
    "electrical-drawing",
    ["plumbing-drawing", "complete-building-design", "house-plan-design"],
    [CONTACT, COST],
    {
      title: "Electrical Drawing Service in Bangladesh — House Wiring Layout",
      h1: "Electrical Drawing Service in Bangladesh",
      description:
        "Electrical drawing (ইলেকট্রিক্যাল ড্রইং) for houses and buildings anywhere in Bangladesh and for NRB owners: light, fan, switch, socket and power point layout coordinated with your floor plan. Fee: Contractual.",
      keywords: [
        "electrical drawing service Bangladesh",
        "house electrical layout drawing",
        "electrical wiring plan Bangladesh",
        "light fan switch socket layout",
        "ইলেকট্রিক্যাল ড্রইং",
        "বাড়ির ইলেকট্রিক্যাল লেআউট",
        "electrical drawing lagbe",
      ],
      kicker: "Electrical Layout · Light, Fan & Power Points",
      intro:
        "Electrical points decided during construction usually end up in the wrong places — a socket behind the bed, no point for the fridge or washing machine, switches hidden behind doors. An electrical drawing fixes light, fan, switch, socket and power point positions on your floor plan before wiring starts, for a house or building anywhere in Bangladesh, and for owners coordinating from abroad.",
      subject: "an electrical drawing",
      who: [
        "Home and duplex owners who have a floor plan and want wiring points planned before construction, in any district.",
        "G+ building and apartment owners who need a consistent electrical layout for every unit and floor.",
        "NRB owners who want to approve switch, socket and light positions from abroad before the electrician starts back home.",
        "Contractors and developers who need a clear electrical layout drawing for their site team.",
      ],
      gets: [
        "Light and fan point layout for every room, coordinated with the furniture direction of the floor plan.",
        "Switch, socket and power point positions — fridge, washing machine, geyser, AC and kitchen points included in the discussion.",
        "Distribution board (DB) position direction and circuit grouping direction for the electrician.",
        "Stair, balcony, parking and outdoor light points where applicable.",
        "Drawing files delivered online (PDF/drawing), ready to hand to your electrician or contractor.",
      ],
      process: [
        "Send your floor plan and how each room will be used on WhatsApp — free consultation first.",
        "We discuss AC, geyser, kitchen and other heavy points, then agree scope and contractual fee.",
        "First electrical layout is shared for your feedback; point positions are revised with your comments.",
        "Final electrical drawing files are delivered online, anywhere in Bangladesh or abroad.",
      ],
      delivery:
        "Drawing files are delivered online (PDF/drawing). Delivery time depends on floors and units and is agreed before work starts.",
      nrbTitle: "Approve electrical points from abroad",
      nrbBody:
        "Send the floor plan on WhatsApp (01778-506500), mark where beds, TV, fridge and washing machine will sit, and approve the electrical layout with your family in Bangladesh before wiring begins back home.",
      faqs: [
        [
          "I only have a floor plan from elsewhere. Can you make the electrical drawing?",
          "Yes — send the plan on WhatsApp. The electrical layout is drawn on your existing floor plan; if a point conflicts with a door or window swing, we discuss it with you instead of silently moving it.",
        ],
        [
          "Does the electrical drawing include load calculation?",
          "Point layout and DB/circuit direction are the core of this service. If your building needs a detailed load calculation for a larger connection, tell us during the consultation and it will be included in the agreed scope where applicable.",
        ],
      ],
    },
    {
      title: "ইলেকট্রিক্যাল ড্রইং সেবা — বাড়ির লাইট, ফ্যান ও পয়েন্ট লেআউট",
      h1: "ইলেকট্রিক্যাল ড্রইং সেবা",
      description:
        "সারা বাংলাদেশে ও প্রবাসী মালিকদের জন্য বাড়ি ও ভবনের ইলেকট্রিক্যাল ড্রইং (electrical drawing): ফ্লোর প্ল্যানের সঙ্গে মিলিয়ে লাইট, ফ্যান, সুইচ, সকেট ও পাওয়ার পয়েন্টের লেআউট। Fee: Contractual।",
      keywords: [
        "ইলেকট্রিক্যাল ড্রইং",
        "বাড়ির ইলেকট্রিক্যাল লেআউট",
        "লাইট ফ্যান সুইচ সকেট লেআউট",
        "electrical drawing service Bangladesh",
        "electrical drawing lagbe",
      ],
      kicker: "ইলেকট্রিক্যাল লেআউট · লাইট, ফ্যান ও পাওয়ার পয়েন্ট",
      intro:
        "নির্মাণের সময় ঠিক করা ইলেকট্রিক্যাল পয়েন্ট সাধারণত ভুল জায়গায় পড়ে — খাটের পেছনে সকেট, ফ্রিজ বা ওয়াশিং মেশিনের পয়েন্ট নেই, দরজার পেছনে সুইচ। ইলেকট্রিক্যাল ড্রইংয়ে ওয়্যারিং শুরুর আগেই ফ্লোর প্ল্যানে লাইট, ফ্যান, সুইচ, সকেট ও পাওয়ার পয়েন্টের অবস্থান ঠিক করা হয় — বাংলাদেশের যেকোনো জেলার বাড়ি বা ভবনের জন্য, প্রবাস থেকে সমন্বয় করা মালিকদের জন্যও।",
      subject: "ইলেকট্রিক্যাল ড্রইং",
      who: [
        "যেকোনো জেলায় ফ্লোর প্ল্যান তৈরি আছে এবং নির্মাণের আগে ওয়্যারিং পয়েন্ট পরিকল্পনা করতে চান এমন বাড়ি ও ডুপ্লেক্সের মালিক।",
        "প্রতিটি ইউনিট ও তলায় একই ধরনের ইলেকট্রিক্যাল লেআউট দরকার এমন G+ ভবন ও অ্যাপার্টমেন্টের মালিক।",
        "প্রবাসী মালিক, যারা দেশে ইলেকট্রিশিয়ান কাজ শুরুর আগেই বিদেশ থেকে সুইচ, সকেট ও লাইটের অবস্থান অনুমোদন করতে চান।",
        "সাইট টিমের জন্য স্পষ্ট ইলেকট্রিক্যাল লেআউট ড্রইং দরকার এমন ঠিকাদার ও ডেভেলপার।",
      ],
      gets: [
        "ফ্লোর প্ল্যানের আসবাবের ধারণার সঙ্গে মিলিয়ে প্রতিটি রুমের লাইট ও ফ্যান পয়েন্ট লেআউট।",
        "সুইচ, সকেট ও পাওয়ার পয়েন্টের অবস্থান — ফ্রিজ, ওয়াশিং মেশিন, গিজার, এসি ও রান্নাঘরের পয়েন্ট আলোচনায় অন্তর্ভুক্ত।",
        "ইলেকট্রিশিয়ানের জন্য ডিস্ট্রিবিউশন বোর্ড (DB)-এর অবস্থান ও সার্কিট ভাগের দিকনির্দেশনা।",
        "প্রযোজ্য ক্ষেত্রে সিঁড়ি, বারান্দা, পার্কিং ও বাইরের লাইট পয়েন্ট।",
        "ড্রইং ফাইল অনলাইনে (PDF/ড্রইং) ডেলিভারি, ইলেকট্রিশিয়ান বা ঠিকাদারকে দেওয়ার উপযোগী করে।",
      ],
      process: [
        "WhatsApp-এ ফ্লোর প্ল্যান ও প্রতিটি রুম কীভাবে ব্যবহার হবে তা পাঠান — আগে ফ্রি পরামর্শ।",
        "এসি, গিজার, রান্নাঘর ও অন্যান্য ভারী পয়েন্ট নিয়ে আলোচনা করে কাজের পরিধি ও চুক্তিভিত্তিক ফি ঠিক করা হয়।",
        "প্রথম ইলেকট্রিক্যাল লেআউট মতামতের জন্য পাঠানো হয়; আপনার মন্তব্য অনুযায়ী পয়েন্টের অবস্থান রিভিশন হয়।",
        "চূড়ান্ত ইলেকট্রিক্যাল ড্রইং ফাইল অনলাইনে পৌঁছে দেওয়া হয় — সারা বাংলাদেশে বা প্রবাসে।",
      ],
      delivery:
        "ড্রইং ফাইল অনলাইনে (PDF/ড্রইং) ডেলিভারি দেওয়া হয়। ডেলিভারির সময় তলা ও ইউনিটের সংখ্যার ওপর নির্ভর করে এবং কাজ শুরুর আগেই ঠিক করা হয়।",
      nrbTitle: "প্রবাস থেকে ইলেকট্রিক্যাল পয়েন্ট অনুমোদন করুন",
      nrbBody:
        "WhatsApp-এ (01778-506500) ফ্লোর প্ল্যান পাঠান, খাট, টিভি, ফ্রিজ ও ওয়াশিং মেশিন কোথায় বসবে জানান, আর দেশে ওয়্যারিং শুরুর আগেই পরিবারের সঙ্গে ইলেকট্রিক্যাল লেআউট অনুমোদন করুন।",
      faqs: [
        [
          "আমার কাছে অন্য জায়গা থেকে করা ফ্লোর প্ল্যান আছে। ইলেকট্রিক্যাল ড্রইং করা যাবে?",
          "হ্যাঁ — WhatsApp-এ প্ল্যান পাঠান। আপনার তৈরি ফ্লোর প্ল্যানের ওপরই ইলেকট্রিক্যাল লেআউট আঁকা হয়; কোনো পয়েন্ট দরজা-জানালার খোলার সঙ্গে সাংঘর্ষিক হলে চুপচাপ সরিয়ে না দিয়ে আপনার সঙ্গে আলোচনা করা হয়।",
        ],
        [
          "ইলেকট্রিক্যাল ড্রইংয়ে কি লোড হিসাব থাকে?",
          "পয়েন্ট লেআউট ও DB/সার্কিটের দিকনির্দেশনাই এই সেবার মূল অংশ। বড় সংযোগের জন্য বিস্তারিত লোড হিসাব লাগলে পরামর্শের সময় জানান, প্রযোজ্য ক্ষেত্রে ঠিক করা পরিধিতে অন্তর্ভুক্ত করা হবে।",
        ],
      ],
    }
  ),
  makeSeoLanding(
    "plumbing-drawing",
    ["electrical-drawing", "complete-building-design", "house-plan-design"],
    [CONTACT, APPROVAL],
    {
      title: "Plumbing Drawing Service in Bangladesh — Water & Drainage Layout",
      h1: "Plumbing Drawing Service in Bangladesh",
      description:
        "Plumbing drawing (প্লাম্বিং ড্রইং) for houses and buildings anywhere in Bangladesh and for NRB owners: water supply, drainage, bathroom and kitchen sanitary layout with septic tank / soak well position. Fee: Contractual.",
      keywords: [
        "plumbing drawing service Bangladesh",
        "plumbing layout drawing house",
        "sanitary drainage layout Bangladesh",
        "bathroom plumbing layout",
        "প্লাম্বিং ড্রইং",
        "বাড়ির প্লাম্বিং লেআউট",
        "plumbing drawing lagbe",
      ],
      kicker: "Plumbing Layout · Water, Drainage & Sanitary",
      intro:
        "Plumbing decided on site usually means pipes crossing beams, bathroom floors raised later, and a septic tank squeezed wherever space remains. A plumbing drawing fixes water supply lines, drainage routes, bathroom and kitchen sanitary points, and septic tank / soak well position on the plan before construction — for plots anywhere in Bangladesh, and for owners approving from abroad.",
      subject: "a plumbing drawing",
      who: [
        "Home and duplex owners who want bathroom, kitchen and drainage lines planned before slab and brick work, in any district.",
        "G+ building owners who need the same wet-area logic repeated cleanly on every floor.",
        "NRB owners who want to approve bathroom layouts and tank positions from abroad before work starts back home.",
        "Contractors who need a clear plumbing layout drawing instead of verbal instructions on site.",
      ],
      gets: [
        "Water supply line layout from source/tank direction to kitchen, bathrooms and washing points.",
        "Drainage and soil pipe routes with inspection point direction, coordinated with beams and columns.",
        "Bathroom and kitchen sanitary point layout — commode, basin, shower, sink and washing machine points.",
        "Septic tank, soak well and overhead/underground water tank position direction on the plot plan.",
        "Drawing files delivered online (PDF/drawing), ready for your plumber and contractor.",
      ],
      process: [
        "Send your floor plan, bathroom/kitchen positions and water source direction on WhatsApp — free consultation first.",
        "We discuss tank positions, future floors and drainage outlet, then agree scope and contractual fee.",
        "First plumbing layout is shared for your feedback; routes are revised with your comments.",
        "Final plumbing drawing files are delivered online, anywhere in Bangladesh or abroad.",
      ],
      delivery:
        "Drawing files are delivered online (PDF/drawing). Delivery time depends on floors and bathrooms and is agreed before work starts.",
      nrbTitle: "Approve plumbing layout from abroad",
      nrbBody:
        "Send the floor plan on WhatsApp (01778-506500) and approve bathroom points, drainage routes and septic/soak well positions with your family in Bangladesh before pipes are buried back home.",
      faqs: [
        [
          "Can plumbing be planned after the slab is cast?",
          "It is much harder and usually means cutting or raising floors. The plumbing layout is best fixed with the floor plan, before slab and brick work, so pipe routes avoid beams and columns from the start.",
        ],
        [
          "Does the drawing include septic tank and soak well?",
          "Their position and direction on the plot are included in the layout discussion. Size depends on users and soil/groundwater condition, which we discuss during consultation rather than guessing on the drawing.",
        ],
      ],
    },
    {
      title: "প্লাম্বিং ড্রইং সেবা — পানির লাইন ও ড্রেনেজ লেআউট",
      h1: "প্লাম্বিং ড্রইং সেবা",
      description:
        "সারা বাংলাদেশে ও প্রবাসী মালিকদের জন্য বাড়ি ও ভবনের প্লাম্বিং ড্রইং (plumbing drawing): পানির লাইন, ড্রেনেজ, বাথরুম ও রান্নাঘরের স্যানিটারি লেআউট, সেপটিক ট্যাংক/সোক ওয়েলের অবস্থানসহ। Fee: Contractual।",
      keywords: [
        "প্লাম্বিং ড্রইং",
        "বাড়ির প্লাম্বিং লেআউট",
        "বাথরুম প্লাম্বিং লেআউট",
        "ড্রেনেজ লেআউট",
        "plumbing drawing service Bangladesh",
        "plumbing drawing lagbe",
      ],
      kicker: "প্লাম্বিং লেআউট · পানি, ড্রেনেজ ও স্যানিটারি",
      intro:
        "সাইটে ঠিক করা প্লাম্বিং মানেই সাধারণত বিমের ভেতর দিয়ে পাইপ, পরে বাথরুমের ফ্লোর উঁচু করা, আর যেখানে জায়গা থাকে সেখানে সেপটিক ট্যাংক গুঁজে দেওয়া। প্লাম্বিং ড্রইংয়ে নির্মাণের আগেই প্ল্যানে পানির লাইন, ড্রেনেজের পথ, বাথরুম ও রান্নাঘরের স্যানিটারি পয়েন্ট এবং সেপটিক ট্যাংক/সোক ওয়েলের অবস্থান ঠিক করা হয় — বাংলাদেশের যেকোনো জেলার জমির জন্য, প্রবাস থেকে অনুমোদন করা মালিকদের জন্যও।",
      subject: "প্লাম্বিং ড্রইং",
      who: [
        "যেকোনো জেলায় স্ল্যাব ও ইটের কাজের আগে বাথরুম, রান্নাঘর ও ড্রেনেজ লাইন পরিকল্পনা করতে চান এমন বাড়ি ও ডুপ্লেক্সের মালিক।",
        "প্রতিটি তলায় একই ভেজা জায়গার যুক্তি পরিষ্কারভাবে পুনরাবৃত্তি দরকার এমন G+ ভবনের মালিক।",
        "প্রবাসী মালিক, যারা দেশে কাজ শুরুর আগেই বিদেশ থেকে বাথরুম লেআউট ও ট্যাংকের অবস্থান অনুমোদন করতে চান।",
        "সাইটে মৌখিক নির্দেশনার বদলে স্পষ্ট প্লাম্বিং লেআউট ড্রইং দরকার এমন ঠিকাদার।",
      ],
      gets: [
        "পানির উৎস/ট্যাংকের দিক থেকে রান্নাঘর, বাথরুম ও ধোয়ার পয়েন্ট পর্যন্ত পানির লাইনের লেআউট।",
        "বিম ও কলামের সঙ্গে মিলিয়ে ড্রেনেজ ও সয়েল পাইপের পথ, পরিদর্শন পয়েন্টের দিকনির্দেশনাসহ।",
        "বাথরুম ও রান্নাঘরের স্যানিটারি পয়েন্ট লেআউট — কমোড, বেসিন, শাওয়ার, সিংক ও ওয়াশিং মেশিনের পয়েন্ট।",
        "জমির প্ল্যানে সেপটিক ট্যাংক, সোক ওয়েল ও ছাদ/ভূগর্ভস্থ পানির ট্যাংকের অবস্থানের দিকনির্দেশনা।",
        "ড্রইং ফাইল অনলাইনে (PDF/ড্রইং) ডেলিভারি, প্লাম্বার ও ঠিকাদারকে দেওয়ার উপযোগী করে।",
      ],
      process: [
        "WhatsApp-এ ফ্লোর প্ল্যান, বাথরুম/রান্নাঘরের অবস্থান ও পানির উৎসের দিক পাঠান — আগে ফ্রি পরামর্শ।",
        "ট্যাংকের অবস্থান, ভবিষ্যৎ তলা ও ড্রেনেজের আউটলেট নিয়ে আলোচনা করে কাজের পরিধি ও চুক্তিভিত্তিক ফি ঠিক করা হয়।",
        "প্রথম প্লাম্বিং লেআউট মতামতের জন্য পাঠানো হয়; আপনার মন্তব্য অনুযায়ী পথ রিভিশন হয়।",
        "চূড়ান্ত প্লাম্বিং ড্রইং ফাইল অনলাইনে পৌঁছে দেওয়া হয় — সারা বাংলাদেশে বা প্রবাসে।",
      ],
      delivery:
        "ড্রইং ফাইল অনলাইনে (PDF/ড্রইং) ডেলিভারি দেওয়া হয়। ডেলিভারির সময় তলা ও বাথরুমের সংখ্যার ওপর নির্ভর করে এবং কাজ শুরুর আগেই ঠিক করা হয়।",
      nrbTitle: "প্রবাস থেকে প্লাম্বিং লেআউট অনুমোদন করুন",
      nrbBody:
        "WhatsApp-এ (01778-506500) ফ্লোর প্ল্যান পাঠান, আর দেশে পাইপ মাটির নিচে যাওয়ার আগেই পরিবারের সঙ্গে বাথরুমের পয়েন্ট, ড্রেনেজের পথ ও সেপটিক/সোক ওয়েলের অবস্থান অনুমোদন করুন।",
      faqs: [
        [
          "স্ল্যাব ঢালাইয়ের পর কি প্লাম্বিং পরিকল্পনা করা যায়?",
          "অনেক কঠিন, এবং সাধারণত কাটাকাটি বা ফ্লোর উঁচু করতে হয়। ফ্লোর প্ল্যানের সঙ্গেই, স্ল্যাব ও ইটের কাজের আগে প্লাম্বিং লেআউট ঠিক করা সবচেয়ে ভালো, যাতে পাইপের পথ শুরু থেকেই বিম ও কলাম এড়িয়ে যায়।",
        ],
        [
          "ড্রইংয়ে কি সেপটিক ট্যাংক ও সোক ওয়েল থাকে?",
          "জমিতে তাদের অবস্থান ও দিকনির্দেশনা লেআউট আলোচনায় অন্তর্ভুক্ত। আকার ব্যবহারকারীর সংখ্যা ও মাটি/ভূগর্ভস্থ পানির অবস্থার ওপর নির্ভর করে, যা ড্রইংয়ে অনুমান না করে পরামর্শের সময় আলোচনা করা হয়।",
        ],
      ],
    }
  ),
  makeSeoLanding(
    "digital-land-survey",
    ["soil-test-survey", "house-plan-design", "plan-preparation-submission-support"],
    [PORTFOLIO, APPROVAL],
    {
      title: "Digital Land Survey Service in Bangladesh — Plot Measurement",
      h1: "Digital Land Survey Service in Bangladesh",
      description:
        "Digital land survey (ডিজিটাল জমি জরিপ) support for house plots anywhere in Bangladesh and for NRB owners: plot measurement, boundary and road width recorded for design and plan submission. Fee: Contractual.",
      keywords: [
        "digital land survey Bangladesh",
        "land survey for house design",
        "plot measurement survey Bangladesh",
        "boundary survey house plot",
        "ডিজিটাল জমি জরিপ",
        "জমির মাপ সার্ভে",
        "digital survey lagbe",
      ],
      kicker: "Digital Survey · Plot Measurement & Boundary",
      intro:
        "Every design decision — room sizes, setbacks, stair position, how many floors the road allows — starts from the real plot measurement, not the deed area alone. Digital land survey support records your plot dimensions, boundary shape and road width so the house design and plan-submission drawing are built on measured ground, anywhere in Bangladesh, including for owners living abroad.",
      subject: "a digital land survey",
      who: [
        "Plot owners starting a house design who only have deed area and an approximate length × width, in any district.",
        "NRB owners who need the family plot measured and reported clearly before design money is spent back home.",
        "Owners whose plot is irregular, corner-facing or narrower at the back than the front.",
        "Owners preparing plan-submission drawings who need survey information coordinated with the design.",
      ],
      gets: [
        "Measured plot dimensions and boundary shape recorded for design use.",
        "Road side and road width noted, which affects setback and floor decisions.",
        "Neighbouring structures, trees, pond/ditch or level differences noted where they affect the design.",
        "Survey drawing direction coordinated with your house plan and plan-submission file.",
        "A clear summary shared online (PDF/drawing) so family at home and owner abroad see the same measurement.",
      ],
      process: [
        "Send plot location details, deed/khatian information you have and road side on WhatsApp — free consultation first.",
        "Survey scope and contractual fee are agreed clearly before the site work is arranged.",
        "Measurement is taken on site with your family or representative present where possible.",
        "Survey summary and drawing direction are shared online for design and submission steps.",
      ],
      delivery:
        "Survey summary and drawing files are shared online (PDF/drawing). Timing depends on plot location and site access and is agreed before work starts.",
      nrbTitle: "Family plot measured while you are abroad",
      nrbBody:
        "Your family in Bangladesh can be present during measurement while you follow on WhatsApp (01778-506500); the measured plot summary reaches you online, so design decisions from abroad rest on real dimensions, not guesswork.",
      faqs: [
        [
          "My deed shows the area. Why survey again?",
          "Deed area does not show the exact shape, boundary angles or road width. A small difference in length or width changes room sizes and setbacks, so design from a measured plot avoids rework later.",
        ],
        [
          "Does the survey settle boundary disputes?",
          "No — a design survey records the measurement shown on site for planning. Boundary or ownership disputes are settled through the land office and legal process; we will tell you clearly if documents and site measurement do not match.",
        ],
      ],
    },
    {
      title: "ডিজিটাল জমি জরিপ সেবা — জমির মাপ ও সীমানা",
      h1: "ডিজিটাল জমি জরিপ সেবা",
      description:
        "সারা বাংলাদেশে ও প্রবাসী মালিকদের জন্য বাড়ির জমির ডিজিটাল জমি জরিপ (digital land survey) সহায়তা: ডিজাইন ও প্ল্যান জমার জন্য জমির মাপ, সীমানা ও রাস্তার প্রস্থ রেকর্ড করা হয়। Fee: Contractual।",
      keywords: [
        "ডিজিটাল জমি জরিপ",
        "জমির মাপ সার্ভে",
        "জমির সীমানা জরিপ",
        "digital land survey Bangladesh",
        "digital survey lagbe",
      ],
      kicker: "ডিজিটাল সার্ভে · জমির মাপ ও সীমানা",
      intro:
        "প্রতিটি ডিজাইন সিদ্ধান্ত — রুমের আকার, সেটব্যাক, সিঁড়ির অবস্থান, রাস্তা অনুযায়ী কয় তলা হবে — শুরু হয় জমির আসল মাপ থেকে, শুধু দলিলের আয়তন থেকে নয়। ডিজিটাল জমি জরিপ সহায়তায় আপনার জমির মাপ, সীমানার আকৃতি ও রাস্তার প্রস্থ রেকর্ড করা হয়, যাতে বাড়ির ডিজাইন ও প্ল্যান জমার ড্রইং মাপা জমির ওপর তৈরি হয় — বাংলাদেশের যেকোনো জেলায়, প্রবাসী মালিকদের জন্যও।",
      subject: "ডিজিটাল জমি জরিপ",
      who: [
        "যেকোনো জেলায় বাড়ির ডিজাইন শুরু করছেন, কিন্তু হাতে শুধু দলিলের আয়তন আর আনুমানিক দৈর্ঘ্য × প্রস্থ আছে এমন জমির মালিক।",
        "প্রবাসী মালিক, যাদের দেশে ডিজাইনে টাকা খরচের আগে পারিবারিক জমি মেপে স্পষ্ট রিপোর্ট দরকার।",
        "অনিয়মিত আকৃতির, কোণার, বা সামনের চেয়ে পেছনে সরু জমির মালিক।",
        "প্ল্যান জমার ড্রইং তৈরি করছেন এবং ডিজাইনের সঙ্গে মিলিয়ে সার্ভের তথ্য দরকার এমন মালিক।",
      ],
      gets: [
        "ডিজাইনের কাজে ব্যবহারের জন্য মাপা জমির মাপ ও সীমানার আকৃতি রেকর্ড।",
        "রাস্তার দিক ও রাস্তার প্রস্থ নোট করা হয়, যা সেটব্যাক ও তলার সিদ্ধান্তে প্রভাব ফেলে।",
        "ডিজাইনে প্রভাব ফেললে পাশের স্থাপনা, গাছ, পুকুর/খাল বা জমির উচ্চতার পার্থক্য নোট করা হয়।",
        "আপনার বাড়ির প্ল্যান ও প্ল্যান জমার ফাইলের সঙ্গে মিলিয়ে সার্ভে ড্রইংয়ের দিকনির্দেশনা।",
        "স্পষ্ট সারসংক্ষেপ অনলাইনে (PDF/ড্রইং) শেয়ার করা হয়, যাতে দেশে থাকা পরিবার ও প্রবাসী মালিক একই মাপ দেখতে পান।",
      ],
      process: [
        "WhatsApp-এ জমির অবস্থানের বিবরণ, হাতে থাকা দলিল/খতিয়ানের তথ্য ও রাস্তার দিক পাঠান — আগে ফ্রি পরামর্শ।",
        "সাইটের কাজের ব্যবস্থার আগে সার্ভের পরিধি ও চুক্তিভিত্তিক ফি স্পষ্টভাবে ঠিক করা হয়।",
        "সম্ভব হলে আপনার পরিবার বা প্রতিনিধির উপস্থিতিতে সাইটে মাপ নেওয়া হয়।",
        "ডিজাইন ও জমা দেওয়ার ধাপের জন্য সার্ভের সারসংক্ষেপ ও ড্রইংয়ের দিকনির্দেশনা অনলাইনে শেয়ার করা হয়।",
      ],
      delivery:
        "সার্ভের সারসংক্ষেপ ও ড্রইং ফাইল অনলাইনে (PDF/ড্রইং) শেয়ার করা হয়। সময় জমির অবস্থান ও সাইটে পৌঁছানোর সুবিধার ওপর নির্ভর করে এবং কাজ শুরুর আগেই ঠিক করা হয়।",
      nrbTitle: "প্রবাসে থাকতেই পারিবারিক জমির মাপ",
      nrbBody:
        "মাপের সময় দেশে থাকা পরিবার উপস্থিত থাকতে পারে, আপনি WhatsApp-এ (01778-506500) অনুসরণ করতে পারেন; মাপা জমির সারসংক্ষেপ অনলাইনে আপনার কাছে পৌঁছায়, যাতে প্রবাস থেকে ডিজাইন সিদ্ধান্ত অনুমানের বদলে আসল মাপের ওপর হয়।",
      faqs: [
        [
          "দলিলে আয়তন দেওয়া আছে। আবার সার্ভে কেন?",
          "দলিলের আয়তনে সঠিক আকৃতি, সীমানার কোণ বা রাস্তার প্রস্থ বোঝা যায় না। দৈর্ঘ্য বা প্রস্থে সামান্য পার্থক্য রুমের আকার ও সেটব্যাক বদলে দেয়, তাই মাপা জমি থেকে ডিজাইন করলে পরে আবার কাজ করতে হয় না।",
        ],
        [
          "সার্ভে কি সীমানা বিরোধ মীমাংসা করে?",
          "না — ডিজাইন সার্ভে পরিকল্পনার জন্য সাইটে দেখানো মাপ রেকর্ড করে। সীমানা বা মালিকানা বিরোধ ভূমি অফিস ও আইনি প্রক্রিয়ায় মীমাংসা হয়; কাগজপত্র ও সাইটের মাপ না মিললে আমরা স্পষ্টভাবে জানিয়ে দেব।",
        ],
      ],
    }
  ),
];
