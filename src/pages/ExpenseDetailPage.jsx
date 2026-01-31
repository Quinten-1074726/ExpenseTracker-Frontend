import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getExpenseById, deleteExpense } from "../services/expenseApi";
import NotFound from "./NotFound.jsx";

function formatDate(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString("nl-NL", { year: "numeric", month: "short", day: "2-digit" });
}

function formatDateTime(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleString("nl-NL", {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatAmount(amount) {
  const n = Number(amount);
  if (Number.isNaN(n)) return "0,00";
  return n.toLocaleString("nl-NL", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function ExpenseDetailPage() {
  const { id } = useParams();
  const [expense, setExpense] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    getExpenseById(id)
      .then(setExpense)
      .catch((err) => setError(err))  
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="text-muted">Loading...</p>;

  if (error) {
    if (error.status === 404) return <NotFound />;
    return <p style={{ color: "red" }}>{error.message}</p>;
  }

  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (!expense) return <p className="text-muted">Not found</p>;

  async function handleDelete() {
    if (!confirm("Delete this expense?")) return;
    await deleteExpense(id);
    navigate("/expenses");
  }

  const expenseId = expense.id ?? expense._id;
  
  return (
    <div className="container-app" style={{ paddingTop: 18 }}>
      <div style={{ marginBottom: 14 }}>
        <Link className="link" to="/expenses"> Terug</Link>
      </div>

      <div className="card">
        <div style={{ display: "flex", justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}>
          <div style={{ minWidth: 260 }}>
            <h2 className="title" style={{ margin: 0 }}>{expense.title}</h2>
            <p className="subtitle" style={{ marginTop: 8 }}>
              {expense.category ? `Categorie: ${expense.category}` : "Geen categorie"}
            </p>
          </div>

          <div style={{ textAlign: "right" }}>
            <div className="text-gold" style={{ fontSize: 28, fontWeight: 900 }}>
              €{formatAmount(expense.amount)}
            </div>
            <div className="text-muted" style={{ fontSize: 12 }}>
              bedrag
            </div>
          </div>
        </div>

        <div style={{ marginTop: 18, display: "grid", gap: 10 }}>
          <div className="text-muted" style={{ fontSize: 13 }}>
            <strong style={{ color: "rgba(255,255,255,0.88)" }}>Gekocht op:</strong>{" "}
            {formatDate(expense.date) || "—"}
          </div>

          <div className="text-muted" style={{ fontSize: 13 }}>
            <strong style={{ color: "rgba(255,255,255,0.88)" }}>Aangemaakt op:</strong>{" "}
            {formatDateTime(expense.createdAt) || "—"}
          </div>

          {expense.description && (
            <div style={{ marginTop: 10 }}>
              <div className="text-muted" style={{ fontSize: 12, marginBottom: 6 }}>
                Beschrijving
              </div>
              <div
                style={{
                  padding: "12px 14px",
                  borderRadius: 14,
                  border: "1px solid rgba(255,255,255,0.10)",
                  background: "rgba(255,255,255,0.04)",
                  lineHeight: 1.5,
                }}
              >
                {expense.description}
              </div>
            </div>
          )}
        </div>

        <div style={{ display: "flex", gap: 12, marginTop: 18, flexWrap: "wrap" }}>
          <Link className="btn-secondary" to={`/expenses/${expenseId}/edit`}>Edit</Link>
          <button className="btn-danger" onClick={handleDelete}>Delete</button>
        </div>
      </div>
    </div>
  );
}
