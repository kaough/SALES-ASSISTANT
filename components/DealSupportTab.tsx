import React, { useState } from 'react';
import { CustomerProfile } from '../types';
import { getDealSupportAdvice } from '../services/geminiService';

interface DealSupportTabProps {
  profile: CustomerProfile;
}

const COMMON_OBJECTIONS = [
  "Price is too high",
  "I need to think about it",
  "Trade-in value is too low",
  "I want to check other dealerships",
  "Monthly payment is too high"
];

const DealSupportTab: React.FC<DealSupportTabProps> = ({ profile }) => {
  const [customObjection, setCustomObjection] = useState('');
  const [advice, setAdvice] = useState('');
  const [loading, setLoading] = useState(false);

  const getAdvice = async (obj: string) => {
    setLoading(true);
    setAdvice('');
    const result = await getDealSupportAdvice(profile, obj);
    setAdvice(result);
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto pb-20">
      <h2 className="text-2xl font-bold text-slate-900 mb-6">Deal Support & Objection Handling</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Left: Controls */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
            <h3 className="font-bold text-slate-800 mb-4">Common Objections</h3>
            <div className="space-y-2">
              {COMMON_OBJECTIONS.map(obj => (
                <button
                  key={obj}
                  onClick={() => getAdvice(obj)}
                  className="w-full text-left px-4 py-3 rounded-md bg-slate-50 hover:bg-blue-50 hover:text-blue-700 text-slate-700 border border-slate-200 transition-colors text-sm font-medium"
                >
                  "{obj}"
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
             <h3 className="font-bold text-slate-800 mb-4">Custom Situation</h3>
             <textarea
               className="w-full border border-slate-300 rounded-md p-3 text-sm focus:ring-blue-500 focus:border-blue-500"
               rows={3}
               placeholder="Describe the specific standoff..."
               value={customObjection}
               onChange={(e) => setCustomObjection(e.target.value)}
             />
             <button
                disabled={!customObjection}
                onClick={() => getAdvice(customObjection)}
                className="mt-3 w-full bg-slate-800 text-white py-2 rounded-md font-medium hover:bg-slate-900 disabled:opacity-50"
             >
               Get Strategic Advice
             </button>
          </div>
        </div>

        {/* Right: AI Output */}
        <div className="bg-white p-6 rounded-lg shadow-lg border border-slate-200 min-h-[400px] flex flex-col relative">
           <h3 className="font-bold text-lg text-slate-900 mb-4 flex items-center gap-2">
             <span>Coach's Corner</span>
             {loading && <div className="animate-spin h-4 w-4 border-2 border-blue-600 rounded-full border-t-transparent"></div>}
           </h3>
           
           <div className="flex-grow">
             {!advice && !loading && (
               <div className="h-full flex flex-col items-center justify-center text-slate-400 text-center">
                 <svg className="w-12 h-12 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                 <p>Select an objection to receive live coaching.</p>
               </div>
             )}
             
             {advice && (
               <div className="prose prose-slate max-w-none text-sm">
                 {advice.split('\n').map((line, idx) => (
                   <p key={idx} className={`mb-2 ${line.includes('Confidence Booster') ? 'text-green-700 font-bold mt-6 border-t pt-4' : ''}`}>
                     {line}
                   </p>
                 ))}
               </div>
             )}
           </div>
        </div>
      </div>
    </div>
  );
};

export default DealSupportTab;
