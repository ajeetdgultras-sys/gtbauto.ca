import { createServer } from 'node:http';
import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import { createReadStream, existsSync, statSync, realpathSync } from 'node:fs';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { reviewPage, reviewRobots, emptySitemap } from './scripts/review-page.mjs';

const base=fileURLToPath(new URL('.',import.meta.url));
const privateRoot=resolve(base,'review-site');
const review=process.env.GTB_REVIEW_MODE!=='off'||existsSync(privateRoot);
const root=review?privateRoot:resolve(base,'dist');
const secret=randomBytes(32);
const password=process.env.GTB_REVIEW_PASSWORD||'';
const configured=/^[0-9]{4}$/.test(password);
const expiresMs=12*60*60*1000;
const cookieName='gtb_review';
const mac=value=>createHmac('sha256',secret).update(value).digest('hex');
const same=(a,b)=>{const x=Buffer.from(a),y=Buffer.from(b);return x.length===y.length&&timingSafeEqual(x,y)};
const verify=header=>{
  const token=(header||'').split(';').map(x=>x.trim()).find(x=>x.startsWith(cookieName+'='))?.slice(cookieName.length+1)||'';
  const [time,nonce,signature,...rest]=token.split('.');
  return !rest.length&&/^\d{13}$/.test(time||'')&&Number(time)>Date.now()&&Number(time)<=Date.now()+expiresMs&&/^[a-f0-9]{32}$/.test(nonce||'')&&/^[a-f0-9]{64}$/.test(signature||'')&&same(signature,mac(time+'.'+nonce));
};
const contentTypes={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.txt':'text/plain; charset=utf-8','.xml':'application/xml; charset=utf-8','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.svg':'image/svg+xml','.ico':'image/x-icon','.woff':'font/woff','.woff2':'font/woff2','.avif':'image/avif','.gif':'image/gif'};
let attempts=[];
const interval=10*60*1000;
const safeDestination=value=>{
  if(typeof value!=='string'||!value.startsWith('/')||value.startsWith('//')||/[\\\r\n]/.test(value))return '/';
  try{const u=new URL(value,'https://review.invalid');return u.origin==='https://review.invalid'&&!u.pathname.startsWith('/__review/')?u.pathname+u.search:'/';}catch{return '/';}
};
const send=(req,res,status,body,type='text/html; charset=utf-8')=>{
  res.writeHead(status,{'Content-Type':type,'Content-Length':Buffer.byteLength(body)});
  res.end(req.method==='HEAD'?undefined:body);
};
const locked=(req,res,status=401,message='')=>send(req,res,status,reviewPage({login:configured,message,destination:safeDestination(req.url)}));
const redirects=JSON.parse(await import('node:fs/promises').then(fs=>fs.readFile(new URL('./config/redirects.json',import.meta.url),'utf8')));
const handler=async(req,res)=>{
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('Referrer-Policy','same-origin');
  if(review){
    res.setHeader('X-Robots-Tag','noindex, nofollow, noarchive, nosnippet');
    res.setHeader('Cache-Control','private, no-store, max-age=0');
    res.setHeader('Vary','Cookie');
    res.setHeader('X-Frame-Options','DENY');
  }
  const url=new URL(req.url,'http://review.invalid');
  if(review&&url.pathname==='/robots.txt')return send(req,res,200,reviewRobots,'text/plain; charset=utf-8');
  if(review&&url.pathname==='/sitemap.xml')return send(req,res,200,emptySitemap,'application/xml; charset=utf-8');
  if(review&&url.pathname==='/__review/login'&&req.method==='POST'){
    if(!configured||!existsSync(root))return locked(req,res,503,'Access is not configured yet. Please contact the website owner.');
    if(req.headers['sec-fetch-site']==='cross-site')return locked(req,res,403);
    // Global limit cannot be bypassed by spoofing forwarded IP headers.
    attempts=attempts.filter(time=>Date.now()-time<interval);
    if(attempts.length>=10){res.setHeader('Retry-After','600');return locked(req,res,429,'Too many attempts. Please try again in 10 minutes.');}
    attempts.push(Date.now());
    let body='';
    for await(const chunk of req){body+=chunk.toString();if(body.length>2048)return locked(req,res,413);}
    const params=new URLSearchParams(body);
    const code=params.get('code')||'';
    if(!/^\d{4}$/.test(code)||!same(mac(code),mac(password)))return send(req,res,401,reviewPage({login:true,message:'Incorrect access code. Please try again.',destination:safeDestination(params.get('destination'))}));
    const value=(Date.now()+expiresMs)+'.'+randomBytes(16).toString('hex');
    res.setHeader('Set-Cookie',cookieName+'='+value+'.'+mac(value)+'; Path=/; Max-Age=43200; HttpOnly; Secure; SameSite=Lax');
    res.writeHead(303,{'Location':safeDestination(params.get('destination'))});return res.end();
  }
  if(review&&(!configured||!existsSync(root)))return locked(req,res,503,'Access is not configured yet. Please contact the website owner.');
  if(review&&!verify(req.headers.cookie))return locked(req,res);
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
server.listen(Number(process.env.PORT)||3000,'0.0.0.0',()=>console.log('GTB AUTO server listening; '+(review?'private review mode':'public mode')));
