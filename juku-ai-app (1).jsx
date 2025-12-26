import React, { useState, useEffect, useRef } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area, RadarChart, PolarGrid, PolarAngleAxis, Radar, BarChart, Bar } from 'recharts';
import { BookOpen, Brain, Users, MessageCircle, TrendingUp, Award, Clock, Zap, ChevronRight, Play, Menu, X, Home, BarChart2, Settings, LogOut, Send, Mic, Lightbulb, Target, Sparkles, GraduationCap, School, Heart, Star, Check, ArrowRight } from 'lucide-react';

// JUKU Logo - extracted from pitch deck
const JUKU_LOGO = "data:image/png;base64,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";

// Custom fonts loaded via Google Fonts
const fontLink = document.createElement('link');
fontLink.href = 'https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=DM+Sans:ital,wght@0,400;0,500;0,700;1,400&display=swap';
fontLink.rel = 'stylesheet';
document.head.appendChild(fontLink);

// Progress data for dashboard
const weeklyProgress = [
  { day: 'Mon', minutes: 45, concepts: 8 },
  { day: 'Tue', minutes: 62, concepts: 12 },
  { day: 'Wed', minutes: 38, concepts: 6 },
  { day: 'Thu', minutes: 55, concepts: 10 },
  { day: 'Fri', minutes: 70, concepts: 15 },
  { day: 'Sat', minutes: 30, concepts: 5 },
  { day: 'Sun', minutes: 25, concepts: 4 },
];

const skillsData = [
  { subject: 'Math', score: 85 },
  { subject: 'Science', score: 72 },
  { subject: 'English', score: 90 },
  { subject: 'History', score: 78 },
  { subject: 'Art', score: 95 },
];

const learningStyleData = [
  { trait: 'Visual', A: 85 },
  { trait: 'Auditory', A: 65 },
  { trait: 'Reading', A: 78 },
  { trait: 'Kinesthetic', A: 55 },
  { trait: 'Social', A: 70 },
  { trait: 'Solitary', A: 82 },
];

const recentActivities = [
  { id: 1, subject: 'Algebra', topic: 'Quadratic Equations', time: '2 hours ago', score: 92, status: 'completed' },
  { id: 2, subject: 'Biology', topic: 'Cell Division', time: '5 hours ago', score: 88, status: 'completed' },
  { id: 3, subject: 'History', topic: 'World War II', time: 'Yesterday', score: null, status: 'in-progress' },
  { id: 4, subject: 'English', topic: 'Shakespeare Analysis', time: 'Yesterday', score: 95, status: 'completed' },
];

const chatMessages = [
  { id: 1, sender: 'juku', message: "Hi there! 👋 I noticed you've been working on quadratic equations. Would you like to explore them together?" },
  { id: 2, sender: 'student', message: "Yes! I'm confused about the quadratic formula." },
  { id: 3, sender: 'juku', message: "Great question! Let's think about it like a puzzle. Imagine you have a special key that unlocks ANY quadratic equation... 🔑" },
  { id: 4, sender: 'juku', message: "The formula x = (-b ± √(b²-4ac)) / 2a is that key. But instead of memorizing it, let's understand WHY it works. Ready?" },
];

