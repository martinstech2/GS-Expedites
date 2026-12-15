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

## Photography
Pexels free commercial-use editorial photos, illustrative only. No ownership or endorsement implied. Source: https://www.pexels.com/license/ . Photo IDs correspond to the original Pexels pages, e.g. https://www.pexels.com/photo/a-truck-on-the-road-8994766/ (Braeson Holland, Jaffray BC). Other photos: 40650628, 34585120, 5410923, 28438301, 193667, 1267338, 36003983, 31780877, 4487383, 5959507, 31780878, 32407077, 5156696, 36122959, 12278576, 34221998. Remote CDN, optimized through Next Image. Review image crops and third-party marks before launch.

## QA
Verify each route, navigation, keyboard/mobile menus, form validation and unconfigured/failed provider behavior, image loading, reduced-motion, robots/sitemap, responsive layout and Lighthouse. Do not report a score without actual measurements.
