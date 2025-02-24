import { useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
import { Eye, EyeOff, Loader2, Lock, Mail, MessageSquare } from "lucide-react";
import { Link } from "react-router-dom";
import AuthImagePattern from "../components/AuthImagePattern";
import ElegantShape from "../components/ui/ElegantBackground";

const BASE_URL = import.meta.env.VITE_API_URL;

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const { login, isLoggingIn } = useAuthStore();

  const handleSubmit = async (e) => {
    e.preventDefault();
    login(formData);
  };

  return (
    <div className="relative min-h-screen grid lg:grid-cols-2 bg-base-300 overflow-hidden">
      {/* Shared Background */}
      <div className="absolute inset-0">
        <ElegantShape
          delay={0.2}
          width={600}
          height={200}
          rotate={-15}
          gradient="from-primary/[0.15]"
          className="right-[-5%] top-[70%]"
        />
        <ElegantShape
          delay={0.4}
          width={500}
          height={150}
          rotate={-8}
          gradient="from-secondary/[0.15]"
          className="left-[5%] bottom-[5%]"
        />
        <ElegantShape
          delay={0.6}
          width={400}
          height={120}
          rotate={20}
          gradient="from-accent/[0.15]"
          className="right-[15%] top-[10%]"
        />
        <ElegantShape
          delay={0.7}
          width={300}
          height={100}
          rotate={-25}
          gradient="from-primary/[0.15]"
          className="left-[20%] top-[15%]"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-base-300 via-transparent to-base-300/80 pointer-events-none" />
      </div>

      {/* Left Side - Form */}
      <div className="relative z-10 flex flex-col justify-center items-center p-6 sm:p-12">
        <div className="w-full max-w-md space-y-8 bg-transparent p-8 rounded-2xl">
          {/* Logo & Header */}
          <div className="text-center mb-8">
            <div className="flex flex-col items-center gap-3 group">
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-xl blur-lg opacity-60 group-hover:opacity-100 transition-all duration-300" />
                <div className="relative h-14 w-14 rounded-xl bg-base-100 flex items-center justify-center shadow-lg">
                  <MessageSquare className="h-7 w-7 text-primary" />
                </div>
              </div>
              <div className="space-y-1">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Welcome Back
                </h1>
                <p className="text-base-content/60">Sign in to your account</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email Input */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Email</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-base-content/40" />
                </div>
                <input
                  type="email"
                  className="input input-bordered w-full pl-10 focus:input-primary transition-all duration-200"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Password</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-base-content/40" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  className="input input-bordered w-full pl-10 focus:input-primary transition-all duration-200"
                  placeholder="Enter password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center hover:text-base-content/60 transition-colors"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5 text-base-content/40" />
                  ) : (
                    <Eye className="h-5 w-5 text-base-content/40" />
                  )}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button 
              type="submit" 
              className="btn btn-primary w-full mt-6 gap-2 min-h-12"
              disabled={isLoggingIn}
            >
              {isLoggingIn ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Signing you in...
                </>
              ) : (
                "Sign in"
              )}
            </button>
          </form>

          {/* Create Account Link */}
          <div className="text-center pt-4">
            <p className="text-base-content/60">
              Don&apos;t have an account?{" "}
              <Link to="/signup" className="link link-primary font-medium hover:link-primary/90 transition-colors">
                Create account
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Right Side - Pattern */}
      <div className="relative z-10 hidden lg:flex items-center justify-center">
        <div className="max-w-md text-center space-y-8">
          <AuthImagePattern 
            title="Welcome Back" 
            subtitle="Sign in to continue your conversations and catch up with your messages." 
          />
        </div>
      </div>
    </div>
  );
};

export default LoginPage;