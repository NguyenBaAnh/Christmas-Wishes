import {readFileSync,writeFileSync} from 'node:fs';
const id=process.argv[2];
if(!id||!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) {
 console.error('Usage: node scripts/configure-d1.mjs <database_id>');process.exit(1)
}
const path='wrangler.toml';
const conf=readFileSync(path,'utf8');
writeFileSync(path,conf.replace(/^database_id\s*=\s*"[^"]*"/m,'database_id = "'+id+'"'));
console.log('D1 database_id configured.');
