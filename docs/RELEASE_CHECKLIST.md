# Website release checklist

Copy this checklist into the release record and complete every applicable item.

## Release identity

- [ ] Date/time in HKT recorded
- [ ] Publisher and approver recorded
- [ ] Change summary recorded
- [ ] Source commit, branch, or dated backup recorded
- [ ] Correct A.T.Matrix Netlify project confirmed

## Content and privacy

- [ ] English content approved
- [ ] Traditional Chinese content reviewed
- [ ] Simplified Chinese conversion reviewed, especially technical terms
- [ ] Names, titles, dates, addresses, prices, and claims verified
- [ ] Publication rights confirmed for every image, logo, and video
- [ ] No confidential, personal, student, customer, or investor information included
- [ ] Image alternative text is useful

## Local checks

- [ ] `npm run admin:backup` completed
- [ ] `npm run verify` completed successfully
- [ ] `build/index.html` exists
- [ ] `build/_redirects` exists
- [ ] `build/robots.txt` exists
- [ ] `build/sitemap.xml` exists
- [ ] Release zip created and stored safely

## Preview checks

- [ ] Home
- [ ] STEAM Courses
- [ ] Services
- [ ] R&D
- [ ] News
- [ ] Contact & About
- [ ] ENG/繁中/简中 language switch
- [ ] Desktop and mobile navigation
- [ ] Images and videos
- [ ] Links and contact channels
- [ ] Keyboard access and visible focus

## Production checks

- [ ] Netlify deploy shows successful/published
- [ ] Production domain opens with HTTPS
- [ ] Every subpage opens directly and refreshes without 404
- [ ] `/admin` does not expose the editor
- [ ] `robots.txt` returns plain text
- [ ] `sitemap.xml` returns XML
- [ ] Incognito smoke test passed
- [ ] Netlify deploy ID recorded
- [ ] Last known-good rollback deploy/zip recorded
- [ ] Search Console follow-up assigned when needed

## Sign-off

```text
Date/time (HKT):
Released by:
Approved by:
Summary:
Source commit/backup:
Verification result:
Release zip:
Netlify deploy ID:
Smoke-test result:
Rollback option:
Search Console action:
Notes:
```
