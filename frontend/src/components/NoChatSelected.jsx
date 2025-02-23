import { MessageSquare, Sparkles, Users, Heart, Send } from "lucide-react";
import { useState, useEffect } from "react";

const NoChatSelected = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="z-10 w-full flex flex-1 border rounded-lg border-base-300 flex-col items-center justify-center p-8 bg-transparent backdrop-blur-sm from-base-100 to-base-200">
      {/* Main Content Container */}
      <div className="max-w-2xl text-center space-y-12">
        {/* Hero Section */}
        <div className={`
          space-y-6 transition-all duration-1000
          ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}
        `}>
          {/* Icon Container */}
          <div className="relative mx-auto w-fit">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-3xl blur-xl opacity-70 animate-pulse" />
            <div className="relative h-24 w-24 rounded-3xl bg-base-100 flex items-center justify-center shadow-2xl border border-base-content/10 group hover:scale-105 transition-transform duration-300">
              <MessageSquare className="h-12 w-12 text-primary group-hover:rotate-12 transition-transform duration-300" />
              <Sparkles className="absolute -top-2 -right-2 h-6 w-6 text-secondary animate-bounce" />
            </div>
          </div>

          {/* Welcome Text */}
          <div>
            <h2 className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-3">
              Welcome to Chatify!
            </h2>
            <p className="text-base-content/60 text-lg">
              Start a conversation and connect with your friends
            </p>
          </div>
        </div>

        {/* Quick Start Guide */}
        <div className={`
          text-center transition-all duration-1000 delay-700
          ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}
        `}>
          <p className="text-base-content/60">
            Select a conversation from the sidebar to start chatting
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          50% { transform: translate(20px, -20px) rotate(10deg); }
        }
      `}</style>
    </div>
  );
};

export default NoChatSelected;