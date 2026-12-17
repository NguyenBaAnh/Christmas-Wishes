import {readFileSync,writeFileSync} from 'node:fs';
writeFileSync('worker/index.js','const HTML = '+JSON.stringify(readFileSync('public/index.html','utf8'))+';\n'+readFileSync('worker/api.js','utf8'));
