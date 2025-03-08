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
      directConnection: true,
    };
    
    console.log("Connecting to MongoDB...");
    
    // Get the MongoDB URI from environment variables
    const uri = process.env.MONGODB_URI;
    
    if (!uri) {
      throw new Error("MONGODB_URI is not defined in environment variables");
    }
    
    console.log("MongoDB URI length:", uri.length);
    
    // Connect to MongoDB
    const conn = await mongoose.connect(uri, options);
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error("MongoDB connection error:", error);
    // Retry connection after 5 seconds
    console.log("Retrying connection in 5 seconds...");
    setTimeout(() => connectDB(), 5000);
  }
};
