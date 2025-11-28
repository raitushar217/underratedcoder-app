import { X, Eye, EyeOff, Mail, Key } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { useState } from "react";

interface LoginProps {
  onBack: () => void;
  onSignupClick: () => void;
}

export function Login({ onBack, onSignupClick }: LoginProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [activeTab, setActiveTab] = useState<'signin' | 'signup'>('signin');
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle login logic here
    console.log("Login attempt:", formData);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleTabChange = (tab: 'signin' | 'signup') => {
    setActiveTab(tab);
    if (tab === 'signup') {
      onSignupClick();
    }
  };

  return (
    <div className="w-full max-w-sm mx-auto min-h-screen bg-black text-white overflow-hidden">
      {/* Status Bar */}
      <div className="bg-black h-8 flex items-center justify-between px-6">
        <div className="text-white text-sm font-medium">9:41</div>
        <div className="flex items-center space-x-2">
          <div className="flex space-x-1">
            <div className="w-1 h-3 bg-white/60 rounded-full"></div>
            <div className="w-1 h-3 bg-white/80 rounded-full"></div>
            <div className="w-1 h-3 bg-white rounded-full"></div>
          </div>
          <div className="w-6 h-3 bg-yellow-400 rounded-sm relative">
            <div className="w-1 h-1 bg-black rounded-full absolute right-0.5 top-1"></div>
          </div>
        </div>
      </div>

      {/* Modal Content */}
      <div className="px-8 py-10 mt-16">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-4xl text-white mb-3 font-black">Welcome</h1>
            <p className="text-gray-400 text-lg font-medium">Sign in to access your account</p>
          </div>
          <Button 
            variant="ghost" 
            size="sm" 
            className="p-3 hover:bg-gray-800 rounded-2xl min-w-[48px] min-h-[48px]"
            onClick={onBack}
          >
            <X className="w-7 h-7 text-gray-400" />
          </Button>
        </div>

        {/* Google Login */}
        <Button 
          variant="outline" 
          className="w-full border-gray-600 bg-black text-white hover:bg-gray-800 py-5 rounded-2xl mb-8 text-lg font-bold min-h-[56px]"
        >
          <div className="w-6 h-6 mr-4">
            <svg viewBox="0 0 24 24" className="w-full h-full">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
          </div>
          Continue with Google
        </Button>

        {/* Divider */}
        <div className="flex items-center my-8">
          <div className="flex-1 border-t border-gray-700"></div>
          <span className="px-6 text-gray-500 text-base font-medium">OR CONTINUE WITH EMAIL</span>
          <div className="flex-1 border-t border-gray-700"></div>
        </div>

        {/* Tab Buttons */}
        <div className="flex mb-8">
          <Button
            className={`flex-1 py-4 rounded-l-2xl rounded-r-none border-r border-gray-600 text-lg font-bold min-h-[56px] ${
              activeTab === 'signin' 
                ? 'bg-yellow-400 text-black hover:bg-yellow-300' 
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
            onClick={() => handleTabChange('signin')}
          >
            Sign In
          </Button>
          <Button
            className={`flex-1 py-4 rounded-r-2xl rounded-l-none text-lg font-bold min-h-[56px] ${
              activeTab === 'signup' 
                ? 'bg-yellow-400 text-black hover:bg-yellow-300' 
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
            onClick={() => handleTabChange('signup')}
          >
            Sign Up
          </Button>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="space-y-6">
            <div>
              <label className="block text-white text-base mb-3 font-medium">Email</label>
              <div className="relative">
                <Mail className="w-6 h-6 text-gray-400 absolute left-4 top-1/2 transform -translate-y-1/2" />
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  className="w-full bg-black border-gray-600 text-white placeholder-gray-500 rounded-2xl pl-14 py-5 text-lg focus:border-yellow-400 focus:ring-yellow-400 min-h-[56px]"
                  required
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="text-white text-base font-medium">Password</label>
                <button
                  type="button"
                  className="text-gray-400 text-base hover:text-gray-300 font-medium"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  Show
                </button>
              </div>
              <div className="relative">
                <Key className="w-6 h-6 text-gray-400 absolute left-4 top-1/2 transform -translate-y-1/2" />
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={(e) => handleInputChange("password", e.target.value)}
                  className="w-full bg-black border-gray-600 text-white placeholder-gray-500 rounded-2xl pl-14 pr-14 py-5 text-lg focus:border-yellow-400 focus:ring-yellow-400 min-h-[56px]"
                  required
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 p-0 hover:bg-transparent"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="w-6 h-6 text-gray-400" />
                  ) : (
                    <Eye className="w-6 h-6 text-gray-400" />
                  )}
                </Button>
              </div>
            </div>
          </div>

          <Button 
            type="submit"
            className="w-full bg-yellow-400 text-black hover:bg-yellow-300 py-5 rounded-2xl text-lg font-bold min-h-[56px]"
          >
            Sign in
          </Button>
        </form>

        {/* Terms */}
        <div className="text-center mt-10">
          <p className="text-gray-500 text-base font-medium">
            By continuing, you agree to our{" "}
            <button className="text-gray-400 underline hover:text-gray-300 font-medium">
              Terms of Service
            </button>{" "}
            and{" "}
            <button className="text-gray-400 underline hover:text-gray-300 font-medium">
              Privacy Policy
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}