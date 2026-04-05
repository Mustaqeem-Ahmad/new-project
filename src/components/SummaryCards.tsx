import { DollarSign, TrendingUp, TrendingDown } from "lucide-react";
import { Transaction } from "@/data/sampleData";

interface SummaryCardsProps {
  transactions: Transaction[];
}

// calculate totals from transactions
function calcTotals(transactions: Transaction[]) {
  let income = 0;
  let expenses = 0;
  transactions.forEach((t) => {
    if (t.type === "income") income += t.amount;
    else expenses += t.amount;
  });
  return { income, expenses, balance: income - expenses };
}

const SummaryCards = ({ transactions }: SummaryCardsProps) => {
  const { income, expenses, balance } = calcTotals(transactions);

  const cards = [
    {
      label: "Total Balance",
      value: balance,
      icon: DollarSign,
      colorClass: "text-primary",
      bgClass: "bg-primary/10",
    },
    {
      label: "Income",
      value: income,
      icon: TrendingUp,
      colorClass: "text-income",
      bgClass: "bg-income/10",
    },
    {
      label: "Expenses",
      value: expenses,
      icon: TrendingDown,
      colorClass: "text-expense",
      bgClass: "bg-expense/10",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {cards.map((card) => (
        <div
          key={card.label}
          className="rounded-xl bg-card p-5 border border-border shadow-sm"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-muted-foreground">
              {card.label}
            </span>
            <div className={`p-2 rounded-lg ${card.bgClass}`}>
              <card.icon className={`w-4 h-4 ${card.colorClass}`} />
            </div>
          </div>
          <p className={`text-2xl font-bold ${card.colorClass}`}>
            ${card.value.toLocaleString("en-US", { minimumFractionDigits: 2 })}
          </p>
        </div>
      ))}
    </div>
  );
};

export default SummaryCards;
