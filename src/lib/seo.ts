/** Central per-page SEO controls. Keep publication fields factual and reviewed. */
export type PageSEO={title?:string;description?:string;image?:string;index?:boolean;canonicalPath?:string;modified?:string};
import overrides from '../../config/seo-overrides.json';
export const pageSeoOverrides:Record<string,PageSEO>=overrides;
const configuredOrigin=import.meta.env.PUBLIC_SITE_URL?.replace(/\/+$/,'');
if(configuredOrigin&&(!/^https:\/\/[a-z0-9.-]+(?::443)?$/i.test(configuredOrigin)||/\.chatgpt\.site$/i.test(configuredOrigin)))throw new Error('PUBLIC_SITE_URL must be the verified public HTTPS origin, not the private preview.');
export const siteOrigin=configuredOrigin;
// Public-domain builds stay out of search engines until the client approves launch.
export const indexingEnabled=Boolean(configuredOrigin)&&process.env.GTB_INDEXING_ENABLED==='true';
export const previewOrigin='https://gtb-auto-calgary.ajeetmauray424.chatgpt.site';
export const pathOf=(path:string)=>path==='/'?'/':path.replace(/\/+$/,'')+'/';
export const canonicalPath=(path:string)=>pathOf(pageSeoOverrides[pathOf(path)]?.canonicalPath||path);
export const indexable=(path:string)=>pageSeoOverrides[pathOf(path)]?.index!==false;
export const absolute=(path:string)=>new URL(path,siteOrigin||previewOrigin).href;
export const pageMetadata=(path:string,fallback:PageSEO)=>({...fallback,...pageSeoOverrides[pathOf(path)]});
export const seoConfig={
 googleVerification:import.meta.env.PUBLIC_GOOGLE_SITE_VERIFICATION||'',
 bingVerification:import.meta.env.PUBLIC_BING_SITE_VERIFICATION||'',
 // IDs are public settings, never credentials. Prefer GTM or direct GA4, not both.
 gtm: /^GTM-[A-Z0-9]+$/.test(import.meta.env.PUBLIC_GTM_ID||'')?import.meta.env.PUBLIC_GTM_ID:'',
 ga4: /^G-[A-Z0-9]+$/.test(import.meta.env.PUBLIC_GA4_ID||'')?import.meta.env.PUBLIC_GA4_ID:'',
 clarity: /^[a-z0-9]{5,20}$/i.test(import.meta.env.PUBLIC_CLARITY_ID||'')?import.meta.env.PUBLIC_CLARITY_ID:'',
 // Fill only with the verified GTB AUTO Business Profile URL (never another shop's listing).
 businessProfile:/^https:\/\//i.test(import.meta.env.PUBLIC_GOOGLE_BUSINESS_PROFILE_URL||'')?import.meta.env.PUBLIC_GOOGLE_BUSINESS_PROFILE_URL:''
};
