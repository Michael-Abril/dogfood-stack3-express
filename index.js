const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ name: 'Dogfood Stack 3: Express API', status: 'OK' });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', stack: 'express-api' });
});

app.get('/api/items', (req, res) => {
  res.json({ items: [{ id: 1, name: 'Item One' }, { id: 2, name: 'Item Two' }] });
});

app.listen(PORT, () => {
  console.log(`Express API running on port ${PORT}`);
});
