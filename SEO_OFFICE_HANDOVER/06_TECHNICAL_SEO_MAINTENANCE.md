# Technical SEO maintenance for A.T.Matrix

This file lets an IT maintainer update search-related website files without needing the rest of the project handbook. Run all commands from the website project folder in Windows PowerShell. If PowerShell blocks `npm`, use `npm.cmd` as shown below.

## Production facts

- Canonical domain: `https://atmatrix-studio.com`
- Sitemap: `https://atmatrix-studio.com/sitemap.xml`
- Robots file: `https://atmatrix-studio.com/robots.txt`
- Current canonical public routes: `/`, `/steam-courses`, `/services`, `/rnd`, `/news`, `/contact-us`
- `/about-us` redirects to `/contact-us`
- `/admin` is local-only and must not be indexed or published as an editor

## Where SEO is maintained in the project

| Purpose | Project file |
|---|---|
| English and Traditional Chinese titles/descriptions | `src/components/SEO/SEO.js` |
| Canonical and social metadata | `src/components/SEO/SEO.js`, `public/index.html` |
| Company/WebSite structured data | `public/index.html` |
| Sitemap URLs | `public/sitemap.xml` |
| Crawler rules and sitemap declaration | `public/robots.txt` |
| Route list | `src/App.js` |
| Netlify redirects | `public/_redirects`, `netlify.toml` |

## Change a page title or description

1. Back up or commit the current working version.
2. In `src/components/SEO/SEO.js`, find the route in `pageMetadata`.
3. Update the English title and description accurately.
4. Update the same route in `zhPageMetadata` with reviewed Traditional Chinese.
5. Confirm the visible page actually supports the wording. Do not add claims only to metadata.
6. Run:

```powershell
npm.cmd run validate:site
npm.cmd run verify
```

7. Deploy only if both finish successfully.
8. After deployment, inspect the live page source/metadata and the exact URL in Search Console.

Do not rely on the `keywords` meta tag. Use the workbook topics to plan helpful visible content, headings, links, and page titles.

## Add a new indexable page

The IT maintainer must update every relevant layer:

1. Add the React route in `src/App.js`.
2. Add an ordinary internal link from a relevant existing page.
3. Add English and Traditional Chinese metadata in `src/components/SEO/SEO.js`.
4. Add its full canonical URL to `public/sitemap.xml` only when the page exists and is ready for public search.
5. Confirm it is not blocked by robots or `noindex`.
6. Run `npm.cmd run verify`.
7. Test direct navigation and browser refresh on the deployed Netlify site.
8. Submit the updated published sitemap and inspect the new URL in Search Console.

Never add a proposed workbook URL to the sitemap before that page has been built and deployed.

## Sitemap rules

- Use absolute `https://atmatrix-studio.com/...` canonical URLs.
- Include only public pages intended for search.
- Exclude admin, preview, staging, private, duplicate, and redirect-only URLs.
- Change `<lastmod>` only after a meaningful page update.
- Keep the file at `public/sitemap.xml` in UTF-8.
- Do not upload `CURRENT_SITEMAP_REFERENCE.xml` to Search Console. It is an offline comparison copy.

## Robots and sensitive content

`robots.txt` is crawler guidance, not security. Never publish passwords, private client files, unannounced R&D material, personal data, or secrets and expect robots rules to protect them.

After every production deployment, open both live URLs and confirm they return the intended text/XML rather than the app page or a 404:

- `https://atmatrix-studio.com/robots.txt`
- `https://atmatrix-studio.com/sitemap.xml`

## Structured data

Keep the JSON-LD in `public/index.html` consistent with visible, public facts: company name, URL, logo, public contact information, address, social profiles, languages, and supported subjects. Do not add ratings, prices, awards, course, event, or job schema unless the visible page and Google's current eligibility rules support it.

## Release and rollback

Before deployment:

```powershell
npm.cmd run verify
npm.cmd run build
```

Expected result: validation/tests pass and the production `build` folder is created. Deploy that folder to the correct Netlify production site using the company's approved process.

After deployment, check all six current URLs, mobile navigation, language switching, `robots.txt`, and `sitemap.xml`. If an SEO change breaks pages, metadata, redirects, or indexing controls, restore the last known-good Netlify deploy first, then diagnose locally. Record what was restored and why.

## Monthly technical check

- Review Search Console Performance and Page Indexing.
- Check sitemap status and canonical selections.
- Investigate important pages losing impressions or becoming excluded.
- Test links, images, direct page refresh, and mobile presentation.
- Record changes and results in the workbook instead of reacting to daily ranking movement.
- Review any proposed URL architecture or Chinese-language route changes with IT before implementation.

## Multilingual limitation

The current English and Traditional Chinese versions share the same URL and switch in the browser. Separate crawlable Chinese URLs and `hreflang` are not implemented. A future `/zh-hant/...` structure would require planned routing, rendering, canonicals, alternate-language tags, sitemap updates, and redirects. Do not improvise this change directly on production.

