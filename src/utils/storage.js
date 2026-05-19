 
// LocalStorage utility functions

export const saveToLocalStorage = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch (error) {
    console.error('Error saving to localStorage:', error);
    return false;
  }
};

export const loadFromLocalStorage = (key, defaultValue = null) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : defaultValue;
  } catch (error) {
    console.error('Error loading from localStorage:', error);
    return defaultValue;
  }
};

export const removeFromLocalStorage = (key) => {
  try {
    localStorage.removeItem(key);
    return true;
  } catch (error) {
    console.error('Error removing from localStorage:', error);
    return false;
  }
};

export const clearAllStorage = () => {
  try {
    localStorage.clear();
    return true;
  } catch (error) {
    console.error('Error clearing localStorage:', error);
    return false;
  }
};

// Transaction specific functions
export const saveTransactions = (transactions) => {
  return saveToLocalStorage('transactions', transactions);
};

export const loadTransactions = () => {
  return loadFromLocalStorage('transactions', []);
};

export const saveBudgets = (budgets) => {
  return saveToLocalStorage('budgets', budgets);
};

export const loadBudgets = () => {
  return loadFromLocalStorage('budgets', {
    Food: 5000,
    Travel: 3000,
    Shopping: 3000,
    Bills: 4000,
    Entertainment: 2000,
    Health: 2000,
    Other: 2000
  });
};