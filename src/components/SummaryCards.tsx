import { DollarSign, TrendingUp, TrendingDown } from "lucide-react";

// quick helper to calculate totals
function calculateTotals(list) {
  let income = 0;
  let expenses = 0;

  for (let i = 0; i < list.length; i++) {
    const t = list[i];

    if (t.type === "income") {
      income += t.amount;
    } else {
      expenses += t.amount;
    }
  }

  return {
    income,
    expenses,
    balance: income - expenses,
  };
}

// format number to currency
function formatAmount(num) {
  return `$${num.toLocaleString("en-US", {
    minimumFractionDigits: 2,
  })}`;
}

function SummaryCards({ transactions }) {
  const totals = calculateTotals(transactions);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      
      {/* Balance */}
      <div className="rounded-xl bg-card p-5 border shadow-sm">
        <div className="flex justify-between mb-3">
          <span className="text-sm text-muted-foreground">
            Total Balance
          </span>
          <div className="p-2 rounded-lg bg-primary/10">
            <DollarSign className="w-4 h-4 text-primary" />
          </div>
        </div>

        <p className="text-2xl font-bold text-primary">
          {formatAmount(totals.balance)}
        </p>
      </div>

      {/* Income */}
      <div className="rounded-xl bg-card p-5 border shadow-sm">
        <div className="flex justify-between mb-3">
          <span className="text-sm text-muted-foreground">
            Income
          </span>
          <div className="p-2 rounded-lg bg-green-100">
            <TrendingUp className="w-4 h-4 text-green-600" />
          </div>
        </div>

        <p className="text-2xl font-bold text-green-600">
          {formatAmount(totals.income)}
        </p>
      </div>

      {/* Expenses */}
      <div className="rounded-xl bg-card p-5 border shadow-sm">
        <div className="flex justify-between mb-3">
          <span className="text-sm text-muted-foreground">
            Expenses
          </span>
          <div className="p-2 rounded-lg bg-red-100">
            <TrendingDown className="w-4 h-4 text-red-600" />
          </div>
        </div>

        <p className="text-2xl font-bold text-red-600">
          {formatAmount(totals.expenses)}
        </p>
      </div>

    </div>
  );
}

export default SummaryCards;