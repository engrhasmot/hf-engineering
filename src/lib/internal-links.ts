/**
 * Curated internal-link sets (SEO internal linking, add-only).
 * Every href is an existing public route (verified against sitemap).
 * No admin / portal / pay / login links. Target: clients across
 * Bangladesh and expatriate Bangladeshis (NRB). No fixed pricing —
 * service fees stay contractual on the destination pages.
 * Labels are bilingual so EN mode shows English anchors and BN mode
 * shows Bangla anchors (language separation rule).
 */

export interface InternalLinkItem {
  href: string;
  label: string;
  labelBn?: string;
  desc?: string;
  descBn?: string;
}

const svc = (
  slug: string,
  label: string,
  labelBn: string,
  desc?: string,
  descBn?: string
): InternalLinkItem => ({ href: `/services/${slug}`, label, labelBn, desc, descBn });

const bnPage = (
  slug: string,
  labelBn: string,
  descBn?: string
): InternalLinkItem => ({
  href: `/bn/${slug}`,
  label: labelBn,
  labelBn,
  desc: descBn,
  descBn,
});

/** All 19 English service landings (EN anchor, BN anchor for toggle). */
export const SERVICE_LINKS_EN: InternalLinkItem[] = [
  svc("house-plan-design", "House Plan Design", "বাড়ির নকশা", "2D floor plan for your plot", "জমি অনুযায়ী 2D ফ্লোর প্ল্যান"),
  svc("complete-building-design", "Complete Building Design", "সম্পূর্ণ বিল্ডিং ডিজাইন", "Architecture + structure + 3D together", "আর্কিটেকচার + স্ট্রাকচার + 3D একসাথে"),
  svc("3d-design", "3D House Design", "বাড়ির 3D ডিজাইন", "Elevation and exterior views", "এলিভেশন ও বাইরের ভিউ"),
  svc("structural-design", "Structural Design", "স্ট্রাকচারাল ডিজাইন", "BNBC-based structural drawings", "BNBC অনুযায়ী স্ট্রাকচারাল ড্রইং"),
  svc("boq-estimation", "BOQ Estimation", "BOQ ও খরচের হিসাব", "Rod, cement and material quantity", "রড, সিমেন্ট ও মালামালের পরিমাণ"),
  svc("soil-test-survey", "Soil Test & Survey", "মাটি পরীক্ষা", "Foundation soil investigation", "ফাউন্ডেশনের জন্য সয়েল টেস্ট"),
  svc("plan-preparation-submission-support", "Plan Preparation & Submission Support", "রাজউক প্ল্যান জমা", "RAJUK / municipality file preparation", "প্ল্যান প্রস্তুতি ও জমা দেওয়ার সহায়তা"),
  svc("site-supervision", "Site Supervision", "ছাদ ঢালাই তদারকি", "Casting and construction checking", "নির্মাণ কাজের সুপারভিশন"),
  svc("3-katha-house-design", "3 Katha House Design", "৩ কাঠা জমিতে বাড়ির নকশা", "Plan ideas for a 3 katha plot", "৩ কাঠা জমির প্ল্যান"),
  svc("small-plot-house-design", "Small Plot House Design", "ছোট জমিতে বাড়ির নকশা", "Maximum use of a small plot", "ছোট জমির সর্বোচ্চ ব্যবহার"),
  svc("village-house-design", "Village House Design", "গ্রামের বাড়ির ডিজাইন", "Village house design in Bangladesh", "গ্রামে বাড়ি বানানোর নকশা"),
  svc("2-storey-house-cost", "2 Storey House Cost", "২ তলা বাড়ি বানাতে কত টাকা", "Budget idea for a 2 storey house", "২ তলা বাড়ির বাজেট ধারণা"),
  svc("3-storey-house-cost", "3 Storey House Cost", "৩ তলা বাড়ি বানাতে কত টাকা", "Budget idea for a 3 storey house", "৩ তলা বাড়ির বাজেট ধারণা"),
  svc("mosque-design", "Mosque Design", "মসজিদের ডিজাইন", "Mosque plan and elevation", "মসজিদের প্ল্যান ও এলিভেশন"),
  svc("nrb-house-design", "NRB House Design", "প্রবাসীদের বাড়ির ডিজাইন", "For expatriate Bangladeshis building back home", "প্রবাস থেকে দেশে বাড়ি বানানো"),
  svc("duplex-house-design", "Duplex House Design", "ডুপ্লেক্স বাড়ির ডিজাইন", "Duplex plan and 3D design", "ডুপ্লেক্স প্ল্যান ও 3D ডিজাইন"),
  svc("electrical-drawing", "Electrical Drawing", "ইলেকট্রিক্যাল ড্রইং", "Light, fan, switch and socket layout", "লাইট, ফ্যান, সুইচ ও সকেট লেআউট"),
  svc("plumbing-drawing", "Plumbing Drawing", "প্লাম্বিং ড্রইং", "Water, drainage and sanitary layout", "পানির লাইন, ড্রেনেজ ও স্যানিটারি লেআউট"),
  svc("digital-land-survey", "Digital Land Survey", "ডিজিটাল জমি জরিপ", "Plot measurement and boundary for design", "ডিজাইনের জন্য জমির মাপ ও সীমানা"),
];

