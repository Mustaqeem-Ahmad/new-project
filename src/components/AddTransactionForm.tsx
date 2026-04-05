import { useState } from "react";
import { Plus } from "lucide-react";

function AddTransactionForm({ onAdd, nextId }) {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [type, setType] = useState("expense");
  const [date, setDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    // basic validation
    if (!description.trim()) {
      setError("please enter description");
      return;
    }

    if (!amount || Number(amount) <= 0) {
      setError("invalid amount");
      return;
    }

    const parsedAmount = parseFloat(amount);

    if (isNaN(parsedAmount)) {
      setError("amount must be a number");
      return;
    }

    // clear error
    setError("");

    onAdd({
      id: nextId,
      date,
      description: description.trim(),
      amount: Number(parsedAmount.toFixed(2)),
      category,
      type,
    });

    // reset (keeping date same intentionally)
    setDescription("");
    setAmount("");
    setCategory("Food");
    setType("expense");
  }

  return (
    <div className="rounded-xl bg-card p-5 border shadow-sm">
      <h3 className="text-base font-semibold mb-4">
        Add Transaction
      </h3>

      <form
        onSubmit={handleSubmit}
        className="grid sm:grid-cols-2 gap-3"
      >
        {/* description */}
        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="px-3 py-2 rounded-lg border text-sm"
        />

        {/* amount */}
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="px-3 py-2 rounded-lg border text-sm"
        />

        {/* date */}
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="px-3 py-2 rounded-lg border text-sm"
        />

        {/* category (manual options) */}
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="px-3 py-2 rounded-lg border text-sm"
        >
          <option value="Food">Food</option>
          <option value="Transport">Transport</option>
          <option value="Utilities">Utilities</option>
          <option value="Entertainment">Entertainment</option>
          <option value="Health">Health</option>
          <option value="Shopping">Shopping</option>
          <option value="Salary">Salary</option>
          <option value="Freelance">Freelance</option>
        </select>

        {/* type buttons */}
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setType("expense")}
            className={`flex-1 py-2 rounded-lg text-sm ${
              type === "expense"
                ? "bg-red-500 text-white"
                : "bg-secondary"
            }`}
          >
            Expense
          </button>

          <button
            type="button"
            onClick={() => setType("income")}
            className={`flex-1 py-2 rounded-lg text-sm ${
              type === "income"
                ? "bg-green-500 text-white"
                : "bg-secondary"
            }`}
          >
            Income
          </button>
        </div>

        {/* submit */}
        <button
          type="submit"
          className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-primary text-white text-sm"
        >
          <Plus className="w-4 h-4" />
          Add
        </button>
      </form>

      {/* error message */}
      {error && (
        <p className="mt-3 text-sm text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}

export default AddTransactionForm;