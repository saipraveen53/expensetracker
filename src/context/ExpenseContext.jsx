 
import React, { createContext, useState, useContext, useEffect } from 'react';

const ExpenseContext = createContext();

export const useExpense = () => useContext(ExpenseContext);

export const ExpenseProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('transactions');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [budgets, setBudgets] = useState(() => {
    const saved = localStorage.getItem('budgets');
    return saved ? JSON.parse(saved) : {
      Food: 5000,
      Travel: 3000,
      Shopping: 3000,
      Bills: 4000,
      Entertainment: 2000,
      Health: 2000,
      Other: 2000
    };
  });

  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('budgets', JSON.stringify(budgets));
  }, [budgets]);

  const addTransaction = (transaction) => {
    setTransactions([{ ...transaction, id: Date.now(), date: new Date().toISOString() }, ...transactions]);
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const updateBudget = (category, amount) => {
    setBudgets({ ...budgets, [category]: amount });
  };

  const getTotalIncome = () => {
    return transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
  };

  const getTotalExpense = () => {
    return transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
  };

  const getBalance = () => {
    return getTotalIncome() - getTotalExpense();
  };

  const getExpenseByCategory = () => {
    const expenses = {};
    transactions.filter(t => t.type === 'expense').forEach(t => {
      expenses[t.category] = (expenses[t.category] || 0) + t.amount;
    });
    return expenses;
  };

  const getCurrentMonthExpense = () => {
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    return transactions.filter(t => {
      const date = new Date(t.date);
      return t.type === 'expense' && date.getMonth() === currentMonth && date.getFullYear() === currentYear;
    }).reduce((sum, t) => sum + t.amount, 0);
  };

  return (
    <ExpenseContext.Provider value={{
      transactions,
      budgets,
      addTransaction,
      deleteTransaction,
      updateBudget,
      getTotalIncome,
      getTotalExpense,
      getBalance,
      getExpenseByCategory,
      getCurrentMonthExpense
    }}>
      {children}
    </ExpenseContext.Provider>
  );
};