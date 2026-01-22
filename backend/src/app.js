require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const orderRoutes = require('./routes/orderRoutes');

const app = express();

// Middleware
app.use(cors()); // Allow Frontend to communicate
app.use(express.json()); // Allow parsing JSON bodies

// Database Connection
connectDB();

// Routes
app.use('/', orderRoutes); // Mounts the route at root, so URL is localhost:3000/order

// Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});