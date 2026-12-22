import { createServer } from 'node:http';
import { createReadStream, existsSync, statSync, realpathSync, readFileSync } from 'node:fs';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const base=fileURLToPath(new URL('.',import.meta.url));
const root=resolve(base,'dist');
const sitemapFile=resolve(root,'sitemap.xml');
const noindex=!existsSync(sitemapFile)||!readFileSync(sitemapFile,'utf8').includes('<loc>');
const contentTypes={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.txt':'text/plain; charset=utf-8','.xml':'application/xml; charset=utf-8','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.svg':'image/svg+xml','.ico':'image/x-icon','.woff':'font/woff','.woff2':'font/woff2','.avif':'image/avif','.gif':'image/gif'};
const send=(req,res,status,body,type='text/html; charset=utf-8')=>{
  res.writeHead(status,{'Content-Type':type,'Content-Length':Buffer.byteLength(body)});
  res.end(req.method==='HEAD'?undefined:body);
};
const redirects=JSON.parse(await import('node:fs/promises').then(fs=>fs.readFile(new URL('./config/redirects.json',import.meta.url),'utf8')));
const handler=async(req,res)=>{
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('Referrer-Policy','same-origin');
  if(noindex) res.setHeader('X-Robots-Tag','noindex, nofollow');
  const url=new URL(req.url,'http://gtb.invalid');
  if(!['GET','HEAD'].includes(req.method))return send(req,res,405,'Method not allowed','text/plain; charset=utf-8');
  const redirect=redirects.find(r=>r.from===url.pathname||r.from.replace(/\/$/,'')===url.pathname);
  if(redirect){res.writeHead(redirect.status,{Location:redirect.to+url.search});return res.end();}
  let decoded;
  try{decoded=decodeURIComponent(url.pathname);}catch{return send(req,res,400,'Invalid request','text/plain; charset=utf-8');}
  if(decoded.includes('\\')||decoded.includes('\0')||decoded.split('/').some(p=>p==='..'||p.startsWith('.')))return send(req,res,404,'Not found','text/plain; charset=utf-8');
  let path=resolve(root,'.'+decoded);
  if(path!==root&&!path.startsWith(root+sep))return send(req,res,404,'Not found','text/plain; charset=utf-8');
  let status=200;
  if(existsSync(path)&&statSync(path).isDirectory()){
    if(!url.pathname.endsWith('/')){res.writeHead(308,{Location:url.pathname+'/'+url.search});return res.end();}
    path=resolve(path,'index.html');
  }
  if(!existsSync(path)||!statSync(path).isFile()){path=resolve(root,'404.html');status=404;}
  if(!existsSync(path)||!realpathSync(path).startsWith(realpathSync(root)+sep))return send(req,res,404,'Not found','text/plain; charset=utf-8');
  const size=statSync(path).size;
  res.writeHead(status,{'Content-Type':contentTypes[extname(path)]||'application/octet-stream','Content-Length':size});
  if(req.method==='HEAD')return res.end();
  createReadStream(path).on('error',()=>res.destroy()).pipe(res);
};
const server=createServer((req,res)=>handler(req,res).catch(()=>{if(res.headersSent)res.destroy();else send(req,res,500,'Website temporarily unavailable','text/plain; charset=utf-8');}));
server.requestTimeout=15000;
server.headersTimeout=10000;
server.listen(Number(process.env.PORT)||3000,'0.0.0.0',()=>console.log('GTB AUTO server listening; '+(noindex?'public access, noindex':'public access, indexing enabled')));
