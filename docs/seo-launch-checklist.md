# Production SEO checklist

## Ready in source
- 41 static HTML pages; native crawlable links; page titles, descriptions, canonical controls, per-page index controls, social metadata, business/service/breadcrumb/article and visible FAQ structured data.
- Metadata overrides: config/seo-overrides.json. Build creates reports/seo-audit.html and reports/seo-audit.json, offline and never part of the public site. Open HTML locally to inspect routes and edit metadata. Export then run `npm run seo:import -- /path/to/export.json` and rebuild. Audit rejects broken links, missing metadata, duplicate titles/descriptions, missing H1, invalid sitemap, orphans, invalid canonicals and redirects.
- Existing route URLs preserved. config/redirects.json defines optional exact aliases, compiled into dist/.htaccess for Apache/LiteSpeed production builds. Test redirects and 404 response status after upload.
- Contact address, telephone and email are consistent with client-provided business details. Add verified opening hours, qualifications, warranty, real photography and verified reviews when available; never invent them.
- Optimized local image/fonts, lazy images, stable layouts, click-to-load map, accessible motion controls and optional consent-aware analytics. The private preview does not load measurement scripts.
- Blog catalogue updates homepage and sitemap automatically when approved posts are published.

## Hostinger
1. Confirm domain and backup any live site. Set the verified HTTPS public origin in build environment, e.g. `PUBLIC_SITE_URL=https://gtbauto.ca npm run build`. Leave unset for owner-only preview.
2. Configure owner-approved values from .env.example. Verification meta values and GA4/GTM/Clarity IDs are not credentials. Use GTM or direct GA4, not both. Consent settings must be reflected in any GTM tags.
3. Upload **contents** of dist to public directory, including .htaccess when supported. Confirm HTTPS, expected canonical host, no unintended noindex, sitemap and robots fetch, working 301 redirects and true 404 response.
4. Verify Google Search Console and Bing Webmaster Tools ownership; submit sitemap there. Do not submit private preview. IndexNow is optional after public domain ownership and key are verified; it is not a Google indexing API.
5. Connect verified Google Business Profile URL, ensure NAP/hours match, obtain real review and shop imagery. Claim only confirmed services and trust evidence.
6. Connect secure server-side appointment endpoint, validate/spam-protect requests, send to info@gtbauto.ca and lead dashboard. Current forms prepare an email draft, not confirmed submissions. Add a conversion event only after verified successful backend response. No PII in analytics.
7. Confirm privacy and consent implementation with business owner, tag configurations and actual data flow. Validate measurement with Tag Assistant and analytics debugging. Test mobile and desktop on production, run PageSpeed Insights and schema validation, monitor real Core Web Vitals and indexing.
8. Run npm build on every content update (audit embedded), mirror reviewed source changes to the authorized GitHub repo and deploy using approved hosting flow.
