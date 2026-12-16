export const company = {
 name:'GS Expedites',
 positioning:'Canadian freight brokerage',
 market:'Canada',
 address:{line1:'1200 Boulevard René-Lévesque O, Suite 1800',line2:'Montréal, QC H3B 4W8',country:'Canada',status:'Temporary virtual business address — not a staffed office or confirmed operating location.'},
  phone: '+1 234 567 8901' as string | null,
  email: 'info@gsexpedites.com' as string | null,
 serviceStatus:'Freight categories are available for inquiry only. Carrier capacity, route, equipment and regulatory requirements must be confirmed before booking.',
};
const configured = process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? 'https://'+process.env.VERCEL_PROJECT_PRODUCTION_URL : '');
export const siteUrl = configured ? configured.replace(/\/$/,'') : '';
export const indexable = !!siteUrl && process.env.VERCEL_ENV !== 'preview' && process.env.VERCEL_ENV !== 'development';
export const contactConfigured = () => Boolean(process.env.RESEND_API_KEY && process.env.INQUIRY_FROM_EMAIL && process.env.INQUIRY_TO_EMAIL);
