import { NavLink, Outlet } from "react-router-dom";

export default function App() {
  return (
    <div className="min-h-screen">
      <header className="topbar">
        <div className="container-app flex items-center justify-between py-4">
          <h1 className="title">
            Expense<span className="text-gold">Tracker</span>
          </h1>

          <nav className="flex items-center gap-4">
            <NavLink className="text-muted hover:text-white" to="/expenses">Expenses</NavLink>
            <NavLink className="btn btn-secondary" to="/expenses/new">New</NavLink>
          </nav>
        </div>
      </header>

      <main className="container-app py-8">
        <Outlet />
      </main>
    </div>
  );
}
