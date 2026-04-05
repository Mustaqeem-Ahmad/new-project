import { useState } from "react";
import { Plus } from "lucide-react";
import { Transaction } from "@/data/sampleData";

interface AddTransactionFormProps {
  onAdd: (transaction: Transaction) => void;
  nextId: number;
}

const categories = [
  "Food",
  "Transport",
  "Utilities",
  "Entertainment",
  "Health",
  "Education",
  "Shopping",
  "Salary",
  "Freelance",
  "Investment",
];

const AddTransactionForm = ({ onAdd, nextId }: AddTransactionFormProps) => {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [type, setType] = useState<"income" | "expense">("expense");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim() || !amount) return;

    onAdd({
      id: nextId,
      date,
      description: description.trim(),
      amount: parseFloat(parseFloat(amount).toFixed(2)),
      category,
      type,
    });

    // reset form
    setDescription("");
    setAmount("");
    setCategory("Food");
    setType("expense");
  };

  return (
    <div className="rounded-xl bg-card p-5 border border-border shadow-sm">
      <h3 className="text-base font-semibold mb-4 text-card-foreground">
        Add Transaction
      </h3>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          className="px-3 py-2 rounded-lg bg-background border border-input text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        />
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          min="0.01"
          step="0.01"
          required
          className="px-3 py-2 rounded-lg bg-background border border-input text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="px-3 py-2 rounded-lg bg-background border border-input text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="px-3 py-2 rounded-lg bg-background border border-input text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        >
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <div className="flex gap-2">
          {(["expense", "income"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setType(t)}
              className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${
                type === t
                  ? t === "income"
                    ? "bg-income text-primary-foreground"
                    : "bg-expense text-primary-foreground"
                  : "bg-secondary text-secondary-foreground"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <button
          type="submit"
          className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity inline-flex items-center justify-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add
        </button>
      </form>
    </div>
  );
};

export default AddTransactionForm;
