const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

// Fallback URI for local development if .env is missing
const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/mednlp';

const connectDB = async () => {
  try {
    await mongoose.connect(mongoUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB connected');
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
