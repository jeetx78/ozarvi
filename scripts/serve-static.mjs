// Local preview only; production hosting is managed by Firebase.
import http from "node:http";
import {readFile,stat} from "node:fs/promises";
import path from "node:path";
const root=path.resolve("out");
const mime={".html":"text/html; charset=utf-8",".css":"text/css; charset=utf-8",".js":"text/javascript; charset=utf-8",".json":"application/json",".png":"image/png",".svg":"image/svg+xml",".txt":"text/plain; charset=utf-8",".xml":"application/xml",".woff2":"font/woff2",".ttf":"font/ttf",".webp":"image/webp"};
http.createServer(async(req,res)=>{
  try{
    const url=new URL(req.url??"/","http://localhost");
    const requested=path.resolve(root,"."+decodeURIComponent(url.pathname));
    if(requested!==root&&!requested.startsWith(root+path.sep)){res.writeHead(403);return res.end();}
    let file=requested;
    if(!path.extname(file)){const candidates=[file+".html",path.join(file,"index.html")];for(const candidate of candidates){try{if((await stat(candidate)).isFile()){file=candidate;break}}catch{}}}
    const data=await readFile(file);res.writeHead(200,{"Content-Type":mime[path.extname(file)]??"application/octet-stream"});res.end(data)
  }catch{res.writeHead(404,{"Content-Type":"text/html; charset=utf-8"});res.end(await readFile(path.join(root,"404.html")).catch(()=>Buffer.from("Not found")))}
}).listen(Number(process.env.PORT??3000),"127.0.0.1",()=>console.log("Static preview: http://127.0.0.1:"+(process.env.PORT??3000)));