/** All 19 Bangla landings (Bangla anchors, /bn routes). */
export const SERVICE_LINKS_BN: InternalLinkItem[] = SERVICE_LINKS_EN.map((item) => {
  const slug = item.href.replace("/services/", "");
  return bnPage(slug, item.labelBn ?? item.label, item.descBn);
});

export const CALCULATOR_LINKS: InternalLinkItem[] = [
  {
    href: "/cost-estimator",
    label: "Construction Cost Calculator",
    labelBn: "নির্মাণ খরচ ক্যালকুলেটর",
    desc: "Approximate building cost estimate",
    descBn: "বাড়ি বানাতে কত টাকা লাগবে — আনুমানিক হিসাব",
  },
  {
    href: "/far-calculator",
    label: "FAR Calculator",
    labelBn: "FAR ক্যালকুলেটর",
    desc: "Plot area, coverage and approximate floors",
    descBn: "জমির আয়তন, কভারেজ ও আনুমানিক তলা",
  },
  {
    href: "/rod-cement-calculator",
    label: "Rod & Cement Calculator",
    labelBn: "রড ও সিমেন্ট ক্যালকুলেটর",
    desc: "Approximate rod and cement quantity",
    descBn: "রড সিমেন্টের হিসাব — আনুমানিক পরিমাণ",
  },
];

const page = (
  href: string,
  label: string,
  labelBn: string,
  desc?: string,
  descBn?: string
): InternalLinkItem => ({ href, label, labelBn, desc, descBn });

export const PORTFOLIO_LINK = page("/portfolio", "Real Projects", "বাস্তব প্রজেক্ট", "Published project gallery", "প্রকাশিত প্রজেক্টের ছবি");
export const BLOG_LINK = page("/blog", "Engineering Blog & Guides", "ইঞ্জিনিয়ারিং ব্লগ ও গাইড", "Cost, BNBC, soil and casting guides", "খরচ, মাটি পরীক্ষা ও ঢালাইয়ের গাইড");
export const FAQ_LINK = page("/faq", "FAQ", "সাধারণ জিজ্ঞাসা", "Common client questions", "ক্লায়েন্টদের সাধারণ প্রশ্ন");
export const APPROVAL_LINK = page("/approval-guide", "Plan Approval Guide", "প্ল্যান অনুমোদন গাইড", "Documents and submission steps", "কাগজপত্র ও জমা দেওয়ার ধাপ");
export const CONTACT_LINK = page("/contact", "Contact / Free Consultation", "যোগাযোগ / ফ্রি পরামর্শ", "Call or WhatsApp for free consultation", "ফ্রি পরামর্শের জন্য কল বা WhatsApp");
export const BN_HOME_LINK = page("/bn", "Bangla Service Pages", "বাংলা সেবা পেজ", "All Bangla guides in one place", "সব বাংলা গাইড এক জায়গায়");

function serviceBySlug(slug: string): InternalLinkItem {
  return (
    SERVICE_LINKS_EN.find((item) => item.href === `/services/${slug}`) ??
    SERVICE_LINKS_EN[0]
  );
}

/** Service link in the right language/route for a locale. */
function serviceFor(slug: string, locale: "en" | "bn"): InternalLinkItem {
  const item = serviceBySlug(slug);
  if (locale === "en") return item;
  return bnPage(slug, item.labelBn ?? item.label, item.descBn);
}

function calculatorByHref(href: string): InternalLinkItem {
  return CALCULATOR_LINKS.find((item) => item.href === href) ?? CALCULATOR_LINKS[0];
}

