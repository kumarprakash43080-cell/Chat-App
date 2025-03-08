import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

export const protectRoute = async (req, res, next) => {
  try {
    const token = req.cookies.jwt;
    
    console.log("Cookies received:", req.cookies);
    
    if (!token) {
      console.log("No JWT token found in cookies");
      return res.status(401).json({ message: "Unauthorized - No Token Provided" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (!decoded) {
      console.log("Invalid JWT token");
      return res.status(401).json({ message: "Unauthorized - Invalid Token" });
    }

    console.log("Decoded token:", decoded);
    
    const user = await User.findById(decoded.userId).select("-password");

    if (!user) {
      console.log("User not found for ID:", decoded.userId);
      return res.status(404).json({ message: "User not found" });
    }

    req.user = user;
    console.log("User authenticated:", user._id);
    
    next();
  } catch (error) {
    console.log("Error in protectRoute middleware: ", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};