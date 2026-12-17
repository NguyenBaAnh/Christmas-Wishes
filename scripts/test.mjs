import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import worker from '../worker/index.js';
const html=readFileSync('public/index.html','utf8');
new vm.Script(html.match(/<script>([\s\S]*?)<\/script>/)[1]);
for(const id of ['giftOverlay','openGift','tree','portrait','recipientName','recipientWish']) assert(html.includes('id="'+id+'"'));
assert(html.includes("classList.add('gift-revealed')"));
const data=new Map();
const env={CARDS:{put:async (k,v)=>data.set(k,v),get:async k=>data.has(k)?{body:data.get(k)}:null}};
const base='https://test.invalid';
const request=(path,options)=>worker.fetch(new Request(base+path,options),env);
assert.equal((await request('/')).status,200);
const ids=[];
for(const photo of ['', 'data:image/jpeg;base64,/9j/4AAQSkZJRg==']){
 const payload={name:'Người thương 🎄',wish:'Một mùa Giáng sinh yên bình!',photo};
 const res=await request('/api/cards',{method:'POST',body:JSON.stringify(payload)});
 assert.equal(res.status,201);const {id}=await res.json();ids.push(id);
 assert.deepEqual(await (await request('/api/cards/'+id)).json(),payload);
}
assert.notEqual(...ids);
assert.equal((await request('/api/cards',{method:'POST',body:JSON.stringify({name:''})})).status,400);
assert.equal((await request('/api/cards',{method:'POST',body:JSON.stringify({name:'a',photo:'bad'})})).status,400);
assert.equal((await request('/api/cards/00000000-0000-0000-0000-000000000000')).status,404);
console.log('PASS: HTML/JS, gift markup, create/read with and without photos, separate IDs, invalid inputs and missing card.');
