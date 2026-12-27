const express = require('express');
const dotenv = require('dotenv');

dotenv.config();

console.log('Testing environment variables...');
console.log('PORT:', process.env.PORT);
console.log('MONGODB_URI:', process.env.MONGODB_URI ? 'Defined' : 'NOT DEFINED');
console.log('JWT_SECRET:', process.env.JWT_SECRET ? 'Defined' : 'NOT DEFINED');

console.log('\nTesting Express...');
const app = express();
console.log('Express app created successfully');

console.log('\nTesting database connection...');
const connectDatabase = require('./config/database');

connectDatabase()
  .then(() => {
    console.log('\n✅ All tests passed! Backend is ready to run.');
    console.log('\nYou can now start the server with:');
    console.log('  npm run dev  (for development with nodemon)');
    console.log('  npm start    (for production)');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n❌ Database connection failed:', error.message);
    console.log('\nMake sure MongoDB is running:');
    console.log('  - Start MongoDB service');
    console.log('  - Or check your MONGODB_URI in .env file');
    process.exit(1);
  });
