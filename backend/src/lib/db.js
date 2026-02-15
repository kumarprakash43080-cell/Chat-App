import mongoose from "mongoose";

export const connectDB = async () => {
  try {
   
    mongoose.set('strictQuery', false);
    
   
    const options = {
      serverSelectionTimeoutMS: 60000,
      socketTimeoutMS: 45000, 
      connectTimeoutMS: 30000, 
      maxPoolSize: 10, 
      minPoolSize: 2,
      retryWrites: true,
      retryReads: true,
      w: 'majority'
    };
    
    console.log("Connecting to MongoDB...");
    
   
    const uri = process.env.MONGODB_URI;
    
    if (!uri) {
      throw new Error("MONGODB_URI is not defined in environment variables");
    }
    
    console.log("MongoDB URI length:", uri.length);
    
 
    const conn = await mongoose.connect(uri, options);
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error("MongoDB connection error:", error);
    // Retry connection after 5 seconds
    console.log("Retrying connection in 5 seconds...");
    setTimeout(() => connectDB(), 5000);
  }
};
