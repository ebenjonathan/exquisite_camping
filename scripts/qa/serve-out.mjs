import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'
const root = process.argv[2]; const port = +process.argv[3]
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.xml': 'application/xml', '.txt': 'text/plain', '.woff2': 'font/woff2', '.json': 'application/json' }
http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0].split('#')[0])
  let f = path.join(root, p)
  if (fs.existsSync(f + '.html')) f += '.html'
  else if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html')
  if (!fs.existsSync(f)) { res.writeHead(404); return res.end(fs.readFileSync(path.join(root, '404.html'))) }
  res.writeHead(200, { 'content-type': types[path.extname(f)] ?? 'application/octet-stream' }); fs.createReadStream(f).pipe(res)
}).listen(port, () => console.log('serving', port))
