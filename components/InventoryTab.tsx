import React, { useState, useMemo } from 'react';
import { Vehicle } from '../types';

interface InventoryTabProps {
  inventory: Vehicle[];
  onSelectVehicle: (v: Vehicle) => void;
  onViewDetails: (v: Vehicle) => void;
  onAddVehicle: (v: Vehicle) => void;
}

const InventoryTab: React.FC<InventoryTabProps> = ({ inventory, onSelectVehicle, onViewDetails, onAddVehicle }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<'All' | 'New' | 'Used'>('All');
  const [makeFilter, setMakeFilter] = useState('All');
  const [showAddModal, setShowAddModal] = useState(false);

  // Form State
  const [newVehicle, setNewVehicle] = useState<Partial<Vehicle>>({
    type: 'Used',
    year: new Date().getFullYear(),
    make: '',
    model: '',
    trim: '',
    price: 0,
    odometer: 0,
    exteriorColor: '',
    drivetrain: 'AWD',
    stockNumber: '',
    vin: '',
    vehicleStr: ''
  });

  const makes = useMemo(() => Array.from(new Set(inventory.map(v => v.make))).sort(), [inventory]);

  const filteredInventory = useMemo(() => {
    return inventory.filter(v => {
      const matchesSearch = 
        v.vehicleStr.toLowerCase().includes(searchTerm.toLowerCase()) || 
        v.stockNumber.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = typeFilter === 'All' || v.type === typeFilter;
      const matchesMake = makeFilter === 'All' || v.make === makeFilter;
      
      return matchesSearch && matchesType && matchesMake;
    });
  }, [searchTerm, typeFilter, makeFilter, inventory]);

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newVehicle.year || !newVehicle.make || !newVehicle.model) return;

    const vehicle: Vehicle = {
        ...newVehicle as Vehicle,
        vehicleStr: `${newVehicle.year} ${newVehicle.make} ${newVehicle.model} ${newVehicle.trim}`,
        ageMonths: 0,
        // Ensure defaults
        stockNumber: newVehicle.stockNumber || `M-${Math.floor(Math.random()*10000)}`,
        price: Number(newVehicle.price) || 0,
        odometer: Number(newVehicle.odometer) || 0
    };
    onAddVehicle(vehicle);
    setShowAddModal(false);
    // Reset form
    setNewVehicle({
        type: 'Used',
        year: new Date().getFullYear(),
        make: '',
        model: '',
        trim: '',
        price: 0,
        odometer: 0,
        exteriorColor: '',
        drivetrain: 'AWD',
        stockNumber: '',
        vin: ''
    });
  };

  const handleInputChange = (field: keyof Vehicle, value: any) => {
    setNewVehicle(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="h-full flex flex-col relative">
      {/* Controls */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200 mb-6 flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-grow w-full md:w-auto">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
             <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            placeholder="Search by model, stock#, color..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <select 
          className="block w-full md:w-32 pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value as any)}
        >
          <option value="All">All Types</option>
          <option value="New">New</option>
          <option value="Used">Used</option>
        </select>

        <select 
          className="block w-full md:w-32 pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
          value={makeFilter}
          onChange={(e) => setMakeFilter(e.target.value)}
        >
          <option value="All">All Makes</option>
          {makes.map(m => <option key={m} value={m}>{m}</option>)}
        </select>

        <button
          onClick={() => setShowAddModal(true)}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md font-medium text-sm flex items-center gap-2 whitespace-nowrap"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
          Add Vehicle
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-20">
        {filteredInventory.length === 0 ? (
          <div className="col-span-full text-center py-20 text-slate-500">
            No vehicles found matching your criteria.
          </div>
        ) : (
          filteredInventory.map(vehicle => (
            <div key={vehicle.stockNumber} className="bg-white border border-slate-200 rounded-lg shadow-sm hover:shadow-md transition-shadow flex flex-col">
              <div className="h-32 bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center text-slate-400 font-light rounded-t-lg relative overflow-hidden">
                <span className="text-3xl relative z-10">L.B. Smith</span>
                <div className="absolute inset-0 bg-slate-50 opacity-50"></div>
              </div>
              <div className="p-4 flex-grow">
                <div className="flex justify-between items-start mb-2">
                  <span className={`px-2 py-0.5 text-xs font-bold uppercase rounded ${vehicle.type === 'New' ? 'bg-green-100 text-green-800' : 'bg-slate-100 text-slate-800'}`}>
                    {vehicle.type}
                  </span>
                  <span className="text-xs text-slate-500 font-mono">#{vehicle.stockNumber}</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 leading-tight mb-1 truncate" title={vehicle.vehicleStr}>{vehicle.year} {vehicle.make} {vehicle.model}</h3>
                <p className="text-sm text-slate-600 mb-3">{vehicle.trim}</p>
                
                <div className="space-y-1 text-sm text-slate-700">
                  <div className="flex justify-between">
                    <span>Price:</span>
                    <span className="font-bold text-blue-700">${vehicle.price.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Mileage:</span>
                    <span>{vehicle.odometer.toLocaleString()}</span>
                  </div>
                   <div className="flex justify-between">
                    <span>Color:</span>
                    <span className="truncate max-w-[120px]" title={vehicle.exteriorColor}>{vehicle.exteriorColor}</span>
                  </div>
                </div>
              </div>
              <div className="p-4 border-t border-slate-100 bg-slate-50 rounded-b-lg flex gap-2">
                <button 
                  onClick={() => onViewDetails(vehicle)}
                  className="flex-1 bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 font-medium py-2 rounded transition-colors text-sm"
                >
                  Expert Details
                </button>
                <button 
                  onClick={() => onSelectVehicle(vehicle)}
                  className="flex-1 bg-slate-900 text-white hover:bg-slate-800 font-medium py-2 rounded transition-colors text-sm"
                >
                  Create Pitch
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add Vehicle Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
          <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" onClick={() => setShowAddModal(false)}></div>
            <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
            
            <div className="relative inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg w-full">
              <form onSubmit={handleAddSubmit}>
                <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                  <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4" id="modal-title">Add New Vehicle to Inventory</h3>
                  <div className="grid grid-cols-2 gap-4">
                     <div>
                       <label className="block text-sm font-medium text-gray-700">Stock Number</label>
                       <input type="text" required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 sm:text-sm"
                         value={newVehicle.stockNumber} onChange={e => handleInputChange('stockNumber', e.target.value)} />
                     </div>
                     <div>
                       <label className="block text-sm font-medium text-gray-700">Type</label>
                       <select className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 sm:text-sm"
                         value={newVehicle.type} onChange={e => handleInputChange('type', e.target.value)}>
                         <option value="Used">Used</option>
                         <option value="New">New</option>
                       </select>
                     </div>
                     <div>
                       <label className="block text-sm font-medium text-gray-700">Year</label>
                       <input type="number" required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 sm:text-sm"
                         value={newVehicle.year} onChange={e => handleInputChange('year', parseInt(e.target.value))} />
                     </div>
                     <div>
                       <label className="block text-sm font-medium text-gray-700">Make</label>
                       <input type="text" required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 sm:text-sm"
                         value={newVehicle.make} onChange={e => handleInputChange('make', e.target.value)} />
                     </div>
                     <div>
                       <label className="block text-sm font-medium text-gray-700">Model</label>
                       <input type="text" required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 sm:text-sm"
                         value={newVehicle.model} onChange={e => handleInputChange('model', e.target.value)} />
                     </div>
                     <div>
                       <label className="block text-sm font-medium text-gray-700">Trim</label>
                       <input type="text" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 sm:text-sm"
                         value={newVehicle.trim} onChange={e => handleInputChange('trim', e.target.value)} />
                     </div>
                     <div>
                       <label className="block text-sm font-medium text-gray-700">Price ($)</label>
                       <input type="number" required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 sm:text-sm"
                         value={newVehicle.price} onChange={e => handleInputChange('price', parseInt(e.target.value))} />
                     </div>
                     <div>
                       <label className="block text-sm font-medium text-gray-700">Mileage</label>
                       <input type="number" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 sm:text-sm"
                         value={newVehicle.odometer} onChange={e => handleInputChange('odometer', parseInt(e.target.value))} />
                     </div>
                     <div className="col-span-2">
                       <label className="block text-sm font-medium text-gray-700">Color</label>
                       <input type="text" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 sm:text-sm"
                         value={newVehicle.exteriorColor} onChange={e => handleInputChange('exteriorColor', e.target.value)} />
                     </div>
                  </div>
                </div>
                <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                  <button type="submit" className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-blue-600 text-base font-medium text-white hover:bg-blue-700 focus:outline-none sm:ml-3 sm:w-auto sm:text-sm">
                    Save Vehicle
                  </button>
                  <button type="button" onClick={() => setShowAddModal(false)} className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm">
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InventoryTab;
