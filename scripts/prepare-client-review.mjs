import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { reviewPage, reviewRobots, emptySitemap } from './review-page.mjs';

const holdOnly=process.argv.includes('--hold-only');
// Only the separate GitHub Pages mirror receives a holding page.
rmSync('review-site',{recursive:true,force:true});
if(!holdOnly) process.exit(0);
rmSync('dist',{recursive:true,force:true});
mkdirSync('dist',{recursive:true});
const page=reviewPage({external:holdOnly});
writeFileSync('dist/index.html',page);
writeFileSync('dist/404.html',page);
writeFileSync('dist/robots.txt',reviewRobots);
writeFileSync('dist/sitemap.xml',emptySitemap);
console.log('GitHub Pages mirror: holding page only.');
