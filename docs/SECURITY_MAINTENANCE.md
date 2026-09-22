# Website security and maintenance checklist

This site is static in production, but its accounts, source files, assets, and local admin workflow still require protection.

## Before every admin session

- Create a dated backup with `npm run admin:backup`.
- Use a private session password of at least 12 characters.
- Confirm no one else is editing the same project copy.
- Confirm images and documents contain no confidential information.

## Before every release

- Run `npm run verify`.
- Review `git status` and the changed-file list.
- Search reviewed changes for accidental credentials or personal data.
- Confirm the production build does not use `REACT_APP_LOCAL_ADMIN=true`.
- Keep a release archive and known-good rollback deploy.

## Monthly

- Review Netlify, GitHub, domain, and Search Console access.
- Remove access no longer required.
- Check domain/HTTPS health and renewal ownership.
- Review dependency alerts; test upgrades in a separate branch.
- Test contact/social links and direct routes.
- Confirm backups and release archives are readable.

## Quarterly

- Restore a backup in a safe copy and run `npm run validate:site`.
- Review public assets for obsolete or accidentally sensitive files.
- Review all third-party scripts, fonts, embeds, and chatbot behaviour.
- Review address, team, service, and research claims.
- Confirm the incident-contact list is current.

## Prohibited practices

- Do not publish from an unreviewed or failing build.
- Do not store passwords or API keys in code or Markdown.
- Do not expose the local admin port to the internet.
- Do not use production as a file-sharing location.
- Do not blindly run dependency-fix commands that introduce major changes.
- Do not delete unfamiliar files from a dirty working tree.
- Do not change DNS, domain, or Netlify ownership without authorization and a rollback plan.

## Dependency updates

1. Read the release/security advisory.
2. Create a separate branch and content backup.
3. Update the smallest necessary dependency set.
4. Run `npm run verify`.
5. Perform manual desktop/mobile smoke tests.
6. Review the dependency lock-file diff.
7. Obtain review before merging or deploying.

Avoid using `npm audit fix --force` without understanding the proposed major-version changes.

## Credential exposure

If a credential is exposed:

1. Treat it as compromised.
2. Revoke or rotate it in the owning service.
3. Remove it from current files.
4. Assess Git history, release archives, and deployed assets.
5. Notify the responsible account/security owner.
6. Record the incident without copying the secret into the record.

Deleting the visible text alone does not invalidate a leaked credential.
