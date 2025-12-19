import React, { useRef } from 'react';
import { CustomerProfile, Recommendation, PaymentParams, Vehicle } from '../types';
import { calculateMonthlyPayment, DOC_FEE, TAGS_TITLE_FEES } from '../utils';

// Declare html2pdf for TypeScript
declare var html2pdf: any;

interface ExportTabProps {
  profile: CustomerProfile;
  recommendations: Recommendation[];
  paymentParams: PaymentParams;
  inventory: Vehicle[];
}

const ExportTab: React.FC<ExportTabProps> = ({ profile, recommendations, paymentParams, inventory }) => {
  const contentRef = useRef<HTMLDivElement>(null);

  const handleDownload = () => {
    const element = contentRef.current;
    const opt = {
      margin: 0.5,
      filename: `${profile.name.replace(/\s+/g, '_')}_Deal_Sheet.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
    };
    html2pdf().set(opt).from(element).save();
  };

  const getVehicle = (stockNumber: string) => inventory.find(v => v.stockNumber === stockNumber);

  return (
    <div className="max-w-5xl mx-auto pb-20">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-slate-900">Session Summary & Export</h2>
        <button 
          onClick={handleDownload}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg shadow-md flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
          Download PDF
        </button>
      </div>

      {/* Printable Area */}
      <div ref={contentRef} className="bg-white p-8 shadow-lg border border-slate-200 text-sm">
        
        {/* Header */}
        <div className="border-b border-slate-300 pb-4 mb-6 flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">L.B. Smith Ford Lincoln</h1>
            <p className="text-slate-500">Customer Deal Sheet</p>
          </div>
          <div className="text-right text-slate-600">
            <p className="font-medium">{new Date().toLocaleDateString()}</p>
          </div>
        </div>

        {/* Customer Info */}
        <div className="mb-6 bg-slate-50 p-4 rounded border border-slate-200">
          <h3 className="text-lg font-bold text-slate-800 mb-3 border-b border-slate-200 pb-1">Customer Profile</h3>
          <div className="grid grid-cols-2 gap-4">
            <div><span className="text-slate-500 block text-xs uppercase">Name</span> <span className="font-semibold">{profile.name || 'N/A'}</span></div>
            <div><span className="text-slate-500 block text-xs uppercase">Email</span> <span className="font-semibold">{profile.email || 'N/A'}</span></div>
            <div><span className="text-slate-500 block text-xs uppercase">Phone</span> <span className="font-semibold">{profile.phone || 'N/A'}</span></div>
            <div><span className="text-slate-500 block text-xs uppercase">Budget</span> <span className="font-semibold">{profile.budgetRange || 'N/A'}</span></div>
            <div><span className="text-slate-500 block text-xs uppercase">Interest</span> <span className="font-semibold">{profile.vehicleOfInterest || 'N/A'}</span></div>
            <div><span className="text-slate-500 block text-xs uppercase">Timeline</span> <span className="font-semibold">{profile.timeline || 'N/A'}</span></div>
          </div>
          
          <div className="mt-4">
            <span className="text-slate-500 block text-xs uppercase mb-1">Trade-In Info</span>
            <div className="bg-white p-2 rounded border border-slate-200 text-xs">
              <span className="font-bold">{profile.currentVehicle.year} {profile.currentVehicle.make} {profile.currentVehicle.model}</span>
              <span className="mx-2">|</span>
              <span>{profile.currentVehicle.mileage} miles</span>
              <span className="mx-2">|</span>
              <span>Est. Value: ${parseFloat(paymentParams.tradeInValue).toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Recommendations */}
        <div className="mb-6">
          <h3 className="text-lg font-bold text-slate-800 mb-3 border-b border-slate-200 pb-1">Top Vehicle Recommendations</h3>
          {recommendations.length === 0 ? (
            <p className="text-slate-500 italic">No recommendations generated in this session.</p>
          ) : (
            <div className="space-y-4">
              {recommendations.map((rec, i) => {
                const vehicle = getVehicle(rec.stockNumber);
                if (!vehicle) return null;
                const financials = calculateMonthlyPayment(vehicle, paymentParams);

                return (
                  <div key={rec.stockNumber} className="border border-slate-300 rounded overflow-hidden">
                    <div className="bg-slate-100 p-2 flex justify-between items-center border-b border-slate-200">
                      <span className="font-bold text-slate-900">#{i + 1} - {vehicle.year} {vehicle.make} {vehicle.model} {vehicle.trim}</span>
                      <span className="text-xs bg-white px-2 py-1 rounded border border-slate-300">Stock: {vehicle.stockNumber}</span>
                    </div>
                    <div className="p-3 grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Left: Vehicle Data */}
                      <div>
                        <div className="flex justify-between text-xs mb-1"><span>Price:</span> <span className="font-bold">${vehicle.price.toLocaleString()}</span></div>
                        <div className="flex justify-between text-xs mb-1"><span>Color:</span> <span>{vehicle.exteriorColor}</span></div>
                        <div className="flex justify-between text-xs mb-1"><span>Odometer:</span> <span>{vehicle.odometer.toLocaleString()}</span></div>
                        <div className="mt-2">
                           <p className="text-xs font-semibold text-slate-700">Why it fits:</p>
                           <p className="text-xs text-slate-600 italic">{rec.reasoning}</p>
                        </div>
                      </div>

                      {/* Right: Payment Estimate */}
                      <div className="bg-blue-50 p-2 rounded border border-blue-100">
                        <p className="text-xs font-bold text-blue-900 uppercase mb-1">Payment Estimate</p>
                        {financials ? (
                          <>
                            <div className="flex justify-between text-xs">
                              <span>Monthly:</span>
                              <span className="font-bold text-lg">${Math.round(financials.monthlyPayment).toLocaleString()}</span>
                            </div>
                            <div className="text-[10px] text-blue-700 mt-1">
                              {paymentParams.term} mo @ {financials.rate}% APR<br/>
                              ${parseFloat(paymentParams.downPayment).toLocaleString()} Down | Trade: ${parseFloat(paymentParams.tradeInValue).toLocaleString()}
                            </div>
                          </>
                        ) : (
                          <span className="text-xs text-red-500">Error calculating payment</span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer Disclaimer */}
        <div className="text-[10px] text-slate-400 border-t border-slate-200 pt-2 text-center">
          <p>
            *Quotes are valid for today only. Payments are estimates including PA Sales Tax (6%), Doc Fee (${DOC_FEE}), and Est. Tags (${TAGS_TITLE_FEES}). 
            Actual terms subject to credit approval. Trade-in value subject to physical inspection.
          </p>
        </div>

      </div>
    </div>
  );
};

export default ExportTab;
