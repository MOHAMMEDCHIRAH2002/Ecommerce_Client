import { useState } from "react";
import { motion } from "framer-motion";
import { api } from "../app/api";
import { auth } from "../app/auth";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail]       = useState("admin@demo.com");
  const [password, setPassword] = useState("Admin123!");
  const [err, setErr]           = useState("");
  const [loading, setLoading]   = useState(false);
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    setLoading(true);
    try {
      const { data } = await api.post("/auth/login", { email, password });
      auth.token = data.token;
      nav("/");
    } catch {
      setErr("Invalid credentials. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    width: "100%",
    backgroundColor: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(196,146,74,0.2)",
    borderBottom: "1px solid rgba(196,146,74,0.35)",
    padding: "0.8rem 1rem",
    fontFamily: "var(--font-body)",
    fontSize: "14px",
    color: "var(--admin-text)",
    outline: "none",
    transition: "border-color 0.3s",
    letterSpacing: "0.02em",
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{ backgroundColor: "var(--admin-bg)" }}
    >
      {/* Background decorative grid */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(196,146,74,1) 1px, transparent 1px), linear-gradient(90deg, rgba(196,146,74,1) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(196,146,74,0.06) 0%, transparent 70%)",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
        className="relative w-full max-w-sm mx-4"
      >
        {/* Card */}
        <div
          className="p-10"
          style={{
            backgroundColor: "var(--admin-surface)",
            border: "1px solid var(--admin-border-hover)",
          }}
        >
          {/* Logo mark */}
          <div className="flex flex-col items-center mb-10">
            <div
              className="w-10 h-10 flex items-center justify-center mb-4"
              style={{ background: "var(--admin-accent)", transform: "rotate(45deg)" }}
            >
              <span
                style={{
                  transform: "rotate(-45deg)",
                  fontSize: "14px",
                  color: "var(--admin-bg)",
                  fontFamily: "var(--font-label)",
                  fontWeight: 700,
                }}
              >
                V
              </span>
            </div>
            <h1
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "1.3rem",
                fontWeight: 500,
                color: "var(--admin-text)",
                letterSpacing: "-0.01em",
              }}
            >
              Vibio Admin
            </h1>
            <p
              className="mt-1 text-[10px] tracking-widest"
              style={{ fontFamily: "var(--font-label)", color: "var(--admin-text-dim)" }}
            >
              Command Centre
            </p>
          </div>

          {/* Thin gold line */}
          <div
            className="mb-8"
            style={{ height: "1px", background: "linear-gradient(to right, transparent, var(--admin-accent), transparent)", opacity: 0.3 }}
          />

          {/* Error message */}
          {err && (
            <motion.p
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-5 py-3 px-4 text-xs text-center"
              style={{
                backgroundColor: "rgba(139,58,30,0.12)",
                border: "1px solid rgba(139,58,30,0.25)",
                color: "#fca5a5",
                fontFamily: "var(--font-body)",
              }}
            >
              {err}
            </motion.p>
          )}

          <form onSubmit={submit} className="space-y-5">
            {/* Email */}
            <div>
              <label
                className="block mb-2 text-[10px] tracking-widest"
                style={{ fontFamily: "var(--font-label)", color: "var(--admin-text-dim)" }}
              >
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="admin@vibio.com"
                style={inputStyle}
                onFocus={(e) => {
                  e.target.style.borderColor = "var(--admin-accent)";
                  e.target.style.borderBottomColor = "var(--admin-accent)";
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = "rgba(196,146,74,0.2)";
                  e.target.style.borderBottomColor = "rgba(196,146,74,0.35)";
                }}
              />
            </div>

            {/* Password */}
            <div>
              <label
                className="block mb-2 text-[10px] tracking-widest"
                style={{ fontFamily: "var(--font-label)", color: "var(--admin-text-dim)" }}
              >
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                style={inputStyle}
                onFocus={(e) => {
                  e.target.style.borderColor = "var(--admin-accent)";
                  e.target.style.borderBottomColor = "var(--admin-accent)";
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = "rgba(196,146,74,0.2)";
                  e.target.style.borderBottomColor = "rgba(196,146,74,0.35)";
                }}
              />
            </div>

            {/* Submit */}
            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: loading ? 1 : 1.02 }}
              whileTap={{ scale: loading ? 1 : 0.98 }}
              className="w-full btn-admin-gold justify-center py-3.5 text-[11px] tracking-widest mt-2 disabled:opacity-50"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="block w-3.5 h-3.5 border-t border-r"
                    style={{ borderColor: "var(--admin-bg)", borderRadius: "50%" }}
                  />
                  Signing in…
                </span>
              ) : (
                "Sign In"
              )}
            </motion.button>
          </form>
        </div>

        {/* Footer note */}
        <p
          className="text-center mt-6 text-[10px] tracking-widest"
          style={{ fontFamily: "var(--font-label)", color: "var(--admin-text-dim)" }}
        >
          Vibio © {new Date().getFullYear()}
        </p>
      </motion.div>
    </div>
  );
}
