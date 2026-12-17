import {createServer} from 'node:http';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
import {join} from 'node:path';
import worker from '../worker/index.js';
const storage=join(process.cwd(),'.local-data');
await mkdir(storage,{recursive:true});
const env={DB:{prepare(sql){return {bind(...args){return {
 async run(){if(!sql.startsWith('INSERT'))throw Error('Unsupported SQL');const [id,name,wish,photo]=args;await writeFile(join(storage,id+'.json'),JSON.stringify({name,wish,photo}));return {success:true}},
 async first(){if(!sql.startsWith('SELECT'))throw Error('Unsupported SQL');try{return JSON.parse(await readFile(join(storage,args[0]+'.json'),'utf8'))}catch(e){if(e.code==='ENOENT')return null;throw e}}
}}}}}};
const port=Number(process.env.PORT||8787);
const server=createServer(async(req,res)=>{
 try{
 const chunks=[];let count=0;
 for await(const chunk of req){count+=chunk.length;if(count>400000){res.writeHead(413,{'Content-Type':'application/json'});res.end(JSON.stringify({error:'Dữ liệu quá lớn.'}));return}chunks.push(chunk)}
 const body=Buffer.concat(chunks);
 const request=new Request('http://localhost:'+port+req.url,{method:req.method,headers:req.headers,...(body.length&&req.method!=='GET'&&req.method!=='HEAD'?{body}: {})});
 const response=await worker.fetch(request,env);
 res.writeHead(response.status,Object.fromEntries(response.headers));res.end(Buffer.from(await response.arrayBuffer()));
 }catch(e){console.error(e);if(!res.headersSent)res.writeHead(500,{'Content-Type':'application/json'});res.end(JSON.stringify({error:'Lỗi server local.'}))}
});
server.listen(port,'127.0.0.1',()=>console.log('Noël Étoilé: http://localhost:'+port+' (nhấn Ctrl+C để dừng)'));
