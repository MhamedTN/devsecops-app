const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.disable('x-powered-by');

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

app.listen(PORT, () => {
  console.log(`App listening on port ${PORT}`);
});