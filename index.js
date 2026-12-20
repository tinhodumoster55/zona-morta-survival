const http=require('http'),fs=require('fs'),path=require('path');
const port=process.env.PORT||3000;
const file=path.join(__dirname,'public','index.html');
http.createServer((req,res)=>{
  if(req.url==='/health'){res.writeHead(200,{'Content-Type':'application/json'});return res.end(JSON.stringify({ok:true,game:'Zona Morta 3D'}));}
  fs.readFile(file,(e,d)=>{if(e){res.writeHead(500);return res.end('erro');}
    res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-cache'});res.end(d);});
}).listen(port,()=>console.log('Zona Morta 3D na porta '+port));
