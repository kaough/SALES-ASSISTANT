import React, { useState, useMemo } from 'react';
import { Recommendation, PaymentParams, CreditTier, Vehicle } from '../types';
import { calculateMonthlyPayment, RATES, DOC_FEE, TAGS_TITLE_FEES } from '../utils';

interface PaymentTabProps {
  recommendations: Recommendation[];
  paymentParams: PaymentParams;
  setPaymentParams: React.Dispatch<React.SetStateAction<PaymentParams>>;
  inventory: Vehicle[];
}

const PaymentTab: React.FC<PaymentTabProps> = ({ recommendations, paymentParams, setPaymentParams, inventory }) => {
  const { creditTier, downPayment, tradeInValue, term } = paymentParams;
  const [selectedInventoryId, setSelectedInventoryId] = useState<string>('');
  
  // Combine Recommendations with a manually selected vehicle
  const getVehicle = (stockNumber: string) => inventory.find(v => v.stockNumber === stockNumber);

  const manualVehicle = useMemo(() => {
    return selectedInventoryId ? getVehicle(selectedInventoryId) : null;
  }, [selectedInventoryId, inventory]);

  const handleParamChange = (field: keyof PaymentParams, value: any) => {
    setPaymentParams(prev => ({ ...prev, [field]: value }));
  };

  // Helper to render a deal card
  const renderDealCard = (vehicle: Vehicle, isRecommendation: boolean, index: number = 0) => {
    const financials = calculateMonthlyPayment(vehicle, paymentParams);
    if (!financials) return null;

    return (
      <div key={vehicle.stockNumber} className={`bg-white rounded-xl shadow-lg border overflow-hidden flex flex-col relative ${isRecommendation ? 'border-slate-200' : 'border-blue-300 ring-2 ring-blue-100'}`}>
        {isRecommendation ? (
          <div className="absolute top-0 right-0 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
            Rank #{index + 1}
          </div>
        ) : (
          <div className="absolute top-0 right-0 bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
            Manual Selection
          </div>
        )}
        
        <div className="p-6 bg-slate-50 border-b border-slate-100 text-center">
          <h3 className="font-bold text-lg text-slate-900 truncate" title={vehicle.vehicleStr}>
            {vehicle.year} {vehicle.model}
          </h3>
          <p className="text-sm text-slate-600">{vehicle.trim}</p>
          <div className="mt-4">
            <span className="text-4xl font-extrabold text-slate-900">${Math.round(financials.monthlyPayment).toLocaleString()}</span>
            <span className="text-slate-500 font-medium">/mo</span>
          </div>
          <div className="text-xs text-slate-400 mt-1">
            for {term} months @ {financials.rate}% APR
          </div>
        </div>

        <div className="p-6 space-y-3 text-sm">
          <div className="flex justify-between items-center text-slate-600">
              <span>Vehicle Price</span>
              <span className="font-medium">${vehicle.price.toLocaleString()}</span>
          </div>
          <div className="flex justify-between items-center text-slate-600">
              <span>PA Sales Tax (6%)</span>
              <span className="font-medium text-red-600">+ ${financials.tax.toFixed(2)}</span>
          </div>
          <div className="flex justify-between items-center text-slate-600">
              <span>Doc Fee & Tags</span>
              <span className="font-medium text-red-600">+ ${(DOC_FEE + TAGS_TITLE_FEES).toLocaleString()}</span>
          </div>
          <div className="border-t border-slate-100 my-2"></div>
          <div className="flex justify-between items-center text-slate-800 font-semibold">
              <span>Total Cost</span>
              <span>${financials.totalCost.toLocaleString()}</span>
          </div>
          <div className="flex justify-between items-center text-green-700">
              <span>Down Pmt & Trade</span>
              <span>- ${(parseFloat(downPayment) + parseFloat(tradeInValue)).toLocaleString()}</span>
          </div>
          <div className="bg-slate-100 p-2 rounded flex justify-between items-center font-bold text-slate-900 mt-2">
              <span>Amount Financed</span>
              <span>${financials.principal.toLocaleString()}</span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto pb-20">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900">Pennsylvania Payment Calculator</h2>
        <p className="text-slate-600">Estimates include 6% PA Sales Tax, ${DOC_FEE} Doc Fee, and ~$300 Tags/Title.</p>
      </div>

      {/* Input Section */}
      <div className="bg-white rounded-lg shadow border border-slate-200 p-6 mb-8">
        <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wide mb-4">Deal Parameters</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Credit Tier</label>
            <select 
              value={creditTier} 
              onChange={(e) => handleParamChange('creditTier', e.target.value as CreditTier)}
              className="w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 py-2"
            >
              <option value="Excellent">Excellent (720+)</option>
              <option value="Good">Good (660-719)</option>
              <option value="Fair">Fair (620-659)</option>
              <option value="Poor">Poor (&lt; 620)</option>
            </select>
            <p className="text-xs text-slate-500 mt-1">Est. Rate: {RATES[creditTier].New}% New / {RATES[creditTier].Used}% Used</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Down Payment ($)</label>
            <input 
              type="number" 
              value={downPayment}
              onChange={(e) => handleParamChange('downPayment', e.target.value)}
              className="w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 py-2 px-3"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Trade-In Value ($)</label>
            <input 
              type="number" 
              value={tradeInValue}
              onChange={(e) => handleParamChange('tradeInValue', e.target.value)}
              className="w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 py-2 px-3"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Loan Term (Months)</label>
            <select 
              value={term} 
              onChange={(e) => handleParamChange('term', Number(e.target.value))}
              className="w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 py-2"
            >
              <option value="36">36 Months</option>
              <option value="48">48 Months</option>
              <option value="60">60 Months</option>
              <option value="72">72 Months</option>
              <option value="84">84 Months</option>
            </select>
          </div>
        </div>

        {/* Manual Inventory Selector */}
        <div className="mt-6 pt-6 border-t border-slate-100">
           <label className="block text-sm font-bold text-slate-700 mb-2">Check Price on Any Inventory Vehicle</label>
           <select 
             className="w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 py-2"
             value={selectedInventoryId}
             onChange={(e) => setSelectedInventoryId(e.target.value)}
           >
             <option value="">-- Select a vehicle to add to comparison --</option>
             {inventory.map(v => (
               <option key={v.stockNumber} value={v.stockNumber}>
                 {v.stockNumber} - {v.vehicleStr} (${v.price.toLocaleString()})
               </option>
             ))}
           </select>
        </div>
      </div>

      {/* Comparison Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Render Manual Selection First if exists */}
        {manualVehicle && renderDealCard(manualVehicle, false)}

        {/* Render Recommendations */}
        {recommendations.map((rec, idx) => {
          const vehicle = getVehicle(rec.stockNumber);
          if (!vehicle) return null;
          return renderDealCard(vehicle, true, idx);
        })}
      </div>

      {recommendations.length === 0 && !manualVehicle && (
         <div className="text-center py-12 text-slate-500">
            No vehicles selected. Select a vehicle from the dropdown above or generate recommendations in the Smart Match tab.
         </div>
      )}
      
      <p className="text-center text-xs text-slate-400 mt-8 max-w-2xl mx-auto">
        *Disclaimer: All payments are estimates based on provided credit tier and standard PA fees. 
        Actual interest rates and fees may vary based on lender approval and final deal structure. 
        Doc fee used: ${DOC_FEE}. Tags estimate: ${TAGS_TITLE_FEES}.
      </p>
    </div>
  );
};

export default PaymentTab;
