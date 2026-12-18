import type {APIRoute} from 'astro';
import {siteOrigin} from '../lib/seo';
export const GET:APIRoute=()=>{
 const body=siteOrigin?'User-agent: *\nAllow: /\nSitemap: '+new URL('/sitemap.xml',siteOrigin).href+'\n':'User-agent: *\nDisallow: /\n';
 return new Response(body,{headers:{'Content-Type':'text/plain; charset=utf-8'}});
};
