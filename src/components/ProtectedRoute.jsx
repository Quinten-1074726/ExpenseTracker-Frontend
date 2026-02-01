import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { getToken, clearToken } from "../services/authStorage";
import { validateToken } from "../services/authApi";

export default function ProtectedRoute({ children }) {
  const [status, setStatus] = useState("loading"); // loading | ok | no

  useEffect(() => {
    const token = getToken();
    if (!token) {
      setStatus("no");
      return;
    }

    validateToken(token).then((ok) => {
      if (ok) setStatus("ok");
      else {
        clearToken();
        setStatus("no");
      }
    });
  }, []);

  if (status === "loading") return <p className="text-muted">Loading...</p>;
  if (status === "no") return <Navigate to="/login" replace />;

  return children;
}
