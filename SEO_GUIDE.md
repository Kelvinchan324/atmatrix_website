# A.T.Matrix SEO and Google Search handbook

SEO helps search engines understand the website and helps users decide whether a result is relevant. It does not guarantee indexing, traffic, leads, or a particular ranking. Never buy spam links or accept a vendor's promise of "number one on Google".

Google's official [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) states that there is no automatic method that guarantees first place. Accessed 2026-08-14.

## Current SEO implementation

| Function | File |
|---|---|
| English and Traditional Chinese page titles/descriptions | `src/components/SEO/SEO.js` |
| Canonical URLs | `src/components/SEO/SEO.js` and `public/index.html` |
| Open Graph and social-card metadata | `src/components/SEO/SEO.js` and `public/index.html` |
| Organization/WebSite structured data | `public/index.html` |
| Search-engine crawl rules | `public/robots.txt` |
| Canonical public route list | `public/sitemap.xml` |
| Test-site noindex protection | GitHub Pages workflow and runtime SEO logic |
| Route/SEO/sitemap consistency check | `npm run validate:site` |

The production domain is `https://atmatrix-studio.com`.

For the office-ready Search Console procedure, bilingual keyword list, page map, tracking workbook, and offline sitemap reference, start with [SEO Office Handover](SEO_OFFICE_HANDOVER/README.md). The offline XML is a reference copy only; submit the published sitemap URL in Search Console.

## Change a page title or description

1. Open `src/components/SEO/SEO.js`.
2. Find the route under `pageMetadata`.
3. Update its English `title`, `description`, and internal keyword notes.
4. Update the same route under `zhPageMetadata`.
5. Confirm the visible page heading and content support the new wording.
6. Run `npm run verify`.
7. Check the page source/runtime metadata in a browser after deployment.

Writing standard:

- Give every page a distinct, accurate title.
- Put the main topic near the start and the brand near the end.
- Describe what the visitor can actually find on the page.
- Mention Hong Kong where it genuinely helps local relevance.
- Use natural language instead of repeating keyword variations.
- Do not add unsupported partner, award, course, or performance claims.

The `keywords` meta field is kept as an internal content note; it should not be treated as a ranking control. Prioritize useful visible content, clear headings, accurate titles/descriptions, good internal links, and credible external references.

## Add a new public route

An IT maintainer must update all of these:

1. Add the React route in `src/App.js`.
2. Add navigation links where appropriate.
3. Add English and Traditional Chinese metadata entries in `src/components/SEO/SEO.js`.
4. Add the absolute canonical URL to `public/sitemap.xml`.
5. Link to the page from at least one relevant existing page.
6. Run `npm run validate:site` and `npm run verify`.
7. Test direct navigation and refresh on Netlify.
8. Inspect the deployed URL in Google Search Console.

The validation script compares public routes with SEO metadata and the sitemap. It intentionally excludes `/admin` and the redirect-only `/about-us` route.

## Maintain the sitemap

The sitemap is [public/sitemap.xml](public/sitemap.xml).

Rules:

- Use full `https://atmatrix-studio.com/...` URLs.
- Include only canonical public pages intended for Google Search.
- Do not include `/admin`, test URLs, preview URLs, redirects, or private files.
- Update `<lastmod>` only after a meaningful page-content change.
- Keep the file at the site root and UTF-8 encoded.
- Run `npm run validate:site` after editing it.

Google recommends absolute canonical URLs and says the root sitemap can cover the whole site. See [Build and submit a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap), accessed 2026-08-14.

## Maintain robots.txt

The production file is [public/robots.txt](public/robots.txt). It currently allows crawling and identifies the production sitemap.

Do not use `robots.txt` as access control. A public URL can still be discovered or shared. Sensitive content must not be deployed.

After deployment, confirm:

- <https://atmatrix-studio.com/robots.txt>
- <https://atmatrix-studio.com/sitemap.xml>

Both must return the expected file without redirect loops or HTML error pages.

## Structured data

`public/index.html` contains JSON-LD for the website and company. Keep these facts accurate:

- legal/public company name
- canonical website URL
- logo
- public email
- public business address
- official social profiles
- languages and areas served
- subjects the company can substantiate

Run `npm run validate:site` after any JSON-LD edit. It parses the structured-data block and fails if the JSON is invalid. After deployment, use Google's Rich Results Test or URL Inspection rendered-page view when appropriate.

