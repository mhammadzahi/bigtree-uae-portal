# bigtree.ae technical SEO, schema and tracking audit (2027-01-01)

Sections 1–8 are the Phase 1 audit (read only). Sections 9–13 record what was changed in Phases 2–6 and how it was verified. Each finding is labelled with its source.

- **GSC = real**: Google Search Console data for `sc-domain:bigtree.ae`.
- **Semrush = estimate**: third-party crawl and ranking estimates.
- **Inference**: my own reading of the code, the built HTML or the live site.

Severity scale: **High** (hurts indexing or data now), **Medium** (wrong or missing signal), **Low** (tidy-up), **OK** (already correct: don't redo).

## 1. Repo and deploy state (inference)

| Item                       | Finding                                                                                                                                                                                                                                                                                                            | Severity                                                 |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------- |
| Versions                   | Next.js 16.4.6 (App Router, Turbopack, `cacheComponents`, `trailingSlash`), React 19.3.0, TypeScript strict, Tailwind 4.3.3, Zod 4, Vitest 4.                                                                                                                                                                      | OK                                                       |
| Routes                     | 23 indexable pages in English and 23 in Arabic (46 sitemap URLs): home, 5 hubs (commercial furniture, materials, collections, insights, CAD), estimator, contact, 3 sector pages, 8 collections, 4 insight articles. Plus `/contact/thank-you/` (noindex) and the 404 page.                                        | OK                                                       |
| Data sources               | Page copy in `src/config/*` and route folders. Catalogue links point to bigtree-group.com. There is no database and no product data at run time.                                                                                                                                                                   | OK                                                       |
| SEO utilities              | `src/lib/seo.ts` (`pageMetadata`, canonical, hreflang, Open Graph, Twitter, robots), `src/lib/json-ld.tsx` (`JsonLd` with `<` escaping; Organization, WebSite, FAQPage, CollectionPage, Article), `src/components/breadcrumbs.tsx` (BreadcrumbList), `src/app/sitemap.ts`, `src/lib/last-modified.ts` (git dates). | OK: reuse them, don't rebuild                            |
| Git status                 | Clean working tree; `main` is level with `origin/main`.                                                                                                                                                                                                                                                            | OK                                                       |
| Committed but not deployed | None in the site code. A text snapshot of all 48 pages (title, description, canonical, H1, visible text, links) is identical between the local build of HEAD and https://bigtree.ae. The last commit (12b6e3e) adds only `SEO_ROOT_FILES.md`, `seo/gsc/` and an empty stray file `sssssssssssxx`.                  | Low: done (deleted in Phase 2: 0 bytes, nothing used it) |

## 2. Built HTML, every page type, English and Arabic (inference)

I checked all 46 sitemap URLs, plus the thank-you and 404 pages, in a production build (`SITE_ENV=production`). I compared them with the live site.

| Check                | Result                                                                                                                                                                                                                                                                                                                              | Severity            |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- |
| `<html lang dir>`    | `en` / `ar` + `rtl` on every page. The Arabic 404 (`/ar/unknown/`) renders the shared bilingual 404 with `lang="en"`.                                                                                                                                                                                                               | OK; Low for the 404 |
| Title                | Unique, 29–60 characters, every one ends in " \| BigTree UAE".                                                                                                                                                                                                                                                                      | OK: keep            |
| Meta description     | Unique, 117–160 characters.                                                                                                                                                                                                                                                                                                         | OK                  |
| Canonical            | Self-referencing absolute URL with a trailing slash on all 46 pages. None on thank-you or the 404, which are noindex.                                                                                                                                                                                                               | OK                  |
| hreflang             | `en-AE`, `ar-AE` and `x-default` (English) on all 46 pages, all reciprocal and equal to the canonicals.                                                                                                                                                                                                                             | OK                  |
| Robots               | `index, follow` on the 46 pages. Thank-you: `noindex, nofollow` and `Cache-Control: no-store`. 404: two robots tags (`noindex` from Next.js and `noindex, follow` from the page). **Intentional**: the page tag overrides the layout\'s production `index, follow` (see `not-found-view.tsx`), and Google applies the stricter tag. | OK: keep            |
| `metadataBase`       | Set to https://bigtree.ae in the English, Arabic and global-not-found layouts.                                                                                                                                                                                                                                                      | OK                  |
| Open Graph / Twitter | On every indexable page: `og:title`, `og:description`, `og:url` = canonical, `og:type`, `og:locale` plus alternate, `og:site_name` "BigTree UAE", a 1200×630 `og:image` with a localised alt; `summary_large_image`. No `twitter:site`, because there's no confirmed X account (correct: don't invent one).                         | OK                  |
| H1                   | Exactly one on every page.                                                                                                                                                                                                                                                                                                          | OK                  |
| Image alt            | 0 images without `alt` and 0 with empty `alt` across all pages.                                                                                                                                                                                                                                                                     | OK                  |
| Markdown alternate   | `<link rel="alternate" type="text/markdown">` on every indexable page.                                                                                                                                                                                                                                                              | OK                  |

