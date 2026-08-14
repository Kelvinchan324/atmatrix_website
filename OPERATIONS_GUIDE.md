# A.T.Matrix website operations and IT handover handbook

This is the main technical handover document for the A.T.Matrix website. A new administrator or IT maintainer should start here, then follow the linked task-specific handbook.

## Documentation map

| Task | Document |
|---|---|
| Add or edit tracks, courses, services, R&D, or news | [ADMIN_GUIDE.md](ADMIN_GUIDE.md) |
| Build, deploy, smoke-test, or roll back Netlify | [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) |
| Change metadata, sitemap, or Google Search setup | [SEO_GUIDE.md](SEO_GUIDE.md) |
| One-page Traditional Chinese admin procedure | [docs/ADMIN_QUICKSTART_ZH-HANT.md](docs/ADMIN_QUICKSTART_ZH-HANT.md) |
| Pre-release sign-off | [docs/RELEASE_CHECKLIST.md](docs/RELEASE_CHECKLIST.md) |
| Security and routine maintenance | [docs/SECURITY_MAINTENANCE.md](docs/SECURITY_MAINTENANCE.md) |
| Incident and recovery procedure | [docs/INCIDENT_RECOVERY.md](docs/INCIDENT_RECOVERY.md) |

## System overview

The website is a React single-page application. It has no online production database or online CMS. Content is stored in the repository, compiled into a static production build, and manually uploaded to Netlify.

```text
Local administrator
  -> npm run admin
  -> src/content/content.json and public/assets/
  -> npm run verify
  -> build/
  -> authorized Netlify deployment
  -> https://atmatrix-studio.com
```

Consequences:

- Saving in the admin editor changes local source files only.
- Website visitors cannot edit content.
- A new production build is required after every content change.
- Netlify deployment is the publication step.
- Rolling back Netlify does not change the local source project; both must be reconciled after an incident.

## Roles and separation of duties

| Role | Responsibilities |
|---|---|
| Content administrator | Prepare approved text/images, use the local editor, preview all three languages, request publication |
| Content approver | Verify names, claims, permissions, commercial wording, and bilingual accuracy |
| IT maintainer | Maintain code, translations, validation, dependencies, backups, Git, and technical troubleshooting |
| Publisher | Run final checks, deploy to the correct Netlify project, smoke-test, and record release |
| Account owner | Control Netlify, domain/DNS, GitHub, Search Console, recovery methods, and staff access |

One person may hold more than one role in a small team, but approval and rollback responsibilities must still be explicit.

## Important files and folders

| Location | Purpose |
|---|---|
| `src/content/content.json` | Main tracks, courses, services, R&D, and news database |
| `src/content/zhHantContent.js` | Traditional Chinese translations keyed by content ID |
| `public/assets/` | Public images and media |
| `public/assets/uploads/` | Images uploaded through the local editor |
| `src/pages/Admin/` | Local-only admin interface |
| `scripts/local-admin-server.js` | Local login, validation, upload, backup, and save server |
| `scripts/content-validation.js` | Shared content-schema and asset checks |
| `scripts/verify-site.js` | Route, SEO, sitemap, structured-data, asset, and deploy checks |
| `scripts/backup-content.js` | Dated local content backup command |
| `src/components/SEO/SEO.js` | Route-specific English/Chinese metadata |
| `public/index.html` | Base metadata and Organization/WebSite JSON-LD |
| `public/sitemap.xml` | Canonical production routes |
| `public/robots.txt` | Crawl rules and sitemap location |
| `netlify.toml` | Netlify build, publish, route, and cache configuration |
| `public/_redirects` | Netlify single-page direct-route fallback |
| `build/` | Generated deployable output; never edit manually |
| `backups/content/` | Local dated content backups; ignored by Git |

## New IT maintainer onboarding

### 1. Obtain authorized access

The company must privately provide:

- official repository access
- Netlify team/project access
- domain registrar and DNS ownership contacts
- Google Search Console access
- production-publishing authority and approval contacts
- location of release archives and incident records

Do not place credentials or recovery codes in this repository.

### 2. Install tools

- Git
- Node.js 20 LTS
- npm (included with Node.js)
- a code editor with UTF-8 support
- current Chrome, Edge, or Firefox for testing

### 3. Prepare the project

```powershell
cd "C:\Users\User\Documents\GitHub\atmatrix_website"
node --version
npm --version
npm ci
npm run verify
```

Expected Node output begins with `v20`. The verification must end with a successful production build.

### 4. Learn the safe content workflow

Before working on code, perform a controlled local exercise:

1. Run `npm run admin:backup`.
2. Start the editor with a temporary private password.
3. Inspect every tab without saving.
4. Stop the editor.
5. Run `npm run validate:site`.
6. Locate the latest dated backup.

Do not make a practice change on production.

## Command reference

| Command | Function |
|---|---|
| `npm ci` | Recreate dependencies exactly from `package-lock.json` |
| `npm start` | Start the normal public development website |
| `npm run admin:backup` | Make a dated content backup |
| `npm run admin` | Start the password-protected local editor |
| `npm run validate:site` | Validate active content, Chinese coverage, referenced images, public routes, SEO, sitemap, JSON-LD, admin security, and Netlify configuration |
| `npm run test:ci` | Run tests once without watch mode |
| `npm run build` | Generate optimized production output |
| `npm run verify` | Run validation, tests, and production build in order |

## Safe change and release workflow

