export const company = {
 name:'GS Expedites',
 positioning:'Canadian freight brokerage',
 market:'Canada',
 location:'Calgary, Alberta',
 city:'Calgary',
 address:{line1:'3016 5 Ave NE',line2:'Calgary, AB',country:'Canada',region:'AB'},
 phone:'888-242-7932',
 phoneHref:'tel:+18882427932',
 email:'info@gsexpedite.com',
 logo:'/images/gs-expedite-logo.webp',
 serviceStatus:'Freight categories are available for inquiry only. Carrier capacity, route, equipment and regulatory requirements must be confirmed before booking.',
};
const configured = process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? 'https://'+process.env.VERCEL_PROJECT_PRODUCTION_URL : '');
export const siteUrl = configured ? configured.replace(/\/$/,'') : '';
export const indexable = !!siteUrl && process.env.VERCEL_ENV !== 'preview' && process.env.VERCEL_ENV !== 'development';
export const contactConfigured = () => Boolean(process.env.RESEND_API_KEY && process.env.INQUIRY_FROM_EMAIL && process.env.INQUIRY_TO_EMAIL);