/** Published blog posts: English anchor + Bangla anchor per post. */
const BLOG_CATALOG: Record<string, { en: string; bn: string }> = {
  "mamun-vai-residence-gazipur-g2-complete-building-design": {
    en: "Mamun Vai Residence, Gazipur (G+2) — Complete Building Design",
    bn: "মামুন ভাই রেসিডেন্স, গাজীপুর (G+2) — সম্পূর্ণ বিল্ডিং ডিজাইন",
  },
  "bari-banate-koto-taka-lagbe": {
    en: "How much does it cost to build a house?",
    bn: "বাড়ি বানাতে কত টাকা লাগবে — হিসাবের নিয়ম",
  },
  "3-tala-bari-banate-koto-taka": {
    en: "Cost of building a 3 storey house",
    bn: "৩ তলা বাড়ি বানাতে কত টাকা লাগতে পারে",
  },
  "probashi-bari-design-estimate": {
    en: "Design & estimate before building from abroad",
    bn: "বিদেশে বসে দেশে বাড়ি বানানোর আগে ডিজাইন ও হিসাব",
  },
  "rajuk-plan-joma-kagojpotro": {
    en: "Documents needed for RAJUK plan submission",
    bn: "RAJUK-এ প্ল্যান জমা দিতে কী কী কাগজ লাগে",
  },
  "3-katha-jomite-barir-naksha": {
    en: "House plan rules for a 3 katha plot",
    bn: "৩ কাঠা জমিতে বাড়ির নকশা করার নিয়ম",
  },
  "chhoto-jomite-bari-design": {
    en: "Light and air in a small-plot house design",
    bn: "ছোট জমিতে আলো-বাতাস রেখে বাড়ির ডিজাইন",
  },
  "duplex-bari-design-khoroch": {
    en: "Where duplex house design cost increases",
    bn: "ডুপ্লেক্স বাড়ির ডিজাইনে খরচ কোথায় বাড়ে",
  },
  "gramer-bari-banano-siddhanto": {
    en: "7 decisions before building a village house",
    bn: "গ্রামের বাড়ি বানানোর আগে ৭টা সিদ্ধান্ত",
  },
  "rod-cementer-hisab": {
    en: "How to calculate rod and cement",
    bn: "রড সিমেন্টের হিসাব কীভাবে করবেন",
  },
  "mati-porikkha-foundation-jhunki": {
    en: "Foundation risk without a soil test",
    bn: "মাটি পরীক্ষা না করলে ফাউন্ডেশনে কী ঝুঁকি",
  },
  "chhad-dhalai-todarki": {
    en: "What to supervise on roof casting day",
    bn: "ছাদ ঢালাইয়ের দিন কী কী তদারকি করবেন",
  },
  "pourashava-bari-plan-joma": {
    en: "Municipality house plan submission rules",
    bn: "পৌরসভায় বাড়ির প্ল্যান জমা দেওয়ার নিয়ম",
  },
  "why-hire-civil-engineer": {
    en: "Why take advice from an experienced civil engineer?",
    bn: "অভিজ্ঞ সিভিল ইঞ্জিনিয়ারের পরামর্শ কেন জরুরি?",
  },
  "soil-test-importance-foundation": {
    en: "Why soil test is mandatory before foundation",
    bn: "মাটি পরীক্ষা কেন বাধ্যতামূলক?",
  },
  "roof-casting-mistakes-prevention": {
    en: "5 serious mistakes during roof casting",
    bn: "ছাদ ঢালাইয়ের সময় ৫টি মারাত্মক ভুল",
  },
  "construction-cost-per-sqft-guide": {
    en: "Construction cost per square foot guide",
    bn: "প্রতি স্কয়ার ফুট নির্মাণ খরচ ও বাজেট গাইড",
  },
  "plan-passing-guidelines-documents": {
    en: "Plan passing guidelines and documents",
    bn: "প্ল্যান পাসের সম্পূর্ণ নির্দেশিকা ও কাগজপত্র",
  },
  "bnbc-2020-earthquake-resilient-building": {
    en: "BNBC 2020 and earthquake-resilient buildings",
    bn: "BNBC 2020 ও ভূমিকম্প সহনশীল ভবন",
  },
};

export function blogLink(slug: string): InternalLinkItem {
  const entry = BLOG_CATALOG[slug];
  return {
    href: `/blog/${slug}`,
    label: entry?.en ?? "Engineering guide",
    labelBn: entry?.bn ?? "ইঞ্জিনিয়ারিং গাইড",
  };
}

