import React, { useState } from 'react';
import { CustomerProfile, Vehicle } from '../types';
import { askSalesExpert } from '../services/geminiService';
import ReactMarkdown from 'react-markdown';

interface AskAiTabProps {
  profile: CustomerProfile;
  inventory: Vehicle[];
}

const AskAiTab: React.FC<AskAiTabProps> = ({ profile, inventory }) => {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;

    setLoading(true);
    setAnswer('');
    // Pass the dynamic inventory
    const response = await askSalesExpert(question, profile, inventory);
    setAnswer(response);
    setLoading(false);
  };

  const suggestions = [
    "What is the difference between the Escape Active and ST-Line?",
    "Do we have any 3-row SUVs under $40,000?",
    "Explain the benefits of leasing vs buying to this customer",
    "What is the towing capacity of the F-150 XLT?",
    "Estimate payment on a $50k vehicle with $5k down"
  ];

  return (
    <div className="max-w-4xl mx-auto pb-20">
      <h2 className="text-2xl font-bold text-slate-900 mb-2">Ask the Expert</h2>
      <p className="text-slate-600 mb-6">Ask anything about inventory, specs, payments, or sales strategy.</p>

      <div className="bg-white rounded-lg shadow-lg border border-slate-200 overflow-hidden">
        {/* Input Area */}
        <div className="p-6 bg-slate-50 border-b border-slate-200">
          <form onSubmit={handleAsk}>
            <div className="relative">
              <input
                type="text"
                className="w-full border border-slate-300 rounded-lg pl-4 pr-12 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                placeholder="Type your question here..."
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
              />
              <button 
                type="submit"
                disabled={loading || !question.trim()}
                className="absolute right-2 top-2 bg-slate-900 text-white p-1.5 rounded-md hover:bg-slate-700 disabled:opacity-50"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
              </button>
            </div>
          </form>

          {/* Suggestions */}
          {!answer && !loading && (
             <div className="mt-4">
               <p className="text-xs font-bold text-slate-500 uppercase mb-2">Try asking:</p>
               <div className="flex flex-wrap gap-2">
                 {suggestions.map((s, i) => (
                   <button 
                     key={i}
                     onClick={() => { setQuestion(s); }}
                     className="text-xs bg-white border border-slate-300 text-slate-700 px-3 py-1 rounded-full hover:bg-blue-50 hover:border-blue-300 transition"
                   >
                     {s}
                   </button>
                 ))}
               </div>
             </div>
          )}
        </div>

        {/* Answer Area */}
        <div className="p-6 min-h-[300px]">
           {loading ? (
             <div className="flex flex-col items-center justify-center h-full space-y-4">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                <p className="text-slate-500 text-sm animate-pulse">Consulting the database...</p>
             </div>
           ) : answer ? (
             <div>
                <h3 className="text-sm font-bold text-slate-400 uppercase mb-4">Answer</h3>
                <div className="prose prose-slate max-w-none">
                  <ReactMarkdown>{answer}</ReactMarkdown>
                </div>
             </div>
           ) : (
             <div className="flex flex-col items-center justify-center h-full text-slate-400">
                <svg className="w-16 h-16 mb-2 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path></svg>
                <p>AI is ready to help.</p>
             </div>
           )}
        </div>
      </div>
    </div>
  );
};

export default AskAiTab;
