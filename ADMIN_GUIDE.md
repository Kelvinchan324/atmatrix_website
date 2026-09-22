# A.T.Matrix content administrator handbook

This handbook is for staff who update website content without changing React code. It covers STEAM tracks and courses, services, R&D projects, news, images, backups, bilingual checks, and handover.

The editor is local-only. Visitors cannot edit the published website, and saving in the editor does not publish anything. A separate verified build and Netlify deployment are always required.

## Daily workflow at a glance

1. Open PowerShell in the project folder.
2. Create a dated backup.
3. Start the local editor with a private password.
4. Add, edit, reorder, or delete content.
5. Check the relevant public pages in English, Traditional Chinese, and Simplified Chinese.
6. Stop the editor.
7. Run `npm run verify`.
8. Ask an authorized publisher to follow [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md).

## Requirements

- Windows computer with this project folder
- Node.js 20 LTS and npm
- permission to publish the text and images involved
- an authorized reviewer for company claims, people, partner logos, and photographs

Project folder used by the current installation:

```powershell
cd "C:\Users\User\Documents\GitHub\atmatrix_website"
```

On a new computer, install the exact approved dependencies once:

```powershell
npm ci
```

Expected result: npm finishes without a fatal error. Warnings are not the same as failure, but IT should review security or deprecation warnings during maintenance.

## Back up before editing

Run:

```powershell
npm run admin:backup
```

Expected result: PowerShell prints a new file under `backups/content/`. These dated backups are intentionally excluded from Git. Copy important release backups to company-controlled storage as well.

The editor also creates:

- `src/content/content.backup.json`: the state immediately before the latest save
- up to 30 dated backups under `backups/content/`

## Start and log in

Choose a unique password of at least 12 characters for this editing session:

```powershell
$env:LOCAL_ADMIN_PASSWORD='replace-with-a-private-12-character-password'
npm run admin
```

Then open:

<http://localhost:3000/admin>

Enter the same password. Keep the PowerShell window open while editing. Press `Ctrl+C` when finished.

Security rules:

- The editor refuses to start without a password of at least 12 characters.
- Do not place the password in a project file, screenshot, email, chat, or Git commit.
- Do not expose ports 3000 or 4174 to the internet.
- Do not use the editor over public Wi-Fi through port forwarding or remote sharing.
- Close the editor when the session ends.

## How the content database works

The main managed content is [src/content/content.json](src/content/content.json). It contains five active sections:

| Section | Purpose |
|---|---|
| `tracks` | STEAM learning pathways |
| `courses` | Courses linked to a track by `trackId` |
| `services` | Commercial and education services |
| `rnd` | Research and development projects |
| `news` | Public news articles |

The local editor validates the database before every save. It rejects missing sections, duplicate IDs within a section, missing course tracks, missing or unsupported academic levels, invalid colour values, images outside `/assets/`, and missing image files.

## Add a STEAM course

1. Select **STEAM Courses**.
2. Enter the public course title.
3. Enter a one- or two-sentence short description.
4. Select the correct track.
5. Select the approved academic level: **Foundation**, **Explorer**, **Advanced**, an approved cross-level range, or **Advanced capstone**.
6. Enter the catalog course number, target age, school form, prerequisite, and reference duration.
7. Describe a concrete learning outcome.
8. Enter a complete recommended-audience sentence.
9. Enter one topic per line. Do not type bullet symbols.
10. Upload an approved image or enter an existing `/assets/` path.
11. Check the image preview.
12. Select **Add STEAM Courses**.
13. Find the course under **Current Database** and confirm its track, academic level, and course number.
14. Use the up/down controls to set its display order.
15. Open <http://localhost:3000/steam-courses> and test the pathway, card, detail view, and image in English, Traditional Chinese, and Simplified Chinese.

Course writing standard:

- Use the same course name as approved catalogs and proposals.
- Keep the academic level, target age, school form, prerequisite, duration, and course number aligned with the approved catalog.
- Explain what a student does or creates, not only broad benefits.
- Avoid unverified certifications, outcomes, partner names, or age claims.
- Use consistent Hong Kong English spelling across related courses.
- Keep lists concise enough to scan on a phone.

## Add a track

1. Select **STEAM Tracks**.
2. Enter the public title and short description.
3. Enter a short track name for compact displays.
4. Select an accent colour with enough contrast against the dark website.
5. Save the track.
6. Add or edit courses and select the new track.
7. Test the track on both the home page and STEAM Courses page.

Important: deleting a track also deletes all courses linked to it. Make a backup and review the confirmation count before proceeding.

## Edit services

Complete:

- short description
- full service description
- one key feature per line
- one technical specification per line in `Label: Value` format
- one common application per line
- approved image
- accent colour

Example specifications:

```text
Technology: FDM and resin
Materials: PLA, PETG and TPU
Delivery: Confirmed after project review
```

Do not publish fixed prices, lead times, tolerances, certifications, or material availability unless management has approved them and the company can currently deliver them.

## Edit R&D projects

R&D content is written for potential partners and investors. Complete:

- priority and current status
- subtitle and short description
- why investment or collaboration matters
- core technologies
- next measurable milestones
- what investment supports
- possible commercial paths
- evidence or metrics used to evaluate progress
- approved image and accent colour