/** Bangla-language blog posts (anchor/section language follows the post). */
const BANGLA_BLOG_SLUGS = new Set([
  "bari-banate-koto-taka-lagbe",
  "3-tala-bari-banate-koto-taka",
  "probashi-bari-design-estimate",
  "rajuk-plan-joma-kagojpotro",
  "3-katha-jomite-barir-naksha",
  "chhoto-jomite-bari-design",
  "duplex-bari-design-khoroch",
  "gramer-bari-banano-siddhanto",
  "rod-cementer-hisab",
  "mati-porikkha-foundation-jhunki",
  "chhad-dhalai-todarki",
  "pourashava-bari-plan-joma",
]);

export function blogLocale(slug: string): "en" | "bn" {
  return BANGLA_BLOG_SLUGS.has(slug) ? "bn" : "en";
}

/**
 * Topic-specific links for a blog post: related service(s), calculator
 * and guide. Template-level mapping so every current and future post
 * gets sensible links by slug, with category fallback.
 */
const BLOG_TOPIC_LINKS: Record<string, { services: string[]; calculators: string[]; extra?: InternalLinkItem[] }> = {
  "bari-banate-koto-taka-lagbe": { services: ["boq-estimation"], calculators: ["/cost-estimator", "/rod-cement-calculator"] },
  "3-tala-bari-banate-koto-taka": { services: ["3-storey-house-cost", "boq-estimation"], calculators: ["/cost-estimator"] },
  "probashi-bari-design-estimate": { services: ["nrb-house-design", "complete-building-design"], calculators: ["/cost-estimator"], extra: [PORTFOLIO_LINK] },
  "rajuk-plan-joma-kagojpotro": { services: ["plan-preparation-submission-support"], calculators: ["/far-calculator"], extra: [APPROVAL_LINK] },
  "3-katha-jomite-barir-naksha": { services: ["3-katha-house-design", "house-plan-design"], calculators: ["/far-calculator"] },
  "chhoto-jomite-bari-design": { services: ["small-plot-house-design", "house-plan-design"], calculators: ["/far-calculator"] },
  "duplex-bari-design-khoroch": { services: ["duplex-house-design", "3d-design"], calculators: ["/cost-estimator"] },
  "gramer-bari-banano-siddhanto": { services: ["village-house-design", "house-plan-design"], calculators: [], extra: [blogLink("mati-porikkha-foundation-jhunki")] },
  "rod-cementer-hisab": { services: ["boq-estimation", "structural-design"], calculators: ["/rod-cement-calculator"] },
  "mati-porikkha-foundation-jhunki": { services: ["soil-test-survey", "structural-design"], calculators: [] },
  "chhad-dhalai-todarki": { services: ["site-supervision", "structural-design"], calculators: ["/rod-cement-calculator"] },
  "pourashava-bari-plan-joma": { services: ["plan-preparation-submission-support", "house-plan-design"], calculators: [], extra: [APPROVAL_LINK] },
  "mamun-vai-residence-gazipur-g2-complete-building-design": {
    services: ["complete-building-design", "3d-design"],
    calculators: [],
    extra: [
      page("/portfolio/mamun-vai-residence-gazipur-g2", "Mamun Vai Residence project page", "মামুন ভাই রেসিডেন্স প্রজেক্ট পেজ"),
      PORTFOLIO_LINK,
    ],
  },
  "why-hire-civil-engineer": { services: ["complete-building-design", "structural-design"], calculators: [], extra: [PORTFOLIO_LINK] },
  "soil-test-importance-foundation": { services: ["soil-test-survey", "structural-design"], calculators: [] },
  "roof-casting-mistakes-prevention": { services: ["site-supervision"], calculators: ["/rod-cement-calculator"] },
  "construction-cost-per-sqft-guide": { services: ["boq-estimation", "2-storey-house-cost"], calculators: ["/cost-estimator"] },
  "plan-passing-guidelines-documents": { services: ["plan-preparation-submission-support"], calculators: ["/far-calculator"], extra: [APPROVAL_LINK] },
  "bnbc-2020-earthquake-resilient-building": { services: ["structural-design", "complete-building-design"], calculators: [] },
};

