import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const routes=['/','/proyectos','/recorrido','/creativo','/cv','/capacitacion','/comunicacion'];
const pages=new Map(routes.map(route=>[route,fs.readFileSync(`.next/server/app/${route==='/'?'index':route.slice(1)}.html`,'utf8')]));
const ids=html=>[...html.matchAll(/\bid="([^"]+)"/g)].map(match=>match[1]);

test('All visible destinations and fragments exist in the canonical portfolio circuit',()=>{
 for(const [route,html] of pages){
  const identifiers=ids(html);
  assert.equal(new Set(identifiers).size,identifiers.length,`${route}: duplicate IDs`);
  for(const [,href] of html.matchAll(/\bhref="([^"]+)"/g)){
   if(!href.startsWith('/')&&!href.startsWith('#'))continue;
   if(href.startsWith('/_next/')||href.startsWith('//'))continue;
   const url=new URL(href,`https://portfolio.test${route}`);
   if(fs.existsSync(`public${url.pathname}`)&&url.pathname!=="/")continue;
   const dest=pages.get(url.pathname);
   assert.ok(dest,`${route}: unexpected route ${href}`);
   if(url.hash)assert.ok(ids(dest).includes(decodeURIComponent(url.hash.slice(1))),`${route}: missing destination ${href}`);
  }
 }
});

test('SkillPath opens a specific project and the award remains accurately classified as an MVP',()=>{
 const projects=pages.get('/proyectos');
 assert.ok(projects.includes('id="project-skillpath-flow"'));
 assert.ok(projects.includes('MVP · Prototipado con IA generativa'));
 assert.ok(pages.get('/recorrido').includes('/proyectos#project-skillpath-flow'));
 assert.ok(pages.get('/recorrido').includes('AI Fluency: Framework &amp; Foundations'));
 assert.ok(pages.get('/recorrido').includes('id="investigacion"'));
 assert.ok(pages.get('/recorrido').includes('id="formation"'));
 for(const html of pages.values())assert.ok(!html.includes('Portfolio con fotos'));
});

test('The home portrait and author phrases are retained and communication has the requested lead photo',()=>{
 const home=pages.get('/');
 assert.ok(home.includes('/rocio-portrait-final-v7.jpeg'));
 assert.ok(home.includes('La tecnología siempre es un medio, nunca un fin en sí mismo.'));
 assert.ok(home.includes('Si no ves el sistema, lo más probable es que automatices el caos.'));
 assert.ok(!home.includes('Construyo sistemas. No dependencias.'));
 const communication=pages.get('/comunicacion');
 assert.equal([...communication.matchAll(/src="\/assets\/communication\/rocio-microfono-editorial.png"/g)].length,1);
 for(const route of ['/capacitacion','/comunicacion'])assert.ok(pages.get(route).includes('class="experience-path"'));
});
