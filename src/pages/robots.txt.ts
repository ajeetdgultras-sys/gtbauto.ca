import type {APIRoute} from 'astro';
import {siteOrigin,indexingEnabled} from '../lib/seo';
export const GET:APIRoute=()=>{
 // Allow public crawlers to read noindex directives.
 const body=siteOrigin?'User-agent: *\nAllow: /\n'+(indexingEnabled?'Sitemap: '+new URL('/sitemap.xml',siteOrigin).href+'\n':''):'User-agent: *\nDisallow: /\n';
 return new Response(body,{headers:{'Content-Type':'text/plain; charset=utf-8'}});
};
