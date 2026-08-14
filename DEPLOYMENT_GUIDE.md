# A.T.Matrix Netlify deployment and rollback handbook

This handbook describes the current production method: update locally, run the full verification, and manually upload the generated `build` folder to the existing Netlify project.

## Production configuration

| Setting | Current value |
|---|---|
| Production domain | `https://atmatrix-studio.com/` |
| Build command | `npm run build` |
| Full release check | `npm run verify` |
| Publish directory | `build` |
| Node version | 20 |
| Netlify configuration | `netlify.toml` |
| SPA route fallback | `public/_redirects` and `netlify.toml` |

The `build` folder is generated output. Never edit it manually. Never upload the whole repository when using the pre-built manual method.

## Who may deploy

Only a staff member authorized to publish company information and access the correct Netlify team should deploy. The content editor and publisher can be different people.

Before deployment, confirm:

- all changed claims and images are approved
- no secrets, personal records, or confidential files are present
- English and Traditional Chinese have been reviewed
- a rollback option is available

## Manual production deployment

### 1. Open the correct project

```powershell
cd "C:\Users\User\Documents\GitHub\atmatrix_website"
```

Run `git status` if the project uses Git. Review unexpected files before building; do not delete unfamiliar work.

### 2. Create a content backup

```powershell
npm run admin:backup
```

### 3. Install dependencies when required

Run this on a new computer, after pulling dependency changes, or when `node_modules` is missing:

```powershell
npm ci
```

For a normal content-only release on the same maintained computer, this step is usually not necessary.

### 4. Run the release check

```powershell
npm run verify
```

This performs:

1. content, asset, route, SEO, sitemap, and Netlify validation
2. the non-interactive test command
3. an optimized production build

Do not deploy if any command exits with an error. Read the first error, correct the source file, then run the complete command again.

### 5. Confirm deployment files

```powershell
Test-Path build\index.html
Test-Path build\_redirects
Test-Path build\robots.txt
Test-Path build\sitemap.xml
```

All four results must be `True`.

### 6. Create a release archive

```powershell
$stamp = Get-Date -Format 'yyyyMMdd-HHmm'
Compress-Archive -Path build\* -DestinationPath "release-$stamp.zip"
```

Move the zip to approved company storage. Do not keep the only rollback copy inside `build/` because the next build replaces that folder.

### 7. Upload to the existing Netlify project

1. Sign in to the authorized Netlify team.
2. Open the existing A.T.Matrix production project. Do not create a second production website.
3. Open **Deploys**.
4. Find the deploy drop zone for updating the existing site.
5. Drag the local `build` folder into the drop zone.
6. Wait for the deploy to show a successful/published status.
7. Record the deploy ID and time.

Netlify states that manually maintained sites can be updated by rebuilding locally and dragging the updated output folder to the existing site's deploy drop zone. See [Create deploys](https://docs.netlify.com/deploy/create-deploys/) and [Production deploy](https://docs.netlify.com/deploy/deploy-types/production-deploy/), accessed 2026-08-14.

### 8. Production smoke test

Use a private/incognito browser window. Test:

- `https://atmatrix-studio.com/`
- `/steam-courses`
- `/services`
- `/rnd`
- `/news`
- `/contact-us`
- direct refresh on every subpage (must not return 404)
- English and Traditional Chinese
- desktop and mobile navigation
- course pathways and detail interactions
- service and R&D cards
- news images and article details
- contact and social links
- chatbot answers and links
- `https://atmatrix-studio.com/robots.txt`
- `https://atmatrix-studio.com/sitemap.xml`

Also confirm that `/admin` is not available as an editing interface on production.

### 9. Record the release

Use [docs/RELEASE_CHECKLIST.md](docs/RELEASE_CHECKLIST.md) and record:

```text
Date/time (HKT):
Released by:
Approved by:
Summary:
Source commit or backup name:
Verification result:
Release zip location:
Netlify deploy ID:
Smoke-test result:
Rollback deploy/zip:
Search Console follow-up:
```

## Roll back a faulty deployment

Use rollback for severe display failures, missing content, broken navigation, accidental disclosure, or incorrect company information.

