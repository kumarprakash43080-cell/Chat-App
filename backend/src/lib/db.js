import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    // Set mongoose connection options
    mongoose.set('strictQuery', false);
    
    // Connection options with increased timeouts and retry settings
    const options = {
      serverSelectionTimeoutMS: 60000, // 60 seconds (default: 30s)
      socketTimeoutMS: 45000, // 45 seconds (default: 30s)
      connectTimeoutMS: 30000, // 30 seconds
      maxPoolSize: 10, // Maximum number of connections in the pool
      minPoolSize: 2, // Minimum number of connections in the pool
      retryWrites: true,
      retryReads: true,
      w: 'majority',
    };
    
    console.log("Connecting to MongoDB...");
    console.log("MongoDB URI length:", process.env.MONGODB_URI ? process.env.MONGODB_URI.length : 0);
    
    const conn = await mongoose.connect(process.env.MONGODB_URI, options);
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error("MongoDB connection error:", error);
    // Retry connection after 5 seconds
    console.log("Retrying connection in 5 seconds...");
    setTimeout(() => connectDB(), 5000);
  }
};
