import { useState } from "react";
import { Search, ArrowUpDown } from "lucide-react";

// format date (quick helper)
function formatDate(date) {
  try {
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  } catch {
    return date;
  }
}

// filter logic separate (easier to debug)
function filterTransactions(list, search, type) {
  return list.filter((t) => {
    const text = search.toLowerCase();

    const matchText =
      t.category.toLowerCase().includes(text) ||
      t.description.toLowerCase().includes(text);

    const matchType = type === "all" || t.type === type;

    return matchText && matchType;
  });
}

// sorting logic separate
function sortTransactions(list, sortBy, asc) {
  const sorted = [...list];

  sorted.sort((a, b) => {
    let diff = 0;

    if (sortBy === "date") {
      diff =
        new Date(a.date).getTime() -
        new Date(b.date).getTime();
    } else {
      diff = a.amount - b.amount;
    }

    return asc ? diff : -diff;
  });

  return sorted;
}

function TransactionList({ transactions }) {
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [sortBy, setSortBy] = useState("date");
  const [sortAsc, setSortAsc] = useState(false);

  // apply filters
  let result = filterTransactions(transactions, search, filterType);

  // apply sorting
  result = sortTransactions(result, sortBy, sortAsc);

  function toggleSort(field) {
    if (sortBy === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortBy(field);
      setSortAsc(false);
    }
  }

  return (
    <div className="rounded-xl bg-card border shadow-sm">
      <div className="p-5 border-b">
        <h3 className="text-base font-semibold mb-3">
          Transactions
        </h3>

        <div className="flex flex-col sm:flex-row gap-3">
          
          {/* search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 opacity-60" />
            <input
              type="text"
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-lg border text-sm focus:outline-none"
            />
          </div>

          {/* filters (manual, not mapped) */}
          <div className="flex gap-2">
            <button
              onClick={() => setFilterType("all")}
              className={`px-3 py-2 rounded-lg text-sm ${
                filterType === "all"
                  ? "bg-primary text-white"
                  : "bg-secondary"
              }`}
            >
              All
            </button>

            <button
              onClick={() => setFilterType("income")}
              className={`px-3 py-2 rounded-lg text-sm ${
                filterType === "income"
                  ? "bg-primary text-white"
                  : "bg-secondary"
              }`}
            >
              Income
            </button>

            <button
              onClick={() => setFilterType("expense")}
              className={`px-3 py-2 rounded-lg text-sm ${
                filterType === "expense"
                  ? "bg-primary text-white"
                  : "bg-secondary"
              }`}
            >
              Expense
            </button>
          </div>
        </div>
      </div>

      {/* table */}
      <div className="overflow-x-auto">
        {result.length === 0 ? (
          <div className="p-8 text-center opacity-70">
            nothing to show
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b opacity-70">
                <th
                  className="text-left p-3 cursor-pointer"
                  onClick={() => toggleSort("date")}
                >
                  Date <ArrowUpDown className="inline w-3 h-3" />
                </th>

                <th className="text-left p-3">Description</th>
                <th className="text-left p-3">Category</th>

                <th
                  className="text-right p-3 cursor-pointer"
                  onClick={() => toggleSort("amount")}
                >
                  Amount <ArrowUpDown className="inline w-3 h-3" />
                </th>
              </tr>
            </thead>

            <tbody>
              {result.map((t) => (
                <tr key={t.id} className="border-b hover:bg-muted/40">
                  <td className="p-3 opacity-70">
                    {formatDate(t.date)}
                  </td>

                  <td className="p-3">{t.description}</td>

                  <td className="p-3">
                    <span className="px-2 py-1 text-xs bg-secondary rounded">
                      {t.category}
                    </span>
                  </td>

                  <td
                    className={`p-3 text-right font-medium ${
                      t.type === "income"
                        ? "text-green-600"
                        : "text-red-600"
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
}

export default TransactionList;