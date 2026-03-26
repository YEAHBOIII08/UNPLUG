import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  MapPin, IndianRupee, Home, Utensils, Train,
  ChevronRight, ChevronLeft, Sparkles, CheckCircle, AlertCircle
} from 'lucide-react';
import { ACCOMMODATION_TYPES, FOOD_PREFS, TRAVEL_MODES } from '../data/mumbai_dummy_data';

const STEPS = [
  { id: 1, title: 'Basics', icon: <MapPin className="w-5 h-5" /> },
  { id: 2, title: 'Housing', icon: <Home className="w-5 h-5" /> },
  { id: 3, title: 'Food', icon: <Utensils className="w-5 h-5" /> },
  { id: 4, title: 'Travel', icon: <Train className="w-5 h-5" /> }
];

export default function Onboarding() {
  const navigate = useNavigate();
  const location = useLocation();
  const [step, setStep] = useState(() => {
    return (location.state?.collegeLocation && location.state?.budget) ? 2 : 1;
  });
  const [formData, setFormData] = useState({
    collegeLocation: location.state?.collegeLocation || '',
    budget: location.state?.budget || '',
    accommodation: '',
    food: '',
    travel: ''
  });
  const [error, setError] = useState('');

  const nextStep = () => {
    setError('');
    
    if (step === 1 && (!formData.collegeLocation.trim() || !formData.budget)) {
      setError('Please fill in both College Location and Target Budget.');
      return;
    }
    if (step === 2 && !formData.accommodation) {
      setError('Please select your preferred housing option.');
      return;
    }
    if (step === 3 && !formData.food) {
      setError('Please select your preferred food plan.');
      return;
    }
    if (step === 4 && !formData.travel) {
      setError('Please select your preferred commute option.');
      return;
    }

    if (step < STEPS.length) {
      setStep(step + 1);
    } else {
      submitForm();
    }
  };

  const prevStep = () => {
    setError('');
    if (step > 1) setStep(step - 1);
  };

  const submitForm = () => {
    navigate('/recommendations', { state: { formData } });
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 font-sans text-slate-800 dark:text-white transition-colors duration-500">
      <div className="w-full max-w-2xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-2xl rounded-3xl shadow-2xl overflow-hidden border border-white/40 dark:border-slate-700/50 flex flex-col pt-0">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-[#ff1493] to-purple-600 dark:from-[#ff1493]/80 dark:to-purple-700 p-8 text-white text-center relative overflow-hidden shrink-0">
          <div className="absolute top-0 right-0 -mt-8 -mr-8 w-32 h-32 bg-white/10 rounded-full blur-3xl"></div>
          <Sparkles className="w-12 h-12 mx-auto mb-4 opacity-90" />
          <h1 className="text-3xl font-extrabold tracking-tight mb-2">Welcome to Mumbai</h1>
          <p className="text-white/80 font-medium">Let's plan your perfect student life.</p>
        </div>

        {/* Progress Timeline */}
        <div className="flex justify-between items-center px-10 py-6 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 shrink-0">
          {STEPS.map((s, idx) => (
            <div key={s.id} className="flex flex-col items-center gap-2 relative z-10 w-full">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 shadow-sm z-20 ${
                step >= s.id 
                  ? 'bg-gradient-to-tr from-[#ff1493] to-purple-600 dark:from-pink-500 dark:to-purple-500 text-white scale-110' 
                  : 'bg-white dark:bg-slate-800 text-slate-400 dark:text-slate-500 border border-slate-200 dark:border-slate-700'
              }`}>
                {step > s.id ? <CheckCircle className="w-5 h-5" /> : s.icon}
              </div>
              <span className={`text-xs font-semibold ${step >= s.id ? 'text-slate-800 dark:text-white' : 'text-slate-400 dark:text-slate-500'}`}>
                {s.title}
              </span>
              {/* Connector Line */}
              {idx < STEPS.length - 1 && (
                <div className={`absolute top-5 left-1/2 w-full h-[2px] transition-colors duration-300 -z-10 ${
                  step > s.id ? 'bg-[#ff1493] dark:bg-pink-500' : 'bg-slate-200 dark:bg-slate-700'
                }`}></div>
              )}
            </div>
          ))}
        </div>

        {/* Form Body */}
        <div className="p-8 sm:p-12 min-h-[360px] flex-1 relative flex flex-col justify-center">
          {/* Step 1: Basics */}
          {step === 1 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
              <h2 className="text-2xl font-bold mb-6 text-slate-800 dark:text-white">The Basics</h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">College Location</label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 w-5 h-5" />
                    <input 
                      type="text" 
                      placeholder="e.g. Vile Parle, Matunga..."
                      className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl focus:ring-4 focus:ring-pink-500/20 focus:border-pink-500 dark:text-white dark:placeholder-slate-400 transition-all outline-none"
                      value={formData.collegeLocation}
                      onChange={e => { setFormData({...formData, collegeLocation: e.target.value}); setError(''); }}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Monthly Target Budget</label>
                  <div className="relative">
                    <IndianRupee className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 w-5 h-5" />
                    <input 
                      type="number" 
                      placeholder="e.g. 25000"
                      className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl focus:ring-4 focus:ring-pink-500/20 focus:border-pink-500 dark:text-white dark:placeholder-slate-400 transition-all outline-none"
                      value={formData.budget}
                      onChange={e => { setFormData({...formData, budget: e.target.value}); setError(''); }}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Housing */}
          {step === 2 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
              <h2 className="text-2xl font-bold mb-6 text-slate-800 dark:text-white">Where will you live?</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {ACCOMMODATION_TYPES.map(acc => (
                  <label 
                    key={acc.id} 
                    className={`cursor-pointer p-5 rounded-2xl border-2 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg ${
                      formData.accommodation === acc.id 
                        ? 'border-pink-500 bg-pink-50/50 dark:bg-pink-900/30 dark:border-pink-500 shadow-md transform scale-[1.02]' 
                        : 'border-slate-100 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-pink-200 dark:hover:border-pink-700'
                    }`}
                  >
                    <input 
                      type="radio" 
                      name="accommodation" 
                      value={acc.id} 
                      className="hidden"
                      onChange={e => { setFormData({...formData, accommodation: e.target.value}); setError(''); }}
                    />
                    <div className="font-bold text-slate-800 dark:text-white mb-1">{acc.name}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{acc.description}</div>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Food */}
          {step === 3 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
              <h2 className="text-2xl font-bold mb-6 text-slate-800 dark:text-white">What's your food plan?</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {FOOD_PREFS.map(food => (
                  <label 
                    key={food.id} 
                    className={`cursor-pointer p-5 rounded-2xl border-2 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg flex items-center justify-between ${
                      formData.food === food.id 
                        ? 'border-pink-500 bg-pink-50/50 dark:bg-pink-900/30 dark:border-pink-500 shadow-md transform scale-[1.02]' 
                        : 'border-slate-100 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-pink-200 dark:hover:border-pink-700'
                    }`}
                  >
                    <input 
                      type="radio" 
                      name="food" 
                      value={food.id} 
                      className="hidden"
                      onChange={e => { setFormData({...formData, food: e.target.value}); setError(''); }}
                    />
                    <div className="font-bold text-slate-800 dark:text-white">{food.name}</div>
                    <div className="text-xs font-semibold px-2 py-1 bg-slate-100 dark:bg-slate-700 rounded-full text-slate-600 dark:text-slate-300">
                      ₹{food.costPerMonth}
                    </div>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Step 4: Travel */}
          {step === 4 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
              <h2 className="text-2xl font-bold mb-6 text-slate-800 dark:text-white">How will you commute?</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {TRAVEL_MODES.map(travel => (
                  <label 
                    key={travel.id} 
                    className={`cursor-pointer p-5 rounded-2xl border-2 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg flex flex-col justify-between ${
                      formData.travel === travel.id 
                        ? 'border-pink-500 bg-pink-50/50 dark:bg-pink-900/30 dark:border-pink-500 shadow-md transform scale-[1.02]' 
                        : 'border-slate-100 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-pink-200 dark:hover:border-pink-700'
                    }`}
                  >
                    <input 
                      type="radio" 
                      name="travel" 
                      value={travel.id} 
                      className="hidden"
                      onChange={e => { setFormData({...formData, travel: e.target.value}); setError(''); }}
                    />
                    <div className="font-bold text-slate-800 dark:text-white mb-2">{travel.name}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center justify-between">
                      <span>Base: ₹{travel.costPerMonth}</span>
                      <span className="bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded-full text-[10px] font-bold text-slate-600 dark:text-slate-300">
                        Time: {travel.timeMultiplier}x
                      </span>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-8 py-6 bg-slate-50/80 dark:bg-slate-800/80 border-t border-slate-100 dark:border-slate-700 flex flex-col sm:flex-row justify-between rounded-b-3xl items-center gap-4 shrink-0">
          
          <button 
            onClick={prevStep}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all duration-200 w-full sm:w-auto justify-center ${
              step === 1 ? 'opacity-0 pointer-events-none' : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-200/50 dark:hover:bg-slate-700/50'
            }`}
          >
            <ChevronLeft className="w-5 h-5" />
            Back
          </button>
          
          {error ? (
            <div className="flex items-center gap-2 text-sm font-bold text-red-500 bg-red-50 dark:bg-red-900/40 px-4 py-2 rounded-xl animate-in fade-in slide-in-from-bottom-2 duration-300">
              <AlertCircle className="w-4 h-4" />
              {error}
            </div>
          ) : (
            <div className="flex gap-1.5 order-first sm:order-none">
              {STEPS.map(s => (
                <div key={s.id} className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  step === s.id ? 'bg-[#ff1493] dark:bg-pink-500 w-6' : 'bg-slate-200 dark:bg-slate-600'
                }`}></div>
              ))}
            </div>
          )}

          <button 
            onClick={nextStep}
            className="flex items-center justify-center w-full sm:w-auto gap-2 px-8 py-3 rounded-xl font-bold bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-black dark:hover:bg-slate-200 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 active:translate-y-0"
          >
            {step === STEPS.length ? 'Build My Plan' : 'Continue'}
            {step !== STEPS.length && <ChevronRight className="w-5 h-5" />}
          </button>
        </div>

      </div>
    </div>
  );
}