export function blogTopicLinks(slug: string, category?: string): InternalLinkItem[] {
  const locale = blogLocale(slug);
  const mapped = BLOG_TOPIC_LINKS[slug];
  if (mapped) {
    return [
      ...mapped.services.map((s) => serviceFor(s, locale)),
      ...mapped.calculators.map(calculatorByHref),
      ...(mapped.extra ?? []),
      FAQ_LINK,
    ];
  }
  // Future posts: safe fallback by category keywords.
  const cat = (category ?? "").toLowerCase();
  if (/cost|estimat|boq|budget/.test(cat))
    return [serviceFor("boq-estimation", locale), calculatorByHref("/cost-estimator"), FAQ_LINK];
  if (/soil|foundation/.test(cat))
    return [serviceFor("soil-test-survey", locale), serviceFor("structural-design", locale), FAQ_LINK];
  if (/casting|supervision|site/.test(cat))
    return [serviceFor("site-supervision", locale), calculatorByHref("/rod-cement-calculator"), FAQ_LINK];
  if (/legal|approval|plan/.test(cat))
    return [serviceFor("plan-preparation-submission-support", locale), APPROVAL_LINK, FAQ_LINK];
  if (/structural|safety|earthquake/.test(cat))
    return [serviceFor("structural-design", locale), serviceFor("complete-building-design", locale), FAQ_LINK];
  return [serviceFor("house-plan-design", locale), PORTFOLIO_LINK, FAQ_LINK];
}

/**
 * Extra links for a service/Bangla landing beyond its related-services
 * cards: related blog guide(s), calculator, portfolio, FAQ/approval.
 */
const LANDING_EXTRA: Record<string, { blogs: { en: string; bn: string }; calculators: string[] }> = {
  "house-plan-design": { blogs: { en: "why-hire-civil-engineer", bn: "3-katha-jomite-barir-naksha" }, calculators: ["/far-calculator"] },
  "complete-building-design": { blogs: { en: "mamun-vai-residence-gazipur-g2-complete-building-design", bn: "probashi-bari-design-estimate" }, calculators: ["/cost-estimator"] },
  "3d-design": { blogs: { en: "mamun-vai-residence-gazipur-g2-complete-building-design", bn: "duplex-bari-design-khoroch" }, calculators: [] },
  "structural-design": { blogs: { en: "bnbc-2020-earthquake-resilient-building", bn: "mati-porikkha-foundation-jhunki" }, calculators: ["/rod-cement-calculator"] },
  "boq-estimation": { blogs: { en: "construction-cost-per-sqft-guide", bn: "bari-banate-koto-taka-lagbe" }, calculators: ["/cost-estimator", "/rod-cement-calculator"] },
  "soil-test-survey": { blogs: { en: "soil-test-importance-foundation", bn: "mati-porikkha-foundation-jhunki" }, calculators: [] },
  "plan-preparation-submission-support": { blogs: { en: "plan-passing-guidelines-documents", bn: "rajuk-plan-joma-kagojpotro" }, calculators: ["/far-calculator"] },
  "site-supervision": { blogs: { en: "roof-casting-mistakes-prevention", bn: "chhad-dhalai-todarki" }, calculators: ["/rod-cement-calculator"] },
  "3-katha-house-design": { blogs: { en: "why-hire-civil-engineer", bn: "3-katha-jomite-barir-naksha" }, calculators: ["/far-calculator"] },
  "small-plot-house-design": { blogs: { en: "why-hire-civil-engineer", bn: "chhoto-jomite-bari-design" }, calculators: ["/far-calculator"] },
  "village-house-design": { blogs: { en: "why-hire-civil-engineer", bn: "gramer-bari-banano-siddhanto" }, calculators: ["/cost-estimator"] },
  "2-storey-house-cost": { blogs: { en: "construction-cost-per-sqft-guide", bn: "bari-banate-koto-taka-lagbe" }, calculators: ["/cost-estimator"] },
  "3-storey-house-cost": { blogs: { en: "construction-cost-per-sqft-guide", bn: "3-tala-bari-banate-koto-taka" }, calculators: ["/cost-estimator"] },
  "mosque-design": { blogs: { en: "why-hire-civil-engineer", bn: "gramer-bari-banano-siddhanto" }, calculators: [] },
  "nrb-house-design": { blogs: { en: "mamun-vai-residence-gazipur-g2-complete-building-design", bn: "probashi-bari-design-estimate" }, calculators: ["/cost-estimator"] },
  "duplex-house-design": { blogs: { en: "mamun-vai-residence-gazipur-g2-complete-building-design", bn: "duplex-bari-design-khoroch" }, calculators: ["/cost-estimator"] },
};

