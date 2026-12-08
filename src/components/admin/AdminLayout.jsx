import React, { useEffect, useState } from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";
import { getCurrentAdmin, logoutAdmin } from "../../services/api";
import { alert, ghost } from "./ui";

// Guards every /admin page. The server enforces access; this only handles navigation.
export default function AdminLayout() {
  const navigate = useNavigate();
  const [admin, setAdmin] = useState(null);
  const [error, setError] = useState("");

  const handleError = (err) => {
    if (err.response?.status === 401) navigate("/admin/login", { replace: true });
    else setError(err.message);
  };

  useEffect(() => {
    getCurrentAdmin().then(setAdmin).catch(handleError);
  }, []);

  const logout = async () => {
    try {
      await logoutAdmin();
      navigate("/admin/login", { replace: true });
    } catch (err) {
      handleError(err);
    }
  };

  if (!admin) {
    return (
      <p className="p-10 text-center text-sm text-slate-500">{error || "Checking session..."}</p>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/70">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between gap-3">
          <Link to="/admin/dashboard" className="font-display font-bold text-lg">
            Cynbit<span className="text-cynbit-600">.</span> Admin
          </Link>
          <div className="flex items-center gap-3">
            <span className="text-sm text-slate-500 hidden sm:inline">{admin.name}</span>
            <button type="button" onClick={logout} className={ghost}>Log out</button>
          </div>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-4 py-8 space-y-6">
        {error && <p role="alert" className={alert}>{error}</p>}
        <Outlet context={{ handleError, clearError: () => setError("") }} />
      </main>
    </div>
  );
}
