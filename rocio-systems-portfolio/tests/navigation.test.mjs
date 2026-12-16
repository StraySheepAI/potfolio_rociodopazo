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

test('Academic experience and AI are stations in both rotating career maps',()=>{
 for(const route of ['/','/recorrido']){
  const labels=[...pages.get(route).matchAll(/<button\b[^>]*aria-label="Explorar ([^"]+)"/g)].map(match=>match[1]);
  assert.equal(labels.length,9,`${route}: the rotating map must have nine stations`);
  assert.ok(labels.includes('Formación e investigación: Investigar'));
  assert.ok(labels.includes('Inteligencia artificial: Aplicar IA'));
  assert.ok(pages.get(route).includes('AI Fluency'));
  assert.ok(labels.includes('Formación continua e innovación: Innovar'));
  assert.ok(pages.get(route).includes('/archive/rocio-design-thinking-2019.jpg'));
 }
 assert.ok(!pages.get('/creativo').includes('Oficina reconfigurable'));
 assert.ok(pages.get('/proyectos').includes('OFFICINA · Oficina reconfigurable'));
 assert.ok(pages.get('/proyectos').includes('Taller de comunicación'));
 assert.ok(pages.get('/proyectos').includes('Automatización e IA · Grupo OMINT'));
 assert.ok(pages.get('/creativo').includes('https://consulting.rociodopazo.com/'));
});

test('Results and three capabilities lead the home, with a distinct graphic design exhibition',()=>{
 const home=pages.get('/');
 assert.ok(home.indexOf('id="resultados"')<home.indexOf('id="journey"'));
 for(const number of ['19+','40+','25+','30+','48 → 24'])assert.ok(home.includes(number));
 for(const route of ['/capacitacion','/comunicacion'])assert.ok(home.includes(`href="${route}"`));
 assert.ok(home.includes('Hago visible la complejidad.'));
 assert.ok(pages.get('/cv').includes('cuentas estratégicas recuperadas'));
 assert.ok(pages.get('/creativo').includes('lamadrid-german-pradas-2026.png'));
 assert.ok(!pages.get('/creativo').includes('data-station-count'));
 assert.ok(pages.get('/creativo').includes('aria-label="Abrir programa Mundo creativo"'));
 assert.ok(pages.get('/creativo').includes('VISION BUILDER'));
 assert.ok(pages.get('/creativo').includes('id="creative-selection"'));
 assert.ok(pages.get('/').includes('ai-fluency-rocio-dopazo-2026.png'));
});

test('Creative entry has direct access and a concise route to consulting',()=>{
 const html=pages.get('/creativo');
 assert.ok(html.includes('data-creative-phase="computer"'));
 assert.ok(html.includes('href="#creative-selection"'));
 assert.ok(html.includes('href="mailto:rc@rociodopazo.com"'));
 assert.ok(html.includes('https://www.linkedin.com/in/rociodopazo'));
 assert.equal([...html.matchAll(/aria-label="Explorar (?:¡Qué Embole!|Historias que conectan · La Madrid|Voz, expresión y comunicación)"/g)].length,3);
});


test('Every public route exposes the language selector and uses the corrected contact address',()=>{
 for(const [route,html] of pages){
  assert.ok(html.includes('aria-label="Read in English"'),`${route}: missing language selector`);
  assert.ok(!html.includes('rd@rociodopazo.com')&&!html.includes('rociocelestedopazo@gmail.com'),`${route}: outdated email`);
  for(const [,address] of html.matchAll(/href="mailto:([^"?]+)/g))assert.equal(address,'rc@rociodopazo.com');
 }
});
