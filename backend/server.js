// backend/server.js
const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');
const bodyParser = require('body-parser');
const app = express();
const DB_PATH = path.join(__dirname, 'db.json');
const PORT = 4000;

app.use(cors());
app.use(bodyParser.json());

// Helper to read/write DB
function readDB() {
  const raw = fs.readFileSync(DB_PATH);
  return JSON.parse(raw);
}
function writeDB(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

// Auth: simple credential check
app.post('/auth/login', (req, res) => {
  const { email, password } = req.body;
  const db = readDB();
  const user = db.users.find(u => u.email === email && u.password === password);
  if (!user) return res.status(401).json({ message: 'Credenciales inválidas' });
  // token simulado (en evaluación esto funciona)
  const token = Buffer.from(`${user.id}:${user.email}`).toString('base64');
  res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
});

// Get all products + filter query ?brand=&category=&q=
app.get('/products', (req, res) => {
  const { brand, category, q } = req.query;
  let products = readDB().products;
  if (brand) products = products.filter(p => p.brand === brand);
  if (category) products = products.filter(p => p.category === category);
  if (q) products = products.filter(p => 
    p.name.toLowerCase().includes(q.toLowerCase()) || 
    p.sku.toLowerCase().includes(q.toLowerCase()));
  res.json(products);
});

app.get('/products/:sku', (req, res) => {
  const sku = req.params.sku;
  const products = readDB().products;
  const p = products.find(x => x.sku === sku);
  if (!p) return res.status(404).json({ message: 'Producto no encontrado' });
  res.json(p);
});

// Create product
app.post('/products', (req, res) => {
  const db = readDB();
  const product = req.body;
  // basic validation
  if (!product.sku) return res.status(400).json({ message: 'SKU requerido' });
  product.createdAt = new Date().toISOString();
  db.products.push(product);
  writeDB(db);
  res.status(201).json(product);
});

// Update product by sku
app.put('/products/:sku', (req, res) => {
  const sku = req.params.sku;
  const db = readDB();
  const idx = db.products.findIndex(p => p.sku === sku);
  if (idx === -1) return res.status(404).json({ message: 'No existe' });
  const updated = { ...db.products[idx], ...req.body };
  db.products[idx] = updated;
  writeDB(db);
  res.json(updated);
});

// Toggle active (or partial update)
app.patch('/products/:sku', (req, res) => {
  const sku = req.params.sku;
  const db = readDB();
  const idx = db.products.findIndex(p => p.sku === sku);
  if (idx === -1) return res.status(404).json({ message: 'No existe' });
  db.products[idx] = { ...db.products[idx], ...req.body };
  writeDB(db);
  res.json(db.products[idx]);
});

// Delete product
app.delete('/products/:sku', (req, res) => {
  const sku = req.params.sku;
  const db = readDB();
  const newProducts = db.products.filter(p => p.sku !== sku);
  db.products = newProducts;
  writeDB(db);
  res.status(204).send();
});

app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
