"use client";

import { useState } from "react";

export default function FinalCTA() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "success">("idle");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    setState("loading");
    const res = await fetch("/api/waitlist", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error ?? "Something went wrong. Please try again.");
      setState("idle");
      return;
    }
    setState("success");
  };

  return (
    <section className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="rounded-3xl bg-white border border-black/6 shadow-[0_4px_24px_rgba(0,0,0,0.07)] px-6 py-14 sm:px-12 sm:py-20 text-center">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-black/5 border border-black/8 text-sm text-black/50 mb-8">
            Get early access
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-normal text-black tracking-tight leading-tight mb-6 max-w-2xl mx-auto">
            Stop wasting time rewriting everything
          </h2>
          <p className="text-black/45 text-base sm:text-lg max-w-lg mx-auto mb-10 leading-relaxed">
            Join early users turning messy text into polished output — in seconds, not minutes.
          </p>

          {state === "success" ? (
            <div className="flex flex-col items-center gap-2">
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-black mb-1">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <p className="text-sm font-medium text-black">You&apos;re on the list!</p>
              <p className="text-xs text-black/40">We&apos;ll be in touch at <span className="text-black/60">{email}</span></p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="flex flex-col items-center gap-3">
              <div className="flex flex-col sm:flex-row items-stretch gap-2 w-full max-w-md">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setError(""); }}
                  placeholder="Enter your email"
                  autoComplete="email"
                  className={`flex-1 px-4 py-3 rounded-xl text-sm text-black placeholder-black/30 bg-black/5 border ${error ? "border-red-400" : "border-black/10"} focus:outline-none focus:border-black/30 focus:bg-white transition-all duration-200`}
                />
                <button
                  type="submit"
                  disabled={state === "loading"}
                  className="px-6 py-3 rounded-xl bg-black text-white text-sm font-semibold hover:bg-black/80 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 whitespace-nowrap"
                >
                  {state === "loading" ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Joining…
                    </span>
                  ) : "Get Early Access"}
                </button>
              </div>
              {error && <p className="text-xs text-red-500">{error}</p>}
              <p className="text-xs text-black/30">Early users may receive lifetime access. No spam.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
