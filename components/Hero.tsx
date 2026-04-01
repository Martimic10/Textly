"use client";

import { useState } from "react";

interface HeroProps {
  onWaitlistClick: () => void;
}

const ACTIONS = ["Summarize", "Email", "Tasks", "Rewrite"] as const;

const OUTPUTS: Record<string, string> = {
  Summarize:
    "Meeting covered Q2 roadmap priorities: ship search by May 15, redesign onboarding by June 1. Action items assigned. Next sync in two weeks.",
  Email:
    "Hi team,\n\nFollowing up on today's meeting — key priorities for Q2 are finalized. I'll send calendar invites for follow-ups.\n\nBest, Michael",
  Tasks:
    "• Ship search feature by May 15\n• Redesign onboarding flow by June 1\n• Schedule follow-up syncs\n• Assign action items to team leads",
  Rewrite:
    "The team aligned on Q2 priorities during today's meeting. The search feature ships May 15; onboarding redesign follows June 1. We'll reconnect in two weeks.",
};

export default function Hero({ onWaitlistClick }: HeroProps) {
  const [activeAction, setActiveAction] = useState<string>("Summarize");
  const [isAnimating, setIsAnimating] = useState(false);

  const handleAction = (action: string) => {
    if (action === activeAction) return;
    setIsAnimating(true);
    setTimeout(() => {
      setActiveAction(action);
      setIsAnimating(false);
    }, 150);
  };

  const scrollToHow = () => {
    document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative pt-28 sm:pt-36 pb-16 sm:pb-20 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto flex flex-col items-center text-center">

        {/* Badge */}
        <div className="inline-flex items-center gap-px mb-8 rounded-full overflow-hidden border border-black/10 bg-white shadow-sm">
          <span className="bg-black text-white text-xs font-semibold px-3 py-1.5 rounded-full">
            New
          </span>
          <span className="text-black/50 text-xs px-3 py-1.5">
            AI-powered text transformation
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-black leading-[1.1] max-w-3xl mb-6">
          Turn Any Text Into Something Useful — Instantly
        </h1>

        {/* Subheadline */}
        <p className="text-lg sm:text-xl text-black/45 max-w-xl leading-relaxed mb-10">
          No prompting. No thinking. Just paste and transform into summaries,
          emails, tasks, and more.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center gap-3 mb-20">
          <button
            onClick={onWaitlistClick}
            className="px-7 py-3.5 rounded-xl bg-black text-white text-sm font-semibold hover:bg-black/80 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-[0_2px_8px_rgba(0,0,0,0.15)]"
          >
            Join the Waitlist
          </button>
          <button
            onClick={scrollToHow}
            className="px-7 py-3.5 rounded-xl bg-black/7 text-black text-sm font-medium hover:bg-black/12 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
          >
            See How It Works
          </button>
        </div>

        {/* Product UI Card */}
        <div className="w-full max-w-3xl">
          <div className="rounded-3xl border border-black/8 bg-white shadow-[0_8px_40px_rgba(0,0,0,0.1),0_1px_3px_rgba(0,0,0,0.05)] overflow-hidden">

            {/* Window chrome */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-black/5 bg-[#fafafa]">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-400" />
                <span className="w-3 h-3 rounded-full bg-yellow-400" />
                <span className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <div className="hidden sm:flex items-center gap-2">
                {ACTIONS.map((action) => (
                  <span
                    key={action}
                    className="text-xs text-black/40 bg-black/5 px-2.5 py-1 rounded-full"
                  >
                    {action}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-4 sm:p-6 space-y-4">
              {/* Input */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-black/35 uppercase tracking-widest">Input</span>
                  <span className="text-xs text-black/25">143 words</span>
                </div>
                <div className="rounded-2xl border border-black/8 bg-[#fafafa] p-4 min-h-[96px] text-left">
                  <p className="text-sm text-black/40 leading-relaxed">
                    Meeting notes from today... We went over the Q2 roadmap and decided the
                    main priorities are shipping the search feature by May 15th and redesigning
                    the onboarding by June 1st. Everyone agreed. Action items were assigned.
                    Next meeting in two weeks.
                  </p>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex flex-wrap gap-2">
                {ACTIONS.map((action) => (
                  <button
                    key={action}
                    onClick={() => handleAction(action)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                      activeAction === action
                        ? "bg-black text-white shadow-sm"
                        : "bg-black/5 text-black/50 hover:bg-black/10 hover:text-black/70"
                    }`}
                  >
                    {action}
                  </button>
                ))}
              </div>

              {/* Output */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-black/35 uppercase tracking-widest">Output</span>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                    <span className="text-xs text-black/35">Ready</span>
                  </div>
                </div>
                <div
                  className={`relative rounded-2xl border border-black/8 bg-white p-4 min-h-[88px] text-left shadow-[inset_0_1px_3px_rgba(0,0,0,0.04)] transition-opacity duration-150 ${isAnimating ? "opacity-0" : "opacity-100"}`}
                >
                  <p className="text-sm text-black/70 leading-relaxed whitespace-pre-line pr-12">
                    {OUTPUTS[activeAction]}
                  </p>
                  <button className="absolute bottom-3 right-3 flex items-center gap-1.5 text-xs text-black/30 hover:text-black/60 transition-colors bg-black/5 hover:bg-black/10 px-2.5 py-1 rounded-full">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="9" y="9" width="13" height="13" rx="2" />
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>
                    Copy
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
