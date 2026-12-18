import {readFileSync,writeFileSync} from 'node:fs';
const file=process.argv[2];if(!file)throw Error('Usage: npm run seo:import -- path/to/seo-overrides.json');
const input=JSON.parse(readFileSync(file,'utf8'));
const report=JSON.parse(readFileSync('reports/seo-audit.json','utf8'));
const valid=new Set(report.pages.map(p=>p.path));
for(const [path,entry] of Object.entries(input)){
 if(!valid.has(path)||typeof entry!=='object'||Array.isArray(entry)||entry===null)throw Error('Invalid route '+path);
 for(const [key,value] of Object.entries(entry)){
  if(!['title','description','image','index','canonicalPath','modified'].includes(key))throw Error('Unknown field '+key);
  if(key==='index'?typeof value!=='boolean':typeof value!=='string'||!value.trim())throw Error('Invalid field: '+path+' '+key);
  if(key==='canonicalPath'&&!valid.has(value))throw Error('Unknown canonical: '+value);
  if(key==='image'&&!/^[a-z0-9-]+$/.test(value))throw Error('Invalid image name');
  if(key==='modified'&&!/^\d{4}-\d{2}-\d{2}$/.test(value))throw Error('Invalid modified date');
 }
}
writeFileSync('config/seo-overrides.json',JSON.stringify(input,null,2)+'\n');console.log('Updated source metadata. Run npm run build and review the audit.');
