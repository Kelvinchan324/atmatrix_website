# A.T.Matrix website

The public website for A.T.Matrix, a Hong Kong STEAM education and robotics company. The site presents our courses, engineering services, research projects, team, and contact information.

## View the website

- [GitHub Pages test site](https://kelvinchan324.github.io/atmatrix_website/)
- [Production website](https://atmatrix-studio.com/)

## Operations and handover

- [Website operations handbook](OPERATIONS_GUIDE.md)
- [Content administrator guide](ADMIN_GUIDE.md)
- [Traditional Chinese admin quickstart](docs/ADMIN_QUICKSTART_ZH-HANT.md)
- [Netlify deployment guide](DEPLOYMENT_GUIDE.md)
- [SEO and Google Search guide](SEO_GUIDE.md)
- [Release checklist](docs/RELEASE_CHECKLIST.md)
- [Security and maintenance checklist](docs/SECURITY_MAINTENANCE.md)
- [Incident and recovery guide](docs/INCIDENT_RECOVERY.md)

## Requirements

- Node.js 20 LTS
- npm 10 or later

## Local development

1. Clone the repository.
2. Run `npm ci` to install the exact dependency versions in `package-lock.json`.
3. Run `npm start`.
4. Open `http://localhost:3000`.

## Quality checks

- `npm run validate:site` checks managed content, Traditional Chinese coverage, referenced images, routes, SEO, sitemap, structured data, admin security, and Netlify configuration.
- `npm run test:ci` runs the non-interactive test suite.
- `npm run build` creates an optimized production build in `build/`.
- `npm run verify` runs validation, tests, and the production build in order. Use this before every release.

## Local content editor

Create a backup, choose a private password of at least 12 characters, and start the editor:

```powershell
npm run admin:backup
$env:LOCAL_ADMIN_PASSWORD='replace-with-a-private-12-character-password'
npm run admin
```

Open `http://localhost:3000/admin`. Saving changes does not publish them; follow the deployment handbook after `npm run verify` passes.

GitHub Actions runs both checks for every pull request and for pushes to `master` or `main`.

## GitHub Pages test deployment

The repository includes `.github/workflows/pages.yml`. After pushing the project to GitHub:

1. Open the repository's **Settings → Pages**.
2. Under **Build and deployment**, select **GitHub Actions** as the source.
3. Push to `master` or `main`, or manually run **Deploy GitHub Pages test site** from the Actions tab.
4. When the workflow finishes, open the [GitHub Pages test site](https://kelvinchan324.github.io/atmatrix_website/).

The test site uses hash-based URLs such as `/#/services`. This allows every page to work on GitHub Pages without affecting the production website.

## Project structure

- `src/components/` contains shared layout and home-page components.
- `src/pages/` contains route-level pages.
- `public/assets/` contains images and page videos.
- `public/videos/` contains the video gallery and its metadata.

## Working together

Create a branch for each change, keep commits focused, and open a pull request for review. See [CONTRIBUTING.md](CONTRIBUTING.md) for the recommended workflow.

Do not commit passwords, API keys, `.env` files, `node_modules/`, or the generated `build/` folder. If the site later needs environment variables, document safe placeholder names in `.env.example` and store real values in the deployment platform or GitHub Actions secrets.

## Deployment note

This client-side React application uses normal browser routes on the production domain and hash-based routes only on GitHub Pages. The production host must serve `index.html` for direct visits to routes such as `/services`; the GitHub Pages test requires no rewrite rules.

## Search engine setup

The production build includes page-specific metadata, canonical URLs, organization structured data, `robots.txt`, and `sitemap.xml`. After deploying to `https://atmatrix-studio.com/`:

1. Add and verify the domain in Google Search Console.
2. Submit `https://atmatrix-studio.com/sitemap.xml`.
3. Inspect the home page and important routes, then request indexing.
4. Make sure the production host serves `index.html` for direct visits to React routes such as `/services`.

The GitHub Pages test workflow blocks search indexing to prevent the test copy from competing with the production domain.

## Ownership

Copyright A.T.Matrix. No open-source license has been granted. Add a license only after the partners agree how outside parties may reuse the code.
