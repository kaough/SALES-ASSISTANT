import React, { useEffect, useState } from 'react';
import { CustomerProfile, Vehicle } from '../types';
import { generateSalesPitch } from '../services/geminiService';
import ReactMarkdown from 'react-markdown';

interface PitchTabProps {
  profile: CustomerProfile;
  selectedVehicle: Vehicle | null;
}

const PitchTab: React.FC<PitchTabProps> = ({ profile, selectedVehicle }) => {
  const [pitch, setPitch] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (selectedVehicle) {
      setLoading(true);
      generateSalesPitch(profile, selectedVehicle)
        .then(setPitch)
        .finally(() => setLoading(false));
    }
  }, [selectedVehicle]); // Intentionally not including profile in dep array to avoid re-gen on minor profile tweaks unless vehicle changes

  if (!selectedVehicle) {
    return (
      <div className="flex flex-col items-center justify-center h-96 text-slate-500">
        <svg className="w-16 h-16 mb-4 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path></svg>
        <p className="text-lg">Select a vehicle from Inventory or Recommendations to generate a pitch.</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto pb-20">
      <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
        <div className="bg-slate-900 text-white px-6 py-4">
          <h2 className="text-xl font-semibold">Custom Sales Pitch Generator</h2>
          <p className="text-sm text-slate-300">Target: {selectedVehicle.vehicleStr}</p>
        </div>

        <div className="p-8">
           {loading ? (
             <div className="space-y-4 animate-pulse">
               <div className="h-4 bg-slate-200 rounded w-3/4"></div>
               <div className="h-4 bg-slate-200 rounded w-full"></div>
               <div className="h-4 bg-slate-200 rounded w-5/6"></div>
               <div className="h-24 bg-slate-100 rounded w-full mt-6"></div>
             </div>
           ) : (
             <div className="prose prose-slate prose-lg max-w-none prose-li:text-slate-700 prose-headings:text-slate-900">
               <ReactMarkdown>{pitch}</ReactMarkdown>
             </div>
           )}
        </div>
        
        <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex justify-between items-center">
           <span className="text-sm text-slate-500">Always customize the final pitch to the moment.</span>
           <button 
             onClick={() => {
                setLoading(true);
                generateSalesPitch(profile, selectedVehicle).then(setPitch).finally(() => setLoading(false));
             }}
             className="text-blue-600 font-medium hover:text-blue-800 text-sm"
           >
             Regenerate Pitch
           </button>
        </div>
      </div>
    </div>
  );
};

export default PitchTab;