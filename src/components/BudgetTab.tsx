import React, { useState } from 'react';
import { DollarSign, Plus, Trash2 } from 'lucide-react';
import { BudgetItem } from '../types';

interface BudgetTabProps {
  budgetItems: BudgetItem[];
  setBudgetItems: React.Dispatch<React.SetStateAction<BudgetItem[]>>;
  eventBudgetLimit: number;
}

export const BudgetTab: React.FC<BudgetTabProps> = ({ budgetItems, setBudgetItems, eventBudgetLimit }) => {
  const [newItemName, setNewItemName] = useState('');
  const [newItemCategory, setNewItemCategory] = useState('Venue');
  const [newItemCost, setNewItemCost] = useState('');

  const totalBudgetSpent = budgetItems.reduce((acc, item) => acc + item.cost, 0);

  const handleAddItem = () => {
    if (!newItemName.trim() || !newItemCost) return;
    const item: BudgetItem = {
      id: Date.now().toString(),
      name: newItemName,
      category: newItemCategory,
      cost: parseFloat(newItemCost) || 0,
    };
    setBudgetItems([...budgetItems, item]);
    setNewItemName('');
    setNewItemCost('');
  };

  return (
    <div className="bg-white border-2 border-black p-8 rounded-3xl neo-shadow-lg space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b-2 border-black">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-[#b7c6c2] border-2 border-black rounded-xl neo-shadow-sm">
            <DollarSign className="w-6 h-6 text-black" />
          </div>
          <div>
            <h3 className="text-2xl font-black">Smart Budget Calculator</h3>
            <p className="text-xs font-bold text-zinc-600">Track expenses and monitor category limits in real time.</p>
          </div>
        </div>
        <div className="bg-[#ffe17c] border-2 border-black px-5 py-3 rounded-2xl neo-shadow-sm text-right">
          <p className="text-xs font-black uppercase">Total Spent / Limit</p>
          <p className="text-xl font-black">${totalBudgetSpent.toLocaleString()} <span className="text-sm font-bold">/ ${eventBudgetLimit.toLocaleString()}</span></p>
        </div>
      </div>

      {/* Add Item Form */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 bg-zinc-50 p-4 rounded-2xl border-2 border-black">
        <div>
          <label htmlFor="expenseNameInput" className="text-xs font-black uppercase block mb-1">Expense Name</label>
          <input
            id="expenseNameInput"
            type="text"
            value={newItemName}
            onChange={(e) => setNewItemName(e.target.value)}
            placeholder="e.g. AV Production"
            className="w-full bg-white border-2 border-black rounded-xl p-2.5 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-black"
          />
        </div>
        <div>
          <label htmlFor="expenseCategorySelect" className="text-xs font-black uppercase block mb-1">Category</label>
          <select
            id="expenseCategorySelect"
            value={newItemCategory}
            onChange={(e) => setNewItemCategory(e.target.value)}
            className="w-full bg-white border-2 border-black rounded-xl p-2.5 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-black"
          >
            <option value="Venue">Venue</option>
            <option value="Food & Drink">Food & Drink</option>
            <option value="Equipment">Equipment</option>
            <option value="Media">Media</option>
            <option value="Decor">Decor</option>
            <option value="Miscellaneous">Miscellaneous</option>
          </select>
        </div>
        <div>
          <label htmlFor="expenseCostInput" className="text-xs font-black uppercase block mb-1">Cost ($)</label>
          <input
            id="expenseCostInput"
            type="number"
            value={newItemCost}
            onChange={(e) => setNewItemCost(e.target.value)}
            placeholder="0.00"
            className="w-full bg-white border-2 border-black rounded-xl p-2.5 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-black"
          />
        </div>
        <div className="flex items-end">
          <button
            onClick={handleAddItem}
            className="w-full bg-black text-white font-black py-3 rounded-xl text-sm neo-btn neo-shadow-sm flex items-center justify-center space-x-1 focus:outline-none focus:ring-2 focus:ring-black"
          >
            <Plus className="w-4 h-4" />
            <span>Add Expense</span>
          </button>
        </div>
      </div>

      {/* Items List */}
      <div className="space-y-3">
        {budgetItems.map((item) => (
          <div key={item.id} className="bg-white border-2 border-black p-4 rounded-2xl neo-shadow-sm flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="p-2 bg-[#ffe17c] border border-black rounded-lg">
                <DollarSign className="w-5 h-5 text-black" />
              </div>
              <div>
                <h4 className="font-black text-base">{item.name}</h4>
                <span className="text-xs font-bold bg-zinc-100 border border-zinc-300 px-2 py-0.5 rounded-md">
                  {item.category}
                </span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="font-black text-lg">${item.cost.toLocaleString()}</span>
              <button
                onClick={() => setBudgetItems(budgetItems.filter(b => b.id !== item.id))}
                className="p-2 text-red-600 hover:bg-red-50 rounded-lg border border-transparent hover:border-black transition-all focus:outline-none focus:ring-2 focus:ring-red-500"
                aria-label={`Delete ${item.name}`}
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
