const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(express.json());
app.use(cors());

// Serve frontend static files from project root (so http://localhost:5000 serves index.html)
app.use(express.static(__dirname));

// ✅ connect to MongoDB
// Use MONGODB_URI when deployed (e.g. MongoDB Atlas). Falls back to local MongoDB.
const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/restaurant';
mongoose.connect(mongoUri)
  .then(() => console.log(`✅ Connected to MongoDB: ${mongoUri.startsWith('mongodb://127.0.0.1') ? 'local' : 'remote'}`))
  .catch(err => console.error('❌ MongoDB connection error:', err));

// ✅ Menu Schema
const menuSchema = new mongoose.Schema({
  name: String,
  desc: String,
  price: Number,
});

const MenuItem = mongoose.model('MenuItem', menuSchema);

// ✅ API routes
app.get('/menu', async (req, res) => {
  const items = await MenuItem.find();
  res.json(items);
});

app.post('/menu', async (req, res) => {
  const newItem = new MenuItem(req.body);
  await newItem.save();
  res.json(newItem);
});

// Simple order endpoint: accepts a JSON body with `items` and `total` and echoes back a receipt.
// This does not persist orders to the DB (keeps it simple). If you want persistence, I can add an Order schema.
app.post('/order', (req, res) => {
  const order = req.body || {};
  const receipt = {
    id: Date.now().toString(),
    receivedAt: new Date().toISOString(),
    order,
    status: 'received',
  };
  res.json(receipt);
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
