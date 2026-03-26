import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Onboarding from './pages/Onboarding';
import Recommendations from './pages/Recommendations';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Tracker from './pages/Tracker';
import Admin from './pages/Admin';
import Home from './pages/Home';
import { Moon, Sun, User, LayoutDashboard, MapPin, Database } from 'lucide-react';

function TopNav({ isDark, setIsDark }) {
  const { currentUser, logout } = useAuth();
  return (
    <div className="fixed top-4 right-4 z-50 flex items-center gap-2">
      {currentUser && (
        <>
          <Link to="/onboarding" className="p-3 rounded-full bg-white/70 backdrop-blur-md shadow-sm border border-slate-200 dark:bg-slate-800/70 dark:border-slate-700 text-pink-500 hover:scale-110 transition-transform cursor-pointer" title="New Plan">
            <MapPin className="w-5 h-5" />
          </Link>
          <Link to="/tracker" className="p-3 rounded-full bg-white/70 backdrop-blur-md shadow-sm border border-slate-200 dark:bg-slate-800/70 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:scale-110 transition-transform cursor-pointer" title="Budget Tracker">
            <LayoutDashboard className="w-5 h-5" />
          </Link>
        </>
      )}
      
      {currentUser ? (
        <div className="bg-white/70 backdrop-blur-md shadow-sm border border-slate-200 dark:bg-slate-800/70 dark:border-slate-700 rounded-full flex items-center pl-4 pr-2 py-2 gap-3">
          <span className="text-sm font-bold text-slate-700 dark:text-slate-200">{currentUser.displayName || currentUser.email}</span>
          <button onClick={logout} className="text-xs bg-slate-200 dark:bg-slate-700 px-3 py-1 rounded-full font-semibold hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors">Logout</button>
        </div>
      ) : (
        <div className="flex items-center gap-2">
          <Link to="/login" className="px-5 py-2.5 rounded-full bg-white/80 backdrop-blur-md shadow-sm border border-slate-200 dark:bg-slate-800/80 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-semibold text-sm hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
            Log In
          </Link>
          <Link to="/signup" className="px-5 py-2.5 rounded-full bg-indigo-600 text-white font-semibold text-sm hover:bg-indigo-700 transition-colors shadow-sm">
            Sign Up
          </Link>
        </div>
      )}
      <button 
        onClick={() => setIsDark(!isDark)}
        className="p-3 rounded-full bg-white/70 backdrop-blur-md shadow-sm border border-slate-200 dark:bg-slate-800/70 dark:border-slate-700 dark:text-yellow-400 text-slate-600 hover:scale-110 transition-transform cursor-pointer"
        title="Toggle Theme"
      >
        {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
      </button>
    </div>
  );
}

function App() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setIsDark(true);
    }
  }, []);

  return (
    <AuthProvider>
      <Router>
        <div className={`${isDark ? 'dark' : ''} min-h-screen font-sans`}>
          <div className="relative bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 min-h-screen transition-colors duration-500 overflow-hidden">
            
            {/* Global Animated Background */}
            <div className="fixed inset-0 z-0 pointer-events-none">
              <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] rounded-full bg-pink-400/30 dark:bg-pink-600/20 blur-[120px] animate-blob mix-blend-multiply dark:mix-blend-screen"></div>
              <div className="absolute top-[20%] -right-[10%] w-[50%] h-[50%] rounded-full bg-indigo-400/30 dark:bg-indigo-600/20 blur-[120px] animate-blob animation-delay-2000 mix-blend-multiply dark:mix-blend-screen"></div>
              <div className="absolute -bottom-[10%] left-[20%] w-[50%] h-[50%] rounded-full bg-purple-400/30 dark:bg-purple-600/20 blur-[120px] animate-blob animation-delay-4000 mix-blend-multiply dark:mix-blend-screen"></div>
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:32px_32px]"></div>
            </div>

            {/* Content Foreground */}
            <div className="relative z-10 min-h-screen flex flex-col">
              <TopNav isDark={isDark} setIsDark={setIsDark} />
              <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/onboarding" element={<Onboarding />} />
                <Route path="/recommendations" element={<Recommendations />} />
                <Route path="/tracker" element={<Tracker />} />
                <Route path="/admin" element={<Admin />} />
                <Route path="/" element={<Home />} />
              </Routes>
            </div>
            
          </div>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
