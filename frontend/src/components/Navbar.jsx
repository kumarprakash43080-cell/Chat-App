import React from 'react';
import { Link } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";
import { LogOut, MessageSquare, Settings, User } from "lucide-react";

const Navbar = () => {
  const { logout, authUser } = useAuthStore();

  return (
    <header className="fixed w-full top-0 z-40 bg-base-100/95 backdrop-blur-md border-b border-base-200">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo Section */}
          <Link 
            to="/" 
            className="flex items-center gap-3 group"
          >
            <div className="relative">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-secondary rounded-lg blur-sm opacity-75 group-hover:opacity-100 transition-all duration-200" />
              <div className="relative h-9 w-9 rounded-lg bg-base-100 flex items-center justify-center shadow-md">
                <MessageSquare className="h-5 w-5 text-primary" />
              </div>
            </div>
            <div className="flex flex-col">
              <h1 className="text-lg font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Chatify
              </h1>
              <span className="text-[10px] text-base-content/70 font-medium">Connect & Chat</span>
            </div>
          </Link>

          {/* Actions Section */}
          <div className="flex items-center gap-2">
            {/* Settings Button */}
            <Link
              to="/settings"
              className="btn btn-ghost btn-sm gap-2"
            >
              <Settings className="h-4 w-4" />
              <span className="hidden sm:inline">Settings</span>
            </Link>

            {/* Profile Section */}
            {authUser && (
              <div className="flex items-center gap-2">
                <Link 
                  to="/profile" 
                  className="flex items-center gap-2 hover:bg-base-200 px-3 py-1.5 rounded-lg transition-colors"
                >
                  <div className="relative">
                    <img
                      src={authUser.profilePic || "/avatar.png"}
                      alt="profile"
                      className="h-8 w-8 rounded-full object-cover ring-2 ring-base-100"
                    />
                    <span className="absolute bottom-0 right-0 h-2.5 w-2.5 bg-success rounded-full ring-2 ring-base-100" />
                  </div>
                  <span className="hidden sm:inline font-medium text-base-content">
                    {authUser.fullName?.split(' ')[0]}
                  </span>
                </Link>

                {/* Logout Button */}
                <button 
                  onClick={logout}
                  className="btn btn-error btn-sm gap-2"
                >
                  <LogOut className="h-4 w-4" />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;