1. Open the existing Netlify project and its deploy history.
2. Open the last known-good successful deploy.
3. Select **Publish Deploy**.
4. Confirm the production domain immediately.
5. Record the rollback and inform the responsible owner.
6. Fix the source project locally, rerun `npm run verify`, and deploy a corrected build.

Netlify documents that a previous successful deploy can be republished using **Publish Deploy**, and that this rollback is immediate. If Git auto-publishing is enabled later, a subsequent Git production deploy can replace the rollback. See [Manage deploys: Rollbacks](https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview/#rollbacks), accessed 2026-08-14.

Do not repair the live site by editing individual generated files. The local project remains the source of truth.

## Emergency: sensitive information was published

1. Roll back to a safe deploy immediately.
2. Notify the company privacy/security owner.
3. Remove the sensitive information from the source project and assets.
4. Determine whether the affected deploy must be deleted from Netlify history.
5. Rotate any exposed password, token, or key through its owning service.
6. Document what was exposed, when, and who was notified.

See [docs/INCIDENT_RECOVERY.md](docs/INCIDENT_RECOVERY.md). Do not assume rollback erases files already downloaded, cached, or indexed.

## Optional Git-connected deployment

Git-connected deployment is recommended after repository ownership and review rules are stable. It provides traceable releases and deploy previews.

Suggested setup:

1. Confirm the official repository and production branch with management.
2. Connect that repository to the existing Netlify project.
3. Confirm build command `npm run build`.
4. Confirm publish directory `build`.
5. Confirm Node 20. The repository's `netlify.toml` declares these values.
6. Require pull-request review before merging production changes.
7. Test a deploy preview and direct-route refreshes.
8. Decide whether production auto-publishing should remain enabled.

Netlify explains that Git-connected projects build and deploy when the production branch is updated. See [Create deploys: Deploy with Git](https://docs.netlify.com/deploy/create-deploys/#deploy-with-git), accessed 2026-08-14.

Do not enable this workflow until the team agrees who may merge and who owns rollback.

## Custom domain, DNS, and HTTPS

Only the authorized domain owner should change DNS or HTTPS settings.

- Keep `https://atmatrix-studio.com` as the canonical hostname unless management approves a domain migration.
- Redirect alternate hostnames such as `www` to the canonical hostname.
- Keep HTTPS enabled and monitor certificate renewal.
- Record the domain registrar, DNS provider, renewal owner, and recovery method in a private company record.
- Never store registrar passwords or recovery codes in this repository.

If the production domain changes, update all of these before release:

- `SITE_URL` in `src/components/SEO/SEO.js`
- canonical and structured-data URLs in `public/index.html`
- every URL in `public/sitemap.xml`
- sitemap URL in `public/robots.txt`
- Netlify domain and redirect settings
- Google Search Console properties and sitemap submission
- official social/business profiles

## Deployment troubleshooting

| Problem | Resolution |
|---|---|
| Build fails | Run `npm run validate:site`, correct the first reported error, then rerun `npm run verify`. |
| Drag-and-drop publishes the wrong site | Roll back the unintended project if authorized, then open the correct existing A.T.Matrix project. |
| Direct subpage returns 404 | Confirm `build/_redirects` exists and deploy the entire rebuilt `build` folder. |
| Old content remains | Confirm the editor saved, the build was created after the save, and the newest folder reached the correct Netlify project. Test in incognito. |
| Images work locally but not online | Check filename capitalization; Netlify paths are case-sensitive. |
| New deploy is broken | Republish the last known-good successful deploy. |
| Domain or HTTPS fails | Stop content deployments and escalate to the authorized domain/Netlify owner. Avoid random DNS edits. |

## Command reference

| Command | Purpose | Publishes? |
|---|---|---|
| `npm ci` | Install locked dependencies | No |
| `npm run admin:backup` | Create a dated content backup | No |
| `npm run validate:site` | Validate content and deployment readiness | No |
| `npm run test:ci` | Run automated tests once | No |
| `npm run build` | Create optimized files under `build/` | No |
| `npm run verify` | Validate, test, and build | No |

Uploading or publishing through Netlify is the step that changes the public website.
