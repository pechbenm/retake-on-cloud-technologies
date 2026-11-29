const http = require('http');
const os = require('os');
 
const PORT = process.env.PORT || 3000;
const GREETING = process.env.GREETING || 'greeting is not set';
const APP_ENV = process.env.APP_ENV || 'unknown';
const API_TOKEN = process.env.API_TOKEN || '';
 
const server = http.createServer((req, res) => {
  if (req.url === '/api/health') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    return res.end('ok');
  }
  if (req.url === '/api' || req.url.startsWith('/api/')) {
    const body = {
      message: GREETING,
      env: APP_ENV,
      pod: os.hostname(),
      secretLoaded: API_TOKEN.length > 0,
      secretLength: API_TOKEN.length,
    };
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    return res.end(JSON.stringify(body));
  }
  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end('not found');
});
 
server.listen(PORT, () => console.log('backend listening on ' + PORT));
