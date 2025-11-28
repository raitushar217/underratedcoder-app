import { Search, Menu, Code, BookOpen, Users, Trophy, Github, Twitter, Linkedin, Home, Play, Award, MessageCircle, Info, Mail, Settings, Bell, Star, TrendingUp, ArrowLeft, X, LogIn, UserPlus, Calendar, CheckCircle, GraduationCap, Briefcase, MoreHorizontal, Sun, Moon } from "lucide-react";
import { Button } from "./components/ui/button";
import { Card, CardContent } from "./components/ui/card";
import { Badge } from "./components/ui/badge";
import { Login } from "./components/Login";
import { Signup } from "./components/Signup";
import { Jobs } from "./components/Jobs";
import { Admissions } from "./components/Admissions";
import { useState } from "react";
import underratedCoderIcon from 'figma:asset/8784eaeb9ac03123bbccc5056f8120e0aaf05992.png';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentScreen, setCurrentScreen] = useState<'home' | 'login' | 'signup' | 'jobs' | 'admissions'>('home');
  const [isDarkMode, setIsDarkMode] = useState(true);

  const featuredCourses = [
    {
      id: 1,
      title: "DSA LIVE CLASS",
      category: "Data Structures",
      students: "2,500+",
      difficulty: "Intermediate",
      rating: 4.9,
      originalPrice: "₹4,999",
      currentPrice: "₹2,999",
      discount: "40% OFF",
      features: ["Live Interactive Sessions", "Doubt Resolution", "Career Guidance"]
    },
    {
      id: 2,
      title: "FULLSTACK WEB DEVELOPMENT",
      category: "Web Development",
      students: "5,200+",
      difficulty: "Beginner to Advanced",
      rating: 4.8,
      originalPrice: "₹4,999",
      currentPrice: "₹2,999",
      discount: "40% OFF",
      features: ["MERN Stack", "Live Projects", "Industry Mentorship"]
    }
  ];

  const stats = [
    { icon: <Users className="w-5 h-5" />, number: "7,000+", label: "Students Mentored" },
    { icon: <Trophy className="w-5 h-5" />, number: "6+", label: "Hackathon Wins" },
    { icon: <Award className="w-5 h-5" />, number: "100%", label: "Verified Certificates" },
    { icon: <Code className="w-5 h-5" />, number: "50+", label: "Live Projects" }
  ];

  const whyUnderratedCoder = [
    {
      icon: <BookOpen className="w-5 h-5" />,
      title: "Structured Learning",
      description: "Comprehensive curriculum designed for real-world skills"
    },
    {
      icon: <Code className="w-5 h-5" />,
      title: "Project-Based Approach", 
      description: "Learn by building actual projects with industry standards"
    },
    {
      icon: <Users className="w-5 h-5" />,
      title: "Career Support",
      description: "Get placement assistance and interview preparation"
    }
  ];

  const certificateFeatures = [
    "Shareable on LinkedIn to boost your profile",
    "Contains a unique ID for employer verification", 
    "Recognized credential for your hard work and skills"
  ];

  const expertProfile = {
    name: "Kartik Rai",
    title: "Software Engineer & Mentor",
    image: "/api/placeholder/80/80",
    experience: [
      "Real-world experience with Next.js, Angular, React, Node.js & more",
      "Successfully mentored over 7,000 students to success",
      "Winner of 6+ Hackathons"
    ]
  };

  const menuItems = [
    { icon: <GraduationCap className="w-5 h-5" />, label: "Admission", action: () => setCurrentScreen('admissions') },
    { icon: <Play className="w-5 h-5" />, label: "Live Class" },
    { icon: <Code className="w-5 h-5" />, label: "Coding" },
    { icon: <Briefcase className="w-5 h-5" />, label: "Job", action: () => setCurrentScreen('jobs') },
    { icon: <MoreHorizontal className="w-5 h-5" />, label: "Others" },
    { icon: <LogIn className="w-5 h-5" />, label: "Sign In", action: () => setCurrentScreen('login') },
    { icon: <UserPlus className="w-5 h-5" />, label: "Sign Up", action: () => setCurrentScreen('signup') }
  ];

  const quickActions = [
    { icon: <Code className="w-5 h-5" />, label: "Start Coding", gradient: "from-yellow-400 to-yellow-500" },
    { icon: <BookOpen className="w-5 h-5" />, label: "Free Courses", gradient: "from-yellow-500 to-yellow-600" },
    { icon: <Users className="w-5 h-5" />, label: "Community", gradient: "from-yellow-400 to-yellow-600" },
    { icon: <Trophy className="w-5 h-5" />, label: "Challenges", gradient: "from-yellow-500 to-yellow-400" }
  ];

  // Handle screen navigation
  if (currentScreen === 'login') {
    return (
      <Login 
        onBack={() => setCurrentScreen('home')}
        onSignupClick={() => setCurrentScreen('signup')}
      />
    );
  }

  if (currentScreen === 'signup') {
    return (
      <Signup 
        onBack={() => setCurrentScreen('home')}
        onLoginClick={() => setCurrentScreen('login')}
      />
    );
  }

  if (currentScreen === 'jobs') {
    return (
      <Jobs 
        onBack={() => setCurrentScreen('home')}
      />
    );
  }

  if (currentScreen === 'admissions') {
    return (
      <Admissions 
        onBack={() => setCurrentScreen('home')}
      />
    );
  }

  return (
    <div className={`w-full max-w-sm mx-auto min-h-screen relative overflow-hidden transition-colors duration-300 ${
      isDarkMode 
        ? 'bg-black text-white' 
        : 'bg-white text-black'
    }`}>
      {/* Menu Overlay */}
      {isMenuOpen && (
        <div className={`absolute inset-0 z-50 overflow-y-auto transition-colors duration-300 ${
          isDarkMode ? 'bg-black' : 'bg-white'
        }`}>
          {/* Status Bar */}
          <div className={`h-8 flex items-center justify-between px-6 transition-colors duration-300 ${
            isDarkMode ? 'bg-black' : 'bg-white'
          }`}>
            <div className={`text-sm font-medium transition-colors duration-300 ${
              isDarkMode ? 'text-white' : 'text-gray-900'
            }`}>9:41</div>
            <div className="flex items-center space-x-2">
              <div className="flex space-x-1">
                <div className={`w-1 h-3 rounded-full ${isDarkMode ? 'bg-white/60' : 'bg-gray-400/60'}`}></div>
                <div className={`w-1 h-3 rounded-full ${isDarkMode ? 'bg-white/80' : 'bg-gray-400/80'}`}></div>
                <div className={`w-1 h-3 rounded-full ${isDarkMode ? 'bg-white' : 'bg-gray-900'}`}></div>
              </div>
              <div className="w-6 h-3 bg-yellow-400 rounded-sm relative">
                <div className="w-1 h-1 bg-black rounded-full absolute right-0.5 top-1"></div>
              </div>
            </div>
          </div>

          {/* Menu Header */}
          <div className="bg-gradient-to-br from-yellow-400 via-yellow-500 to-yellow-600 p-8 relative overflow-hidden transition-all duration-300 shadow-lg">
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-20 translate-x-20"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-5">
                  <div className="w-16 h-16 bg-black rounded-2xl flex items-center justify-center shadow-xl p-3">
                    <img src={underratedCoderIcon} alt="UnderratedCoder" className="w-full h-full object-contain" />
                  </div>
                  <div>
                    <h2 className="text-black text-2xl font-black">UnderratedCoder</h2>
                    <p className="text-black/80 text-base font-semibold">Learn. Code. Excel.</p>
                  </div>
                </div>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="p-3 hover:bg-black/20 rounded-2xl transition-colors min-w-[48px] min-h-[48px]"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <X className="w-7 h-7 text-black" />
                </Button>
              </div>
            </div>
          </div>

          {/* Menu Items */}
          <nav className="p-6">
            <ul className="space-y-4">
              {menuItems.map((item, index) => (
                <li key={index}>
                  <Button 
                    variant="ghost" 
                    className={`w-full justify-start p-5 h-auto rounded-2xl transition-all duration-200 min-h-[64px] ${
                      item.active 
                        ? 'bg-yellow-400 text-black shadow-lg' 
                        : `${isDarkMode ? 'text-white hover:bg-yellow-400/10 hover:text-yellow-400' : 'text-gray-900 hover:bg-yellow-50 hover:text-yellow-600'} hover:shadow-md`
                    }`}
                    onClick={() => {
                      setIsMenuOpen(false);
                      if (item.action) item.action();
                    }}
                  >
                    <div className={`p-3 rounded-xl ${
                      item.active 
                        ? 'bg-black/20' 
                        : isDarkMode ? 'bg-gray-800' : 'bg-gray-100'
                    }`}>
                      {item.icon}
                    </div>
                    <span className="ml-5 text-lg font-semibold">{item.label}</span>
                  </Button>
                </li>
              ))}
            </ul>
            
            {/* Social Links */}
            <div className="mt-10 pt-8 border-t border-yellow-400/30">
              <p className={`text-base mb-6 font-semibold transition-colors duration-300 ${
                isDarkMode ? 'text-gray-400' : 'text-gray-600'
              }`}>Connect With Us</p>
              <div className="flex space-x-5">
                <div className={`p-4 rounded-2xl hover:bg-yellow-400 transition-all duration-300 cursor-pointer min-w-[56px] min-h-[56px] flex items-center justify-center group ${
                  isDarkMode ? 'bg-gray-800' : 'bg-gray-100'
                }`}>
                  <Github className={`w-6 h-6 transition-colors duration-300 ${isDarkMode ? 'text-yellow-400 group-hover:text-black' : 'text-yellow-600 group-hover:text-black'}`} />
                </div>
                <div className={`p-4 rounded-2xl hover:bg-yellow-400 transition-all duration-300 cursor-pointer min-w-[56px] min-h-[56px] flex items-center justify-center group ${
                  isDarkMode ? 'bg-gray-800' : 'bg-gray-100'
                }`}>
                  <Twitter className={`w-6 h-6 transition-colors duration-300 ${isDarkMode ? 'text-yellow-400 group-hover:text-black' : 'text-yellow-600 group-hover:text-black'}`} />
                </div>
                <div className={`p-4 rounded-2xl hover:bg-yellow-400 transition-all duration-300 cursor-pointer min-w-[56px] min-h-[56px] flex items-center justify-center group ${
                  isDarkMode ? 'bg-gray-800' : 'bg-gray-100'
                }`}>
                  <Linkedin className={`w-6 h-6 transition-colors duration-300 ${isDarkMode ? 'text-yellow-400 group-hover:text-black' : 'text-yellow-600 group-hover:text-black'}`} />
                </div>
              </div>
            </div>
          </nav>
        </div>
      )}

      {/* Status Bar */}
      <div className={`h-8 flex items-center justify-between px-6 transition-colors duration-300 ${
        isDarkMode ? 'bg-black' : 'bg-white'
      }`}>
        <div className={`text-sm font-medium transition-colors duration-300 ${
          isDarkMode ? 'text-white' : 'text-black'
        }`}>9:41</div>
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

      {/* Header */}
      <header className={`backdrop-blur-sm px-6 py-5 flex items-center justify-between border-b sticky top-8 z-40 transition-colors duration-300 ${
        isDarkMode 
          ? 'bg-black/95 border-gray-800/50' 
          : 'bg-white/95 border-gray-200/50 shadow-sm'
      }`}>
        <Button 
          variant="ghost" 
          size="sm" 
          className={`p-3 rounded-2xl transition-colors min-w-[48px] min-h-[48px] ${
            isDarkMode ? 'hover:bg-gray-800' : 'hover:bg-yellow-50'
          }`}
          onClick={() => setIsMenuOpen(true)}
        >
          <Menu className={`w-7 h-7 transition-colors duration-300 ${
            isDarkMode ? 'text-white' : 'text-gray-900'
          }`} />
        </Button>
        <h1 className={`font-bold text-xl transition-colors duration-300 ${
          isDarkMode ? 'text-white' : 'text-gray-900'
        }`}>Home</h1>
        <div className="flex items-center space-x-3">
          <Button 
            variant="ghost" 
            size="sm" 
            className={`p-3 rounded-2xl transition-all duration-300 min-w-[48px] min-h-[48px] ${
              isDarkMode ? 'hover:bg-gray-800' : 'hover:bg-yellow-50 hover:scale-110'
            }`}
            onClick={() => setIsDarkMode(!isDarkMode)}
          >
            {isDarkMode ? (
              <Sun className="w-6 h-6 text-yellow-400" />
            ) : (
              <Moon className="w-6 h-6 text-yellow-600" />
            )}
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            className={`p-3 rounded-2xl transition-colors relative min-w-[48px] min-h-[48px] ${
              isDarkMode ? 'hover:bg-gray-800' : 'hover:bg-yellow-50'
            }`}
          >
            <Bell className={`w-6 h-6 transition-colors duration-300 ${
              isDarkMode ? 'text-white' : 'text-gray-900'
            }`} />
            <div className={`absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 flex items-center justify-center transition-colors duration-300 shadow-lg ${
              isDarkMode ? 'border-black' : 'border-white'
            }`}>
              <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
            </div>
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <div className={`px-6 pt-4 pb-10 text-center transition-colors duration-300 relative overflow-hidden ${
        isDarkMode 
          ? 'bg-gradient-to-b from-gray-900 via-black to-black' 
          : 'bg-gradient-to-b from-yellow-50/30 via-white to-white'
      }`}>
        {!isDarkMode && (
          <>
            <div className="absolute top-0 left-0 w-72 h-72 bg-yellow-400/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute top-20 right-0 w-64 h-64 bg-yellow-300/10 rounded-full blur-3xl translate-x-1/2"></div>
          </>
        )}
        <div className="relative inline-block mb-8">
          <div className="w-32 h-32 flex items-center justify-center mx-auto">
            <img src={underratedCoderIcon} alt="UnderratedCoder" className="w-full h-full object-contain drop-shadow-2xl" />
          </div>
          <div className={`absolute -top-2 -right-2 w-8 h-8 bg-green-500 rounded-full border-4 flex items-center justify-center transition-colors duration-300 shadow-lg ${
            isDarkMode ? 'border-black' : 'border-white'
          }`}>
            <div className="w-3 h-3 bg-white rounded-full"></div>
          </div>
        </div>
        <h2 className="text-2xl mb-6 font-black leading-tight transition-colors duration-300">
          <span className={isDarkMode ? 'text-white' : 'text-gray-900'}>College</span>
          <span className="text-yellow-400 mx-3 text-3xl">→</span>
          <span className={isDarkMode ? 'text-white' : 'text-gray-900'}>Coding</span>
          <span className="text-yellow-400 mx-3 text-3xl">→</span>
          <span className={isDarkMode ? 'text-white' : 'text-gray-900'}>Career</span>
        </h2>
      </div>

      {/* Quick Actions */}
      <div className="px-6 mb-10">
        <h3 className={`mb-6 text-xl font-black transition-colors duration-300 ${
          isDarkMode ? 'text-white' : 'text-gray-900'
        }`}>Start Your Journey</h3>
        <div className="grid grid-cols-2 gap-5">
          {quickActions.map((action, index) => (
            <Button 
              key={index}
              className={`bg-gradient-to-br ${action.gradient} text-black hover:scale-105 hover:shadow-2xl hover:shadow-yellow-400/30 transition-all duration-300 p-6 h-auto rounded-2xl border-0 shadow-lg shadow-yellow-400/20 min-h-[90px]`}
            >
              <div className="text-center">
                <div className="mb-3 flex justify-center">{action.icon}</div>
                <div className="text-base font-bold">{action.label}</div>
              </div>
            </Button>
          ))}
        </div>
      </div>

      {/* Featured Courses */}
      <div className="px-6 mb-10">
        <div className="flex items-center justify-between mb-6">
          <h3 className={`text-xl font-black transition-colors duration-300 ${
            isDarkMode ? 'text-white' : 'text-gray-900'
          }`}>Live Classes</h3>
          <Button variant="ghost" size="sm" className="text-yellow-400 text-base p-3 hover:bg-yellow-400/10 rounded-xl font-semibold">
            View All →
          </Button>
        </div>
        <div className="space-y-6">
          {featuredCourses.map((course) => (
            <div key={course.id} className={`rounded-3xl p-6 border shadow-2xl hover:shadow-3xl transition-all duration-300 ${
              isDarkMode 
                ? 'bg-gradient-to-br from-gray-800 to-gray-900 border-yellow-400/30 hover:border-yellow-400/50' 
                : 'bg-white border-yellow-200/50 hover:border-yellow-300'
            }`}>
              <div className="flex items-start justify-between mb-5">
                <div className="flex items-center space-x-3">
                  <Badge className="bg-gradient-to-r from-red-500 to-red-600 text-white text-sm px-4 py-2 rounded-full font-bold animate-pulse">
                    🔴 LIVE
                  </Badge>
                </div>
                <Badge className="bg-gradient-to-r from-green-500 to-green-600 text-white text-sm px-4 py-2 rounded-full font-bold">
                  {course.discount}
                </Badge>
              </div>
              
              <h4 className={`text-xl mb-3 font-black transition-colors duration-300 ${
                isDarkMode ? 'text-white' : 'text-gray-900'
              }`}>{course.title}</h4>
              <p className={`text-base mb-5 font-bold transition-colors duration-300 ${
                isDarkMode ? 'text-yellow-400' : 'text-yellow-600'
              }`}>{course.category}</p>
              
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <Users className="w-4 h-4 text-gray-400" />
                    <span className={`text-sm font-medium transition-colors duration-300 ${
                      isDarkMode ? 'text-gray-400' : 'text-gray-600'
                    }`}>{course.students}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className={`text-sm font-medium transition-colors duration-300 ${
                      isDarkMode ? 'text-gray-400' : 'text-gray-600'
                    }`}>{course.rating}</span>
                  </div>
                </div>
                <Badge variant="outline" className="text-sm border-yellow-400/50 text-yellow-400 px-4 py-2 rounded-full font-bold">
                  {course.difficulty}
                </Badge>
              </div>

              <div className={`mb-6 rounded-2xl p-4 transition-colors duration-300 ${
                isDarkMode ? 'bg-gray-900/50' : 'bg-yellow-50/50'
              }`}>
                {course.features.map((feature, index) => (
                  <div key={index} className={`flex items-center space-x-3 text-base mb-3 last:mb-0 transition-colors duration-300 ${
                    isDarkMode ? 'text-gray-300' : 'text-gray-800'
                  }`}>
                    <div className={`w-3 h-3 rounded-full flex-shrink-0 ${
                      isDarkMode ? 'bg-yellow-400' : 'bg-yellow-500'
                    }`}></div>
                    <span className="font-medium">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <span className={`text-lg line-through font-medium transition-colors duration-300 ${
                    isDarkMode ? 'text-gray-400' : 'text-gray-500'
                  }`}>{course.originalPrice}</span>
                  <span className={`text-2xl font-black transition-colors duration-300 ${
                    isDarkMode ? 'text-yellow-400' : 'text-yellow-600'
                  }`}>{course.currentPrice}</span>
                </div>
              </div>

              <Button size="sm" className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 text-black hover:from-yellow-500 hover:to-yellow-600 py-4 rounded-2xl text-lg font-black shadow-xl hover:shadow-2xl transition-all duration-200 min-h-[56px]">
                Enroll Now
              </Button>
            </div>
          ))}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="px-6 mb-10">
        <p className={`text-lg max-w-sm mx-auto leading-relaxed font-medium mb-8 text-center transition-colors duration-300 ${
          isDarkMode ? 'text-gray-300' : 'text-gray-700'
        }`}>Transform your career with industry-relevant coding skills and expert mentorship</p>
        <div className="grid grid-cols-2 gap-5">
          {stats.map((stat, index) => (
            <div key={index} className={`rounded-2xl p-6 text-center shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl ${
              isDarkMode 
                ? 'bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700' 
                : 'bg-white border border-yellow-200/50 shadow-yellow-100/50'
            }`}>
              <div className="text-yellow-400 flex justify-center mb-4 p-3 bg-yellow-400/10 rounded-full w-12 h-12 mx-auto items-center">
                {stat.icon}
              </div>
              <div className={`text-2xl mb-2 font-black transition-colors duration-300 ${
                isDarkMode ? 'text-white' : 'text-gray-900'
              }`}>{stat.number}</div>
              <div className={`text-sm leading-tight font-medium transition-colors duration-300 ${
                isDarkMode ? 'text-gray-400' : 'text-gray-700'
              }`}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Why UnderratedCoder */}
      <div className="px-6 mb-10">
        <h3 className={`mb-6 text-xl font-black transition-colors duration-300 ${
          isDarkMode ? 'text-white' : 'text-gray-900'
        }`}>Why UnderratedCoder?</h3>
        <div className="space-y-5">
          {whyUnderratedCoder.map((item, index) => (
            <div key={index} className={`rounded-2xl p-6 border-l-4 shadow-xl hover:shadow-2xl transition-all duration-300 ${
              isDarkMode 
                ? 'bg-gradient-to-r from-gray-800 to-gray-800/80 border-yellow-400 hover:border-yellow-300' 
                : 'bg-white border-yellow-500 hover:border-yellow-400'
            }`}>
              <div className="flex items-start space-x-5">
                <div className={`mt-1 p-3 rounded-xl ${
                  isDarkMode ? 'text-yellow-400 bg-yellow-400/10' : 'text-yellow-600 bg-yellow-50'
                }`}>
                  {item.icon}
                </div>
                <div className="flex-1">
                  <h4 className={`text-lg mb-3 font-bold transition-colors duration-300 ${
                    isDarkMode ? 'text-white' : 'text-gray-900'
                  }`}>{item.title}</h4>
                  <p className={`text-base leading-relaxed font-medium transition-colors duration-300 ${
                    isDarkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Expert Guidance */}
      <div className="px-6 mb-10">
        <h3 className={`mb-6 text-xl font-black transition-colors duration-300 ${
          isDarkMode ? 'text-white' : 'text-gray-900'
        }`}>Expert Guidance</h3>
        <div className={`rounded-3xl p-7 border shadow-2xl transition-colors duration-300 ${
          isDarkMode 
            ? 'bg-gradient-to-br from-gray-800 via-gray-800 to-gray-900 border-yellow-400/20' 
            : 'bg-white border-yellow-200/50'
        }`}>
          <div className="flex items-start space-x-6">
            <div className="relative">
              <div className="w-24 h-24 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-full flex items-center justify-center shadow-xl">
                <span className="text-black text-2xl font-black">KR</span>
              </div>
              <div className={`absolute -bottom-1 -right-1 w-7 h-7 bg-blue-600 rounded-full border-3 flex items-center justify-center transition-colors duration-300 ${
                isDarkMode ? 'border-gray-800' : 'border-white'
              }`}>
                <span className="text-white text-sm font-bold">✓</span>
              </div>
            </div>
            <div className="flex-1">
              <h4 className={`text-xl mb-2 font-black transition-colors duration-300 ${
                isDarkMode ? 'text-white' : 'text-gray-900'
              }`}>{expertProfile.name}</h4>
              <p className={`text-lg mb-5 font-bold transition-colors duration-300 ${
                isDarkMode ? 'text-yellow-400' : 'text-yellow-600'
              }`}>{expertProfile.title}</p>
              <div className="space-y-4">
                {expertProfile.experience.map((exp, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className={`w-3 h-3 rounded-full mt-2 flex-shrink-0 ${
                      isDarkMode ? 'bg-yellow-400' : 'bg-yellow-500'
                    }`}></div>
                    <span className={`text-base leading-relaxed font-medium transition-colors duration-300 ${
                      isDarkMode ? 'text-gray-300' : 'text-gray-700'
                    }`}>{exp}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Certificate Section */}
      <div className="px-6 mb-10">
        <h3 className={`mb-6 text-xl font-black transition-colors duration-300 ${
          isDarkMode ? 'text-white' : 'text-gray-900'
        }`}>Receive a Signed Certificate</h3>
        <div className="bg-gradient-to-br from-yellow-400 via-yellow-500 to-yellow-600 rounded-3xl p-7 shadow-3xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-20 translate-x-20"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full translate-y-16 -translate-x-16"></div>
          
          <div className="relative z-10">
            <div className="flex items-center space-x-4 mb-5">
              <div className="w-14 h-14 bg-black rounded-full flex items-center justify-center shadow-lg">
                <Award className="w-7 h-7 text-yellow-400" />
              </div>
              <div>
                <p className="text-black text-lg font-black">Industry Recognized</p>
                <p className="text-black/70 text-base font-bold">Professional Certificate</p>
              </div>
            </div>
            
            <p className="text-black text-base mb-6 leading-relaxed font-bold">Showcase your skills and stand out to recruiters with a verified certificate upon successful course completion.</p>
            
            <div className="space-y-4">
              {certificateFeatures.map((feature, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="w-6 h-6 bg-black rounded-full flex items-center justify-center mt-0.5 flex-shrink-0 shadow-md">
                    <CheckCircle className="w-4 h-4 text-yellow-400" />
                  </div>
                  <span className="text-black text-base leading-relaxed font-semibold">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}