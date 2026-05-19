import React, { useState, useEffect } from 'react';
import { ExpenseProvider } from './context/ExpenseContext';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import AddTransaction from './components/AddTransaction';
import TransactionList from './components/TransactionList';
import CategoryChart from './components/CategoryChart';
import MonthlyReport from './components/MonthlyReport';
import BudgetProgress from './components/BudgetProgress';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <ExpenseProvider>
      <div className={`min-h-screen ${darkMode ? 'dark' : ''}`}>
        <div className="bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 min-h-screen">
          <Header darkMode={darkMode} setDarkMode={setDarkMode} />
          
          <div className="container mx-auto px-4 py-8 max-w-7xl">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-6"
            >
              {/* Left Column */}
              <div className="lg:col-span-2 space-y-6">
                <Dashboard />
                <CategoryChart />
                <TransactionList />
              </div>
              
              {/* Right Column */}
              <div className="space-y-6">
                <AddTransaction />
                <BudgetProgress />
                <MonthlyReport />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </ExpenseProvider>
  );
}

export default App;