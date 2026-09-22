# Contributing

## Recommended workflow

1. Pull the latest `master` branch.
2. Create a short-lived branch such as `feature/course-update` or `fix/mobile-header`.
3. Make and review your changes locally.
4. Run `npm run verify`.
5. Commit with a clear message and open a pull request.
6. Ask at least one partner to review before merging.

## Content and assets

- Keep public images and videos in the relevant folder under `public/`.
- Use descriptive, lowercase filenames with hyphens.
- Compress large media before committing it; GitHub rejects individual files larger than 100 MB.
- Confirm that the team has permission to publish every photo, logo, and video.
- Update `public/videos/video-list.json` when adding or renaming gallery videos.
- Run `npm run validate:site` after changing managed content, public routes, SEO metadata, sitemap, structured data, or Netlify settings.

## Code conventions

- Follow the existing React and CSS structure.
- Prefer reusable components over duplicated markup.
- Include useful alternative text for images and labels for interactive controls.
- Never commit credentials, private customer data, dependency folders, or generated builds.

## Pull request checklist

- The page works on desktop and mobile layouts.
- Links, images, video controls, and direct route visits work.
- Browser developer tools show no new errors.
- `npm run verify` passes.
- Any new public content has been approved for publication.