Do not add ratings, reviews, prices, awards, courses, job listings, or event schema unless the visible page contains accurate eligible information and the markup follows Google's current requirements.

## Google Search Console setup

An authorized domain owner should:

1. Add a Domain property for `atmatrix-studio.com` when DNS verification is available.
2. Keep the verification record in DNS.
3. Submit `https://atmatrix-studio.com/sitemap.xml` under **Sitemaps**.
4. Inspect the home page and each main subpage.
5. Use **Test live URL** after important fixes.
6. Request indexing for a small number of important changed URLs.
7. Use the sitemap for multiple updated pages.
8. Review indexing, performance, Core Web Vitals, security, and manual actions monthly.

Google's [URL Inspection documentation](https://support.google.com/webmasters/answer/9012289) explains that requesting indexing does not guarantee inclusion and may take time. Google's [Search Console top tasks](https://support.google.com/webmasters/answer/10351509) recommends URL Inspection for individual pages and a sitemap for multiple pages. Accessed 2026-08-14.

## Practical search-growth plan

### 1. Build useful topic coverage

Prioritize complete, evidence-based pages and news about:

- STEAM and robotics courses in Hong Kong
- the four course tracks, age/level, prerequisites, outcomes, and projects
- robotic dog rental and supported event formats
- 3D printing materials, process, limitations, and project examples
- robotic prototyping capabilities and development stages
- ARGUS immersive teleoperation progress
- aerial-ground bimanual robotics
- AI companion-robot research
- school workshops, exhibitions, awards, and demonstrations

Each article should answer a real visitor question and link to the relevant course, service, or R&D page.

### 2. Strengthen local trust

- Keep company name, address, email, and social URLs consistent.
- Maintain an accurate Google Business Profile if the company is eligible.
- Ask genuine partners to link to relevant collaboration or news pages when appropriate.
- Publish original photos and measurable project updates with permission.
- Correct outdated information quickly.

### 3. Improve search snippets honestly

Use Search Console Performance data to find pages with impressions but weak click-through. Improve titles and descriptions only when the page genuinely answers that search intent. Avoid clickbait.

### 4. Improve internal navigation

- Link news to related courses, services, and R&D projects.
- Link course pages to relevant services or demonstrations where useful.
- Use descriptive link text, not repeated "click here" labels.
- Keep important pages reachable from the main navigation or a clear section.

### 5. Protect reputation

Never:

- buy bulk backlinks
- create fake reviews or partner claims
- hide keywords
- publish copied articles
- create near-duplicate doorway pages for many districts
- expose confidential project material merely to gain search traffic

## Monthly SEO checklist

- Review Search Console clicks, impressions, queries, countries, devices, and pages.
- Check indexing reasons for important excluded URLs.
- Confirm sitemap and robots files are readable.
- Inspect direct subpage URLs and canonical selections.
- Search `site:atmatrix-studio.com` for unexpected or stale results.
- Fix broken links and missing images.
- Add internal links from recent news.
- Review mobile usability and performance.
- Check company details and social links.
- Record meaningful SEO/content changes and compare trends over at least 4 to 8 weeks.

Do not judge success from day-to-day ranking changes alone.

## Current multilingual limitation

English and Traditional Chinese currently share the same URL and switch inside the browser. This is convenient for visitors, but there are no separate crawlable Chinese URLs or `hreflang` alternates.

A future SEO project may consider:

- dedicated routes such as `/zh-hant/...`
- server-side rendering or pre-rendering
- language-specific canonical and `hreflang` markup
- migration redirects that preserve existing URLs

This is a substantial architecture change, not a content-admin task. Plan and test it before changing production URLs.

## SEO troubleshooting

| Problem | Resolution |
|---|---|
| Page is not indexed | Inspect the exact canonical production URL; check fetch, indexing permission, canonical selection, and sitemap discovery. |
| Google shows old text | Confirm production is updated, then request recrawl for the important URL and wait for reprocessing. |
| Test site appears in search | Confirm GitHub Pages emits `noindex`; request removal only through an authorized Search Console owner if necessary. |
| Wrong canonical selected | Check duplicate URLs, redirects, internal links, sitemap URL, and canonical metadata. |
| Chinese content is weakly represented | Maintain accurate Chinese visible content now; plan separate crawlable language routes as a future IT project. |
| Traffic drops | Check Search Console indexing/security/manual actions, deployment history, site availability, seasonality, and content changes before assuming a cause. |
