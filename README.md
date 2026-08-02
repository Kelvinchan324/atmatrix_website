# A.T.Matrix website

The public website for A.T.Matrix, a Hong Kong STEAM education and robotics company. The site presents our courses, engineering services, research projects, team, and contact information.

## View the website

[Open the A.T.Matrix website](https://atmatrix.hk/)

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

## Project structure

- `src/components/` contains shared layout and home-page components.
- `src/pages/` contains route-level pages.
- `public/assets/` contains images and page videos.
- `public/videos/` contains the video gallery and its metadata.

## Working together

Create a branch for each change, keep commits focused, and open a pull request for review. See [CONTRIBUTING.md](CONTRIBUTING.md) for the recommended workflow.

Do not commit passwords, API keys, `.env` files, `node_modules/`, or the generated `build/` folder. If the site later needs environment variables, document safe placeholder names in `.env.example` and store real values in the deployment platform or GitHub Actions secrets.

## Deployment note

This is a client-side React application using `BrowserRouter`. The production host must serve `index.html` for unknown routes so that direct visits such as `/services` work. If deploying under a repository subpath instead of a custom domain, configure the app's base path before deployment.

## Ownership

Copyright A.T.Matrix. No open-source license has been granted. Add a license only after the partners agree how outside parties may reuse the code.
