# A.T.Matrix SEO Office Handover Package

Prepared: 2026-08-14

This folder contains the documents and workbook needed to begin Google Search Console and ongoing SEO work from the office.

## Start here at the office

1. Confirm the latest website version has been deployed to Netlify.
2. Open `https://atmatrix-studio.com/sitemap.xml` in a browser.
3. Confirm it displays XML and contains the six current public pages.
4. Open Google Search Console with the company-authorized Google account.
5. Add or select the Domain property `atmatrix-studio.com`.
6. Complete DNS verification if Google requests it.
7. Open **Sitemaps** and submit:

```text
https://atmatrix-studio.com/sitemap.xml
```

If Search Console already displays `https://atmatrix-studio.com/` before the input field, enter only:

```text
sitemap.xml
```

Google does not accept the XML as a file upload. The XML must already be published on the website; Search Console is told its URL.

8. Open **URL Inspection** and request indexing for the URLs in `02_SITEMAP_AND_INDEXING.md`.
9. Open the Excel workbook under `outputs/019fe552-388d-7df1-a717-a00117c74653/` to review English and Traditional Chinese keyword priorities, page mapping, content ideas, and monthly results.

## Files in this package

| File | Purpose |
|---|---|
| `01_SEARCH_CONSOLE_SETUP.md` | Domain verification and first-time Search Console setup |
| `02_SITEMAP_AND_INDEXING.md` | Exact sitemap and URL Inspection procedure |
| `03_CONTENT_AND_RANKING_PLAN.md` | Practical actions to improve search visibility over time |
| `04_OFFICE_CHECKLIST.md` | One-page office execution checklist |
| `05_OFFICIAL_REFERENCES.md` | Current official Google documentation |
| `06_TECHNICAL_SEO_MAINTENANCE.md` | Project-file map, metadata/sitemap procedure, validation, release and rollback |
| `CURRENT_SITEMAP_REFERENCE.xml` | Offline reference copy of the current sitemap; do not upload it to Google |
| `CURRENT_ROBOTS_REFERENCE.txt` | Offline reference copy of the current robots file |
| `outputs/.../A.T.Matrix_SEO_Keyword_and_Search_Console_Workbook.xlsx` | Editable English/Chinese SEO workbook |

## Important limits

- Search Console submission does not guarantee indexing or ranking.
- Google may take days or weeks to process changes.
- Do not repeatedly request indexing for unchanged pages.
- Do not buy backlinks, create fake reviews, or repeat keywords unnaturally.
- Do not change DNS unless the authorized domain owner understands and approves the exact record.
- Keep Google, Netlify, domain, and recovery credentials outside this folder.

For SEO implementation details, use `06_TECHNICAL_SEO_MAINTENANCE.md`. The complete website project also contains `SEO_GUIDE.md` and `DEPLOYMENT_GUIDE.md`.
