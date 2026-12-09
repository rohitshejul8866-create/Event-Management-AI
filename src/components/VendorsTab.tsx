import React, { useState } from 'react';
import { Users, Plus, Trash2, Phone, Mail } from 'lucide-react';
import { VendorItem } from '../types';

interface VendorsTabProps {
  vendors: VendorItem[];
  setVendors: React.Dispatch<React.SetStateAction<VendorItem[]>>;
}

export const VendorsTab: React.FC<VendorsTabProps> = ({ vendors, setVendors }) => {
  const [newVendorName, setNewVendorName] = useState('');
  const [newVendorRole, setNewVendorRole] = useState('');
  const [newVendorPhone, setNewVendorPhone] = useState('');
  const [newVendorEmail, setNewVendorEmail] = useState('');

  const handleAddVendor = () => {
    if (!newVendorName.trim() || !newVendorRole.trim()) return;
    const v: VendorItem = {
      id: Date.now().toString(),
      name: newVendorName,
      role: newVendorRole,
      phone: newVendorPhone || 'N/A',
      email: newVendorEmail || 'N/A',
      status: 'Pending',
    };
    setVendors([...vendors, v]);
    setNewVendorName('');
    setNewVendorRole('');
    setNewVendorPhone('');
    setNewVendorEmail('');
  };

  return (
    <div className="bg-white border-2 border-black p-8 rounded-3xl neo-shadow-lg space-y-6">
      <div className="flex items-center space-x-3 pb-6 border-b-2 border-black">
        <div className="p-3 bg-[#ffe17c] border-2 border-black rounded-xl neo-shadow-sm">
          <Users className="w-6 h-6 text-black" />
        </div>
        <div>
          <h3 className="text-2xl font-black">Vendor Directory CRM</h3>
          <p className="text-xs font-bold text-zinc-600">Coordinate caterers, AV production, and venue partners.</p>
        </div>
      </div>

      {/* Add Vendor Form */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 bg-zinc-50 p-4 rounded-2xl border-2 border-black">
        <label htmlFor="vendorNameInput" className="sr-only">Vendor Name</label>
        <input
          id="vendorNameInput"
          type="text"
          value={newVendorName}
          onChange={(e) => setNewVendorName(e.target.value)}
          placeholder="Vendor Name"
          className="w-full bg-white border-2 border-black rounded-xl p-2.5 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-black"
        />
        <label htmlFor="vendorRoleInput" className="sr-only">Vendor Role</label>
        <input
          id="vendorRoleInput"
          type="text"
          value={newVendorRole}
          onChange={(e) => setNewVendorRole(e.target.value)}
          placeholder="Role (e.g. Caterer)"
          className="w-full bg-white border-2 border-black rounded-xl p-2.5 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-black"
        />
        <label htmlFor="vendorPhoneInput" className="sr-only">Vendor Phone</label>
        <input
          id="vendorPhoneInput"
          type="text"
          value={newVendorPhone}
          onChange={(e) => setNewVendorPhone(e.target.value)}
          placeholder="Phone"
          className="w-full bg-white border-2 border-black rounded-xl p-2.5 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-black"
        />
        <label htmlFor="vendorEmailInput" className="sr-only">Vendor Email</label>
        <input
          id="vendorEmailInput"
          type="text"
          value={newVendorEmail}
          onChange={(e) => setNewVendorEmail(e.target.value)}
          placeholder="Email"
          className="w-full bg-white border-2 border-black rounded-xl p-2.5 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-black"
        />
        <button
          onClick={handleAddVendor}
          className="w-full bg-black text-white font-black py-2.5 px-4 rounded-xl text-sm neo-btn neo-shadow-sm flex items-center justify-center space-x-1 focus:outline-none focus:ring-2 focus:ring-black"
        >
          <Plus className="w-4 h-4" />
          <span>Add Vendor</span>
        </button>
      </div>

      {/* Vendors List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {vendors.map((vendor) => (
          <div key={vendor.id} className="bg-white border-2 border-black p-6 rounded-2xl neo-shadow-sm space-y-3 relative">
            <div className="flex items-center justify-between">
              <h4 className="font-black text-lg">{vendor.name}</h4>
              <span className="bg-[#ffe17c] border border-black text-xs font-black px-2.5 py-0.5 rounded-full">
                {vendor.status}
              </span>
            </div>
            <p className="text-xs font-bold text-zinc-600">{vendor.role}</p>
            <div className="text-xs font-medium space-y-1 pt-2 border-t border-zinc-200">
              <p className="flex items-center space-x-2">
                <Phone className="w-3.5 h-3.5 text-black" />
                <span>{vendor.phone}</span>
              </p>
              <p className="flex items-center space-x-2">
                <Mail className="w-3.5 h-3.5 text-black" />
                <span>{vendor.email}</span>
              </p>
            </div>
            <button
              onClick={() => setVendors(vendors.filter(v => v.id !== vendor.id))}
              className="absolute top-4 right-14 text-red-600 hover:text-black transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 rounded p-1"
              aria-label={`Delete vendor ${vendor.name}`}
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
