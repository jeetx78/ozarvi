# OZARVI — Firebase App Hosting deployment

This is the integrated Next.js project assembled from the files supplied for review.

## Project structure

- `src/app/page.tsx` — OZARVI homepage
- `src/app/layout.tsx` — root layout and SEO/social metadata
- `src/app/globals.css` — existing site styles
- `src/app/robots.ts` and `src/app/sitemap.ts` — crawl directives and sitemap
- `public/ozarvi-wordmark.png` and `public/ozarvi-symbol.png` — supplied brand assets
- `apphosting.yaml` — Firebase App Hosting runtime configuration
- `.nvmrc` — Node.js 22

## Before deployment

1. Confirm that `ozarvi.com` is the final canonical domain.
2. Replace `hello@ozarvi.com` in `apphosting.yaml` and `.env.example` with a mailbox you control. The current contact form opens the visitor's email application; it does not send submissions to a server.
3. Review the technology, service, and project descriptions in the homepage for factual accuracy.
4. Run `npm ci`, `npm run build`, and `npm run lint` locally using Node.js 22. Resolve all errors before connecting production deployment.
5. Push the complete project to a private GitHub repository. Do not commit `.env.local`, credentials, API keys, service-account files, or other secrets.
6. Create a Firebase App Hosting backend from the repository and deploy first to its generated `hosted.app` address. Smoke-test before connecting the custom domain.
7. Firebase App Hosting requires the Blaze billing plan. Have the billing owner approve the upgrade and configure budget alerts. Alerts are notifications, not hard spending caps.
8. When adding the custom domain, follow the exact DNS records shown by Firebase. Preserve existing GoDaddy email MX, SPF, DKIM and DMARC records. Do not change nameservers as a shortcut.

## Runtime configuration

`apphosting.yaml` starts with zero minimum instances to allow scale-to-zero and a maximum of three instances as an initial modest limit. These are starting settings, not a cost guarantee. Tune them after observing traffic and latency.

The contact email is intentionally public because it is used in a `mailto:` link. Never put private API credentials in a `NEXT_PUBLIC_` variable. Store server-side secrets in Secret Manager and reference them from App Hosting configuration.

## Important scope note

The supplied site currently has a client-side `mailto:` enquiry form, no server-side form handler, no admin portal, and no authentication. No Firebase Authentication or Admin SDK has been added because the supplied code does not require an admin area.
