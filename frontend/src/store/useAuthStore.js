import { create } from "zustand";
import { axiosInstance } from "../lib/axios.js";
import toast from "react-hot-toast";
import { io } from "socket.io-client";

// Extract the base URL without the /api path for socket connection
const API_URL = import.meta.env.VITE_API_URL;
const SOCKET_URL = API_URL.replace('/api', '');

export const useAuthStore = create((set, get) => ({
  authUser: null,
  isSigningUp: false,
  isLoggingIn: false,
  isUpdatingProfile: false,
  isCheckingAuth: true,
  onlineUsers: [],
  socket: null,

  checkAuth: async () => {
    try {
      const res = await axiosInstance.get("/auth/check");
      console.log("Check auth response:", res.data);
      
      set({ authUser: res.data });
      get().connectSocket();
    } catch (error) {
      console.log("Error in checkAuth:", error);
      set({ authUser: null });
    } finally {
      set({ isCheckingAuth: false });
    }
  },

  signup: async (data) => {
    set({ isSigningUp: true });
    try {
      console.log("Sending signup request with data:", data);
      
      const res = await axiosInstance.post("/auth/signup", data);
      console.log("Signup response:", res.data);
      
      set({ authUser: res.data });
      toast.success("Account created successfully");
      get().connectSocket();
    } catch (error) {
      console.error("Signup error:", error);
      
      // More detailed error handling
      if (error.response) {
        toast.error(error.response.data.message || "Signup failed");
        console.error("Error response:", error.response.data);
      } else if (error.request) {
        toast.error("No response from server. Please try again.");
        console.error("No response received:", error.request);
      } else {
        toast.error(error.message || "An error occurred during signup");
        console.error("Error:", error.message);
      }
    } finally {
      set({ isSigningUp: false });
    }
  },

  login: async (data) => {
    set({ isLoggingIn: true });
    try {
      console.log("Sending login request with data:", data);
      
      const res = await axiosInstance.post("/auth/login", data);
      console.log("Login response:", res.data);
      
      set({ authUser: res.data });
      toast.success("Logged in successfully");
      get().connectSocket();
    } catch (error) {
      console.error("Login error:", error);
      
      // More detailed error handling
      if (error.response) {
        toast.error(error.response.data.message || "Login failed");
        console.error("Error response:", error.response.data);
      } else if (error.request) {
        toast.error("No response from server. Please try again.");
        console.error("No response received:", error.request);
      } else {
        toast.error(error.message || "An error occurred during login");
        console.error("Error:", error.message);
      }
    } finally {
      set({ isLoggingIn: false });
    }
  },

  logout: async () => {
    try {
      await axiosInstance.post("/auth/logout");
      set({ authUser: null });
      toast.success("Logged out successfully");
      get().disconnectSocket();
    } catch (error) {
      toast.error(error.response.data.message);
    }
  },

  updateProfile: async (data) => {
    set({ isUpdatingProfile: true });
    try {
      if (!data.profilePic) {
        throw new Error("Profile picture is required");
      }

      console.log("Sending profile update request...");
      
      // Log the request data size
      const dataSize = new Blob([JSON.stringify(data)]).size;
      console.log(`Request data size: ${dataSize / (1024 * 1024)} MB`);

      const res = await axiosInstance.put("/auth/update-profile", data, {
        headers: {
          'Content-Type': 'application/json',
        },
        timeout: 30000 // 30 second timeout
      });
      
      console.log("Response received:", res.data);

      if (!res.data || !res.data.profilePic) {
        throw new Error("Invalid response from server");
      }

      // Update the local state with the new user data
      set({ 
        authUser: {
          ...get().authUser,
          profilePic: res.data.profilePic
        } 
      });
      
      toast.success("Profile updated successfully");
    } catch (error) {
      console.error("Error updating profile:", error);
      
      // More detailed error logging
      if (error.response) {
        // The request was made and the server responded with a status code
        // that falls out of the range of 2xx
        console.error("Response data:", error.response.data);
        console.error("Response status:", error.response.status);
        console.error("Response headers:", error.response.headers);
      } else if (error.request) {
        // The request was made but no response was received
        console.error("No response received:", error.request);
      } else {
        // Something happened in setting up the request that triggered an Error
        console.error("Error setting up request:", error.message);
      }

      toast.error(
        error.response?.data?.message || 
        error.message || 
        "Failed to update profile"
      );
    } finally {
      set({ isUpdatingProfile: false });
    }
  },

  connectSocket: () => {
    const { authUser } = get();
    if (!authUser || get().socket?.connected) return;

    // Use the correct socket URL without the /api path
    const socket = io(import.meta.env.MODE === "development" ? "http://localhost:5002" : SOCKET_URL, {
      query: {
        userId: authUser._id,
      },
      withCredentials: true,
    });
    socket.connect();

    set({ socket: socket });

    socket.on("getOnlineUsers", (userIds) => {
      set({ onlineUsers: userIds });
    });
  },
  disconnectSocket: () => {
    if (get().socket?.connected) get().socket.disconnect();
  },
}));
