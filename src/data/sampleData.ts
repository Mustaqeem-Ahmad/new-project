// Sample transaction data - feels like real spending habits
export interface Transaction {
  id: number;
  date: string;
  description: string;
  amount: number;
  category: string;
  type: "income" | "expense";
}

export const sampleTransactions: Transaction[] = [
  { id: 1, date: "2024-03-01", description: "Salary", amount: 4500, category: "Salary", type: "income" },
  { id: 2, date: "2024-03-02", description: "Grocery run", amount: 87.50, category: "Food", type: "expense" },
  { id: 3, date: "2024-03-03", description: "Netflix subscription", amount: 15.99, category: "Entertainment", type: "expense" },
  { id: 4, date: "2024-03-05", description: "Gas station", amount: 45.00, category: "Transport", type: "expense" },
  { id: 5, date: "2024-03-07", description: "Freelance project", amount: 800, category: "Freelance", type: "income" },
  { id: 6, date: "2024-03-08", description: "Electric bill", amount: 120, category: "Utilities", type: "expense" },
  { id: 7, date: "2024-03-10", description: "Coffee & snacks", amount: 22.40, category: "Food", type: "expense" },
  { id: 8, date: "2024-03-12", description: "Gym membership", amount: 40, category: "Health", type: "expense" },
  { id: 9, date: "2024-03-14", description: "Online course", amount: 29.99, category: "Education", type: "expense" },
  { id: 10, date: "2024-03-15", description: "Dinner out", amount: 65, category: "Food", type: "expense" },
  { id: 11, date: "2024-03-17", description: "Uber rides", amount: 34.50, category: "Transport", type: "expense" },
  { id: 12, date: "2024-03-19", description: "Dividend payout", amount: 150, category: "Investment", type: "income" },
  { id: 13, date: "2024-03-20", description: "Phone bill", amount: 55, category: "Utilities", type: "expense" },
  { id: 14, date: "2024-03-22", description: "Spotify", amount: 9.99, category: "Entertainment", type: "expense" },
  { id: 15, date: "2024-03-24", description: "Groceries", amount: 110, category: "Food", type: "expense" },
  { id: 16, date: "2024-03-25", description: "Amazon purchase", amount: 75, category: "Shopping", type: "expense" },
  { id: 17, date: "2024-03-27", description: "Side gig payment", amount: 350, category: "Freelance", type: "income" },
  { id: 18, date: "2024-03-28", description: "Internet bill", amount: 60, category: "Utilities", type: "expense" },
  { id: 19, date: "2024-03-29", description: "Movie tickets", amount: 28, category: "Entertainment", type: "expense" },
  { id: 20, date: "2024-03-30", description: "Weekly groceries", amount: 95, category: "Food", type: "expense" },
];

// Last month data for comparison
export const lastMonthTotals = {
  income: 5200,
  expenses: 780,
};
