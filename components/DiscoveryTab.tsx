import React from 'react';
import { CustomerProfile } from '../types';

interface DiscoveryTabProps {
  profile: CustomerProfile;
  setProfile: React.Dispatch<React.SetStateAction<CustomerProfile>>;
  onComplete: () => void;
}

const DiscoveryTab: React.FC<DiscoveryTabProps> = ({ profile, setProfile, onComplete }) => {
  
  const handleChange = (field: keyof CustomerProfile, value: any) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  const handlePriorityChange = (key: keyof CustomerProfile['priorities'], val: number) => {
    setProfile(prev => ({
      ...prev,
      priorities: { ...prev.priorities, [key]: val }
    }));
  };

  const handleCurrentVehicleChange = (field: keyof CustomerProfile['currentVehicle'], value: string) => {
    setProfile(prev => ({
      ...prev,
      currentVehicle: { ...prev.currentVehicle, [field]: value }
    }));
  };

  return (
    <div className="max-w-4xl mx-auto pb-20">
      <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
        <div className="bg-slate-900 text-white px-6 py-4 flex justify-between items-center">
          <h2 className="text-xl font-semibold">Customer Discovery Questionnaire</h2>
          <span className="text-sm text-slate-300">Confidential</span>
        </div>
        
        <div className="p-6 space-y-8">

          {/* Section 0: Contact Info */}
          <section>
            <h3 className="text-lg font-bold text-slate-800 mb-4 border-b pb-2">Customer Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700">Full Name</label>
                <input 
                  type="text" 
                  className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
                  placeholder="John Doe"
                  value={profile.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Email Address</label>
                <input 
                  type="email" 
                  className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
                  placeholder="john@example.com"
                  value={profile.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Phone Number</label>
                <input 
                  type="tel" 
                  className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
                  placeholder="(555) 123-4567"
                  value={profile.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                />
              </div>
            </div>
          </section>
          
          {/* Section 1: Interest */}
          <section>
            <h3 className="text-lg font-bold text-slate-800 mb-4 border-b pb-2">Vehicle of Interest</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700">Vehicle of Interest</label>
                <input 
                  type="text" 
                  className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
                  placeholder="e.g. Ford Explorer, Lincoln Navigator"
                  value={profile.vehicleOfInterest}
                  onChange={(e) => handleChange('vehicleOfInterest', e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">New or Used?</label>
                <select 
                  className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
                  value={profile.typePreference}
                  onChange={(e) => handleChange('typePreference', e.target.value)}
                >
                  <option value="Both">Open to Both</option>
                  <option value="New">New Only</option>
                  <option value="Used">Used Only</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-slate-700">Must-Have Features</label>
                <input 
                  type="text" 
                  className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
                  placeholder="e.g. Sunroof, Leather, 3rd Row, Tow Package"
                  value={profile.mustHaveFeatures}
                  onChange={(e) => handleChange('mustHaveFeatures', e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Primary Use</label>
                <input 
                  type="text" 
                  className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
                  placeholder="e.g. Family Hauler, Commuter, Work Truck"
                  value={profile.primaryUse}
                  onChange={(e) => handleChange('primaryUse', e.target.value)}
                />
              </div>
               <div>
                <label className="block text-sm font-medium text-slate-700">Color Preference</label>
                <input 
                  type="text" 
                  className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
                  placeholder="e.g. Black, White, Blue"
                  value={profile.colorPreference}
                  onChange={(e) => handleChange('colorPreference', e.target.value)}
                />
              </div>
            </div>
          </section>

          {/* Section 2: Priorities */}
          <section>
            <h3 className="text-lg font-bold text-slate-800 mb-4 border-b pb-2">Priorities (1-5 Scale)</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {Object.keys(profile.priorities).map((key) => (
                <div key={key}>
                  <label className="block text-sm font-medium text-slate-700 capitalize mb-1">{key}</label>
                  <input 
                    type="range" 
                    min="1" 
                    max="5" 
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                    value={profile.priorities[key as keyof typeof profile.priorities]}
                    onChange={(e) => handlePriorityChange(key as any, parseInt(e.target.value))}
                  />
                  <div className="flex justify-between text-xs text-slate-500 mt-1">
                    <span>Low</span>
                    <span>High</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Section 3: Current Vehicle */}
          <section>
            <h3 className="text-lg font-bold text-slate-800 mb-4 border-b pb-2">Current Vehicle (Trade-In)</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                 <label className="block text-sm font-medium text-slate-700">Year</label>
                 <input type="text" className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2" 
                   value={profile.currentVehicle.year} onChange={(e) => handleCurrentVehicleChange('year', e.target.value)} />
              </div>
              <div>
                 <label className="block text-sm font-medium text-slate-700">Make</label>
                 <input type="text" className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2" 
                   value={profile.currentVehicle.make} onChange={(e) => handleCurrentVehicleChange('make', e.target.value)} />
              </div>
              <div>
                 <label className="block text-sm font-medium text-slate-700">Model</label>
                 <input type="text" className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2" 
                   value={profile.currentVehicle.model} onChange={(e) => handleCurrentVehicleChange('model', e.target.value)} />
              </div>
              <div>
                 <label className="block text-sm font-medium text-slate-700">Mileage</label>
                 <input type="text" className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2" 
                   value={profile.currentVehicle.mileage} onChange={(e) => handleCurrentVehicleChange('mileage', e.target.value)} />
              </div>
              <div>
                 <label className="block text-sm font-medium text-slate-700">Current Payment</label>
                 <input type="text" className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2" 
                   value={profile.currentVehicle.payment} onChange={(e) => handleCurrentVehicleChange('payment', e.target.value)} />
              </div>
               <div>
                 <label className="block text-sm font-medium text-slate-700">Likes</label>
                 <input type="text" className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2" 
                   placeholder="e.g. Reliable, good MPG"
                   value={profile.currentVehicle.likes} onChange={(e) => handleCurrentVehicleChange('likes', e.target.value)} />
              </div>
              <div className="md:col-span-3">
                 <label className="block text-sm font-medium text-slate-700">Dislikes (Pain Points)</label>
                 <textarea className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2" rows={2}
                   placeholder="e.g. Too small, bad in snow, outdated tech, expensive repairs"
                   value={profile.currentVehicle.dislikes} onChange={(e) => handleCurrentVehicleChange('dislikes', e.target.value)} />
              </div>
            </div>
          </section>

          {/* Section 4: Budget & Timeline */}
          <section>
             <h3 className="text-lg font-bold text-slate-800 mb-4 border-b pb-2">Budget & Timeline</h3>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                   <label className="block text-sm font-medium text-slate-700">Budget Comfort Range</label>
                   <input type="text" className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2" 
                     placeholder="$400-500/mo or $30k-35k total"
                     value={profile.budgetRange} onChange={(e) => handleChange('budgetRange', e.target.value)} />
                </div>
                <div>
                   <label className="block text-sm font-medium text-slate-700">Timeline to Buy</label>
                   <input type="text" className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2" 
                     placeholder="e.g. Today, This Week, Next Month"
                     value={profile.timeline} onChange={(e) => handleChange('timeline', e.target.value)} />
                </div>
             </div>
          </section>

          <div className="pt-4 flex justify-end">
            <button 
              onClick={onComplete}
              className="bg-blue-700 hover:bg-blue-800 text-white font-bold py-3 px-8 rounded-lg shadow-md transition-all flex items-center gap-2"
            >
              <span>Save & See Top 3 Matches</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiscoveryTab;
