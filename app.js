const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.json({
    message: 'Hello from WSL2!',
    hostname: require('os').hostname(),
    uptime: Math.floor(process.uptime()) + 's'
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/version', (req, res) => {
  res.json({ version: '1.0.0', env: process.env.NODE_ENV || 'development' });
});

app.listen(PORT, () => console.log(`App running on port ${PORT}`));
