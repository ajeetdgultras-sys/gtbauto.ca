import type {APIRoute} from 'astro';
import {services} from '../lib/content';
import {publishedPosts,articleUrl} from '../lib/blog';
import {serviceSubtypes,subtypeUrl} from '../lib/service-subtypes';
import {detailingServices,detailUrl} from '../lib/detailing';
export const GET:APIRoute=()=>{
 const origin=import.meta.env.PUBLIC_SITE_URL;
 const paths=['/','/about/','/contact/','/services/','/book-appointment/','/blog/',...detailingServices.map(d=>detailUrl(d.slug)),...serviceSubtypes.map(subtypeUrl),...services.map(s=>'/services/'+s.slug+'/'),...publishedPosts.map(articleUrl)];
 const urls=origin?paths.map(p=>'<url><loc>'+new URL(p,origin).href+'</loc></url>').join(''):'';
 return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls+'</urlset>',{headers:{'Content-Type':'application/xml; charset=utf-8'}});
};