Separate current facts from goals. Use terms such as "planned", "target", or "under development" for work that is not complete. Never publish confidential technical details, investor documents, patent-sensitive information, or unsupported performance claims.

## Add news

1. Enter a clear title, date, and category.
2. Write a short description that can stand alone on a card.
3. Write the full article with the most important facts first.
4. Enter one topic tag per line.
5. Upload the approved image.
6. Write image alternative text describing what is visible.
7. Confirm names, titles, organization names, dates, and event locations.
8. Confirm permission to publish identifiable people and third-party logos.
9. Test the article on the News page and home-page news section.

Do not put private phone numbers, student lists, email addresses, visitor badges, unreleased products, or confidential screens into an image.

## Image standard

Accepted upload formats: PNG, JPG/JPEG, WebP, and GIF. Maximum upload size: 10 MB. Recommended production standard:

- use WebP for photographs when practical
- normally keep web images below 500 KB
- use descriptive lowercase filenames with hyphens
- keep the whole subject inside the crop-safe area
- avoid text embedded in an image when the same text can be HTML
- confirm copyright and publication permission
- remove location, device, or personal metadata from sensitive photographs
- write meaningful alternative text for news and content images

Uploaded files are stored in `public/assets/uploads/` and become public after deployment.

## Edit, reorder, and delete

- Select **Edit**, change the fields, then select **Save changes**.
- Reordering saves immediately and creates a backup.
- Select **Delete** only after checking the title and making a dated backup.
- Deleting an item from the database does not automatically remove its old image file.
- Ask IT to review unused assets periodically; administrators should not delete asset files manually.

## Chinese content

The admin form currently edits the main English content. Existing Traditional Chinese translations are stored by item ID in [src/content/zhHantContent.js](src/content/zhHantContent.js). Simplified Chinese is generated from the Traditional Chinese text when a visitor chooses **简中**.

Current behaviour:

- Editing English does not automatically update the Traditional Chinese translation.
- A new item without a matching Chinese entry falls back to English in Chinese mode.
- An IT maintainer must add or update the corresponding translation while keeping the same item ID.
- After Traditional Chinese is updated, the Simplified Chinese version updates automatically. Review technical terms and Mainland Chinese wording before release.

Before every release, switch between **ENG**, **繁中**, and **简中** and check the changed content. Automatic character conversion still requires human review for technical terms, company names, course outcomes, and investment language.

## Preview and verify

While the editor is running, inspect:

- `/`
- `/steam-courses`
- `/services`
- `/rnd`
- `/news`
- `/contact-us`

Check desktop and a narrow mobile-sized window, all three languages, images, keyboard navigation, hover interactions, links, and modal/detail content.

Stop the editor with `Ctrl+C`, then run:

```powershell
npm run verify
```

This command validates content, Chinese translation coverage, routes, SEO files, images, admin security, Netlify settings, tests, and the production build. A successful build does not publish the website.

## Recover from a mistake

### Undo the latest save

1. Stop the editor with `Ctrl+C`.
2. Make a copy of the current broken file for investigation.
3. Restore the automatic backup:

```powershell
Copy-Item src\content\content.json src\content\content.problem.json
Copy-Item src\content\content.backup.json src\content\content.json
npm run validate:site
```

### Restore an older dated backup

```powershell
Get-ChildItem backups\content | Sort-Object LastWriteTime -Descending
Copy-Item "backups\content\content-CHOSEN-TIMESTAMP.json" src\content\content.json
npm run validate:site
```

Do not restore while another administrator is editing.

## Troubleshooting

| Problem | Resolution |
|---|---|
| Editor says a password is required | Set `LOCAL_ADMIN_PASSWORD` to at least 12 characters in the same PowerShell window. |
| `/admin` shows the normal website | Stop other development servers and run `npm run admin`, not `npm start`. |
| Login fails | Stop and restart the editor with the intended password; browser tokens expire when the local server stops. |
| Port 3000 is already in use | Stop the older React/Node process before restarting; do not accept a different port for this editor. |
| Save is rejected | Read the complete validation message. Fix the missing field, track, colour, or image path. |
| Image upload is rejected | Use PNG, JPG/JPEG, WebP, or GIF no larger than 10 MB. |
| Image is missing after deployment | Check filename capitalization and verify the file exists under `public/assets/`. |
| Chinese mode shows English | Ask IT to add the same item ID to `zhHantContent.js`. |
| A wrong item was deleted | Stop editing and restore the newest valid backup. |
| Build fails | Run `npm run validate:site`, then follow [OPERATIONS_GUIDE.md](OPERATIONS_GUIDE.md#build-or-validation-failure). |

## Quick command reference

| Command | Purpose | Publishes? |
|---|---|---|
| `npm ci` | Install exact dependencies from the lock file | No |
| `npm run admin:backup` | Create a dated content backup | No |
| `npm run admin` | Start the local content editor | No |
| `npm run validate:site` | Validate content, assets, routes, SEO, and deployment settings | No |
| `npm run verify` | Validate, test, and create the production build | No |
| `npm run build` | Create the `build/` folder without the extra validation/test steps | No |

For a one-page Traditional Chinese checklist, see [docs/ADMIN_QUICKSTART_ZH-HANT.md](docs/ADMIN_QUICKSTART_ZH-HANT.md).
