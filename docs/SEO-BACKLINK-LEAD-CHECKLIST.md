# SEO Backlink & Lead Checklist — HF Design & Engineering Solutions

Internal working checklist only. Nothing in this file authorises posting
anywhere automatically: every external post/profile edit is done manually
by the owner, one at a time, with real information only.

Site: https://hf-engineering.vercel.app (no custom domain yet — do not
publish or link an unregistered domain/email anywhere).
WhatsApp: **01778-506500** · Call: **01631-186218** (manual bKash/Nagad
for contractual fees, arranged after scope is agreed).

## Standing rules (apply to every item below)

- [ ] No office/address on any visible profile or post. Contact numbers
      only. (The Organization schema address on the site stays as-is;
      do not copy it into visible listings.)
- [ ] No "Online Service" label, no specialist / guaranteed-approval /
      trusted-firm claims. Plan work is "preparation & submission
      support"; approval is decided by the authority.
- [ ] No fixed pricing anywhere. Always "Fee: Contractual — agreed
      before work begins, advance to start, no hidden charges."
      Cost figures are estimates, never quotations.
- [ ] Real data only: real projects, real photos, real counts from the
      database. No demo/mock/stock content, no invented reviews.
- [ ] Audience: whole Bangladesh + expatriate Bangladeshis (NRB /
      প্রবাসী). Dhaka/Savar/Gazipur may appear only as example project
      locations, never as the service boundary.
- [ ] 10+ years real work experience may be stated. Do not lead with
      "Diploma Engineer (Civil)" in headlines; role is Founder.
- [ ] Every shared link carries UTM tags (see Lead tracking) so the
      resulting WhatsApp lead shows where it came from.

## 1. Search presence (do first, free)

- [ ] Google Search Console: verify the Vercel domain, submit
      `https://hf-engineering.vercel.app/sitemap.xml`, request indexing
      for Home, /services, /bn, /portfolio and each new landing
      (/services/3-katha-house-design, small-plot, village,
      2-storey-house-cost, 3-storey-house-cost, mosque-design,
      nrb-house-design, duplex-house-design + their /bn versions,
      /far-calculator, /rod-cement-calculator).
- [ ] Bing Webmaster Tools: import from Search Console, submit sitemap.
- [ ] Check `/llms.txt` and `/robots.txt` open correctly after deploy.
- [ ] Monthly: Search Console → Performance; note queries with
      impressions but low clicks (title/description fix candidates) and
      pages with no impressions after 60 days (internal-link fix).

## 2. Google Business Profile (manual, owner only)

- [ ] Create/claim profile as a service-area business (no visible
      address; hide address, set service area to Bangladesh districts
      actually served for design delivery).
- [ ] Category: building design / engineering consultant type category
      that matches real work; no specialist wording.
- [ ] Phone: call 01631-186218; WhatsApp 01778-506500 in description.
- [ ] Website link with UTM:
      `https://hf-engineering.vercel.app/?utm_source=google&utm_medium=gbp&utm_campaign=profile`
- [ ] Photos: real project photos only (same set as portfolio).
- [ ] Posts: reuse real portfolio/blog items, one link each with
      `utm_source=google&utm_medium=gbp&utm_campaign=<post-name>`.
- [ ] Ask real clients for reviews after completed work; reply to every
      review. Never buy or invent reviews.

## 3. Facebook (existing page)

- [ ] Page About: Bangladesh-wide + NRB wording, WhatsApp/call numbers,
      Fee: Contractual, no address, no fixed price.
- [ ] Pin one post: how NRB clients build from abroad (plot measurement
      on WhatsApp → design → revisions → PDF delivery), link to
      `/services/nrb-house-design` with
      `utm_source=facebook&utm_medium=post&utm_campaign=nrb-pin`.
- [ ] Each real project post links to its own `/portfolio/<slug>` page
      with `utm_source=facebook&utm_medium=post&utm_campaign=<slug>`.
