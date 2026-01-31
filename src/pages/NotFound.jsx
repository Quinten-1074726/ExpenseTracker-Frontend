import { Link, useLocation } from "react-router-dom";

export default function NotFound() {
  const location = useLocation();

  return (
    <div className="container-app" style={{ paddingTop: 24 }}>
      <div className="card">
        <h2 className="title" style={{ marginTop: 0 }}>404 — Pagina niet gevonden</h2>
        <p className="text-muted" style={{ marginTop: 8 }}>
          De pagina <code style={{ opacity: 0.85 }}>{location.pathname}</code> bestaat niet (meer).
        </p>

        <div style={{ display: "flex", gap: 12, marginTop: 16, flexWrap: "wrap" }}>
          <Link className="btn-secondary" to="/expenses">Terug naar overzicht</Link>
        </div>
      </div>
    </div>
  );
}
