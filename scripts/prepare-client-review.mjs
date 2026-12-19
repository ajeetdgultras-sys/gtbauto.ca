import { mkdirSync, rmSync, renameSync, writeFileSync, existsSync } from 'node:fs';
import { reviewPage, reviewRobots, emptySitemap } from './review-page.mjs';

const holdOnly=process.argv.includes('--hold-only');
const review=Boolean(process.env.PUBLIC_SITE_URL)&&process.env.GTB_REVIEW_MODE!=='off';
rmSync('review-site',{recursive:true,force:true});
if(!holdOnly&&!review) process.exit(0);
if(!holdOnly){
  if(!existsSync('dist/index.html'))throw Error('Website build missing');
  // Never place protected pages under the public static output directory.
  renameSync('dist','review-site');
}else rmSync('dist',{recursive:true,force:true});
mkdirSync('dist',{recursive:true});
const page=reviewPage({external:holdOnly});
writeFileSync('dist/index.html',page);
writeFileSync('dist/404.html',page);
writeFileSync('dist/robots.txt',reviewRobots);
writeFileSync('dist/sitemap.xml',emptySitemap);
console.log('Client review: public static output locked; '+(holdOnly?'no website content published.':'protected build is outside dist/.'));
