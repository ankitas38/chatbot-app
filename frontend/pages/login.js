import { useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import api from "../services/api";
import { useAuth } from "../utils/AuthContext";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const { data } = await api.post("/api/auth/login", form);
      login(data);
      router.push("/chat");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed!");
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "w-full rounded-xl bg-white dark:bg-[#131314] border border-gray-300 dark:border-gray-600 px-4 py-2.5 text-gray-800 dark:text-white placeholder-gray-500 outline-none focus:border-blue-600";

  return (
    <div className="min-h-screen flex items-center justify-center bg-white dark:bg-[#131314] px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm rounded-2xl bg-[#f0f4f9] dark:bg-[#1e1f20] p-8 space-y-4"
      >
        <div>
          <h1
            className="text-3xl font-semibold bg-clip-text text-transparent pb-1"
            style={{ backgroundImage: "linear-gradient(90deg,#4285f4,#9b72cb,#d96570)" }}
          >
            Welcome back
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Log in to your Account
          </p>
        </div>

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <input
          type="email"
          placeholder="Email"
          className={inputClass}
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        <input
          type="password"
          placeholder="Password"
          className={inputClass}
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
        />

        <button
          disabled={submitting}
          className="w-full rounded-full bg-blue-600 text-white font-medium py-2.5 hover:bg-blue-700 disabled:opacity-50"
        >
          {submitting ? "Login ho raha hai..." : "Login"}
        </button>

        <p className="text-sm text-gray-600 dark:text-gray-300 text-center">
          Account nahi hai?{" "}
          <Link href="/register" className="text-blue-600 font-medium hover:underline">
            Register karo
          </Link>
        </p>
      </form>
    </div>
  );
}