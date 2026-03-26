import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { IndianRupee, Wallet, ArrowRight, Bot, Send, Sparkles } from 'lucide-react';
import { generateInsights } from '../utils/insights';

export default function Tracker() {
  const [plan, setPlan] = useState(null);
  const [expenses, setExpenses] = useState([]);
  
  // New Expense Form State
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('food');
  const [description, setDescription] = useState('');

  // Chatbot State
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState([]);
  const chatContainerRef = useRef(null);

  useEffect(() => {
    const savedPlan = localStorage.getItem('mumbai_plan');
    if (savedPlan) setPlan(JSON.parse(savedPlan));

    const savedExpenses = localStorage.getItem('mumbai_expenses');
    if (savedExpenses) setExpenses(JSON.parse(savedExpenses));
  }, []);

  // Update dynamic insights when expenses change
  useEffect(() => {
    if (!plan) return;
    const insights = generateInsights(expenses, plan);
    
    let defaultMessages = [
      { id: 'intro-1', sender: 'bot', text: 'Hi! I am your Mumbai Relocation Assistant. I sync with your budget automatically.' }
    ];

    if (insights.length > 0) {
      insights.forEach((insight, idx) => {
        defaultMessages.push({
          id: `insight-${idx}`,
          sender: 'bot',
          text: `💡 ${insight.title}: ${insight.message}`
        });
      });
    } else {
      defaultMessages.push({ 
        id: 'intro-2', 
        sender: 'bot', 
        text: 'You can tell me things like "Increase my budget by ₹2000" or "I just spent ₹300 on a train ticket".' 
      });
    }
    
    setMessages(prev => {
      const userMessages = prev.filter(m => m.sender === 'user');
      return [...defaultMessages, ...userMessages].sort((a,b) => {
        return 0; // retain order
      });
    });
  }, [expenses, plan]);

  // Auto-scroll chat
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages]);

  const totalSpent = expenses.reduce((acc, curr) => acc + Number(curr.amount), 0);
  const budget = plan ? Number(plan.formData.budget) : 0;
  const remaining = budget - totalSpent;
  const progressPercent = Math.min((totalSpent / budget) * 100, 100) || 0;

  const handleAddExpense = (e) => {
    e.preventDefault();
    if (!amount || Number(amount) <= 0) return;

    const newExpense = {
      id: Date.now(),
      amount: Number(amount),
      category,
      description,
      date: new Date().toLocaleDateString()
    };

    const newExpenses = [newExpense, ...expenses];
    setExpenses(newExpenses);
    localStorage.setItem('mumbai_expenses', JSON.stringify(newExpenses));

    setAmount('');
    setDescription('');
  };

  const handleChatSubmit = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    
    const newMsgId = Date.now();
    const newMessages = [...messages, { id: newMsgId, sender: 'user', text: chatInput }];
    
    setMessages(newMessages);
    setChatInput('');
    
    // Simulate bot thinking and replying
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        id: Date.now() + 1, 
        sender: 'bot', 
        text: "I'm still learning! Soon I'll be able to automatically execute your command. For now, I'm just a beautiful placeholder checking your insights! ✨" 
      }]);
    }, 1000);
  };

  if (!plan) {
    return (
      <div className="min-h-screen p-8 pt-32 flex flex-col items-center text-center">
        <Wallet className="w-16 h-16 text-pink-500 mb-4" />
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">No active plan found!</h2>
        <p className="text-slate-500 dark:text-slate-400 mb-8 max-w-sm">You need to build a Mumbai Relocation plan before you can track expenses against it.</p>
        <Link to="/onboarding" className="bg-pink-500 text-white font-bold px-8 py-3 rounded-xl hover:bg-pink-600 transition-colors inline-flex items-center gap-2">
          Create Plan <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    );
  }

  const categoryEmoji = {
    food: '🍔', travel: '🚆', rent: '🏠', misc: '🛍️'
  };

  return (
    <div className="min-h-screen p-4 sm:p-8 pt-24 max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">
      
      {/* Left Column: AI Assistant Chatbot */}
      <div className="w-full lg:w-1/2 flex flex-col h-auto lg:h-[calc(100vh-8rem)]">
        <div className="bg-gradient-to-br from-indigo-50 to-pink-50 dark:from-slate-900 dark:to-indigo-950 rounded-3xl border border-white/60 dark:border-slate-800 shadow-xl flex flex-col h-full overflow-hidden relative">
          
          {/* Decorative glows */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

          {/* Chat Header */}
          <div className="p-5 sm:p-6 border-b border-indigo-100/50 dark:border-slate-800/50 bg-white/40 dark:bg-slate-900/40 backdrop-blur-sm flex justify-between items-center shrink-0 z-10">
            <div>
              <h3 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
                <Bot className="text-[#ff1493] w-6 h-6" /> AI Budget Assistant
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 pl-8">Syncs automatically with your tracker</p>
            </div>
            <div className="flex items-center gap-2 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-3 py-1 rounded-full text-xs font-bold shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              Online
            </div>
          </div>
          
          {/* Chat Messages */}
          <div ref={chatContainerRef} className="flex-1 p-5 sm:p-6 overflow-y-auto space-y-6 custom-scrollbar z-10 flex flex-col pt-8">
            {messages.map(msg => (
              <div key={msg.id} className={`flex w-full ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-4 text-sm leading-relaxed shadow-sm ${
                  msg.sender === 'user' 
                    ? 'bg-gradient-to-r from-pink-500 to-[#ff1493] text-white rounded-2xl rounded-tr-sm' 
                    : 'bg-white/80 dark:bg-slate-800/80 border border-white/60 dark:border-slate-700/60 backdrop-blur-md text-slate-700 dark:text-slate-200 rounded-2xl rounded-tl-sm'
                }`}>
                  {msg.sender === 'bot' && <Sparkles className="w-4 h-4 text-pink-400 mb-2 inline-block mr-2"/>}
                  <span className="whitespace-pre-line">{msg.text}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Chat Input */}
          <form onSubmit={handleChatSubmit} className="p-4 sm:p-5 bg-white/60 dark:bg-slate-900/60 backdrop-blur-md border-t border-indigo-100/50 dark:border-slate-800/50 shrink-0 z-10">
            <div className="relative flex items-center shadow-sm rounded-full bg-white dark:bg-slate-800">
              <input 
                type="text" 
                placeholder="Ask me to log an expense or increase budget..."
                className="w-full pl-6 pr-14 py-4 bg-transparent border border-slate-200 dark:border-slate-700 rounded-full focus:ring-2 focus:ring-pink-500 dark:text-white outline-none text-sm transition-all"
                value={chatInput}
                onChange={e => setChatInput(e.target.value)}
              />
              <button 
                type="submit"
                className="absolute right-2 p-2.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:scale-105 hover:bg-[#ff1493] dark:hover:bg-pink-500 hover:text-white rounded-full transition-all duration-200 disabled:opacity-50 disabled:hover:scale-100 disabled:hover:bg-slate-900"
                disabled={!chatInput.trim()}
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
            <div className="text-center mt-3 text-[10px] sm:text-xs text-slate-400 font-medium">
              Powered by Mumbai Relocation AI
            </div>
          </form>
        </div>
      </div>

      {/* Right Column (previously Left): Overview and Logging */}
      <div className="w-full lg:w-1/2 space-y-6 flex flex-col">
        
        {/* Progress Card */}
        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-white/40 dark:border-slate-700/50 shadow-xl relative overflow-hidden shrink-0">
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl -z-10"></div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-6">Monthly Budget</h2>
          
          <div className="flex justify-between items-end mb-2">
            <div>
              <div className="text-sm font-bold text-slate-400 mb-1">Spent</div>
              <div className="text-3xl font-extrabold text-slate-800 dark:text-white">₹{totalSpent}</div>
            </div>
            <div className="text-right">
              <div className="text-sm font-bold text-slate-400 mb-1">Remaining</div>
              <div className={`text-xl font-bold ${remaining < 0 ? 'text-red-500' : 'text-green-500'}`}>
                ₹{remaining}
              </div>
            </div>
          </div>
          
          <div className="h-4 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden mt-4 relative">
            <div 
              className={`h-full rounded-full transition-all duration-1000 ${
                progressPercent > 90 ? 'bg-red-500' : progressPercent > 70 ? 'bg-yellow-500' : 'bg-green-500'
              }`}
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
          <div className="flex justify-between text-xs font-bold text-slate-400 mt-2">
            <span>₹0</span>
            <span>Target: ₹{budget}</span>
          </div>
        </div>

        {/* Add Expense Form */}
        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-white/40 dark:border-slate-700/50 shadow-xl relative overflow-hidden shrink-0">
          <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-6 flex items-center gap-2">
            <IndianRupee className="text-pink-500" /> Log Expense
          </h3>
          
          <form onSubmit={handleAddExpense} className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-1">
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Amount</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">₹</span>
                  <input 
                    type="number" 
                    required min="1"
                    className="w-full pl-8 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-pink-500 dark:text-white outline-none"
                    value={amount} onChange={e => setAmount(e.target.value)} 
                  />
                </div>
              </div>
              <div className="flex-1">
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Category</label>
                <select 
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-pink-500 dark:text-white outline-none appearance-none"
                  value={category} onChange={e => setCategory(e.target.value)}
                >
                  <option value="food">🍔 Food</option>
                  <option value="travel">🚆 Travel</option>
                  <option value="rent">🏠 Rent/Housing</option>
                  <option value="misc">🛍️ Misc</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Description (Optional)</label>
              <input 
                type="text" 
                placeholder="e.g. Train ticket, Groceries"
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-pink-500 dark:text-white outline-none"
                value={description} onChange={e => setDescription(e.target.value)} 
              />
            </div>
            <button type="submit" className="w-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 py-3 rounded-xl font-bold hover:scale-[1.02] transition-transform">
              Add Expense
            </button>
          </form>
        </div>

        {/* Transaction History */}
        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-white/40 dark:border-slate-700/50 shadow-xl relative overflow-hidden flex-1 min-h-[250px]">
          <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-4 flex items-center justify-between">
            Recent Expenses
            <span className="text-xs font-bold text-slate-400 bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full">{expenses.length} logs</span>
          </h3>
          
          {expenses.length === 0 ? (
            <div className="text-center text-slate-400 dark:text-slate-500 py-6 text-sm font-medium">
              No expenses logged yet this month.
            </div>
          ) : (
            <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
              {expenses.map(exp => (
                <div key={exp.id} className="flex justify-between items-center p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors border border-transparent dark:border-slate-700/50">
                  <div className="flex items-center gap-3">
                    <div className="text-2xl bg-white dark:bg-slate-700 w-10 h-10 flex items-center justify-center rounded-xl shadow-sm">
                      {categoryEmoji[exp.category]}
                    </div>
                    <div>
                      <div className="font-bold text-slate-800 dark:text-white capitalize text-sm">{exp.category}</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">{exp.description || 'No description'}</div>
                    </div>
                  </div>
                  <div className="font-extrabold text-slate-700 dark:text-slate-200">
                    -₹{exp.amount}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      
    </div>
  );
}
