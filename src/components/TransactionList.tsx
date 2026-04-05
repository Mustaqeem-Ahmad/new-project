import { useState } from "react";
import { Search, ArrowUpDown } from "lucide-react";
import { Transaction } from "@/data/sampleData";

interface TransactionListProps {
  transactions: Transaction[];
}

const TransactionList = ({ transactions }: TransactionListProps) => {
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState<"all" | "income" | "expense">("all");
  const [sortBy, setSortBy] = useState<"date" | "amount">("date");
  const [sortAsc, setSortAsc] = useState(false);

  // filter and sort
  let filtered = transactions.filter((t) => {
    const matchesSearch =
      t.category.toLowerCase().includes(search.toLowerCase()) ||
      t.description.toLowerCase().includes(search.toLowerCase());
    const matchesType = filterType === "all" || t.type === filterType;
    return matchesSearch && matchesType;
  });

  filtered.sort((a, b) => {
    let diff = 0;
    if (sortBy === "date") {
      diff = new Date(a.date).getTime() - new Date(b.date).getTime();
    } else {
      diff = a.amount - b.amount;
    }
    return sortAsc ? diff : -diff;
  });

  const toggleSort = (field: "date" | "amount") => {
    if (sortBy === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortBy(field);
      setSortAsc(false);
    }
  };

  return (
    <div className="rounded-xl bg-card border border-border shadow-sm">
      <div className="p-5 border-b border-border">
        <h3 className="text-base font-semibold mb-3 text-card-foreground">
          Transactions
        </h3>
        <div className="flex flex-col sm:flex-row gap-3">
          {/* search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search by category or description..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-lg bg-background border border-input text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          {/* filter buttons */}
          <div className="flex gap-2">
            {(["all", "income", "expense"] as const).map((type) => (
              <button
                key={type}
                onClick={() => setFilterType(type)}
                className={`px-3 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${
                  filterType === type
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* table */}
      <div className="overflow-x-auto">
        {filtered.length === 0 ? (
          <div className="p-10 text-center text-muted-foreground">
            No transactions found
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-muted-foreground">
                <th
                  className="text-left p-3 font-medium cursor-pointer hover:text-foreground"
                  onClick={() => toggleSort("date")}
                >
                  <span className="inline-flex items-center gap-1">
                    Date <ArrowUpDown className="w-3 h-3" />
                  </span>
                </th>
                <th className="text-left p-3 font-medium">Description</th>
                <th className="text-left p-3 font-medium">Category</th>
                <th
                  className="text-right p-3 font-medium cursor-pointer hover:text-foreground"
                  onClick={() => toggleSort("amount")}
                >
                  <span className="inline-flex items-center gap-1 justify-end">
                    Amount <ArrowUpDown className="w-3 h-3" />
                  </span>
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((t) => (
                <tr
                  key={t.id}
                  className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors"
                >
                  <td className="p-3 text-muted-foreground">
                    {new Date(t.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })}
                  </td>
                  <td className="p-3 text-card-foreground">{t.description}</td>
                  <td className="p-3">
                    <span className="px-2 py-1 rounded-md text-xs font-medium bg-secondary text-secondary-foreground">
                      {t.category}
                    </span>
                  </td>
                  <td
                    className={`p-3 text-right font-medium ${
                      t.type === "income" ? "text-income" : "text-expense"
                    }`}
                  >
                    {t.type === "income" ? "+" : "-"}$
                    {t.amount.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default TransactionList;
