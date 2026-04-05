import { Lightbulb, TrendingUp, AlertTriangle } from "lucide-react";
import { Transaction, lastMonthTotals } from "@/data/sampleData";

interface InsightsSectionProps {
  transactions: Transaction[];
}

const InsightsSection = ({ transactions }: InsightsSectionProps) => {
  // figure out highest spending category
  const expensesByCategory: Record<string, number> = {};
  let totalExpenses = 0;
  let totalIncome = 0;

  transactions.forEach((t) => {
    if (t.type === "expense") {
      expensesByCategory[t.category] =
        (expensesByCategory[t.category] || 0) + t.amount;
      totalExpenses += t.amount;
    } else {
      totalIncome += t.amount;
    }
  });

  const topCategory = Object.entries(expensesByCategory).sort(
    (a, b) => b[1] - a[1]
  )[0];

  // compare with last month
  const spentMore = totalExpenses > lastMonthTotals.expenses;
  const expenseDiff = Math.abs(totalExpenses - lastMonthTotals.expenses).toFixed(2);
  const savingsRate =
    totalIncome > 0 ? (((totalIncome - totalExpenses) / totalIncome) * 100).toFixed(0) : 0;

  const insights = [
    {
      icon: Lightbulb,
      title: "Top Spending",
      text: topCategory
        ? `${topCategory[0]} is your biggest expense at $${topCategory[1].toFixed(2)}`
        : "No expenses recorded yet",
      color: "text-chart-3",
      bg: "bg-chart-3/10",
    },
    {
      icon: spentMore ? AlertTriangle : TrendingUp,
      title: "Monthly Comparison",
      text: spentMore
        ? `You spent $${expenseDiff} more than last month`
        : `You spent $${expenseDiff} less than last month — nice!`,
      color: spentMore ? "text-expense" : "text-income",
      bg: spentMore ? "bg-expense/10" : "bg-income/10",
    },
    {
      icon: TrendingUp,
      title: "Savings Rate",
      text:
        Number(savingsRate) > 0
          ? `You're saving ${savingsRate}% of your income this month`
          : "Your expenses exceed your income this month",
      color: Number(savingsRate) > 20 ? "text-income" : "text-chart-3",
      bg: Number(savingsRate) > 20 ? "bg-income/10" : "bg-chart-3/10",
    },
  ];

  return (
    <div className="rounded-xl bg-card p-5 border border-border shadow-sm">
      <h3 className="text-base font-semibold mb-4 text-card-foreground">
        Insights
      </h3>
      <div className="space-y-3">
        {insights.map((insight) => (
          <div
            key={insight.title}
            className="flex items-start gap-3 p-3 rounded-lg bg-muted/50"
          >
            <div className={`p-2 rounded-lg ${insight.bg}`}>
              <insight.icon className={`w-4 h-4 ${insight.color}`} />
            </div>
            <div>
              <p className="text-sm font-medium text-card-foreground">
                {insight.title}
              </p>
              <p className="text-sm text-muted-foreground">{insight.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InsightsSection;
