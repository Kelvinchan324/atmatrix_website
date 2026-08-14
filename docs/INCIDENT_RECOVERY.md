# Website incident and recovery guide

Use this guide when the production website is broken, incorrect, unavailable, or exposes information that should not be public.

## Severity

### Critical

- credentials, personal data, or confidential documents are public
- domain or Netlify account appears compromised
- malicious content or redirects appear

Action: notify the account/security owner immediately, contain access, roll back when safe, and rotate exposed credentials.

### High

- production navigation is unusable
- major pages return errors
- materially false company information is public

Action: roll back to the last known-good deploy and correct the source project.

### Normal

- typo, isolated missing image, or minor layout issue

Action: document, fix locally, verify, and release through the normal workflow.

## Immediate response

1. Record HKT time, reporter, affected URLs, screenshots, and deploy ID.
2. Do not make random live changes.
3. Confirm whether the issue is local, Netlify-wide, DNS-related, or content-related.
4. For a bad deploy, publish the last known-good successful Netlify deploy.
5. For sensitive information, escalate and assess deploy-history deletion and credential rotation.
6. Verify the production domain in an incognito window.

## Restore local content

Preserve the broken version first:

```powershell
Copy-Item src\content\content.json src\content\content.incident.json
Get-ChildItem backups\content | Sort-Object LastWriteTime -Descending
```

Restore the chosen backup:

```powershell
Copy-Item "backups\content\content-CHOSEN-TIMESTAMP.json" src\content\content.json
npm run verify
```

Then deploy the corrected build only after approval.

## Domain or HTTPS incident

- Do not repeatedly edit DNS records.
- Contact the authorized registrar/DNS/Netlify owner.
- Preserve screenshots and current DNS values.
- Confirm domain renewal and nameserver status.
- Check for unauthorized account changes.
- Record every authorized corrective action.

## After recovery

- confirm all public routes, languages, media, contact links, robots, and sitemap
- record the restored deploy ID and corrected source state
- identify the root cause and detection gap
- update the relevant checklist or validation rule
- rotate credentials if exposure was possible
- review whether cached or indexed information requires further action

## Incident record template

```text
Incident ID:
Start/end time (HKT):
Reporter:
Severity:
Affected URLs/services:
Observed symptoms:
Last known-good deploy:
Containment action:
Recovery action:
Credentials/data involved:
Owner notifications:
Root cause:
Prevention/checklist update:
Final approver:
```