// Landing Page Component
const LandingPage = ({ onNavigate }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);

  const features = [
    { icon: Brain, title: 'Adaptive Learning', desc: 'AI that adjusts to your unique learning style and pace' },
    { icon: MessageCircle, title: 'Socratic Dialogue', desc: 'Guided conversations that build true understanding' },
    { icon: Target, title: 'Personalized Paths', desc: 'Custom learning journeys based on individual needs' },
    { icon: TrendingUp, title: 'Real-time Insights', desc: 'Detailed analytics for teachers and parents' },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % features.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-amber-50/30 to-cyan-50/40" style={{ fontFamily: 'DM Sans, sans-serif' }}>
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-amber-200/30 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '4s' }} />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-200/30 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '6s', animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-violet-200/20 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '5s', animationDelay: '2s' }} />
      </div>

      {/* Navigation */}
      <nav className="relative z-50 px-6 lg:px-12 py-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={JUKU_LOGO} alt="JUKU" className="w-12 h-12 object-contain" />
            <span className="text-2xl font-bold text-slate-800" style={{ fontFamily: 'Outfit, sans-serif' }}>JUKU</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-slate-600 hover:text-slate-900 transition-colors font-medium">Features</a>
            <a href="#how-it-works" className="text-slate-600 hover:text-slate-900 transition-colors font-medium">How it Works</a>
            <a href="#pricing" className="text-slate-600 hover:text-slate-900 transition-colors font-medium">Pricing</a>
            <button 
              onClick={() => onNavigate('dashboard')}
              className="px-6 py-2.5 bg-slate-900 text-white rounded-xl font-semibold hover:bg-slate-800 transition-all hover:shadow-lg hover:shadow-slate-900/20 hover:-translate-y-0.5"
            >
              Try Demo
            </button>
          </div>

          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 px-6 lg:px-12 pt-12 pb-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-100 rounded-full">
                <Sparkles size={16} className="text-amber-600" />
                <span className="text-sm font-medium text-amber-800">AI-Powered Education Revolution</span>
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-bold text-slate-900 leading-tight" style={{ fontFamily: 'Outfit, sans-serif' }}>
                The Teaching Assistant that truly{' '}
                <span className="relative">
                  <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-cyan-600">understands</span>
                  <span className="absolute bottom-2 left-0 right-0 h-3 bg-amber-300/50 -z-10" />
                </span>
                {' '}how you learn
              </h1>
              
              <p className="text-xl text-slate-600 leading-relaxed max-w-xl">
                JUKU adapts to each student's unique learning style, providing personalized guidance while giving teachers and parents real-time insights into progress and engagement.
              </p>

              <div className="flex flex-wrap gap-4">
                <button 
                  onClick={() => onNavigate('student')}
                  className="group px-8 py-4 bg-gradient-to-r from-slate-900 to-slate-800 text-white rounded-2xl font-semibold text-lg hover:shadow-2xl hover:shadow-slate-900/30 transition-all hover:-translate-y-1 flex items-center gap-3"
                >
                  Start Learning
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="group px-8 py-4 bg-white text-slate-900 rounded-2xl font-semibold text-lg border-2 border-slate-200 hover:border-slate-300 hover:shadow-lg transition-all flex items-center gap-3">
                  <Play size={20} className="text-violet-600" />
                  Watch Demo
                </button>
              </div>

              <div className="flex items-center gap-8 pt-4">
                <div className="flex -space-x-3">
                  {[1,2,3,4].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-br from-slate-200 to-slate-300 border-2 border-white flex items-center justify-center text-xs font-bold text-slate-600">
                      {String.fromCharCode(64 + i)}
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    {[1,2,3,4,5].map((i) => (
                      <Star key={i} size={16} className="text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-sm text-slate-600">Loved by 50,000+ students</p>
                </div>
              </div>
            </div>

            {/* Interactive Demo Preview */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-violet-500/20 to-cyan-500/20 rounded-3xl blur-2xl" />
              <div className="relative bg-white rounded-3xl shadow-2xl shadow-slate-900/10 overflow-hidden border border-slate-100">
                {/* Chat Header */}
                <div className="bg-gradient-to-r from-slate-800 to-slate-900 px-6 py-4 flex items-center gap-4">
                  <img src={JUKU_LOGO} alt="JUKU" className="w-12 h-12 object-contain" />
                  <div>
                    <h3 className="text-white font-semibold" style={{ fontFamily: 'Outfit, sans-serif' }}>JUKU</h3>
                    <p className="text-cyan-300 text-sm">Your AI Learning Companion</p>
                  </div>
                  <div className="ml-auto flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-green-300 text-sm">Online</span>
                  </div>
                </div>

                {/* Chat Messages */}
                <div className="p-6 space-y-4 bg-gradient-to-b from-slate-50 to-white min-h-[300px]">
                  {chatMessages.slice(0, 3).map((msg, idx) => (
                    <div 
                      key={msg.id} 
                      className={`flex ${msg.sender === 'student' ? 'justify-end' : 'justify-start'} animate-in`}
                      style={{ animationDelay: `${idx * 0.2}s` }}
                    >
                      <div className={`max-w-[80%] px-5 py-3 rounded-2xl ${
                        msg.sender === 'student' 
                          ? 'bg-gradient-to-r from-slate-800 to-slate-900 text-white rounded-br-sm' 
                          : 'bg-white shadow-md border border-slate-100 text-slate-700 rounded-bl-sm'
                      }`}>
                        {msg.message}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Input Area */}
                <div className="px-6 py-4 border-t border-slate-100 bg-white">
                  <div className="flex items-center gap-3">
                    <input 
                      type="text" 
                      placeholder="Ask JUKU anything..." 
                      className="flex-1 px-4 py-3 bg-slate-100 rounded-xl text-slate-600 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500/50"
                    />
                    <button className="p-3 bg-gradient-to-r from-violet-600 to-violet-700 text-white rounded-xl hover:shadow-lg hover:shadow-violet-500/30 transition-all">
                      <Send size={20} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative z-10 px-6 lg:px-12 py-24 bg-white/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4" style={{ fontFamily: 'Outfit, sans-serif' }}>
              Learning Reimagined
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              JUKU combines cutting-edge AI with proven pedagogical methods to create a truly personalized learning experience.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, idx) => (
              <div 
                key={idx}
                className={`group p-8 rounded-3xl transition-all duration-500 cursor-pointer ${
                  activeFeature === idx 
                    ? 'bg-gradient-to-br from-slate-900 to-slate-800 shadow-2xl shadow-slate-900/20 scale-105' 
                    : 'bg-white hover:bg-slate-50 border border-slate-100'
                }`}
                onMouseEnter={() => setActiveFeature(idx)}
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${
                  activeFeature === idx 
                    ? 'bg-gradient-to-br from-amber-400 to-amber-500' 
                    : 'bg-slate-100 group-hover:bg-slate-200'
                }`}>
                  <feature.icon size={24} className={activeFeature === idx ? 'text-slate-900' : 'text-slate-600'} />
                </div>
                <h3 className={`text-xl font-bold mb-3 ${activeFeature === idx ? 'text-white' : 'text-slate-900'}`} style={{ fontFamily: 'Outfit, sans-serif' }}>
                  {feature.title}
                </h3>
                <p className={activeFeature === idx ? 'text-slate-300' : 'text-slate-600'}>
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* For Everyone Section */}
      <section className="relative z-10 px-6 lg:px-12 py-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Students */}
            <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-cyan-500 to-cyan-600 p-8 text-white hover:shadow-2xl hover:shadow-cyan-500/30 transition-all hover:-translate-y-2">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
              <GraduationCap size={48} className="mb-6" />
              <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Outfit, sans-serif' }}>For Students</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3"><Check size={20} /> Personalized learning paths</li>
                <li className="flex items-center gap-3"><Check size={20} /> 24/7 doubt clearing</li>
                <li className="flex items-center gap-3"><Check size={20} /> Interactive explanations</li>
                <li className="flex items-center gap-3"><Check size={20} /> Smart practice tests</li>
              </ul>
              <button 
                onClick={() => onNavigate('student')}
                className="mt-8 px-6 py-3 bg-white text-cyan-600 rounded-xl font-semibold hover:shadow-lg transition-all"
              >
                Try as Student
              </button>
            </div>

            {/* Teachers */}
            <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-500 to-violet-600 p-8 text-white hover:shadow-2xl hover:shadow-violet-500/30 transition-all hover:-translate-y-2">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
              <School size={48} className="mb-6" />
              <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Outfit, sans-serif' }}>For Teachers</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3"><Check size={20} /> Class-wide analytics</li>
                <li className="flex items-center gap-3"><Check size={20} /> Curriculum alignment</li>
                <li className="flex items-center gap-3"><Check size={20} /> Identify knowledge gaps</li>
                <li className="flex items-center gap-3"><Check size={20} /> Custom methodology sync</li>
              </ul>
              <button 
                onClick={() => onNavigate('dashboard')}
                className="mt-8 px-6 py-3 bg-white text-violet-600 rounded-xl font-semibold hover:shadow-lg transition-all"
              >
                View Dashboard
              </button>
            </div>

            {/* Parents */}
            <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber-500 to-amber-600 p-8 text-white hover:shadow-2xl hover:shadow-amber-500/30 transition-all hover:-translate-y-2">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
              <Heart size={48} className="mb-6" />
              <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Outfit, sans-serif' }}>For Parents</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3"><Check size={20} /> Progress tracking</li>
                <li className="flex items-center gap-3"><Check size={20} /> Learning style insights</li>
                <li className="flex items-center gap-3"><Check size={20} /> Engagement reports</li>
                <li className="flex items-center gap-3"><Check size={20} /> Communication tools</li>
              </ul>
              <button 
                onClick={() => onNavigate('dashboard')}
                className="mt-8 px-6 py-3 bg-white text-amber-600 rounded-xl font-semibold hover:shadow-lg transition-all"
              >
                View Dashboard
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative z-10 px-6 lg:px-12 py-24 bg-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { value: '50K+', label: 'Active Students' },
              { value: '500+', label: 'Partner Schools' },
              { value: '95%', label: 'Satisfaction Rate' },
              { value: '2.5x', label: 'Learning Improvement' },
            ].map((stat, idx) => (
              <div key={idx} className="p-8">
                <div className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-500 mb-2" style={{ fontFamily: 'Outfit, sans-serif' }}>
                  {stat.value}
                </div>
                <div className="text-slate-400 text-lg">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 px-6 lg:px-12 py-24">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6" style={{ fontFamily: 'Outfit, sans-serif' }}>
            Ready to transform learning?
          </h2>
          <p className="text-xl text-slate-600 mb-10">
            Join thousands of students, teachers, and parents already experiencing the future of education.
          </p>
          <button 
            onClick={() => onNavigate('student')}
            className="group px-10 py-5 bg-gradient-to-r from-slate-900 to-slate-800 text-white rounded-2xl font-semibold text-xl hover:shadow-2xl hover:shadow-slate-900/30 transition-all hover:-translate-y-1 inline-flex items-center gap-3"
          >
            Get Started Free
            <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 px-6 lg:px-12 py-12 bg-slate-900 text-slate-400">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <img src={JUKU_LOGO} alt="JUKU" className="w-10 h-10 object-contain" />
            <span className="text-xl font-bold text-white" style={{ fontFamily: 'Outfit, sans-serif' }}>JUKU</span>
          </div>
          <p className="text-sm">© 2025 Companion AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

// Student Learning Interface
const StudentInterface = ({ onNavigate }) => {
  const [messages, setMessages] = useState(chatMessages);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [currentSubject, setCurrentSubject] = useState('Mathematics');
  const messagesEndRef = useRef(null);

  const subjects = [
    { name: 'Mathematics', icon: '📐', color: 'from-violet-500 to-violet-600' },
    { name: 'Science', icon: '🔬', color: 'from-cyan-500 to-cyan-600' },
    { name: 'English', icon: '📚', color: 'from-amber-500 to-amber-600' },
    { name: 'History', icon: '🏛️', color: 'from-rose-500 to-rose-600' },
    { name: 'Art', icon: '🎨', color: 'from-emerald-500 to-emerald-600' },
  ];

  const quickActions = [
    { label: 'Explain this concept', icon: Lightbulb },
    { label: 'Give me an example', icon: Target },
    { label: 'Quiz me', icon: Zap },
    { label: 'Hmm... Mode', icon: Brain },
  ];

  const handleSend = () => {
    if (!inputValue.trim()) return;
    
    const newMessage = {
      id: messages.length + 1,
      sender: 'student',
      message: inputValue,
    };
    
    setMessages([...messages, newMessage]);
    setInputValue('');
    setIsTyping(true);
    
    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, {
        id: prev.length + 1,
        sender: 'juku',
        message: "That's a great question! Let me break it down for you step by step. First, let's think about what you already know about this topic... 🤔"
      }]);
    }, 2000);
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="min-h-screen bg-slate-100 flex" style={{ fontFamily: 'DM Sans, sans-serif' }}>
      {/* Sidebar */}
      <div className="w-72 bg-white border-r border-slate-200 flex flex-col">
        <div className="p-6 border-b border-slate-100">
          <div className="flex items-center gap-3 mb-6">
            <img src={JUKU_LOGO} alt="JUKU" className="w-10 h-10 object-contain" />
            <span className="text-xl font-bold text-slate-800" style={{ fontFamily: 'Outfit, sans-serif' }}>JUKU</span>
          </div>
          
          <button 
            onClick={() => onNavigate('landing')}
            className="w-full flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-slate-50 rounded-xl transition-colors"
          >
            <Home size={20} />
            <span>Back to Home</span>
          </button>
        </div>

        <div className="p-6">
          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">Subjects</h3>
          <div className="space-y-2">
            {subjects.map((subject) => (
              <button
                key={subject.name}
                onClick={() => setCurrentSubject(subject.name)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  currentSubject === subject.name
                    ? `bg-gradient-to-r ${subject.color} text-white shadow-lg`
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <span className="text-xl">{subject.icon}</span>
                <span className="font-medium">{subject.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-auto p-6 border-t border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold">
              A
            </div>
            <div>
              <p className="font-semibold text-slate-800">Alex Johnson</p>
              <p className="text-sm text-slate-500">Grade 8</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-white border-b border-slate-200 px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img src={JUKU_LOGO} alt="JUKU" className="w-12 h-12 object-contain" />
            <div>
              <h2 className="text-xl font-bold text-slate-800" style={{ fontFamily: 'Outfit, sans-serif' }}>JUKU Assistant</h2>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-sm text-slate-500">Learning {currentSubject} together</span>
              </div>
            </div>
          </div>
          
          <button 
            onClick={() => onNavigate('dashboard')}
            className="px-4 py-2 bg-slate-100 text-slate-600 rounded-xl hover:bg-slate-200 transition-colors flex items-center gap-2"
          >
            <BarChart2 size={18} />
            View Progress
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-8 space-y-6 bg-gradient-to-b from-slate-50 to-white">
          {messages.map((msg) => (
            <div 
              key={msg.id} 
              className={`flex ${msg.sender === 'student' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.sender === 'juku' && (
                <img src={JUKU_LOGO} alt="JUKU" className="w-10 h-10 object-contain mr-3 flex-shrink-0" />
              )}
              <div className={`max-w-[70%] px-5 py-4 rounded-2xl ${
                msg.sender === 'student' 
                  ? 'bg-gradient-to-r from-slate-800 to-slate-900 text-white rounded-br-sm shadow-lg' 
                  : 'bg-white shadow-md border border-slate-100 text-slate-700 rounded-bl-sm'
              }`}>
                <p className="leading-relaxed">{msg.message}</p>
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="flex items-start">
              <img src={JUKU_LOGO} alt="JUKU" className="w-10 h-10 object-contain mr-3 flex-shrink-0" />
              <div className="bg-white shadow-md border border-slate-100 px-5 py-4 rounded-2xl rounded-bl-sm">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Actions */}
        <div className="bg-white border-t border-slate-100 px-8 py-4">
          <div className="flex gap-2 mb-4">
            {quickActions.map((action, idx) => (
              <button
                key={idx}
                className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl transition-colors text-sm"
              >
                <action.icon size={16} />
                {action.label}
              </button>
            ))}
          </div>
          
          {/* Input */}
          <div className="flex items-center gap-3">
            <button className="p-3 bg-slate-100 text-slate-600 rounded-xl hover:bg-slate-200 transition-colors">
              <Mic size={20} />
            </button>
            <input 
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask JUKU anything about your studies..."
              className="flex-1 px-5 py-3 bg-slate-100 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500/50"
            />
            <button 
              onClick={handleSend}
              className="p-3 bg-gradient-to-r from-violet-600 to-violet-700 text-white rounded-xl hover:shadow-lg hover:shadow-violet-500/30 transition-all"
            >
              <Send size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Teacher/Parent Dashboard
const Dashboard = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedStudent, setSelectedStudent] = useState('Alex Johnson');

  const students = [
    { name: 'Alex Johnson', grade: '8th', progress: 85, avatar: 'A' },
    { name: 'Maya Patel', grade: '8th', progress: 92, avatar: 'M' },
    { name: 'James Wilson', grade: '8th', progress: 78, avatar: 'J' },
    { name: 'Sophie Chen', grade: '8th', progress: 88, avatar: 'S' },
  ];

  const insights = [
    { type: 'strength', message: 'Shows excellent visual learning capabilities', subject: 'Math' },
    { type: 'attention', message: 'May benefit from more practice in algebraic expressions', subject: 'Math' },
    { type: 'engagement', message: 'Highly engaged during interactive problem-solving sessions', subject: 'Science' },
    { type: 'suggestion', message: 'Consider introducing more hands-on experiments', subject: 'Science' },
  ];

  return (
    <div className="min-h-screen bg-slate-50" style={{ fontFamily: 'DM Sans, sans-serif' }}>
      {/* Sidebar */}
      <div className="fixed left-0 top-0 h-full w-20 bg-slate-900 flex flex-col items-center py-6">
        <img src={JUKU_LOGO} alt="JUKU" className="w-12 h-12 object-contain mb-8" />
        
        <nav className="flex-1 flex flex-col items-center gap-4">
          {[
            { icon: Home, label: 'Overview', tab: 'overview' },
            { icon: Users, label: 'Students', tab: 'students' },
            { icon: BarChart2, label: 'Analytics', tab: 'analytics' },
            { icon: BookOpen, label: 'Curriculum', tab: 'curriculum' },
            { icon: Settings, label: 'Settings', tab: 'settings' },
          ].map((item) => (
            <button
              key={item.tab}
              onClick={() => setActiveTab(item.tab)}
              className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
                activeTab === item.tab
                  ? 'bg-gradient-to-br from-violet-600 to-violet-700 text-white shadow-lg shadow-violet-500/30'
                  : 'text-slate-500 hover:text-white hover:bg-slate-800'
              }`}
            >
              <item.icon size={22} />
            </button>
          ))}
        </nav>

        <button 
          onClick={() => onNavigate('landing')}
          className="w-12 h-12 rounded-xl flex items-center justify-center text-slate-500 hover:text-white hover:bg-slate-800 transition-all"
        >
          <LogOut size={22} />
        </button>
      </div>

      {/* Main Content */}
      <div className="ml-20">
        {/* Header */}
        <header className="bg-white border-b border-slate-200 px-8 py-4 flex items-center justify-between sticky top-0 z-10">
          <div>
            <h1 className="text-2xl font-bold text-slate-800" style={{ fontFamily: 'Outfit, sans-serif' }}>Teacher Dashboard</h1>
            <p className="text-slate-500">Welcome back! Here's how your students are doing.</p>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => onNavigate('student')}
              className="px-4 py-2 bg-violet-100 text-violet-600 rounded-xl font-medium hover:bg-violet-200 transition-colors"
            >
              Try Student View
            </button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-500 rounded-full flex items-center justify-center text-white font-bold">
                T
              </div>
              <div>
                <p className="font-semibold text-slate-800">Ms. Thompson</p>
                <p className="text-sm text-slate-500">8th Grade Math</p>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-8">
          {/* Stats Grid */}
          <div className="grid grid-cols-4 gap-6 mb-8">
            {[
              { label: 'Active Students', value: '28', change: '+3', icon: Users, color: 'from-cyan-500 to-cyan-600' },
              { label: 'Avg. Engagement', value: '87%', change: '+5%', icon: TrendingUp, color: 'from-violet-500 to-violet-600' },
              { label: 'Sessions Today', value: '156', change: '+12', icon: Clock, color: 'from-amber-500 to-amber-600' },
              { label: 'Concepts Mastered', value: '342', change: '+28', icon: Award, color: 'from-emerald-500 to-emerald-600' },
            ].map((stat, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white shadow-lg`}>
                    <stat.icon size={24} />
                  </div>
                  <span className="text-green-500 text-sm font-medium bg-green-50 px-2 py-1 rounded-lg">{stat.change}</span>
                </div>
                <p className="text-3xl font-bold text-slate-800" style={{ fontFamily: 'Outfit, sans-serif' }}>{stat.value}</p>
                <p className="text-slate-500">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Weekly Progress Chart */}
            <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-slate-100">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-slate-800" style={{ fontFamily: 'Outfit, sans-serif' }}>Class Learning Activity</h3>
                <select className="px-4 py-2 bg-slate-100 rounded-xl text-slate-600 border-none focus:outline-none focus:ring-2 focus:ring-violet-500/50">
                  <option>This Week</option>
                  <option>This Month</option>
                  <option>This Quarter</option>
                </select>
              </div>
              <ResponsiveContainer width="100%" height={280}>
                <AreaChart data={weeklyProgress}>
                  <defs>
                    <linearGradient id="colorMinutes" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8' }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1e293b', 
                      border: 'none', 
                      borderRadius: '12px', 
                      color: '#fff',
                      boxShadow: '0 10px 40px rgba(0,0,0,0.2)'
                    }}
                  />
                  <Area type="monotone" dataKey="minutes" stroke="#8b5cf6" strokeWidth={3} fill="url(#colorMinutes)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Student List */}
            <div className="bg-white rounded-2xl p-6 border border-slate-100">
              <h3 className="text-xl font-bold text-slate-800 mb-6" style={{ fontFamily: 'Outfit, sans-serif' }}>Top Performers</h3>
              <div className="space-y-4">
                {students.map((student, idx) => (
                  <div 
                    key={idx}
                    onClick={() => setSelectedStudent(student.name)}
                    className={`flex items-center gap-4 p-4 rounded-xl cursor-pointer transition-all ${
                      selectedStudent === student.name 
                        ? 'bg-violet-50 border border-violet-200' 
                        : 'hover:bg-slate-50'
                    }`}
                  >
                    <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold">
                      {student.avatar}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-slate-800">{student.name}</p>
                      <p className="text-sm text-slate-500">{student.grade} Grade</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-slate-800">{student.progress}%</p>
                      <div className="w-16 h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-violet-500 to-violet-600 rounded-full"
                          style={{ width: `${student.progress}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Learning Style & Skills */}
          <div className="grid lg:grid-cols-2 gap-8 mt-8">
            {/* Learning Style Radar */}
            <div className="bg-white rounded-2xl p-6 border border-slate-100">
              <h3 className="text-xl font-bold text-slate-800 mb-6" style={{ fontFamily: 'Outfit, sans-serif' }}>
                {selectedStudent}'s Learning Style
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <RadarChart data={learningStyleData}>
                  <PolarGrid stroke="#e2e8f0" />
                  <PolarAngleAxis dataKey="trait" tick={{ fill: '#64748b', fontSize: 12 }} />
                  <Radar 
                    name="Learning Style" 
                    dataKey="A" 
                    stroke="#8b5cf6" 
                    fill="#8b5cf6" 
                    fillOpacity={0.3}
                    strokeWidth={2}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            {/* Subject Performance */}
            <div className="bg-white rounded-2xl p-6 border border-slate-100">
              <h3 className="text-xl font-bold text-slate-800 mb-6" style={{ fontFamily: 'Outfit, sans-serif' }}>Subject Performance</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={skillsData} layout="vertical">
                  <XAxis type="number" domain={[0, 100]} axisLine={false} tickLine={false} tick={{ fill: '#94a3b8' }} />
                  <YAxis type="category" dataKey="subject" axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} width={80} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1e293b', 
                      border: 'none', 
                      borderRadius: '12px', 
                      color: '#fff' 
                    }}
                  />
                  <Bar dataKey="score" fill="#8b5cf6" radius={[0, 8, 8, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* AI Insights */}
          <div className="mt-8 bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-8 text-white">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-amber-500 rounded-xl flex items-center justify-center">
                <Sparkles size={24} className="text-slate-900" />
              </div>
              <div>
                <h3 className="text-xl font-bold" style={{ fontFamily: 'Outfit, sans-serif' }}>AI-Powered Insights for {selectedStudent}</h3>
                <p className="text-slate-400">Personalized recommendations based on learning patterns</p>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-4">
              {insights.map((insight, idx) => (
                <div 
                  key={idx}
                  className={`p-4 rounded-xl border ${
                    insight.type === 'strength' ? 'bg-emerald-500/10 border-emerald-500/30' :
                    insight.type === 'attention' ? 'bg-amber-500/10 border-amber-500/30' :
                    insight.type === 'engagement' ? 'bg-cyan-500/10 border-cyan-500/30' :
                    'bg-violet-500/10 border-violet-500/30'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`text-xs font-semibold uppercase tracking-wider ${
                      insight.type === 'strength' ? 'text-emerald-400' :
                      insight.type === 'attention' ? 'text-amber-400' :
                      insight.type === 'engagement' ? 'text-cyan-400' :
                      'text-violet-400'
                    }`}>
                      {insight.type}
                    </span>
                    <span className="text-slate-500 text-xs">• {insight.subject}</span>
                  </div>
                  <p className="text-slate-200">{insight.message}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activities */}
          <div className="mt-8 bg-white rounded-2xl p-6 border border-slate-100">
            <h3 className="text-xl font-bold text-slate-800 mb-6" style={{ fontFamily: 'Outfit, sans-serif' }}>Recent Learning Sessions</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-left text-slate-500 text-sm">
                    <th className="pb-4 font-medium">Subject</th>
                    <th className="pb-4 font-medium">Topic</th>
                    <th className="pb-4 font-medium">Time</th>
                    <th className="pb-4 font-medium">Score</th>
                    <th className="pb-4 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="text-slate-800">
                  {recentActivities.map((activity) => (
                    <tr key={activity.id} className="border-t border-slate-100">
                      <td className="py-4">
                        <span className="font-medium">{activity.subject}</span>
                      </td>
                      <td className="py-4 text-slate-600">{activity.topic}</td>
                      <td className="py-4 text-slate-500">{activity.time}</td>
                      <td className="py-4">
                        {activity.score ? (
                          <span className="font-bold text-slate-800">{activity.score}%</span>
                        ) : (
                          <span className="text-slate-400">—</span>
                        )}
                      </td>
                      <td className="py-4">
                        <span className={`px-3 py-1 rounded-lg text-sm font-medium ${
                          activity.status === 'completed' 
                            ? 'bg-emerald-100 text-emerald-600' 
                            : 'bg-amber-100 text-amber-600'
                        }`}>
                          {activity.status === 'completed' ? 'Completed' : 'In Progress'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Main App Component
export default function JukuAI() {
  const [currentView, setCurrentView] = useState('landing');

  const handleNavigate = (view) => {
    setCurrentView(view);
  };

  return (
    <>
      <style>{`
        @keyframes animate-in {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-in {
          animation: animate-in 0.5s ease-out forwards;
        }
      `}</style>
      
      {currentView === 'landing' && <LandingPage onNavigate={handleNavigate} />}
      {currentView === 'student' && <StudentInterface onNavigate={handleNavigate} />}
      {currentView === 'dashboard' && <Dashboard onNavigate={handleNavigate} />}
    </>
  );
}
