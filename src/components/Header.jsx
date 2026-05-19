 
import React from 'react';
import { Wallet, Sun, Moon } from 'lucide-react';
import { motion } from 'framer-motion';

const Header = ({ darkMode, setDarkMode }) => {
  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 100 }}
      className="bg-white/5 backdrop-blur-lg border-b border-white/10 sticky top-0 z-50"
    >
      <div className="container mx-auto px-4 py-4 max-w-7xl">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-2 rounded-xl">
              <Wallet className="text-white" size={28} />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-white to-purple-300 bg-clip-text text-transparent">
                ExpenseTracker
              </h1>
              <p className="text-white/50 text-sm">Manage your finances smartly</p>
            </div>
          </div>
          
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="glass-card p-3 rounded-xl hover:scale-110 transition-transform"
          >
            {darkMode ? <Sun className="text-yellow-400" /> : <Moon className="text-purple-400" />}
          </button>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;