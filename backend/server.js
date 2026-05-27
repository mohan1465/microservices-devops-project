const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Backend API is running!',
    timestamp: new Date().toISOString()
  });
});

// Get all items
app.get('/api/items', (req, res) => {
  res.json([
    { id: 1, name: 'Item One', status: 'active' },
    { id: 2, name: 'Item Two', status: 'active' },
    { id: 3, name: 'Item Three', status: 'inactive' }
  ]);
});

// Post item
app.post('/api/items', (req, res) => {
  const item = req.body;
  res.json({ message: 'Item created!', item });
});

app.listen(PORT, () => {
  console.log('Backend API running on port ' + PORT);
});
