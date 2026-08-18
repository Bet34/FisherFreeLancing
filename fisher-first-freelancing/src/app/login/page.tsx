"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";

import { supabase } from "@/lib/supabase";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus("idle");

    try {
      if (!supabase) {
        setStatus("success");
        setMessage("Demo login mode is active. Your portal is ready for Supabase connection.");
        setIsSubmitting(false);
        return;
      }

      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        throw error;
      }

      setStatus("success");
      setMessage("Welcome back. Your dashboard access is ready.");
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error
          ? error.message
          : "We could not sign you in. Please check your credentials.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col px-6 py-10 text-slate-900">
      <header className="mb-10 flex items-center justify-between">
        <Link href="/" className="text-xl font-black tracking-tight text-slate-900">
          FisherFirstFreelancing
        </Link>
        <Link
          href="/"
          className="rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-900 hover:text-slate-900"
        >
          Back to site
        </Link>
      </header>

      <div className="grid flex-1 items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="space-y-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-700">Client portal</p>
          <h1 className="text-4xl font-black tracking-tight text-slate-900 md:text-5xl">
            Access the tools behind your next local growth move.
          </h1>
          <p className="max-w-xl text-lg text-slate-600">
            Log in to review proposals, manage project progress, and keep your website and customer acquisition tools on track.
          </p>

          <div className="grid gap-4 sm:grid-cols-3">
            {[
              ["Project status", "Live"],
              ["Monthly leads", "+200%"],
              ["Response time", "Under 4 hrs"],
            ].map(([label, value]) => (
              <div key={label} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="text-xs uppercase tracking-[0.2em] text-slate-500">{label}</div>
                <div className="mt-2 text-2xl font-bold text-slate-900">{value}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_24px_80px_rgba(15,23,42,0.08)]">
          <div className="mb-6">
            <div className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Sign in</div>
            <h2 className="mt-2 text-2xl font-bold text-slate-900">Client dashboard</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <label className="block text-sm font-medium text-slate-700">
              Email address
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="mt-2 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-base text-slate-900 outline-none transition focus:border-cyan-700 focus:bg-white"
                placeholder="hello@business.com"
                required
              />
            </label>

            <label className="block text-sm font-medium text-slate-700">
              Password
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="mt-2 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-base text-slate-900 outline-none transition focus:border-cyan-700 focus:bg-white"
                placeholder="••••••••"
                required
              />
            </label>

            {message ? (
              <div
                className={`rounded-xl border px-4 py-3 text-sm ${
                  status === "success"
                    ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                    : "border-rose-200 bg-rose-50 text-rose-700"
                }`}
              >
                {message}
              </div>
            ) : null}

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex w-full items-center justify-center rounded-xl bg-slate-900 px-4 py-3 text-base font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? "Signing in..." : "Sign in to portal"}
            </button>
          </form>

          <p className="mt-5 text-center text-sm text-slate-500">
            Need access? <Link href="/" className="font-semibold text-cyan-700">Request a client account</Link>
          </p>
        </section>
      </div>
    </main>
  );
}
