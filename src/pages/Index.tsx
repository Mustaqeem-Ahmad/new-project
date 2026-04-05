import { useState, useEffect } from "react";
import { Moon, Sun, User, Shield } from "lucide-react";
import { sampleTransactions } from "@/data/sampleData";

import SummaryCards from "@/components/SummaryCards";
import BalanceChart from "@/components/BalanceChart";
import SpendingChart from "@/components/SpendingChart";
import TransactionList from "@/components/TransactionList";
import AddTransactionForm from "@/components/AddTransactionForm";
import InsightsSection from "@/components/InsightsSection";

// simple role config (can expand later if needed)
const ROLES = {
  VIEWER: "viewer",
  ADMIN: "admin",
};

// load saved data from localStorage (if any)
function getSavedTransactions() {
  try {
    const data = localStorage.getItem("finance_transactions");
    if (data) {
      return JSON.parse(data);
    }
  } catch (err) {
    console.log("localStorage read error:", err);
  }

  // fallback
  return sampleTransactions;
}

function Index() {
  const [transactions, setTransactions] = useState(getSavedTransactions);
  const [role, setRole] = useState(ROLES.ADMIN);

  // check saved theme preference
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("finance_dark") === "true"
  );

  // persist transactions
  useEffect(() => {
    try {
      localStorage.setItem(
        "finance_transactions",
        JSON.stringify(transactions)
      );
    } catch (err) {
      console.log("save failed:", err);
    }
  }, [transactions]);

  // handle dark mode
  useEffect(() => {
    const root = document.documentElement;

    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }

    // important: store as string
    localStorage.setItem("finance_dark", darkMode ? "true" : "false");
  }, [darkMode]);

  // add new transaction
  function addTransaction(newItem) {
    if (!newItem) return; // small guard

    setTransactions((prev) => [newItem, ...prev]);
  }

  // basic id generator (not perfect but fine for demo)
  const nextId =
    transactions.length > 0
      ? Math.max(...transactions.map((t) => t.id)) + 1
      : 1;

  return (
    <div className="min-h-screen bg-background">
      {/* header */}
      <header className="border-b bg-card">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">
            Finance Tracker
          </h1>

          <div className="flex items-center gap-3">
            {/* role switch */}
            <div className="flex bg-secondary rounded-lg p-1">
              <button
                onClick={() => setRole(ROLES.VIEWER)}
                className={`px-3 py-1.5 text-sm rounded-md ${
                  role === ROLES.VIEWER
                    ? "bg-card shadow"
                    : "opacity-70"
                }`}
              >
                <User className="w-3.5 h-3.5 inline mr-1" />
                Viewer
              </button>

              <button
                onClick={() => setRole(ROLES.ADMIN)}
                className={`px-3 py-1.5 text-sm rounded-md ${
                  role === ROLES.ADMIN
                    ? "bg-card shadow"
                    : "opacity-70"
                }`}
              >
                <Shield className="w-3.5 h-3.5 inline mr-1" />
                Admin
              </button>
            </div>

            {/* theme toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg bg-secondary"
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
        <SummaryCards transactions={transactions} />

        <div className="grid lg:grid-cols-2 gap-4">
          <BalanceChart transactions={transactions} />
          <SpendingChart transactions={transactions} />
        </div>

        {/* admin only */}
        {role === ROLES.ADMIN && (
          <AddTransactionForm
            onAdd={addTransaction}
            nextId={nextId}
          />
        )}

        <InsightsSection transactions={transactions} />

        <TransactionList transactions={transactions} />
      </main>
    </div>
  );
}

export default Index;