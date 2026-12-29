const http = require('http');
const os = require('os');

const PORT = process.env.PORT || 3000;
const startedAt = Date.now();

const server = http.createServer((req, res) => {
  const url = (req.url || '/').split('?')[0];

  if (url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({
      status: 'ok',
      uptime_seconds: Math.floor((Date.now() - startedAt) / 1000),
      now: new Date().toISOString(),
      node: process.version
    }));
    return;
  }

  if (url === '/api/info') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({
      name: 'mo-node-server',
      host: os.hostname(),
      platform: process.platform,
      memory_mb: Math.round(process.memoryUsage().rss / 1048576),
      env_keys: Object.keys(process.env).length
    }));
    return;
  }

  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(`<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>السيرفر شغال</title>
<style>body{font-family:system-ui,sans-serif;background:#0b0f19;color:#e6e9ef;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0}
.card{background:#141a29;padding:40px 48px;border-radius:16px;border:1px solid #24304a;text-align:center;max-width:520px}
h1{margin:0 0 8px;font-size:26px}.ok{color:#3ddc84;font-size:14px;letter-spacing:.5px}
p{color:#9aa7bd;line-height:1.7;font-size:15px}code{background:#0b0f19;padding:3px 8px;border-radius:6px;color:#7dd3fc;direction:ltr;display:inline-block}</style></head>
<body><div class="card"><div class="ok">● ONLINE</div><h1>السيرفر شغال</h1>
<p>Node.js server is running.<br>Health check: <code>/health</code><br>Info: <code>/api/info</code></p></div></body></html>`);
});

server.listen(PORT, '0.0.0.0', () => {
  console.log('Server listening on port ' + PORT);
});

process.on('SIGTERM', () => server.close(() => process.exit(0)));
