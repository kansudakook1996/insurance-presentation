// Local development server (ไม่ต้องติดตั้งแพ็กเกจ): node tools/serve.js
const http = require('http');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const port = Number(process.env.PORT) || 5173;
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.txt': 'text/plain', '.md': 'text/plain' };

http.createServer((req, res) => {
  let file;
  try {
    const url = decodeURIComponent(req.url.split('?')[0]);
    file = path.join(root, url === '/' ? 'index.html' : url);
  } catch (e) {
    res.writeHead(400).end();
    return;
  }
  if (!file.startsWith(root + path.sep)) { res.writeHead(403).end(); return; }
  fs.readFile(file, (err, body) => {
    if (err) { res.writeHead(404).end('Not found'); return; }
    res.writeHead(200, { 'Content-Type': (types[path.extname(file)] || 'application/octet-stream') + '; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(body);
  });
}).listen(port, '127.0.0.1', () => console.log('http://localhost:' + port));
