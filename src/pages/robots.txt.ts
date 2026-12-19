import type {APIRoute} from 'astro';
import {siteOrigin,clientReview} from '../lib/seo';
export const GET:APIRoute=()=>{
 const body=siteOrigin&&!clientReview?'User-agent: *\nAllow: /\nSitemap: '+new URL('/sitemap.xml',siteOrigin).href+'\n':'User-agent: *\nDisallow: /\n';
 return new Response(body,{headers:{'Content-Type':'text/plain; charset=utf-8'}});
};
