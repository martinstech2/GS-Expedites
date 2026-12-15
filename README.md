# GS-Expedites

Canadian freight brokerage marketing website. Next.js App Router + TypeScript, with original GS Expedites brand, responsive CSS, Lucide icons, local Fontsource variable fonts and optimized Pexels editorial photos.

## Development
Node 22 or newer. Run npm install, npm run dev, npm test, npm run typecheck, npm run build. Production build runs validation unit tests first.

## Configuration
- config/company.ts: temporary virtual Montréal address, phone/email placeholders, positioning and service confirmation notice.
- config/content.ts: service inquiry categories, industry copy, regions and resources. Confirm supported categories and carrier authority before changing inquiry-only language.
- NEXT_PUBLIC_SITE_URL: confirmed production URL; Vercel production URL is fallback. Preview indexing disabled.
- RESEND_API_KEY: secret API key with sending permission.
- INQUIRY_FROM_EMAIL: verified Resend sender/domain address.
- INQUIRY_TO_EMAIL: confirmed business recipient.
- Without all three email variables, forms are visibly disabled and the API returns 503 for valid submissions. Resend acceptance is not guaranteed inbox delivery.
- Add abuse/rate-limit protection at infrastructure level and test real email delivery before enabling public forms. No database or inquiry storage is provided.
- Review privacy and terms drafts, Quebec French-language requirements, brokerage authority, cross-border arrangements, privacy contact, and address before commercial launch. No credentials, certifications, reviews or statistics are invented.

## Image assets
Pexels commercial-use stock photos, organized in `config/media.json` by page and placement. Source and license: https://www.pexels.com/license/ . Each ID identifies its source photo (https://www.pexels.com/photo/{id}/). Images are optimized through Next Image. The automated media audit enforces unique IDs and descriptive alt text. Keep this registry current when replacing photos.

## QA
Verify each route, navigation, keyboard/mobile menus, form validation and unconfigured/failed provider behavior, image loading, reduced-motion, robots/sitemap, responsive layout and Lighthouse. Do not report a score without actual measurements.
