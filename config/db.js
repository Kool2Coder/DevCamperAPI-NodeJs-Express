const mongoose = require('mongoose');

const connectDB = async () => {
  // The options you listed (useNewUrlParser, useUnifiedTopology, etc.)
  // are no longer needed in Mongoose 6 and above.
  // You can just pass the URI.
  const conn = await mongoose.connect(process.env.MONGO_URI);

  console.log(`MongoDB Connected: ${conn.connection.host}`);
}

// FIX: Change 'module.export' to 'module.exports'
module.exports = connectDB;