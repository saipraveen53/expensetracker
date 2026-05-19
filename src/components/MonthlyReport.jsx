 
import React, { useState } from 'react';
import { useExpense } from '../context/ExpenseContext';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Calendar, Download } from 'lucide-react';
import { motion } from 'framer-motion';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const MonthlyReport = () => {
  const { transactions } = useExpense();
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  
  const getMonthlyData = () => {
    const filtered = transactions.filter(t => {
      const date = new Date(t.date);
      return date.getMonth() === selectedMonth && date.getFullYear() === selectedYear;
    });
    
    const income = filtered.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
    const expense = filtered.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
    
    return { income, expense, savings: income - expense };
  };

  const { income, expense, savings } = getMonthlyData();

  const chartData = {
    labels: ['Income', 'Expense', 'Savings'],
    datasets: [
      {
        label: 'Amount (₹)',
        data: [income, expense, savings],
        backgroundColor: ['rgba(34, 197, 94, 0.5)', 'rgba(239, 68, 68, 0.5)', 'rgba(168, 85, 247, 0.5)'],
        borderColor: ['rgb(34, 197, 94)', 'rgb(239, 68, 68)', 'rgb(168, 85, 247)'],
        borderWidth: 2,
        borderRadius: 10,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top', labels: { color: 'rgba(255, 255, 255, 0.7)' } },
    },
    scales: {
      y: { grid: { color: 'rgba(255, 255, 255, 0.1)' }, ticks: { color: 'rgba(255, 255, 255, 0.7)' } },
      x: { ticks: { color: 'rgba(255, 255, 255, 0.7)' } },
    },
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="glass-card p-6"
    >
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-white">Monthly Report</h2>
        <div className="flex gap-2">
          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
            className="glass-input py-1 px-2 text-sm"
          >
            {months.map((month, i) => (
              <option key={i} value={i}>{month}</option>
            ))}
          </select>
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(parseInt(e.target.value))}
            className="glass-input py-1 px-2 text-sm"
          >
            {[2024, 2025, 2026].map(year => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>
        </div>
      </div>
      
      <div className="h-64">
        <Bar data={chartData} options={options} />
      </div>
      
      <div className="grid grid-cols-3 gap-3 mt-4">
        <div className="text-center">
          <p className="text-white/40 text-xs">Income</p>
          <p className="text-green-400 font-bold">₹{income.toLocaleString()}</p>
        </div>
        <div className="text-center">
          <p className="text-white/40 text-xs">Expense</p>
          <p className="text-red-400 font-bold">₹{expense.toLocaleString()}</p>
        </div>
        <div className="text-center">
          <p className="text-white/40 text-xs">Savings</p>
          <p className={`font-bold ${savings >= 0 ? 'text-purple-400' : 'text-red-400'}`}>
            ₹{savings.toLocaleString()}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default MonthlyReport;