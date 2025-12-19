import React, { useState } from 'react';
import DiscoveryTab from './components/DiscoveryTab';
import InventoryTab from './components/InventoryTab';
import RecommendationsTab from './components/RecommendationsTab';
import PitchTab from './components/PitchTab';
import DealSupportTab from './components/DealSupportTab';
import PaymentTab from './components/PaymentTab';
import ExportTab from './components/ExportTab';
import AskAiTab from './components/AskAiTab';
import VehicleDetailModal from './components/VehicleDetailModal';
import { CustomerProfile, Vehicle, Recommendation, PaymentParams } from './types';
import { INVENTORY as INITIAL_INVENTORY } from './constants';

// Initial empty state
const INITIAL_PROFILE: CustomerProfile = {
  name: '',
  email: '',
  phone: '',
  vehicleOfInterest: '',
  typePreference: 'Both',
  mustHaveFeatures: '',
  primaryUse: '',
  colorPreference: '',
  priorities: {
    safety: 3,
    comfort: 3,
    performance: 3,
    economics: 3,
    appearance: 3,
    dependability: 3
  },
  currentVehicle: {
    year: '',
    make: '',
    model: '',
    mileage: '',
    payment: '',
    status: 'Owned',
    likes: '',
    dislikes: ''
  },
  budgetRange: '',
  timeline: ''
};

const INITIAL_PAYMENT_PARAMS: PaymentParams = {
  creditTier: 'Good',
  downPayment: '2000',
  tradeInValue: '0',
  term: 60
};

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [customerProfile, setCustomerProfile] = useState<CustomerProfile>(INITIAL_PROFILE);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [paymentParams, setPaymentParams] = useState<PaymentParams>(INITIAL_PAYMENT_PARAMS);
  const [inventory, setInventory] = useState<Vehicle[]>(INITIAL_INVENTORY);
  
  // State for the modal
  const [viewingVehicle, setViewingVehicle] = useState<Vehicle | null>(null);

  const TABS = [
    { name: 'Customer Discovery', icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' },
    { name: 'Inventory Explorer', icon: 'M4 6h16M4 10h16M4 14h16M4 18h16' },
    { name: 'Smart Match AI', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
    { name: 'Ask Expert', icon: 'M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z' },
    { name: 'Payment Calculator', icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
    { name: 'Sales Pitch', icon: 'M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z' },
    { name: 'Deal Support', icon: 'M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636' },
    { name: 'Export', icon: 'M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4' }
  ];

  const handleVehicleSelect = (v: Vehicle) => {
    setSelectedVehicle(v);
    setActiveTab(5); // Jump to Pitch tab (index 5)
  };

  const handleViewDetails = (v: Vehicle) => {
    setViewingVehicle(v);
  };

  const handleAddVehicle = (v: Vehicle) => {
    setInventory(prev => [v, ...prev]);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      {/* Header */}
      <header className="bg-slate-900 text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
             {/* Logo Placeholder */}
             <div className="bg-blue-600 w-8 h-8 rounded flex items-center justify-center font-bold text-lg">LB</div>
             <div>
                <h1 className="text-xl font-bold tracking-tight">L.B. Smith</h1>
                <p className="text-xs text-slate-400 font-medium tracking-widest uppercase">Sales Assistant AI</p>
             </div>
          </div>
          
          <div className="text-sm font-medium text-slate-300">
             {selectedVehicle ? (
               <div className="flex items-center gap-2 bg-slate-800 px-3 py-1 rounded-full border border-slate-700">
                 <span className="w-2 h-2 rounded-full bg-green-500"></span>
                 Active Vehicle: {selectedVehicle.stockNumber}
               </div>
             ) : (
               <span className="opacity-50">No vehicle selected</span>
             )}
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="bg-white shadow border-b border-slate-200 overflow-x-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="-mb-px flex space-x-8">
            {TABS.map((tab, idx) => (
              <button
                key={tab.name}
                onClick={() => setActiveTab(idx)}
                className={`
                  group inline-flex items-center py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-colors
                  ${activeTab === idx 
                    ? 'border-blue-600 text-blue-600' 
                    : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'}
                `}
              >
                <svg className={`
                  -ml-0.5 mr-2 h-5 w-5
                  ${activeTab === idx ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-500'}
                `} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={tab.icon} />
                </svg>
                {tab.name}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Content Area */}
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {activeTab === 0 && (
          <DiscoveryTab 
            profile={customerProfile} 
            setProfile={setCustomerProfile} 
            onComplete={() => setActiveTab(2)}
          />
        )}
        {activeTab === 1 && (
          <InventoryTab 
            inventory={inventory}
            onSelectVehicle={handleVehicleSelect} 
            onViewDetails={handleViewDetails}
            onAddVehicle={handleAddVehicle}
          />
        )}
        {activeTab === 2 && (
          <RecommendationsTab 
            profile={customerProfile} 
            inventory={inventory}
            onSelectVehicle={handleVehicleSelect} 
            recommendations={recommendations}
            setRecommendations={setRecommendations}
            onViewDetails={handleViewDetails}
          />
        )}
        {activeTab === 3 && (
          <AskAiTab profile={customerProfile} inventory={inventory} />
        )}
        {activeTab === 4 && (
          <PaymentTab 
            recommendations={recommendations} 
            paymentParams={paymentParams}
            setPaymentParams={setPaymentParams}
            inventory={inventory}
          />
        )}
        {activeTab === 5 && (
          <PitchTab profile={customerProfile} selectedVehicle={selectedVehicle} />
        )}
        {activeTab === 6 && (
          <DealSupportTab profile={customerProfile} />
        )}
         {activeTab === 7 && (
          <ExportTab 
            profile={customerProfile} 
            recommendations={recommendations}
            paymentParams={paymentParams}
            inventory={inventory}
          />
        )}
      </main>

      {/* Detail Modal */}
      {viewingVehicle && (
        <VehicleDetailModal 
          vehicle={viewingVehicle} 
          onClose={() => setViewingVehicle(null)} 
        />
      )}

    </div>
  );
};

export default App;
