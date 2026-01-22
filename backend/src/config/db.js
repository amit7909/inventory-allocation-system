const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // Ensure you have MongoDB running locally or use your Atlas string
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/inventory_system');
    console.log('MongoDB Connected');
  } catch (error) {
    console.error('Database connection failed:', error);
    process.exit(1);
  }
};

module.exports = connectDB;