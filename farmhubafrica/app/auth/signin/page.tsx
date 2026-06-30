"use client";

import Link from "next/link";
import { signIn } from "next-auth/react";
import { useState } from "react";

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await signIn("credentials", { email, password: "farmhub2026", redirect: true, callbackUrl: "/dashboard" });
    setLoading(false);
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.24),_transparent_44%),linear-gradient(135deg,_#07111f,_#0f172a)] px-4 py-20 text-white">
      <div className="w-full max-w-md rounded-[2rem] border border-white/15 bg-white/10 p-8 shadow-2xl backdrop-blur-2xl">
        <div className="mb-8 space-y-3">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">FarmHub access</p>
          <h1 className="text-3xl font-semibold">Welcome back to the future of farming.</h1>
          <p className="text-sm text-slate-300">Secure access for farm managers, operators, and advisors.</p>
        </div>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <label className="block text-sm text-slate-200">
            Work email
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 outline-none ring-0"
              placeholder="you@farmhub.africa"
            />
          </label>
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-2xl bg-cyan-400 px-4 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
          >
            {loading ? "Signing in..." : "Continue"}
          </button>
        </form>
        <div className="mt-6 text-center text-sm text-slate-300">
          Need a preview account? <Link href="/" className="text-cyan-300">Return home</Link>
        </div>
      </div>
    </main>
  );
}