### JSON-LD found

| Page type                          | Nodes                                                                                                            | Notes                                                                                                                                                                                   |
| ---------------------------------- | ---------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Every page                         | Organization `https://bigtree.ae/#organization` + WebSite `https://bigtree.ae/#website`                          | See issues S1–S3                                                                                                                                                                        |
| Home                               | + FAQPage                                                                                                        | Matches the visible FAQ (both come from the same data)                                                                                                                                  |
| Hubs, sector pages and collections | + CollectionPage (`#webpage`, ItemList of the visible links), BreadcrumbList, FAQPage where a visible FAQ exists | OK                                                                                                                                                                                      |
| Insight articles                   | + Article, BreadcrumbList, FAQPage                                                                               | Article: real headline, description, published date, `dateModified` from git (it matches the visible "Updated" date), `author` and `publisher` = the Organization (no invented person). |
| CAD, estimator, contact            | + BreadcrumbList (+ FAQPage on CAD)                                                                              | No WebPage node (optional)                                                                                                                                                              |
| Thank-you, 404                     | Organization + WebSite only                                                                                      | OK                                                                                                                                                                                      |

- No duplicate `@id` on any page. Every `@id` reference resolves within the page.
- There are no Product, Offer, AggregateRating or Review nodes: correct.
- There are no individual product pages in this repo (collections show 6 samples that link to bigtree-group.com), so **Product schema is not applicable**.

### Structured-data issues

