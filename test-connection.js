const mongoose = require('mongoose');
require('dotenv').config();

async function testConnection() {
  try {
    console.log('Testing MongoDB connection...');
    console.log('MongoDB URI:', process.env.MONGODB_URI ? 'Configured ✓' : 'Missing ✗');
    console.log('JWT Secret:', process.env.JWT_SECRET ? 'Configured ✓' : 'Missing ✗');
    console.log('Port:', process.env.PORT || 3000);
    
    // Test MongoDB connection
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✓ Successfully connected to MongoDB');
    
    // Test basic operations
    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log('✓ Database accessible');
    console.log('Available collections:', collections.map(c => c.name));
    
    await mongoose.disconnect();
    console.log('✓ Connection test completed successfully');
    
    console.log('\n🎉 Your API is ready to go!');
    console.log('Start the server with: npm run dev');
    console.log('API will be available at: http://localhost:' + (process.env.PORT || 3000));
    
  } catch (error) {
    console.error('✗ Connection test failed:', error.message);
    console.log('\nPlease check:');
    console.log('1. Your MongoDB URI is correct');
    console.log('2. Your internet connection');
    console.log('3. MongoDB Atlas cluster is running');
    process.exit(1);
  }
}

testConnection();
