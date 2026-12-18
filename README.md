# GTB AUTO — Calgary

Astro static site, with custom CSS animation and locally served vehicle imagery, fonts and European marque marks. The five core service pages, eight detailing pages, five European and car-wash service subpages, and blog articles are pre-rendered HTML. Service pages include dedicated title/description, breadcrumbs, Service JSON-LD, a contextual request form and internal links. All photos are illustrative; replace with approved GTB AUTO photographs at launch. Logos indicate marque identity, not manufacturer affiliation or confirmed service coverage.

## Local development
- npm ci
- npm run dev:local
- npm run build

## Hostinger deployment
The private preview intentionally emits noindex/nofollow and disallows crawling. Set PUBLIC_SITE_URL to the verified production HTTPS domain before building for public launch (e.g., in the deployment build environment). This enables canonical URLs, robots.txt and the sitemap. Upload the contents of dist/ to the correct Hostinger public directory, or configure the Hostinger build/deployment workflow supported by the plan. Ensure old URLs have appropriate redirects where relevant. Do not overwrite a live site until backup and authorization.

The appointment forms are client-side previews only and does not send or store data; connect a validated, spam-protected backend to the confirmed destination before production. Add verified phone, street address, hours, actual service coverage, customer reviews, privacy information and analytics/consent configuration at launch. Add appropriate structured data based on verified business information. Check desktop/mobile layouts and real-world Core Web Vitals after deployment.

The site uses Simple Icons and legacy Simple Icons for monochrome marque identification. Font licences are in public/fonts.
