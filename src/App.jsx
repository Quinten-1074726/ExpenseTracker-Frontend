import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { clearToken, getToken } from "./services/authStorage";

export default function App() {
  const nav = useNavigate();
  const token = getToken();

  function handleLogout() {
    clearToken();
    nav("/login", { replace: true });
  }

  return (
    <div className="min-h-screen">
      <header className="topbar">
        <div className="container-app flex items-center justify-between py-4">
          <h1 className="title">
            Expense<span className="text-gold">Tracker</span>
          </h1>

          <nav className="flex items-center gap-4">
            {}
            {token && (
              <>
                <NavLink className="btn btn-secondary" to="/expenses/new">
                  New
                </NavLink>

                <button className="btn btn-secondary" onClick={handleLogout}>
                  Logout
                </button>
              </>
            )}

            {}
            {!token && (
              <NavLink className="btn btn-secondary" to="/login">
                Login
              </NavLink>
            )}
          </nav>
        </div>
      </header>

      <main className="container-app py-8">
        <Outlet />
      </main>
    </div>
  );
}
