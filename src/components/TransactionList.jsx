 
import React, { useState } from 'react';
import { useExpense } from '../context/ExpenseContext';
import TransactionItem from './TransactionItem';
import { Search, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const TransactionList = () => {
  const { transactions } = useExpense();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');

  const filteredTransactions = transactions.filter(t => {
    const matchesSearch = t.note?.toLowerCase().includes(search.toLowerCase()) ||
                          t.category?.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'all' || t.type === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-6"
    >
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <h2 className="text-xl font-semibold text-white">Recent Transactions</h2>
        
        <div className="flex gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-48">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/40" size={16} />
            <input
              type="text"
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="glass-input w-full pl-9 py-2 text-sm"
            />
          </div>
          
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/40" size={16} />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="glass-input pl-9 pr-8 py-2 text-sm appearance-none cursor-pointer"
            >
              <option value="all">All</option>
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </div>
        </div>
      </div>

      <div className="space-y-2 max-h-96 overflow-y-auto custom-scrollbar">
        <AnimatePresence>
          {filteredTransactions.length === 0 ? (
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center text-white/40 py-8"
            >
              No transactions found
            </motion.p>
          ) : (
            filteredTransactions.map((transaction, index) => (
              <TransactionItem key={transaction.id} transaction={transaction} index={index} />
            ))
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default TransactionList;