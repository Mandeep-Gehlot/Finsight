import { createContext, useState, useEffect } from "react";
import { transactionsData } from "../data/transactions";

export const FinanceContext = createContext();

const STORAGE_KEY = "fd_transactions";

export const FinanceProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : transactionsData;
    } catch { return transactionsData; }
  });
  const [role, setRole] = useState("viewer");
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (t) => {
    const newT = { ...t, id: Date.now(), amount: parseFloat(t.amount) };
    setTransactions(prev => [newT, ...prev]);
  };

  const editTransaction = (id, updated) => {
    setTransactions(prev =>
      prev.map(t => t.id === id ? { ...t, ...updated, amount: parseFloat(updated.amount) } : t)
    );
  };

  const deleteTransaction = (id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  return (
    <FinanceContext.Provider value={{
      transactions, role, setRole, darkMode, setDarkMode,
      addTransaction, editTransaction, deleteTransaction
    }}>
      {children}
    </FinanceContext.Provider>
  );
};
