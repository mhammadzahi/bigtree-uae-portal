# bigtree.ae keyword and page map

Semrush data, UAE database (`ae`), pulled on 2026-12-29 through the Semrush MCP. Raw rows: [keywords.csv](keywords.csv). Volumes are Semrush monthly estimates; KD is Semrush's generic keyword difficulty (0–100).

## Baseline (Semrush, UAE)

| Domain            | Organic keywords | Est. traffic | Notes                                                   |
| ----------------- | ---------------- | ------------ | ------------------------------------------------------- |
| bigtree.ae        | 6                | 30           | "big tree" #1; "fabric and leather" #19 (leather guide) |
| bigtree-group.com | 24               | 19           | mostly "big tree"; "tables for cafe" #25 (140/mo)       |

Semrush Site Audit (project 32532096, 46 pages): 0 errors. The 84 "broken external links" are all `wa.me` WhatsApp links, which block crawlers (false positive). "Low text to HTML ratio" on 42 pages is normal for Next.js. "No HSTS" needs an nginx header: production config, owner's decision.

## One primary keyword per page

| Page                                           | Primary keyword (vol, KD)                  | Supporting                                                                                                   | Status                                                                                                                                            |
| ---------------------------------------------- | ------------------------------------------ | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| /commercial-furniture/hotel-furniture-uae/     | hotel furniture suppliers in dubai (30, 0) | hotel furniture uae, hotel furniture supplier, furniture hotel                                               | Title and H1 now say "supplier" and "Dubai"                                                                                                       |
| /commercial-furniture/restaurant-seating-uae/  | restaurant furniture dubai (110, 5)        | restaurant furniture, restaurant tables, cafe tables, restaurant chairs                                      | Title, H1, description and nav label now say "restaurant furniture" (URL unchanged)                                                               |
| /commercial-furniture/office-furniture-uae/    | office furniture dubai (3,600, 52)         | office desks dubai (260, 14), office chairs dubai (1,000, 30)                                                | Title and H1 now include Dubai. KD 52: needs links and content over time                                                                          |
| /materials/                                    | upholstery fabric dubai (70, 8)            | upholstery fabric (260, 13), curtain fabric dubai                                                            | Title and H1 now lead with "upholstery fabric"                                                                                                    |
| /insights/upholstery-fabric-and-leather-types/ | fabric and leather (50, 17)                | jacquard fabric (480), velvet fabric (390), boucle fabric (320), nubuck leather (260)                        | Already ranks #19; expand each term later                                                                                                         |
| /insights/what-is-ffe/ (new)                   | ff&e (590, 9)                              | ff&e meaning (480, 25), ffe (140), what is ff&e procurement                                                  | New guide, English and Arabic                                                                                                                     |
| /collections/ldp-selection/                    | outdoor rugs (720, 9)                      | outdoor rugs dubai (90, 9)                                                                                   | Title now "Outdoor and Indoor Rugs"                                                                                                               |
| /collections/bnt-selection/                    | 3d wall panels (210, 11)                   | 3d wall panels dubai                                                                                         | Title now "3D Concrete Wall Panels & Decor"                                                                                                       |
| /collections/kan-selection/ (new)              | wallpaper dubai (1,600, 19)                | fabric wallpaper (110, 12), commercial wallpaper (50, 19), wallpaper uae (1,300, 30), wallcovering (170, 28) | Linked from Materials, Hotel and Office as "fabric wallcoverings". "wallpaper dubai" top 10 is retail; "commercial wallpaper" is the best B2B fit |

## SERP checks (top 10, UAE, 2026-12-29)

Classified by hand from Semrush `phrase_organic` (current month, 10 rows each).

| Keyword (vol, KD)                  | Top 10                                                                                                                                                                                                                           | Verdict                                                                                                            |
| ---------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| wallpaper dubai (1,600, 19)        | Stories for Walls, Sedar, Milton & King, Instagram, CB2, La Belle Maison, Wall Display, a "best shops" listicle, Messara Living, 2XL Home                                                                                        | Home retail                                                                                                        |
| fabric wallpaper (110, 12)         | Retail 5 (Selected Wallpapers, Instabilelab, Decorio, Amazon, Stories for Walls); content 5 (Pinterest, Asian Paints blog, stock vectors, eBarza blog, Facebook)                                                                 | Home retail and inspiration; mixed intent (some want fabric-pattern images). No B2B result                         |
| commercial wallpaper (50, 19)      | Contract suppliers 6 (NGC Middle East, Milton & King commercial, Wallpaper Boulevard commercial, Rebel Walls commercial-grade, US Wall Decor high-performance, Commercial Wall Decor); content 4 (Pinterest, two blogs, YouTube) | B2B. Results stress "commercial grade" performance, which the KAN page can only state where the catalogue lists it |
| outdoor rugs                       | Semrush returned no data for this SERP                                                                                                                                                                                           | Unknown                                                                                                            |
| 3d wall panels (210, 11)           | Retail 4 (Lawhat, Amazon, Emirates Home, Vox Furniture); specialist makers or installers 3 (3D Wall Panels Italia, 3D Wall Panels Australia, Antonovich Design); Pinterest 3                                                     | Mixed, retail-leaning. Most results are gypsum, PVC or MDF panels; BNT is concrete                                 |
| office furniture dubai (3,600, 52) | Office furniture dealers 8 (Workspace twice, Officebase, Ergospace, Officemaster, Iconic Office, Highmoon, Mahmayi); home retail 2 (Home Centre, Royal Furniture)                                                                | B2B, held by specialist dealers' home and category pages. Hard to win without links                                |

Other volumes from this check: textile wallcovering 20, hotel wallpaper 20, wallcovering dubai 0, fabric wallpaper dubai no data.

## Not targeted, and why

- **outdoor furniture dubai** (2,900, KD 12): the top 10 is home retail (HomeCentre, IKEA, Crate & Barrel). Wrong audience for a B2B site.
- **bar stools dubai** (590) and **dining chairs dubai** (480): retail intent.
- **blackout curtains dubai** (1,900): curtain installers and retail; AZ Selection sells the fabric, not made-up curtains.
- **terrazzo tiles** (1,000): BNT panels have stone and ceramic chips, but the catalogue does not call them terrazzo or floor tiles.
- **wallpaper dubai** as an exact target (1,600): kept in the KAN title for reach, but the top 10 is home retail. Lean on "commercial wallpaper" and "fabric wallcoverings" for B2B.
- **custom furniture dubai** (390): only target it if BigTree confirms it offers custom manufacturing.
- Arabic queries returned 0–20 searches a month in the UAE database; Arabic pages stay as translations.

## Next steps

1. Google Search Console: submit the sitemap and check real queries after 2–4 weeks; compare with this file.
2. Position Tracking in Semrush (already enabled in the project): track the primary keywords above, UAE and Dubai.
3. Project proof: competitors lead with completed projects. Add case studies only with real, approved project names, photos and client permission.
4. Links: get listed on UAE supplier directories and design press (for example the commercialinteriordesign.com FF&E supplier list, which ranks #6 for "ff&e").
5. Expand the fabric and leather guide with a short section per term (jacquard, velvet, bouclé, chenille, nubuck), since each has 170–480 searches a month and low KD.
6. Next collection candidates by search demand: VC Selection (outdoor lights 1,300 KD 16; bollard lights 720 KD 10; outdoor wall lights 880 KD 9) and GRTN (sunbeds 880 KD 12; sun loungers 320 KD 5), which has no selection term yet.
7. KAN: once the supplier answers the open technical questions (width, backing, fire test report), add them to the page and consider "commercial wallpaper" in its description.
