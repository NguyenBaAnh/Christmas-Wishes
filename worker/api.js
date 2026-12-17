const headers = {'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'};
const json=(value,status=200)=>new Response(JSON.stringify(value),{status,headers});
export default {async fetch(request,env){
 const url=new URL(request.url), path=url.pathname;
 if(path==='/'||path==='/index.html')return new Response(HTML,{headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-cache','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','Content-Security-Policy':"default-src 'self'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; font-src 'self' data:; img-src 'self' data:; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'none'"}});
 if(!env.DB)return json({error:'Kho lưu trữ chưa được thiết lập.'},503);
 try{
 if(path==='/api/cards'&&request.method==='POST'){
   if((request.headers.get('Content-Length')||0)>400000)return json({error:'Ảnh quá lớn.'},413);
   const raw=await request.text();if(raw.length>400000)return json({error:'Ảnh quá lớn.'},413);
   let data;try{data=JSON.parse(raw)}catch{return json({error:'Dữ liệu không hợp lệ.'},400)}
   const name=typeof data.name==='string'?data.name.trim():'',wish=typeof data.wish==='string'?data.wish.trim():'',photo=typeof data.photo==='string'?data.photo:'';
   if(!name||name.length>80||wish.length>600||photo.length>350000||photo&&!/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(photo))return json({error:'Dữ liệu thiệp không hợp lệ.'},400);
   const id=crypto.randomUUID();await env.DB.prepare('INSERT INTO cards (id, name, wish, photo) VALUES (?, ?, ?, ?)').bind(id,name,wish,photo).run();
   return json({id},201)
 }
 const m=path.match(/^\/api\/cards\/([0-9a-f-]{36})$/);
 if(m&&request.method==='GET'){const o=await env.DB.prepare('SELECT name, wish, photo FROM cards WHERE id = ?').bind(m[1]).first();if(!o)return json({error:'Không tìm thấy thiệp.'},404);return json(o)}
 return json({error:'Không tìm thấy.'},404)
 }catch{return json({error:'Không thể lưu hoặc tải thiệp. Vui lòng thử lại.'},500)}
}};
