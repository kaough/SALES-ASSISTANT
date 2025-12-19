import React, { useState, useEffect } from 'react';
import { CustomerProfile, Recommendation, Vehicle } from '../types';
import { getSmartRecommendations } from '../services/geminiService';

interface RecommendationsTabProps {
  profile: CustomerProfile;
  inventory: Vehicle[];
  onSelectVehicle: (v: Vehicle) => void;
  recommendations: Recommendation[];
  setRecommendations: (recs: Recommendation[]) => void;
  onViewDetails: (v: Vehicle) => void;
}

const RecommendationsTab: React.FC<RecommendationsTabProps> = ({ profile, inventory, onSelectVehicle, recommendations, setRecommendations, onViewDetails }) => {
  const [loading, setLoading] = useState(false);
  const hasData = recommendations.length > 0;

  const handleGenerate = async () => {
    setLoading(true);
    const recs = await getSmartRecommendations(profile, inventory);
    setRecommendations(recs);
    setLoading(false);
  };

  useEffect(() => {
    if (!hasData && (profile.vehicleOfInterest || profile.primaryUse || profile.budgetRange)) {
       handleGenerate();
    }
  }, []);

  const getVehicleDetails = (stockNumber: string) => {
    return inventory.find(v => v.stockNumber === stockNumber);
  };

  return (
    <div className="max-w-6xl mx-auto pb-20">
      
      {!hasData && !loading && (
        <div className="text-center py-20">
          <div className="mb-6 p-6 bg-blue-50 rounded-full inline-block">
            <svg className="w-16 h-16 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Smart Match AI</h2>
          <p className="text-slate-600 mb-8 max-w-md mx-auto">
            Our AI will analyze the customer's profile against {inventory.length} vehicles to find the perfect fit.
          </p>
          <button 
            onClick={handleGenerate}
            className="bg-blue-600 hover:bg-blue-700 text-white text-lg font-bold py-3 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105"
          >
            Find Top 3 Matches
          </button>
        </div>
      )}

      {loading && (
        <div className="flex flex-col items-center justify-center py-32">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mb-4"></div>
          <p className="text-xl font-medium text-slate-700 animate-pulse">Analyzing inventory & customer needs...</p>
        </div>
      )}

      {hasData && !loading && (
        <div className="space-y-8">
           <div className="flex justify-between items-center mb-6">
             <h2 className="text-2xl font-bold text-slate-800">Top Recommendations</h2>
             <button onClick={handleGenerate} className="text-blue-600 text-sm hover:underline">Refresh Analysis</button>
           </div>
           
           <div className="grid grid-cols-1 gap-12">
             {recommendations.map((rec, index) => {
               const vehicle = getVehicleDetails(rec.stockNumber);
               if (!vehicle) return null;

               return (
                 <div key={rec.stockNumber} className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden flex flex-col lg:flex-row">
                    {/* Vehicle Info Card */}
                    <div className="lg:w-1/3 bg-slate-50 p-6 border-b lg:border-b-0 lg:border-r border-slate-100 flex flex-col relative">
                       <div className="absolute top-0 left-0 bg-blue-600 text-white px-4 py-1 rounded-br-lg font-bold">
                         #{index + 1}
                       </div>
                       <div className="mt-6">
                          <h3 className="text-xl font-bold text-slate-900 leading-tight">{vehicle.year} {vehicle.make} {vehicle.model}</h3>
                          <p className="text-slate-600 font-medium mb-4">{vehicle.trim}</p>
                          <div className="text-3xl font-bold text-slate-800 mb-4">${vehicle.price.toLocaleString()}</div>
                       </div>
                       
                       <div className="space-y-3 text-sm text-slate-600 mb-6 bg-white p-4 rounded-lg border border-slate-200">
                         <div className="flex justify-between border-b border-slate-100 pb-1"><span>Mileage</span> <span className="font-semibold text-slate-800">{vehicle.odometer.toLocaleString()}</span></div>
                         <div className="flex justify-between border-b border-slate-100 pb-1"><span>Drive</span> <span className="font-semibold text-slate-800">{vehicle.drivetrain}</span></div>
                         <div className="flex justify-between border-b border-slate-100 pb-1"><span>Color</span> <span className="font-semibold text-slate-800 truncate max-w-[120px]">{vehicle.exteriorColor}</span></div>
                         <div className="flex justify-between"><span>Stock</span> <span className="font-semibold text-slate-800">{vehicle.stockNumber}</span></div>
                       </div>
                       
                       <div className="mt-auto space-y-2">
                         <button 
                           onClick={() => onViewDetails(vehicle)}
                           className="w-full bg-white text-slate-700 border border-slate-300 py-2 rounded font-medium hover:bg-slate-50 transition flex items-center justify-center gap-2"
                         >
                           <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                           Expert Details
                         </button>
                         <button 
                           onClick={() => onSelectVehicle(vehicle)}
                           className="w-full bg-slate-900 text-white py-2 rounded font-medium hover:bg-slate-800 transition flex items-center justify-center gap-2"
                         >
                           <span>Generate Pitch</span>
                           <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                         </button>
                       </div>
                    </div>

                    {/* AI Reasoning */}
                    <div className="lg:w-2/3 p-8">
                       <div className="mb-6">
                         <h4 className="font-bold text-lg text-slate-800 mb-2">Why this fits {profile.name || 'the customer'}:</h4>
                         <p className="text-slate-700 italic border-l-4 border-blue-500 pl-4 py-2 bg-slate-50 rounded-r">
                           "{rec.reasoning}"
                         </p>
                       </div>

                       {/* Comparison Section */}
                       {rec.comparisonToCurrent && (
                         <div className="mb-6 bg-orange-50 p-4 rounded-lg border border-orange-100">
                           <h4 className="font-bold text-orange-800 mb-1 flex items-center text-sm uppercase tracking-wide">
                             <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"></path></svg>
                             Upgrade Analysis (vs. {profile.currentVehicle.year} {profile.currentVehicle.make})
                           </h4>
                           <p className="text-slate-800 text-sm leading-relaxed">{rec.comparisonToCurrent}</p>
                         </div>
                       )}

                       <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                         <div>
                           <h5 className="font-bold text-green-700 mb-3 flex items-center border-b border-green-100 pb-2">
                             <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                             Key Selling Points
                           </h5>
                           <ul className="space-y-2">
                             {rec.pros.map((pro, i) => (
                               <li key={i} className="text-sm text-slate-700 flex items-start">
                                 <span className="mr-2 text-green-500 font-bold">•</span> {pro}
                               </li>
                             ))}
                           </ul>
                         </div>
                         <div>
                           <h5 className="font-bold text-slate-500 mb-3 flex items-center border-b border-slate-100 pb-2">
                             <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
                             Trade-offs to Mention
                           </h5>
                           <ul className="space-y-2">
                             {rec.tradeOffs.map((con, i) => (
                               <li key={i} className="text-sm text-slate-600 flex items-start">
                                  <span className="mr-2 text-slate-300">•</span> {con}
                               </li>
                             ))}
                           </ul>
                         </div>
                       </div>
                    </div>
                 </div>
               );
             })}
           </div>
        </div>
      )}
    </div>
  );
};

export default RecommendationsTab;