export function landingExtraLinks(slug: string, locale: "en" | "bn"): InternalLinkItem[] {
  const mapped = LANDING_EXTRA[slug];
  const links: InternalLinkItem[] = [];
  if (mapped) {
    links.push(blogLink(mapped.blogs[locale]));
    links.push(...mapped.calculators.map(calculatorByHref));
  }
  links.push(PORTFOLIO_LINK, FAQ_LINK);
  if (slug === "plan-preparation-submission-support") links.push(APPROVAL_LINK);
  return links;
}

export const HOME_EXPLORE_LINKS: InternalLinkItem[] = [
  serviceBySlug("house-plan-design"),
  serviceBySlug("nrb-house-design"),
  serviceBySlug("duplex-house-design"),
  BN_HOME_LINK,
  ...CALCULATOR_LINKS,
  PORTFOLIO_LINK,
  BLOG_LINK,
  APPROVAL_LINK,
  FAQ_LINK,
];

export const PROJECT_LINKS: InternalLinkItem[] = [
  serviceBySlug("complete-building-design"),
  serviceBySlug("house-plan-design"),
  serviceBySlug("3d-design"),
  serviceBySlug("nrb-house-design"),
  ...CALCULATOR_LINKS,
  BLOG_LINK,
  CONTACT_LINK,
];

export const BLOG_LINKS: InternalLinkItem[] = [
  serviceBySlug("boq-estimation"),
  serviceBySlug("house-plan-design"),
  serviceBySlug("plan-preparation-submission-support"),
  serviceBySlug("soil-test-survey"),
  ...CALCULATOR_LINKS,
  PORTFOLIO_LINK,
  BN_HOME_LINK,
  FAQ_LINK,
];

/** Bangla blog highlights for the /bn home. */
export const BN_BLOG_LINKS: InternalLinkItem[] = [
  blogLink("bari-banate-koto-taka-lagbe"),
  blogLink("3-katha-jomite-barir-naksha"),
  blogLink("probashi-bari-design-estimate"),
  blogLink("rajuk-plan-joma-kagojpotro"),
  blogLink("mati-porikkha-foundation-jhunki"),
  blogLink("rod-cementer-hisab"),
  ...CALCULATOR_LINKS,
];

export const FAQ_LINKS: InternalLinkItem[] = [
  serviceBySlug("house-plan-design"),
  serviceBySlug("boq-estimation"),
  serviceBySlug("plan-preparation-submission-support"),
  APPROVAL_LINK,
  ...CALCULATOR_LINKS,
  page("/sketch-upload", "Send Your Sketch", "আপনার স্কেচ পাঠান"),
  CONTACT_LINK,
];

/** Helpful public pages only — no portal/pay/login links. */
export const CLIENT_HELP_LINKS: InternalLinkItem[] = [
  FAQ_LINK,
  APPROVAL_LINK,
  page("/track-plan", "Track Your Plan", "প্ল্যান ট্র্যাক করুন", "Check plan status", "প্ল্যানের অবস্থা দেখুন"),
  page("/verify", "Verify Document", "ডকুমেন্ট যাচাই", "Check a document or file ID", "ডকুমেন্ট বা ফাইল আইডি যাচাই করুন"),
  page("/sketch-upload", "Send Your Sketch", "আপনার স্কেচ পাঠান", "Upload plot sketch for review", "জমির স্কেচ আপলোড করুন"),
  page("/work-order", "Work Order", "ওয়ার্ক অর্ডার", "Request a work order", "ওয়ার্ক অর্ডারের অনুরোধ করুন"),
  CONTACT_LINK,
];

export const ABOUT_LINKS: InternalLinkItem[] = [
  page("/services", "All Services", "সব সেবা"),
  serviceBySlug("nrb-house-design"),
  PORTFOLIO_LINK,
  page("/team", "Our Team", "আমাদের টিম"),
  BLOG_LINK,
  BN_HOME_LINK,
  ...CALCULATOR_LINKS,
  page("/book-appointment", "Book Free Consultation", "ফ্রি পরামর্শ বুক করুন"),
];

export const SERVICES_INDEX_LINKS: InternalLinkItem[] = [
  ...SERVICE_LINKS_EN.slice(0, 8),
  ...CALCULATOR_LINKS,
  PORTFOLIO_LINK,
  BLOG_LINK,
  FAQ_LINK,
];
