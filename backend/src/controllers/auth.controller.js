import { generateToken } from "../lib/utils.js";
import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import cloudinary from "../lib/cloudinary.js";

export const signup = async (req, res) => {
  const { fullName, email, password } = req.body;
  try {
    console.log("Signup request received:", { fullName, email });
    
    if (!fullName || !email || !password) {
      console.log("Missing required fields");
      return res.status(400).json({ message: "All fields are required" });
    }

    if (password.length < 6) {
      console.log("Password too short");
      return res.status(400).json({ message: "Password must be at least 6 characters" });
    }

    const user = await User.findOne({ email });

    if (user) {
      console.log("Email already exists:", email);
      return res.status(400).json({ message: "Email already exists" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new User({
      fullName,
      email,
      password: hashedPassword,
    });

    if (newUser) {
      try {
        // generate jwt token here
        const token = generateToken(newUser._id, res);
        console.log("JWT token generated for new user");
        
        await newUser.save();
        console.log("New user saved to database:", newUser._id);

        res.status(201).json({
          _id: newUser._id,
          fullName: newUser.fullName,
          email: newUser.email,
          profilePic: newUser.profilePic,
        });
      } catch (tokenError) {
        console.error("Error generating token or saving user:", tokenError);
        res.status(500).json({ message: "Error creating user account", error: tokenError.message });
      }
    } else {
      console.log("Invalid user data");
      res.status(400).json({ message: "Invalid user data" });
    }
  } catch (error) {
    console.error("Error in signup controller", error);
    res.status(500).json({ 
      message: "Internal Server Error", 
      error: error.message,
      stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    console.log("Login request received:", { email });
    
    const user = await User.findOne({ email });

    if (!user) {
      console.log("User not found:", email);
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) {
      console.log("Incorrect password for user:", email);
      return res.status(400).json({ message: "Invalid credentials" });
    }

    try {
      const token = generateToken(user._id, res);
      console.log("JWT token generated for user:", user._id);

      res.status(200).json({
        _id: user._id,
        fullName: user.fullName,
        email: user.email,
        profilePic: user.profilePic,
      });
    } catch (tokenError) {
      console.error("Error generating token:", tokenError);
      res.status(500).json({ message: "Error during login process", error: tokenError.message });
    }
  } catch (error) {
    console.error("Error in login controller", error);
    res.status(500).json({ 
      message: "Internal Server Error", 
      error: error.message,
      stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
};

export const logout = (req, res) => {
  try {
    res.cookie("jwt", "", { maxAge: 0 });
    res.status(200).json({ message: "Logged out successfully" });
  } catch (error) {
    console.log("Error in logout controller", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const { profilePic } = req.body;
    const userId = req.user._id;

    if (!profilePic) {
      return res.status(400).json({ message: "Profile pic is required" });
    }

    // Validate base64 image
    if (!profilePic.startsWith('data:image')) {
      return res.status(400).json({ message: "Invalid image format" });
    }

    console.log("Attempting to upload to Cloudinary...");
    
    // Compress image before uploading
    const compressedImage = profilePic.replace(/^data:image\/\w+;base64,/, '');
    
    // Upload to cloudinary with error handling
    let uploadResponse;
    try {
      uploadResponse = await cloudinary.uploader.upload(`data:image/png;base64,${compressedImage}`, {
        folder: "chat_profile_pics",
        width: 500,
        crop: "fill",
        quality: "auto",
        fetch_format: "auto",
        flags: "progressive"
      });
      console.log("Cloudinary upload successful");
    } catch (cloudinaryError) {
      console.error("Cloudinary upload error:", cloudinaryError);
      return res.status(500).json({ 
        message: "Failed to upload image",
        error: cloudinaryError.message 
      });
    }

    // Update user in database
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { profilePic: uploadResponse.secure_url },
      { new: true }
    ).select("-password");

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    console.log("Profile updated successfully");
    res.status(200).json(updatedUser);
  } catch (error) {
    console.error("Error in update profile:", error);
    res.status(500).json({ 
      message: "Internal server error",
      error: error.message 
    });
  }
};

export const checkAuth = (req, res) => {
  try {
    res.status(200).json(req.user);
  } catch (error) {
    console.log("Error in checkAuth controller", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
