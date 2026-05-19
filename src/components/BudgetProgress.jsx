 
import React, { useState } from 'react';
import { useExpense } from '../context/ExpenseContext';
import { Edit2, Check, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const BudgetProgress = () => {
  const { budgets, updateBudget, getExpenseByCategory } = useExpense();
  const expenses = getExpenseByCategory();
  const [editing, setEditing] = useState(null);
  const [editValue, setEditValue] = useState('');

  const categories = Object.keys(budgets);
  
  const getPercentage = (category) => {
    const spent = expenses[category] || 0;
    const budget = budgets[category];
    return (spent / budget) * 100;
  };
  
  const getStatusColor = (percentage) => {
    if (percentage >= 100) return 'from-red-600 to-red-500';
    if (percentage >= 80) return 'from-yellow-600 to-yellow-500';
    return 'from-green-600 to-green-500';
  };

  const handleEdit = (category, currentBudget) => {
    setEditing(category);
    setEditValue(currentBudget.toString());
  };

  const handleSave = (category) => {
    const newBudget = parseFloat(editValue);
    if (newBudget > 0 && !isNaN(newBudget)) {
      updateBudget(category, newBudget);
    }
    setEditing(null);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="glass-card p-6"
    >
      <h2 className="text-xl font-semibold text-white mb-4">Budget Progress</h2>
      <div className="space-y-4">
        {categories.map((category) => {
          const spent = expenses[category] || 0;
          const budget = budgets[category];
          const percentage = getPercentage(category);
          const isOverBudget = percentage >= 100;
          
          return (
            <div key={category}>
              <div className="flex justify-between text-sm mb-1">
                <div className="flex items-center gap-2">
                  <span className="text-white/80">{category}</span>
                  {isOverBudget && (
                    <span className="text-red-400 text-xs bg-red-500/20 px-2 py-0.5 rounded-full">Over</span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  {editing === category ? (
                    <div className="flex items-center gap-1">
                      <input
                        type="number"
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        className="glass-input w-24 py-1 text-sm"
                        autoFocus
                      />
                      <button onClick={() => handleSave(category)} className="text-green-400 hover:text-green-300">
                        <Check size={14} />
                      </button>
                      <button onClick={() => setEditing(null)} className="text-red-400 hover:text-red-300">
                        <X size={14} />
                      </button>
                    </div>
                  ) : (
                    <>
                      <span className="text-white/60">
                        ₹{spent.toLocaleString()} / ₹{budget.toLocaleString()}
                      </span>
                      <button onClick={() => handleEdit(category, budget)} className="text-white/40 hover:text-white">
                        <Edit2 size={14} />
                      </button>
                    </>
                  )}
                </div>
              </div>
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(percentage, 100)}%` }}
                  transition={{ duration: 0.5 }}
                  className={`h-full bg-gradient-to-r ${getStatusColor(percentage)} rounded-full`}
                />
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default BudgetProgress;