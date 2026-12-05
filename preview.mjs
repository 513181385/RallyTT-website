// Local preview only. Binds to loopback and supports video seeking via Range requests.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.dirname(fileURLToPath(import.meta.url));
const types = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.gif':'image/gif','.mp4':'video/mp4','.webm':'video/webm','.pdf':'application/pdf'};
const server = http.createServer((request, response) => {
  if (!['GET','HEAD'].includes(request.method)) { response.writeHead(405); response.end(); return; }
  let file;
  try {
    const pathname = decodeURIComponent(new URL(request.url, 'http://127.0.0.1').pathname);
    file = path.resolve(root, '.' + (pathname === '/' ? '/index.html' : pathname));
    if (!file.startsWith(root + path.sep)) throw new Error('Invalid path');
  } catch { response.writeHead(400); response.end(); return; }
  fs.stat(file, (error, stat) => {
    if (error || !stat.isFile()) { response.writeHead(404); response.end('Not found'); return; }
    const headers = {'Content-Type':types[path.extname(file)] || 'application/octet-stream','Accept-Ranges':'bytes','Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'};
    let start=0, end=stat.size-1, status=200;
    if (request.headers.range) {
      const match=/^bytes=(\d*)-(\d*)$/.exec(request.headers.range);
      if (!match || (!match[1] && !match[2])) { response.writeHead(416, {'Content-Range':`bytes */${stat.size}`}); response.end(); return; }
      if (!match[1]) start=Math.max(0, stat.size-Number(match[2]));
      else { start=Number(match[1]); if (match[2]) end=Math.min(end, Number(match[2])); }
      if (start>end || start>=stat.size) { response.writeHead(416, {'Content-Range':`bytes */${stat.size}`}); response.end(); return; }
      status=206; headers['Content-Range']=`bytes ${start}-${end}/${stat.size}`;
    }
    headers['Content-Length']=end-start+1;
    response.writeHead(status,headers);
    if (request.method==='HEAD') { response.end(); return; }
    const stream=fs.createReadStream(file,{start,end});
    stream.on('error',()=>response.destroy());
    response.on('close',()=>stream.destroy());
    stream.pipe(response);
  });
});
server.on('error', error => { console.error(error.message); process.exitCode=1; });
server.listen(8027,'127.0.0.1',()=>console.log('Local preview: http://127.0.0.1:8027/ (this computer only)'));
