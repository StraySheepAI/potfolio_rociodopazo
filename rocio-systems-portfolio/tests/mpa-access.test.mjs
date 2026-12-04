import test from 'node:test';
import assert from 'node:assert/strict';
const base=process.env.MPA_TEST_BASE_URL||'http://127.0.0.1:3034';
const post=(key,address,origin=base)=>fetch(`${base}/api/creative-access`,{method:'POST',headers:{'Content-Type':'application/json',Origin:origin,'X-Forwarded-For':address},body:JSON.stringify({key})});

test('MPA rejects cross-origin requests and missing keys',async()=>{
 assert.equal((await post('incorrect-key','test-origin','https://unrelated.invalid')).status,403);
 assert.equal((await post('','test-empty')).status,400);
});
test('An incorrect key does not reveal a destination',async()=>{
 const response=await post('incorrect-key','test-wrong');
 assert.equal(response.status,401);
 assert.ok(!(await response.json()).destination);
 assert.equal(response.headers.get('cache-control'),'no-store');
});
test('Repeated wrong keys are throttled',async()=>{
 const address=`test-rate-${Date.now()}`;
 for(let index=0;index<6;index++)assert.equal((await post('incorrect-key',address)).status,401);
 assert.equal((await post('incorrect-key',address)).status,429);
});
test('The existing valid MPA key opens only the intended challenge', {skip:!process.env.MPA_TEST_KEY},async()=>{
 const response=await post(process.env.MPA_TEST_KEY,'test-valid');
 assert.equal(response.status,200);
 assert.equal((await response.json()).destination,'https://www.rociodopazo.com/reto');
 const html=await (await fetch(`${base}/creativo`)).text();
 assert.ok(!html.includes(process.env.MPA_TEST_KEY),'The entry key must not be rendered into the page');
});