- [ ] Blog/guide posts link to the matching landing (e.g. rod-cement
      guide → `/rod-cement-calculator`), same UTM pattern.
- [ ] Relevant groups: answer questions helpfully first; link only when
      it directly answers, no spam, follow each group's rules.

## 4. YouTube / video (when videos exist)

- [ ] Channel About: same wording rules as Facebook.
- [ ] Every video description: one site link with
      `utm_source=youtube&utm_medium=video&utm_campaign=<video-name>`,
      WhatsApp 01778-506500, Fee: Contractual.
- [ ] Topics that match search intent: 3 katha house design, duplex
      design, 2/3 storey cost explanation (estimate only), village
      house, mosque design, NRB building from abroad.

## 5. Directories & listings (manual, quality over quantity)

Only list where the listing is free, relevant to Bangladesh building/
engineering, and allows hiding the address. Skip anything that demands
a visible address, fixed price, or paid "guaranteed leads".

- [ ] Bangladesh business directories that allow service-area listings.
- [ ] Engineering/architecture professional directories with a real
      profile (Founder role; do not lead with diploma wording).
- [ ] Each listing: same name "HF Design & Engineering Solutions",
      same two numbers, website link with
      `utm_source=directory&utm_medium=listing&utm_campaign=<site-name>`.
- [ ] Record every live listing URL in the table at the bottom.

## 6. Content that earns links (on-site first)

- [ ] One guide per calculator: how FAR affects floors on a small plot;
      rod/cement quantity basics. Link guide ↔ calculator ↔ landing.
- [ ] Cost guides for 2-storey / 3-storey / village house: explain what
      drives cost, give estimate ranges only, end with BOQ + WhatsApp.
- [ ] NRB guide: documents to send, family coordination, payment steps
      (manual bKash/Nagad after agreement), delivery format.
- [ ] Mosque design guide: hall, stair, future floors, committee
      decision checklist.
- [ ] Every new published portfolio project: check title/location/
      category/tags are filled — the project page, Home Latest
      Projects and sitemap update from the same record.

## 7. Lead tracking (already wired on the site)

How it works now:

- WhatsApp buttons on Home, Footer, Bangla index and each portfolio
  project append `[Source: ...]` to the prefilled message
  (e.g. `[Source: Portfolio - <project-slug>]`).
- The floating WhatsApp button appends the first-touch UTM labels when
  the visitor arrived with them
  (`[Source: facebook / post / nrb-pin]`), otherwise the page path.
- CTAs also carry `data-lead-source` / `data-lead-channel` attributes
  for future analytics wiring.

Owner routine:

- [ ] When a WhatsApp lead arrives, note the `[Source: ...]` tag in the
      inquiry record (or a simple sheet: date, name, source, service,
      outcome). No tag = direct/unknown.
- [ ] Weekly: count leads by source. Double down on the source that
      brings real plot owners; stop spending time on sources with
      clicks but no leads after a fair trial (4–6 weeks).
- [ ] UTM naming: lowercase, hyphens, short —
      `utm_source` = where (facebook/google/youtube/directory/leaflet),
      `utm_medium` = type (post/gbp/video/listing/qr),
      `utm_campaign` = which item (slug or short name).
- [ ] Leaflet/QR (if printed): QR to
      `https://hf-engineering.vercel.app/bn?utm_source=leaflet&utm_medium=qr&utm_campaign=<area-month>`.

## 8. Monthly 30-minute review

- [ ] Search Console: top queries/pages, new landings indexed?
- [ ] Leads by source (section 7 sheet): what produced inquiries?
- [ ] Portfolio: new real projects published with full fields?
- [ ] Broken links: click footer calculator/NRB/Bangla links + sitemap
      sample URLs on phone and PC.
- [ ] One improvement only per month (title fix, one guide, one
      listing) — finished beats started.

## Live listings log (fill manually)

| Date | Where | URL | UTM campaign | Notes |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |
