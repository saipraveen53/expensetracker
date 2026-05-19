 
import React, { useState } from 'react';
import { useExpense } from '../context/ExpenseContext';
import { PlusCircle, DollarSign, Tag, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

const categories = ['Food', 'Travel', 'Shopping', 'Bills', 'Entertainment', 'Health', 'Other'];
const types = ['expense', 'income'];

const AddTransaction = () => {
  const { addTransaction } = useExpense();
  const [formData, setFormData] = useState({
    type: 'expense',
    category: 'Food',
    amount: '',
    note: ''
  });
  const [isOpen, setIsOpen] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.amount && parseFloat(formData.amount) > 0) {
      addTransaction({
        ...formData,
        amount: parseFloat(formData.amount)
      });
      setFormData({ ...formData, amount: '', note: '' });
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="glass-card p-6"
    >
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-white">Add Transaction</h2>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-white/60 hover:text-white"
        >
          <PlusCircle size={24} className={isOpen ? 'rotate-45' : ''} />
        </button>
      </div>

      {isOpen && (
        <motion.form
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          <div className="flex gap-2">
            {types.map(type => (
              <button
                key={type}
                type="button"
                onClick={() => setFormData({ ...formData, type })}
                className={`flex-1 py-2 rounded-lg font-medium transition-all ${
                  formData.type === type
                    ? type === 'expense'
                      ? 'bg-red-500/20 border border-red-500 text-red-400'
                      : 'bg-green-500/20 border border-green-500 text-green-400'
                    : 'bg-white/5 text-white/40'
                }`}
              >
                {type === 'expense' ? 'Expense' : 'Income'}
              </button>
            ))}
          </div>

          <div className="relative">
            <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/40" size={18} />
            <input
              type="number"
              placeholder="Amount"
              value={formData.amount}
              onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
              className="glass-input w-full pl-10"
              required
            />
          </div>

          {formData.type === 'expense' && (
            <div className="relative">
              <Tag className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/40" size={18} />
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="glass-input w-full pl-10 appearance-none cursor-pointer"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat} className="bg-slate-800">{cat}</option>
                ))}
              </select>
            </div>
          )}

          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/40" size={18} />
            <input
              type="text"
              placeholder="Note (optional)"
              value={formData.note}
              onChange={(e) => setFormData({ ...formData, note: e.target.value })}
              className="glass-input w-full pl-10"
            />
          </div>

          <button type="submit" className="btn-primary w-full">
            Add {formData.type === 'expense' ? 'Expense' : 'Income'}
          </button>
        </motion.form>
      )}
    </motion.div>
  );
};

export default AddTransaction;