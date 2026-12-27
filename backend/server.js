// load environment variables as early as possible
require('dotenv').config({ path: __dirname + '/.env' });

const express = require('express');
const cors = require('cors');
const connectDatabase = require('./config/database');

// verify that MONGODB_URI or MONGO_URI is available
const mongoUri = process.env.MONGODB_URI || process.env.MONGO_URI;
if (!mongoUri) {
  console.error('Error: MONGODB_URI or MONGO_URI is not defined in environment');
  process.exit(1);
}
console.log('MongoDB URI loaded successfully');

const app = express();

const startServer = async () => {
  console.log('startServer() called');
  // make sure database is connected before we register middleware/routes
  await connectDatabase();
  console.log('Database connection completed');

  app.use(cors());
  app.use(express.json());
  app.use('/uploads', express.static('uploads'));

  console.log('Registering routes');
  app.use('/api/auth', require('./routes/authRoutes'));
  app.use('/api/users', require('./routes/userRoutes'));
  app.use('/api/complaints', require('./routes/complaintRoutes'));
  app.use('/api/tags', require('./routes/tagRoutes'));
  app.use('/api/feedback', require('./routes/feedbackRoutes'));
  app.use('/api/chatbot', require('./routes/chatbotRoutes'));

  app.get('/api/health', (req, res) => {
    res.json({
      status: 'OK',
      mongodb: require('mongoose').connection.readyState === 1 ? 'Connected' : 'Disconnected',
      timestamp: new Date()
    });
  });

  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer().catch(err => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
