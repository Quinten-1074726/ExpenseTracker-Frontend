import { useEffect, useMemo, useState } from "react";
import { getExpenses,getAllExpenses } from "../services/expenseApi";
import ExpenseList from "../components/ExpenseList";

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "Goedemorgen";
  if (h < 18) return "Goedemiddag";
  return "Goedenavond";
}

function isSameMonth(dateStr) {
  const d = new Date(dateStr);
  const now = new Date();
  return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth();
}

export default function ExpensesPage() {
  const [expenses, setExpenses] = useState([]);
  const [pagination, setPagination] = useState(null);

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [allExpenses, setAllExpenses] = useState([]);

  useEffect(() => {
    let cancelled = false;

    setLoading(true);
    setError(null);

    getAllExpenses()
    .then((items) => {
      if (cancelled) return;
      setAllExpenses(items);
    })
    .catch((err) => {
      if (cancelled) return;
      console.error("Failed to fetch all expenses:", err);
    });

    getExpenses({ page, limit })
      .then((data) => {
        if (cancelled) return;
        setExpenses(data.items);
        setPagination(data.pagination);
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err.message);
      })
      .finally(() => {
        if (cancelled) return;
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [page, limit]);

  const monthTotal = useMemo(() => {
    return allExpenses
      .filter((e) => e?.date && isSameMonth(e.date))
      .reduce((sum, e) => sum + Number(e.amount || 0), 0);
  }, [allExpenses]);

  const monthCount = useMemo(() => {
    return allExpenses.filter((e) => e?.date && isSameMonth(e.date)).length;
  }, [allExpenses]);


  const totalItems = pagination?.totalItems ?? expenses.length;
  const totalPages = pagination?.totalPages ?? 1;
  const currentPage = pagination?.currentPage ?? page;

  const pLinks = pagination?._links ?? {};
  const hasPrev = pLinks.previous !== null && pLinks.previous !== undefined;
  const hasNext = pLinks.next !== null && pLinks.next !== undefined;

  function goFirst() {
    setPage(1);
  }
  function goPrev() {
    if (!hasPrev) return;
    setPage((p) => Math.max(1, p - 1));
  }
  function goNext() {
    if (!hasNext) return;
    setPage((p) => p + 1);
  }
  function goLast() {
    setPage(totalPages);
  }

  function getCurrentMonthLabel() {
  const now = new Date();
  return now.toLocaleDateString("nl-NL", {
    month: "long",
    year: "numeric",
  });
  } 

  const showNumberedPages = totalPages <= 10;
  const pageNumbers = showNumberedPages
    ? Array.from({ length: totalPages }, (_, i) => i + 1)
    : [];

  if (loading) return <p className="text-muted">Loading...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div className="container-app">
      <div className="card" style={{ marginTop: 24, marginBottom: 18 }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}>
          <div>
            <h2 className="title" style={{ margin: 0 }}>
              {getGreeting()}
            </h2>
            <p className="subtitle" style={{ marginTop: 6 }}>
              Hier is je overzicht van uitgaven.
            </p>
          </div>

          <div style={{ display: "flex", gap: 12, alignItems: "stretch", flexWrap: "wrap" }}>
            <div className="card" style={{ padding: 14, minWidth: 220 }}>
              <p className="text-muted" style={{ margin: 0, fontSize: 12 }}>
                Overzicht voor{" "}
                <span
                  style={{
                    textDecoration: "underline",
                    textUnderlineOffset: 3,
                    fontWeight: 600,
                  }}
                >
                  {getCurrentMonthLabel()}
                </span>
              </p>
              <p style={{ margin: "6px 0 0", fontSize: 22, fontWeight: 700 }}>
                €{monthTotal.toFixed(2)}
              </p>
              <p className="text-muted" style={{ margin: "6px 0 0", fontSize: 12 }}>
                {monthCount} transacties
              </p>
            </div>

            <div className="card" style={{ padding: 14, minWidth: 220 }}>
              <p className="text-muted" style={{ margin: 0, fontSize: 12 }}>
                Totaal items
              </p>
              <p style={{ margin: "6px 0 0", fontSize: 22, fontWeight: 700 }}>
                {totalItems}
              </p>

              {}
              <p className="text-muted" style={{ margin: "8px 0 0", fontSize: 12 }}>
                Toon {expenses.length}/{totalItems}
              </p>
            </div>
          </div>
        </div>
      </div>

      {}
      <div
        style={{
          marginBottom: 10,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "end",
          gap: 12,
          flexWrap: "wrap",
        }}
      >
        <div>
          <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>Expenses</h3>
          <p className="text-muted" style={{ margin: "6px 0 0" }}>
            Klik op een item voor details, bewerken of verwijderen.
          </p>
        </div>

        <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
          <label className="text-muted" style={{ fontSize: 12 }}>
            Per pagina:&nbsp;
            <select
              className="select"
              value={limit}
              onChange={(e) => {
                setPage(1);
                setLimit(Number(e.target.value));
              }}
              style={{ width: 110, display: "inline-block" }}
            >
              <option value={2}>2</option>
              <option value={5}>5</option>
              <option value={10}>10</option>
            </select>
          </label>
        </div>
      </div>

      <ExpenseList expenses={expenses} />

      {}
      <div
        className="card"
        style={{
          marginTop: 14,
          padding: 12,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 12,
          flexWrap: "wrap",
        }}
      >
        <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
          <button className="btn-secondary" onClick={goFirst} disabled={currentPage === 1}>
            Eerste
          </button>
          <button className="btn-secondary" onClick={goPrev} disabled={!hasPrev}>
            Vorige
          </button>

          {showNumberedPages && (
            <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}>
              {pageNumbers.map((n) => (
                <button
                  key={n}
                  className="btn-secondary"
                  onClick={() => setPage(n)}
                  style={{
                    minWidth: 38,
                    opacity: n === currentPage ? 1 : 0.65,
                    border: n === currentPage ? "1px solid rgba(255,255,255,0.35)" : undefined,
                  }}
                >
                  {n}
                </button>
              ))}
            </div>
          )}

          <button className="btn-secondary" onClick={goNext} disabled={!hasNext}>
            Volgende
          </button>
          <button className="btn-secondary" onClick={goLast} disabled={currentPage === totalPages}>
            Laatste
          </button>
        </div>
      </div>
    </div>
  );
}
