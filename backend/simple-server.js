const express = require('express');
const cors = require('cors');

console.log('🚀 Starting simple backend test...');

const app = express();
app.use(cors());
app.use(express.json());

// Simple test route
app.get('/api/cars', (req, res) => {
  console.log('✅ GET /api/cars called');
  res.json({
    message: 'Test response from cars endpoint',
    cars: [
      { id: 1, make: 'Toyota', model: 'Camry', pricePerDay: 50 },
      { id: 2, make: 'Honda', model: 'Civic', pricePerDay: 45 }
    ]
  });
});

app.get('/api/test', (req, res) => {
  res.json({ message: 'Backend is working!' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Simple test server running on port ${PORT}`);
  console.log(`🌐 Test endpoint: http://localhost:${PORT}/api/test`);
  console.log(`🚗 Cars endpoint: http://localhost:${PORT}/api/cars`);
});