1. Obtain the latest authorized project state.
2. Review `git status`; preserve unrelated work.
3. Create a content backup.
4. Make one understandable group of changes.
5. Preview all affected pages in English, Traditional Chinese, and Simplified Chinese.
6. Review mobile layout, keyboard access, links, and media.
7. Run `npm run verify`.
8. Review the changed-file list for secrets and accidental large files.
9. Obtain content approval.
10. Create a release archive.
11. Deploy according to [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md).
12. Run the production smoke test.
13. Record the release and Search Console follow-up.

## Source control workflow

The current working tree may contain important uncommitted content and assets. Never discard unfamiliar changes.

Preferred workflow after repository access is stable:

```powershell
git status
git pull --ff-only
git switch -c codex/short-change-name
# make and review changes
npm run verify
git diff --check
git status
git add <only-reviewed-files>
git commit -m "Describe the change"
git push -u origin codex/short-change-name
```

Open a pull request and request review. Avoid force-pushes and destructive reset commands unless an experienced maintainer has confirmed the exact recovery plan.

## Security model

### Local admin editor

- Listens only on `127.0.0.1:4174` for data operations.
- Requires a session password of at least 12 characters.
- Allows only local browser origins on port 3000.
- Uses non-cacheable responses and random in-memory session tokens.
- Rejects invalid content and image files above 10 MB.
- Creates latest-save and dated backups.
- Is included only when `REACT_APP_LOCAL_ADMIN=true` is set by `npm run admin`.

### Production website

- Is a static read-only site.
- Does not include an active admin route or content-write API.
- Contains every deployed asset publicly; do not deploy confidential files.
- Uses Netlify SPA fallback rules for direct subpage visits.

### Secrets

Never commit:

- passwords, tokens, API keys, recovery codes, or private keys
- `.env` files containing real values
- student/customer records
- private investor or partner material
- unpublished personal contact information

If a secret is committed or deployed, removing it from the latest file is insufficient. Rotate it immediately and follow the incident procedure.

## Backup and retention policy

Minimum recommended layers:

1. automatic previous-save file: `src/content/content.backup.json`
2. up to 30 dated local editor backups under `backups/content/`
3. a manual dated backup before each editing session
4. a release zip for each production deployment
5. reviewed Git history for approved changes
6. company-controlled off-computer storage

Test restoration quarterly using a safe copy. A backup is not proven until it has been restored and validated.

## Routine maintenance

### Every release

- review English and Chinese
- verify image permissions and privacy
- run `npm run verify`
- create a release archive
- deploy and smoke-test
- record deploy ID and rollback option

### Monthly

- test the local admin login and backup command
- review Netlify deploy history, domain, and HTTPS status
- review Search Console indexing/performance/security
- check contact and social links
- check missing images and direct routes
- review dependency alerts without blindly upgrading
- confirm release archives are readable

### Quarterly

- restore a content backup in a safe local copy
- audit GitHub, Netlify, DNS, and Search Console access
- remove access for departed staff
- verify domain renewal ownership
- review company address, services, team titles, and permissions
- test mobile navigation and key interactions

### Annually

- review Node and major dependency support windows
- review privacy/cookie requirements and public forms/tools
- review backup retention and incident contacts
- assess whether a real CMS, pre-rendering, or dedicated language URLs are now justified

## Build or validation failure

1. Read the first reported error.
2. Run the narrower check:

```powershell
npm run validate:site
```

3. Confirm Node 20:

```powershell
node --version
```

4. Reinstall exact dependencies if necessary:

```powershell
npm ci
```

5. Run tests and build separately:

```powershell
npm run test:ci
npm run build
```

6. Inspect `git status` before changing, moving, or deleting files.

Common validation messages:

| Message | Meaning |
|---|---|
| Course refers to missing track | Restore/add the track or select a valid track for the course |
| Image file does not exist | Correct capitalization/path or restore the referenced asset |
| Sitemap is missing public route | Add the route's canonical production URL to the sitemap |
| SEO metadata is missing public route | Add English and Chinese entries in `SEO.js` |
| JSON-LD is invalid | Correct JSON syntax in the structured-data block |
| Netlify fallback missing | Restore `public/_redirects` and `netlify.toml` |

## Production troubleshooting

### Direct page returns 404

Confirm `build/_redirects` exists, rebuild, and deploy the complete `build` folder.

### Production shows old content

Confirm save time, build time, Netlify deploy ID, and the target project. Use an incognito window after verifying the published deploy.

### Image works locally but not online

Check path and filename capitalization. Netlify's deployed filesystem is case-sensitive.

### Admin opens the normal site

Use `npm run admin`, not `npm start`. Confirm the editor started on port 3000 and no older development server is running.

### Google has old or missing information

Confirm production content and metadata first. Then inspect the exact URL in Search Console. Crawling and indexing take time and are not guaranteed.

## Known limitations and future decisions

- No online CMS/database; publishing requires a local build.
- Chinese managed content requires IT edits in `zhHantContent.js`.
- Content images can remain unused after database deletion and need periodic review.
- Automated UI tests are minimal; manual smoke testing remains required.
- The site is client-rendered; advanced multilingual SEO may benefit from pre-rendering or dedicated language routes.
- The local editor is for one administrator at a time and does not provide multi-user audit history.

Evaluate a database/CMS only when the team needs concurrent editing, remote publishing, granular permissions, revision history, or non-technical bilingual editing. Do not add infrastructure solely because it is fashionable.

## Private ownership record

Company management must keep a private record outside this repository containing:

- Netlify owner and recovery method
- domain registrar, DNS owner, renewal date, and recovery method
- GitHub repository administrators
- Google Search Console owners
- approved publishers and content approvers
- incident/privacy contact
- off-computer backup location

Never put passwords or recovery codes into this handbook.
