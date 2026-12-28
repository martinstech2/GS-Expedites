import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync,readdirSync} from 'node:fs';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const read=p=>readFileSync(join(root,p),'utf8');
test('business contact information and supplied logo are centralized',()=>{
 const config=read('config/company.ts');
 for(const value of ['3016 5 Ave NE','Calgary, AB','888-242-7932','tel:+18882427932','info@gsexpedite.com','/images/gs-expedite-logo.webp']) assert.ok(config.includes(value),value);
 assert.ok(existsSync(join(root,'public/images/gs-expedite-logo.webp')));
 assert.ok(existsSync(join(root,'app/icon.png')));
 assert.match(read('components/ui/brand.tsx'),/src=\{company.logo\}/);
});
test('contact links and business address are shared across layouts',()=>{
 for(const p of ['components/layout/footer.tsx','app/contact/page.tsx']){assert.match(read(p),/<BusinessAddress\/>/);assert.match(read(p),/<ContactLinks\/>/)}
 const links=read('components/ui/contact.tsx');
 assert.match(links,/href=\{company.phoneHref\}/);assert.match(links,/mailto:/);
 assert.match(read('app/layout.tsx'),/PostalAddress/);
});
test('previous contact details are absent from customer-facing source',()=>{
 function walk(dir){return readdirSync(join(root,dir),{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(dir+'/'+e.name):/\.(tsx?|mjs|css)$/.test(e.name)?[dir+'/'+e.name]:[])}
 for(const p of ['app','components','config','lib'].flatMap(walk)) assert.doesNotMatch(read(p),/1200 Boulevard|H3B 4W8|234 567 8901|info@gsexpedites\.com|temporary virtual business address|company\.address\.status|MONTRÉAL · CANADA/i,p);
});
