import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginAdmin } from "../../services/api";
import { alert, button, card, field } from "../../components/admin/ui";

export default function AdminLogin() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await loginAdmin(form);
      navigate("/admin/dashboard", { replace: true });
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  const input = (name, type, label) => (
    <label className="block text-sm font-semibold text-slate-700">
      {label}
      <input
        type={type}
        required
        autoComplete={name === "email" ? "username" : "current-password"}
        value={form[name]}
        onChange={(e) => setForm({ ...form, [name]: e.target.value })}
        className={`${field} w-full mt-1.5 font-normal`}
      />
    </label>
  );

  return (
    <div className="min-h-screen bg-slate-50/70 flex items-center justify-center px-4">
      <form onSubmit={submit} className={`${card} w-full max-w-sm p-8 space-y-5`}>
        <h1 className="text-2xl font-extrabold">Admin Sign In</h1>
        {input("email", "email", "Email")}
        {input("password", "password", "Password")}
        {error && <p role="alert" className={alert}>{error}</p>}
        <button type="submit" disabled={busy} className={`${button} w-full`}>
          {busy ? "Signing in..." : "Sign in"}
        </button>
        <Link to="/" className="block text-center text-sm text-slate-500">Back to site</Link>
      </form>
    </div>
  );
}
