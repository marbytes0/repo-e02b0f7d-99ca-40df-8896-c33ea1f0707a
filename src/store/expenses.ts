// Beautiful by design
import { create } from 'zustand';
import { v4 as uuidv4 } from 'uuid';

export interface Expense {
  id: string;
  amount: number;
  category: string;
  date: string;
}

interface ExpenseState {
  expenses: Expense[];
  addExpense: (amount: number, category: string) => void;
  removeExpense: (id: string) => void;
  getTotalExpenses: () => number;
}

export const useExpenseStore = create<ExpenseState>((set, get) => ({
  expenses: [],
  addExpense: (amount, category) => {
    const newExpense: Expense = {
      id: uuidv4(),
      amount,
      category,
      date: new Date().toISOString().split('T')[0], // YYYY-MM-DD
    };
    set((state) => ({ expenses: [...state.expenses, newExpense] }));
  },
  removeExpense: (id) => {
    set((state) => ({ expenses: state.expenses.filter((expense) => expense.id !== id) }));
  },
  getTotalExpenses: () => {
    return get().expenses.reduce((total, expense) => total + expense.amount, 0);
  },
}));
