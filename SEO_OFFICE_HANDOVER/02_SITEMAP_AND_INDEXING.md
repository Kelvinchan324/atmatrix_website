# Sitemap submission and URL indexing

## Current sitemap

Published URL:

```text
https://atmatrix-studio.com/sitemap.xml
```

Before submission, open that URL in a normal browser. Do not continue if it returns a 404, a Netlify error, or an old sitemap.

## Submit the sitemap

1. Select the correct `atmatrix-studio.com` property in Google Search Console.
2. Open **Sitemaps**.
3. Under **Add a new sitemap**, enter `sitemap.xml` if the domain prefix is already displayed.
4. Otherwise enter the full URL `https://atmatrix-studio.com/sitemap.xml`.
5. Select **Submit**.
6. Record the date and result in the SEO workbook.
7. Recheck until the status shows **Success** or review the reported error.

Submitting a sitemap means giving Google the published sitemap URL. It is not an XML file upload.

## Current public URLs to inspect

Use **URL Inspection** for each URL:

```text
https://atmatrix-studio.com/
https://atmatrix-studio.com/steam-courses
https://atmatrix-studio.com/services
https://atmatrix-studio.com/rnd
https://atmatrix-studio.com/news
https://atmatrix-studio.com/contact-us
```

For each page:

1. Paste the complete URL into URL Inspection.
2. Review the indexed result.
3. Select **Test live URL** if the site was recently deployed or corrected.
4. Confirm the live page can be fetched and indexing is allowed.
5. Confirm the canonical is the same production URL.
6. Select **Request indexing** when the page is new or meaningfully updated.
7. Record the result in the workbook's **Indexing Log** sheet.

Google has limits on indexing requests. Do not repeat requests for unchanged pages.

## Expected canonical behaviour

| Requested URL | Expected result |
|---|---|
| `https://atmatrix-studio.com/about-us` | Redirects to `/contact-us` |
| `https://atmatrix-studio.com/admin` | Redirects to `/` in production |
| GitHub Pages test URLs | Must not compete with the production domain and should remain noindex |

Do not add redirect-only, admin, preview, GitHub Pages, or Netlify deploy-preview URLs to the production sitemap.

## If Google cannot read the sitemap

Check:

- production deployment is current
- exact HTTPS URL
- `robots.txt` does not block the sitemap
- sitemap returns XML, not HTML
- every URL uses `https://atmatrix-studio.com`
- direct pages return successfully
- the property matches the production domain

Run locally before redeploying:

```powershell
npm run verify
```

After correcting and deploying, resubmit or retest the sitemap.
