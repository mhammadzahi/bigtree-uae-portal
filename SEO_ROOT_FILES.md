# SEO, GEO and AIO root files

The files bigtree.ae serves at its root for search engines (SEO), generative engines
(GEO) and AI assistants and agents (AIO). Each URL was checked live on 2026-12-30.

None of these files are written by hand, except `robots.txt` and `public/llms.txt`.
The rest are generated from the page registry and site config on every build.

## Search engines (SEO)

| URL                                                                                              | Source                                                  | What it does                                                                                                                                                                           |
| ------------------------------------------------------------------------------------------------ | ------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [/robots.txt](https://bigtree.ae/robots.txt)                                                     | `src/app/robots.txt` (static)                           | Lets every crawler, including AI search assistants, crawl public pages. Blocks `/admin/` and `/api/`. Points to `sitemap.xml` and mentions `llms.txt`.                                 |
| [/sitemap.xml](https://bigtree.ae/sitemap.xml)                                                   | `src/app/sitemap.ts`                                    | Lists every indexable page in English and Arabic (46 URLs), with hreflang alternates. `lastmod` is the date of the last git commit that changed the page (`src/lib/last-modified.ts`). |
| [/c03f8a54a085bede208bf504394dd956.txt](https://bigtree.ae/c03f8a54a085bede208bf504394dd956.txt) | `src/app/c03f8a54a085bede208bf504394dd956.txt/route.ts` | IndexNow key file. It proves ownership of the key used to tell Bing and other IndexNow engines about changed URLs. Pings run only from `deploy_bt_portal.sh`.                          |
| [/icon.png](https://bigtree.ae/icon.png), [/apple-icon.png](https://bigtree.ae/apple-icon.png)   | `src/app/icon.png`, `src/app/apple-icon.png`            | Site icons shown in search results and browser tabs. There is no `/favicon.ico`; pages link `icon.png` instead.                                                                        |

## AI assistants and generative engines (GEO and AIO)

| URL                                                                                          | Source                                      | What it does                                                                                                                                                                                                                                      |
| -------------------------------------------------------------------------------------------- | ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [/llms.txt](https://bigtree.ae/llms.txt)                                                     | `public/llms.txt` (static)                  | Short Markdown summary of BigTree UAE with links to every page, collection, guide and catalogue section. Every HTML page links to it in a `Link: rel="describedby"` header.                                                                       |
| [/llms-full.txt](https://bigtree.ae/llms-full.txt)                                           | `src/app/llms-full.txt/route.ts`            | The full text of every page in one file, generated from the same source as the pages.                                                                                                                                                             |
| [/sitemap.md](https://bigtree.ae/sitemap.md)                                                 | `src/app/sitemap.md/route.ts`               | Every page in English and Arabic, with the URL of its Markdown version.                                                                                                                                                                           |
| [/ai.txt](https://bigtree.ae/ai.txt)                                                         | `src/app/ai.txt/route.ts`                   | Allows the site's content in AI datasets and for AI training. Blocks `/admin/` and `/api/`.                                                                                                                                                       |
| [/AGENTS.md](https://bigtree.ae/AGENTS.md) (also [/agents.md](https://bigtree.ae/agents.md)) | `src/app/AGENTS.md/route.ts`                | Guide for AI agents: what they can use the site for, prices, how to send an enquiry, CAD files, the estimator, the catalogue and the Arabic site. Not the same file as `AGENTS.md` in the repo root, which holds Next.js rules for coding agents. |
| [/auth.md](https://bigtree.ae/auth.md)                                                       | `src/app/auth.md/route.ts`                  | Tells agents that nothing needs a sign-in and that the site has no API, MCP server or OAuth, and lists the enquiry channels.                                                                                                                      |
| [/.well-known/security.txt](https://bigtree.ae/.well-known/security.txt)                     | `src/app/.well-known/security.txt/route.ts` | Security contact (RFC 9116); reports accepted in English or Arabic. **Expires 2027-12-18**: renew the date before then.                                                                                                                           |

## Markdown versions of pages

These aren't single files, but they follow the same root-level pattern.

- `/<page>.md` and `/ar/<page>.md` serve each page as Markdown. Examples: [/index.md](https://bigtree.ae/index.md), [/ar/index.md](https://bigtree.ae/ar/index.md), [/materials.md](https://bigtree.ae/materials.md). Routing is in `src/proxy.ts`; the content comes from `src/lib/agent-files/page-markdown.ts`. Unknown `.md` paths get a Markdown 404.
- A page request whose `Accept` header prefers `text/markdown` gets the Markdown version, with `Vary: Accept`. Browsers never trigger this.

## Not served (all return 404)

- `/favicon.ico`
- `/humans.txt`
- `/manifest.webmanifest`
- `/.well-known/llms.txt`
