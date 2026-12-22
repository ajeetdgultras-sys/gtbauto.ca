/** Dependency-free static build audit and offline SEO metadata workspace. */
import {readFileSync,writeFileSync,readdirSync,existsSync,mkdirSync,statSync} from 'node:fs';
import {join,relative} from 'node:path';
const root='dist',overrideFile='config/seo-overrides.json';
const overrides=JSON.parse(readFileSync(overrideFile,'utf8'));
const redirects=JSON.parse(readFileSync('config/redirects.json','utf8'));
const files=dir=>readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?files(join(dir,e.name)):[join(dir,e.name)]);
const html=files(root).filter(f=>f.endsWith('.html'));
const unescape=s=>s.replace(/&(?:amp|quot|apos|lt|gt|#39|#x27|#x2F|#47);/g,m=>({'&amp;':'&','&quot;':'"','&apos;':"'",'&lt;':'<','&gt;':'>','&#39;':"'",'&#x27;':"'",'&#x2F;':'/','&#47;':'/'})[m]||m);
const strip=s=>unescape(s.replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim());
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const attrs=s=>Object.fromEntries([...s.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)].map(m=>[m[1].toLowerCase(),unescape(m[2]??m[3]??m[4]??'')]));
const tags=(s,t)=>[...s.matchAll(new RegExp('<'+t+'\\b[^>]*>','gi'))].map(m=>attrs(m[0]));
const route=f=>f.endsWith('/index.html')?'/'+relative(root,f).replace('index.html',''):f===join(root,'404.html')?'/404/':'/'+relative(root,f);
const pages=new Map(),errors=[],warnings=[];
const sitemap=readFileSync(join(root,'sitemap.xml'),'utf8');
const locs=[...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>unescape(m[1]));
const origin=process.env.PUBLIC_SITE_URL?.replace(/\/+$/,'')||null;
const production=Boolean(origin)&&process.env.GTB_INDEXING_ENABLED==='true';
for(const f of html){
 const path=route(f),raw=readFileSync(f,'utf8'),clean=raw.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,'');
 const metas=tags(clean,'meta'),links=tags(clean,'link'),title=strip(clean.match(/<title>([\s\S]*?)<\/title>/i)?.[1]||'');
 const desc=metas.find(m=>m.name==='description')?.content||'',robots=metas.find(m=>m.name==='robots')?.content||'',canonical=links.find(m=>m.rel==='canonical')?.href||'';
 const h1=[...clean.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map(m=>strip(m[1]));
 const ids=[...clean.matchAll(/<[^>]+\bid\s*=\s*"([^"]+)"/g)].map(m=>m[1]);
 const anchors=tags(clean,'a').filter(a=>a.href).map(a=>a.href),images=tags(clean,'img');
 const schemas=[];
 for(const match of raw.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)){try{schemas.push(JSON.parse(match[1]))}catch{errors.push(path+' invalid JSON-LD')}}
 const add=(condition,msg)=>{if(condition)errors.push(path+' '+msg)};
 add(!title,'missing title');add(!desc,'missing description');add(h1.length!==1,'expected exactly one H1, found '+h1.length);
 add(setSize(ids)!==ids.length,'duplicate IDs');add(!schemas.some(x=>x['@type']==='AutoRepair'),'missing business schema');
 add(!metas.some(m=>m.property==='og:image'),'missing share image');
 add(!production&&!robots.includes('noindex'),'non-indexing build must be noindex');
 add(Boolean(origin)&&!canonical,'missing canonical');add(production&&!robots.includes('noindex')&&!locs.includes(canonical),'indexable URL missing from sitemap');
 add(production&&robots.includes('noindex')&&locs.includes(canonical),'noindex URL in sitemap');
 for(const i of images){add(!('alt'in i),'image missing ALT attribute: '+i.src);if(i.src?.startsWith('/'))add(!existsSync(join(root,i.src.slice(1))),'missing image: '+i.src)}
 for(const m of metas.filter(m=>m.property==='og:image')){try{add(!existsSync(join(root,new URL(m.content).pathname.slice(1))),'missing social image')}catch{add(true,'invalid social image')}}
 if(title.length>68||title.length<25)warnings.push(path+' title length '+title.length);
 if(desc.length>175||desc.length<65)warnings.push(path+' description length '+desc.length);
 pages.set(path,{path,title,desc,h1:h1[0]||'',robots,canonical,ids,anchors,schemas:schemas.map(s=>s['@type']),images:images.length,bytes:statSync(f).size,inbound:0});
}
function setSize(a){return new Set(a).size}
const seenTitles=new Map(),seenDescs=new Map();
for(const p of pages.values()){
 for(const [v,map,label] of [[p.title,seenTitles,'title'],[p.desc,seenDescs,'description']]){if(map.has(v))errors.push(p.path+' duplicate '+label+' with '+map.get(v));else map.set(v,p.path)}
 for(const href of p.anchors){
  if(!href.startsWith('/')&&!href.startsWith('#'))continue;
  if(href.startsWith('//'))continue;
  const u=new URL(href,'https://audit.invalid'+p.path);
  const target=u.pathname==='/'?'/':u.pathname.replace(/\/?$/,'/');
  const page=pages.get(target);
  if(!page){if(!existsSync(join(root,u.pathname.slice(1))))errors.push(p.path+' broken link '+href);continue}
  if(target!==p.path)page.inbound++;
  if(u.hash&&!page.ids.includes(decodeURIComponent(u.hash.slice(1))))errors.push(p.path+' broken anchor '+href);
 }
}
const reachable=new Set(['/']),queue=['/'];
while(queue.length){const p=pages.get(queue.shift());if(!p)continue;for(const h of p.anchors.filter(x=>x.startsWith('/')&&!x.startsWith('//'))){const u=new URL(h,'https://audit.invalid');const t=u.pathname==='/'?'/':u.pathname.replace(/\/?$/,'/');if(pages.has(t)&&!reachable.has(t)){reachable.add(t);queue.push(t)}}}
for(const p of pages.values())if(!reachable.has(p.path)&&p.path!=='/404/')errors.push('Orphan page: '+p.path);
if(production)for(const loc of locs){const u=new URL(loc);if(u.origin!==origin||!pages.has(u.pathname))errors.push('Invalid sitemap URL '+loc)}
if(setSize(locs)!==locs.length)errors.push('Duplicate sitemap URLs');
const robot=readFileSync(join(root,'robots.txt'),'utf8');
if(production&&(!robot.includes('Allow: /')||!robot.includes(origin+'/sitemap.xml')))errors.push('Production robots.txt is incorrect');
if(!production&&locs.length)errors.push('Non-indexing build must have an empty sitemap');
if(!production&&origin&&(!robot.includes('Allow: /')||robot.includes('Disallow: /')||robot.includes('Sitemap:')))errors.push('Public noindex robots.txt must allow crawling without advertising a sitemap');
if(!origin&&!robot.includes('Disallow: /'))errors.push('Preview robots.txt is not private');
const redirectsSeen=new Set();
for(const r of redirects){
 if(!/^\/[a-z0-9/-]+\/$/.test(r.from)||!/^\/[a-z0-9/-]+\/$/.test(r.to)||![301,302].includes(r.status)||pages.has(r.from)||!pages.has(r.to)||redirectsSeen.has(r.from))errors.push('Invalid redirect '+JSON.stringify(r));
 redirectsSeen.add(r.from);
}
if(origin&&!errors.length){
 // Apache/LiteSpeed (Hostinger): match exact paths; never shadow an existing route.
 const ht=['# Generated from config/redirects.json; review before Hostinger upload.', 'ErrorDocument 404 /404.html',...(!production?['<IfModule mod_headers.c>','Header always set X-Robots-Tag "noindex, nofollow"','</IfModule>']:[]),'<IfModule mod_rewrite.c>','RewriteEngine On',...redirects.map(r=>'RewriteRule ^'+r.from.slice(1,-1)+'/?$ '+r.to+' [R='+r.status+',L]'),'</IfModule>','<IfModule mod_expires.c>','ExpiresActive On','ExpiresByType image/webp "access plus 1 month"','ExpiresByType font/woff "access plus 1 month"','ExpiresByType font/woff2 "access plus 1 month"','</IfModule>'].join('\n')+'\n';
 writeFileSync(join(root,'.htaccess'),ht);
}
const unique=[...new Set(errors)],mode=production?'Production indexing enabled':origin?'Public access — noindex':'Private preview';
mkdirSync('reports',{recursive:true});
const records=[...pages.values()].map(({ids,anchors,...p})=>p).sort((a,b)=>a.path.localeCompare(b.path));
writeFileSync('reports/seo-audit.json',JSON.stringify({mode,origin,pages:records,errors:unique,warnings, sitemapUrls:locs.length,redirects},null,2));
const payload=JSON.stringify({records,overrides}).replace(/</g,'\\u003c');
writeFileSync('reports/seo-audit.html',`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>GTB AUTO | Offline SEO workspace</title><style>body{font:16px system-ui;color:#202427;background:#f1f3f4;margin:0}header{background:#202427;color:white;padding:28px 5vw;border-bottom:5px solid #e64a0c}header h1{margin:0}main{max-width:1250px;margin:auto;padding:24px}button,input,textarea,select{font:inherit}button{background:#a73109;color:white;border:0;padding:12px 17px;cursor:pointer;border-radius:3px}label{display:block;font-weight:600;margin:9px 0}input,textarea,select{padding:8px;border:1px solid #b9c1c7;width:100%;box-sizing:border-box}section{background:white;padding:20px;margin-block:14px;border:1px solid #dfe3e6}table{width:100%;border-collapse:collapse;text-align:left;font-size:14px}td,th{padding:10px;border-bottom:1px solid #ddd;overflow-wrap:anywhere}tr button{padding:7px 10px}.scroll{overflow:auto}.snippet{padding:18px;background:#f6f7f8;max-width:660px}.snippet strong{color:#1a0dab;font-size:1.2rem;display:block}.snippet small{color:#356340;word-break:break-word}.muted{color:#58636b}details{padding:10px 0}#editor{scroll-margin-top:16px}@media(max-width:600px){main{padding:10px}td,th{min-width:120px}}</style></head><body><header><h1>GTB AUTO SEO workspace</h1><p>${esc(mode)} · ${records.length} pages · ${unique.length} errors · ${warnings.length} review suggestions</p></header><main><p>Offline build report. Not a public admin page. Update metadata here, export your edits, then import and rebuild the source.</p><section><h2>Audit results</h2><p>${unique.length?'Fix errors before publishing.':'No blocking static-build audit errors.'} · ${locs.length} sitemap URLs · ${reachable.size} pages reachable from home.</p><details><summary>Errors and review suggestions</summary><ul>${[...unique,...warnings].map(x=>'<li>'+esc(x)+'</li>').join('')}</ul></details></section><section><label for="search">Find page</label><input id="search" placeholder="Search by URL, title, or H1"><div class="scroll"><table><thead><tr><th>Page</th><th>Title</th><th>Index / inbound links</th><th>Structured data</th><th>Edit</th></tr></thead><tbody id="rows"></tbody></table></div></section><section id="editor"><h2>Edit page SEO</h2><p id="selected" class="muted">Select a page above.</p><label>Meta title<input id="title"></label><label>Meta description<textarea id="description" rows="3"></textarea></label><label>Index policy<select id="index"><option value="true">Index in production</option><option value="false">Noindex</option></select></label><label>Canonical path (optional; must match existing page)<input id="canonical"></label><h3>Search snippet preview (illustrative)</h3><div class="snippet"><small id="url"></small><strong id="pt"></strong><span id="pd"></span></div><p><button id="apply">Save edit to export</button> <button id="download">Export all metadata changes</button></p><p id="note" role="status"></p></section></main><script>const data=${payload};let selected=null;const el=id=>document.getElementById(id);const q=el('search'),tbody=el('rows');function render(){tbody.replaceChildren();for(const p of data.records.filter(p=>(p.path+' '+p.title+' '+p.h1).toLowerCase().includes(q.value.toLowerCase()))){const tr=document.createElement('tr');for(const value of [p.path,(data.overrides[p.path]||{}).title||p.title,p.robots+' · '+p.inbound,p.schemas.join(', ')]){const td=document.createElement('td');td.textContent=value;tr.append(td)}const td=document.createElement('td'),b=document.createElement('button');b.textContent='Edit';b.onclick=()=>select(p);td.append(b);tr.append(td);tbody.append(tr)}}function select(p){selected=p;const o=data.overrides[p.path]||{};el('selected').textContent=p.path;el('title').value=o.title||p.title;el('description').value=o.description||p.desc;el('index').value=String(o.index!==false);el('canonical').value=o.canonicalPath||'';preview();el('editor').scrollIntoView({block:'start'})}function preview(){el('pt').textContent=el('title').value;el('pd').textContent=el('description').value;el('url').textContent='gtbauto.ca'+(el('canonical').value||selected?.path||'/')}q.oninput=render;el('title').oninput=el('description').oninput=el('canonical').oninput=preview;el('apply').onclick=()=>{if(!selected){el('note').textContent='Select a page first.';return}const canonical=el('canonical').value.trim();if(canonical&&!data.records.some(p=>p.path===canonical)){el('note').textContent='Canonical must match a current route.';return}const o=data.overrides[selected.path]||{};o.title=el('title').value.trim();o.description=el('description').value.trim();o.index=el('index').value==='true';if(canonical)o.canonicalPath=canonical;else delete o.canonicalPath;data.overrides[selected.path]=o;el('note').textContent='Saved in this offline workspace. Export then import to update the source.';render()};el('download').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(data.overrides,null,2)],{type:'application/json'}));a.download='seo-overrides.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};render();</script></body></html>`);
console.log(mode+': '+records.length+' HTML pages, '+locs.length+' sitemap URLs, '+unique.length+' errors, '+warnings.length+' review suggestions. Report: reports/seo-audit.html');
if(unique.length){console.error(unique.join('\n'));process.exitCode=1}
