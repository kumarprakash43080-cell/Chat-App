import React, { useEffect, useState } from 'react';
import { MessageSquare, Users, Heart, Star, Sparkles, Zap, Shield, Coffee } from 'lucide-react';
import { motion } from "framer-motion";

const AuthImagePattern = ({ title, subtitle }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const floatingIcons = [
    { Icon: Users, color: 'text-blue-500' },
    { Icon: Heart, color: 'text-rose-500' },
    { Icon: Star, color: 'text-amber-500' },
    { Icon: Sparkles, color: 'text-purple-500' },
    { Icon: Zap, color: 'text-yellow-500' },
    { Icon: Shield, color: 'text-emerald-500' },
    { Icon: Coffee, color: 'text-orange-500' },
  ];

  return (
    <div className="relative">
      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center w-full p-12">
        <div className="max-w-md text-center space-y-8 bg-transparent p-8 rounded-2xl">
          {/* Main Icon */}
          <motion.div
            initial={{ opacity: 0, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative h-64"
          >
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="relative animate-float">
                <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-2xl blur-xl opacity-70 animate-pulse" />
                <div className="relative h-24 w-24 rounded-2xl bg-base-100 flex items-center justify-center shadow-2xl">
                  <MessageSquare className="h-12 w-12 text-primary" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Icons Row */}
          <div className="flex justify-center space-x-2 mt-2">
            {floatingIcons.map(({ Icon, color }, index) => (
              <motion.div
                key={index}
                className="relative group"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-primary/50 to-secondary/50 rounded-xl blur-sm opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative h-12 w-12 rounded-xl bg-base-100 shadow-lg flex items-center justify-center transition-transform duration-300 group-hover:translate-y-[-5px] group-hover:shadow-[0_4px_20px_rgba(0,0,0,0.2)]">
                  <Icon className={`h-6 w-6 ${color}`} />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="relative space-y-4"
          >
            <h2 className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              {title}
            </h2>
            <p className="text-base-content/70 text-lg leading-relaxed">
              {subtitle}
            </p>
          </motion.div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default AuthImagePattern;