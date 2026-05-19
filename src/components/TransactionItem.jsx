 
import React from 'react';
import { useExpense } from '../context/ExpenseContext';
import { Trash2, TrendingUp, TrendingDown } from 'lucide-react';
import { motion } from 'framer-motion';

const TransactionItem = ({ transaction, index }) => {
  const { deleteTransaction } = useExpense();
  const date = new Date(transaction.date);
  
  const categoryColors = {
    Food: 'from-orange-500 to-red-500',
    Travel: 'from-blue-500 to-cyan-500',
    Shopping: 'from-pink-500 to-rose-500',
    Bills: 'from-yellow-500 to-amber-500',
    Entertainment: 'from-purple-500 to-indigo-500',
    Health: 'from-green-500 to-emerald-500',
    Other: 'from-gray-500 to-slate-500'
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      className="glass-card p-4 hover:bg-white/15 transition-all group"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 flex-1">
          <div className={`bg-gradient-to-r ${categoryColors[transaction.category] || 'from-gray-500 to-slate-500'} p-2 rounded-lg`}>
            {transaction.type === 'expense' ? <TrendingDown size={18} /> : <TrendingUp size={18} />}
          </div>
          
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <p className="font-medium text-white">{transaction.note || transaction.category}</p>
              {transaction.type === 'expense' && (
                <span className={`text-xs px-2 py-0.5 rounded-full bg-gradient-to-r ${categoryColors[transaction.category]} bg-opacity-20 text-white/80`}>
                  {transaction.category}
                </span>
              )}
            </div>
            <p className="text-white/40 text-xs">{date.toLocaleDateString()}</p>
          </div>
          
          <div className="text-right">
            <p className={`font-bold ${transaction.type === 'expense' ? 'text-red-400' : 'text-green-400'}`}>
              {transaction.type === 'expense' ? '-' : '+'} ₹{transaction.amount.toLocaleString()}
            </p>
          </div>
          
          <button
            onClick={() => deleteTransaction(transaction.id)}
            className="opacity-0 group-hover:opacity-100 transition-all text-white/40 hover:text-red-400"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default TransactionItem;