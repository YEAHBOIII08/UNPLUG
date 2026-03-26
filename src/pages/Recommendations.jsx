import React, { useState } from 'react';
import { useLocation, Navigate, useNavigate } from 'react-router-dom';
import { IndianRupee, MapPin, Clock, ArrowLeft, Building, Utensils, Star, CheckCircle2, ChevronRight, Info } from 'lucide-react';
import { ACCOMMODATION_TYPES, FOOD_PREFS } from '../data/mumbai_dummy_data';

export default function Recommendations() {
  const location = useLocation();
  const navigate = useNavigate();
  const formData = location.state?.formData;
  
  const [selectedHousingId, setSelectedHousingId] = useState(null);
  const [selectedFoodId, setSelectedFoodId] = useState(null);
  const [viewingDetails, setViewingDetails] = useState(null);
  
  if (!formData) {
    return <Navigate to="/onboarding" replace />;
  }

  const { collegeLocation, accommodation, food, budget } = formData;
  
  const accDetails = ACCOMMODATION_TYPES.find(a => a.id === accommodation) || { name: 'Accommodation' };
  const foodDetails = FOOD_PREFS.find(f => f.id === food) || { name: 'Food Service' };

  const mockHousing = [
    { id: 1, name: `Premium ${accDetails.name} near your location`, price: 12000, distance: '5 mins walk', rating: 4.8, description: 'A spacious and well-lit premium option with modern amenities. High-speed WiFi included. Perfect for students looking for comfort and convenience close to campus.' },
    { id: 2, name: `Budget ${accDetails.name} - Students Only`, price: 8500, distance: '15 mins bus', rating: 4.2, description: 'Affordable and highly social student-friendly environment. Features a large common study area and weekly community events.' },
    { id: 3, name: `Cozy ${accDetails.name} in Prime Area`, price: 14000, distance: '10 mins walk', rating: 4.5, description: 'Located exactly where you need to be. A short walk to college, major transit hubs, and popular student cafes.' },
  ];

  const mockFood = [
    { id: 1, name: `Mom's Kitchen ${foodDetails.name}`, price: 3500, rating: 4.9, tags: ['Veg Only', 'Home Delivery'], description: 'Delicious home-cooked style meals delivered right to your door. Fresh, healthy, and hygienic options rotating daily to keep you from missing home.' },
    { id: 2, name: `Student Special ${foodDetails.name}`, price: 2800, rating: 4.3, tags: ['Affordable', 'Bulk Discount'], description: 'Cost-effective and filling meals designed specifically for student appetites and budgets. No frills, just good food.' },
  ];

  // --- DETAILS VIEW ---
  if (viewingDetails) {
    const isHousing = viewingDetails.type === 'housing';
    const item = viewingDetails.item;
    const isSelected = isHousing ? selectedHousingId === item.id : selectedFoodId === item.id;

    return (
      <div className="min-h-screen p-8 pt-24 max-w-4xl mx-auto flex flex-col gap-6 relative">
        <button 
          onClick={() => setViewingDetails(null)}
          className="self-start flex items-center gap-2 text-slate-500 hover:text-pink-500 transition-colors mb-2 font-bold"
        >
          <ArrowLeft className="w-5 h-5" /> Back to Options
        </button>

        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-3xl p-8 border border-white/40 dark:border-slate-800 shadow-2xl relative overflow-hidden">
          <div className={`absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl -z-10 opacity-20 ${isHousing ? 'bg-pink-500' : 'bg-indigo-500'}`}></div>
          
          <div className="flex justify-between items-start mb-6">
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-800 dark:text-white flex items-center gap-3">
              {isHousing ? <Building className="text-pink-500 w-8 h-8 shrink-0" /> : <Utensils className="text-indigo-500 w-8 h-8 shrink-0" />}
              {item.name}
            </h1>
            <div className={`px-4 py-2 rounded-xl text-lg font-bold flex items-center gap-1 shadow-sm ${isHousing ? 'bg-pink-100 dark:bg-pink-900/30 text-pink-700 dark:text-pink-300' : 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300'}`}>
              <IndianRupee className="w-5 h-5" /> {item.price}/mo
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 mb-8 mt-2 text-slate-600 dark:text-slate-300 font-medium">
            <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 px-4 py-2 rounded-lg">
              <Star className="w-5 h-5 text-amber-500 fill-current" /> {item.rating} Rating
            </div>
            {isHousing && (
              <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 px-4 py-2 rounded-lg">
                <Clock className="w-5 h-5 text-slate-500" /> {item.distance}
              </div>
            )}
            {!isHousing && item.tags.map(tag => (
              <div key={tag} className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 px-4 py-2 rounded-lg text-sm">
                {tag}
              </div>
            ))}
          </div>

          <div className="mb-10">
            <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-3 flex items-center gap-2">
              <Info className="w-5 h-5 text-slate-400" /> Description
            </h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-lg">
              {item.description}
            </p>
          </div>

          <button 
            onClick={() => {
              if (isHousing) {
                setSelectedHousingId(item.id);
              } else {
                setSelectedFoodId(item.id);
              }
              setViewingDetails(null);
            }}
            className={`w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all shadow-lg hover:-translate-y-1 ${
              isSelected 
                ? 'bg-green-500 text-white hover:bg-green-600' 
                : 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:scale-[1.02]'
            }`}
          >
            {isSelected ? (
              <><CheckCircle2 className="w-6 h-6" /> Option Selected</>
            ) : (
              <><CheckCircle2 className="w-6 h-6 opacity-70" /> Select this option</>
            )}
          </button>
        </div>
      </div>
    );
  }

  const handleCreatePlan = () => {
    const selectedHousing = mockHousing.find(h => h.id === selectedHousingId);
    const selectedFood = mockFood.find(f => f.id === selectedFoodId);

    const newPlan = {
      formData,
      housing: selectedHousing || null,
      food: selectedFood || null
    };

    localStorage.setItem('mumbai_plan', JSON.stringify(newPlan));
    navigate('/tracker');
  };

  // --- MAIN LISTINGS VIEW ---
  return (
    <div className="min-h-screen p-8 pt-24 max-w-7xl mx-auto flex flex-col gap-10 relative">
      
      <button 
        onClick={() => navigate('/onboarding')}
        className="absolute top-8 right-8 bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-6 py-2 rounded-xl font-bold hover:scale-105 transition-transform whitespace-nowrap shadow-lg z-10"
      >
        Create New Plan
      </button>

      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
        <div>
          <button 
            onClick={() => navigate('/onboarding')}
            className="flex items-center gap-2 text-slate-400 hover:text-pink-500 transition-colors mb-4 font-bold text-sm"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Edit Options
          </button>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-800 dark:text-white flex items-center gap-3">
            <MapPin className="text-pink-500 w-8 h-8" />
            Your Custom Options
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg">Showing tailored <strong className="text-pink-500">{accDetails.name}</strong> and <strong className="text-indigo-500">{foodDetails.name}</strong> options near <strong className="text-slate-800 dark:text-white">your location</strong> within your ₹{budget} budget.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pb-12">
        
        {/* Housing Listings Section */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
            <Building className="text-pink-500" />
            Recommended {accDetails.name}s
          </h2>
          <div className="space-y-4">
            {mockHousing.map(item => {
              const isSelected = selectedHousingId === item.id;
              return (
                <div 
                  key={item.id} 
                  onClick={() => setViewingDetails({ type: 'housing', item })}
                  className={`cursor-pointer bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl p-6 rounded-3xl shadow-lg hover:-translate-y-1 transition-all group ${
                    isSelected ? 'border-2 border-green-500 ring-4 ring-green-500/20' : 'border border-slate-200 dark:border-slate-800 hover:border-pink-300'
                  }`}
                >
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-bold text-lg text-slate-800 dark:text-white group-hover:text-pink-500 transition-colors flex items-center gap-2 pr-4">
                      {item.name}
                      {isSelected && <CheckCircle2 className="text-green-500 w-5 h-5 shrink-0" />}
                    </h3>
                    <div className="bg-pink-100 dark:bg-pink-900/30 text-pink-700 dark:text-pink-300 px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1 shrink-0">
                      <IndianRupee className="w-3 h-3" /> {item.price}/mo
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
                    <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {item.distance}</span>
                    <span className="flex items-center gap-1 text-amber-500"><Star className="w-4 h-4 fill-current" /> {item.rating}</span>
                  </div>
                  <div className="mt-5 w-full bg-slate-50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-400 py-3 rounded-xl font-bold group-hover:bg-pink-50 dark:group-hover:bg-pink-500/10 group-hover:text-pink-600 dark:group-hover:text-pink-400 transition-colors flex justify-center items-center gap-2 text-sm">
                    View Details <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Food Listings Section */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
            <Utensils className="text-indigo-500" />
            Recommended {foodDetails.name}s
          </h2>
          <div className="space-y-4">
            {mockFood.map(item => {
              const isSelected = selectedFoodId === item.id;
              return (
                <div 
                  key={item.id} 
                  onClick={() => setViewingDetails({ type: 'food', item })}
                  className={`cursor-pointer bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl p-6 rounded-3xl shadow-lg hover:-translate-y-1 transition-all group ${
                    isSelected ? 'border-2 border-green-500 ring-4 ring-green-500/20' : 'border border-slate-200 dark:border-slate-800 hover:border-indigo-300'
                  }`}
                >
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-bold text-lg text-slate-800 dark:text-white group-hover:text-indigo-500 transition-colors flex items-center gap-2 pr-4">
                      {item.name}
                      {isSelected && <CheckCircle2 className="text-green-500 w-5 h-5 shrink-0" />}
                    </h3>
                    <div className="bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1 shrink-0">
                      <IndianRupee className="w-3 h-3" /> {item.price}/mo
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-slate-500 dark:text-slate-400 mb-4">
                    <span className="flex items-center gap-1 text-amber-500"><Star className="w-4 h-4 fill-current" /> {item.rating}</span>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {item.tags.map(tag => (
                      <span key={tag} className="text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-3 py-1 rounded-md">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="w-full bg-slate-50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-400 py-3 rounded-xl font-bold group-hover:bg-indigo-50 dark:group-hover:bg-indigo-500/10 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors flex justify-center items-center gap-2 text-sm">
                    View Details <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
      
      {/* Create My Plan Button */}
      <div className="mt-8 mb-8 flex justify-center w-full">
        <button 
          onClick={handleCreatePlan}
          disabled={!selectedHousingId || !selectedFoodId}
          className="bg-gradient-to-r from-pink-500 to-indigo-600 hover:from-pink-600 hover:to-indigo-700 text-white px-12 py-5 rounded-full font-extrabold text-xl shadow-xl hover:-translate-y-1 hover:shadow-2xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Create My Plan
        </button>
      </div>
    </div>
  );
}
