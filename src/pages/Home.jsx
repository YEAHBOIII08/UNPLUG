import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, Building, Wallet, PieChart, ArrowRight, ShieldCheck, Home as HomeIcon } from 'lucide-react';

export default function Home() {
  const [searchLocation, setSearchLocation] = useState('');
  const [searchBudget, setSearchBudget] = useState('');
  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col gap-20">
      
      {/* Hero Section */}
      <section className="relative text-center space-y-8 flex flex-col items-center justify-center pt-10 min-h-[50vh]">
        <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
           <div className="absolute top-[20%] left-[10%] w-[30%] h-[30%] bg-pink-400/20 blur-[80px] rounded-[100%] animate-skyline"></div>
           <div className="absolute bottom-[10%] right-[10%] w-[40%] h-[40%] bg-indigo-400/20 blur-[100px] rounded-[100%] animate-skyline" style={{animationDelay: '1s'}}></div>
        </div>

        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400 font-medium text-sm mb-4 animate-bounce hover:scale-105 transition-transform cursor-default">
          <MapPin className="w-4 h-4" />
          <span>Your Mumbai Relocation Partner</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white max-w-4xl mx-auto leading-tight">
          Settle in <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-indigo-500">Mumbai</span> <br className="hidden md:block"/> Without the Stress
        </h1>
        <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
          From finding the perfect stay to tracking your daily budget. We've got everything you need to start your new life as a student in Mumbai.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8">
          <Link to="/signup" className="px-8 py-4 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-lg transition-all hover:scale-105 shadow-lg shadow-indigo-500/30 w-full sm:w-auto flex items-center justify-center gap-2">
            Get Started <ArrowRight className="w-5 h-5"/>
          </Link>
          <Link to="/onboarding" className="px-8 py-4 rounded-full bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 font-semibold text-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-all shadow-sm shadow-slate-200/50 dark:shadow-none hover:scale-105 w-full sm:w-auto text-center">
            Try Demo
          </Link>
        </div>
      </section>

      {/* Quick Search / Input Section */}
      <section className="w-full max-w-4xl mx-auto bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl p-6 md:p-8 rounded-3xl shadow-xl border border-white/20 dark:border-slate-700/50 transition-all hover:shadow-2xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Preferred Location</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
              <input type="text" placeholder="e.g. Andheri, Bandra..." className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-indigo-500 outline-none transition-all dark:text-white" value={searchLocation} onChange={(e) => setSearchLocation(e.target.value)} />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Monthly Budget (₹)</label>
            <div className="relative">
              <Wallet className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
              <input type="number" placeholder="15000" className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-indigo-500 outline-none transition-all dark:text-white" value={searchBudget} onChange={(e) => setSearchBudget(e.target.value)} />
            </div>
          </div>
          <div className="space-y-2 flex flex-col justify-end">
             <Link to="/onboarding" state={{ collegeLocation: searchLocation, budget: searchBudget }} className="w-full h-[50px] bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-slate-800 dark:hover:bg-white transition-colors hover:scale-105">
               <Search className="w-5 h-5" /> Find Options
             </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Everything You Need</h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">A complete suite of tools designed specifically for students relocating to Mumbai.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto perspective-1000">
          <div className="bg-white/50 dark:bg-slate-800/50 p-8 rounded-3xl border border-slate-200 dark:border-slate-700 hover:shadow-2xl transition-all group preserve-3d tilt-card relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent dark:from-white/5 pointer-events-none"></div>
            <div className="w-14 h-14 bg-pink-100 dark:bg-pink-900/30 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform translate-z-10 shadow-sm">
              <Building className="w-7 h-7 text-pink-500" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 translate-z-10">Verified Stays</h3>
            <p className="text-slate-600 dark:text-slate-400 translate-z-10 relative">Find PGs, hostels, and flats that have been verified for students. Filter by amenities, proximity to colleges, and more.</p>
          </div>
          
          <div className="bg-white/50 dark:bg-slate-800/50 p-8 rounded-3xl border border-slate-200 dark:border-slate-700 hover:shadow-2xl transition-all group preserve-3d tilt-card relative overflow-hidden flex flex-col">
            <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent dark:from-white/5 pointer-events-none"></div>
            <div className="w-14 h-14 bg-indigo-100 dark:bg-indigo-900/30 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:-rotate-3 transition-transform translate-z-10 shadow-sm">
              <PieChart className="w-7 h-7 text-indigo-500" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 translate-z-10">Cost Calculator</h3>
            <p className="text-slate-600 dark:text-slate-400 translate-z-10 relative flex-1">Estimate your monthly expenses accurately before you move. Factor in rent, food, transport, and utilities specific to Mumbai.</p>
            
            <div className="h-14 w-full flex items-end justify-between gap-2 px-2 mt-6 border-b-2 border-slate-200/50 dark:border-slate-700/50 translate-z-10 relative group-hover:opacity-100 transition-opacity">
               <div className="w-full bg-pink-400 rounded-t-sm animate-grow-bar shadow-sm" style={{height: '80%'}}></div>
               <div className="w-full bg-indigo-400 rounded-t-sm animate-grow-bar shadow-sm" style={{animationDelay: '0.2s', height: '40%'}}></div>
               <div className="w-full bg-purple-400 rounded-t-sm animate-grow-bar shadow-sm" style={{animationDelay: '0.4s', height: '65%'}}></div>
               <div className="w-full bg-blue-400 rounded-t-sm animate-grow-bar shadow-sm" style={{animationDelay: '0.6s', height: '30%'}}></div>
               <div className="w-full bg-teal-400 rounded-t-sm animate-grow-bar shadow-sm" style={{animationDelay: '0.8s', height: '90%'}}></div>
            </div>
          </div>

          <div className="md:col-span-2 max-w-md mx-auto w-full bg-white/50 dark:bg-slate-800/50 p-8 rounded-3xl border border-slate-200 dark:border-slate-700 hover:shadow-2xl transition-all group preserve-3d tilt-card relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent dark:from-white/5 pointer-events-none"></div>
            <div className="w-14 h-14 bg-purple-100 dark:bg-purple-900/30 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:-rotate-3 transition-transform translate-z-10 shadow-sm">
              <Wallet className="w-7 h-7 text-purple-500" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 translate-z-10">Budget Tracker</h3>
            <p className="text-slate-600 dark:text-slate-400 translate-z-10 relative">Keep your finances in check with our intuitive daily expense tracker. Log spending on the go and stay within your limits.</p>
          </div>
        </div>
      </section>

      {/* Dashboard Preview Section */}
      <section className="relative w-full max-w-5xl mx-auto rounded-3xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 transition-all hover:shadow-indigo-500/20">
        <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/10 to-pink-500/10 mix-blend-overlay"></div>
        <div className="p-4 bg-slate-100 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-400"></div>
            <div className="w-3 h-3 rounded-full bg-amber-400"></div>
            <div className="w-3 h-3 rounded-full bg-green-400"></div>
          </div>
          <div className="mx-auto bg-white dark:bg-slate-900 rounded-md px-4 py-1 text-xs text-slate-500 dark:text-slate-400 shadow-sm font-mono tracking-tight">
            compass.student/dashboard
          </div>
        </div>
        <div className="p-8 aspect-[16/9] md:aspect-[21/9] flex items-center justify-center flex-col text-center bg-slate-50 dark:bg-slate-950 relative overflow-hidden group">
           <div className="absolute top-10 left-10 w-40 h-40 bg-pink-500/20 blur-[60px] rounded-full group-hover:scale-150 transition-transform duration-700"></div>
           <div className="absolute bottom-10 right-10 w-40 h-40 bg-indigo-500/20 blur-[60px] rounded-full group-hover:scale-150 transition-transform duration-700"></div>
           <ShieldCheck className="w-16 h-16 text-indigo-500 mb-6 z-10 group-hover:rotate-12 transition-transform duration-500" />
           <h3 className="text-2xl font-bold z-10 text-slate-900 dark:text-white">Your Personal Command Center</h3>
           <p className="text-slate-500 dark:text-slate-400 mt-2 z-10 max-w-md">Manage your stays, expenses, and college life from one beautifully simple dashboard.</p>
           
           <div className="mt-8 z-10 grid grid-cols-2 gap-4 w-full max-w-lg opacity-80 pointer-events-none">
              <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 transform group-hover:-translate-y-2 transition-transform duration-500">
                 <div className="h-2 w-1/2 bg-slate-200 dark:bg-slate-700 rounded mb-4"></div>
                 <div className="h-8 w-3/4 bg-slate-100 dark:bg-slate-600 rounded"></div>
              </div>
              <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 transform group-hover:-translate-y-2 transition-transform duration-500 delay-75">
                 <div className="h-2 w-1/2 bg-slate-200 dark:bg-slate-700 rounded mb-4"></div>
                 <div className="h-8 w-3/4 bg-slate-100 dark:bg-slate-600 rounded"></div>
              </div>
           </div>
        </div>
      </section>

      {/* Project Details Section (Below the fold) */}
      <section className="py-20 animate-in fade-in slide-in-from-bottom-12 duration-1000 mt-12 bg-white/40 dark:bg-slate-800/40 backdrop-blur-md rounded-3xl p-8 md:p-12 border border-slate-200/50 dark:border-slate-700/50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 blur-[80px] rounded-full mix-blend-multiply"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-pink-500/10 blur-[80px] rounded-full mix-blend-multiply"></div>
        
        <div className="relative z-10 max-w-3xl flex flex-col items-start gap-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-bold uppercase tracking-wider">
            Why Choose Compass
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white leading-tight">
            Designed to bridge the gap between dream colleges and seamless living.
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            Compass started with a simple belief: no student should ever feel lost or overwhelmed when relocating to Mumbai. Moving to a new city is already a life-altering experience. Finding a place to stay, figuring out the commute, and managing finances shouldn't drain your energy.
          </p>
          <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            We've mapped out every college, compiled verified databases of nearby accommodations, calculated average localized costs for everyday utilities, and tied it all together in an intuitive experience. Compass empowers you to focus on what matters most — your education.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full py-10 border-t border-slate-200 dark:border-slate-800 mt-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 text-xl font-bold text-slate-900 dark:text-white">
            <HomeIcon className="w-6 h-6 text-pink-500" />
            Compass
          </div>
          <div className="flex gap-6 text-sm text-slate-500 dark:text-slate-400">
            <a href="#" className="hover:text-pink-500 transition-colors">About Us</a>
            <a href="#" className="hover:text-indigo-500 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-purple-500 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-pink-500 transition-colors">Contact</a>
          </div>
          <p className="text-sm text-slate-400 dark:text-slate-500">
            © {new Date().getFullYear()} Compass. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
