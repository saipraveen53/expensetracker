 
import React from 'react';
import { useExpense } from '../context/ExpenseContext';
import { TrendingUp, TrendingDown, Wallet, Target } from 'lucide-react';
import { motion } from 'framer-motion';

const Dashboard = () => {
  const { getTotalIncome, getTotalExpense, getBalance, getCurrentMonthExpense } = useExpense();
  
  const stats = [
    {
      title: 'Total Income',
      value: `₹${getTotalIncome().toLocaleString()}`,
      icon: TrendingUp,
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-500/10',
      borderColor: 'border-green-500/20'
    },
    {
      title: 'Total Expense',
      value: `₹${getTotalExpense().toLocaleString()}`,
      icon: TrendingDown,
      color: 'from-red-500 to-pink-500',
      bgColor: 'bg-red-500/10',
      borderColor: 'border-red-500/20'
    },
    {
      title: 'Balance',
      value: `₹${getBalance().toLocaleString()}`,
      icon: Wallet,
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-500/10',
      borderColor: 'border-blue-500/20'
    },
    {
      title: 'This Month',
      value: `₹${getCurrentMonthExpense().toLocaleString()}`,
      icon: Target,
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-500/10',
      borderColor: 'border-purple-500/20'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className={`stat-card border ${stat.borderColor} ${stat.bgColor}`}
        >
          <div className="flex items-center justify-between mb-3">
            <div className={`bg-gradient-to-r ${stat.color} p-2 rounded-lg`}>
              <stat.icon className="text-white" size={20} />
            </div>
            <span className="text-white/40 text-xs">Last 30 days</span>
          </div>
          <h3 className="text-white/60 text-sm mb-1">{stat.title}</h3>
          <p className={`text-2xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
            {stat.value}
          </p>
        </motion.div>
      ))}
    </div>
  );
};

export default Dashboard;