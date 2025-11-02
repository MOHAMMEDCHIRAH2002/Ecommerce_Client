import { useState } from "react";
import { api } from "../app/api";
import { auth } from "../app/auth";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("admin@demo.com");
  const [password, setPassword] = useState("Admin123!");
  const [err, setErr] = useState("");
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      const { data } = await api.post("/auth/login", { email, password });
      auth.token = data.token;
      nav("/");
    } catch (e) {
      setErr("Invalid credentials");
    }
  };

  return (
    <div className="min-h-screen grid place-items-center bg-gradient-to-br from-pink-50 to-green-50">
      <form
        onSubmit={submit}
        className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-sm space-y-4"
      >
        <h1 className="text-2xl font-bold text-center bg-gradient-to-r from-pink-500 to-green-500 bg-clip-text text-transparent">
          Admin Login
        </h1>
        {err && <p className="text-red-500 text-sm text-center">{err}</p>}
        <input
          className="border rounded-xl w-full px-4 py-3 focus:ring-2 focus:ring-pink-300 focus:outline-none"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          type="email"
          required
        />
        <input
          className="border rounded-xl w-full px-4 py-3 focus:ring-2 focus:ring-pink-300 focus:outline-none"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          required
        />
        <button className="w-full rounded-xl bg-gradient-to-r from-pink-500 to-green-500 text-white py-3 font-medium hover:shadow-lg transition">
          Sign in
        </button>
      </form>
    </div>
  );
}
