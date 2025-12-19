import React, { useEffect, useState } from 'react';
import { Vehicle } from '../types';
import { getVehicleExpertDetails } from '../services/geminiService';
import ReactMarkdown from 'react-markdown';

interface VehicleDetailModalProps {
  vehicle: Vehicle | null;
  onClose: () => void;
}

const VehicleDetailModal: React.FC<VehicleDetailModalProps> = ({ vehicle, onClose }) => {
  const [expertDetails, setExpertDetails] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (vehicle) {
      setLoading(true);
      setExpertDetails('');
      getVehicleExpertDetails(vehicle)
        .then(setExpertDetails)
        .finally(() => setLoading(false));
    }
  }, [vehicle]);

  if (!vehicle) return null;

  return (
    <div className="fixed inset-0 z-[100] overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        
        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" aria-hidden="true" onClick={onClose}></div>

        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

        <div className="relative inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-2xl w-full">
          <div className="bg-slate-900 px-4 py-5 sm:px-6 flex justify-between items-center">
            <div>
              <h3 className="text-lg leading-6 font-medium text-white" id="modal-title">
                Expert Insight
              </h3>
              <p className="mt-1 max-w-2xl text-sm text-slate-300">
                {vehicle.vehicleStr}
              </p>
            </div>
            <button onClick={onClose} className="text-slate-400 hover:text-white">
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
          </div>
          
          <div className="px-4 py-5 sm:p-6">
             {/* Basic Specs Grid */}
             <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 bg-slate-50 p-4 rounded-lg border border-slate-200">
                <div>
                   <span className="block text-xs text-slate-500 uppercase">Stock #</span>
                   <span className="font-bold text-slate-900">{vehicle.stockNumber}</span>
                </div>
                <div>
                   <span className="block text-xs text-slate-500 uppercase">Odometer</span>
                   <span className="font-bold text-slate-900">{vehicle.odometer.toLocaleString()}</span>
                </div>
                <div>
                   <span className="block text-xs text-slate-500 uppercase">Price</span>
                   <span className="font-bold text-blue-700">${vehicle.price.toLocaleString()}</span>
                </div>
                <div>
                   <span className="block text-xs text-slate-500 uppercase">Drivetrain</span>
                   <span className="font-bold text-slate-900">{vehicle.drivetrain}</span>
                </div>
             </div>

             {/* AI Expert Content */}
             <div className="prose prose-sm prose-slate max-w-none">
                {loading ? (
                   <div className="space-y-4 animate-pulse py-8">
                     <div className="h-4 bg-slate-200 rounded w-3/4"></div>
                     <div className="h-4 bg-slate-200 rounded w-full"></div>
                     <div className="h-4 bg-slate-200 rounded w-5/6"></div>
                     <div className="text-center text-slate-500 mt-4">Consulting product database...</div>
                   </div>
                ) : (
                   <ReactMarkdown>{expertDetails}</ReactMarkdown>
                )}
             </div>
          </div>

          <div className="bg-slate-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
            <button 
              type="button" 
              className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-blue-600 text-base font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:ml-3 sm:w-auto sm:text-sm"
              onClick={onClose}
            >
              Close Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VehicleDetailModal;
