import { useEffect, useState } from "react";

function toDateInputValue(value) {
  if (!value) return "";
  if (typeof value === "string" && value.includes("T")) return value.slice(0, 10);
  return value;
}

export default function ExpenseForm({ initialValues = {}, onSubmit, submitting }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    amount: "",
    date: "",
    category: "",
  });

  useEffect(() => {
    setForm({
      title: initialValues.title ?? "",
      description: initialValues.description ?? "",
      amount: initialValues.amount ?? "",
      date: toDateInputValue(initialValues.date),
      category: initialValues.category ?? "",
    });
  }, [
    initialValues.title,
    initialValues.description,
    initialValues.amount,
    initialValues.date,
    initialValues.category,
  ]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

function handleSubmit(e) {
  e.preventDefault();

  const payload = {
    title: form.title.trim(),
    description: form.description.trim(),
    amount: String(form.amount).trim(),   // ✅ STRING, geen Number()
    date: form.date.trim(),
    category: form.category.trim(),
  };

  console.log("Submitting payload:", payload);
  onSubmit(payload);
}

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ display: "grid", gap: 14 }}>
        <div>
          <label className="label" htmlFor="title">Title</label>
          <input
            className="input"
            id="title"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Bijv. Boodschappen"
            required
          />
        </div>

        <div>
          <label className="label" htmlFor="description">Description</label>
            <textarea
              className="textarea"
              id="description"
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Bijv. Albert Heijn, wat heb je gekocht?"
              required
            />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          <div>
            <label className="label" htmlFor="amount">Amount (€)</label>
            <input
              className="input"
              id="amount"
              name="amount"
              type="number"
              step="0.01"
              min="0"
              value={form.amount}
              onChange={handleChange}
              placeholder="45.30"
              required
            />
          </div>

          <div>
            <label className="label" htmlFor="date">Gekocht op</label>
            <input
              className="input"
              id="date"
              name="date"
              type="date"
              value={form.date}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div>
          <label className="label" htmlFor="category">Category</label>
          <select
            className="select"
            id="category"
            name="category"
            value={form.category}
            onChange={handleChange}
            required
          >
            <option value="" disabled>Kies een categorie…</option>
            <option value="Food">Food</option>
            <option value="Travel">Travel</option>
            <option value="Entertainment">Entertainment</option>
            <option value="Bills">Bills</option>
            <option value="Shopping">Shopping</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div style={{ display: "flex", gap: 12, justifyContent: "flex-end", marginTop: 6 }}>
          <button
            type="submit"
            className="btn-primary"
            disabled={submitting}
            style={{ opacity: submitting ? 0.7 : 1, cursor: submitting ? "not-allowed" : "pointer" }}
          >
            {submitting ? "Saving..." : "Save"}
          </button>
        </div>
      </div>
    </form>
  );
}
