import { Link } from "react-router-dom";

function formatDate(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString("nl-NL", { year: "numeric", month: "short", day: "2-digit" });
}

function formatAmount(amount) {
  const n = Number(amount);
  if (Number.isNaN(n)) return "0,00";
  return n.toLocaleString("nl-NL", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function ExpenseItem({ expense }) {
  const id = expense.id ?? expense._id; 
  const { title, amount, category, date } = expense;

  return (
    <Link to={`/expenses/${id}`} className="card card-hover">
      <div style={{ display: "flex", justifyContent: "space-between", gap: 16 }}>
        <div style={{ minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
            <h4 style={{ margin: 0, fontSize: 16, fontWeight: 800 }}>
              {title || "Untitled"}
            </h4>

            {category && (
              <span
                style={{
                  fontSize: 12,
                  padding: "4px 10px",
                  borderRadius: 999,
                  border: "1px solid rgba(255,255,255,0.12)",
                  background: "rgba(255,255,255,0.06)",
                }}
              >
                {category}
              </span>
            )}
          </div>
          <p className="text-muted" style={{ margin: "10px 0 0", fontSize: 12 }}>
            <span style={{ opacity: 0.8 }}>Gekocht op:</span>{" "}
            <span>{formatDate(date) || "—"}</span>
          </p>
        </div>

        <div style={{ textAlign: "right", flexShrink: 0 }}>
          <div className="text-gold" style={{ fontSize: 18, fontWeight: 900 }}>
            €{formatAmount(amount)}
          </div>
          <div className="text-muted" style={{ fontSize: 12, marginTop: 6 }}>
            klik voor details 
          </div>
        </div>
      </div>
    </Link>
  );
}
