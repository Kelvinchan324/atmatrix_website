# Website documentation change log

## 2026-08-14 - Simplified Chinese website option

- added **简中** beside **ENG** and **繁中** in the public language selector;
- added automatic Hong Kong Traditional-to-Simplified conversion for page copy and managed tracks, courses, services, R&D projects, and news;
- added Simplified Chinese document-language and social metadata handling;
- made the website assistant display Simplified Chinese and recognise common Simplified Chinese questions;
- documented the three-language release review and added conversion tests;
- checks completed: four conversion tests passed and the optimized production build compiled successfully.

## 2026-08-14 - Course catalog academic-level alignment

- replaced numeric `L1`, `L2`, and similar course labels with the catalog's Foundation, Explorer, Advanced, cross-level, and Advanced capstone classifications;
- aligned all 15 courses with their catalog course number, target age, school form, prerequisite, and reference duration;
- corrected the STEAM Car pathway order to Robotic Arm, Competition Car, AI YOLO Tracker, then System Integration;
- added editable course-level and placement fields to the local admin interface;
- added Traditional Chinese presentation labels for the catalog levels and placement details;
- strengthened content validation so every course requires a supported academic level.

## 2026-08-14 10:51 HKT - SEO office handover package

Created `SEO_OFFICE_HANDOVER/` as a portable office package containing:

- the verified Google Search Console setup and sitemap submission procedure;
- sitemap, indexing, monitoring, rollback, and troubleshooting checklists;
- a standalone technical SEO maintenance, validation, release, and rollback guide;
- a bilingual English and Traditional Chinese keyword strategy;
- a page SEO map separating current URLs from proposed future landing pages;
- editable indexing, monthly performance, and content-planning worksheets;
- offline reference copies of the current sitemap and robots rules;
- official Google Search documentation reviewed on 2026-08-14.

Checks completed:

- visually inspected every worksheet preview;
- checked the workbook values and formulas for spreadsheet errors;
- confirmed the six current public URLs match the website sitemap;
- kept proposed routes out of the submission list until those pages exist;
- linked the package from the main SEO guide and documentation index.

Important boundary: Search Console accepts a published sitemap URL, not the offline XML reference file. Submitting a sitemap and requesting indexing improve discovery and diagnostics but do not guarantee a ranking.

## 2026-08-14 09:54 HKT - Continuous handbook and safety-maintenance pass

Request:

- removed the expired hourly automation and completed the work continuously in the active task;
- regenerated the operating handbooks so a new administrator or IT maintainer can work without prior project knowledge.

Documentation created or rewritten:

- `OPERATIONS_GUIDE.md`: architecture, roles, onboarding, commands, release flow, source control, security, backups, maintenance, troubleshooting, and limitations;
- `ADMIN_GUIDE.md`: full local-admin procedure for tracks, courses, services, R&D, news, images, bilingual review, backup, recovery, and troubleshooting;
- `DEPLOYMENT_GUIDE.md`: verified manual Netlify workflow, smoke test, rollback, Git option, domain/DNS/HTTPS, and incident response;
- `SEO_GUIDE.md`: metadata, routes, sitemap, robots, structured data, Search Console, local search growth, monitoring, and multilingual limitation;
- `docs/ADMIN_QUICKSTART_ZH-HANT.md`: one-page Traditional Chinese administrator procedure;
- `docs/RELEASE_CHECKLIST.md`, `docs/SECURITY_MAINTENANCE.md`, and `docs/INCIDENT_RECOVERY.md`;
- updated documentation index, README, and contributor workflow.

Maintainability and security changes:

- removed the unsafe `admin123` fallback and require a local session password of at least 12 characters;
- restricted the local API to approved localhost origins and added non-cache/security headers;
- limited image uploads to approved formats and 10 MB;
- added latest-save plus rotating dated content backups;
- added `npm run admin:backup`;
- added shared content/asset validation and `npm run validate:site`;
- expanded `npm run verify` to validate, test, and build;
- added validation for course-track links, duplicate section IDs, images, Chinese coverage, public routes, SEO entries, sitemap, robots, JSON-LD, admin password enforcement, and Netlify rules;
- added server-side Netlify redirects for `/about-us` and `/admin`;
- updated the document language marker when visitors switch between English and Traditional Chinese.

Official references reviewed on 2026-08-14:

- Netlify production deploys, create deploys, and deploy rollback documentation;
- Google SEO Starter Guide, sitemap documentation, URL Inspection, and Search Console task guidance;
- OpenAI scheduled-task documentation when removing the no-longer-needed timed automation.

Checks completed:

- current database validated: 4 tracks, 15 courses, 4 services, 4 R&D projects, and 6 news items;
- missing and too-short admin passwords correctly rejected;
- authenticated local admin login and database read passed with a disposable test password;
- test admin processes stopped and ports 3000/4174 confirmed clear;
- dated content backup command passed;
- `npm run verify` passed and the optimized production build compiled;
- `build/index.html`, redirect rules, robots, and sitemap confirmed;
- JavaScript syntax checks and `git diff --check` passed (line-ending notices only).

Assumptions and boundaries:

- no Netlify, DNS, Search Console, Git push, commit, or production deployment was performed;
- existing user changes and unrelated untracked files were preserved;
- manual bilingual review remains required because the admin editor does not author Chinese translations;
- automated browser UI coverage remains a future improvement; this pass used build, configuration, and local API verification.

Best next task:

- after the team reviews these handbooks, commit the approved website and documentation changes, then perform one supervised Netlify release using `docs/RELEASE_CHECKLIST.md`.

## 2026-08-14 00:28 HKT — Initial operations handover

Created or updated:

- complete content-administrator procedure, including course entry and recovery;
- manual Netlify build/deploy/rollback runbook;
- SEO and Search Console guide;
- IT operations, security, backup and troubleshooting handbook;
- Netlify build and SPA-route configuration;
- `npm run verify` release check;
- sitemap last-modified dates and accurate organization structured data.

Checks:

- reviewed `package.json`, local admin server, admin form schema, content database, translation layer, SEO component, sitemap, robots file and workflows;
- official Netlify and Google Search documentation reviewed on 2026-08-14;
- `npm run verify` passed: tests completed and the optimized production build compiled;
- `build/index.html`, `build/_redirects`, `build/robots.txt` and `build/sitemap.xml` confirmed;
- JSON-LD, the content database, UTF-8 documents and local handbook links validated;
- `git diff --check` passed for the documentation and configuration files (line-ending notices only).

Known follow-up:

- consider adding Chinese fields to the admin editor in a future code change;
- consider pre-rendering or dedicated language URLs as a future multilingual SEO project.
