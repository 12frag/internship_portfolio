const mongoose = require('mongoose');

const connectDB = async () => {
  const uri = process.env.MONGO_URI;

  if (!uri || uri.includes('<db_password>') || uri.includes('YOUR_REAL_PASSWORD') || uri.includes('APNA_PASSWORD')) {
    console.warn('MongoDB not connected: valid MONGO_URI missing in backend/.env');
    console.warn('Backend is running in DEMO MODE. Website will still work.');
    return false;
  }

  try {
    mongoose.set('bufferCommands', false);

    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 8000
    });

    console.log('MongoDB Connected');
    return true;
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
    console.warn('Backend is running in DEMO MODE. Website will still work.');
    return false;
  }
};

module.exports = connectDB;

