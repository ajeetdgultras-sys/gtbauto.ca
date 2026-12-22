# GTB AUTO — Calgary

Astro static site, with custom CSS animation and locally served vehicle imagery, fonts and European marque marks. The five core service pages, eight detailing pages, five European and car-wash service subpages, and blog articles are pre-rendered HTML. Service pages include dedicated title/description, breadcrumbs, Service JSON-LD, a contextual request form and internal links. All photos are illustrative; replace with approved GTB AUTO photographs at launch. Logos indicate marque identity, not manufacturer affiliation or confirmed service coverage.

## Local development
- npm ci
- npm run dev:local
- npm run build

## Hostinger deployment
The private preview intentionally emits noindex/nofollow and disallows crawling. Set PUBLIC_SITE_URL to the verified production HTTPS domain before building for public launch (e.g., in the deployment build environment). This enables production canonical URLs. Indexing and sitemap population remain disabled unless GTB_INDEXING_ENABLED=true. Upload the contents of dist/ to the correct Hostinger public directory, or configure the Hostinger build/deployment workflow supported by the plan. Ensure old URLs have appropriate redirects where relevant. Do not overwrite a live site until backup and authorization.

The appointment forms are client-side previews only and do not send or store data; connect a validated, spam-protected backend to the confirmed destination before production. Add verified phone, street address, hours, actual service coverage, customer reviews, privacy information and analytics/consent configuration at launch. Add appropriate structured data based on verified business information. Check desktop/mobile layouts and real-world Core Web Vitals after deployment.

The site uses Simple Icons and legacy Simple Icons for monochrome marque identification. Font licences are in public/fonts.

## Blog publishing workflow
The central catalogue is `src/lib/blog.ts`. Add a post with a unique slug, category, SEO title and description, image and alt text, article sections, useful links, and the actual publication date (ISO YYYY-MM-DD). Use `status: 'draft'` until approved, then switch to `published`. Published entries automatically populate their article URL, category filters, the three latest homepage cards, related posts, article metadata and the sitemap. The homepage is not edited separately. Dates on migrated guides are omitted until confirmed. Run `npm run build` before deployment.

## Source control
Mirror each reviewed and built update to `https://github.com/ajeetdgultras-sys/gtbauto.ca` on `main`, using a normal commit against the current repository head, never a force push. Do not include credentials, local preview configuration or private deployment manifests.

## SEO workspace and launch
Every `npm run build` now includes the automated SEO audit. Open `reports/seo-audit.html` locally for the searchable page inventory, editable title/description/canonical/index settings, and export. Import the exported JSON using `npm run seo:import -- /path/to/seo-overrides.json` and rebuild. Reports are not deployed. See [Calgary search intent map](docs/seo-keyword-map.md) and [production launch checklist](docs/seo-launch-checklist.md).

## Public access, indexing disabled (Hostinger)

The official domain serves the full website from `dist/` without a password. Old GTB_REVIEW_MODE and GTB_REVIEW_PASSWORD variables are ignored and can be removed from hPanel.

Set `PUBLIC_SITE_URL=https://gtbauto.ca` and leave `GTB_INDEXING_ENABLED` unset or false. Build with `npm run build`; if using Node runtime, its entry is `server.mjs`.

Every page emits noindex/nofollow, the sitemap is empty, and public robots.txt allows crawlers to read noindex. The Node server and Apache-compatible configuration additionally set X-Robots-Tag. Noindex is not a privacy or security control.

After explicit owner approval for indexing, set `GTB_INDEXING_ENABLED=true` and redeploy. Verify canonical URLs, robots.txt and sitemap before submitting to search engines. Keep the separate ChatGPT Sites preview private and GitHub Pages as a holding page.