| #   | Issue                                                               | Evidence                                                                                                                                                                                                                                                                                                    | Severity | Fix                                                                                                                                                                                                                                                 |
| --- | ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| S1  | Company entity is split from the main site                          | bigtree.ae uses `@id` `https://bigtree.ae/#organization` with `url` https://bigtree.ae and logo `https://bigtree.ae/images/bigtree-logo.png`. bigtree-group.com uses `https://bigtree-group.com/#organization` (see section 7). Google sees two organizations.                                              | Medium   | Reuse `https://bigtree-group.com/#organization` with the main site's name, url and logo; add legalName, telephone, email, address and sameAs (profiles linked in the footer). Remove bigtree-group.com from `sameAs`, because it becomes the `url`. |
| S2  | Conflicting facts if the `@id` is shared as-is                      | Main site: `alternateName` "BigTree"; `areaServed` and `contactPoint.areaServed` list 12 countries (the GCC + Egypt, Jordan, Iraq, South Africa, Kenya, Tanzania); a different `description`. bigtree.ae: `alternateName` "BigTree UAE", GCC only (confirmed 2026-12-05 in `site.ts`), its own description. | Medium   | On bigtree.ae emit only identity facts (name, alternateName "BigTree", legalName, url, logo, telephone, email, address, sameAs). Drop Organization-level `areaServed`, `description` and the `contactPoint` area list. Open question Q2.            |
| S3  | WebSite `url` and `publisher`                                       | `url` is `https://bigtree.ae` (no slash; the canonical home is `https://bigtree.ae/`). `publisher` points to the bigtree.ae organization `@id`. `inLanguage` is `["en-AE","ar-AE"]`, correct for a bilingual site (each page's own node carries its single language).                                       | Low      | `url` → `https://bigtree.ae/`; `publisher` → `https://bigtree-group.com/#organization`. Keep name "BigTree UAE" and `inLanguage`.                                                                                                                   |
| S4  | Article `image`                                                     | One image per article. Two are under 1200 px wide (upholstery guide 1000×750, outdoor guide 1122×1402). Google recommends images at least 1200 px wide, in several aspect ratios.                                                                                                                           | Low      | Add the article's existing 1200×630 share image as a second `image`. No visible change.                                                                                                                                                             |
| S5  | BreadcrumbList has no `@id` and isn't referenced from its page node | Valid as is: Google already detects Breadcrumbs on 43 URLs with 0 errors (GSC, section 4).                                                                                                                                                                                                                  | Low      | Skip: no gain.                                                                                                                                                                                                                                      |

## 3. Sitemap and robots (inference)

| Check                   | Result                                                                                                                                                                                                                        | Severity |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| URLs                    | 46: only canonical, indexable, 200-status URLs. No thank-you page, `.md` files, `/api/`, or parameters.                                                                                                                       | OK       |
| hreflang in the sitemap | `xhtml:link` en-AE / ar-AE / x-default on every URL, matching the HTML.                                                                                                                                                       | OK       |
| lastmod                 | Real git commit dates from `src/lib/last-modified.ts`. The live values match the last commit that changed each page (for example, the leather guide and the three sector pages are 2026-12-29T14:58:02Z, the 0870f28 commit). | OK       |
| robots.txt              | Allows all crawlers, blocks `/admin/` (no such route; harmless) and `/api/`, lists the sitemap and mentions llms.txt.                                                                                                         | OK       |
| Redirects               | http and www 301 to https://bigtree.ae/ in one hop; a path without a trailing slash gives a 308 to the slash URL.                                                                                                             | OK       |

## 4. Google Search Console (GSC = real)

> **Follow-up:** `/collections/stlz-selection/` (EN) dropped to "Crawled - currently not indexed". Don't assume it needs new text: check GSC again around **2027-01-15** before deciding.

Full inspection: `seo/audit-2027-01/gsc-indexing-2027-01-01.csv` (46 sitemap URLs + `http://www.bigtree.ae/`, inspected 2027-01-01).

**Sitemaps**

| Sitemap                                  | Submitted  | Last read  | Errors / warnings | URLs                               |
| ---------------------------------------- | ---------- | ---------- | ----------------- | ---------------------------------- |
| https://bigtree.ae/sitemap.xml           | 2026-12-29 | 2026-12-31 | 0 / 0             | 46                                 |
| https://www.bigtree.ae/sitemap.xml (old) | 2026-12-09 | 2026-12-30 | 0 / 0             | 46 (now a 301 to the apex sitemap) |

**Indexing:** 45 of the 46 sitemap URLs are indexed. All 47 inspected URLs are allowed by robots.txt, fetched successfully and allowed to be indexed. No Google-selected canonical differs from the declared one, except on the www home page.

**Changes since `seo/gsc/indexing.csv` (2026-12-29)**

| URL                                                                                      | Change                                                                                                                                                   | Severity                                                 |
| ---------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| /collections/stlz-selection/                                                             | Indexed → **Crawled - currently not indexed** (last crawl still 2026-12-24, so it was dropped without a new crawl). The Arabic version is still indexed. | Medium: content quality signal; text is frozen → backlog |
| /ar/collections/kan-selection/                                                           | Discovered - currently not indexed → Indexed (crawled 2026-12-29)                                                                                        | OK                                                       |
| /insights/what-is-ffe/                                                                   | URL is unknown to Google → Indexed (crawled 2026-12-29)                                                                                                  | OK                                                       |
| /ar/insights/what-is-ffe/                                                                | Discovered - currently not indexed → Indexed (crawled 2026-12-29)                                                                                        | OK                                                       |
| /, /ar/, /materials/, /ar/collections/, /project-estimator/, /collections/kan-selection/ | Newer crawl date only (latest 2027-01-01)                                                                                                                | OK                                                       |

**www:** `http://www.bigtree.ae/` is still "Submitted and indexed", last crawled 2026-11-15, with Google's canonical set to itself (the declared one is `https://bigtree.ae/`). It already 301s to the apex in one hop, so it should merge at the next crawl. **Fix:** remove the old www sitemap in Search Console; optionally request indexing of `https://bigtree.ae/`. No code change. Severity Low.

**Rich results:** Google detects Breadcrumbs on 43 URLs, with 0 errors and 0 warnings. URL Inspection doesn't report Organization or FAQ, so this doesn't mean they're missing.

## 5. Semrush Site Audit (Semrush = estimate)

Latest audit: 2026-12-29, 46 pages, 0 errors, 126 warnings, 1 notice. Units used: 800 (balance 9,350 → 8,550).

| Issue                                | Count | Verdict                                                                                                                          |
| ------------------------------------ | ----- | -------------------------------------------------------------------------------------------------------------------------------- |
| Broken external links                | 84    | **False alarm.** All are `wa.me` WhatsApp links (two per page on 42 pages). WhatsApp blocks bots; the links work for people.     |
| Low text to HTML ratio               | 42    | **False alarm.** The Next.js page payload and JSON-LD inflate the HTML; it's not a ranking factor.                               |
| No HSTS on `https://www.bigtree.ae/` | 1     | **Real, minor.** The apex sends HSTS; the www redirect doesn't. Fix in nginx/Cloudflare, outside this repo: needs your approval. |
| Structured data items                | 0     | Semrush quirk: the markup is present in the HTML (section 2).                                                                    |

**Position tracking** (UAE, campaign language set to Arabic):

- "big tree": 48, on the www URL
- "big earth": 80, on /contact/
- "fabric and leather" and "leather for furniture": not in the top 100

Three of the four keywords are English: consider an English campaign (backlog).

## 6. Lead tracking (inference)

| Check                                       | Result                                                                                                                                                                                                                                                                                                                                                                          | Severity                       |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------ |
| dataLayer events in code                    | **None.** `src/components/analytics.tsx` loads GTM-M57WSFCT (production only) and Microsoft Clarity. No component pushes any event.                                                                                                                                                                                                                                             | High                           |
| GTM container (checked 2026-12-29, live v1) | Only the GA4 Google tag G-BCP3JD64FX with Enhanced Measurement. WhatsApp is counted only as a generic outbound `click`; `tel:` and `mailto:` links are not tracked; the contact form's automatic `form_submit` is unreliable. The estimator and CAD forms confirm inline, so no page view marks success.                                                                        | High                           |
| GA4 key events                              | Only the defaults (close_convert_lead, qualify_lead, purchase), none of which the site sends.                                                                                                                                                                                                                                                                                   | High                           |
| Success signals in code                     | Contact: the server action redirects to `/contact/thank-you/?ref=<ref>` only after the lead email is sent. The honeypot path redirects without `ref`. Estimator: `state.result.reference` is non-null only when the lead email was sent (null = fallback to WhatsApp). CAD: `state.reference` on success; the honeypot returns a reference too, but bots rarely run JavaScript. | OK: usable triggers            |
| Cookie consent                              | **None.** There's no consent banner or Consent Mode; GTM and Clarity load for every production visitor.                                                                                                                                                                                                                                                                         | Medium: business decision (Q4) |
| Link locations                              | WhatsApp, tel: and mailto: links sit in the header CTA, footer, contact page, CTA blocks, thank-you page, estimator result and the how-to-brief guide (EN and AR).                                                                                                                                                                                                              | n/a                            |

## 7. bigtree-group.com live JSON-LD (fetched 2027-01-01, exact values)

- **Organization `@id`:** `https://bigtree-group.com/#organization` (as expected)
- **name:** `BigTree Group`; **alternateName:** `BigTree`
- **url:** `https://bigtree-group.com/`
- **logo:** `{"@type":"ImageObject","url":"https://bigtree-group.com/wp-content/uploads/2025/10/alt-logo-1.png"}` (returns 200 image/png)
- **sameAs:**
  - `https://www.linkedin.com/company/bigtreegroup/`
  - `https://www.instagram.com/ilovebigtree`
  - `https://www.pinterest.com/BigTreenews/`
  - `https://www.facebook.com/BigTreeGroup`
- **Also set:**
  - telephone `+971-4-341-3334`
  - email `info@bigtree-group.com`
  - address "Single Business Tower, Office 2703A, 27th Floor, Sheikh Zayed Road, Business Bay", Dubai, AE
  - `areaServed` and `contactPoint.areaServed`: 12 countries
  - `contactPoint.hoursAvailable`: Monday–Friday 09:00–19:00
  - `knowsAbout`
  - `subOrganization`: OnlineStore "BigTree Shop"
  - no `legalName`
- **WebSite:** `https://bigtree-group.com/#website`, name "BigTree Group", publisher = the Organization.

## 8. Cross-domain topics (report only, no change)

Each page keeps its canonical on its own domain. There are no cross-domain canonicals, and none are recommended. The split follows the main-site audit's `topic-ownership.csv` (2026-12-31).

| Topic                                                                                           | bigtree.ae page                                                  | bigtree-group.com page                                         | Recommended owner                                                                                                                | SEO effect                                                                                                                                                                        |
| ----------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- | -------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Brand / company ("bigtree", "bigtree group")                                                    | Home, contact                                                    | Home, /company-profile/, /contact-us/                          | **Main site** (174 brand clicks vs 10 total on bigtree.ae, GSC)                                                                  | One shared Organization `@id` (fix S1) tells Google both sites are the same company, so the brand signals combine instead of competing.                                           |
| Collections (DK, STLZ, KAN, …)                                                                  | /collections/&lt;code&gt;/ (6 samples, project framing)          | /selection/&lt;code&gt;/ (full product list), /all-selections/ | **Main site** for the collection name and product codes; **bigtree.ae** for commercial-intent queries ("fabric wallpaper dubai") | Samples only, with no copied catalogue text, avoid duplicate content. STLZ EN being "crawled, not indexed" suggests Google already prefers the main site for the collection name. |
| Product categories ("cafe tables", "upholstery fabric")                                         | /materials/, /commercial-furniture/ and sector ranges (link out) | /product-category/…                                            | **Main site**                                                                                                                    | bigtree.ae hubs link to the categories and don't repeat them, so there's no cannibalisation.                                                                                      |
| Commercial / project furniture UAE ("hotel furniture supplier dubai", "restaurant seating uae") | 3 sector pages, /commercial-furniture/                           | none                                                           | **bigtree.ae**                                                                                                                   | No overlap. Main-site category pages could link here after the freeze (HANDOFF Q14).                                                                                              |
| Guides ("what is FF&E", "fabric and leather")                                                   | /insights/…                                                      | /resources/ (downloads), /product-care/ (care instructions)    | **bigtree.ae** for guides; **main site** for care instructions                                                                   | The leather guide says "follow the supplier's care instructions": linking to /product-care/ would serve readers. It's an internal-link change → backlog.                          |
| Contact / quotation                                                                             | /contact/, estimator                                             | /contact-us/                                                   | Both, by intent (bigtree.ae: project quotation; main site: samples and trade accounts)                                           | Distinct titles already; keep.                                                                                                                                                    |
| Retail AED items (planters, shades)                                                             | none                                                             | shop.bigtree-group.com                                         | **Shop**                                                                                                                         | No overlap.                                                                                                                                                                       |

## 9. What changed (Phases 2–4)

| Area                  | Change                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Files                                                                                                                                                                                                                                                                      |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Organization (S1, S2) | Shares bigtree-group.com's `@id` `https://bigtree-group.com/#organization`, name "BigTree Group", alternateName "BigTree", url `https://bigtree-group.com/` and logo ImageObject. Adds legalName "BigTree Furniture LLC", telephone, email and the address "Office 2703A, Floor 27, Single Business Tower, Business Bay", Dubai, AE. `sameAs` = the 5 footer profiles (LinkedIn, Instagram, Pinterest, Facebook, Medium). Removes `areaServed`, `description`, `contactPoint` and bigtree-group.com from `sameAs`. | `src/lib/json-ld.tsx`, `src/config/site.ts` (`legalName`)                                                                                                                                                                                                                  |
| WebSite (S3)          | One node, identical on every page of both languages: `@id` `https://bigtree.ae/#website`, name "BigTree UAE", url `https://bigtree.ae/`, inLanguage `["en-AE","ar-AE"]`, publisher = the shared Organization.                                                                                                                                                                                                                                                                                                      | `src/lib/json-ld.tsx`                                                                                                                                                                                                                                                      |
| Article (S4)          | `image` = [hero image, the 1200×630 share image]. Headline, dates and publisher unchanged; author stays the Organization.                                                                                                                                                                                                                                                                                                                                                                                          | `src/lib/json-ld.tsx`, `src/components/article-layout.tsx`                                                                                                                                                                                                                 |
| Lead tracking         | `whatsapp_click`, `phone_click` and `email_click` (`link_location`, `page_language`) come from one passive document listener (`click` + middle-click `auxclick`). `generate_lead` (`form_name`, `page_language`) fires only on confirmed success; contact needs a valid `?ref`, counted once per ref (localStorage in try/catch).                                                                                                                                                                                  | `src/lib/lead-events.ts`, `src/components/lead-tracking.tsx`, `src/components/lead-event.tsx`, `src/components/site-body.tsx`, the thank-you view, estimator form, CAD form; `src/lib/enquiry/reference-pattern.ts` (the ref format, split out so browser code can use it) |
| Stray file            | `sssssssssssxx` deleted (0 bytes, no references).                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | —                                                                                                                                                                                                                                                                          |
| Not changed           | Product schema (no product pages), LocalBusiness (it would repeat the Organization), BreadcrumbList `@id`, the 404 robots tags (intentional), HSTS on www (your decision), anything visible.                                                                                                                                                                                                                                                                                                                       | —                                                                                                                                                                                                                                                                          |

**Technical SEO (Phase 3):** no code fix was needed. metadataBase, canonicals, hreflang, robots, sitemap and Open Graph/Twitter were already correct (sections 2–3).

## 10. Consent and Clarity

**Current state:** there is no consent banner and no Consent Mode. GTM (GA4) and Microsoft Clarity load for every production visitor; Clarity loads on the first interaction.

**What a consent setup would need**

1. **A banner in English and Arabic** with Accept, Reject and Settings. Record the choice (first-party cookie or localStorage) and link to the privacy policy. Let visitors change their mind from the footer.
2. **Google Consent Mode v2**, set before GTM loads: `gtag('consent','default',{analytics_storage:'denied', ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied', wait_for_update:500})`, then `gtag('consent','update',{...})` when the visitor chooses. GA4 then sends cookieless pings until consent is given. Check the **Consent** tab in GTM Preview.
3. **Clarity:** either load it only after analytics consent, or load it and call Clarity's consent API (`clarity('consentv2', {ad_Storage:'denied', analytics_Storage:'denied'})`, then `granted` after acceptance). Without consent Clarity works cookieless (no `_clck`/`_clsk` cookies).
4. **Lead events** need no change: they go through the same GA4 tag, so consent applies to them automatically.
5. A certified CMP is only required for EEA/UK ad traffic. For UAE/GCC visitors (UAE PDPL), a lightweight banner is usually enough: a legal question for BigTree.

**Clarity masking (verified from the project's live config and Clarity's script v0.8.82)**

- The project config is `content: true`, Clarity's **Balanced** level. In Clarity's code, every `INPUT`, `TEXTAREA` and `SELECT` gets privacy level 2 (text masked), or level 4 (excluded) when its attributes look sensitive.
- Only radio, checkbox, range and button inputs keep the page level.
- **Masked:** every form field where visitors type (name, company, email, phone, message, project, products, units) and all selects, on the contact, estimator and CAD forms.
- **Not masked, but not personal:** radio and checkbox choices (project type, style, file formats).
- **⚠ Unmasked personal data, outside the form fields:** after an estimate, the result shows a WhatsApp button whose link is `wa.me/…?text=…` with the visitor's **company name and email** in the prefilled message.
  - Clarity records link URLs: click events carry `link: href`, and the recorded page keeps `href` attributes at Balanced.
  - So the company name and email can reach Clarity. **Not changed:** it needs your decision.
  - **Option A (recommended):** add `data-clarity-mask="true"` to the estimator result and check in a Clarity recording whether the click's link is still captured.
  - **Option B:** switch the Clarity project to **Strict** (masks all text; heatmaps lose labels).
  - **Option C:** leave the email out of the prefilled WhatsApp text (the visitor types it).
- The thank-you URL's `?ref=` is also visible in Clarity's page URL and, until `seo/gtm-setup.md` step 2 is done, in GA4's `page_location`. The reference is not personal data, but the GTM step removes it from GA4.

## 11. Verification (Phase 6)

- **Tests:** `npx tsc --noEmit` clean, `npx eslint .` clean, `npx vitest run` 138 passed (13 files; new: `lead-events.test.ts`, plus Organization/WebSite/Article tests in `seo.test.ts`).
- **Build and smoke:** `npm run build` (SITE_ENV=production, test env): 108 pages. `npm run smoke:prod`: 231 checks passed.
- **JSON-LD** (`tools/jsonld-check.mjs`, all 46 sitemap pages + thank-you in EN and AR): valid JSON, no duplicate or conflicting `@id`, every `@id` reference resolves, no Product, Offer, Rating or Review, and one identical WebSite node and one identical Organization node on every page.
- **Lead events in Chrome** (`tools/events-test.mjs`, GTM, Clarity and WhatsApp blocked, local SMTP sink): 22 of 22 checks passed in EN and AR.
  - Link clicks: keyboard Enter, ctrl+click (new tab) and middle-click each gave one event. No default action was prevented.
  - Privacy: no URL, number, email or reference in any event.
  - Contact: thank-you with a valid ref gave 1 `generate_lead`; refresh gave 0; a direct visit gave 0; a malformed ref gave 0.
  - Estimator and CAD: a confirmed submission gave 1 `generate_lead` each.
- **Freeze** (`tools/freeze-snapshot.mjs`, before vs after, 48 pages × status, title, description, canonical, H1, links, visible text): **0 differences**; URL list identical.

## 12. Test these in Google's Rich Results Test and validator.schema.org

I couldn't run either tool from here, so nothing is claimed as passed. After deploying, test:

- https://bigtree.ae/ and https://bigtree.ae/ar/ (Organization, WebSite, FAQ)
- https://bigtree.ae/commercial-furniture/hotel-furniture-uae/ and `/ar/…` (CollectionPage, Breadcrumbs, FAQ)
- https://bigtree.ae/collections/kan-selection/ and `/ar/…` (CollectionPage, Breadcrumbs, FAQ)
- https://bigtree.ae/insights/what-is-ffe/ and `/ar/…` (Article, Breadcrumbs, FAQ)
- https://bigtree.ae/contact/ and `/ar/contact/` (Breadcrumbs)

FAQ rich results are limited to authoritative government and health sites, so the test may list FAQ as valid but not eligible. That's expected.

## 13. Questions for your boss

1. ~~Service area~~: decided, the GCC only (section 14).
2. **Consent:** should BigTree add a consent banner with Consent Mode v2 for GA4 and Clarity (section 10)?
3. ~~Clarity~~: decided, fixed at the source and masked (section 14).

## 14. Decisions applied (2027-01-01, after review)

- **Service area = the GCC only** (decided by BigTree). The Organization now has `areaServed`: United Arab Emirates, Saudi Arabia, Qatar, Kuwait, Bahrain, Oman. bigtree-group.com still lists 12 countries on the same `@id`; it's left unchanged by decision.
- **Estimator WhatsApp link fixed at the source:**
  - The prefilled message now carries only the project details and, when one exists, the enquiry reference (EN and AR), built in `src/lib/estimate/whatsapp.ts`. No name, company, email or phone.
  - The estimator result is masked in Clarity (`data-clarity-mask="true"`).
  - Every other WhatsApp, email and phone link on the site is fixed text (the site's own number, email and messages).
  - Tests: `src/lib/estimate/whatsapp.test.ts`. In Chrome, no link on the estimator or CAD result page contains the visitor's values.
- **Re-verified:**
  - 145 unit tests; build 108 pages; smoke 231 checks.
  - JSON-LD OK on all 48 pages.
  - 26 of 26 browser event and privacy checks.
  - Freeze: 0 differences.
- Consent, the STLZ recheck (about 2027-01-15) and the other open questions stay in `seo/backlog-2027-02.md` and section 13.
