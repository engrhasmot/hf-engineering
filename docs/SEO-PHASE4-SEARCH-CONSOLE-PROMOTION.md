# HF Engineering — SEO Phase 4: Search Console + Promotion (no domain)

Site: https://hf-engineering.vercel.app · Goal: new clients from search.
Target: সারা বাংলাদেশ (সব বিভাগ/জেলা) + প্রবাসী বাংলাদেশি (NRB).
Savar/Dhaka/Gazipur শুধু উদাহরণ/project location — service area সীমা নয়।
Rules: nothing removed, no domain purchase, address only in hidden Organization
schema (never visible), no false specialist/guaranteed-approval claims, all
service fees contractual, real projects/stats only.
Contact: WhatsApp 01778-506500 · Call 01631-186218.

## 1. Google Search Console (URL-prefix, domain ছাড়াই)

1. https://search.google.com/search-console — Google account দিয়ে login.
2. Add property → **URL prefix** → `https://hf-engineering.vercel.app`
3. Verification method: **HTML tag**. Google যে `content="..."` code দেবে,
   সেটা Vercel project → Settings → Environment Variables-এ বসাতে হবে:
   - `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=<code>`
   - (Optional Bing) `NEXT_PUBLIC_BING_SITE_VERIFICATION=<code>`
   Code-এ support আছে; env set করে redeploy হলেই meta tag আসবে।
   Code chat-এ পাঠানো যাবে না — সরাসরি Vercel-এ বসাতে হবে।
4. Verify হয়ে গেলে: Sitemaps → `sitemap.xml` submit.
5. URL Inspection দিয়ে আগে এই page গুলো Request Indexing:
   `/`, `/services/house-plan-design`, `/services/boq-estimation`,
   `/cost-estimator`, `/bn/boq-estimation`, `/bn/house-plan-design`,
   প্রতিটা published `/portfolio/<slug>`.
6. প্রতি সপ্তাহে Performance → Queries দেখা: বাড়ি বানাতে কত টাকা লাগবে,
   বাড়ির নকশা, barir naksha, house plan design bangladesh, rajuk plan,
   মাটি পরীক্ষা, বাড়ির 3D ডিজাইন, boq estimation.
   Impression আছে click কম → title/description ঠিক করা.
   Query আছে page নেই → নতুন page/blog যোগ করা (add-only).

## 2. Bing Webmaster Tools

https://www.bing.com/webmasters — Search Console থেকে import করা যায়,
অথবা meta tag env `NEXT_PUBLIC_BING_SITE_VERIFICATION` দিয়ে verify.
তারপর একই `sitemap.xml` submit.

## 3. Promotion checklist (external post owner নিজে করবে)

- [ ] Facebook page-এ site link + প্রতিটা নতুন project page share
      (caption-এ project এলাকা + ধরন, যেমন "G+2 House Design, Gazipur";
      fixed price/guaranteed approval লেখা যাবে না)
- [ ] WhatsApp Business catalog-এ service অনুযায়ী site page link
      (House Plan, BOQ, 3D Design, Soil Test, Plan Submission Support)
- [ ] YouTube থাকলে video description-এ related service/blog page link
- [ ] Google Business Profile: address/verification লাগে — visible site-এ
      address না দেখানোর rule-এর সঙ্গে মিলিয়ে owner decision ছাড়া নয়
- [ ] Directory listing: শুধু যেখানে address বাধ্যতামূলক নয়
- [ ] প্রতি মাসে ২–৪টা blog (Bangla title হলে slug English kebab),
      শেষে related service link + WhatsApp CTA
- [ ] নতুন real project publish হলেই portfolio page link share;
      fake project/review/rating কখনো নয়

## 4. Lead tracking

শুধু traffic নয় — কোন page থেকে WhatsApp/call lead এলো note রাখা.
প্রথম লক্ষ্য: index + impression → click → WhatsApp lead.
Ranking guarantee কেউ দিতে পারে না.
