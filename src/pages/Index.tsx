import { useState, useEffect } from "react";
import { Moon, Sun, User, Shield } from "lucide-react";
import { sampleTransactions, Transaction } from "@/data/sampleData";
import SummaryCards from "@/components/SummaryCards";
import BalanceChart from "@/components/BalanceChart";
import SpendingChart from "@/components/SpendingChart";
import TransactionList from "@/components/TransactionList";
import AddTransactionForm from "@/components/AddTransactionForm";
import InsightsSection from "@/components/InsightsSection";

type Role = "viewer" | "admin";

// try loading saved transactions from localStorage
function loadTransactions(): Transaction[] {
  try {
    const saved = localStorage.getItem("finance_transactions");
    if (saved) return JSON.parse(saved);
  } catch {
    // if something goes wrong, just use defaults
  }
  return sampleTransactions;
}

const Index = () => {
  const [transactions, setTransactions] = useState<Transaction[]>(loadTransactions);
  const [role, setRole] = useState<Role>("admin");
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("finance_dark") === "true";
  });

  // persist to localStorage whenever transactions change
  useEffect(() => {
    localStorage.setItem("finance_transactions", JSON.stringify(transactions));
  }, [transactions]);

  // dark mode toggle
  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("finance_dark", String(darkMode));
  }, [darkMode]);

  const handleAddTransaction = (newTransaction: Transaction) => {
    setTransactions((prev) => [newTransaction, ...prev]);
  };

  const nextId =
    transactions.length > 0
      ? Math.max(...transactions.map((t) => t.id)) + 1
      : 1;

  return (
    <div className="min-h-screen bg-background">
      {/* header */}
      <header className="border-b border-border bg-card">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold text-foreground">
            💰 Finance Dashboard
          </h1>
          <div className="flex items-center gap-3">
            {/* role switcher */}
            <div className="flex items-center gap-1 bg-secondary rounded-lg p-1">
              <button
                onClick={() => setRole("viewer")}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors inline-flex items-center gap-1.5 ${
                  role === "viewer"
                    ? "bg-card text-card-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <User className="w-3.5 h-3.5" />
                Viewer
              </button>
              <button
                onClick={() => setRole("admin")}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors inline-flex items-center gap-1.5 ${
                  role === "admin"
                    ? "bg-card text-card-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Shield className="w-3.5 h-3.5" />
                Admin
              </button>
            </div>
            {/* dark mode toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors"
            >
              {darkMode ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* main content */}
      <main className="max-w-6xl mx-auto px-4 py-6 space-y-6">
        {/* summary cards */}
        <SummaryCards transactions={transactions} />

        {/* charts row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <BalanceChart transactions={transactions} />
          <SpendingChart transactions={transactions} />
        </div>

        {/* add transaction form - only for admin */}
        {role === "admin" && (
          <AddTransactionForm onAdd={handleAddTransaction} nextId={nextId} />
        )}

        {/* insights */}
        <InsightsSection transactions={transactions} />

        {/* transactions table */}
        <TransactionList transactions={transactions} />
      </main>
    </div>
  );
};

export default Index;
