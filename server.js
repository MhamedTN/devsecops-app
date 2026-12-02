const express = require('express');
const client = require('prom-client');

const app = express();
const PORT = process.env.PORT || 3000;

app.disable('x-powered-by');

client.collectDefaultMetrics();

const httpRequests = new client.Counter({
  name: 'http_requests_total',
  help: 'Total number of HTTP requests',
  labelNames: ['method', 'route', 'status'],
});

app.use((req, res, next) => {
  res.on('finish', () => {
    httpRequests.inc({
      method: req.method,
      route: req.route ? req.route.path : 'other',
      status: res.statusCode,
    });
  });
  next();
});

app.get('/', (req, res) => {
  res.send(`<!doctype html>
<html>
  <head><meta charset="utf-8"><title>DevSecOps Demo</title></head>
  <body style="font-family: sans-serif; text-align: center; margin-top: 15vh;">
    <h1>DevSecOps Demo App</h1>
    <p>Built, scanned and shipped by a secure CI/CD pipeline.</p>
  </body>
</html>`);
});

app.get('/health', (req, res) => {
  res.status(200).send('OK');
});

app.get('/metrics', async (req, res) => {
  res.set('Content-Type', client.register.contentType);
  res.end(await client.register.metrics());
});

app.listen(PORT, () => {
  console.log(`App listening on port ${PORT}`);
});