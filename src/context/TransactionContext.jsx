import { createContext, useContext, useState } from "react";

const TransactionContext = createContext();

export function TransactionProvider({ children }) {
  const [transactions, setTransactions] = useState([]);

  const addTransaction = (data) => {
    setTransactions((prev) => [...prev, data]);
  };

  return <TransactionContext.Provider value={{ transactions, addTransaction }}>{children}</TransactionContext.Provider>;
}

export function useTransactions() {
  return useContext(TransactionContext);
}
