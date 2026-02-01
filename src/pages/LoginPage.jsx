import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../services/authApi"
import { setToken } from "../services/authStorage";

export default function LoginPage() {
  const [username, setUsername] = useState("user");
  const [password, setPassword] = useState("password");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const nav = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const data = await login(username, password);
      setToken(data.access_token);
      nav("/expenses", { replace: true });
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container-app">
      <div className="card" style={{ marginTop: 60, maxWidth: 520, marginInline: "auto" }}>
        <h2 style={{ marginTop: 0 }}>Login</h2>
        <p className="text-muted" style={{ marginTop: 6 }}>
          Log in om je dashboard te bekijken.
        </p>

        <form onSubmit={handleSubmit} style={{ display: "grid", gap: 12, marginTop: 16 }}>
          <input
            className="input"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            className="input"
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && <p style={{ color: "red", margin: 0 }}>{error}</p>}

          <button className="btn-primary" disabled={loading}>
            {loading ? "Inloggen..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}
