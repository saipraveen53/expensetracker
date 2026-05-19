 
import React from 'react';
import { useExpense } from '../context/ExpenseContext';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { motion } from 'framer-motion';

ChartJS.register(ArcElement, Tooltip, Legend);

const CategoryChart = () => {
  const { getExpenseByCategory } = useExpense();
  const expenses = getExpenseByCategory();
  
  const categories = Object.keys(expenses);
  const amounts = Object.values(expenses);
  
  const chartColors = [
    '#d946ef', '#f43f5e', '#3b82f6', '#10b981', '#f59e0b', '#06b6d4', '#8b5cf6'
  ];

  const data = {
    labels: categories,
    datasets: [
      {
        data: amounts,
        backgroundColor: chartColors,
        borderWidth: 0,
        borderRadius: 10,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: 'rgba(255, 255, 255, 0.7)',
          font: { size: 12 },
        },
      },
      tooltip: {
        callbacks: {
          label: (context) => {
            const total = amounts.reduce((a, b) => a + b, 0);
            const percentage = ((context.raw / total) * 100).toFixed(1);
            return `${context.label}: ₹${context.raw.toLocaleString()} (${percentage}%)`;
          },
        },
      },
    },
  };

  if (categories.length === 0) {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-6"
      >
        <h2 className="text-xl font-semibold text-white mb-4">Spending by Category</h2>
        <p className="text-center text-white/40 py-12">No expenses to show</p>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-6"
    >
      <h2 className="text-xl font-semibold text-white mb-4">Spending by Category</h2>
      <div className="h-80">
        <Pie data={data} options={options} />
      </div>
    </motion.div>
  );
};

export default CategoryChart;