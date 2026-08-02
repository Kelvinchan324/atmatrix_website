# A.T.Matrix website

The public website for A.T.Matrix, a Hong Kong STEAM education and robotics company. The site presents our courses, engineering services, research projects, team, and contact information.

## View the website

- [GitHub Pages test site](https://kelvinchan324.github.io/atmatrix_website/)
- [Production website](https://atmatrix-studio.com/)

## Requirements

- Node.js 20 LTS
- npm 10 or later

## Local development

1. Clone the repository.
2. Run `npm ci` to install the exact dependency versions in `package-lock.json`.
3. Run `npm start`.
4. Open `http://localhost:3000`.

## Quality checks

- `npm run build` creates an optimized production build in `build/`.
- `npm run test:ci` runs the non-interactive test suite.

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

This is a client-side React application using hash-based routes so it works on GitHub Pages and other static hosts without server rewrite rules. The GitHub Pages build is configured for the `/atmatrix_website/` repository subpath.

## Ownership

Copyright A.T.Matrix. No open-source license has been granted. Add a license only after the partners agree how outside parties may reuse the code.
