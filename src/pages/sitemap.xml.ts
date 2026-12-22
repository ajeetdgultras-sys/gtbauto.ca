import type {APIRoute} from 'astro';
import {services} from '../lib/content';
import {publishedPosts,articleUrl} from '../lib/blog';
import {serviceSubtypes,subtypeUrl} from '../lib/service-subtypes';
import {detailingServices,detailUrl} from '../lib/detailing';
import {siteOrigin,indexingEnabled,indexable,canonicalPath,pageSeoOverrides} from '../lib/seo';
const xml=(v:string)=>v.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&apos;');
export const GET:APIRoute=()=>{
 const paths=['/','/about/','/contact/','/locations/south-calgary/','/services/','/book-appointment/','/blog/',...services.map(s=>'/services/'+s.slug+'/'),...detailingServices.map(d=>detailUrl(d.slug)),...serviceSubtypes.map(subtypeUrl),...publishedPosts.map(articleUrl)];
 const dates=new Map(publishedPosts.map(p=>[articleUrl(p),p.updatedAt||p.publishedAt]));
 const urls=siteOrigin&&indexingEnabled?[...new Set(paths.filter(p=>indexable(p)&&canonicalPath(p)===p))].map(p=>{
  const date=pageSeoOverrides[p]?.modified||dates.get(p);
  return '<url><loc>'+xml(new URL(p,siteOrigin).href)+'</loc>'+(date?'<lastmod>'+xml(date)+'</lastmod>':'')+'</url>';
 }).join(''):'';
 return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls+'</urlset>',{headers:{'Content-Type':'application/xml; charset=utf-8'}});
};
